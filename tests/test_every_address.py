"""Every address ASFA has, at once: strangers get nothing, and nonsense gets a plain answer instead of a crash."""
import re

import pytest

import app as A
import database as db

RULES = sorted({(r.rule, m) for r in A.app.url_map.iter_rules() for m in r.methods - {"HEAD", "OPTIONS"}})
WRITES = [(r, m) for r, m in RULES if m != "GET"]
OUTSIDE = {"/api/scout/scan"}                       # goes to the web, so it isn't called from here


def address(rule, value):
    return re.sub(r"<(?:(\w+):)?\w+>", lambda m: "999999" if m[1] == "int" else value, rule)


@pytest.fixture
def mac():
    c = A.app.test_client()
    with c.session_transaction() as s:
        s["csrf_token"] = "tok"
    c.environ_base["HTTP_X_CSRF_TOKEN"] = "tok"
    return c


@pytest.fixture(autouse=True)
def no_web(monkeypatch):
    import requests

    def refuse(*a, **k):
        raise requests.ConnectionError("tests don't use the web")
    monkeypatch.setattr(requests.Session, "request", refuse)


@pytest.mark.parametrize("rule,method", RULES)
def test_strangers_get_nothing(rule, method):
    r = A.app.test_client().open(address(rule, "x"), method=method, headers={"X-Forwarded-For": "8.8.8.8"}, json={} if method != "GET" else None)
    assert r.status_code == 403


@pytest.mark.parametrize("rule", [r for r, m in RULES if m == "GET"])
@pytest.mark.parametrize("value", ["x", "2026-13-45", "%00", "é" * 40])
def test_reading_nonsense_never_crashes(mac, rule, value):
    r = mac.get(address(rule, value) + f"?days={value}&limit={value}&date={value}&q={value}&month={value}&hour={value}&page={value}")
    assert r.status_code < 500, r.text[:200]


BODIES = [{}, [], "text", 7, None, {"unknown": 1}]
NAMES = ["amount", "date", "ml", "weight", "weight_kg", "reps", "sets", "score", "content", "title", "name", "food_name", "protein", "carbs", "fat", "calories",
         "duration", "duration_seconds", "quality", "steps", "progress", "status", "stage", "id", "job_id", "exercise_id", "session_id", "routine_id", "company", "role",
         "category", "text", "kind", "dt", "theme", "filters", "channels", "enabled", "watching", "hours", "taken", "rating", "fragrance_id", "exercises", "items", "days",
         "meal_id", "quantity", "servings", "grams", "unit", "time", "notes", "rpe", "distance", "type", "url", "water_goal", "calorie_goal", "steps_goal", "metric_date",
         "quiet_hours_start", "email_frequency", "barcode", "sector", "aliases", "applied_date"]
VALUES = ["", "abc", -1, 0, 1e300, float("nan"), "9" * 400, True, None, [], [1, "a", None], {"a": 1}, "2026-02-31", "x" * 5000, "' OR 1=1 --", "\x00"]


@pytest.mark.parametrize("rule,method", WRITES)
def test_writing_nonsense_never_crashes(mac, rule, method):
    if rule in OUTSIDE:
        pytest.skip("uses the web")
    for body in BODIES + [dict.fromkeys(NAMES, v) for v in VALUES]:
        r = mac.open(address(rule, "x"), method=method, json=body)
        assert r.status_code < 500, (body if not isinstance(body, dict) else {k: str(v)[:20] for k, v in list(body.items())[:2]}, r.text[:200])


def test_one_huge_request_is_turned_away(mac):
    r = mac.post("/api/reflection", data=b"x" * (17 * 1024 * 1024), content_type="application/json")
    assert r.status_code == 413 and "16 MB" in r.json["message"]


def test_a_missing_page_looks_like_asfa_and_a_missing_api_answers_in_json(mac):
    page = mac.get("/nowhere")
    assert page.status_code == 404 and "Back to Command" in page.text and "after.css" in page.text
    assert mac.get("/api/nowhere").json["message"]


def test_a_crash_is_logged_and_says_nothing_private(mac, monkeypatch, caplog):
    def boom(*a, **k):
        raise RuntimeError("the secret is swordfish")
    monkeypatch.setattr(db, "get_goals", boom)
    r = mac.get("/api/goals")
    assert r.status_code == 500 and "swordfish" not in r.text
    assert "RuntimeError" in caplog.text
