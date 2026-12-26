"""The morning summary shown on the desktop: a few short lines, facts only, most useful first."""
import logging
import re
from datetime import datetime, timedelta

import database as db
from services import crew
from services.hive import _nice, fresh_roles, my_steps

logger = logging.getLogger("asfa.morning")
DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def _when(day, today):
    left = (day - today).days
    return "today" if left <= 0 else "tomorrow" if left == 1 else f"on {DAYS[day.weekday()]}" if left < 7 else f"on {_nice(day)}"


def roles(today):
    rows = fresh_roles(today.isoformat())
    soon = [r for r in rows if r["closing_date"] and crew._day(r["closing_date"]) <= today + timedelta(days=6)]
    if not soon:
        return None
    first = soon[0]
    name, when = first["company"] or first["title"], _when(crew._day(first["closing_date"]), today)
    hot = (crew._day(first["closing_date"]) - today).days <= 1
    if len(soon) == 1:
        return {"t": f"{name} closes {when}", "d": first["title"], "page": "/scout/roles", "hot": hot}
    return {"t": f"{len(soon)} roles close this week", "d": f"{name} is first, {when}", "page": "/scout/roles", "hot": hot}


def mine(today):
    """The next thing one of your own applications needs from you."""
    s = next(iter(my_steps(today.isoformat(), 14)), None)
    return s and {"t": f"{s['company']}: {s['step']}", "d": s["when"][:1].upper() + s["when"][1:], "page": "/scout/roles#tracker", "hot": s["left"] <= 1}


def gym(today):
    """Today's session from your own routine, with the first lift's target."""
    plan = {}
    for r in db.get_all_routines():
        m = re.search(r"\b(" + "|".join(DAYS) + r")\b", r["name"])
        if m:
            plan[m[1]] = {**r, "short": re.sub(r"\W*" + m[1] + r"\W*", "", r["name"]).strip()}
    if not plan:
        return None
    r = plan.get(DAYS[today.weekday()])
    if not r:
        for i in range(1, 7):
            n = plan.get(DAYS[(today.weekday() + i) % 7])
            if n:
                return {"t": "Rest day", "d": f"{n['short']} is next, {_when(today + timedelta(days=i), today)}", "page": "/gym"}
    names = [e.get("name") or e.get("exercise_name") for e in (db.get_routine(r["id"]) or {}).get("exercises", [])]
    plans = crew._targets()
    goals = {x[2]["t"].split(": ")[0]: x[2]["t"].split(": ")[1] for x in plans}
    first = next((n for n in names if n in goals), None)
    say = r.get("description") or ""
    if first:
        say = f"{first}, aim for {goals[first]}"
        if (today - max(crew._day(x[1]) for x in plans)).days >= 14:      # don't send anyone back in at full weight
            kg = round(float(goals[first].split(" kg")[0]) * .85 / 2.5) * 2.5
            say = f"{first}, ease back in at about {kg:g} kg"
    return {"t": f"{r['short']} today", "d": say, "page": "/gym"}


def found(_today):
    """The top thing an agent wants you to see, leaving out what the lines above already say."""
    rep = crew.report("nexus")
    for x in (rep or {}).get("items", []):
        if x["level"] == "act" and x.get("from") not in ("oracle", "forge"):
            return {"t": x["t"], "d": x["d"], "page": x["page"] if str(x.get("page") or "").startswith("/") else "/agents"}
    return None


def summary(today=None):
    today = today or datetime.strptime(db.today_str(), "%Y-%m-%d").date()
    lines = []
    for part in (mine, roles, gym, found):
        try:
            x = part(today)
        except Exception as e:      # one part failing must not cost the rest
            logger.error("morning %s failed: %s", part.__name__, e)
            x = None
        if x:
            lines.append(x)
    return {"date": today.isoformat(), "lines": lines}
