"""The agents' real jobs, and the bottle-picture search."""
import os
import sys
import tempfile
import time
from datetime import timedelta
from io import BytesIO

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)


@pytest.fixture(scope="module")
def ctx():
    import database as db
    os.environ.setdefault("APP_PASSWORD", "test-pass")
    os.environ["ASFA_BG_STARTED"] = "1"
    import app as m
    from services import crew
    yield m, db, crew


def _texts(items):
    return " | ".join(x["t"] for x in items)


def test_every_agent_finishes_and_says_something(ctx, monkeypatch):
    _, _, crew = ctx

    class R:
        ok, status_code = True, 200
        def raise_for_status(self): pass
        def json(self): return []
    monkeypatch.setattr(crew.requests, "get", lambda *a, **k: type("X", (R,), {"json": lambda s: {} if "compare" in a[0] or "pypi" in a[0] else []})())
    for a in crew.CREW:
        rep = crew.run(a["id"])
        assert rep["ok"], (a["id"], rep)
        assert rep["headline"] and rep["items"]
        assert all(x["level"] in ("ok", "note", "act") for x in rep["items"])


def test_offline_is_a_plain_report_not_a_crash(ctx, monkeypatch):
    _, _, crew = ctx
    def boom(*a, **k):
        raise crew.requests.ConnectionError("no network")
    monkeypatch.setattr(crew.requests, "get", boom)
    rep = crew.run("axiom")
    assert rep["ok"] is False and rep["headline"] == "Couldn't get online"


def test_only_agents_that_are_due_run(ctx, monkeypatch):
    _, _, crew = ctx
    for a in crew.CREW:
        crew.db.kv_set(f"crew:{a['id']}", '{"ok":true,"headline":"x","items":[],"at":%f,"ms":1}' % time.time())
    assert crew.due() == []
    assert set(crew.due(time.time() + 2 * 3600)) == {"nexus", "incident-responder"}
    ran = []
    monkeypatch.setattr(crew, "due", lambda: ["nexus", "forge"])
    monkeypatch.setattr(crew, "run", ran.append)
    crew.tick()
    assert ran == ["forge", "nexus"]      # the coordinator reads the others, so it goes last


def test_ghost_spots_calories_that_cannot_be_right(ctx):
    _, db, crew = ctx
    db.log_meal(db.today_str(), "Ghost test bowl", 10, 10, 5, calories=1500)
    try:
        _, items = crew.ghost()
    finally:
        with db.get_db() as conn:
            conn.cursor().execute("DELETE FROM meals WHERE food_name = 'Ghost test bowl'")
    assert "Ghost test bowl" in _texts(items)


def test_forge_adds_weight_only_after_ten_reps(ctx, monkeypatch):
    _, _, crew = ctx
    t = crew._today().isoformat()
    monkeypatch.setattr(crew, "_lifts", lambda: {"Bench": {t: [(60.0, 10), (60.0, 11)]}, "Row": {t: [(50.0, 8), (50.0, 7)]}, "Curl": {t: [(12.0, 12)]}})
    s = _texts(crew.forge()[1])
    assert "Bench: 62.5 kg x 8" in s and "Row: 50 kg x 8" in s and "Curl: 13 kg x 8" in s


def test_forge_eases_you_back_after_a_break(ctx, monkeypatch):
    _, _, crew = ctx
    old = (crew._today() - timedelta(days=40)).isoformat()
    monkeypatch.setattr(crew, "_lifts", lambda: {"Bench": {old: [(60.0, 10)]}})
    assert "40 days" in crew.forge()[1][0]["t"]


def test_quant_needs_four_sessions(ctx, monkeypatch):
    _, _, crew = ctx
    monkeypatch.setattr(crew, "_lifts", lambda: {"Bench": {f"2026-01-0{i}": [(50.0 + i * 3, 8)] for i in range(1, 7)}, "Row": {"2026-01-01": [(40.0, 8)]}})
    head, items = crew.quant()
    assert head.startswith("1 lift climbing") and "Row" not in _texts(items)


