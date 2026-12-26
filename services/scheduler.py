"""Everything ASFA does by itself, on a clock.

ASFA lives on a laptop, so most jobs will be due while it is asleep. HOUSEKEEPING jobs run late, once, when it wakes.
REMINDERS are only worth having near their time, so a late one is dropped.
"""
import functools
import logging
import os
from datetime import datetime, timedelta

from apscheduler.schedulers.background import BackgroundScheduler

import database as db
from services import alerts, insights

logger = logging.getLogger("asfa.scheduler")
_scheduler = None
EXPORT_TZ = os.environ.get("EXPORT_TZ", "Europe/London")

HOUSEKEEPING = {"misfire_grace_time": None, "coalesce": True, "max_instances": 1, "replace_existing": True}
REMINDER = {"misfire_grace_time": 20 * 60, "coalesce": True, "max_instances": 1, "replace_existing": True}


def job(agent_id: str, action: str):
    """Record each run in the audit log. A job that fails is logged and never takes the scheduler with it."""
    def deco(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            started, outcome = datetime.now(), "success"
            try:
                return fn(*args, **kwargs)
            except Exception:
                outcome = "failure"
                logger.exception("%s failed", action)
            finally:
                try:
                    db.log_audit(agent_id, action, outcome, reason="scheduled job",
                                 duration_ms=int((datetime.now() - started).total_seconds() * 1000))
                except Exception as e:
                    logger.error("audit log failed for %s: %s", action, e)
        return wrapper
    return deco


# ── Reminders ──────────────────────────────────────────────────────────────────

@job("reminders", "patterns")
def patterns():
    """Things worth knowing about the last week, at most once a day each."""
    key = f"alerts_sent_{db.today_str()}"
    sent = set((db.kv_get(key) or "").split("||")) - {""}
    for a in insights.predictive_alerts():
        if a["message"] not in sent:
            alerts.tell(a["message"], a.get("kind", "alert"))
            sent.add(a["message"])
    db.kv_set(key, "||".join(sent))


@job("reminders", "bedtime")
def bedtime_reminder():
    alerts.tell("Time to wind down. Aim for seven hours.", "bedtime")


@job("reminders", "reflection")
def reflection_prompt():
    if not any(str(r["date"])[:10] == db.today_str() for r in db.get_reflections(3)):
        alerts.tell("How was today, out of ten? Write a line on the Day page.", "reflection")


@job("reminders", "supplements")
def supplement_reminder():
    taken = db.get_supplements_today(db.today_str())
    missing = [label for key, label in db.supplements() if key not in taken]
    if missing:
        alerts.tell(f"Still to take today: {', '.join(missing).lower()}.", "supplement")


@job("reminders", "water")
def water_check():
    """In the day, when nothing has been logged for three hours. It asks again after three more."""
    now = datetime.now()
    if not 9 <= now.hour <= 21 or not db.alert_enabled("alert_water_intake"):
        return

    def hours_since(key):
        try:
            return (now - datetime.fromisoformat(db.kv_get(key))).total_seconds() / 3600
        except (TypeError, ValueError):
            return 99

    if hours_since("last_water_ts") >= 3 and hours_since("last_water_nudge_ts") >= 3:
        db.kv_set("last_water_nudge_ts", now.isoformat())
        alerts.tell("No water logged for three hours.", "water")


@job("reminders", "evening")
def evening_summary():
    from services.obsidian_sync import day_lines
    lines = day_lines(db.today_str())
    if lines:
        alerts.tell("Today so far. " + ". ".join(lines) + ".", "summary")


@job("reminders", "day_check")
def day_check():
    """Early evening, while there is still time to do something about it. One message, and each part has its own switch."""
    day, prefs = db.today_str(), db.get_notification_prefs()
    food, steps = db.get_daily_macros(day), db.get_steps_day_total(day)
    goal = (db.get_nutrition_goals() or {}).get("calorie_goal") or 0
    out = []
    if prefs["alert_missed_meal"] and not food["total_calories"]:
        out.append("nothing eaten is logged")
    elif prefs["alert_below_calorie_target"] and goal and food["total_calories"] < goal * .6:
        out.append(f"{goal - food['total_calories']:,.0f} calories to go")
    if prefs["alert_low_steps"] and steps < db.LOW_STEPS_THRESHOLD:
        out.append(f"{steps:,} steps so far")
    if prefs["alert_skipped_workout"]:
        from services.morning import gym
        plan = gym(datetime.strptime(day, "%Y-%m-%d").date())
        done = any(str(s["date"])[:10] == day for s in db.get_recent_sessions(3))
        if plan and plan["t"].endswith(" today") and not done:
            out.append(f"{plan['t'].removesuffix(' today')} not done yet")
    if out:
        alerts.tell("Today: " + ", ".join(out) + ".", "day")


# ── Housekeeping ───────────────────────────────────────────────────────────────

@job("scout", "archive_stale_jobs")
def archive_stale_jobs():
    """Move listings nobody has seen for two weeks into history. Nothing is deleted."""
    logger.info("scout: %d old listings archived", db.archive_stale_scout_jobs())


@job("scout", "cleanup_job_pipeline")
def cleanup_job_pipeline():
    """Clear automatic listings nobody has touched for 14 days. Anything you moved, wrote a note on, or logged as an
    application stays."""
    logger.info("scout: %d untouched listings cleared", db.cleanup_job_pipeline(days=14)["pipeline"])


@job("obsidian", "daily_note")
def obsidian_note():
    from services.obsidian_sync import sync
    sync()


@job("export", "weekly_csv_export")
def weekly_csv_export():
    from services.weekly_export import send_weekly_export
    if db.get_notification_prefs().get("email_frequency") == "never":
        return
    res = send_weekly_export()
    logger.info("weekly export %s to %s: %d rows, emailed=%s", res["start"], res["end"], res["rows"], res["emailed"])


# ── Start ──────────────────────────────────────────────────────────────────────

def _safe_add(sched, func, *args, **kwargs):
    """Register one job. If that fails it is logged, and the rest are still registered."""
    try:
        return sched.add_job(func, *args, **kwargs)
    except Exception as e:
        logger.error("failed to register job %s: %s", kwargs.get("id") or func.__name__, e)
        return None


def start_scheduler():
    global _scheduler
    if _scheduler is not None:
        return _scheduler
    from services.crew import tick as crew_tick
    sched = BackgroundScheduler(timezone="Europe/London", daemon=True)
    soon = datetime.now() + timedelta(seconds=40)

    def add(fn, id, trigger="cron", kind=REMINDER, **when):
        _safe_add(sched, fn, trigger, id=id, **kind, **when)

    add(patterns, "patterns", hour=9, minute=5)
    add(supplement_reminder, "supplements_morning", hour=9, minute=0)
    add(supplement_reminder, "supplements_evening", hour=20, minute=0)
    add(water_check, "water", "interval", minutes=30)
    add(day_check, "day_check", hour=18, minute=30)
    add(evening_summary, "evening", hour=21, minute=0)
    add(reflection_prompt, "reflection", hour=21, minute=45)
    add(bedtime_reminder, "bedtime_weeknights", day_of_week="sun,mon,tue,wed,thu", hour=22, minute=30)
    # The crew decides for itself who is due, so a tick is cheap and catches up after sleep.
    add(crew_tick, "crew_tick", "interval", HOUSEKEEPING, minutes=10, next_run_time=soon)
    add(obsidian_note, "obsidian", "interval", HOUSEKEEPING, minutes=60, next_run_time=soon + timedelta(seconds=30))
    add(archive_stale_jobs, "scout_archive", kind=HOUSEKEEPING, hour=2, minute=0)
    add(cleanup_job_pipeline, "scout_cleanup", kind=HOUSEKEEPING, hour=2, minute=30)
    add(weekly_csv_export, "weekly_csv_export", kind=HOUSEKEEPING, day_of_week="sun", hour=12, minute=0, timezone=EXPORT_TZ)
    sched.start()
    _scheduler = sched
    logger.info("Scheduler started with %d jobs", len(sched.get_jobs()))
    return sched


def jobs() -> list:
    """What is scheduled and when, for the System page."""
    if _scheduler is None:
        return []
    return [{"id": j.id, "next": j.next_run_time.isoformat() if j.next_run_time else None} for j in _scheduler.get_jobs()]
