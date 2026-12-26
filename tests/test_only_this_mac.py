"""There is no sign-in, so these are the lock: ASFA answers this Mac and refuses everyone else."""
import re

import pytest

import app as app_module

HOST = {"Host": "127.0.0.1:5050"}
LINK = {"Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "navigate", "Sec-Fetch-Dest": "document"}


@pytest.fixture
def c():
    return app_module.app.test_client()


def test_this_mac_goes_straight_in(c):
    assert c.get("/gym", headers=HOST).status_code == 200
    assert c.get("/api/nutrition/today", headers=HOST).status_code == 200


@pytest.mark.parametrize("headers", [
    {"Host": "evil.example"},                                   # DNS rebinding
    {"Host": "evil.example:5050"},
    {**HOST, "X-Forwarded-For": "100.64.0.9"},                  # Tailscale Serve or a tunnel
    {**HOST, "Tailscale-User-Login": "someone@example.com"},
    {**HOST, "Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "no-cors"},
    {**HOST, "Sec-Fetch-Site": "same-site"},                    # another program's page on localhost
    {**HOST, **LINK},                                           # fine for a page, not for /api
])
def test_everything_else_is_refused(c, headers):
    r = c.get("/api/nutrition/today", headers=headers)
    assert r.status_code == 403 and "total" not in r.text
    assert "csrf" not in r.text.lower() and not r.headers.get("Set-Cookie")


def test_another_computer_is_refused(c):
    for url in ("/", "/gym", "/api/nutrition/today", "/static/js/ui.js"):
        assert c.get(url, headers=HOST, environ_base={"REMOTE_ADDR": "192.168.1.20"}).status_code == 403


def test_a_link_from_elsewhere_can_open_a_page(c):
    assert c.get("/gym", headers={**HOST, **LINK}).status_code == 200


def test_writes_need_this_sessions_token(c):
    assert c.post("/api/goals", json={"title": "x"}, headers=HOST).status_code == 403
    page = c.get("/day", headers=HOST).text
    token = re.search(r'csrf-token" content="(\w{64})"', page)[1]
    assert c.post("/api/goals", json={"title": "x"}, headers=HOST).status_code == 403
    assert c.post("/api/goals", json={"title": "x"}, headers={**HOST, "X-CSRF-Token": "0" * 64}).status_code == 403
    assert c.post("/api/goals", json={"title": "x"}, headers={**HOST, "X-CSRF-Token": token}).status_code == 200


def test_pages_only_run_asfas_own_scripts(c):
    r = c.get("/day", headers=HOST)
    csp = r.headers["Content-Security-Policy"]
    nonce = re.search(r"'nonce-([^']+)'", csp)[1]
    assert "unsafe-inline" not in csp.split("style-src")[0] and "unsafe-eval" not in csp
    assert set(re.findall(r'<script nonce="([^"]+)"', r.text)) == {nonce}
    assert nonce not in c.get("/day", headers=HOST).headers["Content-Security-Policy"]


@pytest.mark.parametrize("page", ["/", "/day", "/gym", "/gym/plan", "/gym/photos", "/nutrition", "/scout/roles", "/fragrances",
                                  "/agents", "/mission-control", "/system", "/portfolio", "/cosmos-theme", "/wave-theme"])
def test_every_page_opens_and_loads_nothing_from_the_web(c, page):
    r = c.get(page, headers=HOST)
    assert r.status_code == 200
    assert not re.findall(r'<(?:script|link|img)[^>]+(?:src|href)="https?://', r.text)
    assert "<script>" not in r.text     # it would be blocked without the nonce


@pytest.mark.parametrize("old,new", [("/tools", "/day"), ("/scout", "/scout/roles"), ("/scout/employers", "/scout/roles#employers")])
def test_old_addresses_still_lead_somewhere(c, old, new):
    r = c.get(old, headers=HOST)
    assert r.status_code == 302 and r.headers["Location"].endswith(new)