def test_nexus_puts_what_needs_you_first(ctx, monkeypatch):
    _, _, crew = ctx
    monkeypatch.setattr(crew, "report", lambda i: {"ok": True, "headline": "h", "items": [crew._f("Do it", level="act"), crew._f("Fine", level="ok")]} if i == "warden" else None)
    head, items = crew.nexus()
    assert head == "1 thing to look at" and [x["t"] for x in items] == ["Do it"]


def test_the_week_note_only_saves_inside_a_vault_that_exists(ctx, monkeypatch, tmp_path):
    _, _, crew = ctx
    monkeypatch.setenv("CREW_VAULT", str(tmp_path / "nope"))
    assert crew.save_week_note()["ok"] is False and not (tmp_path / "nope").exists()
    monkeypatch.setenv("CREW_VAULT", str(tmp_path))
    assert crew.save_week_note()["ok"]
    f = next((tmp_path / "Life" / "ASFA Weeks").iterdir())
    assert "ai-written" in f.read_text()


def test_the_routes_need_a_login(ctx):
    m, _, _ = ctx
    c = m.app.test_client()
    assert c.get("/api/crew", headers={"X-Forwarded-For": "8.8.8.8"}).status_code in (401, 302)
    assert c.post("/api/crew/ghost/run", headers={"X-Forwarded-For": "8.8.8.8"}).status_code in (400, 401, 302, 403)


# ── pictures ──

def _bottle(bg):
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (600, 600), bg)
    d = ImageDraw.Draw(im)
    d.rectangle((200, 100, 400, 560), fill=(20, 40, 90))
    d.rectangle((240, 300, 360, 400), fill=(255, 255, 255))
    return im


def test_a_white_background_goes_and_a_white_label_stays():
    from services.scent_images import cut_out
    im, plain = cut_out(_bottle((255, 255, 255)))
    assert plain and im.size[0] < 230 and im.getpixel((im.width // 2, im.height // 2))[3] == 255
    im, plain = cut_out(_bottle((120, 80, 60)))
    assert not plain and im.size == (600, 600)


def test_pictures_only_come_from_public_https_sites(monkeypatch):
    from services import scent_images as si
    for host in ("127.0.0.1", "10.0.0.4", "169.254.169.254", "localhost", ""):
        assert not si._public(host)
    for u in ("http://example.com/a.png", "https://127.0.0.1:5050/api/x", "file:///etc/passwd"):
        with pytest.raises(si.PictureError):
            si._download(u)


def test_a_redirect_to_this_mac_is_refused(monkeypatch):
    from services import scent_images as si
    class R:
        is_redirect, headers, status_code = True, {"location": "https://127.0.0.1/x"}, 302
        def __enter__(self): return self
        def __exit__(self, *a): pass
    monkeypatch.setattr(si, "_public", lambda h: h == "ok.test")
    monkeypatch.setattr(si.requests, "get", lambda *a, **k: R())
    with pytest.raises(si.PictureError):
        si._download("https://ok.test/a.png")


def test_a_picked_result_is_saved(ctx, monkeypatch, tmp_path):
    _, db, _ = ctx
    from services import scent_images as si
    f = db.get_fragrances()[0]
    monkeypatch.setattr(si, "results", lambda f: [{"url": "https://ok.test/a.png"}])
    b = BytesIO()
    _bottle((255, 255, 255)).save(b, "PNG")
    monkeypatch.setattr(si, "_download", lambda u: b.getvalue())
    before = f.get("image_url")
    try:
        assert si.use(f, 0, str(tmp_path)).startswith("/static/uploads/fragrances/")
        assert (tmp_path / f"{f['id']}.png").exists()
        with pytest.raises(si.PictureError):
            si.use(f, 5, str(tmp_path))
    finally:
        db.set_fragrance_image(f["id"], before)
