#!/usr/bin/env python3
"""ASFA's tools for Claude: what you tell Claude in a chat can be logged here, and it can read your day back.

They call the database layer directly over stdio, so ASFA itself doesn't have to be running.

Writing needs one of two things: ASFA_MCP_TRUST_LOCAL=1, set only in the config of a client on your own Mac, or a
`token` that matches ASFA_MCP_TOKEN. With neither set, every tool that writes refuses.

Run by hand: python scripts/asfa_mcp.py
"""

import hmac
import json
import os
import sys
from datetime import date, datetime, timedelta

# Import the ASFA database layer from the repo root (this file lives in scripts/).
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import database as db  # noqa: E402

from mcp.server.fastmcp import FastMCP  # noqa: E402

mcp = FastMCP("asfa")

_WRITE_TOKEN = os.environ.get("ASFA_MCP_TOKEN") or ""


def _check_token(token: str) -> bool:
    """True if this client may write (trusted local client, or a valid token)."""
    if os.environ.get("ASFA_MCP_TRUST_LOCAL") == "1":
        return True
    return bool(_WRITE_TOKEN) and hmac.compare_digest(token or "", _WRITE_TOKEN)


# ── Read tools ───────────────────────────────────────────────────────────────

@mcp.tool()
def get_mission_status() -> dict:
    """What needs doing next, in the order Command shows it, and any reminders waiting."""
    from services import hive
    shot = hive.snapshot()
    return {"date": db.today_str(), "next": shot["next"],
            "reminders": [n["message"] for n in db.get_notifications(20) if not n["is_read"]]}


@mcp.tool()
def get_gym_summary(days: int = 7) -> dict:
    """Training summary for the last `days`: sessions, sets, total volume (kg),
    XP earned, and any PRs hit."""
    start = (date.today() - timedelta(days=days - 1)).isoformat()
    end = date.today().isoformat()
    rows = db.get_gym_sets_for_export(start, end)
    sessions = {r["date"] for r in rows}
    volume = 0.0
    for r in rows:
        try:
            volume += float(r["weight_kg"] or 0) * int(r["reps"] or 0)
        except (TypeError, ValueError):
            pass
    prs = [f'{r["exercise"]} {r["weight_kg"]}kg x{r["reps"]}' for r in rows if r.get("pr") == "yes"]
    xp = sum(int(r.get("xp_earned") or 0) for r in rows)
    return {"days": days, "sessions": len(sessions), "sets": len(rows),
            "total_volume_kg": round(volume, 1), "xp_earned": xp, "prs": prs}


@mcp.tool()
def get_scout_pipeline() -> list:
    """All jobs in the Scout pipeline (Kanban), with stage and CV match score."""
    out = []
    for j in db.get_scout_pipeline():
        out.append({"id": j["id"], "job_title": j["job_title"], "company": j["company"],
                    "stage": j["stage"], "cv_match_score": j.get("cv_match_score"),
                    "date_saved": j.get("date_saved")})
    return out


@mcp.tool()
def get_scent_recommendation() -> dict:
    """Fragrance suggestion: your signature scent plus neglected bottles due for
    a wear (from collection rotation stats)."""
    stats = db.get_fragrance_stats()
    return {"signature": stats.get("signature"), "neglected": stats.get("neglected"),
            "least_worn": stats.get("least_worn")}


@mcp.tool()
def get_body_comp_latest() -> dict:
    """Most recent body-composition scan (weight, body-fat %, FFM, etc.), or a
    note if none logged."""
    latest = db.latest_body_composition()
    return latest or {"note": "No body-composition scans logged yet."}


@mcp.tool()
def search_audit_log(query: str = "", limit: int = 20) -> list:
    """Recent agent audit-log entries, optionally filtered by a substring match
    across action/status/reason fields."""
    entries = db.get_audit_log(limit=200)
    q = (query or "").lower()
    if q:
        entries = [e for e in entries
                   if q in json.dumps(e, default=str).lower()]
    return entries[:limit]


@mcp.tool()
def list_agents() -> list:
    """ASFA's agents: what each one does, and what it found last time it ran."""
    from services import crew
    return [{"id": a["id"], "name": a["name"], "job": a["job"], "state": a["state"],
             "headline": (a["report"] or {}).get("headline"),
             "findings": [" - ".join(filter(None, (x["t"], x["d"]))) for x in (a["report"] or {}).get("items", [])]}
            for a in crew.view()["crew"]]


