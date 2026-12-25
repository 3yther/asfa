"""ASFA_LOCAL_NO_LOGIN: the owner's own machine skips the login; nothing else does."""
import pytest

import app as app_module

HOST = {"Host": "127.0.0.1:5050"}


@pytest.fixture
def fresh(monkeypatch):
    monkeypatch.setenv("ASFA_LOCAL_NO_LOGIN", "1")
    monkeypatch.setattr(app_module, "_IS_PROD", False)
    return lambda: app_module.app.test_client()


def test_own_machine_goes_straight_in(fresh):
    c = fresh()
    assert c.get("/gym", headers=HOST).status_code == 200
    assert c.get("/api/nutrition/today", headers=HOST).status_code == 200
    r = fresh().get("/login", headers=HOST)
    assert r.status_code == 302 and "login" not in r.headers["Location"]


def test_writes_still_need_the_csrf_token(fresh):
    c = fresh()
    c.get("/gym", headers=HOST)
    assert c.post("/api/finance/transaction", json={}, headers=HOST).status_code in (403, 404)
    assert fresh().post("/api/settings/change-password", json={}, headers=HOST).status_code == 403


@pytest.mark.parametrize("headers", [
    {"Host": "evil.example"},                                   # DNS rebinding
    {"Host": "evil.example:5050"},
    {**HOST, "X-Forwarded-For": "100.64.0.9"},                  # Tailscale Serve / tunnel
    {**HOST, "Tailscale-User-Login": "someone@example.com"},
    {**HOST, "Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "no-cors"},
    {**HOST, "Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "navigate",
     "Sec-Fetch-Dest": "document"},                             # fine for a page, not for /api
])
def test_everything_else_is_refused(fresh, headers):
    assert fresh().get("/api/nutrition/today", headers=headers).status_code == 401


def test_another_computer_is_refused(fresh):
    r = fresh().get("/api/nutrition/today", headers=HOST, environ_base={"REMOTE_ADDR": "192.168.1.20"})
    assert r.status_code == 401


def test_link_from_elsewhere_can_open_a_page(fresh):
    r = fresh().get("/gym", headers={**HOST, "Sec-Fetch-Site": "cross-site",
                                     "Sec-Fetch-Mode": "navigate", "Sec-Fetch-Dest": "document"})
    assert r.status_code == 200


def test_off_by_default_and_off_when_hosted(fresh, monkeypatch):
    monkeypatch.setattr(app_module, "_IS_PROD", True)
    assert fresh().get("/api/nutrition/today", headers=HOST).status_code == 401
    monkeypatch.setattr(app_module, "_IS_PROD", False)
    monkeypatch.delenv("ASFA_LOCAL_NO_LOGIN")
    assert fresh().get("/api/nutrition/today", headers=HOST).status_code == 401
