"""ASFA — a personal OS that runs on one Mac, for one person.

This file holds the Flask app, who may talk to it, and every route. The work behind the routes is in `services/`,
and everything stored goes through `database.py`. Start with README.md for how the pieces fit.
"""
import csv
import hashlib
import hmac
import io
import json
import logging
import os
import re
import secrets
import threading
import time
from datetime import date, datetime, timedelta

from dotenv import load_dotenv

load_dotenv()

from flask import Flask, Response, g, jsonify, redirect, render_template, request, send_file, session, url_for
from werkzeug.exceptions import HTTPException

import database as db
from services import steps as steps_svc

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("asfa")

app = Flask(__name__)

# Signs the session cookie, which carries nothing but the CSRF token. Never a fixed fallback: a secret everyone can
# read in a public repository is not a secret.
app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_urlsafe(32)
app.config.update(
    PERMANENT_SESSION_LIFETIME=timedelta(days=30),
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    # The largest thing anyone sends is a progress photo.
    MAX_CONTENT_LENGTH=16 * 1024 * 1024,
)

_SLOW_REQUEST_SECONDS = 3.0


@app.before_request
def _start_timer():
    g._request_start = time.monotonic()


def _nonce():
    if not hasattr(g, "nonce"):
        g.nonce = secrets.token_urlsafe(16)
    return g.nonce


@app.after_request
def _finish(response):
    """Pages may only load what ASFA itself serves. Scripts need this request's nonce, so injected markup can't run;
    pictures may come from the web because the bottle search shows what it found before you choose."""
    response.headers.setdefault("Content-Security-Policy",
                                f"default-src 'self'; script-src 'self' 'nonce-{_nonce()}'; style-src 'self' 'unsafe-inline'; "
                                "img-src 'self' https: data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; "
                                "form-action 'self'; frame-ancestors 'none'")
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("Referrer-Policy", "same-origin")
    if response.mimetype == "application/json":
        response.headers.setdefault("Cache-Control", "no-store")
    elapsed = time.monotonic() - getattr(g, "_request_start", time.monotonic())
    if elapsed >= _SLOW_REQUEST_SECONDS:
        logger.warning("SLOW %.1fs %s %s -> %s", elapsed, request.method, request.path, response.status_code)
    return response


# ── Who may talk to ASFA ───────────────────────────────────────────────────────
# There is no sign-in. ASFA answers requests that really started on this Mac and refuses everything else. "It came
# from 127.0.0.1" is not enough on its own:
#   * a proxy on this machine (Tailscale Serve, a tunnel) also connects from 127.0.0.1 on behalf of someone else,
#     and adds forwarding headers;
#   * a hostile website can point its own domain at 127.0.0.1 (DNS rebinding), and the Host header still names it;
#   * a hostile website can fire requests at 127.0.0.1 from your browser, which labels them cross-site.
_LOCAL_HOSTS = {"127.0.0.1", "localhost"}
_FORWARD_HEADERS = ("X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto", "Forwarded", "X-Real-Ip",
                    "Tailscale-User-Login")


def _from_this_mac() -> bool:
    if request.environ.get("REMOTE_ADDR") not in ("127.0.0.1", "::1"):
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


# The one exception, ready for the Apple Watch: a key made in System may read these, and a 'health_sync' key may send
# health readings. Nothing else, and a key can never make or cancel keys.
_API_KEY_READ_ENDPOINTS = {"api_steps_date", "api_nutrition_today",
                           "api_sleep_readiness", "api_health_metrics", "api_health_metrics_latest"}
_API_KEY_WRITE_ENDPOINTS = {"api_health_sync": "health_sync"}
_API_KEY_SCOPES = ("read", "health_sync")
_API_KEY_PREFIX = "asfa_"


def _hash_api_key(raw: str) -> str:
    """SHA-256 of a token. The tokens are long and random, so a slow hash would add nothing."""
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def _api_key():
    """The api_keys row for a valid 'Authorization: Bearer <token>' header, or None. Never raises."""
    auth = request.headers.get("Authorization", "")
    raw = auth[7:].strip() if auth.startswith("Bearer ") else ""
    if not raw:
        return None
    try:
        return db.find_active_api_key_by_hash(_hash_api_key(raw))
    except Exception as e:
        logger.error("api key lookup failed: %s", e)
        return None


