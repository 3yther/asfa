"""Warden's storage watch."""
import json
import os

import pytest

import database as db
from services import crew, storage as st


@pytest.fixture(autouse=True)
def fresh(monkeypatch, tmp_path):
    monkeypatch.setattr(st, "PLACES", [("Song cache", str(tmp_path / "songs"), 3, st.SAFE), ("Models", str(tmp_path / "models"), 3, st.ASK)])
    monkeypatch.setattr(st, "EXTENSIONS", [])
    (tmp_path / "songs").mkdir()
    (tmp_path / "models").mkdir()
    db.kv_set("storage:base", "null")
    yield
    db.kv_set("storage:base", "null")


def _disk(monkeypatch, free):
    monkeypatch.setattr(st.shutil, "disk_usage", lambda p: type("U", (), {"free": free * st.GB, "used": (228 - free) * st.GB, "total": 228 * st.GB})())


def _sizes(monkeypatch, **gb):
    monkeypatch.setattr(st, "size", lambda p, s=60: gb.get(os.path.basename(p), 0) * st.GB)


def test_plenty_of_room_is_quiet(monkeypatch):
    _disk(monkeypatch, 60); _sizes(monkeypatch, songs=1, models=1)
    out = st.findings(crew._f)
    assert len(out) == 1 and out[0]["level"] == "ok"


def test_it_warns_below_25_and_only_pushes_safe_things_when_urgent(monkeypatch):
    _sizes(monkeypatch, songs=6, models=4)
    _disk(monkeypatch, 24)
    assert [x["level"] for x in st.findings(crew._f)] == ["act", "note", "note"]
    _disk(monkeypatch, 8)
    out = {x["t"].split(":")[0]: x["level"] for x in st.findings(crew._f)}
    assert out["Song cache"] == "act" and out["Models"] == "note"


def test_it_says_what_grew(monkeypatch):
    _disk(monkeypatch, 60); _sizes(monkeypatch, songs=4, models=1)
    st.findings(crew._f)
    _sizes(monkeypatch, songs=6.5, models=1)
    assert any("up 2.5 GB this week" in x["t"] for x in st.findings(crew._f))


def test_old_copies_leave_out_the_one_in_use(tmp_path):
    for v in ("2.1.1", "2.1.2", "2.1.3"):
        d = tmp_path / f"anthropic.claude-code-{v}-darwin-arm64"
        d.mkdir(); (d / "x").write_bytes(b"0" * 9000)
    (tmp_path / "extensions.json").write_text(json.dumps([{"identifier": {"id": "anthropic.claude-code"}, "relativeLocation": "anthropic.claude-code-2.1.3-darwin-arm64"}]))
    (name, n, b), = st.old_extensions(str(tmp_path))
    assert name == "anthropic.claude-code" and n == 2 and b > 0


def test_no_list_of_whats_installed_means_no_claims(tmp_path):
    (tmp_path / "a.b-1.0.0").mkdir()
    assert st.old_extensions(str(tmp_path)) == []


def test_there_is_no_way_to_delete_from_here():
    src = open(st.__file__, encoding="utf-8").read()
    assert not any(w in src for w in ("rmtree", "os.remove", "unlink", "send2trash", '"rm"'))
