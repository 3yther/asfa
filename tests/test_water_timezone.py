"""Water logged just after midnight belongs to the London day, not the UTC one it still is on a server's clock."""
from datetime import datetime
from zoneinfo import ZoneInfo

import app as app_module
import database as db

LONDON = ZoneInfo("Europe/London")


def test_the_day_is_londons():
    assert db.APP_TZ.key == "Europe/London"
    assert app_module._today() == db.today_str()


def test_half_past_midnight_in_summer_is_the_new_day(monkeypatch):
    half_past = datetime(2026, 7, 27, 0, 30, tzinfo=LONDON)            # 23:30 on the 26th in UTC
    monkeypatch.setattr(db, "now_local", lambda: half_past)
    c = app_module.app.test_client()
    with c.session_transaction() as s:
        s["csrf_token"] = "tok"
    r = c.post("/api/nutrition/log-water", json={"amount": 500}, headers={"X-CSRF-Token": "tok"})
    assert r.status_code == 200, r.text
    assert db.get_water_logged("2026-07-27") == 500 and db.get_hydration_total("2026-07-27") == 500
    assert db.get_water_logged("2026-07-26") == 0