# ── Write tools (token-guarded) ──────────────────────────────────────────────

@mcp.tool()
def log_gym_set(exercise: str, weight: float, reps: int, rpe: int = 0,
                token: str = "") -> dict:
    """Log a working set for `exercise` (matched by name) into today's session,
    creating a session if none is open. rpe 6–10 optional (0/blank = none).
    Requires a valid write token."""
    if not _check_token(token):
        return {"ok": False, "error": "unauthorized — pass a valid write token"}
    # Resolve the exercise by (case-insensitive) name.
    ph = "%s" if db.USE_POSTGRES else "?"
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute(f"SELECT id, name FROM gym_exercises WHERE LOWER(name) = LOWER({ph}) LIMIT 1",
                    (exercise,))
        row = cur.fetchone()
        if not row:
            cur.execute(f"SELECT id, name FROM gym_exercises WHERE LOWER(name) LIKE LOWER({ph}) LIMIT 1",
                        (f"%{exercise}%",))
            row = cur.fetchone()
    if not row:
        return {"ok": False, "error": f"no exercise matching '{exercise}'"}
    ex_id, ex_name = row["id"], row["name"]

    active = db.get_active_session()
    if active:
        session_id = active["id"]
    else:
        session_id = db.create_session(None, date.today().isoformat(),
                                       datetime.now().isoformat())
    # Next set number for this exercise in this session.
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute(f"SELECT COUNT(*) AS n FROM gym_sets WHERE session_id = {ph} AND exercise_id = {ph}",
                    (session_id, ex_id))
        set_number = (cur.fetchone()["n"] or 0) + 1

    rpe_val = rpe if rpe and 6 <= int(rpe) <= 10 else None
    result = db.log_set(session_id, ex_id, set_number, "working",
                        float(weight), int(reps), rpe=rpe_val)
    return {"ok": True, "exercise": ex_name, "session_id": session_id,
            "set_number": set_number, "is_pr": result.get("is_pr"),
            "xp_earned": result.get("xp_earned")}


@mcp.tool()
def add_scout_job(title: str, company: str, url: str = "", token: str = "") -> dict:
    """Add a job to the Scout pipeline (stage 'saved'). Requires a write token."""
    if not _check_token(token):
        return {"ok": False, "error": "unauthorized — pass a valid write token"}
    if not title or not company:
        return {"ok": False, "error": "title and company are required"}
    pid = db.add_scout_pipeline_job(title, company, job_url=url or None, source="mcp")
    return {"ok": True, "id": pid, "title": title, "company": company, "stage": "saved"}


@mcp.tool()
def move_scout_job(job_id: int, stage: str, token: str = "") -> dict:
    """Move a pipeline job to a new stage (saved/applied/interview/offer/rejected).
    Requires a write token."""
    if not _check_token(token):
        return {"ok": False, "error": "unauthorized — pass a valid write token"}
    if stage not in db.SCOUT_STAGES:
        return {"ok": False, "error": f"stage must be one of {', '.join(db.SCOUT_STAGES)}"}
    job = db.update_scout_pipeline(job_id, stage=stage)
    if not job:
        return {"ok": False, "error": f"no pipeline job with id {job_id}"}
    return {"ok": True, "id": job_id, "stage": stage}


@mcp.tool()
def get_applications(stage: str = "") -> list:
    """Your apprenticeship applications from the tracker: stage, next step and its date. Leave stage empty for all of them.
    Stages: interested, applied, online_assessment, video_interview, assessment_centre, offer, rejected, withdrawn."""
    return [{k: p.get(k) for k in ("id", "company", "programme", "stage", "next_step", "next_step_date", "deadline", "applied_date")}
            for p in db.get_scout_programmes(stage=stage or None, with_stage_only=True)]


