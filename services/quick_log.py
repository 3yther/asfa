"""Turn one plain sentence into a log entry, with fixed rules rather than an AI.

Behind the command bar on the Command screen, so it works with no API key, no
credit and no network. Every rule is a pattern below; anything that matches
none of them is refused with examples instead of being guessed at.

    500ml water            8,000 steps           slept 7.5h 4/5
    weight 77.2            bench 60kg 3x8        open gym
"""
import re
from datetime import datetime

import database as db

PAGES = {"command": "/", "home": "/", "gym": "/gym", "training": "/gym", "workout": "/gym",
         "fuel": "/nutrition", "food": "/nutrition", "nutrition": "/nutrition",
         "scout": "/scout/roles", "roles": "/scout/roles", "apprenticeships": "/scout/roles",
         "scents": "/fragrances", "fragrances": "/fragrances",
         "agents": "/agents", "system": "/system",
         "mission control": "/mission-control", "portfolio": "/portfolio", "plan": "/gym/plan",
         "day": "/day", "my day": "/day", "reminders": "/day", "goals": "/day", "money": "/day", "tracker": "/scout/roles#tracker"}
EXAMPLES = "Try “500ml water”, “8000 steps”, “slept 7.5h 4/5”, “weight 77.2” or “barbell bench 60kg 3x8”."
_N = r"(\d+(?:[.,]\d+)?)"


def _num(s):
    return float(s.replace(",", "."))


def _int(s):
    return int(re.sub(r"[,\s]", "", s))


_ONES = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
                                    "sixteen seventeen eighteen nineteen".split())}
_TENS = {w: 10 * i for i, w in enumerate("twenty thirty forty fifty sixty seventy eighty ninety".split(), 2)}
_COUNT = "|".join([*_ONES, *_TENS, "hundred", "thousand"])
_WORDS = re.compile(rf"\b(?:{_COUNT})(?:(?: and)?[ -](?:{_COUNT}))*\b")


def _figure(m):
    total = part = 0
    for w in re.split(r"[ -]", m[0]):
        if w in _ONES:
            part += _ONES[w]
        elif w in _TENS:
            part += _TENS[w]
        elif w == "hundred":
            part = (part or 1) * 100
        elif w == "thousand":
            total, part = total + (part or 1) * 1000, 0
    return str(total + part)


def spoken(t):
    """What you say, as what you would have typed: "bench press sixty kilos three sets of eight" becomes
    "bench press 60 kg 3x8". Typed text passes through unchanged."""
    t = _WORDS.sub(_figure, re.sub(r"\ban? (?=hundred|thousand)", "", t))
    t = re.sub(r"\bhalf an? (hour|lit(?:re|er))\b", r"0.5 \1", t)
    t = re.sub(r"(\d+) (?:and a half|point 5)\b", r"\1.5", t)
    t = re.sub(r"(\d+) point (\d)", r"\1.\2", t)
    t = re.sub(r"\b(?:millilit(?:re|er)s?|mils?|mls)\b", "ml", t)
    t = re.sub(r"\b(?:kilos?|kilogram(?:me)?s?|kgs)\b", "kg", t)
    t = re.sub(r"(\d+) sets? (?:of|by|x) (\d+)", r"\1x\2", t)
    t = re.sub(r"(\d+(?:\.\d+)?)\s*(?:hours?|hrs?),? (?:and )?(?:quality |rated |it was )?([1-5])(?: out of 5|/5)\b", r"\1h \2/5", t)
    return re.sub(r"^(?:i |i've |please |can you |log that i )+", "", t)


def _no(msg, **extra):
    return {"ok": False, "message": msg, **extra}


def find_exercise(name):
    """(exercise, None) for one clear match, else (None, candidate names)."""
    rows = db.get_all_exercises()
    want = " ".join((name or "").lower().split())
    for r in rows:
        if r["name"].lower() == want:
            return r, None
    words = want.split()
    hits = [r for r in rows if words and all(w in r["name"].lower() for w in words)]
    if len(hits) == 1:
        return hits[0], None
    return None, [r["name"] for r in hits]


