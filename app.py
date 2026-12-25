"""ASFA — AI Software For Amir. JARVIS-style life command centre."""
import base64
import csv
import hashlib
import hmac
import io
import json
import logging
import math
import os
import re
import secrets
import sys
import threading
import time
from datetime import date, datetime, timedelta

from dotenv import load_dotenv

load_dotenv()

# ── Critical environment validation ─────────────────────────────────────────────
# Fail fast in production: a missing APP_PASSWORD (the only access gate) or
# DATABASE_URL (prod Postgres) should crash the boot loudly rather than silently
# degrade. We only hard-exit in prod — locally the app intentionally runs on
# SQLite with no APP_PASSWORD (it just stays locked), so we warn instead of
# exiting to keep `python app.py` working. POLYGON_API_KEY is optional (one
# graceful-fallback feature), so it's always a warning, never fatal.
_IS_PROD = bool(
    os.getenv("RAILWAY_ENVIRONMENT")
    or os.getenv("RAILWAY_PROJECT_ID")
    or os.getenv("RAILWAY_SERVICE_ID")
)
_REQUIRED_PROD = ["APP_PASSWORD", "DATABASE_URL"]
_WARN_OPTIONAL = ["POLYGON_API_KEY"]

_missing_required = [v for v in _REQUIRED_PROD if not os.getenv(v)]
_missing_optional = [v for v in _WARN_OPTIONAL if not os.getenv(v)]

if _IS_PROD and _missing_required:
    print(
        "FATAL: Missing required environment variables: "
        f"{', '.join(_missing_required)}",
        file=sys.stderr,
    )
    sys.exit(1)

if not _IS_PROD and _missing_required:
    print(
        "WARNING: Missing env vars (ok for local SQLite dev, REQUIRED in prod): "
        f"{', '.join(_missing_required)}",
        file=sys.stderr,
    )
if _missing_optional:
    print(
        "WARNING: Missing optional env vars (features degrade gracefully): "
        f"{', '.join(_missing_optional)}",
        file=sys.stderr,
    )

if not _IS_PROD:
    # Allow OAuth over plain HTTP for local dev only. In prod, Railway
    # terminates TLS, so we keep the default (HTTPS-required) enforcement.
    os.environ["OAUTHLIB_INSECURE_TRANSPORT"] = "1"
# Google often returns scopes in a different order / adds `openid`, which makes
# oauthlib raise "Scope has changed". Relaxing this is the standard fix and is
# safe — we still only ever request the SCOPES we ask for.
os.environ["OAUTHLIB_RELAX_TOKEN_SCOPE"] = "1"

import requests
from flask import Flask, Response, g, jsonify, redirect, render_template, request, send_file, session, url_for
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import check_password_hash, generate_password_hash

import database as db
from flask_limiter.util import get_remote_address

from services import ai
from services import steps as steps_svc
from services import telegram_bot
from services.bots import get_bots_health, get_bots_status, get_trading_activity
from services.briefing import AI_BRIEFING_SUMMARY_KEY, build_briefing
from services.gcal import add_event, get_todays_events, get_tomorrow_events
from services.gmail import (get_email_by_id, get_flow, get_unread_emails,
                            is_authenticated, save_credentials)
from services.news import get_finance_news, get_top_news
from services.obsidian_sync import OBSIDIAN_VAULT_PATH, sync_to_obsidian
from services.security import init_rate_limiter
from services import spotify
from services.weather import get_forecast, get_weather

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("asfa")

app = Flask(__name__)

# Railway terminates TLS and proxies to us, so every request arrives with the
# proxy's IP in REMOTE_ADDR and the real client in X-Forwarded-For. Without this,
# `get_remote_address()` returns the proxy for everyone: all visitors share one
# rate-limit bucket (so a busy guest demo 429s real users) and the DB-backed
# login lockout in `login()` would ban every visitor at once after 10 failures
# from anybody. One proxy hop in front of us → x_for=1, which trusts only the
# last entry the proxy appended and ignores any X-Forwarded-For the client sent.
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1)

# Session signing key. Never fall back to a hardcoded value — a predictable
# secret lets anyone forge session cookies. Use the env var if set; otherwise
# generate a random ephemeral key (single gunicorn worker, so it's stable for
# the process lifetime) and warn loudly so prod gets a persistent one set.
_secret = os.environ.get("SECRET_KEY")
if not _secret:
    _secret = base64.urlsafe_b64encode(os.urandom(32)).decode()
    logger.warning(
        "SECRET_KEY not set — using a random ephemeral key. Sessions will reset "
        "on restart. Set SECRET_KEY in the environment for production.")
app.secret_key = _secret
app.config["PREFERRED_URL_SCHEME"] = "https"
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=30)
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
# Secure cookies whenever we're on Railway (TLS-terminated) or the OAuth
# redirect says we're serving https; stays False for local http dev.
app.config["SESSION_COOKIE_SECURE"] = (
    _IS_PROD or os.environ.get("GOOGLE_REDIRECT_URI", "").startswith("https")
)

# Jinja autoescaping guards against XSS in server-rendered templates. It's ON by
# default for .html in Flask; assert it so an accidental future override fails
# loudly at boot rather than silently opening an injection hole.
assert app.jinja_env.autoescape, "Jinja autoescape is OFF — XSS vulnerability!"

# Rate limiting, tiered per request: the owner's authenticated dashboard reads
# get a generous budget, while anonymous traffic and all writes keep the strict
# budget (see services/security.py). The /login route overrides these with its
# own tighter explicit limit below, and authenticated /api/gym/* is exempted via
# a request_filter further down. In-memory storage suits our single worker.
limiter = init_rate_limiter(app)

# ── Request timing (diagnostics) ─────────────────────────────────────────────────
# Single gunicorn worker / 8 threads means one slow endpoint (blocking external
# call or a synchronous Claude loop) can starve the whole homepage load. Log the
# duration of every request and warn loudly on anything over the threshold so the
# culprit endpoint is obvious in the Railway logs.
_SLOW_REQUEST_SECONDS = 3.0


@app.before_request
def _start_timer():
    g._request_start = time.monotonic()


@app.after_request
def _log_duration(response):
    start = getattr(g, "_request_start", None)
    if start is not None:
        elapsed = time.monotonic() - start
        if elapsed >= _SLOW_REQUEST_SECONDS:
            logger.warning("SLOW %.1fs %s %s -> %s",
                           elapsed, request.method, request.path, response.status_code)
        else:
            logger.info("%.3fs %s %s", elapsed, request.method, request.path)
    return response


# ── App access gate ────────────────────────────────────────────────────────────
# The dashboard exposes personal Gmail/Calendar/finance data, so the whole app
# sits behind a single shared passphrase (APP_PASSWORD). Google/Spotify OAuth
# only authorises the *server* to reach those accounts — it does not gate users.
APP_PASSWORD = os.environ.get("APP_PASSWORD")
# Endpoints reachable without a session. Everything else requires login.
_PUBLIC_ENDPOINTS = {"login", "static", "mission_control_health", "api_system_health",
                     "api_csp_report",
                     # Guest/demo entry + the public portfolio page. The portfolio
                     # is a CV showcase meant to be linkable by recruiters, so it
                     # renders without any session; it reads no personal data.
                     "login_guest", "portfolio", "cv_download",
                     # Magic-link sign-in: both legs happen before a session
                     # exists, same as /login itself.
                     "login_email_request", "login_magic"}

# Read-only API keys let external clients (the MCP server) reach the endpoints
# below without the session passphrase — but ONLY these, and only via GET/HEAD.
# Keyed by endpoint (function) name, which is what request.endpoint resolves to.
# Writes and every other route stay session+CSRF gated; the key-management
# routes are deliberately excluded so a key cannot mint or revoke keys.
_API_KEY_READ_ENDPOINTS = {
    "api_finance_summary",
    "api_finance_accounts_summary",
    "api_steps_date",
    "api_nutrition_today",
    "api_sleep_readiness",
    # Read-back for the Shortcut, so it can show what the server actually holds.
    "api_health_metrics",
    "api_health_metrics_latest",
}
# The one write a key may perform, and the exact scope it must carry to do it.
# Deliberately a mapping and not a set: a 'health_sync' key must not be able to
# POST anywhere else, and a plain 'read' key must not be able to POST at all.
# Everything absent from here stays session+CSRF gated.
_API_KEY_WRITE_ENDPOINTS = {
    "api_health_sync": "health_sync",
}
# Scopes a key may be issued with. 'read' unlocks the GET allowlist above;
# 'health_sync' additionally unlocks the single POST in _API_KEY_WRITE_ENDPOINTS.
_API_KEY_SCOPES = ("read", "health_sync")
# Human-recognizable prefix on every issued token (e.g. asfa_xY3...). The first
# few chars are also stored as `prefix` so keys are identifiable in the list.
_API_KEY_PREFIX = "asfa_"


def _hash_api_key(raw: str) -> str:
    """SHA-256 of a raw token. High-entropy tokens don't need a slow hash; this
    also makes the stored hash uniquely indexable for O(1) validation lookups."""
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def _authenticate_api_key():
    """Return the api_keys row ({id, name, scope}) for a valid
    'Authorization: Bearer <token>' header, or None. Never raises."""
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        return None
    raw = auth[7:].strip()
    if not raw:
        return None
    try:
        return db.find_active_api_key_by_hash(_hash_api_key(raw))
    except Exception as e:
        logger.error("api key lookup failed: %s", e)
        return None


# ── Passphrase (env default + optional user override) ───────────────────────────
# The dashboard historically gated on the APP_PASSWORD env var alone. The Settings
# "Password & Security" card lets the single user change it at runtime without a
# redeploy: a new passphrase is hashed (werkzeug PBKDF2 — already a dependency, so
# no bcrypt to add) and stored in kv_store. When that override is present it wins;
# otherwise we fall back to the env var. `hmac.compare_digest` keeps the env-var
# path constant-time.
_PASSWORD_HASH_KEY = "app_password_hash"
_MIN_PASSWORD_LEN = 8


def _stored_password_hash():
    """The user-set passphrase hash from kv_store, or None if never changed."""
    try:
        return db.kv_get(_PASSWORD_HASH_KEY)
    except Exception as e:
        logger.error("password hash lookup failed: %s", e)
        return None


def _verify_password(candidate: str) -> bool:
    """True if `candidate` matches the effective passphrase — the stored override
    when one exists, else the APP_PASSWORD env var."""
    candidate = candidate or ""
    stored = _stored_password_hash()
    if stored:
        try:
            return check_password_hash(stored, candidate)
        except Exception as e:
            logger.error("password hash check failed: %s", e)
            return False
    if APP_PASSWORD:
        return hmac.compare_digest(candidate, APP_PASSWORD)
    return False


def _set_password(new_password: str) -> None:
    """Persist a new passphrase as a salted hash (overrides the env var)."""
    db.kv_set(_PASSWORD_HASH_KEY, generate_password_hash(new_password))


def _register_session():
    """Mint a server-side session token, stash it in the signed cookie, and record
    the login in user_sessions so it appears in Active Sessions and can be revoked
    remotely. Best-effort: a DB hiccup must not block a successful login."""
    token = secrets.token_urlsafe(32)
    session["sid"] = token
    try:
        db.create_user_session(
            token, db.DEFAULT_USER_ID,
            ip_address=get_remote_address(),
            user_agent=request.headers.get("User-Agent", ""))
    except Exception as e:
        logger.error("session registration failed: %s", e)


# ── No-login mode for an install that lives on the owner's own machine ─────────
# ASFA_LOCAL_NO_LOGIN=1 signs the owner in automatically, but only for a request
# that really started on this computer. "It came from 127.0.0.1" is not enough:
#   * a proxy on this machine (Tailscale Serve, a tunnel) also connects from
#     127.0.0.1 on behalf of someone else — those add forwarding headers;
#   * a hostile website can point its own domain at 127.0.0.1 (DNS rebinding) —
#     the Host header still carries that domain;
#   * a hostile website can fire requests at 127.0.0.1 from the owner's browser —
#     the browser labels those cross-site.
# Anything that fails a check falls back to the normal passphrase login.
_LOCAL_HOSTS = {"127.0.0.1", "localhost"}
_FORWARD_HEADERS = ("X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto",
                    "Forwarded", "X-Real-Ip", "Tailscale-User-Login")


def _is_local_owner() -> bool:
    if os.environ.get("ASFA_LOCAL_NO_LOGIN") != "1" or _IS_PROD:
        return False
    # ProxyFix may have rewritten REMOTE_ADDR; use the address it saved.
    orig = request.environ.get("werkzeug.proxy_fix.orig") or {}
    peer = orig.get("REMOTE_ADDR") or request.environ.get("REMOTE_ADDR")
    if peer not in ("127.0.0.1", "::1"):
        return False
    if any(h in request.headers for h in _FORWARD_HEADERS):
        return False
    if (request.headers.get("Host") or "").rsplit(":", 1)[0].lower() not in _LOCAL_HOSTS:
        return False
    if request.headers.get("Sec-Fetch-Site", "none") in ("none", "same-origin"):
        return True
    # From another site, only following a link to a page is fine.
    return (request.method == "GET"
            and request.headers.get("Sec-Fetch-Mode") == "navigate"
            and request.headers.get("Sec-Fetch-Dest") == "document"
            and not request.path.startswith("/api/"))


@app.before_request
def _require_login():
    if request.endpoint in _PUBLIC_ENDPOINTS:
        return None
    if not session.get("authed") and not session.get("is_guest") and _is_local_owner():
        _start_session()
        return None
    # Guests are let through here and then constrained by _guest_gate below,
    # which runs immediately after this hook (registration order).
    if session.get("authed") or session.get("is_guest"):
        # Sessions created before CSRF protection shipped have no token yet;
        # mint one on their next (page-load) request so the meta tag and the
        # header check below agree.
        if not session.get("csrf_token"):
            session["csrf_token"] = secrets.token_hex(32)
        # Server-side session validation (remote logout). Only authed browser
        # sessions carry a "sid"; guests don't. A logged-in session whose row was
        # deleted remotely (from the Active Sessions card) stops authenticating on
        # its next request. Legacy sessions that predate this feature have no sid
        # yet — register one lazily instead of locking them out. session_token_valid
        # fails OPEN on DB trouble, so a storage hiccup never mass-logs-out.
        if session.get("authed"):
            sid = session.get("sid")
            if not sid:
                _register_session()
            elif not db.session_token_valid(sid):
                session.clear()
                if request.path.startswith("/api/"):
                    return jsonify({"error": "session ended"}), 401
                return redirect(url_for("login", next=request.path))
        return None
    # Read-only API key: unlocks the curated read allowlist without a session,
    # for safe methods only. Checked before the session fail-closed so the MCP
    # server can reach these endpoints; writes/other routes still fall through
    # to the passphrase gate below. No CSRF needed (GET/HEAD only).
    if request.method in ("GET", "HEAD") and request.endpoint in _API_KEY_READ_ENDPOINTS:
        key = _authenticate_api_key()
        # A health_sync key can read the allowlist too — it is strictly a
        # superset of read, and the Shortcut needs the read-back to report what
        # the server stored.
        if key and key.get("scope") in _API_KEY_SCOPES:
            g.api_key_id = key["id"]
            try:
                db.touch_api_key(key["id"])
            except Exception as e:
                logger.error("api key touch failed: %s", e)
            return None
    # The single key-authenticated WRITE: the hourly health sync. Scoped per
    # endpoint, so this cannot become a general "keys can POST" hole. Sets
    # g.api_key_id, which _csrf_protect reads to skip the token check — an iOS
    # Shortcut has no session and therefore no CSRF token to send, and the
    # bearer token is not a cookie, so it is not replayable cross-site the way
    # CSRF protection exists to prevent.
    required_scope = _API_KEY_WRITE_ENDPOINTS.get(request.endpoint)
    if required_scope and request.method == "POST":
        key = _authenticate_api_key()
        if key and key.get("scope") == required_scope:
            g.api_key_id = key["id"]
            try:
                db.touch_api_key(key["id"])
            except Exception as e:
                logger.error("api key touch failed: %s", e)
            return None
    # Fail closed: if no passphrase is configured the app stays locked.
    if not APP_PASSWORD:
        logger.error("APP_PASSWORD not set — app is locked. Set it to enable access.")
        if request.path.startswith("/api/"):
            return jsonify({"error": "app auth not configured"}), 503
        return "ASFA is locked: set APP_PASSWORD in the environment.", 503
    if request.path.startswith("/api/"):
        return jsonify({"error": "unauthorized"}), 401
    return redirect(url_for("login", next=request.path))


# ── Guest / demo mode ──────────────────────────────────────────────────────────
# "Login as Guest" on the login screen mints a session with is_guest=True instead
# of authed=True. A guest gets the real UI — nav, cards, charts, layout — with
# every personal number stripped out, so the dashboard can be shown to a
# recruiter without exposing meals, weights, finances or inbox.
#
# The gate below is deliberately *pre-dispatch*: a guest request never reaches a
# view function, so it can never touch the database, Gmail, Spotify or the
# Anthropic API (that last one also matters for the bill — /api/briefing calls
# Claude on a cache miss). Instead the gate answers with a fixed empty payload
# shaped like the real one, which is what the endpoint would return against an
# empty database.
#
# Three rules, in order:
#   1. writes (POST/PUT/DELETE/PATCH) → 403, always;
#   2. /api/... GETs → empty payload from _GUEST_EMPTY_PAYLOADS ({} by default);
#   3. page routes → only the demo allowlist, everything else lands on /portfolio.
_GUEST_PAGES = {
    "command",          # /            — demo dashboard (steps, sleep, habits…)
    "gym", "gym_plan", "gym_photos",
    "nutrition",
    "portfolio", "cv_download",
    "logout",
}

# Endpoints whose real payload is a JSON array. Anything not listed here and not
# in _GUEST_EMPTY_SHAPES falls back to {} — an object is the safer default
# because the frontend reads named fields off it rather than iterating.
_GUEST_EMPTY_LISTS = frozenset({
    # gym
    "api_gym_sessions", "api_gym_session_sets", "api_gym_cardio_list",
    "api_gym_history", "api_gym_prs", "api_gym_body_stats", "api_gym_rest_days",
    "api_gym_weekly_volume", "api_gym_muscle_recovery", "api_gym_ranks",
    "api_gym_routines", "api_gym_exercises",
    # sleep / nutrition
    "api_sleep_history", "api_nutrition_history", "api_nutrition_favorites",
    "api_nutrition_templates", "api_meal_prep_list", "api_nutrition_previous_foods",
    "api_nutrition_frequent_at_hour", "api_nutrition_insights",
    # everything else the demo screens poll
    "api_finance_recent", "api_goals", "api_reflection", "api_missions_today",
    "api_conversation", "api_audit", "api_agents_energy", "api_fragrances",
    "api_scout_jobs", "api_scout_jobs_active", "api_scout_jobs_history",
    "api_scout_pipeline_reminders",
})

_GUEST_NUTRITION_GOALS = {"calorie_goal": 2500, "protein_goal": 160,
                          "carbs_goal": 200, "fat_goal": 70}
_GUEST_STEPS_GOAL = 10000


def _guest_recent_dates(days=7):
    """The last `days` calendar dates ending today — chart axes with no series."""
    today = datetime.strptime(_today(), "%Y-%m-%d")
    return [(today - timedelta(days=i)).strftime("%Y-%m-%d")
            for i in range(days - 1, -1, -1)]


def _guest_zero_macros():
    return {"date": _today(), "meal_count": 0, "total_calories": 0.0,
            "total_protein": 0.0, "total_carbs": 0.0, "total_fat": 0.0}


def _guest_nutrition_day():
    return {"date": _today(), "totals": _guest_zero_macros(), "meals": [],
            "goals": dict(_GUEST_NUTRITION_GOALS)}


# Endpoints whose real payload is an object the frontend destructures. Values are
# either a literal or a zero-arg callable (for the date-bearing ones), and mirror
# the empty-database response so charts render their axes/rings at zero rather
# than erroring on a missing key. Keep in sync via tests/test_guest_mode.py,
# which diffs these against the live endpoints on an empty database.
_GUEST_EMPTY_SHAPES = {
    # ── gym ──
    "api_gym": {"body_weight": [], "pbs": []},
    "api_gym_photos": {"photos": []},
    "api_gym_streak": {"streak": 0},
    "api_gym_xp": {"total_xp": 0, "overall_rank": "Bronze", "streak_days": 0,
                   "last_workout_date": None},
    "api_gym_deload_check": {"deload_recommended": False,
                             "weeks_trained_consecutively": 0},
    "api_gym_sessions_calendar": {},
    "api_gym_plan": {"goals": [], "plan": None, "progression": [], "stats": {}},
    # ── steps ──
    "api_steps_date": lambda: {"date": _today(), "entries": [], "total": 0,
                               "goal": _GUEST_STEPS_GOAL},
    "api_steps_week": lambda: {"days": [{"date": d, "total": 0}
                                        for d in _guest_recent_dates(7)],
                               "goal": _GUEST_STEPS_GOAL},
    "api_steps_goal_get": {"steps_goal": _GUEST_STEPS_GOAL},
    # ── sleep ──
    "api_sleep_readiness": lambda: {"readiness": None, "date": _today(),
                                    "status": "no data"},
    # ── nutrition ──
    "api_nutrition_today": lambda: dict(_guest_zero_macros(), meals=[]),
    "api_nutrition_goals_get": dict(_GUEST_NUTRITION_GOALS),
    "api_nutrition_date": _guest_nutrition_day,
    "api_nutrition_yesterday": _guest_nutrition_day,
    "api_nutrition_trends": lambda: {
        "dates": _guest_recent_dates(7),
        "kcal": [0] * 7, "protein": [0] * 7, "carbs": [0] * 7, "fat": [0] * 7,
        "goals": dict(_GUEST_NUTRITION_GOALS),
    },
    "api_nutrition_score": lambda: {"date": _today(), "grade": "—", "hits": 0,
                                    "logged": False, "misses": [], "streak": 0},
    # ── dashboard cards ──
    "api_habits": {"today": {"water_ml": 0, "sleep_hours": 0}, "history": [],
                   "water_streak": 0},
    "api_body_composition": {"latest": None, "scans": []},
    "api_supplements": {"items": [], "streak": 0, "taken_count": 0, "total": 0},
    "api_notifications": {"notifications": [], "unread": 0},
    "api_score": {"score": 0, "history": [],
                  "breakdown": {"water": 0, "sleep": 0, "workout": 0, "spending": 0}},
    "api_finance_summary": {"total_spent": 0.0, "total_income": 0.0, "net": 0.0,
                            "by_category": {}, "transaction_count": 0},
    "api_finance_pace": {"spent_so_far": 0.0, "daily_avg": 0.0,
                         "projected_month_total": 0.0},
    "api_finance_accounts_summary": {
        "checking": {"current": 0.0, "start_30d": 0.0, "trend": 0.0, "has_data": False},
        "savings": {"current": 0.0, "start_30d": 0.0, "trend": 0.0, "has_data": False},
        "net_worth": {"current": 0.0, "trend": 0.0},
    },
}


def _guest_empty_payload(endpoint):
    """The demo-safe stand-in for one endpoint. Never reads the database."""
    shape = _GUEST_EMPTY_SHAPES.get(endpoint)
    if shape is not None:
        return shape() if callable(shape) else shape
    if endpoint in _GUEST_EMPTY_LISTS:
        return []
    return {}


@app.before_request
def _guest_gate():
    """Constrain guest sessions to the read-only demo. Registered directly after
    _require_login (which lets guests past the passphrase) and before
    _csrf_protect, so a guest write is refused for being a guest write rather
    than for a token mismatch."""
    if not session.get("is_guest"):
        return None
    if request.endpoint in _PUBLIC_ENDPOINTS:
        return None
    is_api = request.path.startswith("/api/")
    # 1. Read-only, no exceptions. Logging out is the one state change allowed.
    if request.method not in ("GET", "HEAD"):
        if request.endpoint == "logout":
            return None
        if is_api:
            return jsonify({"error": "guest session is read-only"}), 403
        return redirect(url_for("portfolio"))
    # 2. API reads answer with an empty payload — the view never runs, so no
    #    personal data is loaded and no paid API is called.
    if is_api:
        return jsonify(_guest_empty_payload(request.endpoint))
    # 3. Pages: the demo surface only.
    if request.endpoint not in _GUEST_PAGES:
        return redirect(url_for("portfolio"))
    return None


@app.context_processor
def _inject_guest_flag():
    """`is_guest` drives the demo banner + the trimmed nav in every template;
    `is_authed` lets the public portfolio decide whether to render the nav at
    all (an anonymous visitor's every tab would just bounce to /login)."""
    return {"is_guest": bool(session.get("is_guest")),
            "is_authed": bool(session.get("authed"))}


# ── CSRF protection ────────────────────────────────────────────────────────────
# Every state-changing request must echo the per-session token in the
# X-CSRF-Token header (see templates/_csrf.html, which patches window.fetch so
# all existing frontend calls send it). Runs AFTER the auth gate (registration
# order), so unauthenticated writes are already 401 before this fires. /login
# is exempt — it's the request that creates the token. Background jobs
# (APScheduler) and the Telegram bot call Python functions directly, never
# HTTP, so they are unaffected.
_CSRF_METHODS = {"POST", "PUT", "DELETE", "PATCH"}


@app.before_request
def _csrf_protect():
    if request.method not in _CSRF_METHODS:
        return None
    if request.endpoint in _PUBLIC_ENDPOINTS:
        return None
    # Authenticated by API key rather than by cookie (set in _require_login,
    # which runs first). CSRF exists to stop a third-party page riding along on
    # an ambient cookie; a bearer token is never sent automatically by a
    # browser, so there is nothing here for an attacker to ride.
    if getattr(g, "api_key_id", None):
        return None
    expected = session.get("csrf_token") or ""
    provided = request.headers.get("X-CSRF-Token") or ""
    if not expected or not hmac.compare_digest(provided, expected):
        return jsonify({"error": "CSRF"}), 403
    return None


@app.context_processor
def _inject_csrf_token():
    return {"csrf_token": session.get("csrf_token", "")}


# ── Global UI theme ──────────────────────────────────────────────────────────
# The entrance-theme setting also drives the app-wide colour palette (see
# static/css/themes/): 'samurai' gets cream/gold, everything else ('none',
# 'cosmos' — and guests/anonymous visitors, who have no setting) gets the
# default 'cyberpunk' palette. Computed here rather than per-route so every
# template that links css/style.css picks it up automatically. Guarded on
# `authed` to skip the DB lookup on public/guest pages, where it's always
# 'cyberpunk' anyway.
@app.context_processor
def _inject_ui_theme():
    theme = "cyberpunk"
    # `menu_url` is where the ASFA logo points in nav.html. Each entrance theme
    # owns a full-screen menu screen, and the logo is how you get back to it
    # from anywhere in the app — the top nav stays independent and always
    # works, so the menu is an alternative route, never a required one.
    # 'none' has no menu screen, so its logo keeps the old behaviour (/command).
    menu_url = "/"
    if session.get("authed"):
        entrance = db.get_entrance_theme(db.DEFAULT_USER_ID)
        theme = "samurai" if entrance == "samurai" else "cyberpunk"
        if entrance == "samurai":
            menu_url = url_for("samurai_theme")
        elif entrance == "cosmos":
            menu_url = url_for("cosmos_theme")
    return {"ui_theme": theme, "menu_url": menu_url,
            "mail_url": os.environ.get("MAIL_URL", "https://mail.google.com/")}


# ── Login brute-force lockout ──────────────────────────────────────────────────
# Persistent (DB-backed) failure tracking on top of the 5/min limiter — the
# limiter's in-memory counters die on every Railway restart. 10 failures from
# one IP within an hour lock that IP out for an hour, even with the correct
# passphrase. The lockout response is deliberately generic (no thresholds).
_LOCKOUT_THRESHOLD = 10
_LOCKOUT_WINDOW_HOURS = 1


def _login_next_url():
    """The post-login redirect target from ?next=, constrained to a same-site
    relative path (never an absolute/external URL — open-redirect guard)."""
    next_url = request.args.get("next") or request.form.get("next") or "/"
    if not next_url.startswith("/") or next_url.startswith("//"):
        next_url = "/"
    return next_url


