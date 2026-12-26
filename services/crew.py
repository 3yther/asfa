"""The crew: thirteen agents, each with one real job.

Every job is plain code over things ASFA can actually see (its own database, its log, the Mac it runs on, public package and
repository data). None needs an API key or credit. A job returns a one-line headline and a list of findings, and every
finding is something that is true right now, with a link when there is somewhere useful to go.

  level: "ok" nothing to do, "note" worth knowing, "act" worth doing.
"""
import json
import logging
import os
import re
import shutil
import stat
import subprocess
import threading
import time
from datetime import date, datetime, timedelta

import requests

import database as db
from services.hive import _nice, _open_roles, _rows

logger = logging.getLogger("asfa.crew")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = "3yther/asfa"
PH = "%s"


def _ready():
    """ASFA makes some tables the first time they're used, so touch them before reading them directly."""
    t = db.today_str()
    db.get_daily_macros(t)
    db.get_sleep(t)
    db.get_spending(1)
    db.get_steps_day_total(t)


def _f(text, detail="", level="note", page=None):
    return {"t": text, "d": detail, "level": level, "page": page}


def _today():
    return datetime.strptime(db.today_str(), "%Y-%m-%d").date()


def _day(v):
    return datetime.strptime(str(v)[:10], "%Y-%m-%d").date()


def _n(n, word, many=None):
    return f"{n:,} {word if n == 1 else many or word + 's'}"


def _git(*a):
    r = subprocess.run(["git", "-C", ROOT, *a], capture_output=True, text=True, timeout=20)
    return r.stdout.strip() if r.returncode == 0 else ""


# ── the jobs ────────────────────────────────────────────────────────────────

def nexus():
    """Reads everyone else's latest report and puts what matters first."""
    out = []
    for a in CREW:
        if a["id"] == "nexus":
            continue
        rep = report(a["id"])
        if not rep:
            continue
        if not rep["ok"]:
            out.append(_f(f"{a['name']} couldn't finish", rep["headline"], "act"))
        out += [{**x, "d": x["d"] or a["job"], "from": a["id"]} for x in rep["items"] if x["level"] == "act"]
    if not out:
        return "Nothing needs you", [_f("Every report is clear", level="ok")]
    return f"{_n(len(out), 'thing')} to look at", out[:12]


def sentinel():
    """Checks that ASFA is still private to this Mac and that no secret has leaked into the code."""
    out = []
    env = os.path.join(ROOT, ".env")
    if os.path.exists(env):
        if stat.S_IMODE(os.stat(env).st_mode) & 0o077:
            out.append(_f("Your keys file can be read by other accounts", "Run: chmod 600 .env", "act"))
        if _git("ls-files", ".env"):
            out.append(_f("Your keys file is being tracked by git", "It must never be committed", "act"))
    pats = re.compile(r"sk-ant-[\w-]{20,}|ghp_\w{30,}|github_pat_\w{30,}|\b\d{9,10}:AA[\w-]{32,}|AIza[\w-]{35}|-----BEGIN (?:RSA |EC )?PRIVATE KEY")
    hits = []
    for f in _git("ls-files").splitlines():
        p = os.path.join(ROOT, f)
        if not f.endswith((".py", ".js", ".html", ".md", ".json", ".css", ".txt", ".example", ".sh", ".yml", ".yaml")) or not os.path.exists(p) or os.path.getsize(p) > 2_000_000:
            continue
        with open(p, encoding="utf-8", errors="ignore") as fh:
            if pats.search(fh.read()):
                hits.append(f)
    for f in hits:
        out.append(_f(f"Something shaped like a key is in {f}", "The repository is public, so replace that key", "act"))
    fails = _rows("SELECT COUNT(*) AS n FROM auth_failures WHERE CAST(attempted_at AS TEXT) >= %s", ((_today() - timedelta(days=7)).isoformat(),)) if _has("auth_failures", "attempted_at") else [{"n": 0}]
    if fails[0]["n"]:
        out.append(_f(f"{_n(fails[0]['n'], 'failed login')} this week", level="act" if fails[0]["n"] > 5 else "note"))
    if db.USE_POSTGRES:
        la = _rows("SHOW listen_addresses")[0]["listen_addresses"]
        if la not in ("localhost", "127.0.0.1", ""):
            out.append(_f("The database accepts connections from other computers", f"listen_addresses is {la}", "act"))
    if not out:
        return "Private and locked down", [_f("ASFA only answers this Mac", level="ok"), _f("No keys in the code", level="ok"), _f("No failed logins this week", level="ok")]
    return _n(len(out), "thing") + " to check", out


