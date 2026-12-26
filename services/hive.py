"""Data for the Command screen's hive mind: every cluster is an area of ASFA and
every point is something really logged. An area with nothing in it is left out,
so the picture never shows a connection that isn't there.
"""
import logging
import re
from datetime import datetime, timedelta

import database as db

logger = logging.getLogger("asfa.hive")


def _rows(sql, params=()):
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute(sql if db.USE_POSTGRES else sql.replace("%s", "?"), params)
        return [dict(r) for r in cur.fetchall()]


def _ago(day, today):
    try:
        n = (datetime.strptime(today, "%Y-%m-%d").date() - datetime.strptime(str(day)[:10], "%Y-%m-%d").date()).days
    except (TypeError, ValueError):
        return "never"
    return "today" if n <= 0 else "yesterday" if n == 1 else f"{n} days ago" if n < 60 else f"{round(n / 30)} months ago"


def _kg(v):
    return f"{float(v):g} kg"


def _train(today):
    rows = _rows("SELECT e.name, COUNT(*) AS n, MAX(g.weight_kg) AS best, MAX(s.date) AS last "
                 "FROM gym_sets g JOIN gym_exercises e ON e.id = g.exercise_id "
                 "JOIN gym_sessions s ON s.id = g.session_id GROUP BY e.name ORDER BY n DESC")
    if not rows:        # nothing lifted yet: show what the week holds, so there is something to start on
        plan = _rows("SELECT e.name, COUNT(*) AS n FROM gym_routine_exercises r JOIN gym_exercises e ON e.id = r.exercise_id "
                     "GROUP BY e.name ORDER BY n DESC, e.name")
        return {"stat": "0", "label": "sessions so far",
                "nodes": [{"t": r["name"], "d": "in your week, not logged yet", "w": r["n"], "fresh": False} for r in plan]} if plan else None
    last = max(str(r["last"]) for r in rows)
    count = _rows("SELECT COUNT(*) AS n FROM gym_sessions")[0]["n"]
    return {"stat": str(count), "label": "sessions, last " + _ago(last, today),
            "nodes": [{"t": r["name"], "d": f"{r['n']} sets" + (f", best {_kg(r['best'])}" if r["best"] else ""),
                       "w": r["n"], "fresh": str(r["last"])[:10] == today} for r in rows]}


def _fuel(today):
    rows = _rows("SELECT food_name AS name, COUNT(*) AS n, AVG(calories) AS cal, AVG(protein) AS p, MAX(date) AS last "
                 "FROM meals GROUP BY food_name ORDER BY n DESC")
    if not rows:
        return None
    m = db.get_daily_macros(today)
    return {"stat": f"{m['total_calories']:,.0f}", "label": "calories today",
            "nodes": [{"t": r["name"], "d": f"{r['cal'] or 0:.0f} cal, {r['p'] or 0:.0f} g protein", "w": r["n"],
                       "fresh": str(r["last"])[:10] == today} for r in rows[:46]]}


def _recover(today):
    nights = db.get_sleep_history(3650)
    if not nights:
        return None
    nights = [n for n in nights if n.get("duration")]
    if not nights:
        return None
    nights = sorted(nights, key=lambda n: str(n["date"]))[-30:]
    avg = sum(float(n["duration"]) for n in nights[-7:]) / len(nights[-7:])
    return {"stat": f"{avg:.1f} h", "label": "average, last 7 logged",
            "nodes": [{"t": datetime.strptime(str(n["date"])[:10], "%Y-%m-%d").strftime("%-d %B"),
                       "d": f"{float(n['duration']):g} h" + (f", {n['quality']}/5" if n.get("quality") else ""),
                       "w": float(n["duration"]), "fresh": str(n["date"])[:10] == today} for n in reversed(nights)]}