@mcp.tool()
def update_application(id: int, stage: str = "", next_step: str = "", next_step_date: str = "", token: str = "") -> dict:
    """Move one of the applications from get_applications, or set what it needs next. next_step_date is YYYY-MM-DD, or "none"
    to clear it; next_step "none" clears that too. Anything left empty stays as it is."""
    if not _check_token(token):
        return {"ok": False, "error": "unauthorized — pass a valid write token"}
    if stage and stage not in db.SCOUT_STAGES:
        return {"ok": False, "error": f"stage must be one of {', '.join(db.SCOUT_STAGES)}"}
    if next_step_date and next_step_date != "none":
        try:
            next_step_date = date.fromisoformat(next_step_date).isoformat()
        except ValueError:
            return {"ok": False, "error": "next_step_date must be YYYY-MM-DD"}
    new = {k: "" if v == "none" else v for k, v in (("next_step", next_step), ("next_step_date", next_step_date)) if v}
    if not stage and not new:
        return {"ok": False, "error": "say what to change"}
    ok = db.set_scout_programme_stage(int(id), stage or None, **new)
    return {"ok": True, "id": id, "stage": stage or "unchanged", **new} if ok else {"ok": False, "error": f"no application with id {id}"}


# ── Daily logging: "tell Claude, ASFA is updated" ────────────────────────────
# Every write returns the row id(s), so delete_entry can undo it.

_DENIED = {"ok": False, "error": "unauthorized — pass a valid write token"}


def _day(value: str = "") -> str:
    """'' / 'today' / 'yesterday' / YYYY-MM-DD → YYYY-MM-DD in ASFA's timezone.
    Future dates are rejected: a log entry is something that already happened."""
    today = datetime.strptime(db.today_str(), "%Y-%m-%d").date()
    v = (value or "today").strip().lower()
    if v == "today":
        return today.isoformat()
    if v == "yesterday":
        return (today - timedelta(days=1)).isoformat()
    d = datetime.strptime(v, "%Y-%m-%d").date()
    if d > today:
        raise ValueError(f"{v} is in the future")
    return d.isoformat()


def _in_range(name, value, low, high):
    value = float(value)
    if not low <= value <= high:
        raise ValueError(f"{name} must be between {low} and {high}, got {value}")
    return value


def _rows(sql: str, params=()) -> list:
    with db.get_db() as conn:
        cur = conn.cursor()
        cur.execute(sql if db.USE_POSTGRES else sql.replace("%s", "?"), params)
        return [dict(r) for r in cur.fetchall()]


def _newest_id(table: str, day: str):
    rows = _rows(f"SELECT MAX(id) AS id FROM {table} WHERE date = %s", (day,))
    return rows[0]["id"] if rows else None


def _find_exercise(name: str):
    """(exercise, None) for one clear match, else (None, candidate names)."""
    rows = db.get_all_exercises()
    want = " ".join((name or "").lower().split())
    exact = [r for r in rows if r["name"].lower() == want]
    if exact:
        return exact[0], None
    words = want.split()
    hits = [r for r in rows if words and all(w in r["name"].lower() for w in words)]
    return (hits[0], None) if len(hits) == 1 else (None, [r["name"] for r in hits or rows])


@mcp.tool()
def get_day(date: str = "today") -> dict:
    """Everything logged in ASFA for one day (today, yesterday or YYYY-MM-DD),
    with entry ids. Check this before logging, to avoid duplicates."""
    d = _day(date)
    meals = [{k: m.get(k) for k in ("id", "time", "food_name", "protein", "carbs", "fat", "calories")}
             for m in db.get_meals(d)]
    db.get_recent_transactions(1), db.get_steps_day_total(d)  # create lazy tables
    sets = _rows("SELECT s.id AS session_id, g.id AS set_id, e.name AS exercise, g.weight_kg, g.reps, g.rpe "
                 "FROM gym_sessions s JOIN gym_sets g ON g.session_id = s.id "
                 "JOIN gym_exercises e ON e.id = g.exercise_id WHERE s.date = %s ORDER BY g.id", (d,))
    return json.loads(json.dumps({
        "date": d, "meals": meals, "macros": db.get_daily_macros(d),
        "water_ml": db.get_water_logged(d), "sleep": db.get_sleep(d),
        "steps": db.get_steps_day_total(d), "gym_sets": sets,
        "cardio": [c for c in db.get_recent_cardio_sessions(50) if str(c.get("date")) == d],
        "body_weight": _rows("SELECT id, weight_kg FROM gym_body_stats WHERE date = %s", (d,)),
        "spending": _rows("SELECT id, amount, category, note FROM spending WHERE date = %s", (d,)),
    }, default=str))