def warden():
    """Watches backups, disk space and whether ASFA is up to date."""
    out = []
    d = os.path.expanduser(os.environ.get("BACKUP_DIR", "~/Amir/Backups/asfa/nightly"))
    files = sorted((os.path.join(d, f) for f in os.listdir(d) if f.endswith(".dump")), key=os.path.getmtime) if os.path.isdir(d) else []
    if files:
        age = (time.time() - os.path.getmtime(files[-1])) / 3600
        size = os.path.getsize(files[-1]) / 1e6
        ago = "under an hour ago" if age < 1 else f"{_n(round(age), 'hour')} ago" if age < 48 else f"{_n(round(age / 24), 'day')} ago"
        out.append(_f(f"Last backup {ago}", f"{size:.1f} MB, {_n(len(files), 'copy', 'copies')} kept", "act" if age > 50 else "ok"))
    else:
        out.append(_f("No backups found", d, "act"))
    use = shutil.disk_usage(ROOT)
    free = use.free / 1e9
    out.append(_f(f"{free:.0f} GB free on this Mac", f"{use.used / use.total * 100:.0f}% full", "act" if free < 10 else "ok"))
    if db.USE_POSTGRES:
        out.append(_f(f"Database is {_rows('SELECT pg_database_size(current_database()) AS n')[0]['n'] / 1e6:.0f} MB", level="ok"))
    if _git("rev-parse", "HEAD"):
        dirty = [x for x in _git("status", "--porcelain").splitlines() if not x.startswith("??")]
        if dirty:
            out.append(_f(f"{_n(len(dirty), 'file')} changed but not saved to git", level="act"))
        ahead = _git("rev-list", "--count", "@{u}..HEAD")
        if ahead and ahead != "0":
            out.append(_f(f"{_n(int(ahead), 'change')} not pushed to GitHub", level="act"))
    bad = [x for x in out if x["level"] == "act"]
    return (_n(len(bad), "thing") + " to fix" if bad else "Backed up and healthy"), out


def incident():
    """Reads ASFA's own log and groups what went wrong in it."""
    p = os.path.expanduser(os.environ.get("ASFA_LOG", "~/Library/Logs/ASFA/asfa.log"))
    if not os.path.exists(p):
        return "No log to read", [_f("ASFA's log isn't where I expected", p, "note")]
    with open(p, "rb") as fh:
        fh.seek(max(0, os.path.getsize(p) - 1_500_000))
        text = fh.read().decode("utf-8", "ignore")
    text = text[max(text.rfind("[INFO] Starting gunicorn"), text.rfind("Starting gunicorn"), 0):]   # since the last start
    text = re.sub(r"\b\d{8,10}:[\w-]{30,}", "[key]", text)
    groups = {}
    for m in re.finditer(r"^ERROR:([\w.]+):(.*)$", text, re.M):
        msg = re.sub(r"\d+", "#", m[2])[:110]
        g = groups.setdefault((m[1], msg), [0, m[2][:160]])
        g[0] += 1
    out = [_f(v[1][:90], f"{k[0].replace('asfa.', '').replace('services.', '')}, {_n(v[0], 'time')}", "act" if v[0] > 20 else "note") for k, v in sorted(groups.items(), key=lambda kv: -kv[1][0])[:8]]
    if not out:
        return "No errors since the last start", [_f("The log is clean", level="ok")]
    return _n(len(groups), "kind") + " of error since the last start", out


