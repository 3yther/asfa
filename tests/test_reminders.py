"""Jobs that survive sleep, reminders that reach you once, and the note in your vault."""
import os

import pytest

import database as db
from services import alerts, obsidian_sync, scheduler, scout_roles


@pytest.fixture(autouse=True)
def clean(monkeypatch):
    with db.get_db() as conn:
        conn.cursor().execute("DELETE FROM notifications")
    db.update_notification_prefs(mac_notifications=False, obsidian_daily=False, quiet_hours_enabled=False, job_alerts_enabled=True)
    monkeypatch.delenv("TELEGRAM_BOT_TOKEN", raising=False)
    monkeypatch.setattr("subprocess.run", lambda *a, **k: pytest.fail("a Mac notification was sent without being switched on"))


def waiting():
    return [n["message"] for n in db.get_notifications(20) if not n["is_read"]]


def test_housekeeping_missed_while_asleep_runs_on_waking_and_reminders_do_not(monkeypatch):
    seen = {}

    class Fake:
        def __init__(self, **k): pass
        def add_job(self, fn, trigger, **k): seen[k["id"]] = k
        def start(self): pass
        def get_jobs(self): return []
    monkeypatch.setattr(scheduler, "BackgroundScheduler", Fake)
    monkeypatch.setattr(scheduler, "_scheduler", None)
    scheduler.start_scheduler()
    for late in ("scout_cleanup", "scout_archive", "weekly_csv_export", "crew_tick", "obsidian"):
        assert seen[late]["misfire_grace_time"] is None and seen[late]["coalesce"], late
    for on_time in ("bedtime_weeknights", "supplements_morning", "reflection"):
        assert seen[on_time]["misfire_grace_time"] == 20 * 60, on_time


def test_a_reminder_waits_on_command_and_goes_no_further_unless_asked():
    alerts.tell("Drink something", "water")
    assert waiting() == ["Drink something"]


def test_a_mac_notification_cannot_run_what_it_says(monkeypatch):
    sent = []
    monkeypatch.setattr(alerts.sys, "platform", "darwin")
    monkeypatch.setattr("subprocess.run", lambda args, **k: sent.append(args))
    db.update_notification_prefs(mac_notifications=True)
    nasty = '" & (do shell script "rm -rf ~") & "'
    alerts.tell(nasty)
    args = sent[0]
    assert args[0].endswith("osascript") and nasty in args
    assert not any("do shell script" in a for a in args if a != nasty)      # passed as an argument, never as script


def test_quiet_hours_keep_it_on_command(monkeypatch):
    monkeypatch.setattr(alerts.sys, "platform", "darwin")
    db.update_notification_prefs(mac_notifications=True, quiet_hours_enabled=True, quiet_hours_start="00:00", quiet_hours_end="23:59")
    alerts.tell("Shh")
    assert waiting() == ["Shh"]


def test_the_evening_check_only_mentions_what_is_switched_on():
    db.update_notification_prefs(alert_missed_meal=True, alert_low_steps=False, alert_skipped_workout=False, alert_below_calorie_target=False)
    scheduler.day_check()
    assert waiting() == ["Today: nothing eaten is logged."]


# ── Obsidian ──

@pytest.fixture
def vault(tmp_path, monkeypatch):
    monkeypatch.setenv("CREW_VAULT", str(tmp_path))
    db.log_water(db.today_str(), 750)
    return tmp_path


def notes(vault):
    return [os.path.join(d, f) for d, _, fs in os.walk(vault) for f in fs]


def test_nothing_is_written_until_it_is_switched_on(vault):
    obsidian_sync.sync()
    assert notes(vault) == []


def test_the_day_is_written_once_and_kept_up_to_date(vault):
    db.update_notification_prefs(obsidian_daily=True)
    obsidian_sync.sync()
    path = [n for n in notes(vault) if db.today_str() in n][0]
    text = open(path).read()
    assert "ai-written" in text and "Water: " in text
    db.log_water(db.today_str(), 500)
    obsidian_sync.sync()
    assert open(path).read() != text


def test_a_note_you_edited_is_left_alone(vault):
    db.update_notification_prefs(obsidian_daily=True)
    obsidian_sync.sync()
    path = [n for n in notes(vault) if db.today_str() in n][0]
    with open(path, "a") as f:
        f.write("\nMy own thoughts.\n")
    mine = open(path).read()
    db.log_water(db.today_str(), 250)
    obsidian_sync.sync()
    assert open(path).read() == mine


def test_a_missing_vault_is_not_created(tmp_path, monkeypatch):
    monkeypatch.setenv("CREW_VAULT", str(tmp_path / "nowhere"))
    db.update_notification_prefs(obsidian_daily=True)
    obsidian_sync.sync()
    assert not (tmp_path / "nowhere").exists()


# ── Saved searches ──

def test_a_saved_search_learns_first_then_tells_you_once(monkeypatch):
    sid = db.add_saved_search("Cloud", {}, ["bell"])
    cards = [{"ref": "A", "title": "Cloud Apprentice", "employer": "Castlegate Bank"}]
    monkeypatch.setattr(scout_roles, "roles_view", lambda *a, **k: {"groups": {"level_4_plus": cards, "level_unknown": []}})
    scout_roles.run_saved_searches()
    assert waiting() == []                              # already there when the search was made
    cards.append({"ref": "B", "title": "Security Apprentice", "employer": "Northgate"})
    scout_roles.run_saved_searches()
    assert waiting() == ["1 new for “Cloud”: Security Apprentice, Northgate."]
    scout_roles.run_saved_searches()
    assert len(waiting()) == 1
    db.update_saved_search(sid, enabled=False)
    cards.append({"ref": "C", "title": "x", "employer": "y"})
    scout_roles.run_saved_searches()
    assert len(waiting()) == 1


def test_a_refused_telegram_token_is_not_tried_again_until_it_changes(monkeypatch):
    calls = []

    class Refused:
        ok, status_code = False, 401
    monkeypatch.setenv("TELEGRAM_BOT_TOKEN", "old")
    monkeypatch.setenv("TELEGRAM_CHAT_ID", "1")
    monkeypatch.setattr(alerts.requests, "post", lambda *a, **k: calls.append(1) or Refused())
    assert alerts.telegram_works()
    alerts.send_telegram("hello")
    alerts.send_telegram("hello")
    assert len(calls) == 1 and not alerts.telegram_works()
    monkeypatch.setenv("TELEGRAM_BOT_TOKEN", "new")
    assert alerts.telegram_works()


def test_a_restart_does_not_bring_back_old_or_closed_roles():
    today, old = db.today_str(), "2026-01-05"
    with db.get_db() as conn:
        cur = conn.cursor()
        for title, found, archived in (("Open now", today, None), ("Closed", today, today), ("Long ago", old, None)):
            cur.execute("INSERT INTO scout_jobs (title, company, url, found_date, archived_at) VALUES (?, 'Restart Ltd', ?, ?, ?)",
                        (title, f"https://example.com/{title}", found, archived))
    db.init_scout_pipeline()
    assert [r["job_title"] for r in db.get_scout_pipeline() if r["company"] == "Restart Ltd"] == ["Open now"]