def _water(m, today):
    ml = _num(m["n"]) * (1000 if m["u"].startswith("l") else 1)
    if not 10 <= ml <= 5000:
        return _no("That's not a likely amount of water. Use something between 10ml and 5 litres.")
    ml = int(ml)
    db.log_water(today, ml)
    db.log_hydration(today, ml)
    db.kv_set("last_water_ts", datetime.now().isoformat())
    return {"ok": True, "area": "fuel", "undo": {"kind": "water", "id": ml},
            "message": f"{ml} ml added. {db.get_water_logged(today) / 1000:.1f} L today."}


def _steps(m, today):
    n = _int(m["n"])
    if not 1 <= n <= 100000:
        return _no("Steps need to be between 1 and 100,000.")
    row = db.add_step_entry(today, "manual", n, {"via": "command bar"})
    return {"ok": True, "area": "recover", "undo": {"kind": "steps", "id": row["id"]},
            "message": f"{n:,} steps added. {db.get_steps_day_total(today):,} today."}


def _weight(m, today):
    kg = _num(m["n"])
    if not 30 <= kg <= 300:
        return _no("Weight needs to be in kg, between 30 and 300.")
    db.log_body_stat(today, kg, "command bar")
    rows = [r for r in db.get_body_stats(5) if str(r["date"]) == today]
    return {"ok": True, "area": "body", "undo": {"kind": "weight", "id": max(r["id"] for r in rows)},
            "message": f"Weight logged at {kg:g} kg."}


def _sleep(m, today):
    h = _num(m["n"])
    if not 0.5 <= h <= 24:
        return _no("Sleep needs to be between half an hour and 24 hours.")
    if not m["q"]:
        return _no(f"How well did you sleep, 1 to 5? Type “slept {h:g}h 4/5”.")
    row, err = db.log_sleep_entry(today, h, int(m["q"]))
    if err:
        return _no("Last night is already logged.")
    db.log_sleep(today, h)
    return {"ok": True, "area": "recover", "undo": {"kind": "sleep", "id": row["id"]},
            "message": f"{h:g} hours logged, {m['q']} out of 5."}


def _session_today(today):
    """Today's gym session, made if there isn't one yet."""
    for s in db.get_recent_sessions(5):
        if str(s["date"]) == today:
            return s["id"]
    return db.create_session(None, today, datetime.now().isoformat(), "command bar")


def _retotal(sid):
    sets = db.get_session_sets(sid)
    if not sets:
        db.delete_session(sid)
        return
    volume = sum(float(s["weight_kg"] or 0) * int(s["reps"] or 0) for s in sets)
    with db.get_db() as conn:
        ph = "%s" if db.USE_POSTGRES else "?"
        conn.cursor().execute(
            f"UPDATE gym_sessions SET total_volume_kg = {ph}, total_sets = {ph}, "
            f"end_time = COALESCE(end_time, {ph}) WHERE id = {ph}",
            (round(volume, 1), len(sets), datetime.now().isoformat(), sid))


def _lift(m, today):
    ex, options = find_exercise(m["ex"])
    if not ex:
        if options:
            return _no("Which one: " + ", ".join(options[:5]) + "?", options=options[:5])
        return _no(f"No exercise called “{m['ex'].strip()}”.")
    kg, n, reps = _num(m["n"]), int(m["sets"] or 1), int(m["reps"])
    if kg > 600 or not 1 <= n <= 20 or not 1 <= reps <= 200:
        return _no("Those numbers don't look right. The order is weight, then sets x reps: “60kg 3x8”.")
    sid = _session_today(today)
    done = [s for s in db.get_session_sets(sid) if s["exercise_id"] == ex["id"]]
    ids, pr = [], False
    for i in range(n):
        r = db.log_set(sid, ex["id"], len(done) + i + 1, "working", kg, reps)
        ids.append(r["id"])
        pr = pr or r["is_pr"]
    _retotal(sid)
    return {"ok": True, "area": "train", "pr": pr, "undo": {"kind": "sets", "id": ids},
            "message": f"{ex['name']}, {kg:g} kg, {n} x {reps}." + (" New personal record." if pr else "")}


