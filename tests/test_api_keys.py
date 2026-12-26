"""Keys made in System: what a device that isn't this Mac may do with one, and what it may not."""
import pytest

import app as asfa
import database as db

AWAY = {"environ_base": {"REMOTE_ADDR": "192.168.1.20"}}   # another device on the same wifi


@pytest.fixture
def mac():
    c = asfa.app.test_client()
    c.get("/api/goals")
    with c.session_transaction() as s:
        c.environ_base["HTTP_X_CSRF_TOKEN"] = s["csrf_token"]
    return c


def make(mac, scope="read"):
    r = mac.post("/api/keys/generate", json={"name": "Watch", "scope": scope})
    assert r.status_code == 201
    return r.json["key"]


def away(url, key=None, method="get", **kw):
    headers = {"Authorization": f"Bearer {key}"} if key else {}
    return getattr(asfa.app.test_client(), method)(url, headers=headers, **AWAY, **kw)


def test_a_key_is_shown_once_and_stored_only_as_a_hash(mac):
    key = make(mac)
    row = mac.get("/api/keys/list").json[0]
    assert key not in str(row) and "key_hash" not in row
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute("SELECT key_hash FROM api_keys")
        assert key not in {r["key_hash"] for r in cur.fetchall()}


def test_a_key_reads_its_own_list_and_nothing_else(mac):
    key = make(mac)
    assert away("/api/nutrition/today", key).status_code == 200
    for url in ("/api/goals", "/api/finance/summary", "/api/keys/list", "/", "/api/export/all-data"):
        assert away(url, key).status_code in (403, 405), url


@pytest.mark.parametrize("key", [None, "", "asfa_wrong", "x" * 500])
def test_no_key_or_a_wrong_one_gets_nothing(key):
    assert away("/api/nutrition/today", key).status_code == 403


def test_a_cancelled_key_stops_at_once(mac):
    key = make(mac)
    kid = mac.get("/api/keys/list").json[0]["id"]
    assert mac.post(f"/api/keys/{kid}/revoke").status_code == 200
    assert away("/api/nutrition/today", key).status_code == 403
    assert mac.post(f"/api/keys/{kid}/revoke").status_code == 404


def test_only_a_health_key_can_write_and_only_health(mac):
    body = {"date": db.today_str(), "steps": 4000}
    assert away("/api/health/sync", make(mac), "post", json=body).status_code == 403
    health = make(mac, "health_sync")
    assert away("/api/health/sync", health, "post", json=body).status_code == 200
    assert away("/api/goals", health, "post", json={"title": "x"}).status_code == 403


def test_a_key_cannot_make_another(mac):
    assert away("/api/keys/generate", make(mac, "health_sync"), "post", json={"name": "x"}).status_code == 403
    assert mac.post("/api/keys/generate", json={"scope": "everything"}).status_code == 400