def _key_allows(key) -> bool:
    if request.method in ("GET", "HEAD"):
        return request.endpoint in _API_KEY_READ_ENDPOINTS and key.get("scope") in _API_KEY_SCOPES
    return request.method == "POST" and _API_KEY_WRITE_ENDPOINTS.get(request.endpoint) == key.get("scope")


@app.before_request
def _only_this_mac():
    if request.endpoint in _API_KEY_READ_ENDPOINTS or request.endpoint in _API_KEY_WRITE_ENDPOINTS:
        key = _api_key()
        if key and _key_allows(key):
            g.api_key_id = key["id"]
            try:
                db.touch_api_key(key["id"])
            except Exception as e:
                logger.error("api key touch failed: %s", e)
            return None
    if not _from_this_mac():
        return _problem(403, "ASFA only answers the Mac it runs on.")
    if not session.get("csrf_token"):
        session.permanent = True
        session["csrf_token"] = secrets.token_hex(32)
    return None


@app.before_request
def _csrf_protect():
    """Every write must echo the session's token in X-CSRF-Token (templates/_csrf.html adds it to fetch). A request
    carrying a key is exempt: a browser never sends one by itself, so there is nothing to ride along on."""
    if request.method in ("GET", "HEAD", "OPTIONS") or getattr(g, "api_key_id", None):
        return None
    if not hmac.compare_digest(request.headers.get("X-CSRF-Token") or "", session.get("csrf_token") or "-"):
        return _problem(403, "This page is out of date. Reload it and try again.", code="CSRF")
    return None


# ── Bad input and errors ───────────────────────────────────────────────────────
# Handlers read fields with .get() and hand them to int(), float(), .strip() or the database. So the kind of each field
# is settled once, here, before any of them runs: a number is a number, text is text, a date exists on the calendar.
# A field that isn't listed is text. Null counts as not sent, and so does an
# empty number box; empty text is kept, because that is how a note is cleared.
_NUMBER_FIELDS = set("""
    amount avg_speed barcode_quantity calorie_goal calories carbs carbs_goal cardio_id distance distance_km distance_miles
    duration duration_minutes duration_seconds elevation_gain exercise_id fat fat_goal fragrance_id from_exercise_id grams hours
    incline_pct job_id kcal kph longevity_hrs max_speed meal_id minutes ml perceived_effort portions portions_consumed
    price progress protein protein_goal quantity reps reach_weight routine_id rpe score servings session_id
    steps steps_equivalent steps_goal target_reps target_weight template_id to_exercise_id weight weight_kg wear_id
""".split())
_SWITCH_FIELDS = {"enabled", "taken", "watching", "applied", "is_favorite", "mac_notifications", "obsidian_daily",
                  "telegram_notifications", "job_alerts_enabled", "quiet_hours_enabled", "alert_low_steps", "alert_missed_meal",
                  "alert_below_calorie_target", "alert_skipped_workout", "alert_water_intake"}
_LIST_FIELDS = {"best_seasons", "channels", "days", "exercises", "items", "meal_ids", "occasions", "sets"}
_OBJECT_FIELDS = {"filters"}
_BIGGEST = 2_000_000_000          # a database INTEGER holds a little more than this


def _number(v):
    if isinstance(v, str):
        if len(v) > 30:
            raise ValueError
        v = float(v.strip().replace(",", ""))
        v = int(v) if v.is_integer() else v
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not abs(v) <= _BIGGEST:   # NaN fails this too
        raise ValueError
    return v


def _plain(v, depth=0):
    """Whatever sits inside a list or an object: ordinary values, nested no deeper than a workout plan needs."""
    if isinstance(v, str):
        return v.replace("\x00", "")
    if isinstance(v, (list, dict)) and depth < 4 and len(v) <= 500:
        return [_plain(x, depth + 1) for x in v] if isinstance(v, list) else {str(k): _plain(x, depth + 1) for k, x in v.items()}
    if v is None or isinstance(v, bool) or (isinstance(v, (int, float)) and abs(v) <= _BIGGEST):
        return v
    raise ValueError


