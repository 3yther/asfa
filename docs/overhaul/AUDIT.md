# ASFA audit

Taken on 26 December 2026 from commit `0c4142b`, the version running on the Mac.

## How it was checked

| Check | Result at the start |
|---|---|
| Test suite | 1,317 passed, 1 skipped, 54 s. Coverage 75% of lines |
| Every page opened in Chrome at 1440 and 820 wide, with a WCAG A and AA scan | 17 addresses, no JavaScript errors. Screenshots in `before/`, all with invented data (`scripts/demo_data.py`) |
| Every GET timed, every write sent empty, wrong-type and oversized bodies | 146 crashes, 1 endless request |
| Which routes anything calls | 283 routes. 90 belong to features that are dead, broken or being removed |
| Static checks: ruff, vulture, bandit, pip-audit | 1 undefined name, 47 unused functions, 8 packages with published security holes |

Not every line of the 29,000 was read by eye. `app.py`'s access code, the scheduler, the crew, and everything named below were; the rest was covered by the checks above.

## Findings

High means lost data, wrong information about you, a crash or a security hole. Medium means something you would notice. Low is tidiness.

| ID | Severity | Area | What is wrong | Evidence | Fix |
|---|---|---|---|---|---|
| A01 | High | Data loss | A nightly job permanently deletes every entry in the applications log 14 days after its date, whatever its stage | `database.py:4879`, `services/scheduler.py:541` | Never delete applications. Only untouched automatic listings may be cleared |
| A02 | High | Scheduler | Daily jobs give up if they are 60 seconds late. A laptop is asleep at most of those times (00:00, 02:00, 03:00), so they rarely run | `services/scheduler.py`, every `misfire_grace_time=60` | Let daily jobs run late, once, when the Mac wakes [S3] |
| A03 | High | Errors | A list, or text where a number belongs, crashes 146 of the writes with a raw error page | Sending every write empty, wrong-type and oversized bodies. Now `tests/test_every_address.py` | One checked way to read JSON, and tidy JSON errors for every `/api` route |
| A04 | High | Errors | `POST /api/agents/<id>/xp` with a huge number loops forever and takes a worker thread with it | Probe: timed out at 40 s | Removed with the old agents (A10) |
| A05 | High | Security | 8 packages have published holes: pypdf, Pillow, Flask, Flask-Cors, Werkzeug, requests, certifi, python-dotenv | pip-audit | Update them, drop the ones nothing needs |
| A06 | High | Security | `python app.py` opens ASFA to the whole network with the debugger on, and the debugger runs any code it is sent | `app.py:5814` | Bind to 127.0.0.1, debugger off [S1] |
| A07 | High | Accuracy | The portfolio says "AWS Cloud Practitioner certified" under Skills and "in progress" under Education | `before/portfolio.jpg` | Say in progress in both |
| A08 | Medium | Crash | A name that doesn't exist is called on one path of the weight trend | `database.py:11756` | Goes with the September split (A12) |
| A09 | Medium | Security | Sign-in is still all there: passphrase, emailed links, guest mode, lockouts, session list. None is needed on one Mac, and each is a way in | `app.py:232-810` | Remove. Answer only requests that start on this Mac, refuse everything else |
| A10 | Medium | Dead features | Google, Spotify, news, weather, trading status, the AI chat and photo logging, Approvals, Interview, and the old agents with XP and battles | Inventory below | Remove the code. Keep every table and row |
| A11 | Medium | Design | `/tools` is the old dashboard: 13 hidden cards, two Connect buttons that lead nowhere, 4,800 pixels tall and mostly empty | `before/tools.jpg` | Replace with a small page of what still works: goals, reflection, supplements, focus timer, spending, export |
| A12 | Medium | Dead features | The 1 to 15 September training split still has cards, two scheduled jobs and a review | `services/training.py`, `before/tools.jpg` | Remove the code, keep the data |
| A13 | Medium | Design | `/scout` and `/scout/employers` are a different, neon green app with no shared navigation | `before/scout.jpg` | Move what is useful into Scout's own tabs, retire the rest |
| A14 | Medium | Offline | Fonts, Chart.js and Three.js load from other people's servers, so pages lose their look and charts with no internet, and those servers see each visit | `templates/*.html` | Ship them with ASFA |
| A15 | Medium | Security | The content security policy only reports, never blocks | `app.py:5594` | With everything local it can be enforced [S1] |
| A16 | Medium | Reminders | Water, bedtime, supplement and closing-date reminders go to Telegram, whose token is dead, and to a bell only the old dashboard shows. Nobody sees them | `services/alerts.py`, `before/command.jpg` | Show them on Command, with an optional Mac notification |
| A17 | Medium | Obsidian | The nightly sync writes agent XP and trading results into `~/Obsidian/asfa`, not your vault | `services/obsidian_sync.py:45` | One daily note in your real vault, off until you turn it on |
| A18 | Medium | Design | System lists every session ever opened, and still offers a password change | `before/system.jpg` | Goes with A09 |
| A19 | Medium | Accessibility | 15 inputs and selects have no label for a screen reader, on Fuel, System and Employers | axe scan | Label them |
| A20 | Medium | Errors | A wrong address gives a bare white "Not Found" | `before/missing.jpg` | A 404 page in ASFA's own style |
| A21 | Medium | Mic | The only microphone was the hidden orb. There is no way to speak to ASFA | `templates/command.html` | A mic on the log box. Inside Ronin it uses the Mac's own on-device recognition [S4] [S5] |
| A22 | Medium | Docs | README, CLAUDE.md and SECURITY.md describe a password-gated site on Railway | `README.md:5` | Rewrite for what it is now |
| A23 | Medium | Requests | No limit on the size of a request | `app.py` has no `MAX_CONTENT_LENGTH` | Set one [S1] |
| A24 | Low | Dead files | `gargantua.js`, `blackhole.js`, `decode.js`, `main.js`, `rephno.py`, `odysseus/`, `grafana/`, `Procfile`, `2026-06-27.md` | vulture and file references | Remove once nothing loads them |
| A25 | Low | Structure | `app.py` is 5,800 lines and `database.py` 12,100 | `wc -l` | Shrinks with A09 to A12. Splitting further is not worth the risk now, see DECISIONS |
| A26 | Low | SQLite | Foreign keys are not enforced and the wait for a lock is left to chance | `database.py:172` | Set both, and `synchronous=NORMAL` with WAL [S2] |
| A27 | Low | Design | Text under 12 px in 23 places on the portfolio | page scan | Raise it |