def _render_login(error=None, next_url="/", status=200, notice=None):
    """Render the login page in whichever entrance theme is active. `notice` is
    a non-error informational message (e.g. "check your email") — kept separate
    from `error` so the templates can style them differently if needed."""
    entrance_theme = db.get_entrance_theme(db.DEFAULT_USER_ID)
    template = "samurai-login.html" if entrance_theme == "samurai" else "login.html"
    return render_template(template, error=error, next_url=next_url, notice=notice), status


def _start_session():
    """Common session setup for every successful sign-in path (passphrase or
    magic link): rotate the session, mark authed, mint the CSRF token, register
    it in the Active Sessions list."""
    session.clear()
    session["authed"] = True
    session.permanent = True
    session["csrf_token"] = secrets.token_hex(32)
    _register_session()


def _post_login_redirect(next_url):
    # Only the default landing (no deep link the user was trying to reach) is
    # subject to the entrance-theme choice — a bookmarked or shared link
    # (?next=/gym) always wins. Cosmos plays inline on /command itself
    # (unchanged, gated by entrance_theme there); only 'samurai' needs an
    # actual redirect, to its own full-page route. The entry=1 flag marks this
    # as a login-originated visit so the samurai page knows to play its slash
    # transition — it never fires on a plain navigation to /samurai-theme.
    if next_url == "/" and db.get_entrance_theme(db.DEFAULT_USER_ID) == "samurai":
        return redirect(url_for("samurai_theme", entry=1))
    return redirect(next_url)


@app.route("/login", methods=["GET", "POST"])
@limiter.limit("5 per minute")
def login():
    next_url = _login_next_url()
    if request.method == "GET" and _is_local_owner():
        _start_session()
        return _post_login_redirect(next_url)
    if request.method == "POST":
        ip = get_remote_address()
        try:
            locked = db.count_auth_failures(ip, hours=_LOCKOUT_WINDOW_HOURS) >= _LOCKOUT_THRESHOLD
        except Exception as e:
            logger.error("auth failure lookup failed: %s", e)
            locked = False  # fail open on DB trouble; the 5/min limiter still applies
        if locked:
            return _render_login("Too many attempts. Try again later.", next_url, 429)
        pw = request.form.get("password") or ""
        if _verify_password(pw):
            try:
                db.clear_auth_failures(ip)
            except Exception as e:
                logger.error("auth failure clear failed: %s", e)
            _start_session()
            return _post_login_redirect(next_url)
        try:
            failures = db.record_auth_failure(ip)
            if failures == _LOCKOUT_THRESHOLD:
                # Sentinel's job: page the owner and remember the incident.
                telegram_bot.send_alert(
                    f"🚨 {_LOCKOUT_THRESHOLD} failed ASFA logins from {ip} in the last hour")
                db.log_episodic(
                    "sentinel", "security_alert",
                    f"Locked out IP {ip} after {_LOCKOUT_THRESHOLD} failed logins within an hour")
        except Exception as e:
            logger.error("auth failure tracking failed: %s", e)
        return _render_login("Incorrect passphrase.", next_url, 401)
    return _render_login(None, next_url)


# ── Magic-link sign-in ───────────────────────────────────────────────────────────
# Passwordless alternative to the passphrase: request a one-time link by email,
# click it, you're in. Single-user app, so exactly one address is ever allowed
# to request one — OWNER_EMAIL, taken from the same Gmail account already
# configured for Scout's job alerts (SCOUT_EMAIL_USER). Reusing that address
# means no new env var is needed and the sender/recipient are the same inbox
# the owner already checks.
OWNER_EMAIL = (os.environ.get("SCOUT_EMAIL_USER") or "").strip().lower()


@app.route("/login/email", methods=["POST"])
@limiter.limit("3 per hour")
def login_email_request():
    """Request a magic link. Always shows the same generic notice regardless of
    whether the address matched — a differing response would let an attacker
    enumerate the one valid email. Public + CSRF-exempt like /login itself:
    this IS the pre-session request."""
    next_url = _login_next_url()
    email = (request.form.get("email") or "").strip().lower()
    if email and OWNER_EMAIL and email == OWNER_EMAIL:
        raw_token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(raw_token.encode()).hexdigest()
        db.create_magic_link_token(token_hash, email, ttl_minutes=15)
        link = url_for("login_magic", token=raw_token, next=next_url, _external=True)
        try:
            from services.magic_link import send_magic_link_email
            send_magic_link_email(email, link)
        except Exception as e:
            logger.error("magic link send failed: %s", e)
        try:
            db.log_audit("auth", "magic_link_requested", "success", reason=f"link sent to {email}")
        except Exception as e:
            logger.error("magic link audit failed: %s", e)
    return _render_login(
        None, next_url,
        notice="If that address is registered, a sign-in link is on its way — check your email.")


@app.route("/login/magic")
def login_magic():
    """Consume a magic-link token from the emailed URL. GET (not POST) because
    it's reached by clicking a link, not submitting a form — CSRF doesn't apply
    to a GET, and the token itself (single-use, 15-minute TTL, 256 bits of
    entropy) is the actual protection here, same as an email password-reset
    link anywhere else."""
    next_url = _login_next_url()
    token = request.args.get("token") or ""
    if not token:
        return _render_login("Invalid or missing link.", next_url, 400)
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    email = db.consume_magic_link_token(token_hash)
    if not email:
        try:
            db.log_audit("auth", "magic_link_login", "failure", reason="invalid/expired/used token")
        except Exception as e:
            logger.error("magic link audit failed: %s", e)
        return _render_login("That link is invalid or has expired. Request a new one.", next_url, 401)
    _start_session()
    try:
        db.log_audit("auth", "magic_link_login", "success", reason=f"login via magic link for {email}")
    except Exception as e:
        logger.error("magic link audit failed: %s", e)
    return _post_login_redirect(next_url)


@app.route("/login/guest", methods=["POST"])
@limiter.limit("10 per minute")
def login_guest():
    """Mint a read-only demo session. Deliberately NOT `authed` — the guest gate
    keys off is_guest and every personal payload is replaced before dispatch.
    Public + CSRF-exempt for the same reason /login is: it is the request that
    creates the session and its token."""
    session.clear()
    session["is_guest"] = True
    session.permanent = True
    session["csrf_token"] = secrets.token_hex(32)
    return redirect(url_for("command"))


@app.errorhandler(429)
def ratelimit_handler(e):
    """Rate-limit responses return clean JSON (login throttle, API limits)."""
    return jsonify({"error": "too many requests, try again shortly"}), 429


@app.route("/logout", methods=["POST"])
def logout():
    """CSRF-protected logout (POST-only so a cross-site GET can't kill the
    session). Audited, then the session is fully cleared."""
    try:
        db.log_audit("auth", "logout", "success", reason="user logout")
    except Exception as e:
        logger.error("logout audit failed: %s", e)
    # Drop this session's row from the registry so it doesn't linger in the
    # Active Sessions list after the cookie is gone.
    try:
        db.delete_session_by_token(session.get("sid"))
    except Exception as e:
        logger.error("session cleanup on logout failed: %s", e)
    session.clear()
    return redirect(url_for("login"))

# Create tables if missing. Idempotent (CREATE TABLE IF NOT EXISTS) and handles
# the Postgres/SQLite difference, so it's safe to run on every boot. Critical on
# a fresh Railway Postgres where no tables exist yet.
db.init_db()
# Mission Control — create the agent ecosystem tables and seed the roster.
db.init_agents_db()
# Agent data layer (Phase 3) — three-tier memory, audit trail, error budgets.
# Creates the new tables, seeds relationships, and inits per-agent error budgets.
db.init_agent_data()
# Skill executor (Phase 6) — register real skill implementations so approved
# plans invoke actual agent code instead of simulating.
from services.skill_executor import init_all_skills
init_all_skills()
# Gym tracker — create the gym_* tables and seed the exercise library + routines.
# Standalone; touches no existing tables.
db.init_gym_data()
# Workout plan — the documented split/roadmap/goals behind /gym/plan. Must run
# after init_gym_data(): the bodyweight baseline seed writes to gym_body_stats.
db.init_workout_plan()
# Scent Vault — fragrance shelf, body products, curated pairings + wear log.
db.init_fragrance_data()
# Scout pipeline — Kanban stage board; create table + backfill from scout_jobs.
db.init_scout_pipeline()
# Scout apprenticeships — merged from the standalone Apprenticeship Radar app.
# Two ordered steps, and the order is load-bearing:
#   1. add the apprenticeship columns to the existing scout_jobs table (raw SQL,
#      idempotent — ASFA has no Alembic);
#   2. bind Flask-SQLAlchemy, which then create_all()s only the genuinely new
#      `employers` / `scan_logs` tables and leaves the now-complete scout_jobs
#      alone. Both point at the same database as `db` — see INTEGRATION_NOTES.md.
# The ORM instance is imported as `orm_models`, NEVER as `db`: that name is the
# `database` module app-wide and shadowing it reintroduces NameError: 'db'.
db.init_apprenticeships()
import models as orm_models
orm_models.init_app(app)
# Bottle photos live outside git (see .gitignore); recreate the dir on boot so
# a fresh clone/deploy can accept uploads immediately.
FRAGRANCE_UPLOAD_DIR = os.path.join(app.static_folder, "uploads", "fragrances")
os.makedirs(FRAGRANCE_UPLOAD_DIR, exist_ok=True)
# Progress photos also live outside git (see .gitignore); same boot-time recreate.
GYM_PHOTO_UPLOAD_DIR = os.path.join(app.static_folder, "uploads", "gym-photos")
os.makedirs(GYM_PHOTO_UPLOAD_DIR, exist_ok=True)

# Interview Assistant — merged from the former standalone interview_assistant app.
# Serves the in-app page + practice/history API under /interview. All routes are
# session-gated by the before_request hooks below (none are in _PUBLIC_ENDPOINTS).
# interview_sessions / interview_qa tables are created by db.init_db() above.
from services.interview import interview_bp
app.register_blueprint(interview_bp, url_prefix="/interview")

# Exercise catalogue — the 1,324-exercise dataset (synced from
# hasaneyldrm/exercises-dataset by scripts/sync_exercises.py) behind /gym's
# inline "Try Something New" discovery. Read API + /suggested ranker; there is
# no standalone browse page. "Add to workout" bridges into the gym_exercises
# logging flow. The `exercises` table is created lazily on first query.
from services.exercises import exercises_bp
app.register_blueprint(exercises_bp)


def _today():
    # Canonical local calendar day (Europe/London by default). Shared by writers
    # and readers via database.today_str() so daily data can never drift across
    # the UTC/local boundary. See database.py for the full rationale.
    return db.today_str()


# ── Simulated system clock (backfill mode) ──────────────────────────────────────
# When the Settings page sets a simulated clock, every logging endpoint stamps
# new entries at that instant instead of real time — regardless of the date/time
# the browser sends — so a meal/workout/water log lands on the backfilled day.
# With no override active these fall through to the client value (or today).

def _log_date(client_date=None):
    """Date (YYYY-MM-DD) a new log entry should carry: the simulated clock when
    one is set, else the client-supplied date, else today."""
    sim = db.get_simulated_time()
    if sim is not None:
        return sim.strftime("%Y-%m-%d")
    return client_date or _today()


def _log_time(client_time=None):
    """Time (HH:MM) a new log entry should carry under a simulated clock; the
    client value (which may be None) otherwise."""
    sim = db.get_simulated_time()
    if sim is not None:
        return sim.strftime("%H:%M")
    return client_time


# ── Pages ──────────────────────────────────────────────────────────────────────

@app.route("/")
def command():
    # Guests get the old demo dashboard: the hive mind is drawn from real data.
    if session.get("is_guest"):
        return _tools_page()
    return render_template("hive.html", active="command")


@app.route("/api/hive")
def api_hive():
    from services import hive
    return jsonify(hive.snapshot())


@app.route("/api/hive/log", methods=["POST"])
def api_hive_log():
    from services import quick_log
    return jsonify(quick_log.run((request.get_json(silent=True) or {}).get("text") or ""))


@app.route("/api/hive/undo", methods=["POST"])
def api_hive_undo():
    from services import quick_log
    d = request.get_json(silent=True) or {}
    try:
        return jsonify({"ok": quick_log.undo(d.get("kind"), d.get("id"))})
    except (TypeError, ValueError):
        return jsonify({"ok": False}), 400


@app.route("/api/crew")
def api_crew():
    from services import crew
    return jsonify(crew.view())


@app.route("/api/crew/<aid>/run", methods=["POST"])
def api_crew_run(aid):
    from services import crew
    if aid == "all":
        threading.Thread(target=crew.run_all, daemon=True).start()
        return jsonify({"ok": True})
    if aid not in crew.BY:
        return jsonify({"error": "unknown agent"}), 404
    return jsonify({"ok": True, "report": crew.run(aid)})


@app.route("/api/crew/<aid>/act", methods=["POST"])
def api_crew_act(aid):
    from services import crew
    return jsonify(crew.act(aid))


@app.route("/tools")
def tools():
    """The working half of the old Command dashboard: goals, focus timer, supplements, export."""
    return _tools_page()


def _tools_page():
    return render_template(
        "command.html",
        active="command",
        google_connected=is_authenticated(),
        spotify_connected=spotify.is_connected(),
        # Entrance theme (Settings → Display & Preferences). Only 'cosmos'
        # means anything to this template — it gates the inline black-hole
        # overlay, unchanged from before. 'samurai' never reaches /command
        # directly (login redirects it to /samurai-theme instead; see
        # login()); 'none' and 'samurai' both just render the plain
        # dashboard here. See templates/command.html.
        entrance_theme="none",
    )


@app.route("/api/export/all-data", methods=["POST"])
def export_all_data():
    """Bundle every user-data module into per-module CSVs inside a single ZIP
    and return it as a download. Auth is enforced by the global before_request
    gate; CSRF by _csrf_protect. Empty modules are skipped by export_all_csvs."""
    import zipfile

    csvs = db.export_all_csvs()
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as zf:
        for filename, content in csvs.items():
            zf.writestr(filename, content)
    buffer.seek(0)

    today = datetime.now().strftime("%Y-%m-%d")
    return send_file(
        buffer,
        mimetype="application/zip",
        as_attachment=True,
        download_name=f"asfa-export-{today}.zip",
    )


# ── Portfolio / CV ─────────────────────────────────────────────────────────────
# Public (in _PUBLIC_ENDPOINTS): the point of the page is to be linkable from a
# CV or an application form, so it must render without the passphrase and
# without a guest session. It reads nothing from the database.
#
# Contact details come from PORTFOLIO_* env vars, none of which has a default:
# this repository is public, so a default in the source is a phone number, an
# address or a profile URL published on GitHub. Unset simply drops that chip —
# templates/portfolio.html guards each one with {% if %}, so the page renders
# without it rather than showing an empty link.
CV_FILENAME = "Amir_Salah_CV.pdf"
CV_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static", "cv", CV_FILENAME)


@app.route("/portfolio")
def portfolio():
    return render_template(
        "portfolio.html",
        active="portfolio",
        phone=os.environ.get("PORTFOLIO_PHONE", "").strip(),
        email=os.environ.get("PORTFOLIO_EMAIL", "").strip(),
        linkedin=os.environ.get("PORTFOLIO_LINKEDIN", "").strip(),
        cv_available=os.path.exists(CV_PATH),
    )


@app.route("/cv")
def cv_download():
    """Serve the CV PDF if it has been dropped into static/cv/. The file is
    gitignored (public repo), so a fresh clone simply has no download button."""
    if not os.path.exists(CV_PATH):
        return "CV not uploaded yet.", 404
    return send_file(CV_PATH, mimetype="application/pdf",
                     as_attachment=True, download_name=CV_FILENAME)


@app.route("/agents")
def agents():
    return render_template("agents.html", active="agents")


@app.route("/approvals")
def approvals():
    return render_template("approvals.html", active="approvals")


@app.route("/system")
def system():
    return render_template("system.html", active="system")


# ── Samurai entrance screen ────────────────────────────────────────────────────
# Standalone cinematic landing (Three.js grass field + katana). Session-gated
# like every other page; it renders its own full-screen layout rather than the
# shared nav, so it deliberately skips nav.html.

@app.route("/samurai-theme")
def samurai_theme():
    return render_template("samurai.html", active="samurai")


# Cosmos's sibling of /samurai-theme: the same nine-item menu and navigation
# contract, rendered over the Gargantua lensing shader instead of the grass
# field. Persistent (you can come back to it from the logo), not a one-shot
# entrance — the pre-dashboard black-hole animation on /command is separate and
# unchanged.
@app.route("/cosmos-theme")
def cosmos_theme():
    return render_template("cosmos.html", active="cosmos")


@app.route("/gym")
def gym():
    return render_template("gym.html", active="gym", active_tab="gym")


@app.route("/gym/photos")
def gym_photos():
    return render_template("gym-photos.html", active="gym")


@app.route("/gym/plan")
def gym_plan():
    return render_template("gym-plan.html", active="gym")


@app.route("/nutrition")
def nutrition():
    return render_template("nutrition.html", active="nutrition")


@app.route("/fragrances")
def fragrances():
    return render_template("fragrances.html", active="fragrances")


@app.route("/plans/<plan_id>")
def plan_view(plan_id):
    """Standalone page that opens the plan-approval modal for one plan."""
    return render_template("plan.html", active="command", plan_id=plan_id)


# ── Briefing ───────────────────────────────────────────────────────────────────

@app.route("/api/briefing")
def api_briefing():
    force = request.args.get("refresh") == "1"
    b = build_briefing(force=force)
    return jsonify(b)


@app.route("/api/settings/ai-briefing", methods=["GET", "POST"])
def api_settings_ai_briefing():
    """Read/flip the opt-in AI briefing summary toggle (Tier 5 Part 2). Stored in
    kv_store; default OFF so no Claude credits are spent on the briefing until the
    user enables it. POST body: {enabled: bool}. Auth-gated + CSRF like every POST."""
    if request.method == "POST":
        d = request.get_json(silent=True) or {}
        enabled = bool(d.get("enabled"))
        db.kv_set(AI_BRIEFING_SUMMARY_KEY, "1" if enabled else "0")
        return jsonify({"ai_briefing_summary_enabled": enabled})
    enabled = (db.kv_get(AI_BRIEFING_SUMMARY_KEY) or "0") == "1"
    return jsonify({"ai_briefing_summary_enabled": enabled})


# ── System clock (backfill simulated time) ──────────────────────────────────────
# Lets the Settings page override "now" so logs can be backfilled to an earlier
# date/time. While an override is set, every logging endpoint stamps entries at
# the simulated instant (see _log_date/_log_time and the writers below).

@app.route("/api/settings/simulated-time", methods=["POST"])
def api_set_simulated_time():
    """Set or clear the simulated clock. Body: {"dt": "<ISO datetime>"} to set,
    {"dt": null} to reset to real time. Auth-gated + CSRF like every POST."""
    d = request.get_json(silent=True) or {}
    raw = d.get("dt")
    if raw is None:
        db.set_simulated_time(db.DEFAULT_USER_ID, None)
    else:
        try:
            # datetime-local sends "YYYY-MM-DDTHH:MM" (naive local); tolerate a
            # trailing Z / offset too. to_local_datetime resolves it to APP_TZ.
            parsed = datetime.fromisoformat(str(raw).replace("Z", "+00:00"))
        except (TypeError, ValueError):
            return jsonify({"error": "dt must be an ISO datetime or null"}), 400
        db.set_simulated_time(db.DEFAULT_USER_ID, db.to_local_datetime(parsed))

    sim = db.get_simulated_time(db.DEFAULT_USER_ID)
    return jsonify({
        "success": True,
        "current_time": db.get_current_time(db.DEFAULT_USER_ID).isoformat(),
        "simulated_time": sim.isoformat() if sim else None,
        "is_simulated": sim is not None,
    })


@app.route("/api/settings/current-time")
def api_current_time():
    """Status for the Settings clock card: the effective clock, the real clock,
    and whether an override is active."""
    sim = db.get_simulated_time(db.DEFAULT_USER_ID)
    return jsonify({
        "current_time": db.get_current_time(db.DEFAULT_USER_ID).isoformat(),
        "real_time": db.now_local().isoformat(),
        "simulated_time": sim.isoformat() if sim else None,
        "is_simulated": sim is not None,
        # Server send time (epoch ms). The nav clock uses it as the reference
        # point to tick the simulated instant forward in real time, so an
        # override doesn't freeze — it advances 1s/s from where it was set.
        "fetch_time_ms": int(time.time() * 1000),
    })


# ── Settings: Notifications & Alerts (Phase 1) ──────────────────────────────────
# One row of preferences on user_settings; the alert-sending paths consult
# db.alert_enabled()/is_within_quiet_hours() before firing. Auth-gated + CSRF like
# every other write.

@app.route("/api/settings/notifications", methods=["GET", "POST"])
def api_settings_notifications():
    """GET → the user's current notification preferences. POST {email_frequency,
    quiet_hours_enabled, quiet_hours_start, quiet_hours_end, telegram_notifications,
    job_alerts_enabled, alert_*} → persist and return the merged set. Unknown keys
    and invalid values are ignored server-side (see update_notification_prefs)."""
    if request.method == "POST":
        d = request.get_json(silent=True) or {}
        # Only forward recognised keys; the DB layer validates/coerces each one.
        fields = {k: d[k] for k in db.NOTIFICATION_DEFAULTS if k in d}
        prefs = db.update_notification_prefs(db.DEFAULT_USER_ID, **fields)
        return jsonify({"success": True, "preferences": prefs})
    return jsonify({"preferences": db.get_notification_prefs(db.DEFAULT_USER_ID)})


# ── Settings: Display & Preferences ─────────────────────────────────────────────
# Which entrance plays on login: 'none' | 'cosmos' | 'samurai'. Cosmos plays
# inline on /command itself (unchanged); samurai redirects to its own full
# page (see login()); none skips straight to the dashboard. Default 'cosmos'.
# Auth-gated + CSRF like every write.

@app.route("/api/settings/entrance-theme", methods=["GET", "POST"])
def api_settings_entrance_theme():
    """GET → {entrance_theme}. POST {entrance_theme} → persist and echo the
    stored value, or 400 if the value isn't one of ENTRANCE_THEMES."""
    if request.method == "POST":
        d = request.get_json(silent=True) or {}
        theme = d.get("entrance_theme")
        if theme not in db.ENTRANCE_THEMES:
            return jsonify({"error": f"entrance_theme must be one of {list(db.ENTRANCE_THEMES)}"}), 400
        saved = db.set_entrance_theme(db.DEFAULT_USER_ID, theme)
        return jsonify({"success": True, "entrance_theme": saved})
    return jsonify({"entrance_theme": db.get_entrance_theme(db.DEFAULT_USER_ID)})


# ── Settings: Privacy & Account (Phase 2) ───────────────────────────────────────

@app.route("/api/settings/active-sessions", methods=["GET"])
def api_active_sessions():
    """List the current user's live login sessions for the Active Sessions card.
    The session matching this request's cookie is flagged is_current."""
    current = session.get("sid")
    rows = db.list_user_sessions(db.DEFAULT_USER_ID)
    out = []
    for r in rows:
        out.append({
            "session_id": r["id"],
            "ip": r.get("ip_address") or "—",
            "user_agent": r.get("user_agent") or "—",
            "created_at": r.get("created_at"),
            "last_activity": r.get("last_activity"),
            "is_current": bool(current) and r.get("session_token") == current,
        })
    return jsonify({"sessions": out})


@app.route("/api/settings/active-sessions/<int:session_id>", methods=["DELETE"])
def api_revoke_session(session_id):
    """Remotely log out one session by id. If it's the current device, the cookie
    is cleared too so the browser is signed out immediately."""
    token = db.delete_user_session(session_id, db.DEFAULT_USER_ID)
    if token is None:
        return jsonify({"error": "session not found"}), 404
    is_current = token == session.get("sid")
    if is_current:
        session.clear()
    return jsonify({"success": True, "is_current": is_current})


@app.route("/api/settings/export-data", methods=["GET"])
def api_export_data():
    """Export all fitness/health data (gym, nutrition, steps, sleep, cardio, weight).
    ?format=json (default) → one .json file with every dataset; ?format=csv → a
    .zip containing one CSV per dataset (datasets have different columns, so a
    single flat CSV can't hold them all). Session-gated GET, so a normal browser
    navigation carries the cookie and triggers the download."""
    fmt = (request.args.get("format") or "json").strip().lower()
    data = db.export_user_data()
    stamp = db.now_local().strftime("%Y%m%d-%H%M%S")

    if fmt == "csv":
        import zipfile
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
            for name, dataset in data.items():
                sio = io.StringIO()
                writer = csv.writer(sio)
                columns = dataset["columns"]
                writer.writerow(columns)
                for row in dataset["rows"]:
                    writer.writerow([row.get(c, "") for c in columns])
                zf.writestr(f"{name}.csv", sio.getvalue())
        buf.seek(0)
        return Response(
            buf.getvalue(), mimetype="application/zip",
            headers={"Content-Disposition":
                     f'attachment; filename="asfa-export-{stamp}.zip"'})

    # JSON (default): datasets keyed by name, each a plain list of row objects.
    payload = {"exported_at": db.now_local().isoformat(),
               "data": {name: ds["rows"] for name, ds in data.items()}}
    body = json.dumps(payload, indent=2, default=str)
    return Response(
        body, mimetype="application/json",
        headers={"Content-Disposition":
                 f'attachment; filename="asfa-export-{stamp}.json"'})


@app.route("/api/settings/change-password", methods=["POST"])
def api_change_password():
    """Change the dashboard passphrase. Body: {old_password, new_password,
    confirm_password}. Verifies the old passphrase against the effective one
    (stored override or APP_PASSWORD), enforces length + confirm match, then
    stores a salted hash that overrides the env var from the next login on."""
    d = request.get_json(silent=True) or {}
    old_pw = d.get("old_password") or ""
    new_pw = d.get("new_password") or ""
    confirm = d.get("confirm_password") or ""

    if not _verify_password(old_pw):
        return jsonify({"error": "Incorrect password"}), 403
    if len(new_pw) < _MIN_PASSWORD_LEN:
        return jsonify({"error": f"Password too short "
                        f"(min {_MIN_PASSWORD_LEN} characters)"}), 400
    if new_pw != confirm:
        return jsonify({"error": "Passwords don't match"}), 400
    if _verify_password(new_pw):
        return jsonify({"error": "New password must differ from the old one"}), 400

    try:
        _set_password(new_pw)
    except Exception as e:
        logger.error("password change failed: %s", e)
        return jsonify({"error": "Could not update password"}), 500
    try:
        db.log_audit("auth", "change_password", "success",
                     reason="passphrase updated from settings")
    except Exception as e:
        logger.error("password change audit failed: %s", e)
    return jsonify({"success": True})


# ── AI chat / voice — with natural-language command handling ──────────────────

COMMANDS = [
    # (regex, handler) — handlers return a confirmation string
    (re.compile(r"\blog\s+(\d{2,4})\s*ml\b(?:\s*(?:of\s+)?water)?", re.I),
     lambda m: _do_water(int(m.group(1)))),
    (re.compile(r"\blog\s+water\s+(\d{2,4})\s*ml\b", re.I),
     lambda m: _do_water(int(m.group(1)))),
    (re.compile(r"\blog\s+(?:sleep\s+)?(\d{1,2}(?:\.\d+)?)\s*(?:hours?|hrs?|h)\b(?:\s*(?:of\s+)?sleep)?", re.I),
     lambda m: _do_sleep(float(m.group(1)))),
    (re.compile(r"\blog\s+weight\s+(\d{2,3}(?:\.\d+)?)\s*kg\b", re.I),
     lambda m: _do_body_weight(float(m.group(1)))),
    (re.compile(r"\bspent\s+[£$]?(\d+(?:\.\d{1,2})?)\s+(?:on\s+)?([a-zA-Z][\w ]{1,40})", re.I),
     lambda m: _do_spend(float(m.group(1)), m.group(2).strip())),
    (re.compile(r"\bremember\s+(?:that\s+)?(.{4,})", re.I),
     lambda m: _do_memory(m.group(1).strip())),
]

