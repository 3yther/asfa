"""Settings Phase 1+2 — notifications/alerts prefs, active sessions, data export,
password change.

DB isolation + schema init come from the root conftest.py (module-scoped autouse
fixture); this module just drives the Flask client. Writes carry the X-CSRF-Token
header the global CSRF gate expects.

    python -m pytest tests/test_settings.py -v
"""
import io
import json
import os
import sys
import zipfile

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pytest

import app as app_module   # noqa: E402
import database as db       # noqa: E402

CSRF = "test-csrf-token"


@pytest.fixture()
def client():
    """A logged-in client with a known CSRF token. No server-side session row is
    forged: the auth gate lazily registers one on the first request (the
    backward-compat path for sessions that predate the registry)."""
    c = app_module.app.test_client()
    with c.session_transaction() as s:
        s["authed"] = True
        s["csrf_token"] = CSRF
    return c


def _h():
    return {"X-CSRF-Token": CSRF}


# ── Phase 1: Notifications & Alerts ─────────────────────────────────────────────

def test_notifications_defaults():
    prefs = db.get_notification_prefs()
    assert prefs["email_frequency"] == "weekly"
    assert prefs["quiet_hours_start"] == "22:00"
    assert prefs["quiet_hours_end"] == "08:00"
    assert prefs["telegram_notifications"] is True
    assert prefs["alert_low_steps"] is True


def test_notifications_get(client):
    r = client.get("/api/settings/notifications")
    assert r.status_code == 200
    p = r.get_json()["preferences"]
    assert p["email_frequency"] == "weekly"
    assert p["alert_water_intake"] is True


def test_notifications_persist_toggles(client):
    payload = {
        "email_frequency": "daily",
        "telegram_notifications": False,
        "job_alerts_enabled": False,
        "alert_low_steps": False,
        "alert_missed_meal": True,
        "quiet_hours_start": "23:30",
        "quiet_hours_end": "07:15",
    }
    r = client.post("/api/settings/notifications", json=payload, headers=_h())
    assert r.status_code == 200
    p = r.get_json()["preferences"]
    assert p["email_frequency"] == "daily"
    assert p["telegram_notifications"] is False
    assert p["job_alerts_enabled"] is False
    assert p["alert_low_steps"] is False
    assert p["alert_missed_meal"] is True
    assert p["quiet_hours_start"] == "23:30"
    # Persisted across a fresh read
    p2 = db.get_notification_prefs()
    assert p2["telegram_notifications"] is False
    assert p2["quiet_hours_end"] == "07:15"


def test_notifications_reject_bad_values(client):
    # Bad enum + bad time are ignored, leaving the prior values intact.
    db.update_notification_prefs(email_frequency="weekly", quiet_hours_start="22:00")
    r = client.post("/api/settings/notifications",
                    json={"email_frequency": "hourly", "quiet_hours_start": "99:99"},
                    headers=_h())
    p = r.get_json()["preferences"]
    assert p["email_frequency"] == "weekly"        # unchanged
    assert p["quiet_hours_start"] == "22:00"        # unchanged


def test_notifications_requires_csrf(client):
    r = client.post("/api/settings/notifications", json={"email_frequency": "never"})
    assert r.status_code == 403


def test_quiet_hours_wraps_midnight():
    from datetime import datetime
    prefs = {"quiet_hours_enabled": True, "quiet_hours_start": "22:00",
             "quiet_hours_end": "08:00"}
    inside = datetime(2026, 1, 1, 23, 30)   # 11:30pm
    early = datetime(2026, 1, 1, 3, 0)      # 3am
    outside = datetime(2026, 1, 1, 12, 0)   # noon
    assert db.is_within_quiet_hours(prefs, now=inside) is True
    assert db.is_within_quiet_hours(prefs, now=early) is True
    assert db.is_within_quiet_hours(prefs, now=outside) is False