def _field(name, v):
    if name in _NUMBER_FIELDS:
        return _number(v)
    if name in _SWITCH_FIELDS:
        if v not in (True, False, 0, 1):
            raise ValueError
        return bool(v)
    if name in _LIST_FIELDS and isinstance(v, (list, str)):
        return _plain(v)
    if name in _OBJECT_FIELDS and isinstance(v, dict):
        return _plain(v)
    if isinstance(v, (bool, list, dict)) or name in _LIST_FIELDS | _OBJECT_FIELDS:
        raise ValueError
    v = str(_plain(v))
    if v and (name == "date" or name.endswith("_date") or name == "date_prepared"):
        datetime.strptime(v[:10], "%Y-%m-%d")
    return v


@app.before_request
def _check_body():
    if request.method in ("GET", "HEAD", "OPTIONS") or request.files or request.form:
        return None
    body = request.get_json(force=True, silent=True)
    if body is None:
        return None if request.get_data(cache=True).strip() in (b"", b"null") else _problem(400, "That wasn't valid JSON.")
    if not isinstance(body, dict):
        return _problem(400, "Send an object of named fields.")
    g.body = {}
    for k, v in body.items():
        if v is None or (v == "" and k in _NUMBER_FIELDS):
            continue
        try:
            g.body[k] = _field(k, v)
        except (TypeError, ValueError, OverflowError):
            needs = "a number" if k in _NUMBER_FIELDS else "a real date" if "date" in k else "something else"
            return _problem(400, f"{k.replace('_', ' ')} needs to be {needs}.")
    return None


def _body() -> dict:
    """The request's fields, checked and in the right kinds. An empty body reads as no fields."""
    return dict(getattr(g, "body", {}))


def _problem(status, message, code=None):
    """An error, as JSON for the API and as a page for a person."""
    if request.path.startswith("/api/"):
        return jsonify({"error": code or message, "message": message}), status
    return render_template("error.html", status=status, message=message), status


@app.errorhandler(HTTPException)
def _http_error(e):
    words = {404: "There's nothing at this address.", 405: "That address doesn't take this kind of request.",
             413: "That file is too big. The limit is 16 MB."}
    return _problem(e.code or 500, words.get(e.code, e.description or e.name))


@app.errorhandler(Exception)
def _crash(e):
    logger.exception("unhandled error on %s %s", request.method, request.path)
    return _problem(500, "Something went wrong in ASFA. It has been written to the log.")


# ── What every template gets ───────────────────────────────────────────────────

@app.context_processor
def _template_values():
    # The logo leads to the Cosmos menu when that is the chosen entrance, and to Command otherwise.
    cosmos = db.get_entrance_theme(db.DEFAULT_USER_ID) == "cosmos"
    return {"csrf_token": session.get("csrf_token", ""), "nonce": _nonce(), "ui_theme": "cyberpunk",
            "menu_url": url_for("cosmos_theme") if cosmos else "/",
            "mail_url": os.environ.get("MAIL_URL", "https://mail.google.com/")}


# ── Tables ─────────────────────────────────────────────────────────────────────
# Every step is CREATE IF NOT EXISTS or an additive column, so it is safe on each start. The order matters twice:
# the workout plan writes into the gym tables, and the apprenticeship columns must exist before SQLAlchemy looks at
# scout_jobs. The ORM is imported as `orm_models`, never `db`, which is the database module everywhere.
db.init_db()
db.init_audit_log()
db.init_gym_data()
db.init_workout_plan()
db.init_fragrance_data()
db.init_scout_pipeline()
db.init_apprenticeships()
import models as orm_models  # noqa: E402

orm_models.init_app(app)

# Pictures live outside git, so their folders are made on start.
FRAGRANCE_UPLOAD_DIR = os.path.join(app.static_folder, "uploads", "fragrances")
GYM_PHOTO_UPLOAD_DIR = os.path.join(app.static_folder, "uploads", "gym-photos")
os.makedirs(FRAGRANCE_UPLOAD_DIR, exist_ok=True)
os.makedirs(GYM_PHOTO_UPLOAD_DIR, exist_ok=True)

from services.exercises import exercises_bp  # noqa: E402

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
    return render_template("hive.html", active="command")


@app.route("/api/hive")
def api_hive():
    from services import hive
    return jsonify(hive.snapshot())


@app.route("/api/hive/log", methods=["POST"])
def api_hive_log():
    from services import quick_log
    return jsonify(quick_log.run(_body().get("text") or ""))


