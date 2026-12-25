"""Bottle pictures from Google Images.

The search goes through SerpAPI (the key Scout already uses). Results are kept for a month, so looking again is free. A
picture is only ever downloaded from ASFA's own saved results, never from an address sent by a page, and it is stored on
this Mac in static/uploads, which git ignores. Plain backgrounds are cut away so the bottle stands on the shelf.
"""
import ipaddress
import json
import logging
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
from io import BytesIO
from urllib.parse import urljoin, urlparse

import requests
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

import database as db

logger = logging.getLogger("asfa.scent_images")
MAX = 8 * 1024 * 1024
KEEP = 30 * 86400
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.4 Safari/605.1.15",
      "Accept": "image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8"}


class PictureError(Exception):
    """A reason a person can read."""


def _query(f):
    name, brand = f["name"], f.get("brand") or ""
    return " ".join(([] if brand.lower() in name.lower() else [brand]) + [name, "100ml spray bottle png -refill"])


def results(f, refresh=False):
    key = f"scent_images:{f['id']}"
    try:
        saved = json.loads(db.kv_get(key) or "null")
    except ValueError:
        saved = None
    if saved and not refresh and time.time() - saved["at"] < KEEP and saved["q"] == _query(f):
        return saved["items"]
    k = os.environ.get("SERPAPI_KEY")
    if not k:
        raise PictureError("There's no SerpAPI key, so I can't search Google Images.")
    try:
        r = requests.get("https://serpapi.com/search", params={"engine": "google_images", "q": _query(f), "hl": "en", "gl": "uk", "safe": "active", "api_key": k}, timeout=25)
        data = r.json()
    except (requests.RequestException, ValueError):
        raise PictureError("Google Images didn't answer. Try again in a minute.") from None   # never log the URL: it holds the key
    if not data.get("images_results"):
        raise PictureError("The free searches for this month are used up." if r.status_code == 429 else "Google Images found nothing for this one.")
    items = [{"url": x["original"], "thumb": x.get("thumbnail") or "", "title": (x.get("title") or "")[:120], "source": (x.get("source") or "")[:60],
              "w": x.get("original_width") or 0, "h": x.get("original_height") or 0}
             for x in data["images_results"][:40] if str(x.get("original", "")).startswith("https://")]
    words = [w for w in f["name"].lower().replace("lattafa", "").split() if len(w) > 2]

    def score(p):
        t = p[1]["title"].lower()
        hit = sum(w in t for w in words) / max(1, len(words))
        bad = sum(w in t for w in ("gift set", "sample", "decant", "deodorant", "review", "shower", "travel spray", "tester", "dupe", "inspired", "refill", "recharge"))
        return -(hit * 4 - bad * 2 + (1 if min(p[1]["w"], p[1]["h"]) >= 500 else 0) - p[0] * .06)
    items = [x for _, x in sorted(enumerate(items), key=score)][:18]
    db.kv_set(key, json.dumps({"at": time.time(), "q": _query(f), "items": items}))
    return items


def _public(host):
    """True only when every address for the host is on the open internet."""
    try:
        return bool(host) and all(ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(host, 443))
    except (OSError, ValueError):
        return False


def _download(url):
    for _ in range(4):
        u = urlparse(url)
        if u.scheme != "https" or not _public(u.hostname):
            raise PictureError("That picture isn't on a public website.")
        with requests.get(url, headers=UA, timeout=20, stream=True, allow_redirects=False) as r:
            if r.is_redirect:
                url = urljoin(url, r.headers["location"])
                continue
            if r.status_code != 200:
                raise PictureError("That website wouldn't share the picture. Try another one.")
            data = b""
            for part in r.iter_content(65536):
                data += part
                if len(data) > MAX:
                    raise PictureError("That picture is too big. Try another one.")
            return data
    raise PictureError("That picture keeps moving. Try another one.")


def _lifter():
    """The macOS cut-out tool, built once from scripts/lift.swift. None anywhere else."""
    if sys.platform != "darwin":
        return None
    src = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts", "lift.swift")
    out = os.path.expanduser("~/Library/Caches/ASFA/lift")
    if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(src):
        if not shutil.which("swiftc", path="/usr/bin:/bin"):
            return None
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if subprocess.run(["/usr/bin/swiftc", "-O", src, "-o", out], capture_output=True, timeout=120).returncode:
            return None
    return out