def _body(today):
    rows = _rows("SELECT date, weight_kg FROM gym_body_stats ORDER BY date DESC, id DESC")
    if not rows:
        return None
    return {"stat": _kg(rows[0]["weight_kg"]), "label": _ago(rows[0]["date"], today),
            "nodes": [{"t": _kg(r["weight_kg"]), "d": _ago(r["date"], today), "w": 1,
                       "fresh": str(r["date"])[:10] == today} for r in rows[:20]]}


def _open_roles(today):
    rows = _rows("SELECT title, company, closing_date, found_date, status FROM scout_jobs "
                 "WHERE listing_type = 'apprenticeship' AND archived_at IS NULL "
                 "AND (level IS NULL OR level >= 4) AND COALESCE(needs_review, 0) = 0")
    live = [r for r in rows if (r["status"] or "open") != "closed" and (not r["closing_date"] or str(r["closing_date"])[:10] >= today)]
    return sorted(live, key=lambda r: str(r["closing_date"] or "9999"))


def _firm(name):
    """A company's name without the parts every list spells differently: "E.ON UK PLC" and "E.ON UK" are the same."""
    s = re.sub(r"\(.*?\)", " ", str(name or "").casefold()).replace(".", "")
    return re.sub(r"\b(plc|ltd|limited|llp|uk|group|international|the)\b", " ", re.sub(r"[^a-z0-9]+", " ", s)).split()


def _same_firm(a, b):
    a, b = _firm(a), _firm(b)
    return bool(a and b) and (a[:len(b)] == b or b[:len(a)] == a)


GOING = ("applied", "online_assessment", "video_interview", "assessment_centre", "offer")


def fresh_roles(today):
    """Open roles worth a nudge: the ones on your list first, and none from anywhere you've already applied."""
    mine = db.get_scout_programmes(with_stage_only=True)
    done = [p["company"] for p in mine if p["stage"] not in ("saved", "interested")]
    want = [p["company"] for p in mine if p["stage"] == "interested"]
    rows = [r for r in _open_roles(today) if not any(_same_firm(r["company"], c) for c in done)]
    return sorted(rows, key=lambda r: not any(_same_firm(r["company"], c) for c in want))      # each half stays in closing order


def my_steps(today, within=45):
    """What your own applications are waiting on you for, from the next step and date in the tracker."""
    t, out = datetime.strptime(today, "%Y-%m-%d").date(), []
    for p in db.get_scout_programmes(with_stage_only=True):
        try:
            left = (datetime.strptime(str(p["next_step_date"])[:10], "%Y-%m-%d").date() - t).days
        except ValueError:
            continue
        if p["stage"] in GOING + ("interested",) and p["next_step"] and 0 <= left <= within:
            step = re.split(r"[,;(.]| by \d", p["next_step"])[0].strip()
            out.append({"company": re.sub(r"\s*\(.*?\)", "", p["company"]), "step": step[:1].lower() + step[1:], "left": left,
                        "when": "today" if left == 0 else "tomorrow" if left == 1 else "by " + _nice(p["next_step_date"])})
    return sorted(out, key=lambda x: x["left"])


def _scout(today):
    live = _open_roles(today)
    if not live:
        return None
    return {"stat": str(len(live)), "label": "open roles",
            "nodes": [{"t": r["title"], "d": (r["company"] or "") + (f", closes {_nice(r['closing_date'])}" if r["closing_date"] else ""),
                       "w": 2, "fresh": str(r["found_date"] or "")[:10] == today} for r in live[:46]]}


def _nice(d):
    try:
        return datetime.strptime(str(d)[:10], "%Y-%m-%d").strftime("%-d %b")
    except ValueError:
        return str(d)


def _scents(today):
    rows = db.get_fragrances()
    if not rows:
        return None
    worn = [r for r in rows if r.get("last_worn_date")]
    last = max(worn, key=lambda r: str(r["last_worn_date"])) if worn else None
    return {"stat": str(len(rows)), "label": "on the shelf",
            "nodes": [{"t": r["name"], "d": f"worn {r.get('wear_count') or 0} times", "w": 1 + (r.get("wear_count") or 0),
                       "fresh": last is r and str(r["last_worn_date"])[:10] == today} for r in rows]}