def _open(m, today):
    page = PAGES.get(m["p"].strip())
    return {"ok": True, "open": page, "message": f"Opening {m['p'].strip()}."} if page else _no(f"There's no page called “{m['p'].strip()}”.")


RULES = [
    (re.compile(r"^(?:log |add |drank |drink )?(?P<n>\d+(?:[.,]\d+)?)\s*(?P<u>ml|l|litres?|liters?)(?: (?:of )?water)?$"), _water),
    (re.compile(r"^(?:log |add )?water (?P<n>\d+(?:[.,]\d+)?)\s*(?P<u>ml|l|litres?|liters?)?$"),
     lambda m, t: _water({"n": m["n"], "u": m["u"] or "ml"}, t)),
    (re.compile(r"^(?:log |add |walked )?(?P<n>\d[\d, ]*) steps$"), _steps),
    (re.compile(r"^(?:log |add )?steps (?P<n>\d[\d,]*)$"), _steps),
    (re.compile(r"^(?:log |my )?(?:body ?)?weigh(?:t|ed)?(?: is)? (?P<n>\d+(?:[.,]\d+)?)\s*(?:kg)?$"), _weight),
    (re.compile(r"^(?:log |i )?sle(?:pt|ep)(?: for)? (?P<n>\d+(?:[.,]\d+)?)\s*(?:h|hrs?|hours?)?(?:[ ,]+(?P<q>[1-5])(?:\s*/\s*5| out of 5)?)?$"), _sleep),
    (re.compile(r"^(?:log )?(?P<ex>[a-z][a-z0-9 \-/']*?) (?P<n>\d+(?:[.,]\d+)?)\s*kg[ ,]+(?:for )?(?:(?P<sets>\d+)\s*(?:x|×|sets of)\s*)?(?P<reps>\d+)(?: reps)?$"), _lift),
    (re.compile(r"^(?:open|go to|show(?: me)?|take me to) (?:the |my )?(?P<p>[a-z ]+?)(?: page)?$"), _open),
]


def run(text, today=None):
    t = " ".join((text or "").lower().replace("’", "'").split()).rstrip(".!")
    t = spoken(t)
    if not t:
        return _no(EXAMPLES)
    if len(t) > 200:
        return _no("That's too long. One thing at a time.")
    if t in PAGES:
        return {"ok": True, "open": PAGES[t], "message": f"Opening {t}."}
    for pat, fn in RULES:
        m = pat.match(t)
        if m:
            return fn(m if isinstance(m, dict) else m.groupdict(), today or db.today_str())
    return _no("I didn't get that. " + EXAMPLES)


def undo(kind, ref, today=None):
    """Take back one entry made by run(). Personal records and XP stay, as everywhere else in ASFA."""
    today = today or db.today_str()
    ph = "%s" if db.USE_POSTGRES else "?"
    if kind == "water":
        ml = int(ref)
        if not 0 < ml <= db.get_water_logged(today):
            return False
        db.log_water(today, -ml)
        db.log_hydration(today, -ml)
        return True
    if kind == "sets":
        sid = None
        for i in list(ref)[:20]:
            with db.get_db() as conn:
                cur = conn.cursor()
                cur.execute(f"SELECT session_id FROM gym_sets WHERE id = {ph}", (int(i),))
                row = cur.fetchone()
            if row:
                sid = row["session_id"]
                db.delete_set(int(i))
        if sid:
            _retotal(sid)
        return sid is not None
    table = {"steps": "steps", "weight": "gym_body_stats", "sleep": "sleep"}.get(kind)
    if not table:
        return False
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute(f"DELETE FROM {table} WHERE id = {ph} AND date = {ph}", (int(ref), today))
        gone = (cur.rowcount or 0) > 0
        if gone and kind == "sleep":
            cur.execute(f"UPDATE habits SET sleep_hours = 0 WHERE date = {ph}", (today,))
    return gone