@app.route("/api/hive/undo", methods=["POST"])
def api_hive_undo():
    from services import quick_log
    d = _body()
    try:
        return jsonify({"ok": quick_log.undo(d.get("kind"), d.get("id"))})
    except (TypeError, ValueError):
        return jsonify({"ok": False}), 400


@app.route("/api/morning")
def api_morning():
    """A few lines for the desktop's morning summary."""
    from services import morning
    return jsonify(morning.summary())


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


@app.route("/day")
def day():
    return render_template("day.html", active="day")


@app.route("/tools")
def tools():
    """The old dashboard's address, kept for bookmarks."""
    return redirect(url_for("day"))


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


@app.route("/system")
def system():
    return render_template("system.html", active="system")


# The full-screen menu: the black hole with the pages listed beside it. The ASFA logo leads back here.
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


# ── System clock (backfill simulated time) ──────────────────────────────────────
# Lets the Settings page override "now" so logs can be backfilled to an earlier
# date/time. While an override is set, every logging endpoint stamps entries at
# the simulated instant (see _log_date/_log_time and the writers below).

@app.route("/api/settings/simulated-time", methods=["POST"])
def api_set_simulated_time():
    """Set or clear the simulated clock. Body: {"dt": "<ISO datetime>"} to set,
    {"dt": null} to reset to real time. Auth-gated + CSRF like every POST."""
    d = _body()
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
        d = _body()
        # Only forward recognised keys; the DB layer validates/coerces each one.
        fields = {k: d[k] for k in db.NOTIFICATION_DEFAULTS if k in d}
        prefs = db.update_notification_prefs(db.DEFAULT_USER_ID, **fields)
        return jsonify({"success": True, "preferences": prefs})
    return jsonify({"preferences": db.get_notification_prefs(db.DEFAULT_USER_ID)})


# ── Settings: Display & Preferences ─────────────────────────────────────────────
# Which entrance plays on login: 'none' | 'cosmos'. Cosmos plays
# inline on /command itself.

@app.route("/api/settings/entrance-theme", methods=["GET", "POST"])
def api_settings_entrance_theme():
    """GET → {entrance_theme}. POST {entrance_theme} → persist and echo the
    stored value, or 400 if the value isn't one of ENTRANCE_THEMES."""
    if request.method == "POST":
        d = _body()
        theme = d.get("entrance_theme")
        if theme not in db.ENTRANCE_THEMES:
            return jsonify({"error": f"entrance_theme must be one of {list(db.ENTRANCE_THEMES)}"}), 400
        saved = db.set_entrance_theme(db.DEFAULT_USER_ID, theme)
        return jsonify({"success": True, "entrance_theme": saved})
    return jsonify({"entrance_theme": db.get_entrance_theme(db.DEFAULT_USER_ID)})


# ── Settings: Privacy & Account (Phase 2) ───────────────────────────────────────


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


# ── Habits ─────────────────────────────────────────────────────────────────────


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
    data = _body()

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
    data = _body()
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
    data = _body()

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
    payload = _body()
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
    data = _body()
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
    data = _body()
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
    data = _body()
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
    data = _body()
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
    data = _body()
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
    data = _body()
    date_str = (data.get("date") or "").strip() or _today()
    return _log_favorite(data.get("food_name"), date_str)


# ── Meal prep mode (nutrition expansion v2) ──────────────────────────────────────
# Log a batch cook once, then "use" portions on later days; using a portion
# auto-adds a meal for that day. All auth-gated + CSRF like the rest.

@app.route("/api/nutrition/meal-prep/create", methods=["POST"])
def api_meal_prep_create():
    data = _body()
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
    data = _body()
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
    data = _body()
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
    data = _body()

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


@app.route("/api/finance/<int:entry_id>", methods=["DELETE"])
def api_finance_delete(entry_id):
    if db.delete_transaction(entry_id):
        return jsonify({"ok": True})
    return jsonify({"error": "That entry isn't there any more."}), 404


# ── Body / gym (PBs + body weight only — workout logging removed) ──────────────

@app.route("/api/gym")
def api_gym():
    return jsonify({
        "pbs": db.get_pbs(),
        "body_weight": db.get_body_weight(30),
    })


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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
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
    d = _body()
    if "split_name" in d and not (d.get("split_name") or "").strip():
        return jsonify({"error": "split_name cannot be empty"}), 400
    ok = db.update_workout_plan(
        split_name=d.get("split_name"),
        description=d.get("description"),
        notes=d.get("notes"))
    if not ok:
        return jsonify({"error": "nothing to update"}), 400
    return jsonify({"ok": True, "plan": db.get_workout_plan()})