Mission Control, the Cosmos black hole, the thirteen agents, the scent pictures, the morning summary and the Claude tools were rebuilt on 25 December, just before this audit. They were checked again here and had no High or Medium finding.

### Found while making the changes

A second and third pass, reading what was left, then using the finished version as a first-time user with an empty database and pressing everything.

| ID | Severity | Area | What was wrong | How it was found |
|---|---|---|---|---|
| A28 | Medium | Limits | ASFA allowed itself 50 writes an hour and 200 a day, so a long gym session could have been refused | Reading the limiter |
| A29 | High | Privacy | The gym's "Ask trainer" box was still in the page, called an address that no longer worked, and had a line of personal details written into the public code | Pressing every button |
| A30 | Medium | Saved searches | Nothing ever ran them, so a saved search never told you anything | Following what calls what |
| A31 | Medium | Alerts | Four of the reminder switches in System were connected to nothing | Same |
| A32 | Medium | First use | On a new database, a page asking for several things at once had them all create the same table, and some failed | Opening an empty copy |
| A33 | Medium | Fuel | Hidden parts of the page were showing: an empty results box, and the Quick-add form under Search | Looking at the page |
| A34 | Low | Dialogs | Escape didn't close the ones in Gym and Fuel | Pressing every button |
| A35 | Low | Dates | Scout showed "Tue, 29 Dec 2026 00:00:00 GMT" and "gov_uk" | Looking at the page |
| A36 | Low | Weight | 62 KB of the main stylesheet belonged to pages that are gone | Checking each rule against the pages |

## Where it stands

Every finding above is fixed, except as noted here.

| | Before | After |
|---|---|---|
| Tests | 1,317 passed, 1 skipped | 1,881 passed, 1 skipped |
| Lines covered | 75% | 82% |
| Ways to crash it with bad input | 146, and 1 endless request | 0, on SQLite and Postgres |
| Addresses | 283 | 173 |
| `app.py` and `database.py` | 17,900 lines | 12,200 |
| Packages with known holes | 8 | 1, with no fix published |
| WCAG A and AA problems | on 4 pages | none found, on 19 pages and tabs at two sizes |
| Things loaded from other sites | fonts, charts, 3D | nothing |

### Not resolved

