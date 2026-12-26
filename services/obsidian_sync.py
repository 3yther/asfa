"""Writes one short note a day into your Obsidian vault, once you switch it on in System.

It only ever touches its own files, `Life/ASFA Days/ASFA <date>.md`, and each carries the tag `ai-written`. If you edit
one, ASFA sees that it no longer matches what it wrote and leaves it alone from then on.
"""
import hashlib
import logging
import os
from datetime import timedelta

import database as db
from services import crew

logger = logging.getLogger("asfa.obsidian")
FOLDER = os.path.join("Life", "ASFA Days")


def vault():
    return os.path.expanduser(os.environ.get("CREW_VAULT", "~/Library/Mobile Documents/iCloud~md~obsidian/Documents/Amir"))


def day_lines(day: str) -> list:
    """What was logged on one day, leaving out anything that wasn't."""
    out = []
    m = db.get_daily_macros(day)
    if m["total_calories"]:
        out.append(f"Food: {m['total_calories']:,.0f} calories, {m['total_protein']:.0f} g protein")
    water = db.get_water_logged(day)
    if water:
        out.append(f"Water: {water / 1000:.1f} L")
    steps = db.get_steps_day_total(day)
    if steps:
        out.append(f"Steps: {steps:,}")
    night = db.get_sleep(day)
    if night:
        out.append(f"Sleep: {float(night['duration']):g} hours, {night['quality']} out of 5")
    sets = crew._rows("SELECT e.name, COUNT(*) AS n, MAX(g.weight_kg) AS kg FROM gym_sets g JOIN gym_exercises e ON e.id = g.exercise_id "
                      "JOIN gym_sessions s ON s.id = g.session_id WHERE s.date = %s GROUP BY e.name ORDER BY MIN(g.id)", (day,))
    out += [f"{r['name']}: {crew._n(r['n'], 'set')}" + (f", up to {float(r['kg']):g} kg" if r["kg"] else "") for r in sets]
    out += [f"{r['score']} out of 10" + (f": {r['content']}" if r["content"] else "") for r in db.get_reflections(14) if str(r["date"])[:10] == day]
    return out


def _mark(text):
    return hashlib.sha256(text.encode()).hexdigest()


def write_day(day: str) -> str:
    """Returns 'written', 'same', 'empty', 'yours' (you edited it) or 'no vault'."""
    root = vault()
    if not os.path.isdir(root):
        return "no vault"
    lines = day_lines(day)
    path = os.path.join(root, FOLDER, f"ASFA {day}.md")
    key = f"obsidian:{day}"
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            if _mark(fh.read()) != db.kv_get(key):
                return "yours"
    elif not lines:
        return "empty"
    text = "---\ntags: [asfa, ai-written]\n---\n\n" + f"# ASFA, {day}\n\n" + "\n".join(f"- {x}" for x in lines) + "\n\nPart of [[Life]].\n"
    if db.kv_get(key) == _mark(text) and os.path.exists(path):
        return "same"
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)
    db.kv_set(key, _mark(text))
    return "written"


def sync(days: int = 3) -> dict:
    """Today and the last couple of days, so a Mac that was asleep at midnight still gets yesterday right."""
    if not db.get_notification_prefs().get("obsidian_daily"):
        return {"on": False}
    today = crew._today()
    return {"on": True, **{d: write_day(d) for d in ((today - timedelta(days=i)).isoformat() for i in range(days))}}