def _do_water(ml):
    db.log_water(_today(), ml)
    db.kv_set("last_water_ts", datetime.now().isoformat())
    return f"Logged {ml}ml of water."


def _do_sleep(hours):
    db.log_sleep(_today(), hours)
    return f"Logged {hours}h sleep."


def _do_body_weight(kg):
    db.log_body_weight(_today(), kg)
    return f"Logged body weight {kg}kg."


def _do_spend(amount, note):
    category = note.split()[0].lower()
    db.log_spend(_today(), amount, category, note)
    return f"Logged £{amount:.2f} on {note}."


def _do_memory(content):
    db.save_memory(content)
    return "Got it — I'll remember that."


def _run_commands(message: str):
    actions = []
    for pattern, handler in COMMANDS:
        m = pattern.search(message)
        if m:
            try:
                actions.append(handler(m))
            except Exception as e:
                logger.error(f"command failed: {e}")
            break  # one command per message keeps parsing unambiguous
    return actions


@app.route("/api/chat", methods=["POST"])
def api_chat():
    data = request.get_json(force=True)
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify({"error": "empty message"}), 400

    actions = _run_commands(message)
    history = db.get_recent_conversation(10)
    ai_message = message
    if actions:
        ai_message += f"\n\n[System: actions already performed: {'; '.join(actions)} — confirm briefly and add any relevant insight.]"

    reply = ai.chat(ai_message, history)
    db.save_message("user", message)
    db.save_message("assistant", reply)
    return jsonify({"reply": reply, "actions": actions})


@app.route("/api/conversation")
def api_conversation():
    return jsonify(db.get_recent_conversation(30))


# ── Habits ─────────────────────────────────────────────────────────────────────

@app.route("/api/habits")
def api_habits():
    habits = db.get_habits(7)
    today = next((h for h in habits if h["date"] == _today()), {"water_ml": 0, "sleep_hours": 0})
    return jsonify({
        "today": today,
        "history": habits,
        "water_streak": db.get_water_streak(),
    })


@app.route("/api/habits/water", methods=["POST"])
def api_log_water():
    ml = int(request.get_json(force=True).get("ml", 0))
    if ml <= 0:
        return jsonify({"error": "ml must be positive"}), 400
    msg = _do_water(ml)
    return jsonify({"ok": True, "message": msg})


@app.route("/api/habits/sleep", methods=["POST"])
def api_log_sleep():
    hours = float(request.get_json(force=True).get("hours", 0))
    if not 0 < hours <= 24:
        return jsonify({"error": "invalid hours"}), 400
    return jsonify({"ok": True, "message": _do_sleep(hours)})


# ── Sleep tracking (Tier 6) ─────────────────────────────────────────────────────
# Auth-gated by the global _require_login before_request (these endpoints are NOT
# in _PUBLIC_ENDPOINTS); POSTs also carry the CSRF token via the patched fetch.

_WAKE_FEELINGS = ("refreshed", "groggy", "neutral")


def _readiness_status(readiness):
    """Map a 0–100 readiness score to a status band (None → 'no data')."""
    if readiness is None:
        return "no data"
    if readiness >= 85:
        return "optimal"
    if readiness >= 70:
        return "good"
    if readiness >= 55:
        return "fair"
    return "low"


@app.route("/api/sleep/log", methods=["POST"])
def api_sleep_log():
    data = request.get_json(force=True) or {}

    date_str = (data.get("date") or "").strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    try:
        datetime.strptime(date_str, "%Y-%m-%d")
    except ValueError:
        return jsonify({"error": "date must be a real calendar date"}), 400

    try:
        duration = float(data.get("duration"))
    except (TypeError, ValueError):
        return jsonify({"error": "duration must be a number"}), 400
    if not 0 <= duration <= 12:
        return jsonify({"error": "duration must be between 0 and 12 hours"}), 400

    quality_raw = data.get("quality")
    if isinstance(quality_raw, bool) or (isinstance(quality_raw, float)
                                         and not quality_raw.is_integer()):
        return jsonify({"error": "quality must be an integer 1-5"}), 400
    try:
        quality = int(quality_raw)
    except (TypeError, ValueError):
        return jsonify({"error": "quality must be an integer 1-5"}), 400
    if not 1 <= quality <= 5:
        return jsonify({"error": "quality must be between 1 and 5"}), 400

    wake_feeling = data.get("wake_feeling")
    if wake_feeling:
        if wake_feeling not in _WAKE_FEELINGS:
            return jsonify({"error": f"wake_feeling must be one of {', '.join(_WAKE_FEELINGS)}"}), 400
    else:
        wake_feeling = None
    notes = data.get("notes") or None

    row, err = db.log_sleep_entry(date_str, duration, quality, wake_feeling, notes)
    if err == "duplicate":
        return jsonify({"error": f"sleep already logged for {date_str}"}), 409
    return jsonify({
        "ok": True,
        "readiness": db.score_readiness(duration, quality),
        "message": f"Sleep logged for {date_str}",
    })


@app.route("/api/sleep/readiness")
def api_sleep_readiness():
    today = _today()
    row = db.get_sleep(today)
    if not row:
        return jsonify({"readiness": None, "date": today, "status": "no data"})
    readiness = db.score_readiness(row["duration"], row["quality"])
    return jsonify({
        "readiness": readiness,
        "date": today,
        "duration": row["duration"],
        "quality": row["quality"],
        "status": _readiness_status(readiness),
    })


@app.route("/api/sleep/history")
def api_sleep_history():
    try:
        days = int(request.args.get("days", 14))
    except (TypeError, ValueError):
        days = 14
    days = max(1, min(90, days))
    return jsonify(db.get_sleep_history(days))


# ── Nutrition / meal logging (Tier 7) ───────────────────────────────────────────
# Auth-gated by the global _require_login before_request. Barcode data comes from
# Open Food Facts (per-100g); the client scales macros to the portion eaten and
# posts the final grams to /api/nutrition/log. Everything falls back to manual.

_MEAL_SOURCES = db.MEAL_SOURCES


@app.route("/api/nutrition/lookup-barcode", methods=["POST"])
def api_nutrition_lookup_barcode():
    from services import nutrition
    data = request.get_json(force=True) or {}
    barcode = (data.get("barcode") or "").strip()
    if not barcode:
        return jsonify({"error": "barcode is required"}), 400

    product = nutrition.lookup_barcode(barcode)
    if not product:
        return jsonify({"ok": False, "message": "Barcode not found"})
    return jsonify({"ok": True, **product})


@app.route("/api/nutrition/search")
def api_nutrition_search():
    # Text search across local restaurant_items (per-serving) + USDA whole-food +
    # USDA Branded + Open Food Facts (per-100g). Returns up to 10 foods with a
    # `source` tag for the provenance badge; fails soft to [] (never blanks the UI).
    # Optional `category` filters the local restaurant tier (fast_food|casual|chain);
    # it does not constrain the USDA/OFF tiers, which have no category concept.
    from services import nutrition
    q = (request.args.get("q") or "").strip()
    if len(q) < 2:
        return jsonify([])
    # Local restaurant/chain items first (curated, per-serving) when seeded.
    local = db.search_restaurant_items(q)
    remaining = max(0, 10 - len(local))
    external = nutrition.search_foods(q, limit=remaining) if remaining else []
    return jsonify(local + external)


@app.route("/api/nutrition/convert")
def api_nutrition_convert():
    # Household-measure → grams for the portion box (cups/tbsp/ml/pieces…). The
    # result feeds the client's existing per-100g scaling unchanged. Auth-gated by
    # the global before_request hook. estimated=True → density/piece fallback used.
    from services import nutrition
    food = (request.args.get("food") or "").strip()
    if len(food) < 2:
        return jsonify({"error": "food must be at least 2 characters"}), 400
    unit = (request.args.get("unit") or "").strip()
    try:
        grams, estimated = nutrition.convert_to_grams(food, request.args.get("amount"), unit)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    return jsonify({"grams": grams, "estimated": estimated})


@app.route("/api/nutrition/log", methods=["POST"])
def api_nutrition_log():
    data = request.get_json(force=True) or {}

    # Under a simulated clock the entry is backfilled to that instant and the
    # client-supplied date/time are ignored; otherwise validate the client date.
    sim = db.get_simulated_time()

    date_str = (data.get("date") or "").strip()
    if sim is not None:
        date_str = sim.strftime("%Y-%m-%d")
    else:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str):
            return jsonify({"error": "date must be YYYY-MM-DD"}), 400
        try:
            datetime.strptime(date_str, "%Y-%m-%d")
        except ValueError:
            return jsonify({"error": "date must be a real calendar date"}), 400

    food_name = (data.get("food_name") or "").strip()
    if not food_name:
        return jsonify({"error": "food_name is required"}), 400

    macros = {}
    for key in ("protein", "carbs", "fat"):
        raw = data.get(key)
        if isinstance(raw, bool):
            return jsonify({"error": f"{key} must be a number >= 0"}), 400
        try:
            val = float(raw)
        except (TypeError, ValueError):
            return jsonify({"error": f"{key} must be a number >= 0"}), 400
        if val < 0:
            return jsonify({"error": f"{key} must be a number >= 0"}), 400
        macros[key] = val

    source = data.get("source") or "manual"
    if source not in _MEAL_SOURCES:
        return jsonify({"error": f"source must be one of {', '.join(_MEAL_SOURCES)}"}), 400

    if sim is not None:
        time_str = sim.strftime("%H:%M")
    else:
        time_str = (data.get("time") or "").strip() or None
        if time_str and not re.fullmatch(r"\d{2}:\d{2}", time_str):
            return jsonify({"error": "time must be HH:MM"}), 400

    calories = data.get("calories")
    if calories is not None:
        try:
            calories = float(calories)
        except (TypeError, ValueError):
            return jsonify({"error": "calories must be a number"}), 400
        if calories < 0:
            return jsonify({"error": "calories must be >= 0"}), 400

    barcode = (data.get("barcode") or "").strip() or None
    notes = data.get("notes") or None
    # Provenance of the macros (which food DB): free-form, optional. Distinct
    # from `source` (how the food was entered).
    food_source = (data.get("food_source") or "").strip() or None

    meal, err = db.log_meal(
        date_str, food_name, macros["protein"], macros["carbs"], macros["fat"],
        time=time_str, calories=calories, barcode=barcode, source=source,
        notes=notes, food_source=food_source)
    if err:
        return jsonify({"error": err}), 400
    return jsonify({
        "ok": True,
        "meal": meal,
        "daily_macros": db.get_daily_macros(date_str),
    })


@app.route("/api/nutrition/today")
def api_nutrition_today():
    today = _today()
    totals = db.get_daily_macros(today)
    totals["meals"] = [
        {"food_name": m["food_name"], "protein": m["protein"],
         "carbs": m["carbs"], "fat": m["fat"]}
        for m in db.get_meals(today)
    ]
    return jsonify(totals)


# ── Apple Watch health sync ────────────────────────────────────────────────────
# POST is reachable two ways: a logged-in browser session (CSRF as usual), or an
# 'health_sync'-scoped API key as a bearer token — see _API_KEY_WRITE_ENDPOINTS.
# The GETs are session-gated plus the read allowlist.

@app.route("/api/health/sync", methods=["POST"])
def api_health_sync():
    payload = request.get_json(force=True, silent=True) or {}
    # Two shapes accepted. The Shortcut sends {"days": [{...}, {...}]} because it
    # posts yesterday (sleep + HRV, needing a complete day) and today (partial
    # activity) in one request; a single flat object is accepted too so the
    # endpoint stays trivially testable with curl.
    days = payload.get("days")
    if not isinstance(days, list):
        days = [payload]

    synced, errors = [], []
    for entry in days:
        if not isinstance(entry, dict):
            errors.append({"error": "each day must be an object"})
            continue
        metric_date = entry.get("metric_date") or _log_date(entry.get("date"))
        try:
            datetime.strptime(str(metric_date)[:10], "%Y-%m-%d")
        except (TypeError, ValueError):
            errors.append({"metric_date": metric_date,
                           "error": "metric_date must be YYYY-MM-DD"})
            continue
        metric_date = str(metric_date)[:10]
        # A future date means the phone's clock or the Shortcut's date maths is
        # wrong; storing it would put a permanent phantom day at the head of
        # every chart, which is far worse than refusing it.
        if metric_date > _today():
            errors.append({"metric_date": metric_date, "error": "date is in the future"})
            continue
        if not any(k in entry for k in db.HEALTH_METRIC_FIELDS):
            errors.append({"metric_date": metric_date, "error": "no recognised metrics"})
            continue
        synced.append(db.sync_health_metrics(metric_date, entry))

    if not synced:
        return jsonify({"success": False, "synced": [], "errors": errors}), 400
    # 207-style partial success is deliberately NOT used: the Shortcut shows a
    # notification off this response and a non-2xx would read as total failure.
    return jsonify({"success": True, "synced": synced, "errors": errors,
                    "count": len(synced)})


@app.route("/api/health/metrics")
def api_health_metrics():
    days = request.args.get("days", 7, type=int)
    return jsonify(db.get_health_metrics(days))


@app.route("/api/health/metrics/latest")
def api_health_metrics_latest():
    return jsonify(db.get_latest_health_metrics() or {})


@app.route("/api/health/recovery")
def api_health_recovery():
    """Everything the Sleep & Recovery card draws — latest day, recovery badge,
    HRV baseline and the trend — resolved server-side so they cannot disagree."""
    days = request.args.get("days", 7, type=int)
    return jsonify(db.get_recovery_summary(days))


@app.route("/api/nutrition/history")
def api_nutrition_history():
    try:
        days = int(request.args.get("days", 14))
    except (TypeError, ValueError):
        days = 14
    days = max(1, min(90, days))
    return jsonify(db.get_nutrition_history(days))


# ── Nutrition hub (Tier 7 redesign) ─────────────────────────────────────────────
# Search-first hub layered on the same meals store: macro goals, per-date lookups,
# time-of-day + previous-food suggestions, and single-tap undo. All auth-gated.

def _meal_row(m):
    """Public projection of a meal row for the hub (id lets the client undo it)."""
    return {
        "id": m.get("id"),
        "time": m.get("time"),
        "food_name": m.get("food_name"),
        "protein": m.get("protein"),
        "carbs": m.get("carbs"),
        "fat": m.get("fat"),
        "calories": m.get("calories"),
        "source": m.get("source"),
        # Provenance of the macros (which food DB) for the source badge.
        "food_source": m.get("food_source"),
        # Serving note (e.g. "0.5 cup") when the food was logged via a household
        # measure — lets the row show how it was entered, not just the grams.
        "notes": m.get("notes"),
        # Water (ml) explicitly linked to this meal, for the "💧 400ml" chip.
        "water_ml": db.get_hydration_for_meal(m.get("id")),
    }


def _nutrition_day(date_str):
    """{date, totals, meals, goals} for one day — the hub's per-date payload."""
    totals = db.get_daily_macros(date_str)
    return {
        "date": date_str,
        "totals": totals,
        "meals": [_meal_row(m) for m in db.get_meals_for_date(date_str)],
        "goals": db.get_nutrition_goals(),
    }


@app.route("/api/nutrition/goals", methods=["GET"])
def api_nutrition_goals_get():
    return jsonify(db.get_nutrition_goals())


@app.route("/api/nutrition/goals", methods=["POST"])
def api_nutrition_goals_set():
    data = request.get_json(force=True) or {}
    current = db.get_nutrition_goals()
    try:
        goals = db.set_nutrition_goals(
            data.get("protein_goal", current["protein_goal"]),
            data.get("carbs_goal", current["carbs_goal"]),
            data.get("fat_goal", current["fat_goal"]),
            data.get("calorie_goal", current["calorie_goal"]),
        )
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    return jsonify({"ok": True, "goals": goals})


@app.route("/api/nutrition/date/<date_str>")
def api_nutrition_date(date_str):
    if date_str == "today":
        date_str = _today()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    try:
        datetime.strptime(date_str, "%Y-%m-%d")
    except ValueError:
        return jsonify({"error": "date must be a real calendar date"}), 400
    return jsonify(_nutrition_day(date_str))


@app.route("/api/nutrition/yesterday")
def api_nutrition_yesterday():
    y = (datetime.strptime(_today(), "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d")
    return jsonify(_nutrition_day(y))


@app.route("/api/nutrition/frequent-at-hour")
def api_nutrition_frequent_at_hour():
    try:
        hour = int(request.args.get("hour", datetime.now().hour))
    except (TypeError, ValueError):
        hour = datetime.now().hour
    try:
        limit = int(request.args.get("limit", 5))
    except (TypeError, ValueError):
        limit = 5
    return jsonify(db.get_frequent_foods_at_hour(hour, limit))


@app.route("/api/nutrition/previous-foods")
def api_nutrition_previous_foods():
    try:
        limit = int(request.args.get("limit", 50))
    except (TypeError, ValueError):
        limit = 50
    return jsonify(db.get_previous_foods(limit))


@app.route("/api/nutrition/undo", methods=["POST"])
def api_nutrition_undo():
    data = request.get_json(silent=True) or {}
    date_str = (data.get("date") or "").strip() or _today()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    last = db.get_last_meal(date_str)
    if not last:
        return jsonify({"ok": False, "message": "No meals to undo",
                        "updated_totals": db.get_daily_macros(date_str)}), 200
    db.delete_meal(last["id"])
    return jsonify({
        "ok": True,
        "last_meal_id": last["id"],
        "updated_totals": db.get_daily_macros(date_str),
    })


@app.route("/api/nutrition/delete-meal", methods=["POST"])
def api_nutrition_delete_meal():
    """Delete any single meal by id (not just the most recent). Returns the
    refreshed day totals so the client can update rings/score/week strip."""
    data = request.get_json(silent=True) or {}
    meal_id = data.get("meal_id")
    try:
        meal_id = int(meal_id)
    except (TypeError, ValueError):
        return jsonify({"error": "meal_id is required"}), 400
    meal = db.get_meal(meal_id)
    if not meal:
        return jsonify({"error": "meal not found"}), 400
    db.delete_meal(meal_id)
    return jsonify({
        "ok": True,
        "updated_totals": db.get_daily_macros(meal["date"]),
    })


# ── Nutrition depth (Tier 9a): templates · trends · score · favorites · insights ─
# Analytical layer over the same meals/goals store. All auth-gated + CSRF like the
# rest of /api/nutrition. Widgets fail soft on the client, so these stay strict.

def _num_or_none(value):
    """Best-effort float for storing raw log inputs in `detail`; None if blank
    or non-numeric. Rejects bools so True never becomes 1.0."""
    if isinstance(value, bool) or value is None or value == "":
        return None
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _valid_date(date_str):
    """True if date_str is a real YYYY-MM-DD calendar date."""
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str or ""):
        return False
    try:
        datetime.strptime(date_str, "%Y-%m-%d")
        return True
    except ValueError:
        return False


@app.route("/api/nutrition/templates")
def api_nutrition_templates():
    return jsonify(db.get_meal_templates())


@app.route("/api/nutrition/template", methods=["POST"])
def api_nutrition_template_create():
    data = request.get_json(force=True) or {}
    name = (data.get("name") or "").strip()
    meal_ids = data.get("meal_ids")
    if not isinstance(meal_ids, list) or not meal_ids:
        return jsonify({"error": "meal_ids must be a non-empty list"}), 400
    # Coerce ids to ints, dropping anything non-numeric.
    ids = []
    for m in meal_ids:
        try:
            ids.append(int(m))
        except (TypeError, ValueError):
            continue
    if not ids:
        return jsonify({"error": "meal_ids must be numeric"}), 400
    tpl, err = db.create_meal_template(name, ids)
    if err:
        return jsonify({"error": err}), 400
    return jsonify({"ok": True, "template": tpl})