- **Pillow** has one published hole (CVE-2026-137940) with no fixed version yet. ASFA only opens pictures you add yourself. The Pyro agent will say when an update is out.
- **The microphone in Ronin** compiles without warnings, and your Mac has the on-device recogniser. It is installed, but nobody has spoken to it yet: macOS asks for permission the first time.
- **The personal line in A29** is gone from the code but stays in the public history. Removing it there means rewriting history, which this work was not allowed to do.
- **Telegram** needs a new bot token.
- **A26, in part:** SQLite now waits for locks and syncs safely, but foreign keys are still not enforced there. Turning that on could make old rows undeletable. Your Mac uses Postgres, which does enforce them.

## Inventory

Status when the audit was taken, before anything was changed. "Tested" means a test calls the route or its function.

### Routes

| Route | Methods | Status | Tested |
|---|---|---|---|
| `/login` | GET, POST | removed: password, email link and guest sign-in | yes |
| `/login/email` | POST | removed: password, email link and guest sign-in | no |
| `/login/magic` | GET | removed: password, email link and guest sign-in | no |
| `/login/guest` | POST | removed: password, email link and guest sign-in | yes |
| `/logout` | POST | removed with sign-in | yes |
| `/` | GET | working | yes |
| `/api/hive` | GET | working | yes |
| `/api/hive/log` | POST | working | yes |
| `/api/hive/undo` | POST | working | yes |
| `/api/morning` | GET | working | yes |
| `/api/crew` | GET | working | yes |
| `/api/crew/<aid>/run` | POST | working | yes |
| `/api/crew/<aid>/act` | POST | working | yes |
| `/tools` | GET | unfinished: old dashboard, mostly hidden cards | yes |
| `/api/export/all-data` | POST | working | yes |
| `/portfolio` | GET | working, wrong claim | yes |
| `/cv` | GET | working | yes |
| `/agents` | GET | working | yes |
| `/system` | GET | working | yes |
| `/cosmos-theme` | GET | working | no |
| `/gym` | GET | working | yes |
| `/gym/photos` | GET | working | yes |
| `/gym/plan` | GET | working | yes |
| `/nutrition` | GET | working | yes |
| `/fragrances` | GET | working | yes |
| `/plans/<plan_id>` | GET | dead: Approvals | no |
| `/api/briefing` | GET | broken: no AI credit | yes |
| `/api/settings/ai-briefing` | GET, POST | broken: no AI credit | no |
| `/api/settings/simulated-time` | POST | working | yes |
| `/api/settings/current-time` | GET | working | yes |
| `/api/settings/notifications` | GET, POST | working | yes |
| `/api/settings/entrance-theme` | GET, POST | working | no |
| `/api/settings/active-sessions` | GET | removed with sign-in | yes |
| `/api/settings/active-sessions/<int:session_id>` | DELETE | removed with sign-in | yes |
| `/api/settings/export-data` | GET | working | yes |
| `/api/settings/change-password` | POST | removed with sign-in | yes |
| `/api/chat` | POST | broken: no AI credit | no |
| `/api/conversation` | GET | dead | yes |
| `/api/habits` | GET | working | yes |
| `/api/habits/water` | POST | working | no |
| `/api/habits/sleep` | POST | working | no |
| `/api/sleep/log` | POST | working | yes |
| `/api/sleep/readiness` | GET | working | yes |
| `/api/sleep/history` | GET | working | yes |
| `/api/nutrition/lookup-barcode` | POST | working | yes |
| `/api/nutrition/search` | GET | working | yes |
| `/api/nutrition/convert` | GET | working | yes |
| `/api/nutrition/log` | POST | working | yes |
| `/api/nutrition/today` | GET | working | yes |
| `/api/health/sync` | POST | unfinished: waits for the Apple Watch, last on the list | yes |
| `/api/health/metrics` | GET | unfinished: waits for the Apple Watch, last on the list | yes |
| `/api/health/metrics/latest` | GET | unfinished: waits for the Apple Watch, last on the list | yes |
| `/api/health/recovery` | GET | unfinished: waits for the Apple Watch, last on the list | yes |
| `/api/nutrition/history` | GET | working | yes |
| `/api/nutrition/goals` | GET | working | yes |
| `/api/nutrition/goals` | POST | working | yes |
| `/api/nutrition/date/<date_str>` | GET | working | yes |
| `/api/nutrition/yesterday` | GET | working | yes |
| `/api/nutrition/frequent-at-hour` | GET | working | yes |
| `/api/nutrition/previous-foods` | GET | working | yes |
| `/api/nutrition/undo` | POST | working | yes |
| `/api/nutrition/delete-meal` | POST | working | no |
| `/api/nutrition/templates` | GET | working | yes |
| `/api/nutrition/template` | POST | working | yes |
| `/api/nutrition/log-template` | POST | working | yes |
| `/api/nutrition/template-delete` | POST | working | yes |
| `/api/nutrition/trends` | GET | working | yes |
| `/api/nutrition/score` | GET | working | yes |
| `/api/nutrition/split-targets` | GET | dead: the September split ended | yes |
| `/api/fitness/weight-split-trend` | GET | dead: the September split ended | yes |
| `/api/asfa/split-progress` | GET | dead: the September split ended on the 15th | no |
| `/api/asfa/split-checklist` | POST | dead: the September split ended on the 15th | yes |
| `/api/fitness/bench-progression` | GET | dead: the September split ended | yes |
| `/api/fitness/bench-progression` | POST | dead: the September split ended | yes |
| `/api/asfa/split-weekly-review` | GET | dead: the September split ended on the 15th | yes |
| `/api/nutrition/favorites` | GET | working | yes |
| `/api/nutrition/log-favorite` | POST | working | yes |
| `/api/nutrition/log-favorite/<path:food_name>` | POST | working | yes |
| `/api/nutrition/favorites/add-manual` | POST | working | yes |
| `/api/nutrition/meal-prep/create` | POST | working | yes |
| `/api/nutrition/meal-prep/list` | GET | working | yes |
| `/api/nutrition/meal-prep/<int:prep_id>/log-usage` | POST | working | yes |
| `/api/nutrition/meal-prep/<int:prep_id>` | DELETE | working | yes |
| `/api/nutrition/log-water` | POST | working | yes |
| `/api/nutrition/insights` | GET | working | yes |
| `/api/finance/log` | POST | working | yes |
| `/api/finance/summary` | GET | working | yes |
| `/api/finance/pace` | GET | working | yes |
| `/api/finance/recent` | GET | working | yes |
| `/api/finance/account-balance` | POST | working | yes |
| `/api/finance/accounts/summary` | GET | working | yes |
| `/api/gym` | GET | working | yes |
| `/api/gym/weight` | POST | working | no |
| `/api/gym/exercises` | GET | working | yes |
| `/api/gym/exercises/<int:exercise_id>` | GET | working | yes |
| `/api/gym/exercises/muscle/<group>` | GET | working | no |
| `/api/gym/routines` | GET | working | yes |
| `/api/gym/routines/<int:routine_id>` | GET | working | yes |
| `/api/gym/sessions/start` | POST | working | yes |
| `/api/gym/sessions/<int:session_id>/end` | POST | working | yes |
| `/api/gym/sessions` | GET | working | yes |
| `/api/gym/sessions/calendar` | GET | working | yes |
| `/api/gym/sessions/<int:session_id>` | GET | working | yes |
| `/api/gym/sets` | POST | working | yes |
| `/api/gym/sets/session/<int:session_id>` | GET | working | yes |
| `/api/gym/sets/<int:set_id>` | DELETE | working | no |
| `/api/gym/sessions/<int:session_id>/swap-exercise` | POST | working | yes |
| `/api/gym/export/csv` | GET | working | no |
| `/api/body-composition` | GET | working | yes |
| `/api/body-composition/manual` | POST | working | no |
| `/api/gym/photos` | GET | working | yes |
| `/api/gym/photos` | POST | working | yes |
| `/api/gym/exercises/<int:exercise_id>/last-session` | GET | working | no |
| `/api/gym/exercises/<int:exercise_id>/last-performance` | GET | working | no |
| `/api/gym/exercises/<int:exercise_id>/recommendation` | GET | working | no |
| `/api/gym/routines/<int:routine_id>/recommendations` | GET | working | no |
| `/api/gym/volume/weekly` | GET | working | yes |
| `/api/gym/muscle-recovery` | GET | working | yes |
| `/api/gym/sessions/active` | GET | working | no |
| `/api/gym/sessions/<int:session_id>` | DELETE | working | yes |
| `/api/gym/sessions/<int:session_id>/duration` | POST | working | yes |
| `/api/gym/sessions/<int:session_id>/notes` | POST | working | yes |
| `/api/gym/cardio` | GET | working | yes |
| `/api/gym/cardio` | POST | working | yes |
| `/api/gym/cardio/<int:cardio_id>` | DELETE | working | yes |
| `/api/gym/prs` | GET | working | yes |
| `/api/gym/prs/<int:exercise_id>` | GET | working | yes |
| `/api/gym/history/<int:exercise_id>` | GET | working | yes |
| `/api/gym/body-stats` | POST | working | yes |
| `/api/gym/body-stats` | GET | working | yes |
| `/api/gym/bodyweight` | GET | working | yes |
| `/api/gym/expenditure-trend` | GET | working | yes |
| `/api/gym/ranks` | GET | working | yes |
| `/api/gym/xp` | GET | working | yes |
| `/api/gym/streak` | GET | working | yes |
| `/api/gym/rest-day` | POST | working | yes |
| `/api/gym/rest-days` | GET | working | yes |
| `/api/gym/deload-check` | GET | working | yes |
| `/api/gym/trainer` | POST | broken: no AI credit | no |
| `/api/gym/plan` | GET | working | yes |
| `/api/gym/plan` | POST | working | yes |
| `/api/gym/plan/day/<int:day_number>` | POST | working | yes |
| `/api/gym/plan/progression/<path:exercise_name>` | POST | working | yes |
| `/api/gym/plan/goal/<path:goal_name>` | POST | working | yes |
| `/api/steps/log` | POST | working | yes |
| `/api/steps/date/<date_str>` | GET | working | yes |
| `/api/steps/week` | GET | working | yes |
| `/api/steps/delete` | POST | working | yes |
| `/api/steps/goal` | GET | working | yes |
| `/api/steps/goal` | POST | working | yes |
| `/api/fragrances` | GET, POST | working | yes |
| `/api/fragrances/reference/search` | GET | working | no |
| `/api/fragrances/stats` | GET | working | no |
| `/api/fragrances/recommendation` | GET | working | no |
| `/api/fragrances/<int:fragrance_id>` | GET | working | no |
| `/api/fragrances/<int:fragrance_id>/wear` | POST | working | no |
| `/api/fragrances/<int:fragrance_id>/wear/last` | DELETE | working | no |
| `/api/fragrances/pairings/<int:pairing_id>/rate` | POST | working | no |
| `/api/fragrances/<int:fragrance_id>/image` | POST | working | no |
| `/api/fragrances/<int:fragrance_id>/pictures` | GET, POST | working | no |
| `/api/money` | GET | working | yes |
| `/api/money` | POST | working | yes |
| `/api/bots` | GET | dead: the trading services went with Railway | no |
| `/api/news` | GET | broken: no key | no |
| `/api/weather` | GET | broken: no key | no |
| `/api/score` | GET | dead: only the old dashboard shows it | yes |
| `/api/emails` | GET | broken: needs Google | no |
| `/api/asfa/water-intake` | POST | working | yes |
| `/api/asfa/draft-reply` | POST | broken: needs Google and AI credit | no |
| `/api/asfa/bot-status` | GET | dead: the trading services went with Railway | no |
| `/api/calendar` | GET | broken: needs Google | no |
| `/api/calendar` | POST | broken: needs Google | no |
| `/auth/google` | GET | broken: Google is not connected | no |
| `/auth/google/callback` | GET | broken: Google is not connected | no |
| `/auth/status` | GET | working | no |
| `/auth/spotify` | GET | broken: Spotify is not connected | no |
| `/auth/spotify/callback` | GET | broken: Spotify is not connected | no |
| `/auth/spotify/disconnect` | POST | broken: Spotify is not connected | no |
| `/api/asfa/spotify/status` | GET | broken: Spotify is not connected | no |
| `/api/asfa/spotify/play` | POST | broken: Spotify is not connected | no |
| `/api/asfa/spotify/focus` | POST | broken: Spotify is not connected | no |
| `/api/asfa/focus-line` | GET | dead: only the old dashboard shows it | no |
| `/api/asfa/bots-health` | GET | dead: the trading services went with Railway | no |
| `/api/system/health` | GET | unfinished: reports services that no longer exist | no |
| `/api/system/health/full` | GET | unfinished: reports services that no longer exist | no |
| `/api/asfa/backup/run-now` | POST | dead: pushes to GitHub from Railway | no |
| `/api/asfa/obsidian/sync-now` | POST | unfinished: writes to an old folder | no |
| `/api/asfa/obsidian/open` | POST | unfinished: writes to an old folder | no |
| `/api/asfa/validation` | GET | dead: trading validation period | no |
| `/api/asfa/focus/today` | GET | working | no |
| `/api/asfa/focus/session` | POST | working | no |
| `/api/reflection` | GET, POST | working | yes |
| `/api/goals` | GET, POST | working | yes |
| `/api/goals/<int:goal_id>` | PATCH | working | no |
| `/api/memories` | GET, POST | dead: only the AI chat read them | no |
| `/api/notes` | POST | dead: nothing shows them | no |
| `/api/supplements` | GET, POST | working | yes |
| `/api/review` | GET | broken: no AI credit | no |
| `/api/photo` | POST | broken: no AI credit | no |
| `/api/photo/confirm` | POST | broken: no AI credit | no |
| `/api/notifications` | GET | working | yes |
| `/api/notifications/read` | POST | working | no |
| `/mission-control` | GET | working | yes |
| `/api/mission-control/health` | GET | dead | no |
| `/api/agents` | GET | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/xp` | POST | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/status` | POST | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/log` | GET, POST | dead: replaced by the crew | yes |
| `/api/agents/status` | GET | dead: replaced by the crew | no |
| `/api/agents/energy` | GET | dead: replaced by the crew | yes |
| `/api/agents/diary/generate-all` | POST | dead: replaced by the crew | no |
| `/api/agents/<agent_id>/diary` | GET | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/detail` | GET | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/access` | GET | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/activity` | GET | dead: replaced by the crew | yes |
| `/api/agents/<agent_id>/diary/generate` | POST | dead: replaced by the crew | yes |
| `/api/battles` | POST | dead: replaced by the crew | no |
| `/api/missions/today` | GET | dead: replaced by the crew | yes |
| `/api/missions/<int:mission_id>/complete` | POST | dead: replaced by the crew | no |
| `/scout` | GET | working, different design | yes |
| `/scout/roles` | GET | working | yes |
| `/api/scout/roles` | GET | working | yes |
| `/api/scout/roles/<path:ref>` | GET | working | yes |
| `/api/scout/roles/<path:ref>/stage` | POST | working | yes |
| `/api/scout/roles/<path:ref>/detail` | POST | working | yes |
| `/api/scout/excluded` | GET | working | yes |
| `/api/scout/excluded/allow` | POST | working | yes |
| `/api/scout/excluded/allow/<int:override_id>` | DELETE | working | yes |
| `/api/scout/tracker` | GET | working | yes |
| `/api/scout/tracker/<kind>/<int:item_id>/stage` | POST | working | yes |
| `/api/scout/upcoming` | GET | working | yes |
| `/api/scout/upcoming/<int:programme_id>/confirm` | POST | working | no |
| `/api/scout/alerts` | GET | working | yes |
| `/api/scout/alerts` | POST | working | yes |
| `/api/scout/alerts/<int:search_id>` | POST, DELETE | working | yes |
| `/scout/employers` | GET | working, different design | yes |
| `/api/scout/jobs` | GET | working | yes |
| `/api/scout/jobs/active` | GET | working | yes |
| `/api/scout/jobs/history` | GET | working | yes |
| `/api/scout/jobs/bulk` | DELETE | working | yes |
| `/api/scout/employers` | GET, POST | working | yes |
| `/api/scout/employers/<int:emp_id>` | PUT, DELETE | working | yes |
| `/api/scout/apprenticeships/scan` | POST | working | no |
| `/api/scout/scan` | POST | working | no |
| `/api/scout/export/csv` | GET | working | no |
| `/api/scout/apply` | POST | working | no |
| `/api/scout/applications` | GET, POST | working | no |
| `/api/scout/applications/<int:app_id>` | PUT | working | no |
| `/api/scout/applications/<int:app_id>` | DELETE | working | no |
| `/api/scout/pipeline` | GET, POST | working | yes |
| `/api/scout/pipeline/reminders` | GET | working | yes |
| `/api/scout/pipeline/<int:pid>` | PUT, DELETE | working | no |
| `/api/scout/pipeline/<int:pid>/analyze-cv` | POST | broken: no AI credit | no |
| `/api/memory/episodic` | GET, POST | dead: replaced by the crew | no |
| `/api/memory/reflective` | GET | dead: replaced by the crew | no |
| `/api/memory/relationships` | GET | dead: replaced by the crew | no |
| `/api/audit` | GET | working | yes |
| `/api/system/digest/send-now` | POST | broken: Telegram token is invalid | no |
| `/api/system/audit/verify` | GET | working | no |
| `/api/system/claude-usage` | GET | dead: no AI calls are made | no |
| `/api/error-budgets` | GET | dead: replaced by the crew | no |
| `/api/error-budgets/init` | POST | dead: replaced by the crew | no |
| `/api/skills` | GET | dead: Approvals | no |
| `/api/agents/<agent_id>/skills` | GET | dead: replaced by the crew | yes |
| `/api/plan/decompose` | POST | dead: Approvals | no |
| `/api/plan/pending` | GET | dead: Approvals | yes |
| `/api/plan/<plan_id>` | GET | dead: Approvals | yes |
| `/api/plan/<plan_id>/approve` | POST | dead: Approvals | yes |
| `/api/plan/<plan_id>/reject` | POST | dead: Approvals | yes |
| `/api/plan/<plan_id>/execute` | POST | dead: Approvals | yes |
| `/api/plan/<plan_id>/results` | GET | dead: Approvals | yes |
| `/api/csp-report` | POST | working | no |
| `/api/keys/generate` | POST | working | yes |
| `/api/keys/list` | GET | working | yes |
| `/api/keys/<int:key_id>/revoke` | POST | working | yes |
| `/api/email/test-weekly` | GET | dead: test helper | no |
| `/` | GET | working | yes |
| `/api/upload_resume` | POST | working | no |
| `/api/practice` | POST | working | no |
| `/api/sessions` | GET | working | no |
| `/api/sessions/<int:sid>` | GET | working | no |
| `/api/sessions/<int:sid>` | DELETE | working | yes |
| `/api/rate` | POST | working | yes |

