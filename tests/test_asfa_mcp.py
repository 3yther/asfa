"""The Claude connector (scripts/asfa_mcp.py): logging, guards and undo."""
import importlib.util
import os

import pytest

pytest.importorskip("mcp")
_spec = importlib.util.spec_from_file_location(
    "asfa_mcp", os.path.join(os.path.dirname(__file__), "..", "scripts", "asfa_mcp.py"))
m = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(m)


@pytest.fixture(autouse=True)
def trusted(monkeypatch):
    monkeypatch.setenv("ASFA_MCP_TRUST_LOCAL", "1")


def test_writes_refused_without_trust_or_token(monkeypatch):
    monkeypatch.delenv("ASFA_MCP_TRUST_LOCAL")
    assert m.log_water(500)["ok"] is False
    assert m.delete_entry("meal", 1)["ok"] is False


def test_every_entry_shows_up_and_can_be_undone():
    before = m.get_day()
    done = [
        m.log_meal("Test meal", 40, 50, 10),
        m.log_sleep(7.5, 4),
        m.log_steps(5000),
        m.log_body_weight(70.5),
        m.log_cardio("cycling", duration_minutes=20, distance_miles=5),
        m.log_spending(3.5, "food"),
        m.log_workout([{"exercise": "Barbell Bench Press", "weight_kg": 60, "reps": 8, "rpe": 8}] * 3,
                      duration_minutes=45),
    ]
    assert all(d["ok"] and d["id"] for d in done), done
    day = m.get_day()
    assert day["macros"]["total_calories"] - before["macros"]["total_calories"] == 450
    assert len(day["gym_sets"]) - len(before["gym_sets"]) == 3
    assert m.db.get_active_session() is None  # logged as finished, not left open
    for d in done:
        assert m.delete_entry(d["kind"], d["id"])["ok"], d
    assert m.get_day() == before


def test_water_adds_and_corrects_but_never_below_zero():
    start = m.get_day()["water_ml"]
    assert m.log_water(500)["day_total_ml"] == start + 500
    assert m.log_water(-500)["day_total_ml"] == start
    assert m.log_water(-(start + 1))["ok"] is False


def test_unclear_input_saves_nothing():
    before = m.get_day()
    r = m.log_workout([{"exercise": "Barbell Bench Press", "weight_kg": 60, "reps": 8},
                       {"exercise": "press", "weight_kg": 50, "reps": 5}])
    assert not r["ok"] and len(r["choose_from"]["press"]) > 1
    assert not m.log_cardio("bike", duration_minutes=10)["ok"]
    with pytest.raises(ValueError):
        m.log_meal("x", 1, 1, 1, date="2099-01-01")
    with pytest.raises(ValueError):
        m.log_sleep(8, 9)
    assert m.get_day() == before
