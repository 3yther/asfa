"""The Command screen: its data, and the command bar that logs plain sentences."""
import re

import pytest

import app as A
import database as db
from services import hive, quick_log as q

HOST = {"Host": "127.0.0.1:5050"}


@pytest.fixture
def client():
    c = A.app.test_client()
    page = c.get("/", headers=HOST).get_data(as_text=True)
    c.tok = {**HOST, "X-CSRF-Token": re.search(r'name="csrf-token" content="(\w+)"', page)[1]}
    return c


def test_pages_load(client):
    r = client.get("/", headers=HOST)
    assert r.status_code == 200 and b'id="hive"' in r.data


def test_only_areas_with_something_in_them_appear():
    d = hive.snapshot()
    assert all(a["nodes"] for a in d["areas"])
    before = {a["key"]: a for a in d["areas"]}
    r = q.run("barbell bench 60kg 3x8")
    assert r["ok"], r
    now = {a["key"]: a for a in hive.snapshot()["areas"]}
    bench = [n for n in now["train"]["nodes"] if n["t"] == "Barbell Bench Press"][0]
    assert bench["fresh"]
    assert hive.snapshot()["today"]["sets"] == d["today"]["sets"] + 3
    assert q.undo(r["undo"]["kind"], r["undo"]["id"])
    assert hive.snapshot()["today"]["sets"] == d["today"]["sets"]
    assert set(before) <= set(now)


@pytest.mark.parametrize("text", ["500ml water", "500ml", "log 500ml of water", "0.5l water", "water 500", "drank 500 ml"])
def test_water(text):
    day = db.today_str()
    start = db.get_water_logged(day)
    r = q.run(text)
    assert r["ok"] and db.get_water_logged(day) == start + 500
    assert q.undo("water", r["undo"]["id"]) and db.get_water_logged(day) == start


@pytest.mark.parametrize("text", ["8000 steps", "8,000 steps", "steps 8000", "walked 8000 steps"])
def test_steps(text):
    day = db.today_str()
    start = db.get_steps_day_total(day)
    r = q.run(text)
    assert r["ok"] and db.get_steps_day_total(day) == start + 8000
    assert q.undo("steps", r["undo"]["id"]) and db.get_steps_day_total(day) == start


def test_weight_and_sleep():
    r = q.run("Weight 77.2")
    assert r["ok"] and q.undo("weight", r["undo"]["id"])
    assert not q.run("slept 7.5h")["ok"]          # asks for the quality instead of guessing
    r = q.run("slept 7.5h 4/5")
    assert r["ok"] and not q.run("slept 8 hours 3")["ok"]   # one entry a night
    assert q.undo("sleep", r["undo"]["id"])


def test_sets_join_one_session_a_day():
    a, b = q.run("barbell bench 60kg 3x8"), q.run("barbell row 40kg 8")
    day = [s for s in db.get_recent_sessions(10) if str(s["date"]) == db.today_str()]
    assert len(day) == 1 and day[0]["total_sets"] == 4
    assert q.undo("sets", a["undo"]["id"]) and q.undo("sets", b["undo"]["id"])
    assert not [s for s in db.get_recent_sessions(10) if str(s["date"]) == db.today_str()]


@pytest.mark.parametrize("text", ["", "hello there", "99999ml water", "press 50kg 5", "bench 900kg 5",
                                  "weight 5", "0 steps", "open the fridge", "x" * 400, "'; drop table meals; --"])
def test_anything_unclear_saves_nothing(text):
    before = hive.snapshot()
    r = q.run(text)
    assert not r["ok"] and r["message"]
    assert hive.snapshot() == before


def test_opening_pages():
    assert q.run("open gym")["open"] == "/gym"
    assert q.run("show me my scents")["open"] == "/fragrances"


def test_log_needs_the_csrf_token(client):
    assert client.post("/api/hive/log", json={"text": "500ml water"}, headers=HOST).status_code == 403
    r = client.post("/api/hive/log", json={"text": "500ml water"}, headers=client.tok).get_json()
    assert r["ok"]
    assert client.post("/api/hive/undo", json=r["undo"], headers=client.tok).get_json()["ok"]


def test_scout_never_hands_postgres_a_bool_for_an_integer_column():
    """SQLite takes True for an INTEGER; Postgres stops the whole scan."""
    import inspect
    from services import apprenticeships
    src = inspect.getsource(apprenticeships)
    line = next(l for l in src.splitlines() if "row.needs_review =" in l)
    assert "int(" in line


@pytest.mark.parametrize("said,typed", [
    ("five hundred mils of water", "500 ml of water"),
    ("a thousand millilitres", "1000 ml"),
    ("I drank half a litre of water", "drank 0.5 litre of water"),
    ("eight thousand two hundred and fifty steps", "8250 steps"),
    ("weight seventy seven point two kilos", "weight 77.2 kg"),
    ("barbell bench sixty kilos three sets of eight", "barbell bench 60 kg 3x8"),
    ("barbell bench 62.5 kilograms 5 sets of 5", "barbell bench 62.5 kg 5x5"),
    ("I slept seven and a half hours four out of five", "slept 7.5h 4/5"),
    ("slept for 8 hours, 5 out of 5", "slept for 8h 5/5"),
])
def test_what_you_say_is_logged_like_what_you_type(said, typed):
    assert q.spoken(said.lower()) == typed
    assert any(p.match(typed) for p, _ in q.RULES), typed


@pytest.mark.parametrize("typed", ["500ml water", "0.5l water", "slept 7.5h 4/5", "barbell bench 60kg 3x8", "weight 77.2", "open gym", "steps 8,000"])
def test_typed_text_is_not_changed(typed):
    assert q.spoken(typed) == typed


@pytest.mark.parametrize("said", ["", "one", "the and of", "hundred hundred thousand", "point point", "a", "six seven eight nine ten"])
def test_odd_speech_never_crashes(said):
    assert "message" in q.run(said)


def test_command_counts_the_reminders_waiting():
    db.mark_notifications_read()
    assert hive.snapshot()["waiting"] == 0
    db.add_notification("Drink something", "water")
    assert hive.snapshot()["waiting"] == 1
    db.mark_notifications_read()
    assert hive.snapshot()["waiting"] == 0


def test_the_brain_is_the_microphone(client):
    """No bar at the bottom: the brain starts the mic, and the line to type on waits, hidden, until it is needed."""
    page = client.get("/").get_data(as_text=True)
    assert 'id="mic"' in page and re.search(r'<input id="ask"[^>]* hidden>', page)


def test_you_arrive_to_the_brain_alone(client):
    """The way in from the desktop waits for a click before the page comes up, and there is something to press if you don't know that."""
    assert 'id="wake"' in client.get("/?in=expand").get_data(as_text=True)