### Services

| Service | Status |
|---|---|
| `services/ai.py` | broken: no AI credit |
| `services/agent_intelligence.py` | dead: AI diaries |
| `services/alerts.py` | working (bell only) |
| `services/apprenticeships.py` | working |
| `services/backup.py` | dead: Railway to GitHub |
| `services/bots.py` | dead: services are gone |
| `services/briefing.py` | broken: no AI credit |
| `services/crew.py` | working |
| `services/digest.py` | broken: Telegram only |
| `services/exercise_match.py` | working |
| `services/exercises.py` | working |
| `services/gcal.py` | broken: not connected |
| `services/gmail.py` | broken: not connected |
| `services/heartbeat.py` | dead: scores the old agents |
| `services/hive.py` | working |
| `services/insights.py` | unfinished: rules work, AI half does not |
| `services/interview.py` | dead: decided removal |
| `services/magic_link.py` | dead: sign-in |
| `services/monitor.py` | dead: checks old services |
| `services/morning.py` | working |
| `services/news.py` | broken: no key |
| `services/nutrition.py` | working |
| `services/obsidian_sync.py` | unfinished: wrong folder, game stats |
| `services/planner.py` | dead: Approvals |
| `services/quick_log.py` | working |
| `services/rephno.py` | broken: not connected |
| `services/scent_images.py` | working |
| `services/scheduler.py` | unfinished: misses jobs while asleep |
| `services/scout.py` | working |
| `services/scout_config.py` | working |
| `services/scout_detail.py` | working |
| `services/scout_notify.py` | working (bell only) |
| `services/scout_roles.py` | working |
| `services/security.py` | working |
| `services/skill_executor.py` | dead: Approvals |
| `services/spotify.py` | broken: not connected |
| `services/steps.py` | working |
| `services/storage.py` | working |
| `services/telegram_bot.py` | broken: token is invalid |
| `services/training.py` | dead: September split |
| `services/weather.py` | broken: no key |
| `services/weekly_export.py` | unfinished: needs email set up |
| `services/scrapers/gov_uk.py` | working |

