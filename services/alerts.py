"""One place that tells you things.

`tell()` always keeps the message, where Command shows it until you clear it. Outside quiet hours it can also show a Mac
notification (switched on in System), and send it to Telegram when a token is set. One channel failing never stops the
others, or the job that called.
"""
import hashlib
import logging
import os
import smtplib
import subprocess
import sys
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

import requests

import database as db

logger = logging.getLogger("asfa.alerts")


def tell(message: str, kind: str = "info"):
    try:
        db.add_notification(message, kind)
    except Exception as e:
        logger.error("couldn't keep the message: %s", e)
    try:
        prefs = db.get_notification_prefs()
        if db.is_within_quiet_hours(prefs):
            return
    except Exception as e:
        logger.error("notification settings unreadable: %s", e)
        return
    if prefs.get("mac_notifications"):
        _mac(message)
    if prefs.get("telegram_notifications"):
        send_telegram(message)


def _mac(message: str):
    """The words are passed as an argument, never built into the script, so nothing in them can run."""
    if sys.platform != "darwin":
        return
    try:
        subprocess.run(["osascript", "-e", "on run argv", "-e", 'display notification (item 1 of argv) with title "ASFA"',
                        "-e", "end run", message[:240]], capture_output=True, timeout=10)
    except Exception as e:
        logger.warning("Mac notification failed: %s", e)


def telegram_configured() -> bool:
    return bool(os.environ.get("TELEGRAM_BOT_TOKEN") and os.environ.get("TELEGRAM_CHAT_ID"))


def _telegram_mark() -> str:
    """Which token was refused, without keeping the token."""
    return hashlib.sha256(os.environ.get("TELEGRAM_BOT_TOKEN", "").encode()).hexdigest()[:16]


def telegram_works() -> bool:
    """Set up, and not refused the last time it was used. A new token starts clean."""
    return telegram_configured() and db.kv_get("telegram_refused") != _telegram_mark()


def send_telegram(message: str) -> bool:
    """Send only. The address holds the token, so errors are logged by type and never with the address."""
    if not telegram_works():
        return False
    try:
        r = requests.post(f"https://api.telegram.org/bot{os.environ['TELEGRAM_BOT_TOKEN']}/sendMessage",
                          json={"chat_id": os.environ["TELEGRAM_CHAT_ID"], "text": message[:4000]}, timeout=10)
        if not r.ok:
            logger.warning("Telegram refused the message: %s", r.status_code)
            if r.status_code in (401, 404):     # the token is wrong or was cancelled, so stop trying it
                db.kv_set("telegram_refused", _telegram_mark())
        return r.ok
    except requests.RequestException as e:
        logger.warning("Telegram send failed: %s", type(e).__name__)
        return False


def smtp_configured() -> bool:
    return bool(os.environ.get("SMTP_HOST"))


def send_email_with_attachments(subject: str, body: str, attachments, to_addr: str = None) -> bool:
    """Email files, for the weekly export. `attachments` is (filename, text) pairs. Returns True once it is sent."""
    user = os.environ.get("SMTP_USER", "")
    to_addr = to_addr or os.environ.get("SUMMARY_EMAIL_TO", "")
    if not smtp_configured() or not to_addr:
        return False
    from_addr = os.environ.get("SUMMARY_EMAIL_FROM", user or to_addr)
    msg = MIMEMultipart()
    msg["Subject"], msg["From"], msg["To"] = subject, from_addr, to_addr
    msg.attach(MIMEText(body, "plain", "utf-8"))
    for filename, content in attachments:
        part = MIMEText(content, "csv", "utf-8")
        part.add_header("Content-Disposition", "attachment", filename=filename)
        msg.attach(part)
    try:
        with smtplib.SMTP(os.environ["SMTP_HOST"], int(os.environ.get("SMTP_PORT", 587)), timeout=30) as server:
            server.ehlo()
            try:
                server.starttls()
                server.ehlo()
            except smtplib.SMTPNotSupportedError:
                if user:          # never send a password in the clear
                    raise
            if user and os.environ.get("SMTP_PASSWORD"):
                server.login(user, os.environ["SMTP_PASSWORD"])
            server.sendmail(from_addr, [to_addr], msg.as_string())
        return True
    except Exception as e:
        logger.warning("Email send failed: %s", e)
        return False