@app.route("/api/nutrition/log-template", methods=["POST"])
def api_nutrition_log_template():
    data = request.get_json(force=True) or {}
    try:
        template_id = int(data.get("template_id"))
    except (TypeError, ValueError):
        return jsonify({"error": "template_id is required"}), 400
    date_str = (data.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    logged, totals = db.log_meal_template(template_id, date_str)
    if logged is None:
        return jsonify({"error": "template not found"}), 404
    return jsonify({"ok": True, "meals_logged": logged, "updated_totals": totals})


@app.route("/api/nutrition/template-delete", methods=["POST"])
def api_nutrition_template_delete():
    data = request.get_json(force=True) or {}
    try:
        template_id = int(data.get("template_id"))
    except (TypeError, ValueError):
        return jsonify({"error": "template_id is required"}), 400
    ok = db.delete_meal_template(template_id)
    return jsonify({"ok": ok})


@app.route("/api/nutrition/trends")
def api_nutrition_trends():
    try:
        days = int(request.args.get("days", 7))
    except (TypeError, ValueError):
        days = 7
    days = max(1, min(90, days))
    # Optional `end` anchors the window (e.g. the Sunday of the viewed week); it
    # defaults to today. An invalid end is ignored rather than erroring the widget.
    end = (request.args.get("end") or "").strip() or None
    if end is not None and not _valid_date(end):
        end = None
    return jsonify(db.get_nutrition_trends(days, end_date=end))


@app.route("/api/nutrition/score")
def api_nutrition_score():
    date_str = (request.args.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    s = db.score_nutrition_day(date_str)
    s["streak"] = db.get_nutrition_streak(date_str)
    return jsonify(s)


# ── Training split (Sept 1-15 cut) ───────────────────────────────────────────
# Nutrition split targets, weight trend, 14-day countdown + checklist, bench
# progression, and the weekly review. All auth-gated by before_request.

@app.route("/api/nutrition/split-targets")
def api_split_nutrition_targets():
    date_str = (request.args.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    return jsonify(db.get_split_nutrition_targets(date_str))


@app.route("/api/fitness/weight-split-trend")
def api_weight_split_trend():
    return jsonify(db.get_weight_split_trend())


@app.route("/api/asfa/split-progress")
def api_split_progress():
    date_str = (request.args.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    return jsonify(db.get_split_progress(date_str))


@app.route("/api/asfa/split-checklist", methods=["POST"])
def api_split_checklist_toggle():
    data = request.get_json(force=True) or {}
    date_str = (data.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    item = (data.get("item") or "").strip()
    try:
        checklist = db.set_split_checklist_item(date_str, item, bool(data.get("value")))
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    return jsonify({"ok": True, "today_checklist": checklist})


@app.route("/api/fitness/bench-progression", methods=["GET"])
def api_bench_progression():
    date_str = (request.args.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    return jsonify(db.get_bench_progression(date_str))


@app.route("/api/fitness/bench-progression", methods=["POST"])
def api_bench_progression_log():
    data = request.get_json(force=True) or {}
    date_str = (data.get("session_date") or data.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "session_date must be YYYY-MM-DD"}), 400
    row, err = db.log_bench_session(
        session_date=date_str,
        weight_kg=data.get("weight_kg"),
        reps=data.get("reps"),
        sets=data.get("sets", 1),
        rpe=data.get("rpe"),
        is_1rm_attempt=data.get("is_1rm_attempt", False),
        notes=data.get("notes"),
    )
    if err:
        return jsonify({"error": err}), 400
    return jsonify({"ok": True, "session": row, "progression": db.get_bench_progression(date_str)})


@app.route("/api/asfa/split-weekly-review")
def api_split_weekly_review():
    try:
        week = int(request.args.get("week", 1))
    except (TypeError, ValueError):
        week = 1
    from services.training import generate_weekly_split_review
    return jsonify(generate_weekly_split_review(week))


@app.route("/api/nutrition/favorites")
def api_nutrition_favorites():
    try:
        limit = int(request.args.get("limit", 10))
    except (TypeError, ValueError):
        limit = 10
    return jsonify(db.get_favorite_foods(limit))


def _log_favorite(food_name, date_str):
    """Shared body for both log-favorite forms. Returns a Flask response."""
    food_name = (food_name or "").strip()
    if not food_name:
        return jsonify({"error": "food_name is required"}), 400
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    meal, err = db.log_favorite_food(food_name, date_str)
    if err:
        return jsonify({"error": err}), 400
    return jsonify({
        "ok": True,
        "meal": meal,
        "updated_totals": db.get_daily_macros(date_str),
    })


@app.route("/api/nutrition/log-favorite", methods=["POST"])
def api_nutrition_log_favorite():
    data = request.get_json(force=True) or {}
    date_str = (data.get("date") or "").strip() or _today()
    return _log_favorite(data.get("food_name"), date_str)


@app.route("/api/nutrition/log-favorite/<path:food_name>", methods=["POST"])
def api_nutrition_log_favorite_path(food_name):
    """One-click favorite re-log by name in the path (the button form). Date is
    today unless overridden in the JSON body."""
    data = request.get_json(silent=True) or {}
    date_str = (data.get("date") or "").strip() or _today()
    return _log_favorite(food_name, date_str)


@app.route("/api/nutrition/favorites/add-manual", methods=["POST"])
def api_nutrition_favorites_add_manual():
    """Add a favorite by typing its macros directly (no prior log history needed).
    Logs it once as source='favorite' so it enters the aggregate favorites list
    and its one-click re-log works immediately."""
    data = request.get_json(force=True) or {}
    food_name = (data.get("food_name") or "").strip()
    if not food_name:
        return jsonify({"error": "food_name is required"}), 400
    macros = {}
    for key in ("protein", "carbs", "fat"):
        raw = data.get(key)
        if isinstance(raw, bool):
            return jsonify({"error": f"{key} must be a number >= 0"}), 400
        try:
            val = float(raw if raw not in (None, "") else 0)
        except (TypeError, ValueError):
            return jsonify({"error": f"{key} must be a number >= 0"}), 400
        if val < 0:
            return jsonify({"error": f"{key} must be a number >= 0"}), 400
        macros[key] = val
    calories = data.get("calories")
    if calories is not None and calories != "":
        try:
            calories = float(calories)
        except (TypeError, ValueError):
            return jsonify({"error": "calories must be a number"}), 400
    else:
        calories = None
    date_str = (data.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    meal, err = db.add_manual_favorite(
        food_name, macros["protein"], macros["carbs"], macros["fat"],
        date=date_str, calories=calories)
    if err:
        return jsonify({"error": err}), 400
    return jsonify({
        "ok": True,
        "meal": meal,
        "favorites": db.get_favorite_foods(10),
        "updated_totals": db.get_daily_macros(date_str),
    })


# ── Meal prep mode (nutrition expansion v2) ──────────────────────────────────────
# Log a batch cook once, then "use" portions on later days; using a portion
# auto-adds a meal for that day. All auth-gated + CSRF like the rest.

@app.route("/api/nutrition/meal-prep/create", methods=["POST"])
def api_meal_prep_create():
    data = request.get_json(force=True) or {}
    name = (data.get("name") or "").strip()
    items = data.get("items")
    if not isinstance(items, list) or not items:
        return jsonify({"error": "items must be a non-empty list"}), 400
    date_prepared = (data.get("date_prepared") or "").strip() or _today()
    if not _valid_date(date_prepared):
        return jsonify({"error": "date_prepared must be YYYY-MM-DD"}), 400
    prep, err = db.create_meal_prep(
        name, items, portions=data.get("portions", 1),
        date_prepared=date_prepared, notes=data.get("notes"))
    if err:
        return jsonify({"error": err}), 400
    return jsonify({"ok": True, "meal_prep": prep})


@app.route("/api/nutrition/meal-prep/list")
def api_meal_prep_list():
    # include_spent defaults false so the tab shows preps you can still eat.
    include_spent = request.args.get("include_spent", "").lower() in ("1", "true", "yes")
    return jsonify(db.get_meal_preps(include_spent=include_spent))


@app.route("/api/nutrition/meal-prep/<int:prep_id>/log-usage", methods=["POST"])
def api_meal_prep_log_usage(prep_id):
    data = request.get_json(force=True) or {}
    date_str = (data.get("date") or "").strip() or _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    result, err = db.log_meal_prep_usage(
        prep_id, date_str, portions_consumed=data.get("portions_consumed", 1),
        notes=data.get("notes"))
    if err:
        code = 404 if err == "meal prep not found" else 400
        return jsonify({"error": err}), code
    return jsonify({"ok": True, **result})


@app.route("/api/nutrition/meal-prep/<int:prep_id>", methods=["DELETE"])
def api_meal_prep_delete(prep_id):
    ok = db.delete_meal_prep(prep_id)
    if not ok:
        return jsonify({"error": "meal prep not found"}), 404
    return jsonify({"ok": True})


# ── Hydration linked to a meal (nutrition expansion v2) ──────────────────────────

@app.route("/api/nutrition/log-water", methods=["POST"])
def api_nutrition_log_water():
    """Log water intake, optionally linked to a meal via `meal_id` so the meal
    row can show '💧 400ml with this meal'. Mirrors /api/asfa/water-intake for the
    habits gauge/score/streak so nothing drifts."""
    data = request.get_json(force=True) or {}
    try:
        amount = int(data.get("amount", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "amount must be an integer (ml)"}), 400
    if amount <= 0:
        return jsonify({"error": "amount must be positive"}), 400
    meal_id = data.get("meal_id")
    date_str = _today()
    if meal_id is not None:
        try:
            meal_id = int(meal_id)
        except (TypeError, ValueError):
            return jsonify({"error": "meal_id must be an integer"}), 400
        meal = db.get_meal(meal_id)
        if not meal:
            return jsonify({"error": "meal not found"}), 404
        # Attribute the water to the meal's day so a meal logged for a past date
        # keeps its water on that date, not today.
        date_str = meal.get("date") or date_str
    now = datetime.now()
    db.log_hydration(date_str, amount, now.isoformat(), meal_id=meal_id)
    db.log_water(date_str, amount)  # keep habits gauge / score / briefing in sync
    db.kv_set("last_water_ts", now.isoformat())
    return jsonify({
        "ok": True,
        "amount": amount,
        "meal_id": meal_id,
        "meal_water_ml": db.get_hydration_for_meal(meal_id) if meal_id else 0,
        "total_ml": db.get_hydration_total(date_str),
    })


@app.route("/api/nutrition/insights")
def api_nutrition_insights():
    return jsonify(db.get_nutrition_insights())


# ── Finance / spending (Tier 8) ─────────────────────────────────────────────────
# Richer transaction logging layered on the legacy /api/money spending store.
# /api/money (GET+POST) still works and reads the SAME rows; these endpoints add
# income (negative amounts), merchant, month summaries and spend pace.

_FINANCE_SOURCES = ("manual", "import")


@app.route("/api/finance/log", methods=["POST"])
def api_finance_log():
    data = request.get_json(force=True) or {}

    date_str = (data.get("date") or "").strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    try:
        datetime.strptime(date_str, "%Y-%m-%d")
    except ValueError:
        return jsonify({"error": "date must be a real calendar date"}), 400

    amount = data.get("amount")
    if isinstance(amount, bool):
        return jsonify({"error": "amount must be a number"}), 400
    try:
        amount = float(amount)
    except (TypeError, ValueError):
        return jsonify({"error": "amount must be a number"}), 400
    if amount != amount or amount in (float("inf"), float("-inf")):
        return jsonify({"error": "amount must be a finite number"}), 400

    category = (data.get("category") or "").strip()
    if not category:
        return jsonify({"error": "category is required"}), 400

    source = data.get("source") or "manual"
    if source not in _FINANCE_SOURCES:
        return jsonify({"error": f"source must be one of {', '.join(_FINANCE_SOURCES)}"}), 400

    merchant = (data.get("merchant") or "").strip() or None
    notes = (data.get("notes") or "").strip() or None

    txn, err = db.log_transaction(
        date_str, amount, category, merchant=merchant, notes=notes, source=source)
    if err:
        return jsonify({"error": err}), 400
    return jsonify({
        "ok": True,
        "transaction": txn,
        "month_summary": db.get_month_summary(date_str[:7]),
    })


@app.route("/api/finance/summary")
def api_finance_summary():
    month = (request.args.get("month") or "").strip() or None
    if month and not re.fullmatch(r"\d{4}-\d{2}", month):
        return jsonify({"error": "month must be YYYY-MM"}), 400
    return jsonify(db.get_month_summary(month))


@app.route("/api/finance/pace")
def api_finance_pace():
    return jsonify(db.get_spending_pace())


@app.route("/api/finance/recent")
def api_finance_recent():
    try:
        limit = int(request.args.get("limit", 20))
    except (TypeError, ValueError):
        limit = 20
    return jsonify(db.get_recent_transactions(limit))


@app.route("/api/finance/account-balance", methods=["POST"])
def api_finance_account_balance():
    # Log a point-in-time balance snapshot for one account (checking/savings).
    # All validation (type whitelist, balance >= 0, real date) lives in
    # db.add_account_balance, which returns (row, error).
    data = request.get_json(force=True) or {}
    row, err = db.add_account_balance(
        data.get("account_type"),
        data.get("balance"),
        (data.get("date") or "").strip(),
        notes=data.get("notes"),
    )
    if err:
        return jsonify({"error": err}), 400
    return jsonify({
        "ok": True,
        "balance": row["balance"],
        "date": row["date"],
        "message": f"{row['account_type']} balance saved",
    })


@app.route("/api/finance/accounts/summary")
def api_finance_accounts_summary():
    # Current balance + 30-day trend per account, plus aggregate net worth.
    return jsonify(db.get_accounts_summary())


# ── Body / gym (PBs + body weight only — workout logging removed) ──────────────

@app.route("/api/gym")
def api_gym():
    return jsonify({
        "pbs": db.get_pbs(),
        "body_weight": db.get_body_weight(30),
    })


@app.route("/api/gym/weight", methods=["POST"])
def api_log_weight():
    kg = float(request.get_json(force=True).get("weight_kg", 0))
    if not 20 < kg < 300:
        return jsonify({"error": "invalid weight"}), 400
    return jsonify({"ok": True, "message": _do_body_weight(kg)})


# ── Gym tracker ─────────────────────────────────────────────────────────────────
# Standalone gym-tracking API (exercise library, routines, logged sessions/sets,
# PRs, body stats, XP/ranks). Backed by the gym_* tables in database.py. All
# routes are auth-gated by the global before_request gate.

@app.route("/api/gym/exercises")
def api_gym_exercises():
    from services.exercise_match import enrich_gym_exercises_with_gifs
    return jsonify(enrich_gym_exercises_with_gifs(db.get_all_exercises()))


@app.route("/api/gym/exercises/<int:exercise_id>")
def api_gym_exercise(exercise_id):
    ex = db.get_exercise(exercise_id)
    if not ex:
        return jsonify({"error": "exercise not found"}), 404
    return jsonify(ex)


@app.route("/api/gym/exercises/muscle/<group>")
def api_gym_exercises_by_muscle(group):
    return jsonify(db.get_exercises_by_muscle(group))


def _minutes_between(start_iso, end_iso) -> int:
    """Whole minutes from one ISO timestamp to another, 0 if either is unusable.

    Exists because the two sides do not agree on tz-awareness. `start_time` is
    written by the server as a naive `datetime.now().isoformat()`, while the
    browser sends `new Date().toISOString()` — which ends in "Z". Python 3.11+
    parses that into an *aware* datetime, so the subtraction raised
    `TypeError: can't subtract offset-naive and offset-aware datetimes`. The
    caller caught that alongside a genuine parse failure and recorded
    duration_minutes = 0, so every workout finished from the browser was stored
    as zero minutes — and with it every efficiency figure (volume ÷ duration).

    db.to_local_datetime resolves both onto APP_TZ — a naive value is taken as
    already local, an aware one is converted — so the "Z" is honoured as UTC
    rather than dropped. Dropping it would silently lose the BST offset and
    under-report every summer workout by an hour.
    """
    try:
        start = db.to_local_datetime(datetime.fromisoformat(str(start_iso)))
        end = db.to_local_datetime(datetime.fromisoformat(str(end_iso)))
    except (TypeError, ValueError):
        return 0
    return max(int((end - start).total_seconds() // 60), 0)


@app.route("/api/gym/routines")
def api_gym_routines():
    return jsonify(db.get_all_routines())


@app.route("/api/gym/routines/<int:routine_id>")
def api_gym_routine(routine_id):
    routine = db.get_routine(routine_id)
    if not routine:
        return jsonify({"error": "routine not found"}), 404
    return jsonify(routine)


@app.route("/api/gym/sessions/start", methods=["POST"])
def api_gym_session_start():
    d = request.get_json(force=True) or {}
    routine_id = d.get("routine_id")
    # Backfill the whole session under a simulated clock (date + start_time).
    sim = db.get_simulated_time()
    date = _log_date(d.get("date"))
    # The fallback must be LOCAL (APP_TZ), not the container clock. It is stored
    # naive, and _minutes_between reads a naive start_time as already-local — so
    # a naive UTC value written here would be re-read as London and over-report
    # every duration by the BST offset. gym.js sends an aware toISOString(), so
    # this path is only reached by a caller that omits start_time.
    start_time = sim.isoformat() if sim is not None else (
        d.get("start_time") or db.now_local().replace(tzinfo=None).isoformat())
    notes = d.get("notes", "")
    session_id = db.create_session(routine_id, date, start_time, notes)
    return jsonify({"ok": True, "session_id": session_id,
                    "session": db.get_session(session_id)})


@app.route("/api/gym/sessions/<int:session_id>/end", methods=["POST"])
def api_gym_session_end(session_id):
    session = db.get_session(session_id)
    if not session:
        # `code` so the client can tell "this session is gone" apart from every
        # other failure and recover instead of retrying forever. The browser
        # keeps its active session in localStorage; if that id no longer exists
        # here, FINISH is otherwise a dead button with a generic error.
        return jsonify({"error": "session not found",
                        "code": "session_not_found"}), 404
    d = request.get_json(force=True) or {}
    sim = db.get_simulated_time()
    end_time = sim.isoformat() if sim is not None else (
        d.get("end_time") or datetime.now().isoformat())

    # Derive totals from the sets actually logged this session.
    sets = db.get_session_sets(session_id)
    total_volume = round(sum((s.get("weight_kg") or 0) * (s.get("reps") or 0)
                             for s in sets), 2)
    total_sets = len(sets)

    duration = d.get("duration") or d.get("duration_minutes")
    if duration is None:
        duration = _minutes_between(session.get("start_time"), end_time)

    # Completion bonus XP + streak update on finishing a workout.
    bonus = db.add_xp(100, "workout completed")
    streak = db.update_streak(session.get("date"))
    sets_xp = sum(db._xp_for_set(s.get("weight_kg"), s.get("reps"), bool(s.get("is_pr"))) for s in sets)
    session_xp = int(sets_xp) + 100
    db.end_session(session_id, end_time, duration, total_volume, total_sets, session_xp)

    # Session efficiency (kg volume per minute) + rolling average for this
    # routine. Cardio-only sessions have zero volume and skip efficiency.
    efficiency = round(total_volume / duration, 1) if (duration and total_volume) else None
    avg_efficiency = db.get_routine_efficiency_avg(
        session.get("routine_id"), exclude_session_id=session_id)

    return jsonify({"ok": True, "session": db.get_session(session_id),
                    "total_volume_kg": total_volume, "total_sets": total_sets,
                    "duration_minutes": duration, "streak": streak,
                    "efficiency": efficiency, "avg_efficiency": avg_efficiency,
                    "xp": bonus})


@app.route("/api/gym/sessions")
def api_gym_sessions():
    limit = request.args.get("limit", 10, type=int)
    return jsonify(db.get_recent_sessions(limit))


@app.route("/api/gym/sessions/calendar")
def api_gym_sessions_calendar():
    months = int(request.args.get("months", 3))
    return jsonify(db.get_streak_calendar(months))


@app.route("/api/gym/sessions/<int:session_id>")
def api_gym_session(session_id):
    session = db.get_session(session_id)
    if not session:
        return jsonify({"error": "session not found"}), 404
    session["sets"] = db.get_session_sets(session_id)
    return jsonify(session)


@app.route("/api/gym/sets", methods=["POST"])
def api_gym_log_set():
    d = request.get_json(force=True) or {}
    required = ("session_id", "exercise_id", "set_number")
    if any(d.get(k) is None for k in required):
        return jsonify({"error": "session_id, exercise_id and set_number are required"}), 400
    # A set against a session that does not exist used to insert happily and be
    # invisible from then on — nothing reads gym_sets except through a session.
    # That is what let a stale browser session look healthy for days: every set
    # "saved", and only FINISH (which does check) ever reported a problem. Fail
    # here instead, with the code the client uses to reset its local session.
    if not db.get_session(d["session_id"]):
        return jsonify({"error": "session not found",
                        "code": "session_not_found"}), 404
    result = db.log_set(
        d["session_id"], d["exercise_id"], d["set_number"],
        d.get("set_type", "working"), d.get("weight_kg", 0), d.get("reps", 0),
        d.get("notes", ""), rpe=d.get("rpe"),
        pre_workout_type=d.get("pre_workout_type", "none"))
    return jsonify({"ok": True, **result})


@app.route("/api/gym/sets/session/<int:session_id>")
def api_gym_session_sets(session_id):
    return jsonify(db.get_session_sets(session_id))


@app.route("/api/gym/sets/<int:set_id>", methods=["DELETE"])
def api_gym_delete_set(set_id):
    ok = db.delete_set(set_id)
    if not ok:
        return jsonify({"error": "set not found"}), 404
    return jsonify({"ok": True})


@app.route("/api/gym/sessions/<int:session_id>/swap-exercise", methods=["POST"])
def api_gym_swap_exercise(session_id):
    """Replace one exercise with another in a session, carrying its logged sets
    (weight/reps/rpe) over unchanged — "logged the wrong exercise, fix it in one
    click". No-op-safe: returns moved:0 when nothing was logged under the
    original or the target exercise doesn't exist."""
    d = request.get_json(force=True) or {}
    frm, to = d.get("from_exercise_id"), d.get("to_exercise_id")
    if frm is None or to is None:
        return jsonify({"error": "from_exercise_id and to_exercise_id are required"}), 400
    if not db.get_exercise(to):
        return jsonify({"error": "target exercise not found"}), 404
    moved = db.reassign_session_exercise(session_id, frm, to)
    return jsonify({"ok": True, "moved": moved})


def _csv_response(fieldnames, rows, filename):
    """Build a downloadable CSV response. csv.DictWriter handles quoting of
    commas, quotes and newlines inside fields; extrasaction='ignore' keeps
    unexpected keys out. Auth-gated like every non-public route."""
    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=fieldnames, extrasaction="ignore")
    writer.writeheader()
    for r in rows:
        # Route every cell through the shared sanitizer (db.csv_safe) so a cell
        # can't smuggle a spreadsheet formula (=/+/-/@/tab/CR). Single source of
        # truth with the all-data ZIP exporter in database.py.
        writer.writerow({k: db.csv_safe(r.get(k)) for k in fieldnames})
    return Response(
        buf.getvalue(), mimetype="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'})


@app.route("/api/gym/export/csv")
def api_gym_export_csv():
    """Export logged gym sets as CSV. Optional ?start_date=&end_date= (inclusive
    ISO dates on the session date)."""
    start = request.args.get("start_date") or None
    end = request.args.get("end_date") or None
    rows = db.get_gym_sets_for_export(start, end)
    fields = ["date", "exercise", "weight_kg", "reps", "rpe",
              "duration_min", "pr", "xp_earned"]
    return _csv_response(fields, rows, f"asfa_gym_{_today()}.csv")


# ── Body composition (Renpho manual entry — see services/rephno.py seam) ────────

@app.route("/api/body-composition")
def api_body_composition():
    """Latest body-composition scans (default last 30 days), newest first."""
    days = request.args.get("days", default=30, type=int) or 30
    rows = db.get_body_composition(days=days)
    return jsonify({"scans": rows, "latest": db.latest_body_composition()})


@app.route("/api/body-composition/manual", methods=["POST"])
def api_body_composition_manual():
    """Manually log a body-composition scan. Upserts on the scan date (one row
    per day). Body: {date?, weight_kg, bmi, body_fat_percent, ffm_kg,
    body_water_percent, bmr, subcutaneous_fat_percent} — all metrics optional."""
    d = request.get_json(force=True) or {}
    date_scanned = (d.get("date") or d.get("date_scanned") or _today())[:10]
    metrics = {k: d.get(k) for k in (
        "weight_kg", "bmi", "body_fat_percent", "ffm_kg",
        "body_water_percent", "bmr", "subcutaneous_fat_percent")}
    if all(db._to_float(v) is None for v in metrics.values()):
        return jsonify({"error": "provide at least one metric"}), 400
    row = db.upsert_body_composition(date_scanned, metrics, source_id=None)
    return jsonify({"ok": True, "scan": row})


@app.route("/api/gym/photos")
def api_gym_photos():
    """Progress-photo gallery, newest first."""
    photos = db.get_gym_photos()
    for p in photos:
        p["url"] = f"/static/uploads/gym-photos/{p['filename']}"
    return jsonify({"photos": photos})


@app.route("/api/gym/photos", methods=["POST"])
def api_gym_photo_upload():
    """Upload a progress photo. Reuses the fragrance image pipeline (magic-byte
    sniff → Pillow decode/re-encode → EXIF strip, 5MB cap). Auto-tags today's
    date and that day's weight / body-fat if a scan or bodyweight entry exists."""
    f = request.files.get("image") or request.files.get("photo")
    if not f:
        return jsonify({"error": "no image file"}), 400
    data = f.read(_IMG_MAX_BYTES + 1)
    if len(data) > _IMG_MAX_BYTES:
        return jsonify({"error": "image too large (max 5MB)"}), 413
    ext = next((e for e, sniff in _IMG_MAGIC.items() if sniff(data)), None)
    if not ext:
        return jsonify({"error": "unsupported image type (jpg/png/webp only)"}), 415
    from io import BytesIO
    from PIL import Image, ImageOps
    try:
        img = Image.open(BytesIO(data))
        img.load()
        img = ImageOps.exif_transpose(img)   # bake orientation, then save w/o metadata
    except Exception:
        return jsonify({"error": "corrupt or unreadable image"}), 415
    today = _today()
    filename = f"{today}_{int(datetime.now().timestamp() * 1000)}.{ext}"
    path = os.path.join(GYM_PHOTO_UPLOAD_DIR, filename)
    if img.mode in ("P", "RGBA") and ext == "jpg":
        img = img.convert("RGB")
    img.save(path, format=_PIL_FORMATS[ext])

    # Auto-tag with today's body-fat (from a scan) and weight (scan → bodyweight log).
    scans = db.get_body_composition(days=1)
    today_scan = next((s for s in scans if str(s.get("date_scanned"))[:10] == today), None)
    body_fat = today_scan.get("body_fat_percent") if today_scan else None
    weight = today_scan.get("weight_kg") if today_scan else None
    if weight is None:
        try:
            bw = db.get_body_stats()  # existing bodyweight log (newest first)
            if bw and str(bw[0].get("date"))[:10] == today:
                weight = bw[0].get("weight_kg")
        except Exception:
            pass
    photo = db.add_gym_photo(today, filename, weight_kg=weight, body_fat_percent=body_fat)
    photo["url"] = f"/static/uploads/gym-photos/{filename}"
    return jsonify({"ok": True, "photo": photo})


@app.route("/api/gym/exercises/<int:exercise_id>/last-session")
def api_gym_last_session(exercise_id):
    exclude = request.args.get("exclude_session", type=int)
    return jsonify(db.get_last_session_for_exercise(exercise_id, exclude) or {})


@app.route("/api/gym/exercises/<int:exercise_id>/last-performance")
def api_gym_last_performance(exercise_id):
    """Feature A — prior-session sets for autofill. ?exclude_session=<id> skips
    the in-progress session. Cardio/first-timers → {"found": false}."""
    exclude = request.args.get("exclude_session", type=int)
    return jsonify(db.get_last_performance(exercise_id, exclude_session_id=exclude))


@app.route("/api/gym/exercises/<int:exercise_id>/recommendation")
def api_gym_recommendation(exercise_id):
    """Feature B — double-progression add-weight recommendation. Optional
    ?rep_min/?rep_max override the routine's rep range (the active session
    knows its own targets); ?exclude_session skips the in-progress session."""
    exclude = request.args.get("exclude_session", type=int)
    rep_min = request.args.get("rep_min", type=int)
    rep_max = request.args.get("rep_max", type=int)
    return jsonify(db.get_progression_recommendation(
        exercise_id, rep_min, rep_max, exclude_session_id=exclude))


@app.route("/api/gym/routines/<int:routine_id>/recommendations")
def api_gym_routine_recommendations(routine_id):
    """Per-exercise recommendations for a routine (dashboard Next Session
    Targets card). Read-only; cardio entries are skipped."""
    if not db.get_routine(routine_id):
        return jsonify({"error": "routine not found"}), 404
    return jsonify(db.get_routine_recommendations(routine_id))


@app.route("/api/gym/volume/weekly")
def api_gym_weekly_volume():
    return jsonify(db.get_weekly_volume())


@app.route("/api/gym/muscle-recovery")
def api_gym_muscle_recovery():
    return jsonify(db.get_muscle_recovery())


@app.route("/api/gym/sessions/active")
def api_gym_active_session():
    return jsonify(db.get_active_session() or {})


@app.route("/api/gym/sessions/<int:session_id>", methods=["DELETE"])
def api_gym_delete_session(session_id):
    ok = db.delete_session(session_id)
    if not ok:
        return jsonify({"error": "session not found"}), 404
    return jsonify({"ok": True})


@app.route("/api/gym/sessions/<int:session_id>/duration", methods=["POST"])
def api_gym_session_duration(session_id):
    d = request.get_json(force=True) or {}
    minutes = int(d.get("minutes") or d.get("duration") or 0)
    if minutes <= 0:
        return jsonify({"error": "minutes must be > 0"}), 400
    if not db.update_session_duration(session_id, minutes):
        return jsonify({"error": "session not found"}), 404
    sess = db.get_session(session_id)
    vol = float(sess.get("total_volume_kg") or 0)
    efficiency = round(vol / minutes, 1) if (minutes and vol) else None
    avg_efficiency = db.get_routine_efficiency_avg(
        sess.get("routine_id"), exclude_session_id=session_id)
    return jsonify({"ok": True, "duration_minutes": minutes,
                    "efficiency": efficiency, "avg_efficiency": avg_efficiency})


@app.route("/api/gym/sessions/<int:session_id>/notes", methods=["POST"])
def api_gym_session_notes(session_id):
    d = request.get_json(force=True) or {}
    ok = db.save_session_notes(session_id, d.get("notes", ""))
    if not ok:
        return jsonify({"error": "session not found"}), 404
    return jsonify({"ok": True})


# ── Cardio (standalone — never counts as a gym day) ──────────────────────────
@app.route("/api/gym/cardio")
def api_gym_cardio_list():
    limit = request.args.get("limit", 20, type=int)
    return jsonify(db.get_recent_cardio_sessions(limit))


@app.route("/api/gym/cardio", methods=["POST"])
def api_gym_cardio_log():
    d = request.get_json(force=True) or {}
    # Every field below is optional — an old-style {date,type,distance,duration,
    # effort,notes} payload still logs exactly as before.
    cardio_id = db.log_cardio_session(
        on_date=_log_date(d.get("date")),
        type=d.get("type", "other"),
        distance_miles=d.get("distance_miles"),
        duration_minutes=d.get("duration_minutes"),
        perceived_effort=d.get("perceived_effort"),
        notes=d.get("notes", ""),
        start_time=_log_time(d.get("time") or d.get("start_time")),
        elevation_gain=d.get("elevation_gain"),
        avg_speed=d.get("avg_speed"),
        max_speed=d.get("max_speed"),
        steps_equivalent=d.get("steps_equivalent"))
    return jsonify({"ok": True, "id": cardio_id})


@app.route("/api/gym/cardio/<int:cardio_id>", methods=["DELETE"])
def api_gym_cardio_delete(cardio_id):
    if not db.delete_cardio_session(cardio_id):
        return jsonify({"error": "cardio session not found"}), 404
    return jsonify({"ok": True})


@app.route("/api/gym/prs")
def api_gym_prs():
    return jsonify(db.get_all_prs())


@app.route("/api/gym/prs/<int:exercise_id>")
def api_gym_pr(exercise_id):
    pr = db.get_pr(exercise_id)
    if not pr:
        return jsonify({"error": "no PR for this exercise"}), 404
    return jsonify(pr)


@app.route("/api/gym/history/<int:exercise_id>")
def api_gym_history(exercise_id):
    limit = request.args.get("limit", 20, type=int)
    return jsonify(db.get_exercise_history(exercise_id, limit))


@app.route("/api/gym/body-stats", methods=["POST"])
def api_gym_log_body_stat():
    d = request.get_json(force=True) or {}
    kg = float(d.get("weight_kg", 0) or 0)
    if not 20 < kg < 300:
        return jsonify({"error": "invalid weight"}), 400
    date = d.get("date") or _today()
    db.log_body_stat(date, kg, d.get("notes", ""))
    return jsonify({"ok": True})


@app.route("/api/gym/body-stats")
def api_gym_body_stats():
    limit = request.args.get("limit", 30, type=int)
    return jsonify(db.get_body_stats(limit))


@app.route("/api/gym/bodyweight")
def api_gym_bodyweight():
    """Current bodyweight from the latest Rephno (Renpho) scale sync — the SAME
    body_composition source the Command page reads (db.latest_body_composition),
    so the Gym tab, the Workout header and the dashboard never disagree. Returns
    weight in kg + derived lbs, the weigh-in date, and whether it came from the
    scale (source_id present) or a manual entry."""
    latest = db.latest_body_composition()
    # A weight typed in or told to Claude counts too: whichever is newest wins.
    typed = next((r for r in db.get_body_stats() if r.get("weight_kg") is not None), None)
    if typed and (not latest or latest.get("weight_kg") is None or str(typed["date"])[:10] > str(latest.get("date_scanned") or "")[:10]):
        latest = {**typed, "date_scanned": str(typed["date"])[:10]}
    if not latest or latest.get("weight_kg") is None:
        return jsonify({"has_data": False, "weight_kg": None, "weight_lbs": None,
                        "date_scanned": None, "source": None})
    kg = round(float(latest["weight_kg"]), 1)
    return jsonify({
        "has_data": True,
        "weight_kg": kg,
        "weight_lbs": round(kg * 2.20462, 1),
        "date_scanned": latest.get("date_scanned"),
        "source": "rephno" if latest.get("source_id") else "manual",
    })


@app.route("/api/gym/expenditure-trend")
def api_gym_expenditure_trend():
    """Back-calculated daily burn, its 7-day trend, and the bodyweight-goal ETA.
    `days` is clamped in the DB layer; `target_kg` overrides the default goal."""
    days = request.args.get("days", 7, type=int)
    target = request.args.get("target_kg", type=float)
    if target is not None and not 20 < target < 300:
        return jsonify({"error": "invalid target_kg"}), 400
    return jsonify(db.get_expenditure_summary(days, target))


@app.route("/api/gym/ranks")
def api_gym_ranks():
    return jsonify(db.get_muscle_ranks())


@app.route("/api/gym/xp")
def api_gym_xp():
    xp = db.get_xp()
    xp["streak_days"] = db.get_streak()
    return jsonify(xp)


@app.route("/api/gym/streak")
def api_gym_streak():
    return jsonify({"streak": db.get_streak()})


@app.route("/api/gym/rest-day", methods=["POST"])
def api_gym_rest_day():
    d = request.get_json(force=True) or {}
    rest_date = d.get("date") or _today()
    db.add_rest_day(rest_date)
    return jsonify({"ok": True, "date": str(rest_date)[:10],
                    "streak": db.get_streak()})


@app.route("/api/gym/rest-days")
def api_gym_rest_days():
    return jsonify(db.get_rest_days())


@app.route("/api/gym/deload-check")
def api_gym_deload_check():
    return jsonify(db.get_deload_check())


_TRAINER_COOLDOWN_SECONDS = 10


@app.route("/api/gym/trainer", methods=["POST"])
def api_gym_trainer():
    """AI fitness-trainer chat. Reuses the shared Anthropic client in
    services/ai.py; fails gracefully (friendly message, HTTP 200) when no API
    key is configured so the client can render it inline. Gated client-side by
    the AI-Trainer settings toggle as well."""
    d = request.get_json(force=True) or {}
    message = (d.get("message") or "").strip()
    if not message:
        return jsonify({"error": "message is required"}), 400

    # Tier 5 Part 3: soft per-session cooldown on top of the existing 20/hr,5/min
    # limits — at most one Claude-backed trainer call every 10s. Cheap defence for
    # Claude spend that degrades gracefully (429 + retry_in) instead of erroring.
    now = time.time()
    last = session.get("last_trainer_call_at", 0)
    elapsed = now - last
    if elapsed < _TRAINER_COOLDOWN_SECONDS:
        retry_in = max(1, math.ceil(_TRAINER_COOLDOWN_SECONDS - elapsed))
        return jsonify({
            "cooling_down": True,
            "retry_in": retry_in,
            "error": f"Trainer is cooling down — try again in {retry_in}s",
        }), 429
    session["last_trainer_call_at"] = now

    context = d.get("context") or {}
    reply = ai.gym_coach_reply(message, context)
    return jsonify({"reply": reply})


# ── Workout plan ────────────────────────────────────────────────────────────────
# The documented split / progression roadmap / September goals behind /gym/plan.
# Reads compose the stored plan with live gym_prs + gym_body_stats values, so the
# page can't drift from what was actually lifted. Writes edit the plan only —
# never the training log.

class _BadNumber(ValueError):
    """A plan edit supplied a field that isn't a number."""


def _plan_num(value, field, integer=False):
    """Coerce an optional numeric plan field. Absent/blank -> None (leave as-is);
    present but unparseable -> raise, so a typo 400s instead of being silently
    dropped by _num_or_none and leaving the user thinking the edit landed."""
    if value is None or value == "":
        return None
    n = _num_or_none(value)
    if n is None or n <= 0:
        raise _BadNumber(field)
    if integer and n != int(n):
        raise _BadNumber(field)   # reject 5.9 reps rather than silently storing 5
    return int(n) if integer else n


@app.route("/api/gym/plan")
def api_gym_plan():
    return jsonify(db.get_plan_payload())


@app.route("/api/gym/plan", methods=["POST"])
def api_gym_plan_update():
    """Edit the plan headline (split name / description / notes).

    An absent key means "leave alone"; an empty string means "clear it" — so the
    values pass through untouched rather than being collapsed with `or None`,
    which would make a cleared description silently un-clearable. split_name is
    the exception: it's the plan's headline and may not be blanked."""
    d = request.get_json(force=True) or {}
    if "split_name" in d and not (d.get("split_name") or "").strip():
        return jsonify({"error": "split_name cannot be empty"}), 400
    ok = db.update_workout_plan(
        split_name=d.get("split_name"),
        description=d.get("description"),
        notes=d.get("notes"))
    if not ok:
        return jsonify({"error": "nothing to update"}), 400
    return jsonify({"ok": True, "plan": db.get_workout_plan()})


@app.route("/api/gym/plan/day/<int:day_number>", methods=["POST"])
def api_gym_plan_day_update(day_number):
    """Edit one day of the split. day_number is the weekday: 1 = Monday … 7 = Sunday."""
    if not 1 <= day_number <= 7:
        return jsonify({"error": "day_number must be 1-7"}), 400
    d = request.get_json(force=True) or {}
    exercises = d.get("exercises")
    if exercises is not None and not isinstance(exercises, list):
        return jsonify({"error": "exercises must be a list"}), 400
    if "session_type" in d and not (d.get("session_type") or "").strip():
        return jsonify({"error": "session_type cannot be empty"}), 400
    ok = db.update_workout_session(
        day_number,
        session_type=d.get("session_type"),
        exercises=exercises,
        cardio=d.get("cardio"),
        notes=d.get("notes"))
    if not ok:
        return jsonify({"error": "nothing to update"}), 400
    return jsonify({"ok": True, "plan": db.get_workout_plan()})


@app.route("/api/gym/plan/progression/<path:exercise_name>", methods=["POST"])
def api_gym_plan_progression_update(exercise_name):
    """Edit a progression target. Start values are immutable — they record where
    the roadmap began."""
    d = request.get_json(force=True) or {}
    try:
        target_weight = _plan_num(d.get("target_weight"), "target_weight")
        target_reps = _plan_num(d.get("target_reps"), "target_reps", integer=True)
        reach_weight = _plan_num(d.get("reach_weight"), "reach_weight")
    except _BadNumber as e:
        return jsonify({"error": f"{e} must be a positive number"}), 400
    target_date = d.get("target_date") or None
    if target_date and not _valid_date(target_date):
        return jsonify({"error": "target_date must be YYYY-MM-DD"}), 400
    ok = db.update_progression_target(
        exercise_name,
        target_weight=target_weight,
        target_reps=target_reps,
        target_date=target_date,
        reach_weight=reach_weight,
        notes=d.get("notes"))
    if not ok:
        return jsonify({"error": "target not found or nothing to update"}), 404
    return jsonify({"ok": True, "progression": db.get_progression_targets()})


@app.route("/api/gym/plan/goal/<path:goal_name>", methods=["POST"])
def api_gym_plan_goal_update(goal_name):
    """Edit a goal's target/date/notes. Current values stay derived."""
    d = request.get_json(force=True) or {}
    try:
        target_value = _plan_num(d.get("target_value"), "target_value")
    except _BadNumber as e:
        return jsonify({"error": f"{e} must be a positive number"}), 400
    target_date = d.get("target_date") or None
    if target_date and not _valid_date(target_date):
        return jsonify({"error": "target_date must be YYYY-MM-DD"}), 400
    ok = db.update_workout_goal(
        goal_name,
        target_value=target_value,
        target_date=target_date,
        notes=d.get("notes"))
    if not ok:
        return jsonify({"error": "goal not found or nothing to update"}), 404
    return jsonify({"ok": True, "goals": db.get_workout_goals()})


# The gym tracker is chatty by nature — a single logged workout fires one request
# per set (often 30+), plus dashboard/history reads. That easily exceeds the coarse
# app-wide "50/hour" abuse guard and would 429 the user mid-workout. Only an
# AUTHENTICATED session gets the exemption: anonymous hits on /api/gym/* stay
# rate-limited like everything else, so the exemption can't be used as an
# unthrottled probe surface.
@limiter.request_filter
def _exempt_gym_api():
    return request.path.startswith("/api/gym") and bool(session.get("authed"))


# ── Steps (walking + cardio→step-equivalents) ───────────────────────────────────
# Lives at the bottom of the gym page. Manual walking counts are stored verbatim;
# treadmill/bike sessions convert to step-equivalents via services/steps.py (the
# server is the source of truth — the client preview is a convenience). The daily
# total is a SUM of ASFA's own rows only; it never reads a phone/health step
# count, so there is nothing to double-count inside ASFA. Auth + CSRF are handled
# by the global before_request hooks — no decorators here.

def _steps_day_payload(date_str):
    """{date, total, goal, entries} — the per-date readout the UI renders."""
    entries = db.get_steps_for_date(date_str)
    # Re-attach the honest bike/treadmill note so the list can show it.
    for e in entries:
        e["note"] = ("effort-equivalent, not measured"
                     if e["source"] == "bike" else "")
    return {
        "date": date_str,
        "total": db.get_steps_day_total(date_str),
        "goal": db.get_steps_goal(),
        "entries": entries,
    }


@app.route("/api/steps/log", methods=["POST"])
def api_steps_log():
    data = request.get_json(force=True) or {}
    # Respect the simulated clock: while an override is active the entry is
    # backfilled to that day (matching meals/workouts/cardio); otherwise the
    # client date, else today.
    date_str = _log_date((data.get("date") or "").strip() or None)
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400

    source = (data.get("source") or "").strip()
    if source not in db.STEP_SOURCES:
        return jsonify({"error": f"source must be one of {', '.join(db.STEP_SOURCES)}"}), 400

    note = ""
    if source == "manual":
        raw = data.get("steps")
        if isinstance(raw, bool):
            return jsonify({"error": "steps must be an integer 1–100000"}), 400
        try:
            steps = int(raw)
        except (TypeError, ValueError):
            return jsonify({"error": "steps must be an integer 1–100000"}), 400
        if steps < 1 or steps > 100000:
            return jsonify({"error": "steps must be between 1 and 100000"}), 400
        detail = {"steps": steps}
    elif source == "treadmill":
        try:
            steps, note = steps_svc.treadmill_to_steps(
                data.get("minutes"), data.get("kph"), data.get("incline_pct", 0))
        except ValueError as e:
            return jsonify({"error": str(e)}), 400
        detail = {"minutes": _num_or_none(data.get("minutes")),
                  "kph": _num_or_none(data.get("kph")),
                  "incline_pct": _num_or_none(data.get("incline_pct", 0)) or 0}
    else:  # bike
        try:
            steps, note = steps_svc.bike_to_steps(
                data.get("distance_km"), data.get("kph"), data.get("terrain"))
        except ValueError as e:
            return jsonify({"error": str(e)}), 400
        detail = {"distance_km": _num_or_none(data.get("distance_km")),
                  "kph": _num_or_none(data.get("kph")),
                  "terrain": (data.get("terrain") or "").strip().lower()}

    # Stamp created_at from the effective clock (simulated override or real now)
    # so the row's timestamp tracks the backfilled instant, not the DB wall clock.
    entry = db.add_step_entry(date_str, source, steps, detail,
                              created_at=db.get_current_time(db.DEFAULT_USER_ID))
    entry["note"] = note
    return jsonify({
        "ok": True,
        "entry": entry,
        "day_total": db.get_steps_day_total(date_str),
        "goal": db.get_steps_goal(),
    })


@app.route("/api/steps/date/<date_str>")
def api_steps_date(date_str):
    if date_str == "today":
        date_str = _today()
    if not _valid_date(date_str):
        return jsonify({"error": "date must be YYYY-MM-DD"}), 400
    return jsonify(_steps_day_payload(date_str))


@app.route("/api/steps/week")
def api_steps_week():
    end = (request.args.get("end") or "").strip() or None
    if end is not None and not _valid_date(end):
        end = None
    week = db.get_steps_week(end_date=end)
    return jsonify({"days": [{"date": d, "total": t}
                             for d, t in zip(week["dates"], week["totals"])],
                    "goal": week["goal"]})


@app.route("/api/steps/delete", methods=["POST"])
def api_steps_delete():
    data = request.get_json(force=True) or {}
    entry_id = data.get("entry_id")
    try:
        entry_id = int(entry_id)
    except (TypeError, ValueError):
        return jsonify({"error": "entry_id is required"}), 400
    date_str = db.delete_step_entry(entry_id)
    if date_str is None:
        return jsonify({"error": "entry not found"}), 404
    return jsonify({"ok": True, "day_total": db.get_steps_day_total(date_str),
                    "date": date_str})


@app.route("/api/steps/goal", methods=["GET"])
def api_steps_goal_get():
    return jsonify({"steps_goal": db.get_steps_goal()})


@app.route("/api/steps/goal", methods=["POST"])
def api_steps_goal_set():
    data = request.get_json(force=True) or {}
    try:
        goal = db.set_steps_goal(data.get("steps_goal"))
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    return jsonify({"ok": True, "steps_goal": goal})


# ── Scent Vault ────────────────────────────────────────────────────────────────
# Fragrance shelf + smart daily routine recommendation. Reads are plain JSON;
# the wear/undo/image writes are covered by the global CSRF gate like every
# other POST/DELETE. Scoring is a pure function (injectable hour/temp) so the
# recommendation is testable without mocking the clock or the weather API.

_SCENT_SEASONS = {12: "winter", 1: "winter", 2: "winter",
                  3: "spring", 4: "spring", 5: "spring",
                  6: "summer", 7: "summer", 8: "summer",
                  9: "autumn", 10: "autumn", 11: "autumn"}
_SCENT_OCCASIONS = {"casual", "office", "date", "gym", "formal"}
_WARM_WEATHER_VIBES = {"fresh", "citrus", "clean", "aromatic"}
_COLD_WEATHER_VIBES = {"warm", "sweet", "spicy", "woody", "ambery"}


def _scent_time_bucket(hour: int) -> str:
    if 5 <= hour < 11:
        return "morning"
    if 11 <= hour < 17:
        return "day"
    if 17 <= hour < 22:
        return "evening"
    return "night"


def _csv_set(value) -> set:
    return {v.strip().lower() for v in str(value or "").split(",") if v.strip()}


def _score_fragrance(frag: dict, bucket: str, season: str, temp_c, occasion,
                     pairing_net=0) -> tuple:
    """Score one bottle against the current context. Returns (score, specificity,
    factors): factors are the human fragments the reason string is built from;
    specificity counts EXACT season/time matches (vs catch-all "all") and only
    breaks ties — a bottle made for this exact season/hour beats an all-rounder.
    `pairing_net` is the clamped last-5 👍/👎 net for this bottle's pairing (Tier 3
    Part 2); it nudges by net*0.5 (max ±1.5), below one full season/occasion weight
    so learned taste tilts ties without overriding context."""
    score, specificity, factors = 0.0, 0, []
    times = _csv_set(frag.get("time_of_day"))
    if bucket in times or "all" in times:
        score += 3
        specificity += bucket in times
        factors.append(f"suits the {bucket}")
    seasons = _csv_set(frag.get("best_seasons"))
    if season in seasons or "all" in seasons:
        score += 3
        specificity += season in seasons
    vibes = _csv_set(frag.get("vibe"))
    if temp_c is not None:
        if temp_c >= 20 and vibes & _WARM_WEATHER_VIBES:
            score += 3
            factors.append(f"its {'/'.join(sorted(vibes & _WARM_WEATHER_VIBES))} character fits {round(temp_c)}°C")
        elif temp_c < 12 and vibes & _COLD_WEATHER_VIBES:
            score += 3
            factors.append(f"its {'/'.join(sorted(vibes & _COLD_WEATHER_VIBES))} character suits {round(temp_c)}°C")
    if occasion and occasion in _csv_set(frag.get("occasions")):
        score += 4
        factors.append(f"tagged for {occasion}")
    days = frag.get("days_since_worn")
    if days is None:
        days = 14  # never worn — max rotation nudge
    rot = min(days, 14) / 14 * 2
    score += rot
    if days == 0:
        score -= 5  # already worn today — rotate
    elif days >= 7 and rot >= 1:
        factors.append(f"you haven't worn it in {days} days")
    if pairing_net:
        score += pairing_net * 0.5
        if pairing_net > 0:
            factors.append("you've rated its routine highly")
    return score, specificity, factors


def _fragrance_recommendation(occasion=None, hour=None, temp_c=None, condition=None,
                              month=None, fragrances=None):
    """Pick tonight's scent. hour/temp_c/condition/month are injectable for
    tests; in normal use they come from the server clock and weather service."""
    if hour is None:
        hour = datetime.now().hour
    if temp_c is None:
        w = get_weather()
        if not w.get("error"):
            temp_c = w.get("temp")
            condition = w.get("description")
    bucket = _scent_time_bucket(hour)
    season = _SCENT_SEASONS[month or datetime.now().month]
    frags = fragrances if fragrances is not None else db.get_fragrances()
    if not frags:
        return None
    nets = db.get_pairing_nets_by_fragrance()
    scored = [(f, *(_score_fragrance(f, bucket, season, temp_c, occasion,
                                     pairing_net=nets.get(f["id"], 0)))) for f in frags]
    # Best score wins; ties go to the least-worn bottle (fair rotation), then
    # to the most context-specific match (exact season/time beats "all").
    scored.sort(key=lambda t: (-t[1], t[0].get("wear_count") or 0, -t[2]))
    winner, score, _spec, factors = scored[0]

    ctx_bits = [bucket]
    if temp_c is not None:
        ctx_bits.append(f"{round(temp_c)}°C")
    ctx = " + ".join(ctx_bits)
    reason = f"{ctx[0].upper()}{ctx[1:]} → reach for {winner['name']}."
    if factors:
        joined = "; ".join(factors)
        reason += f" {joined[0].upper()}{joined[1:]}."
    pairing = db.get_fragrance_pairing(winner["id"]) or {}
    if pairing.get("layering_fragrance"):
        reason += f" Layer {pairing['layering_fragrance']['name']} — {pairing.get('layering_notes') or 'see routine'}"
    return {
        "fragrance": {k: winner.get(k) for k in
                      ("id", "name", "brand", "concentration", "vibe", "image_url",
                       "is_signature", "wear_count", "days_since_worn")},
        "routine": pairing,
        "context": {"time_bucket": bucket, "season": season,
                    "temp_c": temp_c, "condition": condition,
                    "occasion": occasion},
        "reason": reason,
    }


@app.route("/api/fragrances", methods=["GET", "POST"])
def api_fragrances():
    if request.method == "POST":
        # Tier 3 Part 6 — add a bottle (CSRF-gated). Prefill comes from the FragDB
        # reference lookup, but the user can edit every field before saving.
        d = request.get_json(force=True) or {}
        name = (d.get("name") or "").strip()
        brand = (d.get("brand") or "").strip()
        if not name or not brand:
            return jsonify({"error": "name and brand required"}), 400
        frag = db.create_fragrance(
            name, brand, notes=(d.get("notes") or None),
            concentration=(d.get("concentration") or None),
            vibe=(d.get("vibe") or None), best_seasons=(d.get("best_seasons") or None),
            time_of_day=(d.get("time_of_day") or None),
            occasions=(d.get("occasions") or None),
            longevity_hrs=d.get("longevity_hrs"))
        if not frag:
            return jsonify({"error": "could not create fragrance"}), 400
        return jsonify(frag), 201
    return jsonify(db.get_fragrances())


@app.route("/api/fragrances/reference/search")
def api_fragrance_reference_search():
    """FragDB name autocomplete (Tier 3 Part 6): ?q= → matching reference bottles
    with notes/accords to prefill the add-fragrance form."""
    q = request.args.get("q", "")
    limit = request.args.get("limit", 8, type=int)
    return jsonify(db.search_fragrance_reference(q, min(max(limit, 1), 20)))


@app.route("/api/fragrances/stats")
def api_fragrance_stats():
    return jsonify(db.get_fragrance_stats())


@app.route("/api/fragrances/recommendation")
def api_fragrance_recommendation():
    occasion = (request.args.get("occasion") or "").strip().lower() or None
    if occasion and occasion not in _SCENT_OCCASIONS:
        return jsonify({"error": "unknown occasion"}), 400
    rec = _fragrance_recommendation(occasion=occasion)
    if not rec:
        return jsonify({"error": "no fragrances in collection"}), 404
    return jsonify(rec)


@app.route("/api/fragrances/<int:fragrance_id>")
def api_fragrance_detail(fragrance_id):
    frag = db.get_fragrance(fragrance_id)
    if not frag:
        return jsonify({"error": "not found"}), 404
    frag["pairing"] = db.get_fragrance_pairing(fragrance_id)
    frag["wears"] = db.get_fragrance_wears(fragrance_id, days=90)
    stats = db.get_fragrance_stats()
    ranked = sorted(stats["rotation"], key=lambda r: -r["wear_count"])
    frag["rotation_rank"] = next(
        (i + 1 for i, r in enumerate(ranked) if r["id"] == fragrance_id), None)
    frag["collection_size"] = len(ranked)
    return jsonify(frag)


@app.route("/api/fragrances/<int:fragrance_id>/wear", methods=["POST"])
def api_fragrance_wear(fragrance_id):
    d = request.get_json(silent=True) or {}
    time_of_day = (d.get("time_of_day") or "").strip().lower() or None
    occasion = (d.get("occasion") or "").strip().lower() or None
    if time_of_day and time_of_day not in {"morning", "day", "evening", "night"}:
        return jsonify({"error": "bad time_of_day"}), 400
    if occasion and occasion not in _SCENT_OCCASIONS:
        return jsonify({"error": "unknown occasion"}), 400
    updated = db.log_fragrance_wear(fragrance_id, time_of_day, occasion)
    if not updated:
        return jsonify({"error": "not found"}), 404
    return jsonify(updated)


@app.route("/api/fragrances/<int:fragrance_id>/wear/last", methods=["DELETE"])
def api_fragrance_undo_wear(fragrance_id):
    updated = db.undo_last_fragrance_wear(fragrance_id)
    if not updated:
        return jsonify({"error": "no wear to undo"}), 404
    return jsonify(updated)


@app.route("/api/fragrances/pairings/<int:pairing_id>/rate", methods=["POST"])
def api_fragrance_rate_pairing(pairing_id):
    """Rate a worn pairing 👍(+1)/👎(-1) (Tier 3 Part 2). CSRF-gated like every
    write. Returns the updated clamped net so the UI can reflect it."""
    d = request.get_json(force=True) or {}
    rating = d.get("rating")
    if rating not in (1, -1):
        return jsonify({"error": "rating must be 1 or -1"}), 400
    if not db.rate_pairing(pairing_id, rating):
        return jsonify({"error": "unknown pairing"}), 404
    return jsonify({"ok": True, "net": db.get_pairing_net(pairing_id)})


# Accepted upload formats, validated by CONTENT not filename: magic-byte sniff
# first (cheap reject), then a full Pillow decode (catches polyglots/corrupt
# files) which also re-encodes the image — stripping EXIF/GPS metadata.
_IMG_MAGIC = {
    "jpg": lambda b: b[:3] == b"\xff\xd8\xff",
    "png": lambda b: b[:8] == b"\x89PNG\r\n\x1a\n",
    "webp": lambda b: b[:4] == b"RIFF" and b[8:12] == b"WEBP",
}
_IMG_MAX_BYTES = 5 * 1024 * 1024
_PIL_FORMATS = {"jpg": "JPEG", "png": "PNG", "webp": "WEBP"}


@app.route("/api/fragrances/<int:fragrance_id>/image", methods=["POST"])
def api_fragrance_image(fragrance_id):
    if not db.get_fragrance(fragrance_id):
        return jsonify({"error": "not found"}), 404
    f = request.files.get("image")
    if not f:
        return jsonify({"error": "no image file"}), 400
    data = f.read(_IMG_MAX_BYTES + 1)
    if len(data) > _IMG_MAX_BYTES:
        return jsonify({"error": "image too large (max 5MB)"}), 413
    ext = next((e for e, sniff in _IMG_MAGIC.items() if sniff(data)), None)
    if not ext:
        return jsonify({"error": "unsupported image type (jpg/png/webp only)"}), 415
    from io import BytesIO
    from PIL import Image, ImageOps
    try:
        img = Image.open(BytesIO(data))
        img.load()
        # Bake in the EXIF orientation, then save WITHOUT metadata.
        img = ImageOps.exif_transpose(img)
    except Exception:
        return jsonify({"error": "corrupt or unreadable image"}), 415
    filename = f"{fragrance_id}.{ext}"
    path = os.path.join(FRAGRANCE_UPLOAD_DIR, filename)
    # Replacing a photo may change extension — drop stale siblings first.
    for old_ext in _IMG_MAGIC:
        if old_ext != ext:
            try:
                os.remove(os.path.join(FRAGRANCE_UPLOAD_DIR, f"{fragrance_id}.{old_ext}"))
            except FileNotFoundError:
                pass
    if img.mode in ("P", "RGBA") and ext == "jpg":
        img = img.convert("RGB")
    img.save(path, format=_PIL_FORMATS[ext])
    # Cache-buster so a replaced photo swaps immediately in the UI.
    image_url = f"/static/uploads/fragrances/{filename}?v={int(datetime.now().timestamp())}"
    db.set_fragrance_image(fragrance_id, image_url)
    return jsonify({"ok": True, "image_url": image_url})


@app.route("/api/fragrances/<int:fragrance_id>/pictures", methods=["GET", "POST"])
def api_fragrance_pictures(fragrance_id):
    """GET: Google Images results for a bottle. POST {"i": n}: use result n."""
    from services import scent_images as si
    f = db.get_fragrance(fragrance_id)
    if not f:
        return jsonify({"error": "not found"}), 404
    try:
        if request.method == "GET":
            return jsonify({"pictures": [{"i": i, "thumb": x["thumb"], "title": x["title"], "source": x["source"]}
                                         for i, x in enumerate(si.results(f)[:12])]})
        i = (request.get_json(silent=True) or {}).get("i")
        if type(i) is not int:
            return jsonify({"error": "pick a picture"}), 400
        return jsonify({"ok": True, "image_url": si.use(f, i, FRAGRANCE_UPLOAD_DIR)})
    except si.PictureError as e:
        return jsonify({"error": str(e)}), 502


# ── Money ──────────────────────────────────────────────────────────────────────

@app.route("/api/money")
def api_money():
    days = int(request.args.get("days", 7))
    spending = db.get_spending(days)
    by_cat = {}
    for s in spending:
        by_cat[s["category"]] = round(by_cat.get(s["category"], 0) + s["amount"], 2)
    monthly = db.get_spending(30)
    return jsonify({
        "spending": spending,
        "total": round(sum(s["amount"] for s in spending), 2),
        "monthly_total": round(sum(s["amount"] for s in monthly), 2),
        "by_category": by_cat,
    })


@app.route("/api/money", methods=["POST"])
def api_log_spend():
    d = request.get_json(force=True)
    amount = float(d.get("amount", 0))
    if amount <= 0:
        return jsonify({"error": "amount must be positive"}), 400
    db.log_spend(_today(), amount, (d.get("category") or "other").lower(), d.get("note", ""))
    return jsonify({"ok": True})


# ── Bots / news / weather ──────────────────────────────────────────────────────

@app.route("/api/bots")
def api_bots():
    return jsonify(get_bots_status())


@app.route("/api/news")
def api_news():
    return jsonify({"top": get_top_news(), "finance": get_finance_news()})


@app.route("/api/weather")
def api_weather():
    return jsonify({"current": get_weather(), "forecast": get_forecast()})


# ── Daily score ────────────────────────────────────────────────────────────────

@app.route("/api/score")
def api_score():
    result = ai.compute_daily_score()
    result["history"] = db.get_daily_scores(7)
    return jsonify(result)


# ── Gmail & Calendar ───────────────────────────────────────────────────────────

@app.route("/api/emails")
def api_emails():
    if not is_authenticated():
        return jsonify({"connected": False, "emails": [], "suggested_events": []})
    emails = get_unread_emails()
    # Claude enrichment (per-email summaries + calendar-event detection) removed:
    # it fired 8+ sequential API calls on every load (~$3/wk, >1s latency) for
    # every request unconditionally. Enrichment is gated behind
    # ai_briefing_summary_enabled; add it back here if the user opts in.
    return jsonify({"connected": True, "emails": emails, "suggested_events": []})


# ── ASFA: water / hydration intake ────────────────────────────────────────────

@app.route("/api/asfa/water-intake", methods=["POST"])
def api_water_intake():
    """Log a hydration entry. Body: {"amount": <ml int>, "timestamp": <iso?>}.
    Writes the hydration_log ledger AND the rolled-up habits total so the gauge,
    daily score, and briefing all stay in sync. Returns the updated daily total."""
    d = request.get_json(force=True) or {}
    try:
        amount = int(d.get("amount", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "amount must be an integer (ml)"}), 400
    if amount <= 0:
        return jsonify({"error": "amount must be positive"}), 400

    # Under a simulated clock the entry is backfilled to that instant and the
    # browser timestamp is ignored; otherwise honour the client timestamp.
    sim = db.get_simulated_time()
    when = sim if sim is not None else db.now_local()
    ts_raw = d.get("timestamp")
    if sim is None and ts_raw:
        try:
            parsed = datetime.fromisoformat(str(ts_raw).replace("Z", "+00:00"))
            # The browser sends new Date().toISOString() — always UTC. Convert it
            # into the app timezone BEFORE deriving the day, otherwise water logged
            # near local midnight is bucketed under the UTC date and the bot/
            # scheduler (which read the local date) report 0ml.
            when = db.to_local_datetime(parsed)
        except ValueError:
            pass  # fall back to now_local() on an unparseable timestamp
    date = db.to_local_day(when)

    db.log_hydration(date, amount, when.isoformat())
    db.log_water(date, amount)  # keep habits gauge / score / briefing consistent
    db.kv_set("last_water_ts", datetime.now().isoformat())

    # Phase 3: record the intake as an episodic memory for the hydration agent.
    try:
        total = db.get_hydration_total(date)
        db.log_episodic("hydration", "water_logged",
                        f"Logged {amount}ml of water ({total}/2000ml today)",
                        payload={"amount_ml": amount, "total_ml": total, "date": date})
        # Phase 4: logging water energises the hydration agent.
        db.update_energy("hydration", 5)
    except Exception as e:
        logger.error("hydration episodic log failed: %s", e)

    return jsonify({
        "ok": True,
        "amount": amount,
        "total_ml": db.get_hydration_total(date),
        "target_ml": 2000,
        "streak": db.get_water_streak(),
    })


# ── ASFA: email draft generator ───────────────────────────────────────────────

@app.route("/api/asfa/draft-reply", methods=["POST"])
def api_draft_reply():
    """Compose (but never send) a professional reply to an email."""
    if not is_authenticated():
        return jsonify({"error": "Gmail not connected"}), 400
    d = request.get_json(force=True)
    email_id = d.get("email_id")
    if not email_id:
        return jsonify({"error": "email_id required"}), 400
    email = get_email_by_id(email_id)
    if "error" in email:
        return jsonify({"error": email["error"]}), 502
    draft = ai.draft_reply(email)
    return jsonify({
        "draft": draft,
        "subject": email.get("subject", ""),
        "to": email.get("from", ""),
    })


# ── ASFA: trading-bot status ──────────────────────────────────────────────────

@app.route("/api/asfa/bot-status")
def api_bot_status():
    """Live trading snapshot for the briefing card. Always returns dashboard
    links; adds live stats when the stock-scanner app is reachable."""
    return jsonify(get_trading_activity())


@app.route("/api/calendar")
def api_calendar():
    if not is_authenticated():
        return jsonify({"connected": False, "today": [], "tomorrow": []})
    return jsonify({
        "connected": True,
        "today": get_todays_events(),
        "tomorrow": get_tomorrow_events(),
    })


@app.route("/api/calendar", methods=["POST"])
def api_add_event():
    d = request.get_json(force=True)
    result = add_event(d["title"], d["start"], d["end"],
                       d.get("description", ""), d.get("location", ""))
    status = 400 if "error" in result else 200
    return jsonify(result), status


# Canonical callback path is /auth/google/callback. This MUST match exactly
# (scheme, host, path, no trailing slash) what's set in BOTH the Railway
# GOOGLE_REDIRECT_URI env var AND the Google Cloud Console "Authorized redirect
# URIs". The default below is the production URL.
_REDIRECT_URI = os.environ.get(
    "GOOGLE_REDIRECT_URI",
    "https://asfa-production.up.railway.app/auth/google/callback",
)


@app.route("/auth/google")
def auth_google():
    logger.info("OAuth start — redirect_uri=%s", _REDIRECT_URI)
    flow = get_flow(_REDIRECT_URI)
    auth_url, state = flow.authorization_url(
        access_type="offline", prompt="consent", include_granted_scopes="true")
    session["oauth_state"] = state
    return redirect(auth_url)


# Primary callback + backward-compatible alias for the old /oauth/callback path.
@app.route("/auth/google/callback")
@app.route("/oauth/callback")
def oauth_callback():
    # Validate the OAuth state to prevent CSRF / authorization-code injection:
    # the `state` Google returns must match the one we stored at /auth/google.
    expected = session.pop("oauth_state", None)
    returned = request.args.get("state")
    if not expected or not returned or not hmac.compare_digest(returned, expected):
        logger.warning("OAuth callback rejected: state mismatch.")
        return "Invalid OAuth state.", 400
    # Use the SAME configured redirect_uri that auth_google sent to Google — it
    # must match exactly at token exchange. (request.base_url can arrive as http
    # behind Railway's TLS proxy and would mismatch the https URI.)
    flow = get_flow(_REDIRECT_URI)
    # Behind the proxy the inbound URL may be http; force https so the `code`
    # exchange's redirect_uri comparison lines up with what Google issued.
    auth_response = request.url.replace("http://", "https://", 1)
    try:
        flow.fetch_token(authorization_response=auth_response)
        save_credentials(flow.credentials)
    except Exception as e:
        logger.error("OAuth callback failed (redirect_uri=%s): %s", _REDIRECT_URI, e)
        return f"OAuth error: {e}", 400
    logger.info("OAuth success — credentials saved.")
    return redirect("/")


@app.route("/auth/status")
def auth_status():
    return jsonify({"google_connected": is_authenticated()})


# ── Spotify OAuth + playback ───────────────────────────────────────────────────

@app.route("/auth/spotify")
def auth_spotify():
    if not spotify.is_configured():
        return "Spotify is not configured on the server.", 400
    state = base64.urlsafe_b64encode(os.urandom(16)).decode()
    session["spotify_oauth_state"] = state
    return redirect(spotify.get_auth_url(state))


@app.route("/auth/spotify/callback")
def auth_spotify_callback():
    if request.args.get("error"):
        return redirect("/")
    state = request.args.get("state")
    if not state or state != session.get("spotify_oauth_state"):
        return "Invalid OAuth state.", 400
    code = request.args.get("code")
    if not code or not spotify.exchange_code(code):
        return "Spotify authorization failed.", 400
    logger.info("Spotify connected.")
    return redirect("/")


@app.route("/auth/spotify/disconnect", methods=["POST"])
def auth_spotify_disconnect():
    spotify.disconnect()
    return jsonify({"ok": True})


@app.route("/api/asfa/spotify/status")
def api_spotify_status():
    """Connection + current-playback snapshot for the dashboard indicator."""
    return jsonify(spotify.current_playback())


@app.route("/api/asfa/spotify/play", methods=["POST"])
def api_spotify_play():
    """Resume playback on the user's active/default device. POST-only so the
    global CSRF gate covers this external action. Always 200 so the frontend can
    surface the friendly message regardless of outcome."""
    return jsonify(spotify.resume_playback())


@app.route("/api/asfa/spotify/focus", methods=["POST"])
def api_spotify_focus():
    """Start a mood playlist by search query (Think Mode ambient / Lock In
    focus). POST-only so the global CSRF gate covers this external action.
    `q` may arrive as a query param or JSON body."""
    body = request.get_json(silent=True) or {}
    query = request.args.get("q") or body.get("q") or "deep focus"
    return jsonify(spotify.play_query(query))


# ── Focus: "What now?" line + Lock In sessions ─────────────────────────────────

@app.route("/api/asfa/focus-line")
def api_focus_line():
    """One prioritised sentence for the top of the dashboard.
    Priority: supplements (past 9am) > unreplied emails > water > all clear."""
    text, urgent = None, False

    # 1. Supplements not logged once it's past 09:00 local.
    if datetime.now().hour >= 9:
        try:
            if db.count_supplements_today(_today()) < len(db.SUPPLEMENTS):
                text, urgent = "You haven't logged your supplements yet.", True
        except Exception:
            pass

    # 2. Unread emails waiting on a reply.
    if not text and is_authenticated():
        try:
            emails = [e for e in get_unread_emails() if "error" not in e]
            n = len(emails)
            if n > 0:
                text = f"{n} email{'s' if n != 1 else ''} waiting on your reply."
                urgent = n >= 3
        except Exception:
            pass

    # 3. No water logged today. Read straight from the DB so logging via
    #    /api/asfa/water-intake is reflected immediately (no stale habits row).
    if not text:
        try:
            if db.get_water_logged(_today()) <= 0:
                text = "You haven't logged any water today."
        except Exception:
            pass

    # 4. Nothing pressing.
    if not text:
        text = "All clear. Nice work."

    return jsonify({"text": text, "urgent": urgent})


# ── Trading systems health + validation countdown ─────────────────────────────

@app.route("/api/asfa/bots-health")
def api_bots_health():
    """Per-bot alive/status/last-signal (cached ~60s server-side)."""
    return jsonify(get_bots_health())


# ── System monitoring (public health probe) ────────────────────────────────────

# Public health probes fan out to synchronous subsystem checks (monitor probes,
# Polygon.io, DB pings). Uptime pollers can hammer these several times a second;
# with only 8 gunicorn threads that starves the pool. Cache the computed result
# for 5s behind a lock so a burst of probes collapses to one real check.
_HEALTH_CACHE_TTL = 5.0
_SYSTEM_HEALTH_CACHE = {"ts": 0.0, "health": None}
_SYSTEM_HEALTH_LOCK = threading.Lock()
_MC_HEALTH_CACHE = {"ts": 0.0, "data": None}
_MC_HEALTH_LOCK = threading.Lock()


@app.route("/api/system/health", methods=["GET"])
def api_system_health():
    """Probe-safe health check. Public (in _PUBLIC_ENDPOINTS) so Railway can
    hit it without a session, so it returns ONLY coarse statuses — no error
    strings, file paths, job names, agent internals, or integration/env
    details (those leaked here before; they now live on the auth-gated /full
    variant below). Still pushes a Telegram alert if state is critical.

    Result cached 5s (see _HEALTH_CACHE_TTL) to protect the thread pool from
    repeated probes; the alert only fires on a fresh (uncached) computation."""
    from services import monitor
    with _SYSTEM_HEALTH_LOCK:
        if (time.time() - _SYSTEM_HEALTH_CACHE["ts"] >= _HEALTH_CACHE_TTL
                or _SYSTEM_HEALTH_CACHE["health"] is None):
            health = monitor.get_system_health()
            monitor.alert_if_critical(health)
            _SYSTEM_HEALTH_CACHE["health"] = health
            _SYSTEM_HEALTH_CACHE["ts"] = time.time()
        health = _SYSTEM_HEALTH_CACHE["health"]
    return jsonify({
        "status": health.get("status"),
        "db": (health.get("database") or {}).get("status"),
        "backup": (health.get("backups") or {}).get("status"),
    })


@app.route("/api/system/health/full", methods=["GET"])
def api_system_health_full():
    """Full per-subsystem health detail for the System screen. Auth-gated
    (NOT in _PUBLIC_ENDPOINTS) — this payload includes exception strings,
    scheduler job ids and integration configuration state."""
    from services import monitor
    return jsonify(monitor.get_system_health())


# ── Database backup (manual trigger) ───────────────────────────────────────────

@app.route("/api/asfa/backup/run-now", methods=["POST"])
def api_backup_run_now():
    """Manually trigger a production DB backup. Auth-required (not in
    _PUBLIC_ENDPOINTS). No-op on local SQLite; dumps + pushes on Railway/Postgres."""
    from services.backup import run_backup
    started = datetime.now()
    res = run_backup()
    # Phase 3: record the manual backup in the audit trail + error budget.
    try:
        dur_ms = int((datetime.now() - started).total_seconds() * 1000)
        ok = bool(res.get("ok"))
        db.log_audit("backup", "run_now", "success" if ok else "failure",
                     reason="manual backup trigger",
                     details=res, duration_ms=dur_ms)
        db.update_error_budget("backup", ok)
        # Phase 4: energy economy — reward a clean backup, penalise a failure.
        db.update_energy("backup", 5 if ok else -10)
    except Exception as e:
        logger.error("backup audit log failed: %s", e)
    return jsonify(res), (200 if res.get("ok") else 500)


# ── Obsidian sync (local markdown daily logs) ──────────────────────────────────

@app.route("/api/asfa/obsidian/sync-now", methods=["POST"])
def api_obsidian_sync():
    """Write the full ASFA vault tree to OBSIDIAN_VAULT_PATH. POST-only so the
    global CSRF gate covers this filesystem side effect. Only writes when ASFA
    runs on a machine with that local folder (i.e. the Mac, not Railway)."""
    result = sync_to_obsidian()
    result.setdefault("vault", OBSIDIAN_VAULT_PATH)
    return jsonify(result)


@app.route("/api/asfa/obsidian/open", methods=["POST"])
def api_obsidian_open():
    """Open the Obsidian vault in the desktop app. macOS/local only — fails
    gracefully on cloud (Railway) where there's no GUI / `open` binary."""
    import shutil
    import subprocess
    if not shutil.which("open"):
        return jsonify({"status": "error",
                        "message": "Open the vault from your Mac — no GUI here."}), 200
    try:
        subprocess.Popen(["open", "-a", "Obsidian", OBSIDIAN_VAULT_PATH])
        return jsonify({"status": "opened", "vault": OBSIDIAN_VAULT_PATH})
    except Exception as e:
        return jsonify({"status": "error", "error": str(e)[:120]}), 200


# Forward-validation window for both bots. Configurable; default targets the
# ~6-week (42-day) mark from mid-June 2026.
VALIDATION_START_DATE = os.environ.get("VALIDATION_START_DATE", "2026-06-16")
VALIDATION_DAYS = 42


@app.route("/api/asfa/validation")
def api_validation():
    try:
        start = datetime.strptime(VALIDATION_START_DATE, "%Y-%m-%d").date()
    except ValueError:
        start = datetime(2026, 6, 16).date()
    total = VALIDATION_DAYS
    today = datetime.now().date()
    raw_day = (today - start).days + 1          # day 1 on the start date itself
    complete = raw_day > total
    day = max(0, min(raw_day, total))
    pct = round((day / total) * 100) if total else 0
    return jsonify({
        "start": start.isoformat(),
        "end": (start + timedelta(days=total)).isoformat(),
        "day": day,
        "total": total,
        "pct": max(0, min(100, pct)),
        "complete": complete,
        "not_started": raw_day < 1,
    })


@app.route("/api/asfa/focus/today")
def api_focus_today():
    return jsonify({"focus_seconds_today": db.get_focus_seconds_today(_today())})


@app.route("/api/asfa/focus/session", methods=["POST"])
def api_focus_session():
    """Log a completed Lock In session. Body: {duration_seconds}. The server
    timestamps it (now - duration → now) so the day-rollover stays consistent."""
    d = request.get_json(force=True) or {}
    try:
        dur = int(d.get("duration_seconds", 0))
    except (TypeError, ValueError):
        dur = 0
    if dur > 0:
        ended = datetime.now()
        started = ended - timedelta(seconds=dur)
        db.log_focus_session(started.isoformat(), ended.isoformat(), dur)
    return jsonify({"ok": True, "focus_seconds_today": db.get_focus_seconds_today(_today())})


# ── Reflections, goals, memory ─────────────────────────────────────────────────

@app.route("/api/reflection", methods=["GET", "POST"])
def api_reflection():
    if request.method == "POST":
        d = request.get_json(force=True)
        db.save_reflection(_today(), int(d.get("score", 5)), d.get("content", ""))
        return jsonify({"ok": True})
    return jsonify(db.get_reflections(7))


@app.route("/api/goals", methods=["GET", "POST"])
def api_goals():
    if request.method == "POST":
        d = request.get_json(force=True)
        db.add_goal(d["title"], d.get("target", ""))
        return jsonify({"ok": True})
    return jsonify(db.get_goals())


@app.route("/api/goals/<int:goal_id>", methods=["PATCH"])
def api_update_goal(goal_id):
    progress = int(request.get_json(force=True).get("progress", 0))
    db.update_goal_progress(goal_id, max(0, min(100, progress)))
    return jsonify({"ok": True})


@app.route("/api/memories", methods=["GET", "POST"])
def api_memories():
    if request.method == "POST":
        db.save_memory(request.get_json(force=True)["content"])
        return jsonify({"ok": True})
    return jsonify(db.get_memories(20))


@app.route("/api/notes", methods=["POST"])
def api_notes():
    db.save_voice_note(request.get_json(force=True)["content"])
    return jsonify({"ok": True})


# ── Supplements ────────────────────────────────────────────────────────────────

def _supplements_status():
    taken = db.get_supplements_today(_today())
    items = [{"name": key, "label": label, "taken": key in taken, "taken_at": taken.get(key)}
             for key, label in db.SUPPLEMENTS]
    streak = 0
    try:
        streak = db.get_supplements_streak()
    except Exception:
        pass
    # Count only supplements still on the canonical list: a retired one (omega-3)
    # may already be logged for today, and counting it would show "3 of 2".
    taken_count = sum(1 for key, _ in db.SUPPLEMENTS if key in taken)
    return {"items": items, "taken_count": taken_count, "total": len(db.SUPPLEMENTS),
            "streak": streak}


@app.route("/api/supplements", methods=["GET", "POST"])
def api_supplements():
    """GET → today's checklist status. POST {name, taken} → log/undo a supplement.
    Naturally resets each day since status is filtered by today's date."""
    if request.method == "POST":
        d = request.get_json(force=True) or {}
        name = (d.get("name") or "").lower()
        if name not in {k for k, _ in db.SUPPLEMENTS}:
            return jsonify({"error": "unknown supplement",
                            "valid": [k for k, _ in db.SUPPLEMENTS]}), 400
        if d.get("taken", True):
            # One log per supplement per day.
            if name not in db.get_supplements_today(_today()):
                db.log_supplement(name)
        else:
            db.remove_supplement_today(name, _today())
    return jsonify(_supplements_status())


# ── Weekly review ──────────────────────────────────────────────────────────────

@app.route("/api/review")
def api_review():
    cached = db.kv_get("weekly_review")
    if cached and request.args.get("refresh") != "1":
        return jsonify(json.loads(cached))
    review = ai.generate_weekly_review()
    payload = {"date": _today(), "content": review}
    db.kv_set("weekly_review", json.dumps(payload))
    return jsonify(payload)


# ── Photo logging (vision) ─────────────────────────────────────────────────────

@app.route("/api/photo", methods=["POST"])
def api_photo():
    if "photo" in request.files:
        f = request.files["photo"]
        mime = f.mimetype or "image/jpeg"
        b64 = base64.standard_b64encode(f.read()).decode()
    else:
        d = request.get_json(force=True)
        b64 = d.get("image", "")
        mime = d.get("mime_type", "image/jpeg")
    if not b64:
        return jsonify({"error": "no image"}), 400
    analysis = ai.analyse_photo(b64, mime)
    return jsonify({"analysis": analysis})


@app.route("/api/photo/confirm", methods=["POST"])
def api_photo_confirm():
    d = request.get_json(force=True)
    kind = d.get("type")
    if kind == "receipt" and d.get("amount"):
        db.log_spend(_today(), float(d["amount"]), d.get("category", "other"), d.get("note", "from photo"))
        return jsonify({"ok": True, "message": f"Logged £{float(d['amount']):.2f} spend."})
    if kind == "meal":
        db.save_voice_note(f"Meal photo: {d.get('note', '')}")
        return jsonify({"ok": True, "message": "Meal noted."})
    return jsonify({"error": "unknown type"}), 400


# ── Notifications ──────────────────────────────────────────────────────────────

@app.route("/api/notifications")
def api_notifications():
    notifications = db.get_notifications(15)
    unread = len([n for n in notifications if not n["is_read"]])
    return jsonify({"notifications": notifications, "unread": unread})


@app.route("/api/notifications/read", methods=["POST"])
def api_notifications_read():
    db.mark_notifications_read()
    return jsonify({"ok": True})


# ── Mission Control — gamified AI-agent ecosystem ──────────────────────────────

# Tier 3 Part 4 — live agent movement. The Phaser roster (13 persona agents) and
# the audit-log job agents are two separate namespaces; only these four personas
# have a genuinely role-aligned background job that writes to the audit log, so
# only they get live, audit-driven movement. No invented correspondences — every
# other persona keeps its existing status-based movement. (See FLAGGED note.)
_MC_AUDIT_BRIDGE = {
    "quant": "quant_bot",    # trading — quant_bot polls bot trades
    "sentinel": "sentinel",  # security / monitoring (same id in both namespaces)
    "oracle": "scout",       # research / scanning / job hunting
    "warden": "health",      # uptime / endpoint monitoring
}
_MC_ACTIVITY_WINDOW_MIN = 10  # an audit entry newer than this ⇒ agent is "working"


def _mc_activity() -> dict:
    """Per-persona live-work state derived from recent audit activity, keyed by
    ROSTER id so the map can consume it directly. Only bridged personas appear;
    the client maps the returned `action` to a room."""
    recent = db.get_recent_audit_activity(_MC_ACTIVITY_WINDOW_MIN)
    out = {}
    for roster_id, audit_id in _MC_AUDIT_BRIDGE.items():
        info = recent.get(audit_id)
        if info:
            out[roster_id] = {"working": True, "action": info["action"],
                              "minutes_ago": info["minutes_ago"], "audit_agent": audit_id}
    return out


def _mc_live_data() -> dict:
    """Real ASFA data surfaced on the Mission Control dashboard. Every source is
    best-effort; the last good trading P&L is cached so the panel still shows a
    value when the scanner is unreachable."""
    today = _today()

    # Water today
    water_ml = 0
    try:
        habits = db.get_habits(1)
        today_h = next((h for h in habits if h["date"] == today), {})
        water_ml = int(today_h.get("water_ml") or 0)
    except Exception as e:
        logger.warning("mc live water failed: %s", e)

    # Supplements
    supp_taken, supp_total = 0, len(db.SUPPLEMENTS)
    try:
        supp_taken = db.count_supplements_today(today)
    except Exception as e:
        logger.warning("mc live supplements failed: %s", e)

    # Trading P&L (live, with last-cached fallback)
    trading = {"online": False, "pnl": None, "pnl_pct": None, "equity": None,
               "signals": 0, "cached": False}
    try:
        activity = get_trading_activity()
        portfolio = (activity or {}).get("portfolio") or {}
        if activity.get("online") and portfolio:
            trading.update(
                online=True,
                pnl=portfolio.get("total_pnl"),
                pnl_pct=portfolio.get("total_pnl_pct"),
                equity=portfolio.get("equity"),
                signals=1 if activity.get("latest_signal") else 0,
            )
            db.kv_set("mc_last_trading", json.dumps({
                "pnl": trading["pnl"], "pnl_pct": trading["pnl_pct"],
                "equity": trading["equity"], "signals": trading["signals"],
            }))
        else:
            raise ValueError("trading offline")
    except Exception:
        cached = db.kv_get("mc_last_trading")
        if cached:
            try:
                c = json.loads(cached)
                trading.update(pnl=c.get("pnl"), pnl_pct=c.get("pnl_pct"),
                               equity=c.get("equity"), signals=c.get("signals", 0),
                               cached=True)
            except (TypeError, ValueError):
                pass

    return {
        "water_ml": water_ml,
        "water_target": 2000,
        "supplements_taken": supp_taken,
        "supplements_total": supp_total,
        "trading": trading,
        "uptime": "ONLINE",
        "time": datetime.now().isoformat(),
    }


def _mc_alerts(agents: list, live: dict) -> list:
    """Up to 3 attention items pulled from real ASFA state + agent readiness."""
    alerts = []
    if live["supplements_taken"] < live["supplements_total"]:
        alerts.append({"level": "warn", "text": "Supplements not logged today"})
    if live["water_ml"] < 500:
        alerts.append({"level": "warn", "text": "Water intake low — log some water"})
    # Any agent within 10% of its next level → ready to level up.
    for a in agents:
        if a["status"] == "locked":
            continue
        xp_max = a.get("xp_max") or 1
        if xp_max and a["xp"] >= 0.9 * xp_max:
            alerts.append({"level": "info", "text": f"{a['name']} ready to level up"})
            break
    # Trading/deployment health — surfaced as a deployment issue when offline.
    if not live["trading"]["online"]:
        alerts.append({"level": "crit", "text": "Railway deployment issue detected"})
    return alerts[:3]


@app.route("/mission-control")
def mission_control():
    return render_template("mission_control.html", active="mission")


@app.route("/api/mission-control/health")
def mission_control_health():
    """System health for the Mission Control facility view.

    power        — static placeholder, always OK for now.
    connectivity — OK if Polygon.io marketstatus returns 200; WARN if reachable
                   but non-200 (e.g. missing/invalid key, rate-limited); FAIL on
                   network error or if the database probe fails.
    security     — CRIT if any critical Sentinel alert in the last 24h, WARN if
                   only warnings, else OK.
    """
    # Probe results are cached 5s (see _HEALTH_CACHE_TTL) so repeated facility-view
    # polls don't each fan out to Polygon + DB and starve the thread pool. The
    # cached data is auth-independent; the per-request payload below still gates
    # the details block on the session.
    with _MC_HEALTH_LOCK:
        if (time.time() - _MC_HEALTH_CACHE["ts"] >= _HEALTH_CACHE_TTL
                or _MC_HEALTH_CACHE["data"] is None):
            _MC_HEALTH_CACHE["data"] = _mc_health_probe()
            _MC_HEALTH_CACHE["ts"] = time.time()
        data = _MC_HEALTH_CACHE["data"]

    # Public endpoint (unauthenticated health checks): expose only the coarse
    # per-pillar statuses. The details block (probe internals, alert counts)
    # is included for logged-in sessions only.
    payload = {"power": "OK", "connectivity": data["connectivity"],
               "security": data["security"]}
    if session.get("authed"):
        payload["details"] = data["details"]
    return jsonify(payload)


def _mc_health_probe():
    """Run the Mission Control health probes (DB ping, Polygon connectivity,
    Sentinel alert scan) and return the auth-independent computed values. Kept
    separate from the route so the result can be cached (see mission_control_health)."""
    details = {
        "polygon_api": "FAIL",
        "database": "FAIL",
        "sentinel_alerts": 0,
        "sentinel_critical": False,
    }

    # Database — SELECT 1
    db_ok = db.ping()
    details["database"] = "OK" if db_ok else "FAIL"

    # Connectivity — probe Polygon.io marketstatus
    connectivity = "FAIL"
    try:
        poly_key = os.environ.get("POLYGON_API_KEY", "")
        resp = requests.get(
            "https://api.polygon.io/v1/marketstatus/now",
            params={"apiKey": poly_key} if poly_key else None,
            timeout=5,
        )
        if resp.status_code == 200:
            details["polygon_api"] = "OK"
            connectivity = "OK"
        else:
            # Reached Polygon but the call didn't succeed (auth/rate-limit/etc.)
            details["polygon_api"] = "FAIL"
            connectivity = "WARN"
    except requests.RequestException as e:
        logger.warning("Polygon connectivity check failed: %s", e)
        details["polygon_api"] = "FAIL"
        connectivity = "FAIL"

    # A dead database means we can't trust connectivity either.
    if not db_ok:
        connectivity = "FAIL"

    # Security — recent Sentinel alerts
    security = "OK"
    if db_ok:
        try:
            alerts = db.count_recent_alerts(hours=24)
            details["sentinel_alerts"] = alerts["critical"] + alerts["warning"]
            if alerts["critical"] > 0:
                security = "CRIT"
                details["sentinel_critical"] = True
            elif alerts["warning"] > 0:
                security = "WARN"
        except Exception as e:
            logger.warning("Sentinel alert check failed: %s", e)

    return {"connectivity": connectivity, "security": security, "details": details}


@app.route("/api/agents")
def api_agents():
    agents = db.get_agents()
    live = _mc_live_data()
    return jsonify({
        "agents": agents,
        "live": live,
        "alerts": _mc_alerts(agents, live),
        "activity": _mc_activity(),   # Tier 3 Part 4 — live audit-driven movement
    })


@app.route("/api/agents/<agent_id>/xp", methods=["POST"])
def api_agent_xp(agent_id):
    d = request.get_json(force=True) or {}
    try:
        amount = int(d.get("amount", 50))
    except (TypeError, ValueError):
        return jsonify({"error": "amount must be an integer"}), 400
    message = d.get("message") or f"+{amount} XP awarded"
    result = db.award_agent_xp(agent_id, amount, message)
    if "error" in result:
        return jsonify(result), 404
    return jsonify(result)


@app.route("/api/agents/<agent_id>/status", methods=["POST"])
def api_agent_status(agent_id):
    """Toggle active⇄idle, or set an explicit status when one is provided."""
    d = request.get_json(silent=True) or {}
    status = d.get("status")
    if status in ("active", "idle", "locked"):
        agent = db.set_agent_status(agent_id, status)
    else:
        agent = db.toggle_agent_status(agent_id)
    if not agent or "error" in (agent or {}):
        return jsonify({"error": "unknown agent"}), 404
    return jsonify(agent)


@app.route("/api/agents/<agent_id>/log", methods=["GET", "POST"])
def api_agent_log(agent_id):
    if request.method == "POST":
        d = request.get_json(force=True) or {}
        message = (d.get("message") or "").strip()
        if not message:
            return jsonify({"error": "message required"}), 400
        xp_earned = 0
        try:
            xp_earned = int(d.get("xp_earned", 0))
        except (TypeError, ValueError):
            xp_earned = 0
        db.add_agent_log(agent_id, message, xp_earned)
        return jsonify({"ok": True, "log": db.get_agent_log(agent_id, 20)})
    return jsonify(db.get_agent_log(agent_id, 20))


# ── Phase 4: agent intelligence (heartbeat, diaries, energy) ───────────────────

@app.route("/api/agents/status")
def api_agents_status():
    """Heartbeat results for all agents (status, energy, budget health)."""
    from services.heartbeat import run_heartbeat
    return jsonify(run_heartbeat())


@app.route("/api/agents/energy")
def api_agents_energy():
    """Energy levels for all agents: [{agent_id, energy, last_updated}, ...]."""
    return jsonify(db.get_all_energy())


@app.route("/api/agents/diary/generate-all", methods=["POST"])
def api_agents_diary_generate_all():
    """Trigger diary generation for all 13 agents (uses the Claude API)."""
    from services.agent_intelligence import generate_all_diaries
    return jsonify(generate_all_diaries())


@app.route("/api/agents/<agent_id>/diary")
def api_agent_diary(agent_id):
    """Most recent reflective diary entry for an agent."""
    reflections = db.get_agent_reflections(agent_id, period="daily", limit=1)
    if not reflections:
        return jsonify({"error": "no diary entry yet", "agent_id": agent_id}), 404
    r = reflections[0]
    stats = r.get("stats")
    if isinstance(stats, str):
        try:
            stats = json.loads(stats)
        except (TypeError, ValueError):
            pass
    return jsonify({
        "agent_id": agent_id,
        "summary": r.get("summary"),
        "stats": stats,
        "created_at": r.get("created_at"),
    })


@app.route("/api/agents/<agent_id>/detail")
def api_agent_detail(agent_id):
    """Live click-panel data for a Mission Control agent (Tier 3 Part 4): current
    energy, its last diary line, and the last 5 audit rows. Resolves through the
    audit bridge so a persona surfaces its background job's real telemetry."""
    audit_id = _MC_AUDIT_BRIDGE.get(agent_id, agent_id)
    energy = db.get_energy(audit_id) or db.get_energy(agent_id)
    diary = (db.get_agent_reflections(audit_id, period="daily", limit=1)
             or db.get_agent_reflections(agent_id, period="daily", limit=1))
    diary_line = diary[0].get("summary") if diary else None
    audit = [
        {"action": r.get("action"), "outcome": r.get("outcome"),
         "created_at": r.get("created_at"), "details": r.get("details")}
        for r in db.get_audit_log(audit_id, limit=5)
    ]
    return jsonify({
        "agent_id": agent_id,
        "audit_agent": audit_id,
        "energy": (energy.get("energy") if energy else None),
        "diary_line": diary_line,
        "audit": audit,
    })


@app.route("/api/agents/<agent_id>/access")
def api_agent_access(agent_id):
    """Approval plane: the per-agent skill allowlist for the click-panel badges.
    404 for an unknown agent (same precedent as the other agent routes)."""
    if not db.get_agent(agent_id):
        return jsonify({"error": "unknown agent"}), 404
    return jsonify({"agent_id": agent_id, "rules": db.get_access_rules(agent_id)})


@app.route("/api/agents/<agent_id>/activity")
def api_agent_activity(agent_id):
    """Approval plane: the agent's recent plan-execution feed (last 20, newest
    first), shaped as {action, details, timestamp, status}."""
    if not db.get_agent(agent_id):
        return jsonify({"error": "unknown agent"}), 404
    rows = db.get_agent_activity(agent_id, 20)
    activity = [{"action": r["skill_name"], "details": r["input_params"],
                 "timestamp": r["created_at"], "status": r["status"]}
                for r in rows]
    return jsonify({"agent_id": agent_id, "activity": activity})


@app.route("/api/agents/<agent_id>/diary/generate", methods=["POST"])
def api_agent_diary_generate(agent_id):
    """Trigger immediate diary generation for one agent (uses the Claude API)."""
    from services.agent_intelligence import generate_diary_entry
    result = generate_diary_entry(agent_id)
    return jsonify(result), (200 if result.get("ok") else 500)


@app.route("/api/battles", methods=["POST"])
def api_battles():
    d = request.get_json(force=True) or {}
    a1, a2 = d.get("agent1_id"), d.get("agent2_id")
    winner = d.get("winner_id")
    topic = (d.get("topic") or "head-to-head").strip()
    if not a1 or not a2 or not winner:
        return jsonify({"error": "agent1_id, agent2_id and winner_id required"}), 400
    if winner not in (a1, a2):
        return jsonify({"error": "winner must be one of the two combatants"}), 400
    return jsonify(db.create_battle(a1, a2, topic, winner))


@app.route("/api/missions/today")
def api_missions_today():
    return jsonify(db.get_today_missions())


@app.route("/api/missions/<int:mission_id>/complete", methods=["POST"])
def api_mission_complete(mission_id):
    result = db.complete_mission(mission_id)
    if "error" in result:
        return jsonify(result), 404
    return jsonify(result)


# ── Scout — part-time job hunter ───────────────────────────────────────────────

@app.route("/scout")
def scout_page():
    return render_template("scout.html")


# ── Scout: the apprenticeship hub (Find roles / Upcoming / Tracker / Alerts) ──

@app.route("/scout/roles")
def scout_roles_page():
    """The four-screen hub. Tabs switch client-side off the URL hash, so each
    screen is linkable without a round trip on a phone."""
    return render_template("scout_roles.html")


def _roles_filters_from_request() -> dict:
    """Filters off the query string. Unknown values are ignored, never fatal."""
    args = request.args
    out = {}
    if args.get("q"):
        out["q"] = args.get("q", "")[:120]
    if args.get("level"):
        out["level"] = args.get("level")
    if args.get("source"):
        out["source"] = args.get("source")
    if args.get("location"):
        out["location"] = args.get("location", "")[:120]
    for flag in ("watchlist_only", "hide_closed", "new_only"):
        if args.get(flag) in ("1", "true", "yes", "on"):
            out[flag] = True
    return out


@app.route("/api/scout/roles")
def api_scout_roles():
    from services import scout_roles
    # `visit=1` is sent once by the page load. A plain refresh of the list must
    # not keep resetting the "new since your last visit" line.
    mark = request.args.get("visit") in ("1", "true", "yes")
    return jsonify(scout_roles.roles_view(
        _roles_filters_from_request(),
        sort=request.args.get("sort", "recent"),
        mark_visited=mark))


@app.route("/api/scout/roles/<path:ref>")
def api_scout_role_detail(ref):
    from services import scout_detail, scout_roles
    rows = [r for r in db.get_apprenticeship_rows()
            if (r.get("external_ref") or "") == ref]
    if not rows:
        return jsonify({"error": "not found"}), 404
    detail = db.get_scout_job_detail(ref) or {}
    card = scout_roles.to_card(rows[0], db.scout_last_visited(), detail,
                               watchlist=scout_roles.watchlist_terms())
    card["stages"] = [{"key": k, "label": db.scout_stage_label(k)}
                      for k in db.SCOUT_STAGES]
    card["auto_stage"] = db.SCOUT_AUTO_STAGE
    return jsonify(card)


@app.route("/api/scout/roles/<path:ref>/stage", methods=["POST"])
def api_scout_role_stage(ref):
    """Set the stage for a listing, writing into Scout's own pipeline.

    One source of truth: this is the same scout_pipeline the Tracker board
    reads, not a second store beside it.
    """
    payload = request.get_json(silent=True) or {}
    stage = (payload.get("stage") or "").strip()
    if stage and stage not in db.SCOUT_ALL_STAGES:
        return jsonify({"error": f"stage must be one of "
                                 f"{', '.join(db.SCOUT_STAGES)}"}), 400
    rows = [r for r in db.get_apprenticeship_rows()
            if (r.get("external_ref") or "") == ref]
    if not rows:
        return jsonify({"error": "not found"}), 404
    row = rows[0]
    ok = db.upsert_scout_pipeline_for_listing(
        job_title=row.get("title") or "",
        company=row.get("employer_name_raw") or row.get("company") or "",
        job_url=row.get("url") or "",
        location=row.get("location") or "",
        stage=stage or db.SCOUT_AUTO_STAGE,
        source=row.get("source") or "gov_uk")
    return jsonify({"ok": bool(ok), "ref": ref, "stage": stage})


@app.route("/api/scout/roles/<path:ref>/detail", methods=["POST"])
@limiter.limit("20 per minute")
def api_scout_role_detail_fetch(ref):
    """Fetch this one listing's detail page, under the approved conditions.

    Every condition is enforced inside services.scout_detail.fetch_one, which
    shares its eligibility clause and its 24-hour cache check with the
    scheduled batch — so the button is not a looser door than the job. Rate
    limited because a human holding it down is still traffic gov.uk sees.
    """
    from services import scout_detail
    return jsonify(scout_detail.fetch_one(ref))


@app.route("/api/scout/excluded")
def api_scout_excluded():
    """The audit view: everything the relevance filter dropped, with reasons."""
    from services import scout_config
    return jsonify({
        "counts": db.count_scout_exclusions(listing_type="apprenticeship"),
        "listings": db.get_scout_exclusions(limit=500,
                                            listing_type="apprenticeship"),
        "allowed": scout_config.allowed_overrides(),
    })


@app.route("/api/scout/excluded/allow", methods=["POST"])
def api_scout_excluded_allow():
    """"Never exclude this standard" / "...this employer" — writes the config.

    Appends to config/scout_filters.json rather than editing Python, which is
    what makes the filter lists tunable without a deploy.
    """
    from services import scout_config
    payload = request.get_json(silent=True) or {}
    kind = (payload.get("kind") or "").strip()
    value = (payload.get("value") or "").strip()
    if kind not in ("standard", "employer") or not value:
        return jsonify({"error": "kind must be standard|employer "
                                 "with a value"}), 400
    try:
        added = scout_config.allow_forever(kind, value)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        logger.error("scout allow_forever failed: %s", e)
        return jsonify({"error": "could not store that correction"}), 500
    return jsonify({"ok": True, "kind": kind, "value": value, "added": added,
                    "allowed": scout_config.allowed_overrides()})


@app.route("/api/scout/excluded/allow/<int:override_id>", methods=["DELETE"])
def api_scout_excluded_undo(override_id):
    """Undo one stored correction.

    The corrections live in the database so they survive a Railway deploy; the
    file they replaced was at least hand-editable, so moving them has to bring
    a way back with it.
    """
    from services import scout_config
    ok = scout_config.undo_override(override_id)
    return jsonify({"ok": ok, "allowed": scout_config.allowed_overrides()}), \
        (200 if ok else 404)


@app.route("/api/scout/tracker")
def api_scout_tracker():
    """The board: programmes AND tracked listings, by stage.

    Both kinds belong here. A programme is a scheme the user follows whether or
    not a vacancy is live; a listing is a role they moved off Find roles. They
    write to different tables (`scout_programmes` and `scout_pipeline`) but they
    are the same question — what have I got going — so one board shows both, and
    the card says which it is.
    """
    by_stage = {}
    not_started = []

    def bucket(entry):
        stage = entry.get("stage") or ""
        if stage:
            by_stage.setdefault(stage, []).append(entry)
        else:
            not_started.append(entry)

    for row in db.get_scout_programmes():
        bucket({
            "id": row["id"], "kind": "programme",
            "company": row.get("company") or "",
            "title": row.get("programme") or "",
            "stage": row.get("stage") or "",
            "next_step": row.get("next_step") or "",
            "next_step_date": row.get("next_step_date") or "",
            "deadline": row.get("deadline") or "",
            "link": row.get("link") or row.get("official_link") or "",
            "cloud_sec_fit": row.get("cloud_sec_fit") or "",
            "level": row.get("level") or "",
        })

    # Listings the user has MOVED. Rows still at the auto stage are Scout's
    # backfill, not a decision, so they stay on Find roles and off the board —
    # otherwise every scraped listing would land here on the first scan.
    for row in db.get_scout_pipeline():
        stage = row.get("stage") or ""
        if stage in (db.SCOUT_AUTO_STAGE, ""):
            continue
        bucket({
            "id": row["id"], "kind": "listing",
            "company": row.get("company") or "",
            "title": row.get("job_title") or "",
            "stage": stage,
            "next_step": "", "next_step_date": "",
            # A pipeline row records when you APPLIED, not when the vacancy
            # closes, so it travels under its own name rather than being
            # squeezed into the programme's `deadline`.
            "applied_date": row.get("date_applied") or "",
            "deadline": "",
            "link": row.get("job_url") or "",
            "cloud_sec_fit": "", "level": "",
        })

    # Columns cover the current stages PLUS any retired stage that still holds a
    # row. "interview" was dropped from the offered list but never migrated, so
    # a column-list built from SCOUT_STAGES alone would render those rows
    # nowhere at all — the user's own record, silently gone from the board.
    stage_keys = list(db.SCOUT_STAGES)
    for key in by_stage:
        if key not in stage_keys and key in db.SCOUT_ALL_STAGES:
            stage_keys.append(key)
    for key in stage_keys:
        by_stage.setdefault(key, [])

    # The 14-day banner states what the cleanup WOULD take, from the same dry
    # run the cleanup script uses, rather than a sentence about the policy.
    try:
        cleanup = db.preview_job_pipeline_cleanup()
        at_risk = cleanup.get("pipeline_by_stage", {}).get(
            db.SCOUT_AUTO_STAGE, 0)
        exempt = cleanup.get("pipeline_exempt_total", 0)
    except Exception as e:
        logger.warning("scout tracker: cleanup preview failed: %s", e)
        at_risk, exempt = None, None

    return jsonify({
        "by_stage": by_stage,
        "not_started": not_started,
        "stages": [{"key": k, "label": db.scout_stage_label(k)}
                   for k in stage_keys],
        "closed_stages": list(db.SCOUT_CLOSED_STAGES),
        "auto_stage": db.SCOUT_AUTO_STAGE,
        "auto_stage_label": db.scout_stage_label(db.SCOUT_AUTO_STAGE),
        "cleanup_days": 14,
        "cleanup_at_risk": at_risk,
        "cleanup_exempt": exempt,
        "counts": db.count_scout_programmes(),
    })


@app.route("/api/scout/tracker/<kind>/<int:item_id>/stage", methods=["POST"])
def api_scout_tracker_stage(kind, item_id):
    """Move one card. `kind` says which table it lives in.

    A programme's stage may be cleared (back to "not started"); a listing's may
    not, because a pipeline row always holds a stage — clearing one sends it
    back to the auto stage, where the 14-day cleanup can take it.
    """
    payload = request.get_json(silent=True) or {}
    stage = (payload.get("stage") or "").strip() or None
    if stage and stage not in db.SCOUT_ALL_STAGES:
        return jsonify({"error": f"stage must be one of "
                                 f"{', '.join(db.SCOUT_STAGES)}"}), 400

    if kind == "listing":
        row = db.update_scout_pipeline(item_id, stage=stage or db.SCOUT_AUTO_STAGE)
        if not row:
            return jsonify({"error": "could not update"}), 400
        return jsonify({"ok": True, "id": item_id, "kind": kind,
                        "stage": row.get("stage")})

    if kind != "programme":
        return jsonify({"error": "kind must be programme or listing"}), 400
    fields = {k: v for k, v in payload.items()
              if k in db.PROGRAMME_USER_FIELDS and k != "stage"}
    ok = db.set_scout_programme_stage(item_id, stage, **fields)
    if not ok:
        return jsonify({"error": "could not update"}), 400
    return jsonify({"ok": True, "id": item_id, "kind": kind, "stage": stage})


@app.route("/api/scout/upcoming")
def api_scout_upcoming():
    """The Sep-to-Aug grid. Windows are LAST cycle's unless confirmed."""
    months = ["sep", "oct", "nov", "dec", "jan", "feb", "mar", "apr",
              "may", "jun", "jul", "aug"]
    now_month = datetime.now().strftime("%b").lower()
    rows = []
    for row in db.get_scout_programmes():
        open_months = [m for m in (row.get("open_months") or "").split(",") if m]
        rows.append({
            "id": row["id"],
            "company": row.get("company") or "",
            "programme": row.get("programme") or "",
            "open_months": open_months,
            "rolling": (row.get("rolling") or "").strip(),
            "typical_close": (row.get("timeline_close")
                              or row.get("typical_closes") or ""),
            "confirmed_open_date": row.get("confirmed_open_date") or "",
            "confirmed_close_date": row.get("confirmed_close_date") or "",
            "confirmed_source": row.get("confirmed_source") or "",
            "stage": row.get("stage") or "",
            "stage_label": (db.scout_stage_label(row["stage"])
                            if row.get("stage") else ""),
            "cloud_sec_fit": row.get("cloud_sec_fit") or "",
        })
    return jsonify({"months": months, "current_month": now_month,
                    "rows": rows})


@app.route("/api/scout/upcoming/<int:programme_id>/confirm", methods=["POST"])
def api_scout_upcoming_confirm(programme_id):
    payload = request.get_json(silent=True) or {}
    ok = db.set_scout_programme_stage(
        programme_id, None,
        confirmed_open_date=(payload.get("open_date") or "").strip(),
        confirmed_close_date=(payload.get("close_date") or "").strip(),
        confirmed_source=(payload.get("source") or "").strip())
    if not ok:
        return jsonify({"error": "could not update"}), 400
    return jsonify({"ok": True})


@app.route("/api/scout/alerts")
def api_scout_alerts():
    """Saved searches and each channel's state.

    Channel state is a boolean and a sentence. No token, chat id or address is
    ever returned — this is rendered in a page.
    """
    from services import scout_roles
    return jsonify({
        "searches": [{k: v for k, v in s.items() if k != "filters_json"}
                     for s in db.list_saved_searches()],
        "channels": scout_roles.channel_states(),
    })


@app.route("/api/scout/alerts", methods=["POST"])
def api_scout_alerts_create():
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    if not name:
        return jsonify({"error": "a name is required"}), 400
    new_id = db.add_saved_search(name, payload.get("filters") or {},
                                 payload.get("channels") or ["bell"])
    if not new_id:
        return jsonify({"error": "could not create"}), 400
    return jsonify({"ok": True, "id": new_id})


@app.route("/api/scout/alerts/<int:search_id>", methods=["POST", "DELETE"])
def api_scout_alerts_update(search_id):
    if request.method == "DELETE":
        return jsonify({"ok": db.delete_saved_search(search_id)})
    payload = request.get_json(silent=True) or {}
    ok = db.update_saved_search(search_id,
                                enabled=payload.get("enabled"),
                                channels=payload.get("channels"))
    return jsonify({"ok": ok})


@app.route("/scout/employers")
def scout_employers_page():
    """Apprenticeship employer watchlist — list, toggle watching, add."""
    return render_template("employers.html")


def _scout_timestamp(value):
    """Normalise a scout timestamp column for JSON.

    SQLite hands these back as the raw TEXT they were written as; Postgres
    returns a datetime. The frontend parses one shape, so flatten here.
    """
    if value is None:
        return None
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d %H:%M:%S")
    return str(value)


def _scout_listing_rows(archived=None):
    """Shared read path for the listings views: /api/scout/jobs (everything),
    /active (archived_at IS NULL) and /history (archived_at IS NOT NULL).

    `?source=` filters the mix: all (default) | job | apprenticeship. The param
    is named `source` because that's the dashboard's filter vocabulary, but it
    maps to the `listing_type` column — `scout_jobs.source` already means the
    provider (reed / google_jobs / gov_uk). See INTEGRATION_NOTES.md.

    Jobs keep the existing raw-SQL read path untouched; only the apprenticeship
    branch goes through the ORM, and the combined view merges both newest-first.
    """
    location = request.args.get("location") or None
    new_only = request.args.get("new_only") == "true"
    source = (request.args.get("source") or "all").lower()

    rows = db.get_scout_jobs(location=location, new_only=new_only,
                             archived=archived)
    if source == "job":
        rows = [r for r in rows if (r.get("listing_type") or "job") == "job"]
    elif source == "apprenticeship":
        rows = [r for r in rows if r.get("listing_type") == "apprenticeship"]

    # Days-to-close drives the dashboard's red "closes in Nd" pill. Computed
    # server-side so the client doesn't have to parse dates.
    today = date.today()
    for r in rows:
        r["days_to_close"] = None
        cd = r.get("closing_date")
        if cd:
            try:
                if isinstance(cd, str):
                    cd = datetime.strptime(cd[:10], "%Y-%m-%d").date()
                r["days_to_close"] = (cd - today).days
            except (ValueError, TypeError):
                pass
        # Lifecycle fields. `found_date` is the row's creation stamp (see
        # database.JOB_ACTIVE_DAYS); it is surfaced as created_at so the
        # lifecycle UI has one name for it. days_remaining is computed
        # client-side from created_at.
        r["created_at"] = _scout_timestamp(r.get("found_date"))
        r["archived_at"] = _scout_timestamp(r.get("archived_at"))
    return rows


@app.route("/api/scout/jobs")
def api_scout_jobs():
    """Every stored listing, active and archived alike. Unchanged behaviour —
    the lifecycle views are /api/scout/jobs/active and /history."""
    return jsonify(_scout_listing_rows())


@app.route("/api/scout/jobs/active")
def api_scout_jobs_active():
    """Listings still inside their JOB_ACTIVE_DAYS window (archived_at IS NULL).
    Takes the same ?source=/?location=/?new_only= filters as /api/scout/jobs."""
    return jsonify(_scout_listing_rows(archived=False))


@app.route("/api/scout/jobs/history")
def api_scout_jobs_history():
    """Auto-archived listings (archived_at IS NOT NULL), newest-archived first.
    This is the only view whose rows the bulk delete below can remove."""
    return jsonify(_scout_listing_rows(archived=True))


@app.route("/api/scout/jobs/bulk", methods=["DELETE"])
def api_scout_jobs_bulk_delete():
    """Hard-delete archived listings: {"job_ids": [1, 2, 3]}.

    Irreversible, so the payload is validated strictly (a list of integers,
    capped at db.MAX_BULK_DELETE) and db.delete_scout_jobs() only removes rows
    that are actually archived — an active id is a no-op, never a deletion.
    The confirmation happens client-side; `deleted` reports what really went.
    """
    d = request.get_json(silent=True) or {}
    raw = d.get("job_ids")
    if not isinstance(raw, list):
        return jsonify({"ok": False, "error": "job_ids must be a list"}), 400
    if len(raw) > db.MAX_BULK_DELETE:
        return jsonify({"ok": False,
                        "error": f"at most {db.MAX_BULK_DELETE} ids per request"}), 400
    ids = []
    for jid in raw:
        if isinstance(jid, bool) or not isinstance(jid, (int, str)):
            return jsonify({"ok": False, "error": "job_ids must be integers"}), 400
        try:
            ids.append(int(jid))
        except (TypeError, ValueError):
            return jsonify({"ok": False, "error": "job_ids must be integers"}), 400
    if not ids:
        return jsonify({"ok": True, "deleted": 0})
    deleted = db.delete_scout_jobs(ids)
    logger.info("scout bulk delete: %d of %d archived jobs removed",
                deleted, len(ids))
    return jsonify({"ok": True, "deleted": deleted, "requested": len(ids)})


@app.route("/api/scout/employers", methods=["GET", "POST"])
def api_scout_employers():
    """The apprenticeship employer watchlist. GET lists, POST adds."""
    from models import Employer
    from models import db as orm

    if request.method == "POST":
        d = request.get_json(silent=True) or {}
        name = (d.get("name") or "").strip()
        if not name:
            return jsonify({"ok": False, "error": "name required"}), 400
        if Employer.query.filter_by(name=name).first():
            return jsonify({"ok": False, "error": "employer already exists"}), 409
        try:
            priority = int(d.get("priority") or 2)
        except (TypeError, ValueError):
            return jsonify({"ok": False, "error": "priority must be an integer"}), 400
        emp = Employer(
            name=name,
            aliases=(d.get("aliases") or "").strip(),
            sector=(d.get("sector") or "").strip() or None,
            priority=priority,
            notes=(d.get("notes") or "").strip(),
            watching=True,
        )
        orm.session.add(emp)
        orm.session.commit()
        return jsonify({"ok": True, "employer": emp.to_dict()})

    employers = Employer.query.order_by(
        Employer.priority.asc(), Employer.name.asc()).all()
    return jsonify([e.to_dict() for e in employers])


@app.route("/api/scout/employers/<int:emp_id>", methods=["PUT", "DELETE"])
def api_scout_employer_item(emp_id):
    """Toggle `watching` (PUT) or drop an employer (DELETE).

    Un-watching is the soft option and the one the UI uses: it stops scans and
    alerts but keeps the employer and its history.
    """
    from models import Employer
    from models import db as orm

    emp = orm.session.get(Employer, emp_id)  # Query.get() is legacy in SA 2.0
    if not emp:
        return jsonify({"ok": False, "error": "not found"}), 404

    if request.method == "DELETE":
        orm.session.delete(emp)
        orm.session.commit()
        return jsonify({"ok": True})

    d = request.get_json(silent=True) or {}
    if "watching" in d:
        emp.watching = bool(d["watching"])
    for field in ("aliases", "sector", "notes"):
        if field in d:
            setattr(emp, field, (d.get(field) or "").strip())
    if "priority" in d:
        emp.priority = int(d["priority"] or 2)
    orm.session.commit()
    return jsonify({"ok": True, "employer": emp.to_dict()})


@app.route("/api/scout/apprenticeships/scan", methods=["POST"])
def api_scout_apprenticeship_scan():
    """Trigger a gov.uk scan by hand. POST-only so the CSRF gate covers it.

    Always returns 200 with a summary so the frontend gets valid JSON even when
    gov.uk is unreachable.
    """
    from services import apprenticeships
    try:
        summary = apprenticeships.scan_apprenticeships()
    except Exception as e:
        logger.error("apprenticeship scan failed: %s", e)
        return jsonify({"ok": False, "error": str(e), "new": 0})
    return jsonify({"ok": True, **summary})


@app.route("/api/scout/scan", methods=["POST"])
def api_scout_scan():
    """Trigger a manual Indeed scrape. POST-only so the global CSRF gate covers
    this side effect. Always returns 200 with a count so the frontend gets valid
    JSON even if the scrape is blocked/empty."""
    from services import scout
    try:
        count = scout.scan()
    except Exception as e:
        logger.error("scout scan failed: %s", e)
        return jsonify({"new_jobs": 0, "error": str(e)[:200]})
    return jsonify({"new_jobs": count})


@app.route("/api/scout/export/csv")
def api_scout_export_csv():
    """Export the Scout pipeline as CSV. Includes cv_match_score once the Part 4
    CV-match column exists."""
    rows = db.get_scout_pipeline_for_export()
    fields = ["date_saved", "job_title", "company", "stage", "date_applied",
              "date_stage_changed", "source", "notes"]
    if rows and "cv_match_score" in rows[0]:
        fields.append("cv_match_score")
    return _csv_response(fields, rows, f"asfa_scout_{_today()}.csv")


@app.route("/api/scout/apply", methods=["POST"])
def api_scout_apply():
    d = request.get_json(force=True) or {}
    job_id = d.get("job_id")
    if not job_id:
        return jsonify({"error": "job_id required"}), 400
    db.mark_scout_job_applied(job_id)
    return jsonify({"ok": True})


@app.route("/api/scout/applications", methods=["GET", "POST"])
def api_scout_applications():
    if request.method == "POST":
        d = request.get_json(force=True) or {}
        company = (d.get("company") or "").strip()
        role = (d.get("role") or "").strip()
        if not company or not role:
            return jsonify({"error": "company and role required"}), 400
        db.add_scout_application(
            company=company,
            role=role,
            location=d.get("location", ""),
            method=d.get("method", ""),
            applied_date=d.get("applied_date") or _today(),
            status=d.get("status", "pending"),
            notes=d.get("notes", ""),
        )
        return jsonify({"ok": True})
    return jsonify(db.get_scout_applications())


@app.route("/api/scout/applications/<int:app_id>", methods=["PUT"])
def api_scout_application_update(app_id):
    d = request.get_json(force=True) or {}
    status = (d.get("status") or "").strip()
    if not status:
        return jsonify({"error": "status required"}), 400
    db.update_scout_application_status(app_id, status, d.get("notes"))
    return jsonify({"ok": True})


@app.route("/api/scout/applications/<int:app_id>", methods=["DELETE"])
def api_scout_application_delete(app_id):
    db.delete_scout_application(app_id)
    return jsonify({"ok": True})


# ── Scout pipeline (Kanban board) ──────────────────────────────────────────────
# CRUD + follow-up reminders. Writes ride the global CSRF gate (POST/PUT/DELETE)
# and the auth gate like every other endpoint.
@app.route("/api/scout/pipeline", methods=["GET", "POST"])
def api_scout_pipeline():
    if request.method == "POST":
        d = request.get_json(force=True) or {}
        job_title = (d.get("job_title") or "").strip()
        company = (d.get("company") or "").strip()
        if not job_title or not company:
            return jsonify({"error": "job_title and company required"}), 400
        stage = (d.get("stage") or "saved").strip()
        if stage not in db.SCOUT_ALL_STAGES:
            return jsonify({"error": f"stage must be one of {', '.join(db.SCOUT_STAGES)}"}), 400
        pid = db.add_scout_pipeline_job(
            job_title, company, job_url=d.get("job_url") or None,
            location=d.get("location") or None, source=d.get("source") or None,
            stage=stage, notes=d.get("notes") or None, cv_version=d.get("cv_version") or None)
        return jsonify({"ok": True, "id": pid, "job": db.get_scout_pipeline_job(pid)})
    stage = request.args.get("stage")
    if stage and stage not in db.SCOUT_ALL_STAGES:
        return jsonify({"error": "unknown stage"}), 400
    return jsonify(db.get_scout_pipeline(stage=stage))


@app.route("/api/scout/pipeline/reminders")
def api_scout_pipeline_reminders():
    return jsonify(db.get_scout_pipeline_reminders())


@app.route("/api/scout/pipeline/<int:pid>", methods=["PUT", "DELETE"])
def api_scout_pipeline_item(pid):
    if request.method == "DELETE":
        ok = db.delete_scout_pipeline(pid)
        return (jsonify({"ok": True}) if ok else (jsonify({"error": "not found"}), 404))
    d = request.get_json(force=True) or {}
    stage = d.get("stage")
    if stage is not None and stage not in db.SCOUT_ALL_STAGES:
        return jsonify({"error": f"stage must be one of {', '.join(db.SCOUT_STAGES)}"}), 400
    job = db.update_scout_pipeline(pid, stage=stage, notes=d.get("notes"),
                                   cv_version=d.get("cv_version"))
    if not job:
        return jsonify({"error": "not found"}), 404
    return jsonify({"ok": True, "job": job})


_CV_KV_KEY = "scout_cv_text"


@app.route("/api/scout/pipeline/<int:pid>/analyze-cv", methods=["POST"])
def api_scout_analyze_cv(pid):
    """Score a pipeline job against the CV and list missing required keywords.

    Body: {cv_text?, job_description?}. cv_text is cached in kv_store so later
    calls can omit it; job_description falls back to the scraped scout_jobs
    description matched by url or title+company. One Claude call (extract +
    compare). Stores score + missing_keywords (JSON) + timestamp on the row."""
    job = db.get_scout_pipeline_job(pid)
    if not job:
        return jsonify({"error": "not found"}), 404
    d = request.get_json(silent=True) or {}

    # CV text: body wins and is remembered; else fall back to the cached CV.
    cv_text = (d.get("cv_text") or "").strip()
    if cv_text:
        db.kv_set(_CV_KV_KEY, cv_text)
    else:
        cv_text = (db.kv_get(_CV_KV_KEY) or "").strip()
    if not cv_text:
        return jsonify({"error": "No CV on file — send cv_text once and it will "
                                 "be remembered for future analyses."}), 400

    # Job description: body, else the scraped description for this job.
    job_description = (d.get("job_description") or "").strip()
    if not job_description:
        job_description = (db.find_scout_job_description(
            job_url=job.get("job_url"), title=job.get("job_title"),
            company=job.get("company")) or "").strip()
    if not job_description:
        return jsonify({"error": "Need a description to analyze — paste the job "
                                 "description (no scraped text found for this job)."}), 400

    # Tier 5 Part 1: cache by (cv_hash, job_hash). An unchanged (CV, job) pair
    # returns the stored result with no Claude call; editing either side changes
    # the hash → cache miss → fresh analysis.
    cv_hash = hashlib.sha256(cv_text.encode("utf-8")).hexdigest()
    job_hash = hashlib.sha256(job_description.encode("utf-8")).hexdigest()
    cached = db.cv_match_cache_get(cv_hash, job_hash)
    if cached:
        analyzed_at = datetime.now().isoformat()
        # Refresh the pipeline row so the badge/timestamp update just like a live run.
        db.save_cv_match(pid, cached["score"], cached["missing"], analyzed_at)
        # Telemetry (Tier 5 Part 4): record the call we DIDN'T make so savings show.
        db.log_claude_call("scout.analyze_cv", cached_locally=1)
        return jsonify({
            "ok": True,
            "cached": True,
            "id": pid,
            "cv_match_score": cached["score"],
            "missing_keywords": cached["missing"],
            "required": [],
            "nice_to_have": [],
            "match_analysis_at": analyzed_at,
        })

    # Tier 5 Part 3: soft per-job daily cap. The hash cache already dedupes an
    # unchanged (CV, job) pair; this catches the edge case where the description
    # is edited slightly (new hash → miss) and re-run repeatedly. At most one real
    # Claude analysis per job per 24h — otherwise return the last stored result.
    last_at = job.get("match_analysis_at")
    if last_at and job.get("cv_match_score") is not None:
        try:
            recent = datetime.now() - datetime.fromisoformat(last_at) < timedelta(hours=24)
        except (ValueError, TypeError):
            recent = False
        if recent:
            try:
                last_missing = json.loads(job.get("missing_keywords") or "[]")
            except (ValueError, TypeError):
                last_missing = []
            return jsonify({
                "ok": True,
                "throttled": True,
                "id": pid,
                "cv_match_score": job.get("cv_match_score"),
                "missing_keywords": last_missing,
                "required": [],
                "nice_to_have": [],
                "match_analysis_at": last_at,
            })

    result = ai.analyze_cv_match(cv_text, job_description)
    if not result.get("ok"):
        return jsonify({"error": result.get("error", "analysis failed")}), 502

    analyzed_at = datetime.now().isoformat()
    db.cv_match_cache_set(cv_hash, job_hash, result["score"], result["missing"])
    db.save_cv_match(pid, result["score"], result["missing"], analyzed_at)
    return jsonify({
        "ok": True,
        "cached": False,
        "id": pid,
        "cv_match_score": result["score"],
        "missing_keywords": result["missing"],
        "required": result["required"],
        "nice_to_have": result["nice_to_have"],
        "match_analysis_at": analyzed_at,
    })


# ── Agent data layer: memory / audit / error budgets (Phase 3) ────────────────
# All auth-required (not in _PUBLIC_ENDPOINTS). Read endpoints for the three-tier
# memory, audit trail, and error budgets, plus episodic logging + budget init.

@app.route("/api/memory/episodic", methods=["GET", "POST"])
def api_memory_episodic():
    """GET: recent episodic memories (optional ?agent_id=&limit=).
    POST: log an episodic event {agent_id, event_type, summary, payload?}."""
    if request.method == "POST":
        d = request.get_json(force=True) or {}
        agent_id = (d.get("agent_id") or "").strip()
        event_type = (d.get("event_type") or "").strip()
        summary = (d.get("summary") or "").strip()
        if not agent_id or not event_type or not summary:
            return jsonify({"error": "agent_id, event_type, summary required"}), 400
        db.log_episodic(agent_id, event_type, summary, d.get("payload"))
        return jsonify({"ok": True})
    agent_id = request.args.get("agent_id")
    limit = request.args.get("limit", 20, type=int)
    if agent_id:
        return jsonify(db.get_episodic(agent_id, limit))
    return jsonify(db.get_all_episodic(limit))


@app.route("/api/memory/reflective")
def api_memory_reflective():
    """Recent reflections for an agent (?agent_id= required, ?period=daily)."""
    agent_id = request.args.get("agent_id")
    if not agent_id:
        return jsonify({"error": "agent_id required"}), 400
    period = request.args.get("period", "daily")
    limit = request.args.get("limit", 7, type=int)
    return jsonify(db.get_agent_reflections(agent_id, period, limit))


@app.route("/api/memory/relationships")
def api_memory_relationships():
    """All agent relationships (for network visualisation)."""
    return jsonify(db.get_all_relationships())


@app.route("/api/audit")
def api_audit():
    """Audit log entries, optionally filtered by ?agent_id=&limit=."""
    agent_id = request.args.get("agent_id")
    limit = request.args.get("limit", 50, type=int)
    return jsonify(db.get_audit_log(agent_id, limit))


@app.route("/api/system/digest/send-now", methods=["POST"])
@limiter.limit("10 per hour")
def api_system_digest_send_now():
    """Manually build + send the weekly Telegram digest now (Tier 3 Part 5).
    CSRF-gated write, strict rate tier. force=True bypasses the 24h idempotence
    guard so it's usable for testing."""
    from services.digest import send_weekly_digest
    result = send_weekly_digest(force=True)
    return jsonify(result), (200 if result.get("ok") else 503)


@app.route("/api/system/audit/verify")
@limiter.limit("10 per hour")
def api_system_audit_verify():
    """Verify the tamper-evident audit hash chain (Tier 3 Part 1). Read-only and
    occasional, so it carries an explicit strict limit on top of the default
    tiers. Returns {valid, total_entries, first_broken_id}."""
    return jsonify(db.verify_audit_chain())


@app.route("/api/system/claude-usage")
def api_system_claude_usage():
    """Per-endpoint Claude API usage over the last ?days=N (default 30). Auth-gated
    read (Tier 5 Part 4). Returns per-endpoint {calls, cached_hits,
    input_tokens_sum, output_tokens_sum} plus a top-line total, so we can see where
    credits go and how many calls the local caches saved."""
    try:
        days = int(request.args.get("days", 30))
    except (TypeError, ValueError):
        days = 30
    days = max(1, min(365, days))
    return jsonify(db.claude_usage_summary(days))


@app.route("/api/error-budgets")
def api_error_budgets():
    """Error budget status for all agents (agent_id, target, current_rate,
    health, total_runs, successful_runs)."""
    return jsonify(db.get_all_error_budgets())


@app.route("/api/error-budgets/init", methods=["POST"])
def api_error_budgets_init():
    """Initialise an error budget for an agent. Body: {agent_id, target?, window_days?}."""
    d = request.get_json(force=True) or {}
    agent_id = (d.get("agent_id") or "").strip()
    if not agent_id:
        return jsonify({"error": "agent_id required"}), 400
    target = float(d.get("target", 0.95))
    window_days = int(d.get("window_days", 7))
    db.init_error_budget(agent_id, target, window_days)
    return jsonify({"ok": True, "budget": db.get_error_budget(agent_id)})


# ── Phase 5: control surfaces — skill registry + plan decomposition ────────────

@app.route("/api/skills")
def api_skills():
    """All registered skills, grouped by agent:
    {agent_id: [{skill_name, description, input_schema, output_schema}, ...]}."""
    grouped = {}
    for skill in db.get_all_skills():
        grouped.setdefault(skill["agent_id"], []).append({
            "skill_name": skill["skill_name"],
            "description": skill["description"],
            "input_schema": skill.get("input_schema"),
            "output_schema": skill.get("output_schema"),
        })
    return jsonify(grouped)


@app.route("/api/agents/<agent_id>/skills")
def api_agent_skills(agent_id):
    """Skills for one agent: [{skill_name, description, input_schema, output_schema}]."""
    return jsonify(db.get_agent_skills(agent_id))


@app.route("/api/plan/decompose", methods=["POST"])
def api_plan_decompose():
    """Decompose a user request into an agent-executable plan (uses Claude).
    Body: {"request": "..."}. The plan is saved as pending_approval."""
    d = request.get_json(force=True) or {}
    user_request = (d.get("request") or "").strip()
    if not user_request:
        return jsonify({"ok": False, "error": "request required"}), 400
    from services.planner import decompose_plan
    result = decompose_plan(user_request)
    return jsonify(result), (200 if result.get("ok") else 500)


@app.route("/api/plan/pending")
def api_plan_pending():
    """Approval queue: execution plans awaiting sign-off, newest first. Every row
    is status 'pending' (unapproved); resolve via /api/plan/<id>/approve|reject.
    Static rule so it always matches ahead of /api/plan/<plan_id>."""
    return jsonify([{
        "plan_id": p["plan_id"],
        "user_request": p["user_request"],
        "step_count": p["step_count"],
        "agent_names": p.get("agents", []),
        "status": "pending",
        "created_at": p["created_at"],
    } for p in db.get_pending_plans()])


@app.route("/api/plan/<plan_id>")
def api_plan_get(plan_id):
    """Plan details. decomposition is parsed back into a JSON array."""
    plan = db.get_plan(plan_id)
    if not plan:
        return jsonify({"error": "plan not found"}), 404
    decomposition = plan.get("decomposition")
    if isinstance(decomposition, str):
        try:
            decomposition = json.loads(decomposition)
        except (TypeError, ValueError):
            pass
    return jsonify({
        "plan_id": plan.get("plan_id"),
        "user_request": plan.get("user_request"),
        "decomposition": decomposition,
        "status": plan.get("status"),
        "reasoning": plan.get("reasoning"),
        "created_at": plan.get("created_at"),
        "approved_at": plan.get("approved_at"),
        "completed_at": plan.get("completed_at"),
    })


@app.route("/api/plan/<plan_id>/approve", methods=["POST"])
def api_plan_approve(plan_id):
    """Approve a plan, making it eligible for execution."""
    plan = db.get_plan(plan_id)
    if not plan:
        return jsonify({"ok": False, "error": "plan not found"}), 404
    db.approve_plan(plan_id)
    return jsonify({"ok": True, "plan_id": plan_id, "status": "approved"})


@app.route("/api/plan/<plan_id>/reject", methods=["POST"])
def api_plan_reject(plan_id):
    """Reject a plan."""
    plan = db.get_plan(plan_id)
    if not plan:
        return jsonify({"ok": False, "error": "plan not found"}), 404
    db.reject_plan(plan_id)
    return jsonify({"ok": True, "plan_id": plan_id, "status": "rejected"})


@app.route("/api/plan/<plan_id>/execute", methods=["POST"])
def api_plan_execute(plan_id):
    """Execute an approved plan (steps are simulated for now)."""
    from services.planner import execute_plan
    result = execute_plan(plan_id)
    if not result.get("ok"):
        # 404 when missing, 409 when not in an approved state.
        code = 404 if result.get("error") == "Plan not found" else 409
        return jsonify(result), code
    return jsonify(result)


@app.route("/api/plan/<plan_id>/results")
def api_plan_results(plan_id):
    """Execution results for a plan: [{step, agent, skill, input, output,
    status, duration}, ...]."""
    out = []
    for r in db.get_plan_results(plan_id):
        def _maybe_json(v):
            if isinstance(v, str):
                try:
                    return json.loads(v)
                except (TypeError, ValueError):
                    return v
            return v
        out.append({
            "step": r.get("step_index"),
            "agent": r.get("agent_id"),
            "skill": r.get("skill_name"),
            "input": _maybe_json(r.get("input_params")),
            "output": _maybe_json(r.get("output")),
            "status": r.get("status"),
            "error": r.get("error"),
            "duration": r.get("duration_ms"),
            "executed_at": r.get("executed_at"),
        })
    return jsonify(out)


def scout_daily_scan():
    """06:00 daily — scrape Indeed for new part-time roles and ping the bell."""
    started = datetime.now()
    outcome, count = "success", 0
    try:
        from services import scout
        count = scout.scan()
        logger.info("Scout daily scan: %d new jobs", count)
        if count:
            db.add_notification(
                f"🔎 Scout found {count} new job{'s' if count != 1 else ''}.", "scout")
    except Exception as e:
        outcome = "failure"
        logger.error("scout daily scan failed: %s", e)
    # Phase 3: record the run in the audit trail + error budget.
    try:
        dur_ms = int((datetime.now() - started).total_seconds() * 1000)
        db.log_audit("scout", "daily_scan", outcome,
                     reason="scheduled 06:00 job scan",
                     details={"new_jobs": count}, duration_ms=dur_ms)
        db.update_error_budget("scout", outcome == "success")
    except Exception as e:
        logger.error("scout audit log failed: %s", e)


def apprenticeship_detail_job():
    """Fills in the detail-panel fields for listings Scout has already kept.

    Separate from the scan on purpose. The scan is one request per search; this
    is one request per LISTING, so it is the heavier of the two and is kept to a
    small batch on its own cadence. It only ever touches listings already in the
    database, caches each page for a day, and stops the batch outright on a 429
    or a 5xx rather than retrying — see services/scout_detail.py for the full
    set of conditions.

    Needs an app context only for the scan's SQLAlchemy half; the detail pass
    itself uses the raw `db` layer, but the context costs nothing and keeps the
    two jobs symmetrical.
    """
    try:
        from services import scout_detail
        summary = scout_detail.fetch_missing_details()
        logger.info("Apprenticeship detail fetch: %s", summary)
        if summary.get("stopped_early"):
            logger.warning("Apprenticeship detail fetch stopped early: %s",
                           summary.get("stop_reason"))
    except Exception as e:
        logger.error("apprenticeship detail fetch failed: %s", e)


def apprenticeship_scan_job():
    """Every APPRENTICESHIP_POLL_MINUTES — scan gov.uk for apprenticeships.

    Runs on its own cadence rather than inside scout_daily_scan: gov.uk
    postings move faster than the daily job digest, and closure detection needs
    several polls a day to mean anything. It's the same scheduler and the same
    notifier — just a second job on it. The once-daily closing-soon reminder
    rides along inside scan_apprenticeships().

    Needs an app context: the apprenticeship half is SQLAlchemy-backed.
    """
    started = datetime.now()
    outcome, summary = "success", {}
    try:
        from services import apprenticeships
        with app.app_context():
            summary = apprenticeships.scan_apprenticeships()
        logger.info("Apprenticeship scan: %s", summary)
        if summary.get("alerted"):
            n = summary["alerted"]
            db.add_notification(
                f"🎓 {n} new apprenticeship{'s' if n != 1 else ''} "
                f"from a watched employer.", "scout")
    except Exception as e:
        outcome = "failure"
        logger.error("apprenticeship scan failed: %s", e)
    try:
        dur_ms = int((datetime.now() - started).total_seconds() * 1000)
        db.log_audit("scout", "apprenticeship_scan", outcome,
                     reason="scheduled gov.uk apprenticeship scan",
                     details=summary, duration_ms=dur_ms)
        db.update_error_budget("scout", outcome == "success")
    except Exception as e:
        logger.error("apprenticeship audit log failed: %s", e)


# ── Security response headers ──────────────────────────────────────────────────
# CSP ships in Report-Only mode: the app relies on inline scripts on every
# page plus cdnjs/jsdelivr (Three.js, Chart.js, Phaser), Google Fonts, and
# YouTube embeds in the gym video modal. This policy allows all of those, but
# until it's verified against every screen in a real browser it observes
# rather than enforces (violations show in DevTools, nothing breaks).
#
# Tier 4 Part 4: a report-uri now points at /api/csp-report so violations are
# captured server-side (see api_csp_report). The header stays Report-Only until
# real reports confirm nothing of ours is blocked — flipping to enforcement
# blind, without ever seeing a report, is a real risk given ASFA's inline-script
# and third-party-CDN surface. Revisit the flip once data has accumulated.
_CSP_REPORT_ONLY = (
    "default-src 'self'; "
    "script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
    "font-src 'self' data: https://fonts.gstatic.com; "
    "img-src 'self' data: https:; "
    "connect-src 'self'; "
    "frame-src https://www.youtube.com; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "report-uri /api/csp-report"
)


@app.route("/api/csp-report", methods=["POST"])
@limiter.limit("60 per minute")
def api_csp_report():
    """Sink for CSP violation reports. Browsers POST these unauthenticated with
    content-type application/csp-report, so this route is exempt from the auth
    gate and CSRF (registered in _PUBLIC_ENDPOINTS). Reports accumulate in
    csp_reports so a future flip to enforcement can be made against evidence.
    Always returns 204 — a report sink must never surface errors to the browser."""
    data = request.get_json(force=True, silent=True) or {}
    report = data.get("csp-report") or data.get("csp_report") or data
    if isinstance(report, dict):
        try:
            db.log_csp_report(
                directive=(report.get("effective-directive")
                           or report.get("violated-directive") or "")[:200],
                blocked_uri=(report.get("blocked-uri") or "")[:500],
                document_uri=(report.get("document-uri") or "")[:500],
                raw=json.dumps(report)[:4000],
            )
        except Exception as e:
            logger.error("csp report log failed: %s", e)
    return ("", 204)


@app.after_request
def _security_headers(resp):
    resp.headers.setdefault("X-Content-Type-Options", "nosniff")
    resp.headers.setdefault("X-Frame-Options", "DENY")
    # strict-origin-when-cross-origin (the browser default) still hides full
    # paths cross-origin, but sends the bare origin — which the YouTube embed
    # player requires to validate the embedding domain. "same-origin" sent no
    # referrer at all on the cross-origin iframe request, so every embed failed
    # with player Error 153 regardless of the video ID.
    resp.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    resp.headers.setdefault("Content-Security-Policy-Report-Only", _CSP_REPORT_ONLY)
    return resp


# ── Background services (started once, even under gunicorn) ───────────────────

def _generate_startup_briefing():
    """Warm the morning briefing once at boot so the home page has it ready.
    Runs in a thread — a slow AI/Gmail call must not block app startup."""
    try:
        build_briefing(force=True)
        logger.info("Startup briefing generated.")
    except Exception as e:
        logger.error(f"startup briefing failed: {e}")


# ── Read-only API key management ───────────────────────────────────────────────
# Issue / list / revoke keys for external read-only clients (the MCP server).
# Session-gated by the global before_request: these routes are NOT in
# _PUBLIC_ENDPOINTS and NOT in _API_KEY_READ_ENDPOINTS, so only a logged-in
# session (passphrase) reaches them — a key cannot mint or revoke other keys.
# POSTs also carry the CSRF token via the patched fetch.

@app.route("/api/keys/generate", methods=["POST"])
def api_keys_generate():
    """Mint a new key. The raw token is returned exactly once and is never
    recoverable — only its SHA-256 is stored.

    `scope` defaults to 'read' so every existing caller is unchanged; passing
    'health_sync' issues the key the iOS Shortcut needs, which is read PLUS the
    single POST /api/health/sync. An unrecognised scope is rejected rather than
    silently downgraded, so a typo cannot mint a key that quietly cannot sync."""
    data = request.get_json(silent=True) or {}
    name = ((data.get("name") or "").strip()[:100]) or "API Key"
    scope = (data.get("scope") or "read").strip()
    if scope not in _API_KEY_SCOPES:
        return jsonify({"error": f"scope must be one of {', '.join(_API_KEY_SCOPES)}"}), 400
    raw_key = _API_KEY_PREFIX + secrets.token_urlsafe(32)
    db.create_api_key(_hash_api_key(raw_key), raw_key[:12], name, scope=scope)
    return jsonify({
        "key": raw_key,
        "name": name,
        "scope": scope,
        "message": "Save this key now — it is shown only once and cannot be retrieved again.",
    }), 201


@app.route("/api/keys/list", methods=["GET"])
def api_keys_list():
    """Key metadata only (id, name, prefix, scope, timestamps) — never the token."""
    return jsonify(db.list_api_keys())


@app.route("/api/keys/<int:key_id>/revoke", methods=["POST"])
def api_keys_revoke(key_id):
    """Revoke a key immediately. Idempotent-ish: 404 if unknown/already revoked."""
    if db.revoke_api_key(key_id):
        return jsonify({"ok": True})
    return jsonify({"error": "key not found or already revoked"}), 404


@app.route("/api/email/test-weekly")
def api_email_test_weekly():
    """TEMPORARY manual trigger for the weekly summary email.

    Runs the exact same code path as the scheduled Sunday job
    (services.scheduler.weekly_csv_export → weekly_export.send_weekly_export →
    alerts SMTP send), so it's a faithful end-to-end test of the weekly CSV
    export email. Session-gated: it is not in _PUBLIC_ENDPOINTS, so the
    before_request login gate requires a logged-in browser session (the
    read-only Bearer key path only covers _API_KEY_READ_ENDPOINTS, and a
    send-email side effect deliberately does not belong on that allowlist).

    Safe to re-run: send_weekly_export() never raises and only reads data.
    Remove once email delivery is verified on Railway.
    """
    from services.weekly_export import send_weekly_export
    try:
        result = send_weekly_export()
    except Exception as e:  # defensive — the callee is documented never to raise.
        logger.error("test-weekly email failed: %s", e)
        return jsonify({"success": False, "message": "Weekly email failed",
                        "error": f"{type(e).__name__}: {e}"}), 500

    window = f"{result.get('start')} → {result.get('end')}"
    if result.get("emailed"):
        return jsonify({
            "success": True,
            "message": f"Email sent to {result.get('to')}",
            "window": window,
            "rows": result.get("rows"),
            "counts": result.get("counts"),
        })

    # Not emailed — surface *why* so the tester can act without reading logs.
    reason = result.get("skipped", "unknown")
    hints = {
        "smtp_not_configured": "SMTP_HOST is not set on Railway, so no email was "
                               "attempted. Set SMTP_HOST/SMTP_USER/SMTP_PASSWORD.",
        "send_failed": "SMTP connect/auth failed — check SMTP_USER/SMTP_PASSWORD "
                       "(Gmail App Password) and the 'Email send failed' warning "
                       "in the Railway logs.",
        "dry_run": "Dry run — no email attempted.",
    }
    return jsonify({
        "success": False,
        "message": f"Weekly email not sent (recipient would be {result.get('to')})",
        "error": hints.get(reason, reason),
        "reason": reason,
        "window": window,
        "rows": result.get("rows"),
    })


def _start_background():
    if os.environ.get("ASFA_BG_STARTED"):
        return
    os.environ["ASFA_BG_STARTED"] = "1"
    import threading

    from services.scheduler import start_scheduler

    # The scheduler is started FIRST and independently of every optional
    # integration. Its jobs (including the midnight Obsidian sync) must register
    # regardless of whether Telegram or Google are configured or reachable — a
    # Telegram 401 during startup once crashed this path and left
    # obsidian_sync_job unregistered. start_scheduler() now isolates each job
    # registration internally, and the optional integrations below each run in
    # their own try/except so one failing can never abort the others.
    sched = start_scheduler()

    # Scout jobs are registered here to keep the feature self-contained, but
    # through services.scheduler._safe_add like every other job, so one bad
    # registration cannot take the rest of the schedule down with it.
    from services.scheduler import _safe_add

    # Scout job scan, daily at 06:00.
    _safe_add(sched, scout_daily_scan, "cron", hour=6, minute=0,
              id="scout_daily_scan", replace_existing=True)

    # Apprenticeship scan on its own interval (default 6h) so we don't hammer
    # gov.uk. Same scheduler object as every other job — the Procfile pins
    # --workers 1 and ASFA_BG_STARTED guards double-start, so it runs once.
    from services.apprenticeships import poll_minutes
    _safe_add(sched, apprenticeship_scan_job, "interval",
              minutes=poll_minutes(), id="apprenticeship_scan",
              replace_existing=True)

    # Detail pages for kept listings, hourly and in small batches. Offset from
    # the scan so a fresh listing has been persisted before its page is asked
    # for, and rate-limited by the scraper's own 1s floor regardless.
    _safe_add(sched, apprenticeship_detail_job, "interval", minutes=60,
              id="apprenticeship_detail_fetch", replace_existing=True,
              misfire_grace_time=300)

    # Telegram bot — optional. A missing/invalid token must only warn, never
    # crash startup or take the scheduler down with it. start_bot() already
    # no-ops when unconfigured and runs polling in a guarded daemon thread; this
    # try/except additionally guards the (synchronous) thread-spawn/import step.
    try:
        from services.telegram_bot import start_bot
        start_bot()
    except Exception as e:
        logger.warning("Telegram bot init skipped (non-fatal): %s", e)

    threading.Thread(target=_generate_startup_briefing, daemon=True).start()


_start_background()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True, use_reloader=False)