### Agents

| Agent | Job | Status |
|---|---|---|
| Nexus | Puts what matters first | working |
| Oracle | Watches apprenticeships | working |
| Forge | Sets your next gym targets | working |
| Quant | Tracks which lifts are climbing | working |
| Ghost | Finds entries that can't be right | working |
| Ledger | Adds up your spending | working |
| Auto-Docs | Writes up your week | working |
| Pixel | Finds bottles with no picture | working |
| Warden | Watches backups and storage | working |
| Sentinel | Keeps ASFA private | working |
| Incident | Reads the error log | working |
| Axiom | Follows the code on GitHub | working |
| Pyro | Checks packages for security holes | working |

### Tables

No table is dropped: entries stay even where the feature goes.

| Table | Status |
|---|---|
| `account_balances` | working |
| `agent_access_rules` | kept, unused (old agents) |
| `agent_audit_log` | kept, unused (old agents) |
| `agent_battles` | kept, unused (old agents) |
| `agent_energy` | kept, unused (old agents) |
| `agent_error_budgets` | kept, unused (old agents) |
| `agent_log` | kept, unused (old agents) |
| `agent_memory_episodic` | kept, unused (old agents) |
| `agent_memory_reflective` | kept, unused (old agents) |
| `agent_memory_relationship` | kept, unused (old agents) |
| `agent_skills` | kept, unused (old agents) |
| `agents` | kept, unused (old agents) |
| `api_keys` | working |
| `auth_failures` | kept, unused (sign-in) |
| `bench_progression` | kept, unused (September split) |
| `body_composition` | working |
| `body_products` | working |
| `body_weight` | working |
| `briefings` | kept, unused (AI) |
| `cardio_sessions` | working |
| `claude_api_calls` | kept, unused (AI) |
| `conversations` | kept, unused (AI) |
| `csp_reports` | kept, unused after CSP is enforced |
| `cv_match_cache` | kept, unused (AI) |
| `daily_missions` | kept, unused (old agents) |
| `daily_scores` | kept, unused |
| `employers` | working |
| `execution_plans` | kept, unused (Approvals) |
| `exercises` | working |
| `focus_sessions` | working |
| `fragrance_pairing_ratings` | working |
| `fragrance_pairings` | working |
| `fragrance_reference` | working |
| `fragrance_wears` | working |
| `fragrances` | working |
| `goals` | working |
| `gym_body_stats` | working |
| `gym_exercises` | working |
| `gym_muscle_ranks` | working |
| `gym_photos` | working |
| `gym_prs` | working |
| `gym_rest_days` | working |
| `gym_routine_exercises` | working |
| `gym_routines` | working |
| `gym_sessions` | working |
| `gym_sets` | working |
| `gym_xp` | working |
| `habits` | working |
| `health_metrics` | working |
| `hydration_log` | working |
| `interview_qa` | kept, unused (Interview) |
| `interview_sessions` | kept, unused (Interview) |
| `kv_store` | working |
| `magic_link_tokens` | kept, unused (sign-in) |
| `meal_prep_items` | working |
| `meal_prep_usage` | working |
| `meal_preps` | working |
| `meal_templates` | working |
| `meals` | working |
| `memories` | kept, unused |
| `notifications` | working |
| `nutrition_goals` | working |
| `plan_executions` | kept, unused (Approvals) |
| `progression_targets` | working |
| `reflections` | working |
| `restaurant_items` | unfinished: no way to add one |
| `restaurants` | unfinished: no way to add one |
| `scan_logs` | working |
| `scout_applications` | working |
| `scout_exclusions` | working |
| `scout_filter_overrides` | working |
| `scout_job_details` | working |
| `scout_jobs` | working |
| `scout_pipeline` | working |
| `scout_programmes` | working |
| `scout_saved_searches` | working |
| `sleep` | working |
| `spending` | working |
| `split_checklist` | kept, unused (September split) |
| `steps` | working |
| `steps_goal` | working |
| `supplements_log` | working |
| `training_splits` | kept, unused (September split) |
| `user_sessions` | kept, unused (sign-in) |
| `user_settings` | working |
| `voice_notes` | kept, unused |
| `workout_goals` | working |
| `workout_plan` | working |
| `workout_sessions` | working |
| `workouts` | working |
## Sources

- [S1] Flask, Security Considerations: request size limits, response headers and content security policy. https://flask.palletsprojects.com/web-security/
- [S2] SQLite, Write-Ahead Logging: with `synchronous=NORMAL`, commits skip a sync and the checkpoint does it. https://www.sqlite.org/wal.html
- [S3] APScheduler 3 user guide, missed job executions and coalescing. https://apscheduler.readthedocs.io/en/3.x/userguide.html
- [S4] Apple, `requiresOnDeviceRecognition`: keeps a request's audio on the device. https://developer.apple.com/documentation/speech/sfspeechrecognitionrequest/requiresondevicerecognition
- [S5] WebKit bug 239816: the web speech API is visible in WKWebView but does not work there, which is why Ronin needs its own. https://bugs.webkit.org/show_bug.cgi?id=239816
