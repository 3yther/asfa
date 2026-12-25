"""The desktop's morning summary."""
from datetime import date, timedelta

import pytest

import app as A
import database as db
from services import crew, morning

FRI = date(2027, 1, 8)


@pytest.fixture(autouse=True)
def quiet(monkeypatch):
    monkeypatch.setattr(morning, "_open_roles", lambda t: [])
    monkeypatch.setattr(crew, "report", lambda i: None)
    monkeypatch.setattr(crew, "_lifts", lambda: {})


def _role(co, day):
    return {"title": "Software Engineer", "company": co, "closing_date": day.isoformat()}


def test_one_role_is_named_and_urgent_the_day_before(monkeypatch):
    monkeypatch.setattr(morning, "_open_roles", lambda t: [_role("BT", FRI + timedelta(days=1))])
    x = morning.roles(FRI)
    assert x["t"] == "BT closes tomorrow" and x["hot"]


def test_several_roles_are_counted_and_far_ones_left_out(monkeypatch):
    monkeypatch.setattr(morning, "_open_roles", lambda t: [_role("BT", FRI + timedelta(days=3)), _role("Arm", FRI + timedelta(days=6)), _role("Far", FRI + timedelta(days=30))])
    x = morning.roles(FRI)
    assert x["t"] == "2 roles close this week" and x["d"] == "BT is first, on Monday" and not x["hot"]


def test_todays_session_comes_from_the_routine_with_a_target(monkeypatch):
    monkeypatch.setattr(db, "get_all_routines", lambda: [{"id": 1, "name": "Upper B · Friday", "description": "Light upper"}])
    monkeypatch.setattr(db, "get_routine", lambda i: {"exercises": [{"name": "Bench"}]})
    monkeypatch.setattr(crew, "_lifts", lambda: {"Bench": {(FRI - timedelta(days=3)).isoformat(): [(60.0, 10)]}})
    assert morning.gym(FRI) == {"t": "Upper B today", "d": "Bench, aim for 62.5 kg x 8", "page": "/gym"}
    x = morning.gym(FRI + timedelta(days=1))
    assert x["t"] == "Rest day" and x["d"].startswith("Upper B is next")


def test_after_a_long_break_it_goes_lighter(monkeypatch):
    monkeypatch.setattr(db, "get_all_routines", lambda: [{"id": 1, "name": "Upper B · Friday", "description": ""}])
    monkeypatch.setattr(db, "get_routine", lambda i: {"exercises": [{"name": "Bench"}]})
    monkeypatch.setattr(crew, "_lifts", lambda: {"Bench": {(FRI - timedelta(days=60)).isoformat(): [(60.0, 8)]}})
    assert morning.gym(FRI)["d"] == "Bench, ease back in at about 50 kg"


def test_agents_dont_repeat_what_is_already_said(monkeypatch):
    f = crew._f
    monkeypatch.setattr(crew, "report", lambda i: {"items": [{**f("Closes soon", level="act"), "from": "oracle"}, {**f("No backups found", "folder", "act"), "from": "warden"}]})
    assert morning.found(FRI)["t"] == "No backups found"


def test_one_broken_part_doesnt_lose_the_rest(monkeypatch):
    monkeypatch.setattr(morning, "_open_roles", lambda t: 1 / 0)
    monkeypatch.setattr(crew, "report", lambda i: {"items": [{**crew._f("Look", level="act"), "from": "warden"}]})
    assert "Look" in [x["t"] for x in morning.summary(FRI)["lines"]]


def test_strangers_cant_read_it():
    assert A.app.test_client().get("/api/morning", headers={"X-Forwarded-For": "8.8.8.8"}).status_code in (401, 302)