@mcp.tool()
def log_meal(food_name: str, protein: float, carbs: float, fat: float,
             calories: float = 0, date: str = "today", time: str = "",
             estimated: bool = True, token: str = "") -> dict:
    """Log one food or meal with grams of protein, carbs and fat. calories=0 works
    them out from the macros. Set estimated=False only when the numbers came from
    a label or from the user, not from a guess."""
    if not _check_token(token):
        return _DENIED
    d = _day(date)
    for n, v in (("protein", protein), ("carbs", carbs), ("fat", fat)):
        _in_range(n, v, 0, 1000)
    row, err = db.log_meal(d, food_name, protein, carbs, fat, time=time or None,
                           calories=_in_range("calories", calories, 0, 10000) or None,
                           notes="via Claude (estimated)" if estimated else "via Claude")
    if err:
        return {"ok": False, "error": err}
    return {"ok": True, "kind": "meal", "id": row["id"], "date": d,
            "calories": row["calories"], "day_totals": db.get_daily_macros(d)}


@mcp.tool()
def log_water(ml: int, date: str = "today", token: str = "") -> dict:
    """Add water in ml to a day. Use a negative number to correct a mistake."""
    if not _check_token(token):
        return _DENIED
    d, ml = _day(date), int(_in_range("ml", ml, -5000, 5000))
    if db.get_water_logged(d) + ml < 0:
        return {"ok": False, "error": "that would take the day's water below zero"}
    db.log_water(d, ml)
    db.log_hydration(d, ml)
    if ml > 0 and d == _day():
        db.kv_set("last_water_ts", datetime.now().isoformat())
    return {"ok": True, "date": d, "added_ml": ml, "day_total_ml": db.get_water_logged(d)}


@mcp.tool()
def log_sleep(hours: float, quality: int, date: str = "today", notes: str = "",
              token: str = "") -> dict:
    """Log a night's sleep against the morning the user woke up. quality is 1-5:
    ask the user rather than guessing. Refuses if that night is already logged."""
    if not _check_token(token):
        return _DENIED
    d = _day(date)
    row, err = db.log_sleep_entry(d, _in_range("hours", hours, 0.5, 24),
                                  int(_in_range("quality", quality, 1, 5)), notes=notes or None)
    if err:
        return {"ok": False, "error": f"sleep for {d} is already logged", "existing": db.get_sleep(d)}
    db.log_sleep(d, hours)
    return {"ok": True, "kind": "sleep", "id": row["id"], "date": d, "hours": hours}


@mcp.tool()
def log_steps(steps: int, date: str = "today", token: str = "") -> dict:
    """Add steps to a day's total (it adds, so check get_day first)."""
    if not _check_token(token):
        return _DENIED
    d = _day(date)
    row = db.add_step_entry(d, "manual", int(_in_range("steps", steps, 1, 100000)), {"via": "claude"})
    return {"ok": True, "kind": "steps", "id": row["id"], "date": d, "day_total": db.get_steps_day_total(d)}


@mcp.tool()
def log_body_weight(weight_kg: float, date: str = "today", token: str = "") -> dict:
    """Log body weight in kg."""
    if not _check_token(token):
        return _DENIED
    d, kg = _day(date), _in_range("weight_kg", weight_kg, 30, 300)
    db.log_body_stat(d, kg, "via Claude")
    return {"ok": True, "kind": "body_weight", "id": _newest_id("gym_body_stats", d), "date": d, "weight_kg": kg}


@mcp.tool()
def list_exercises() -> list:
    """Names of the gym exercises ASFA knows, for log_workout."""
    return [r["name"] for r in db.get_all_exercises()]


