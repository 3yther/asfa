"""The Great Wave home screen: it can be chosen, the logo leads to it, and everything it draws with is on this Mac."""
import re

import pytest

import app as app_module

CSRF = {"X-CSRF-Token": "t"}


@pytest.fixture()
def client():
    c = app_module.app.test_client()
    with c.session_transaction() as s:
        s["csrf_token"] = "t"
    return c


def _choose(c, theme):
    return c.post("/api/settings/entrance-theme", json={"entrance_theme": theme}, headers=CSRF)


def test_the_wave_can_be_chosen_and_the_logo_leads_there(client):
    r = _choose(client, "wave")
    assert r.status_code == 200 and r.get_json()["entrance_theme"] == "wave"
    assert 'href="/wave-theme"' in client.get("/day").get_data(as_text=True)
    _choose(client, "cosmos")
    assert 'href="/cosmos-theme"' in client.get("/day").get_data(as_text=True)
    _choose(client, "none")
    page = client.get("/day").get_data(as_text=True)
    assert "/wave-theme" not in page and "/cosmos-theme" not in page


def test_the_wave_has_every_place_cosmos_has(client):
    def menu(url):
        return re.findall(r'<a href="([^"]+)">([^<]+)</a>', client.get(url).get_data(as_text=True).split('id="menu"')[1].split("</nav>")[0])
    assert menu("/wave-theme") == menu("/cosmos-theme")
    assert all(client.get(href).status_code == 200 for href, _ in menu("/wave-theme"))


def test_the_wave_loads_nothing_from_anywhere_else(client):
    page = client.get("/wave-theme").get_data(as_text=True)
    files = re.findall(r'(?:src|href|data-\w+)="(/static/[^"]+)"', page)
    assert len(files) >= 6 and all(client.get(f).status_code == 200 for f in files)
    assert not re.findall(r'(?:src|data-\w+)="https?:', page)