def ghost():
    """Looks for entries that can't be right, so your totals stay honest."""
    _ready()
    out = []
    for r in _rows("SELECT date, food_name, COUNT(*) AS n FROM meals GROUP BY date, food_name, calories, time HAVING COUNT(*) > 1 AND time IS NOT NULL ORDER BY date DESC")[:4]:
        out.append(_f(f"{r['food_name']} is logged {r['n']} times at the same minute", _nice(r["date"]), "act", "/nutrition"))
    for r in _rows("SELECT date, food_name, calories, protein, carbs, fat FROM meals WHERE calories > 50 ORDER BY date DESC, id DESC"):
        est = 4 * float(r["protein"] or 0) + 4 * float(r["carbs"] or 0) + 9 * float(r["fat"] or 0)
        if float(r["calories"]) > 5000:
            out.append(_f(f"{r['food_name']} is logged at {float(r['calories']):,.0f} calories", f"{_nice(r['date'])}, probably a typing slip. Its macros add up to {est:,.0f}", "act" if (_today() - _day(r["date"])).days <= 30 else "note", "/nutrition"))
        elif est and abs(est - float(r["calories"])) > max(150, .45 * float(r["calories"])):
            out.append(_f(f"{r['food_name']}: calories don't match its macros", f"{_nice(r['date'])}, {float(r['calories']):.0f} logged, macros add up to {est:.0f}", "note", "/nutrition"))
        if len(out) >= 7:
            break
    for r in _rows("SELECT id, date FROM gym_sessions WHERE end_time IS NULL ORDER BY date DESC")[:3]:
        out.append(_f("A workout was never finished", _nice(r["date"]), "act", "/gym"))
    n = _rows("SELECT COUNT(*) AS n FROM gym_sets WHERE reps IS NULL OR reps <= 0")[0]["n"]
    if n:
        out.append(_f(f"{_n(n, 'set')} with no reps", level="note", page="/gym"))
    return (_n(len(out), "entry", "entries") + " look wrong" if out else "Your logs add up"), out or [_f("No duplicates or impossible numbers", level="ok")]


def axiom():
    """Follows ASFA's code on GitHub: open pull requests and work left on branches."""
    h = {"Accept": "application/vnd.github+json"}
    r = requests.get(f"https://api.github.com/repos/{REPO}/pulls?state=open&per_page=30", headers=h, timeout=15)
    r.raise_for_status()
    prs = r.json()
    out = [_f(p["title"], f"open since {_nice(p['created_at'])}", "note", p["html_url"]) for p in prs[:8]]
    b = requests.get(f"https://api.github.com/repos/{REPO}/compare/main...mac-hosting", headers=h, timeout=15)
    if b.ok and b.json().get("ahead_by"):
        out.insert(0, _f(f"This Mac's version is {_n(b.json()['ahead_by'], 'change')} ahead of main", "Merge mac-hosting when you're happy with it", "note", f"https://github.com/{REPO}/compare/main...mac-hosting"))
    return (_n(len(prs), "open pull request") if prs else "No open pull requests"), out or [_f("Nothing waiting on GitHub", level="ok")]


def pyro():
    """Checks every Python package ASFA uses against the public list of known security holes."""
    out, seen = [], 0
    with open(os.path.join(ROOT, "requirements.txt"), encoding="utf-8") as fh:
        pins = re.findall(r"^([A-Za-z0-9_.-]+)==([\w.]+)", fh.read(), re.M)
    for name, ver in pins:
        r = requests.get(f"https://pypi.org/pypi/{name}/{ver}/json", timeout=12)
        if not r.ok:
            continue
        seen += 1
        v = [x for x in r.json().get("vulnerabilities") or [] if not x.get("withdrawn")]
        if v:
            fixed = sorted({f for x in v for f in x.get("fixed_in") or []}, key=lambda s: [int(p) if p.isdigit() else 0 for p in s.split(".")])
            out.append(_f(f"{name} {ver} has {_n(len(v), 'known problem')}", f"fixed in {fixed[-1]}" if fixed else "no fix yet", "note"))
    if not out:
        return f"{_n(seen, 'package')} checked, all clear", [_f("No known security holes", level="ok")]
    return f"{_n(len(out), 'package')} to update", out


def pixel():
    """Keeps the shelf looking right: finds bottles with no picture."""
    rows = db.get_fragrances()
    from services.scent_images import has_picture
    miss = [r for r in rows if not has_picture(r)]
    if not miss:
        return "Every bottle has its picture", [_f(f"{_n(len(rows), 'bottle')} on the shelf", level="ok", page="/fragrances")]
    return f"{_n(len(miss), 'bottle')} without a picture", [_f(r["name"], r["brand"], "note", "/fragrances") for r in miss]


def find_pictures():
    from services import scent_images as si
    done, left = si.fill_missing(os.path.join(ROOT, "static", "uploads", "fragrances"))
    run("pixel")
    if not done and not left:
        return {"ok": True, "message": "Every bottle already has one."}
    return {"ok": bool(done), "message": f"Found {_n(len(done), 'picture')}." + (f" Still missing: {', '.join(left)}." if left else "")}


