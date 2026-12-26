"""Starting again from a day without losing anything, and what Command makes of your own applications."""
import importlib.util
import json
import os

import pytest

import database as db
from services import hive, morning

spec = importlib.util.spec_from_file_location("day_one", os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts", "day_one.py"))
day_one = importlib.util.module_from_spec(spec)
spec.loader.exec_module(day_one)
DAY = "2026-12-26"


def _all(t):
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute(f"SELECT * FROM {t} ORDER BY id")
        return [dict(r) for r in cur.fetchall()]


@pytest.fixture(autouse=True)
def clean():
    db.make_tables()
    with db.get_db() as conn:
        cur = conn.cursor()
        for t, _ in day_one.TABLES:
            cur.execute(f"DROP TABLE IF EXISTS kept_{t}")
            cur.execute(f"DELETE FROM {t}")
        cur.execute("DELETE FROM scout_programmes")
    yield


def test_old_days_step_aside_and_come_back_whole():
    db.log_body_stat("2026-08-24", 79.1)
    db.log_body_stat(DAY, 73)
    db.add_meal("2026-08-20", "oats", 20, 60, 8, 400) if hasattr(db, "add_meal") else None
    before = {t: _all(t) for t, _ in day_one.TABLES}
    assert day_one.start(DAY, dry=True)["gym_body_stats"] == 1
    assert {t: _all(t) for t, _ in day_one.TABLES} == before            # a dry run changes nothing
    day_one.start(DAY)
    assert [r["weight_kg"] for r in _all("gym_body_stats")] == [73]
    assert db.kv_get("day_one") == DAY
    assert day_one.start(DAY) == {}                                     # twice is the same as once
    day_one.undo()
    assert {t: _all(t) for t, _ in day_one.TABLES} == before


def test_a_new_start_still_has_a_training_area():
    if not db.get_all_routines():
        db.seed_gym_routines()
    a = hive._train(DAY)
    assert a["stat"] == "0" and a["nodes"] and all("not logged" in n["d"] for n in a["nodes"])


def test_supplements_can_be_none():
    assert db.supplements() == db.SUPPLEMENTS
    db.kv_set("supplements", json.dumps([]))
    try:
        assert db.supplements() == [] and db.get_supplements_streak() == 0
    finally:
        db.kv_set("supplements", "")
    assert db.supplements() == db.SUPPLEMENTS


def _apply(company, stage, step="", when=""):
    db.upsert_scout_programme(company, "Software", {}, {"stage": stage, "next_step": step, "next_step_date": when})


def test_your_own_next_steps_come_first():
    _apply("Northwind (NW)", "applied", "Register for the Open Evening by 4 Jan 2027, then attend", "2027-01-04")
    _apply("Halden", "applied", "Finish the test", "2026-12-20")        # gone by
    _apply("Bluepeak", "rejected", "Reply", "2026-12-28")               # over
    _apply("Larkfield", "applied", "Wait", "Feb-May 2027")              # not a day
    assert [(s["company"], s["step"], s["when"]) for s in hive.my_steps(DAY)] == [("Northwind", "register for the Open Evening", "by 4 Jan")]
    assert hive._next(DAY, {})[0]["t"] == "Northwind: register for the Open Evening, by 4 Jan"
    day = morning.datetime.strptime(DAY, "%Y-%m-%d").date()
    assert morning.mine(day) == {"t": "Northwind: register for the Open Evening", "d": "By 4 Jan", "page": "/scout/roles#tracker", "hot": False}


def test_no_nudge_to_apply_where_you_already_have(monkeypatch):
    role = lambda c: {"company": c, "title": "x", "closing_date": "2026-12-30"}
    monkeypatch.setattr(hive, "_open_roles", lambda t: [role("Acme"), role("Northwind UK PLC"), role("Halden (U.K.) Ltd")])
    _apply("Northwind UK", "applied")
    _apply("Halden", "interested")
    assert [r["company"] for r in hive.fresh_roles(DAY)] == ["Halden (U.K.) Ltd", "Acme"]