def _agents(today):
    from services import crew
    rows = crew.view()["crew"]
    need = sum(1 for a in rows if a["state"] in ("act", "fail") and a["id"] != "nexus")
    return {"stat": str(need or len(rows)), "label": ("needs you" if need == 1 else "need you") if need else "all quiet",
            "nodes": [{"t": a["name"], "d": (a["report"] or {}).get("headline") or a["job"], "w": 4 if a["state"] == "act" else 2,
                       "fresh": a["state"] == "act"} for a in rows]}


AREAS = [("train", "Training", "/gym", _train), ("fuel", "Fuel", "/nutrition", _fuel),
         ("recover", "Sleep", "/nutrition", _recover), ("scout", "Scout", "/scout/roles", _scout),
         ("body", "Body", "/gym#progress", _body), ("scents", "Scents", "/fragrances", _scents),
         ("agents", "Agents", "/agents", _agents)]


def _next(today, areas):
    """What is worth doing now, from facts alone. Most urgent first."""
    t = datetime.strptime(today, "%Y-%m-%d").date()
    own = [{"t": f"{s['company']}: {s['step']}, {s['when']}", "page": "/scout/roles#tracker", "hot": s["left"] <= 3} for s in my_steps(today)[:2]]
    out = []
    for r in fresh_roles(today):
        if not r["closing_date"]:
            continue
        left = (datetime.strptime(str(r["closing_date"])[:10], "%Y-%m-%d").date() - t).days
        if left <= 14:
            when = "today" if left == 0 else "tomorrow" if left == 1 else f"in {left} days"
            out.append({"t": f"{r['company'] or r['title']} closes {when}", "page": "/scout/roles", "hot": left <= 3})
    out = own + out[:3 - len(own)]
    if "recover" in areas and not db.get_sleep(today):
        out.append({"t": "Last night's sleep isn't logged", "fill": "slept 7.5h 4/5"})
    last = _rows("SELECT MAX(date) AS d FROM gym_sessions")[0]["d"]
    if last:
        gap = (t - datetime.strptime(str(last)[:10], "%Y-%m-%d").date()).days
        if gap >= 3:
            out.append({"t": f"No training logged for {gap} days", "page": "/gym"})
    w = _rows("SELECT MAX(date) AS d FROM gym_body_stats")[0]["d"]
    if w and (t - datetime.strptime(str(w)[:10], "%Y-%m-%d").date()).days >= 7:
        out.append({"t": "Weight is over a week old", "fill": "weight "})
    return out[:5]


def _waiting():
    """Reminders from the last few days that haven't been cleared, as the Day page counts them."""
    recent = (datetime.now() - timedelta(days=4)).isoformat(" ")
    return sum(1 for n in db.get_notifications(50) if not n["is_read"] and str(n["created_at"]).replace("T", " ") > recent)


def snapshot():
    today = db.today_str()
    areas = []
    for key, name, page, fn in AREAS:
        try:
            a = fn(today)
        except Exception as e:  # one broken area must not blank the screen
            logger.error("hive area %s failed: %s", key, e)
            a = None
        if a:
            areas.append({"key": key, "name": name, "page": page, **a})
    m = db.get_daily_macros(today)
    sets = _rows("SELECT COUNT(*) AS n FROM gym_sets g JOIN gym_sessions s ON s.id = g.session_id WHERE s.date = %s", (today,))[0]["n"]
    try:
        todo = _next(today, {a["key"] for a in areas})
    except Exception as e:
        logger.error("hive next failed: %s", e)
        todo = []
    return {"date": today, "areas": areas, "next": todo, "waiting": _waiting(),
            "today": {"calories": round(m["total_calories"]), "protein": round(m["total_protein"]),
                      "water": round(db.get_water_logged(today) / 1000, 1), "steps": db.get_steps_day_total(today), "sets": sets}}