def oracle():
    """Researches apprenticeships: what's new, what closes soon, who is hiring most."""
    t, roles = _today(), _open_roles(db.today_str())
    if not roles:
        return "No open roles found yet", [_f("Scout hasn't found any Level 4+ roles", "It scans through the day", "note", "/scout/roles")]
    out = []
    for r in roles:
        if r["closing_date"]:
            left = (_day(r["closing_date"]) - t).days
            if left <= 7:
                out.append(_f(f"{r['title']}", f"{r['company']}, closes " + ("today" if left == 0 else "tomorrow" if left == 1 else f"in {left} days"), "act" if left <= 3 else "note", "/scout/roles"))
    out = out[:6]
    new = [r for r in roles if str(r["found_date"] or "")[:10] >= (t - timedelta(days=1)).isoformat()]
    if new:
        out.append(_f(f"{_n(len(new), 'role')} found since yesterday", level="note", page="/scout/roles"))
    by = {}
    for r in roles:
        by[r["company"]] = by.get(r["company"], 0) + 1
    top = sorted(by.items(), key=lambda kv: -kv[1])[:3]
    out.append(_f("Hiring most: " + ", ".join(f"{k} ({v})" for k, v in top), level="ok", page="/scout/roles"))
    return f"{_n(len(roles), 'open role')}, {sum(1 for x in out if 'closes' in x['d'])} closing this week", out


def _lifts():
    rows = _rows("SELECT e.name, s.date, g.weight_kg, g.reps FROM gym_sets g JOIN gym_sessions s ON s.id = g.session_id "
                 "JOIN gym_exercises e ON e.id = g.exercise_id WHERE g.weight_kg > 0 AND g.reps > 0 ORDER BY s.date")
    by = {}
    for r in rows:
        by.setdefault(r["name"], {}).setdefault(str(r["date"])[:10], []).append((float(r["weight_kg"]), int(r["reps"])))
    return by