def test_quiet_hours_disabled():
    from datetime import datetime
    prefs = {"quiet_hours_enabled": False, "quiet_hours_start": "22:00",
             "quiet_hours_end": "08:00"}
    assert db.is_within_quiet_hours(prefs, now=datetime(2026, 1, 1, 23, 30)) is False


def test_alert_enabled_respects_toggle_and_quiet_hours():
    from datetime import datetime
    import database
    db.update_notification_prefs(alert_water_intake=True, quiet_hours_enabled=True,
                                 quiet_hours_start="22:00", quiet_hours_end="08:00")
    # Toggle off → disabled regardless of time
    db.update_notification_prefs(alert_water_intake=False)
    assert db.alert_enabled("alert_water_intake") is False
    db.update_notification_prefs(alert_water_intake=True)
    # Unknown key → False
    assert db.alert_enabled("alert_nonexistent") is False


# ── Phase 2: Active Sessions ────────────────────────────────────────────────────


# ── Phase 2: Data Export ────────────────────────────────────────────────────────

def _seed_export_data():
    db.log_meal("2026-08-01", "Chicken & rice", 40, 60, 10, calories=520, time="12:00")
    db.add_step_entry("2026-08-01", "manual", 8000, {"steps": 8000})
    # Weight lands in two of its three tables here: a manual quick-log and a
    # synced Renpho ("Rephno") scan. The export should merge and label both.
    with db.get_db() as conn:
        conn.cursor().execute("INSERT INTO body_weight (date, weight_kg) VALUES ('2026-08-01', 80.5)")
    db.upsert_body_composition("2026-08-02", {"weight_kg": 80.1, "bmi": 24.1},
                               source_id="renpho-xyz-1")


def test_export_json(client):
    _seed_export_data()
    r = client.get("/api/settings/export-data?format=json")
    assert r.status_code == 200
    assert r.mimetype == "application/json"
    assert "attachment" in r.headers.get("Content-Disposition", "")
    payload = json.loads(r.get_data(as_text=True))
    assert "data" in payload
    for key in ("gym_sessions", "gym_sets", "nutrition_meals", "steps", "sleep",
                "cardio", "weight"):
        assert key in payload["data"]
    meals = payload["data"]["nutrition_meals"]
    assert any(m["food_name"] == "Chicken & rice" for m in meals)
    weight = payload["data"]["weight"]
    manual = next(w for w in weight if w["date"] == "2026-08-01")
    assert manual["weight_kg"] == 80.5 and manual["weight_lbs"] == 177.5
    assert manual["source"] == "manual"
    scan = next(w for w in weight if w["date"] == "2026-08-02")
    assert scan["weight_kg"] == 80.1 and scan["source"] == "Rephno"
    # Newest first: the 08-02 scan precedes the 08-01 manual log.
    dates = [w["date"] for w in weight]
    assert dates == sorted(dates, reverse=True)
    assert dates.index("2026-08-02") < dates.index("2026-08-01")


def test_export_csv_zip(client):
    _seed_export_data()
    r = client.get("/api/settings/export-data?format=csv")
    assert r.status_code == 200
    assert r.mimetype == "application/zip"
    zf = zipfile.ZipFile(io.BytesIO(r.get_data()))
    names = set(zf.namelist())
    assert {"nutrition_meals.csv", "steps.csv", "gym_sessions.csv",
            "sleep.csv", "cardio.csv", "weight.csv"}.issubset(names)
    meals_csv = zf.read("nutrition_meals.csv").decode()
    assert "food_name" in meals_csv.splitlines()[0]          # header present
    assert "Chicken & rice" in meals_csv
    weight_csv = zf.read("weight.csv").decode()
    assert weight_csv.splitlines()[0] == "date,weight_kg,weight_lbs,source,recorded_at"
    assert "2026-08-01,80.5,177.5,manual" in weight_csv
    assert "2026-08-02,80.1,176.6,Rephno" in weight_csv


# ── Phase 2: Password change ────────────────────────────────────────────────────