@app.route("/api/gym/plan/progression/<path:exercise_name>", methods=["POST"])
def api_gym_plan_progression_update(exercise_name):
    """Edit a progression target. Start values are immutable — they record where
    the roadmap began."""
    d = _body()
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
    data = _body()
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
    data = _body()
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
    data = _body()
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
    tests; in normal use the season and the hour decide."""
    if hour is None:
        hour = datetime.now().hour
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
        d = _body()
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
    d = _body()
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
    d = _body()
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
        i = _body().get("i")
        if type(i) is not int:
            return jsonify({"error": "pick a picture"}), 400
        return jsonify({"ok": True, "image_url": si.use(f, i, FRAGRANCE_UPLOAD_DIR)})
    except si.PictureError as e:
        return jsonify({"error": str(e)}), 502


# ── Money ──────────────────────────────────────────────────────────────────────


# ── ASFA: water / hydration intake ────────────────────────────────────────────


# ── Obsidian sync (local markdown daily logs) ──────────────────────────────────


@app.route("/api/asfa/focus/today")
def api_focus_today():
    return jsonify({"focus_seconds_today": db.get_focus_seconds_today(_today())})


@app.route("/api/asfa/focus/session", methods=["POST"])
def api_focus_session():
    """Log a completed Lock In session. Body: {duration_seconds}. The server
    timestamps it (now - duration → now) so the day-rollover stays consistent."""
    d = _body()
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
        d = _body()
        db.save_reflection(_today(), int(d.get("score", 5)), d.get("content", ""))
        return jsonify({"ok": True})
    return jsonify(db.get_reflections(7))


@app.route("/api/goals", methods=["GET", "POST"])
def api_goals():
    if request.method == "POST":
        d = _body()
        title = d.get("title", "").strip()
        if not title:
            return jsonify({"error": "Give the goal a name."}), 400
        db.add_goal(title[:200], d.get("target", "")[:300])
        return jsonify({"ok": True})
    return jsonify(db.get_goals())


@app.route("/api/goals/<int:goal_id>", methods=["PATCH"])
def api_update_goal(goal_id):
    progress = int(_body().get("progress", 0))
    db.update_goal_progress(goal_id, max(0, min(100, progress)))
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
        d = _body()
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


# ── System ─────────────────────────────────────────────────────────────────────

@app.route("/api/system/jobs")
def api_system_jobs():
    from services import scheduler
    return jsonify(scheduler.jobs())


@app.route("/api/system/channels")
def api_system_channels():
    """Which ways of reaching you could work right now. Says yes or no, never a token or a path."""
    from services import alerts, obsidian_sync
    return jsonify({"telegram": alerts.telegram_configured(), "vault": os.path.isdir(obsidian_sync.vault())})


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


@app.route("/mission-control")
def mission_control():
    return render_template("mission_control.html", active="mission")


# ── Scout — part-time job hunter ───────────────────────────────────────────────

@app.route("/scout")
def scout_page():
    return redirect(url_for("scout_roles_page"))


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
    from services import scout_roles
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
    payload = _body()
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
    payload = _body()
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
    payload = _body()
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
    payload = _body()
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
    payload = _body()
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
    payload = _body()
    ok = db.update_saved_search(search_id,
                                enabled=payload.get("enabled"),
                                channels=payload.get("channels"))
    return jsonify({"ok": ok})


@app.route("/scout/employers")
def scout_employers_page():
    """Apprenticeship employer watchlist — list, toggle watching, add."""
    return redirect(url_for("scout_roles_page") + "#employers")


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


@app.route("/api/scout/jobs/active")
def api_scout_jobs_active():
    """Listings still inside their JOB_ACTIVE_DAYS window (archived_at IS NULL).
    Takes the same ?source=/?location=/?new_only= filters as /api/scout/jobs."""
    return jsonify(_scout_listing_rows(archived=False))


@app.route("/api/scout/employers", methods=["GET", "POST"])
def api_scout_employers():
    """The apprenticeship employer watchlist. GET lists, POST adds."""
    from models import Employer
    from models import db as orm

    if request.method == "POST":
        d = _body()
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

    d = _body()
    if "watching" in d:
        emp.watching = bool(d["watching"])
    for field in ("aliases", "sector", "notes"):
        if field in d:
            setattr(emp, field, (d.get(field) or "").strip())
    if "priority" in d:
        emp.priority = int(d["priority"] or 2)
    orm.session.commit()
    return jsonify({"ok": True, "employer": emp.to_dict()})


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
    d = _body()
    job_id = d.get("job_id")
    if not job_id:
        return jsonify({"error": "job_id required"}), 400
    db.mark_scout_job_applied(job_id)
    return jsonify({"ok": True})


@app.route("/api/scout/applications", methods=["GET", "POST"])
def api_scout_applications():
    if request.method == "POST":
        d = _body()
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
    d = _body()
    status = (d.get("status") or "").strip()
    if not status:
        return jsonify({"error": "status required"}), 400
    db.update_scout_application_status(app_id, status, d.get("notes"))
    return jsonify({"ok": True})


@app.route("/api/scout/applications/<int:app_id>", methods=["DELETE"])
def api_scout_application_delete(app_id):
    db.delete_scout_application(app_id)
    return jsonify({"ok": True})


# ── Agent data layer: memory / audit / error budgets (Phase 3) ────────────────
# All auth-required (not in _PUBLIC_ENDPOINTS). Read endpoints for the three-tier
# memory, audit trail, and error budgets, plus episodic logging + budget init.


# ── Phase 5: control surfaces — skill registry + plan decomposition ────────────


def _logged_scan(name, action):
    """Run one scan and record how it went. A scan that fails must never take the scheduler with it."""
    started, outcome, found = datetime.now(), "success", {}
    try:
        found = action()
        logger.info("%s: %s", name, found)
    except Exception:
        outcome = "failure"
        logger.exception("%s failed", name)
    try:
        db.log_audit("scout", name, outcome, reason="scheduled scan", details=found,
                     duration_ms=int((datetime.now() - started).total_seconds() * 1000))
    except Exception as e:
        logger.error("scan audit failed: %s", e)


def _tell_scout(n, what):
    if n and db.get_notification_prefs().get("job_alerts_enabled"):
        from services import alerts
        alerts.tell(f"Scout found {n} new {what}{'' if n == 1 else 's'}.", "scout")


def scout_daily_scan():
    """Part-time jobs, each morning."""
    def go():
        from services import scout
        n = scout.scan()
        _tell_scout(n, "part-time job")
        return {"new_jobs": n}
    _logged_scan("daily_scan", go)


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
    """Every APPRENTICESHIP_POLL_MINUTES: scan gov.uk, then check your saved searches against what it found.

    Separate from the daily job scan because these move faster, and noticing that one has closed takes several looks a
    day. It needs an app context, since that half of Scout uses SQLAlchemy."""
    def go():
        from services import apprenticeships, scout_roles
        with app.app_context():
            summary = apprenticeships.scan_apprenticeships()
        if summary.get("alerted") and db.get_notification_prefs().get("job_alerts_enabled"):
            from services import alerts
            n = summary["alerted"]
            alerts.tell(f"{n} new role{'' if n == 1 else 's'} from employers you're watching.", "scout")
        scout_roles.run_saved_searches()
        return summary
    _logged_scan("apprenticeship_scan", go)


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
    data = _body()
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


def _start_background():
    """Start the scheduler once. Every job is registered through _safe_add, so one bad job can't stop the others."""
    if os.environ.get("ASFA_BG_STARTED"):
        return
    os.environ["ASFA_BG_STARTED"] = "1"
    from services.apprenticeships import poll_minutes
    from services.scheduler import HOUSEKEEPING, _safe_add, start_scheduler

    sched = start_scheduler()
    _safe_add(sched, scout_daily_scan, "cron", hour=6, minute=0, id="scout_daily_scan", **HOUSEKEEPING)
    # Every few hours, so gov.uk isn't hammered, and details an hour apart in small batches.
    _safe_add(sched, apprenticeship_scan_job, "interval", minutes=poll_minutes(), id="apprenticeship_scan", **HOUSEKEEPING)
    _safe_add(sched, apprenticeship_detail_job, "interval", minutes=60, id="apprenticeship_detail_fetch", **HOUSEKEEPING)


_start_background()


if __name__ == "__main__":
    # Only this Mac, and never the debugger: it runs whatever code it is sent.
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5000)))
