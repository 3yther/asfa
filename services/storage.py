"""Where this Mac's space goes, for Warden. It measures and reports; it never deletes anything."""
import json
import logging
import os
import re
import shutil
import subprocess
import time

import database as db

logger = logging.getLogger("asfa.storage")
GB = 1e9
WARN, URGENT = 25, 10            # GB free
SAFE, ASK = "Safe to clear", "Only clear it if you don't use it"
# (name, folder, worth mentioning from this many GB, what to say)
PLACES = [
    ("VS Code's saved installers", "~/Library/Application Support/Code/CachedExtensionVSIXs", 1, SAFE),
    ("Spotify's cache", "~/Library/Caches/com.spotify.client", 3, SAFE + ". Downloaded songs may need downloading again"),
    ("Google's caches", "~/Library/Caches/Google", 5, SAFE + ", with Chrome closed"),
    ("npm's cache", "~/.npm", 4, SAFE),
    ("pip's cache", "~/Library/Caches/pip", 2, SAFE),
    ("Homebrew's downloads", "~/Library/Caches/Homebrew", 2, SAFE),
    ("Docker's data", "~/Library/Containers/com.docker.docker", 3, ASK),
    ("Colima's data", "~/.colima", 3, ASK),
    ("Local AI models", "~/.ollama/models", 3, ASK),
    ("UTM's machines", "~/Library/Containers/com.utmapp.UTM", 3, ASK),
    ("Your Downloads folder", "~/Downloads", 5, "Worth a tidy"),
    ("The Bin", "~/.Trash", 2, "Empty it to get this back"),
]
EXTENSIONS = ["~/.vscode/extensions", "~/.cursor/extensions"]


def size(path, seconds=60):
    """Bytes really used on disk, or None when macOS won't let us look."""
    try:
        r = subprocess.run(["du", "-skx", path], capture_output=True, text=True, timeout=seconds)
        if not r.stdout.strip() or (r.returncode and r.stderr.startswith(f"du: {path}:")):
            return None                 # the folder itself is off limits
        return int(r.stdout.split()[0]) * 1024
    except (OSError, ValueError, IndexError, subprocess.SubprocessError):
        return None


def old_extensions(folder):
    """Extension copies the editor no longer lists as installed: (name, how many, bytes)."""
    folder = os.path.expanduser(folder)
    try:
        with open(os.path.join(folder, "extensions.json"), encoding="utf-8") as fh:
            live = {e.get("relativeLocation") or os.path.basename((e.get("location") or {}).get("path", "")) for e in json.load(fh)}
    except (OSError, ValueError, AttributeError):
        return []
    if not live - {""}:
        return []
    by = {}
    for d in os.listdir(folder):
        m = re.match(r"(.+?)-\d+\.\d+", d)
        p = os.path.join(folder, d)
        if m and d not in live and os.path.isdir(p) and not os.path.islink(p):
            by.setdefault(m[1], []).append(p)
    return [(k, len(v), sum(size(p) or 0 for p in v)) for k, v in by.items()]


def _friendly(ext):
    return {"anthropic.claude-code": "Claude Code"}.get(ext, ext.split(".")[-1])


def _gb(b):
    return f"{b / GB:.0f} GB" if b >= 9.5 * GB else f"{b / GB:.1f} GB"


def look():
    """Everything Warden needs: free space, and the places worth mentioning, biggest first."""
    use = shutil.disk_usage(os.path.expanduser("~"))
    found = []
    for name, path, least, say in PLACES:
        p = os.path.expanduser(path)
        b = size(p) if os.path.isdir(p) else None
        if b is not None:
            found.append({"name": name, "path": path, "bytes": b, "say": say, "big": b >= least * GB})
    for folder in EXTENSIONS:
        for ext, n, b in old_extensions(folder):
            found.append({"name": f"{n} old {'copy' if n == 1 else 'copies'} of {_friendly(ext)}", "key": f"old:{ext}", "path": folder,
                          "bytes": b, "say": SAFE + ". The one you use isn't counted", "big": b >= GB})
    # what grew: compared with a reading about a week old
    now = time.time()
    try:
        base = json.loads(db.kv_get("storage:base") or "null")
    except ValueError:
        base = None
    sizes = {x.get("key") or x["name"]: x["bytes"] for x in found}
    if base:
        for x in found:
            was = base["sizes"].get(x.get("key") or x["name"])
            x["grew"] = x["bytes"] - was if was is not None else 0
    if not base or now - base["at"] > 7 * 86400:
        db.kv_set("storage:base", json.dumps({"at": now, "sizes": sizes}))
    return {"free": use.free, "used": use.used / use.total, "places": sorted(found, key=lambda x: -x["bytes"])}


def findings(f):
    """Warden's lines. `f` builds one: (text, detail, level)."""
    s = look()
    free = s["free"] / GB
    low = free < WARN
    out = [f(f"{free:.0f} GB free on this Mac", "Getting tight, so clear something below" if low else f"{s['used'] * 100:.0f}% full", "act" if low else "ok")]
    for x in s["places"]:
        grew = x.get("grew") or 0
        if not x["big"] and grew < 2 * GB:
            continue
        more = f", up {_gb(grew)} this week" if grew >= GB else ""
        # with plenty of room these are only worth knowing; when space is short the safe ones become things to do
        lvl = "act" if (free < URGENT and x["say"].startswith((SAFE, "Empty"))) else "note"
        out.append(f(f"{x['name']}: {_gb(x['bytes'])}{more}", f"{x['say']}. {x['path']}", lvl))
    return out[:8]