def quant():
    """Works out which lifts are going up and which have stalled, from your estimated one-rep max."""
    out, up, flat = [], 0, 0
    for name, days in _lifts().items():
        if len(days) < 4:
            continue
        best = [max(w * (1 + r / 30) for w, r in s) for _, s in sorted(days.items())]
        k = max(2, len(best) // 3)
        a, b = sum(best[:k]) / k, sum(best[-k:]) / k
        ch = (b - a) / a * 100
        if ch >= 3:
            up += 1
        elif ch < 1:
            flat += 1
        out.append((ch, _f(f"{name} {'up' if ch >= 0 else 'down'} {abs(ch):.0f}%", f"{a:.0f} to {b:.0f} kg estimated max over {len(best)} sessions", "note" if ch < 1 else "ok", "/gym")))
    if not out:
        return "Not enough training logged yet", [_f("I need four sessions of a lift to see a trend", level="note", page="/gym")]
    out.sort(key=lambda x: -x[0])
    items = [x for _, x in out]
    return f"{_n(up, 'lift')} climbing, {flat} stalled", items[:6] + [x for x in items[6:] if x["level"] == "note"][-4:]


def _targets():
    out = []
    for name, days in _lifts().items():
        d, s = sorted(days.items())[-1]
        top = max(w for w, _ in s)
        reps = [r for w, r in s if w == top]
        step = 2.5 if top >= 30 else 1
        if min(reps) >= 10:
            goal, why = f"{top + step:g} kg x 8", f"you got {min(reps)} at {top:g} kg"
        else:
            goal, why = f"{top:g} kg x {min(min(reps) + 1, 12)}", f"last time {min(reps)} at {top:g} kg"
        out.append((len(days), d, _f(f"{name}: {goal}", f"{why}, {_nice(d)}", "note", "/gym")))
    out.sort(key=lambda x: (-x[0], x[1]))
    return out


def targets():
    return [x[2] for x in _targets()]


def forge():
    """Builds the targets for your next session from what you managed last time."""
    out = _targets()
    if not out:
        return "No lifts to plan from yet", [_f("Log a workout and I'll set your next targets", level="note", page="/gym")]
    last = max(_day(x[1]) for x in out)
    gap = (_today() - last).days
    items = [x[2] for x in out[:10]]
    if gap >= 14:
        items.insert(0, _f(f"{gap} days since your last logged workout", "If you've had a break, start about 15% lighter than these targets", "act", "/gym"))
    return "Targets ready for your next session", items


def ledger():
    """Adds up this month's spending and compares it with last month."""
    _ready()
    t = _today()
    rows = _rows("SELECT date, amount, category FROM spending WHERE date >= %s", ((t.replace(day=1) - timedelta(days=1)).replace(day=1).isoformat(),))
    this = [r for r in rows if _day(r["date"]) >= t.replace(day=1) and float(r["amount"]) > 0]
    prev = [r for r in rows if _day(r["date"]) < t.replace(day=1) and float(r["amount"]) > 0]
    if not this:
        return "No spending logged this month", [_f("Tell Claude what you spend and I'll keep the total", level="note")]
    tot, was = sum(float(r["amount"]) for r in this), sum(float(r["amount"]) for r in prev)
    by = {}
    for r in this:
        by[r["category"]] = by.get(r["category"], 0) + float(r["amount"])
    out = [_f(f"£{v:,.2f} on {k}", level="ok") for k, v in sorted(by.items(), key=lambda kv: -kv[1])[:6]]
    if was:
        out.insert(0, _f(f"Last month came to £{was:,.2f}", level="ok"))
    return f"£{tot:,.2f} so far this month", out


def week_note(today=None):
    """The last seven days as a short note, from facts only."""
    _ready()
    t = today or _today()
    a = (t - timedelta(days=6)).isoformat()
    L = [f"# ASFA week, {_nice(a)} to {_nice(t)}", ""]
    s = _rows("SELECT COUNT(DISTINCT s.id) AS n, COUNT(g.id) AS sets FROM gym_sessions s LEFT JOIN gym_sets g ON g.session_id = s.id WHERE s.date >= %s AND s.date <= %s", (a, t.isoformat()))[0]
    L.append(f"- Training: {_n(s['n'], 'session')}, {_n(s['sets'], 'set')}")
    m = _rows("SELECT date, SUM(calories) AS c, SUM(protein) AS p FROM meals WHERE date >= %s AND date <= %s GROUP BY date", (a, t.isoformat()))
    L.append(f"- Food: {sum(float(r['c'] or 0) for r in m) / len(m):,.0f} calories and {sum(float(r['p'] or 0) for r in m) / len(m):.0f} g protein a day, over {_n(len(m), 'day')} logged" if m else "- Food: nothing logged")
    z = _rows("SELECT duration FROM sleep WHERE date >= %s AND date <= %s", (a, t.isoformat()))
    L.append(f"- Sleep: {sum(float(r['duration']) for r in z) / len(z):.1f} hours a night, {_n(len(z), 'night')} logged" if z else "- Sleep: nothing logged")
    st = [db.get_steps_day_total((t - timedelta(days=i)).isoformat()) for i in range(7)]
    L.append(f"- Steps: {sum(st):,}" if sum(st) else "- Steps: nothing logged")
    L.append(f"- Scout: {_n(len(_open_roles(t.isoformat())), 'open role')} at Level 4 and above")
    return L


def auto_docs():
    """Writes the week up as a note. It saves to Obsidian only when you press the button."""
    lines = week_note()
    return "This week's note is ready", [_f(x[2:], level="ok") for x in lines[2:]]


def save_week_note():
    vault = os.path.expanduser(os.environ.get("CREW_VAULT", "~/Library/Mobile Documents/iCloud~md~obsidian/Documents/Amir"))
    if not os.path.isdir(vault):
        return {"ok": False, "message": "I couldn't find your Obsidian vault."}
    t = _today()
    d = os.path.join(vault, "Life", "ASFA Weeks")
    os.makedirs(d, exist_ok=True)
    name = f"ASFA week {t.isoformat()}.md"
    body = "---\ntags: [asfa, ai-written]\n---\n\n" + "\n".join(week_note(t)) + "\n\nPart of [[Life]].\n"
    with open(os.path.join(d, name), "w", encoding="utf-8") as fh:
        fh.write(body)
    return {"ok": True, "message": f"Saved to Obsidian in Life, ASFA Weeks, as “{name[:-3]}”."}


def _has(table, col):
    try:
        _rows(f"SELECT {col} FROM {table} LIMIT 1")
        return True
    except Exception:
        return False


# every: hours between runs. Order is the order on screen; orbit is the ring in Mission Control.
CREW = [
    {"id": "nexus", "name": "Nexus", "role": "Coordinator", "job": "Puts what matters first", "every": 1, "fn": nexus},
    {"id": "oracle", "name": "Oracle", "role": "Researcher", "job": "Watches apprenticeships", "every": 3, "fn": oracle},
    {"id": "forge", "name": "Forge", "role": "Coach", "job": "Sets your next gym targets", "every": 6, "fn": forge},
    {"id": "quant", "name": "Quant", "role": "Analyst", "job": "Tracks which lifts are climbing", "every": 12, "fn": quant},
    {"id": "ghost", "name": "Ghost", "role": "Debugger", "job": "Finds entries that can't be right", "every": 6, "fn": ghost},
    {"id": "ledger", "name": "Ledger", "role": "Bookkeeper", "job": "Adds up your spending", "every": 12, "fn": ledger},
    {"id": "auto-docs", "name": "Auto-Docs", "role": "Writer", "job": "Writes up your week", "every": 12, "fn": auto_docs, "action": {"label": "Save to Obsidian", "do": save_week_note}},
    {"id": "pixel", "name": "Pixel", "role": "Designer", "job": "Finds bottles with no picture", "every": 24, "fn": pixel, "action": {"label": "Find the missing pictures", "do": find_pictures}},
    {"id": "warden", "name": "Warden", "role": "Engineer", "job": "Checks backups and disk space", "every": 3, "fn": warden},
    {"id": "sentinel", "name": "Sentinel", "role": "Security", "job": "Keeps ASFA private", "every": 6, "fn": sentinel},
    {"id": "incident-responder", "name": "Incident", "role": "First aid", "job": "Reads the error log", "every": 1, "fn": incident},
    {"id": "axiom", "name": "Axiom", "role": "Reviewer", "job": "Follows the code on GitHub", "every": 24, "fn": axiom},
    {"id": "pyro", "name": "Pyro", "role": "Python", "job": "Checks packages for security holes", "every": 72, "fn": pyro},
]
BY = {a["id"]: a for a in CREW}
_running, _lock = set(), threading.Lock()


def report(aid):
    try:
        return json.loads(db.kv_get(f"crew:{aid}") or "null")
    except ValueError:
        return None


def run(aid):
    """Do one agent's job now and keep the report. Never raises."""
    a = BY[aid]
    with _lock:
        if aid in _running:
            return report(aid)
        _running.add(aid)
    t0 = time.time()
    try:
        head, items = a["fn"]()
        ok = True
    except requests.RequestException:
        ok, head, items = False, "Couldn't get online", [_f("I'll try again later", "The Mac may be offline", "note")]
    except Exception as e:
        logger.exception("crew %s failed", aid)
        ok, head, items = False, "Something went wrong", [_f(type(e).__name__, str(e)[:140], "note")]
    finally:
        with _lock:
            _running.discard(aid)
    rep = {"ok": ok, "headline": head, "items": items, "at": time.time(), "ms": int((time.time() - t0) * 1000)}
    db.kv_set(f"crew:{aid}", json.dumps(rep))
    hist = _history()
    hist.insert(0, {"id": aid, "h": head, "at": rep["at"], "ok": ok})
    db.kv_set("crew:history", json.dumps(hist[:60]))
    return rep


def _history():
    try:
        return json.loads(db.kv_get("crew:history") or "[]")
    except ValueError:
        return []


def due(now=None):
    now = now or time.time()
    out = []
    for a in CREW:
        rep = report(a["id"])
        if not rep or now - rep["at"] >= a["every"] * 3600 - 60:
            out.append(a["id"])
    return out


def tick():
    """Run whoever is due. Called often and cheap when nobody is, so a Mac that was asleep simply catches up."""
    ids = due()
    for aid in [i for i in ids if i != "nexus"]:
        run(aid)
    if ids:
        run("nexus")      # last, so it reads fresh reports


def run_all():
    for a in CREW[1:]:
        run(a["id"])
    return run("nexus")


def view():
    now, out = time.time(), []
    for a in CREW:
        rep = report(a["id"])
        worst = "wait" if not rep else "fail" if not rep["ok"] else "act" if any(x["level"] == "act" for x in rep["items"]) else "note" if any(x["level"] == "note" for x in rep["items"]) else "ok"
        out.append({**{k: a[k] for k in ("id", "name", "role", "job", "every")}, "how": (a["fn"].__doc__ or "").strip(), "running": a["id"] in _running,
                    "state": worst, "report": rep, "ago": now - rep["at"] if rep else None, "action": a["action"]["label"] if a.get("action") else None})
    return {"crew": out, "history": _history()[:30], "now": now}


def act(aid):
    a = BY.get(aid)
    return a["action"]["do"]() if a and a.get("action") else {"ok": False, "message": "Nothing to do there."}
