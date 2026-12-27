"""Choosing the desktop: Ronin is told which one, and the logo leads to the right place."""
import pytest

import app as app_module


@pytest.fixture()
def client():
    c = app_module.app.test_client()
    with c.session_transaction() as s:
        s["csrf_token"] = "t"
    return c


@pytest.mark.parametrize("choice, desktop, logo", [
    ("wave", "wave", '<a class="nav-logo" href="/" data-desktop>'),
    ("cosmos", "samurai", '<a class="nav-logo" href="/cosmos-theme">'),
    ("none", "samurai", '<a class="nav-logo" href="/">')])
def test_the_choice_reaches_the_desktop_and_the_logo(client, choice, desktop, logo):
    r = client.post("/api/settings/entrance-theme", json={"entrance_theme": choice}, headers={"X-CSRF-Token": "t"})
    assert r.status_code == 200 and r.get_json()["entrance_theme"] == choice
    assert client.get("/api/morning").get_json()["desktop"] == desktop
    assert logo in client.get("/day").get_data(as_text=True)


def test_there_is_no_second_wave_inside_asfa(client):
    assert client.get("/wave-theme").status_code == 404
