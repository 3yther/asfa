"""Fill an EMPTY database with invented data, for screenshots and click-through tests.

    DATABASE_URL=postgres://... python scripts/demo_data.py
    ASFA_DB_PATH=/tmp/demo.db   python scripts/demo_data.py

It refuses to touch a database that already holds meals or gym sessions, so it can never mix with real entries.
Every name, number and company here is made up.
"""
import os
import random
import sys
from datetime import datetime, timedelta

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ["ASFA_BG_STARTED"] = "1"
import database as db  # noqa: E402
import app  # noqa: E402,F401  (creates every table)

FOODS = [("Porridge and banana", 14, 62, 9), ("Chicken, rice and greens", 52, 71, 12), ("Greek yoghurt", 20, 9, 4), ("Salmon and potatoes", 41, 48, 22),
         ("Protein shake", 27, 5, 3), ("Eggs on toast", 24, 31, 17), ("Turkey wrap", 33, 38, 11), ("Apple", 0, 21, 0)]
LIFTS = [("Barbell Bench Press", 55, .35), ("Lat Pulldown", 48, .3), ("Leg Press", 110, .9), ("Dumbbell Shoulder Press", 18, .12), ("Romanian Deadlift", 65, .4)]
FIRMS = ["Northwind Systems", "Halden Rail", "Bluepeak Energy", "Mercer & Lowe", "Orbit Payments", "Castlegate Bank", "Fennel Robotics"]


def day(n):
    return (db.now_local() - timedelta(days=n)).strftime("%Y-%m-%d")


def rows(sql):
    with db.get_db() as c:
        cur = c.cursor()
        cur.execute(sql)
        return cur.fetchall()


def main():
    db.get_daily_macros(day(0))
    if rows("SELECT id FROM meals LIMIT 1") or rows("SELECT id FROM gym_sessions LIMIT 1"):
        sys.exit("This database already holds entries. Point DATABASE_URL or ASFA_DB_PATH at an empty one.")
    r = random.Random(7)
    db.set_nutrition_goals(150, 280, 70, 2400)
    for n in range(21):
        for i, t in enumerate(["08:10", "13:05", "16:30", "19:20"]):
            if n == 0 and i > 1:
                break
            f, p, c, fat = FOODS[(n + i * 3) % len(FOODS)]
            db.log_meal(day(n), f, p, c, fat, time=t)
        db.log_water(day(n), r.choice([1250, 1750, 2000, 2500]))
        db.add_step_entry(day(n), "manual", r.randint(4200, 12500))
        db.log_sleep_entry(day(n), round(r.uniform(6.1, 8.4), 1), r.randint(2, 5))
        if n % 3 == 0:
            db.log_transaction(day(n), round(r.uniform(3, 42), 2), r.choice(["food", "transport", "fun", "shopping"]), merchant="Corner shop")
    ex = {(x["name"] if hasattr(x, "keys") else x[1]): (x["id"] if hasattr(x, "keys") else x[0]) for x in rows("SELECT id, name FROM gym_exercises")}
    names = list(ex)
    for k in range(12):
        sid = db.create_session(None, day(33 - k * 3), "17:30")
        vol = 0
        for name, base, step in LIFTS:
            eid = ex.get(name) or ex[names[hash(name) % len(names)]]
            for s in range(3):
                w, reps = round((base + k * step * 2) * 2) / 2, r.randint(7, 10)
                db.log_set(sid, eid, s + 1, "working", w, reps, rpe=8)
                vol += w * reps
        db.end_session(sid, "18:35", 65, vol, 15, 120)
    for n in range(0, 40, 4):
        db.log_body_stat(day(n), round(71 + n * .05 + r.uniform(-.2, .2), 1))
    for n in (0, 14, 28):
        db.upsert_body_composition(day(n), {"weight_kg": 71 + n * .05, "body_fat_percent": 15 + n * .05, "muscle_mass_kg": 57})
    db.log_cardio_session(on_date=day(2), type="run", distance_miles=3.1, duration_minutes=27, perceived_effort=6)
    for i, f in enumerate(FIRMS):
        close = (datetime.now() + timedelta(days=[3, 6, 12, 20, 31, 45, 60][i])).strftime("%Y-%m-%d")
        db.add_scout_job(f"{['Software Engineer', 'Data Analyst', 'Cyber Security', 'Cloud Engineer'][i % 4]} Degree Apprentice", f, "London", "£24,000", "apprenticeship",
                         f"https://example.com/role/{i}", "An invented role for screenshots.", "gov_uk", day(i), day(i))
        with db.get_db() as c:
            ph = "%s" if db.USE_POSTGRES else "?"
            c.cursor().execute(f"UPDATE scout_jobs SET listing_type={ph}, closing_date={ph}, level={ph}, external_ref={ph} WHERE url={ph}", ("apprenticeship", close, 6, f"VAC90000{i}", f"https://example.com/role/{i}"))
    for i, st in enumerate(["interested", "applied", "online_assessment", "rejected"]):
        db.add_scout_pipeline_job(f"Technology Apprentice {i + 1}", FIRMS[-i - 1], stage=st, location="London")
    db.add_scout_application("Castlegate Bank", "Technology Apprentice", "London", "website", day(30))
    db.add_goal("Bench 70 kg for five", "5 reps at 70 kg")
    db.save_reflection(day(1), 7, "Good session, early night.")
    from services import crew
    for a in ("oracle", "forge", "quant", "ghost", "ledger", "auto-docs", "pixel"):
        crew.run(a)
    crew.run("nexus")
    print("Demo data is in.")


if __name__ == "__main__":
    main()
