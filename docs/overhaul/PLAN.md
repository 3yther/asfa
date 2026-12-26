# Plan

Every task names the findings it answers. ASFA works after each one: the suite passes and the affected pages are opened again.

| # | Task | Findings | Main files | Risk | How it is checked |
|---|---|---|---|---|---|
| 1 | Stop deleting applications | A01 | `database.py`, `scheduler.py` | Low | New test: a 60-day-old application survives the nightly job |
| 2 | Let daily jobs run late | A02 | `scheduler.py`, `app.py` | Low | New test: no daily job has a short grace time |
| 3 | Safe start, request limit | A06, A23 | `app.py` | Low | Test the limit, read the start line |
| 4 | Bad input gets a tidy answer | A03, A20 | `app.py`, `templates/error.html` | Medium: 90 handlers read JSON | Probe again: no 500s. New test over every write route |
| 5 | Update packages | A05 | `requirements.txt` | Medium | Suite, pip-audit |
| 6 | Remove sign-in | A09, A18 | `app.py`, `login.html`, `system-dashboard.js`, tests | High: it is the gate | Tests for each way in from outside |
| 7 | Remove what can't work | A04, A10, A12, A08 | `app.py`, 17 services, templates | High: size | Suite, start-up, every page, the Claude tools |
| 8 | A small Day page instead of the old dashboard | A11 | `templates/day.html`, `static/js/day.js` | Medium | Every control clicked |
| 9 | One Scout | A13 | `scout_roles.*`, `employers.html` | Medium | Tracker, applications, employers, CSV clicked |
| 10 | Everything local, policy enforced | A14, A15 | `static/`, templates, `app.py` | Medium | Pages with the network cut, no blocked resources |
| 11 | One look for System and Portfolio, labels, small text | A07, A19, A27 | templates, `after.css` | Low | axe scan clean |
| 12 | Reminders you can see | A16 | `alerts.py`, `hive.js`, `system-dashboard.js` | Low | Test, and seen on Command |
| 13 | Obsidian daily note | A17 | `obsidian_sync.py` | Low: writes only its own files | Tests against a temporary vault |
| 14 | A mic that works | A21 | `hive.js`, `desktop/app/main.swift` | Medium: needs the Mac to build | Browser test; Ronin when the Mac is awake |
| 15 | SQLite settings, dead files, docs | A22, A24, A25, A26 | several | Low | Suite, vulture, links in docs |

## Outcome

All fifteen were done, in this order: 1; then 2, 3, 4, 6, 7, 8, 9, 10, 13 and 5 together, because they share the top of `app.py`; then 11, 12 and 14; then 15. What came up along the way is A28 to A36 in `AUDIT.md`, with what isn't resolved.

An existing database opens with every row in place. That was checked on a copy made by the old version: 85 tables, the same counts before and after, three empty tables added.
