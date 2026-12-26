"""Start again from a chosen day, and keep everything from before it.

    python scripts/day_one.py 2026-12-26 [--dry-run]
    python scripts/day_one.py --undo

Everything logged before that day is moved, not deleted: each row goes into a table called kept_<name> in the same database,
and only then leaves the live one, in a single transaction that is checked before it is saved. So averages, streaks, ranks and
"last logged" begin on the day. --undo puts every row back. Your scents, routines, exercises, Scout and the bots aren't touched.
It prints counts, never what is in a row.
"""
import argparse
import os
import sys
from datetime import date

from dotenv import load_dotenv

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
load_dotenv(os.path.join(ROOT, ".env"))      # the same database as the app, not an empty one beside it
import database as db  # noqa: E402

DAY = "substr(CAST({c} AS TEXT), 1, 10) < {ph}"
ALL = "1 = 1"
# what marks a row as old: a column holding its day, its session, or simply being there (ranks and records add up everything so far)
TABLES = [
    ("gym_sets", "session_id IN (SELECT id FROM gym_sessions WHERE " + DAY.format(c="date", ph="{ph}") + ")"),
    ("gym_sessions", "date"), ("gym_prs", "achieved_at"), ("gym_xp", ALL), ("gym_muscle_ranks", ALL), ("gym_rest_days", "date"),
    ("gym_body_stats", "date"), ("body_weight", "date"), ("body_composition", "date_scanned"), ("cardio_sessions", "date"),
    ("meals", "date"), ("sleep", "date"), ("hydration_log", "date"), ("habits", "date"), ("steps", "date"),
    ("meal_prep_usage", ALL), ("meal_prep_items", ALL), ("meal_preps", ALL), ("supplements_log", "taken_at"), ("spending", "date"),
    ("fragrance_wears", "date"), ("workout_goals", "created_at"), ("progression_targets", "created_at"),
]


def _exists(cur, t):
    if db.USE_POSTGRES:
        cur.execute("SELECT to_regclass(%s) AS t", (t,))
        return cur.fetchone()["t"] is not None
    cur.execute("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", (t,))
    return cur.fetchone() is not None


def _count(cur, t, where=ALL, params=()):
    cur.execute(f"SELECT COUNT(*) AS n FROM {t} WHERE {where}", params)
    return cur.fetchone()["n"]


def _columns(cur, t):
    cur.execute(f"SELECT * FROM {t} LIMIT 0")
    return [c[0] for c in cur.description]


def start(day, dry=False):
    ph, moved = "%s" if db.USE_POSTGRES else "?", {}
    date.fromisoformat(day)
    with db.get_db() as conn:
        cur = conn.cursor()
        for t, rule in TABLES:
            if not _exists(cur, t):
                continue
            where = rule if " " in rule else DAY.format(c=rule, ph="{ph}")
            where, params = where.replace("{ph}", ph), (day,) if "{ph}" in where else ()
            n = _count(cur, t, where, params)
            if not n:
                continue
            moved[t] = n
            if dry:
                continue
            keep, live = "kept_" + t, _count(cur, t)
            if not _exists(cur, keep):
                cur.execute(f"CREATE TABLE {keep} AS SELECT * FROM {t} WHERE 1 = 0")
            had, cols = _count(cur, keep), ", ".join(_columns(cur, keep))
            cur.execute(f"INSERT INTO {keep} ({cols}) SELECT {cols} FROM {t} WHERE {where}", params)
            cur.execute(f"DELETE FROM {t} WHERE {where}", params)
            if _count(cur, keep) != had + n or _count(cur, t) != live - n:
                raise RuntimeError(f"{t} didn't add up, so nothing was changed")
    if not dry:
        db.kv_set("day_one", day)
    return moved


def undo():
    back = {}
    with db.get_db() as conn:
        cur = conn.cursor()
        for t, rule in reversed(TABLES):
            keep = "kept_" + t
            if not _exists(cur, keep) or not (n := _count(cur, keep)):
                continue
            if t in ("gym_xp", "gym_muscle_ranks"):     # one running total: the old one replaces the new
                cur.execute(f"DELETE FROM {t}")
            cols = ", ".join(_columns(cur, keep))
            cur.execute(f"INSERT INTO {t} ({cols}) SELECT {cols} FROM {keep} WHERE id NOT IN (SELECT id FROM {t})"
                        + (" AND exercise_id NOT IN (SELECT exercise_id FROM gym_prs)" if t == "gym_prs" else ""))
            back[t] = n
            if not _count(cur, keep, f"id NOT IN (SELECT id FROM {t})"):
                cur.execute(f"DELETE FROM {keep}")
    db.kv_set("day_one", "")
    return back


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    p.add_argument("day", nargs="?")
    p.add_argument("--dry-run", action="store_true")
    p.add_argument("--undo", action="store_true")
    a = p.parse_args()
    if not a.undo and not a.day:
        p.error("give the day to start from, like 2026-12-26")
    done = undo() if a.undo else start(a.day, a.dry_run)
    for t, n in done.items():
        print(f"{n:6}  {t}")
    print("put back" if a.undo else "would be kept aside" if a.dry_run else "kept aside", sum(done.values()), "rows")
