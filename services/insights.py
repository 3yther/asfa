"""Patterns in the last week worth a reminder, worked out from what was logged. Each rule needs both weeks to exist, so
a gap in logging never reads as a change in you."""
import logging
from datetime import datetime, timedelta

import database as db

logger = logging.getLogger("asfa.insights")


def _avg(vals):
    vals = [v for v in vals if v is not None]
    return sum(vals) / len(vals) if vals else 0.0


def _pct_change(recent, prev):
    if not prev:
        return None
    return (recent - prev) / prev * 100.0


def gather_metrics() -> dict:
    """This week against the one before."""
    today = datetime.now().date()
    cut = (today - timedelta(days=7)).isoformat()

    m = {}

    # ── Hydration (habits table, last 14 days) ──────────────────────────────────
    try:
        habits = db.get_habits(14)
        recent = [h for h in habits if h["date"] > cut]
        prev = [h for h in habits if h["date"] <= cut]
        w_recent = _avg([h.get("water_ml") for h in recent])
        w_prev = _avg([h.get("water_ml") for h in prev])
        m["water"] = {
            "recent_avg_ml": round(w_recent),
            "prev_avg_ml": round(w_prev),
            "change_pct": _pct_change(w_recent, w_prev),
        }
    except Exception as e:
        logger.warning("metrics: habits failed: %s", e)

    # ── Sleep (both stores — see db.get_sleep_hours_by_day) ─────────────────────
    # Its own try block, not folded in with hydration: these read different
    # tables, and a hydration failure used to take sleep down with it silently.
    try:
        sleep_by_day = db.get_sleep_hours_by_day(14)
        s_recent = _avg([h for d, h in sleep_by_day.items() if d > cut and h])
        m["sleep"] = {"recent_avg_h": round(s_recent, 1)}
    except Exception as e:
        logger.warning("metrics: sleep failed: %s", e)

    return m


def predictive_alerts(metrics: dict = None) -> list:
    """Rule-based concerning patterns. Returns [{message, kind}] to push."""
    m = metrics if metrics is not None else gather_metrics()
    alerts = []

    w = m.get("water")
    if w and w.get("change_pct") is not None and w["change_pct"] <= -30:
        alerts.append({
            "message": f"Water is down {abs(w['change_pct']):.0f}% this week.",
            "kind": "alert",
        })

    s = m.get("sleep")
    if s and 0 < s.get("recent_avg_h", 0) < 6:
        alerts.append({
            "message": f"Sleep is averaging {s['recent_avg_h']} hours a night this week.",
            "kind": "alert",
        })

    return alerts