def lift(img):
    """Returns (cut-out, subject's share of the height), or None if macOS can't help."""
    try:
        tool = _lifter()
        if not tool:
            return None
        img = ImageOps.exif_transpose(img).convert("RGBA")
        img.thumbnail((1200, 1200), Image.LANCZOS)
        flat = Image.new("RGBA", img.size, "white")
        flat.alpha_composite(img)
        with tempfile.TemporaryDirectory() as d:
            a, b = os.path.join(d, "a.png"), os.path.join(d, "b.png")
            flat.convert("RGB").save(a)
            r = subprocess.run([tool, a, b], capture_output=True, text=True, timeout=60)
            if r.returncode:
                return None
            out = Image.open(b).convert("RGBA")
            out.load()
        box = out.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox()
        return (out.crop(box), float(r.stdout.split()[0])) if box else None
    except (OSError, ValueError, IndexError, subprocess.SubprocessError) as e:
        logger.warning("cut-out tool failed: %s", type(e).__name__)
        return None


def cut_out(img):
    """Remove a plain light background. Returns (picture, True) or (picture, False) if the background isn't plain."""
    img = ImageOps.exif_transpose(img)
    img.thumbnail((1000, 1000), Image.LANCZOS)
    img = img.convert("RGBA")
    w, h = img.size
    a = img.getchannel("A")
    if a.getextrema()[0] < 20 and all(a.getpixel(p) < 20 for p in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))):
        return img.crop(a.getbbox()), True
    flat = Image.new("RGBA", img.size, "white")
    flat.alpha_composite(img)
    rgb = flat.convert("RGB")
    r, g, b = rgb.split()
    dark = ImageChops.darker(ImageChops.darker(r, g), b)
    if min(dark.getpixel(p) for p in ((1, 1), (w - 2, 1), (1, h - 2), (w - 2, h - 2))) < 232:
        return rgb, False
    # flood in from the edges, so white inside the bottle or its label stays
    m = Image.new("L", (w + 2, h + 2), 255)
    m.paste(dark.point(lambda v: 255 if v > 236 else 0), (1, 1))
    ImageDraw.floodfill(m, (0, 0), 128)
    keep = m.crop((1, 1, w + 1, h + 1)).point(lambda v: 0 if v == 128 else 255)
    keep = keep.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.9))
    box = keep.point(lambda v: 255 if v > 60 else 0).getbbox()
    if not box or (box[2] - box[0]) * (box[3] - box[1]) < w * h * .05:
        return rgb, False
    rgb.putalpha(keep)
    return rgb.crop(box), True


def use(f, i, folder, need_plain=False):
    """Save result number i as this bottle's picture. Returns its address."""
    items = results(f)
    if not 0 <= i < len(items):
        raise PictureError("That picture isn't in the list any more.")
    try:
        img = Image.open(BytesIO(_download(items[i]["url"])))
        if img.format not in ("JPEG", "PNG", "WEBP", "AVIF") or img.width * img.height > 40_000_000:
            raise PictureError("I can't use that kind of picture. Try another one.")
        img.load()
        got = lift(img)
        img, plain = (got[0], got[1] > .55) if got else cut_out(img)
    except requests.RequestException:
        raise PictureError("That website didn't answer. Try another one.") from None
    except (OSError, ValueError, Image.DecompressionBombError):
        raise PictureError("That picture is damaged. Try another one.") from None
    if need_plain and (not plain or min(img.size) < 120 or img.width * 1.22 > img.height):
        raise PictureError("Not a clean picture of one bottle.")
    for ext in ("jpg", "png", "webp"):
        try:
            os.remove(os.path.join(folder, f"{f['id']}.{ext}"))
        except FileNotFoundError:
            pass
    os.makedirs(folder, exist_ok=True)
    img.save(os.path.join(folder, f"{f['id']}.png"))
    url = f"/static/uploads/fragrances/{f['id']}.png?v={int(time.time())}"
    db.set_fragrance_image(f["id"], url)
    return url


def has_picture(f):
    """A saved address isn't enough: the file behind it can be gone, as it was after leaving Railway."""
    u = (f.get("image_url") or "").split("?")[0]
    return bool(u) and (not u.startswith("/static/") or os.path.exists(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), u.lstrip("/"))))


def fill_missing(folder):
    """Give every bottle without a picture the best clean one. Returns (found, still missing) names."""
    done, left = [], []
    for f in db.get_fragrances():
        if has_picture(f):
            continue
        try:
            n = len(results(f))
        except PictureError as e:
            logger.warning("no pictures for %s: %s", f["name"], e)
            n = 0
        for i in range(min(n, 14)):
            try:
                use(f, i, folder, need_plain=True)
                done.append(f["name"])
                break
            except PictureError:
                continue
        else:
            left.append(f["name"])
    return done, left