@mcp.tool()
def log_workout(sets: list[dict], duration_minutes: int = 0, date: str = "today",
                notes: str = "", token: str = "") -> dict:
    """Log a finished gym workout. sets is a list, in order, of
    {"exercise": name, "weight_kg": number, "reps": number, "rpe": 6-10 (optional)}.
    One item per set, so 3x8 is three items. Nothing is saved if any exercise is
    unclear: the reply then lists the names to choose from."""
    if not _check_token(token):
        return _DENIED
    d = _day(date)
    if not sets:
        return {"ok": False, "error": "no sets given"}
    plan, unclear = [], {}
    for s in sets:
        ex, options = _find_exercise(s.get("exercise", ""))
        if not ex:
            unclear[s.get("exercise", "")] = options
            continue
        plan.append((ex, _in_range("weight_kg", s.get("weight_kg") or 0, 0, 600),
                     int(_in_range("reps", s.get("reps", 0), 1, 500)), s.get("rpe")))
    if unclear:
        return {"ok": False, "error": "unclear exercise, nothing saved", "choose_from": unclear}
    mins = int(_in_range("duration_minutes", duration_minutes, 0, 600))
    end = datetime.now() if d == _day() else datetime.strptime(d + " 12:00", "%Y-%m-%d %H:%M")
    sid = db.create_session(None, d, (end - timedelta(minutes=mins)).isoformat(), notes or "via Claude")
    counts, prs, xp, volume = {}, [], 0, 0.0
    for ex, kg, reps, rpe in plan:
        counts[ex["id"]] = counts.get(ex["id"], 0) + 1
        r = db.log_set(sid, ex["id"], counts[ex["id"]], "working", kg, reps, rpe=rpe)
        xp += r.get("xp_earned") or 0
        volume += kg * reps
        if r.get("is_pr"):
            prs.append(f'{ex["name"]} {kg:g}kg x{reps}')
    db.end_session(sid, end.isoformat(), mins, round(volume, 1), len(plan), xp)
    return {"ok": True, "kind": "workout", "id": sid, "date": d, "sets": len(plan),
            "volume_kg": round(volume, 1), "prs": prs, "xp_earned": xp}


@mcp.tool()
def log_cardio(type: str, duration_minutes: float = 0, distance_miles: float = 0,
               effort: int = 0, date: str = "today", notes: str = "", token: str = "") -> dict:
    """Log cardio. type is cycling, treadmill or other (say what it was in notes).
    Distance is in miles; effort 1-10 is optional. Distance also adds equivalent steps to the day."""
    if not _check_token(token):
        return _DENIED
    if not duration_minutes and not distance_miles:
        return {"ok": False, "error": "give a duration or a distance"}
    if type.strip().lower() not in db.CARDIO_TYPES:
        return {"ok": False, "error": f"type must be one of {', '.join(db.CARDIO_TYPES)}"}
    d = _day(date)
    cid = db.log_cardio_session(d, type, distance_miles or None, duration_minutes or None,
                                effort or None, notes or "via Claude")
    saved = _rows("SELECT type, steps_equivalent FROM cardio_sessions WHERE id = %s", (cid,))[0]
    return {"ok": True, "kind": "cardio", "id": cid, "date": d, "saved_as": saved["type"],
            "steps_added": saved["steps_equivalent"]}


@mcp.tool()
def log_spending(amount: float, category: str, merchant: str = "", notes: str = "",
                 date: str = "today", token: str = "") -> dict:
    """Record money already spent, in pounds. This only makes a note of it."""
    if not _check_token(token):
        return _DENIED
    d = _day(date)
    row, err = db.log_transaction(d, _in_range("amount", amount, 0.01, 100000), category, merchant, notes)
    if err:
        return {"ok": False, "error": err}
    return {"ok": True, "kind": "spending", "id": row["id"], "date": d}


@mcp.tool()
def delete_entry(kind: str, id: int, token: str = "") -> dict:
    """Undo one logged entry. kind: meal, sleep, steps, body_weight, workout,
    cardio or spending. For water, log a negative amount. PRs and XP from a
    deleted workout are not rolled back."""
    if not _check_token(token):
        return _DENIED
    direct = {"meal": db.delete_meal, "workout": db.delete_session, "cardio": db.delete_cardio_session}
    tables = {"sleep": "sleep", "steps": "steps", "body_weight": "gym_body_stats", "spending": "spending"}
    if kind in direct:
        ok = bool(direct[kind](int(id)))
    elif kind in tables:
        t = tables[kind]
        found = _rows(f"SELECT date FROM {t} WHERE id = %s", (int(id),))
        ok = bool(found)
        if ok:
            ph = "%s" if db.USE_POSTGRES else "?"
            with db.get_db() as conn:
                cur = conn.cursor()
                cur.execute(f"DELETE FROM {t} WHERE id = {ph}", (int(id),))
                # Sleep is mirrored in the older habits table.
                if kind == "sleep":
                    cur.execute(f"UPDATE habits SET sleep_hours = 0 WHERE date = {ph}", (found[0]["date"],))
    else:
        return {"ok": False, "error": f"kind must be one of {', '.join([*direct, *tables])}"}
    return {"ok": ok} if ok else {"ok": False, "error": f"no {kind} with id {id}"}


if __name__ == "__main__":
    mcp.run()  # stdio transport (default)
