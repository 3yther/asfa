# CLAUDE.md

ASFA is Amir's personal OS: one Flask app on his own Mac (`127.0.0.1:5050`, launchd `com.amir.asfa`), entered from Ronin, his desktop. This repository is **public**.

## Rules
- **Nothing personal in the repo.** No secrets, addresses, weights, health details or real screenshots. Personal values come from `.env`. Screenshots use `scripts/demo_data.py`. Run a secret scan before every push.
- **Never delete his data.** Migrations only add. The `kept_*` tables are his logs from before day one: leave them. A feature that goes keeps its tables and rows. Scout clears only roles he never touched.
- **The two trading bots are frozen.** Don't touch them or read their services.
- **No paid services, no cloud, no sign-in.** Every page and agent must work with an empty `.env`.
- He merges; open a pull request and leave it.

## Where things are
- `app.py`: every route. The top of the file decides who may talk to ASFA, checks every request body, and turns errors into plain answers.
- `database.py`: all SQL, for Postgres and SQLite, imported as `db`. `models.py` is SQLAlchemy for Scout's apprenticeship half, over the same database.
- `services/`: `scheduler` (what runs by itself), `alerts` (how a reminder reaches him), `crew` (the 13 agents), `hive` (Command's data), `quick_log` (the log box), `morning` (Ronin's summary), `obsidian_sync`, `insights`, and Scout's `scout*`, `apprenticeships`, `scrapers/`.
- `templates/`, `static/`: `nav.html` is on every page. `after.css` loads last and is the design system: colours, type, spacing and motion are its variables. `pages.css` and `ui.js` are for Day, System and Scout's newer tabs.
- `frontend/*.js` are the sources of `static/js/{hive,cosmos,agents,control}.js`. After changing one: `esbuild frontend/hive.js --bundle --minify --format=iife --outfile=static/js/hive.js`.
- `desktop/`: a copy of Ronin. Change it in `github.com/3yther/ronin`, then `git subtree pull --prefix=desktop https://github.com/3yther/ronin.git main`.

## Things that bite
- **Bodies:** read them with `_body()`. A new number, switch or list field must be added to the sets above `_field()`, or it is treated as text.
- **New tables:** give them an `_ensure_*` function; `db.make_tables()` runs them all at start.
- **Names:** `db` is always `database.py`. Import the SQLAlchemy one as `orm_models` or `orm`. No model column may be called `query` or `metadata`.
- **Order at start:** `db.init_apprenticeships()` before `orm_models.init_app(app)`.
- **Scripts:** the page policy blocks inline handlers, other sites, and any `<script>` without `nonce="{{ nonce }}"`.
- **Writes from a page** go through `fetch`, which `_csrf.html` patches to add the token.
- **Jobs:** the Mac sleeps. In `scheduler.py`, housekeeping runs late when it wakes; reminders are dropped after 20 minutes. One gunicorn worker, or everything runs twice.
- **Reminders:** always through `alerts.tell()`. It shows them on the Day page and sends them on only where he has switched that on.
- **`mind.js` in Ronin mirrors `core()` in `frontend/hive.js`.** Both ways in, the gates and the expansion, end on Command's exact first frame, so change both together.
- **The desktop** is chosen in System and kept in `entrance_theme`: `wave` is Ronin's Great Wave, the other two are the samurai. System tells Ronin at once (`asfaDesk`, `desk:wave`), and `/api/morning` carries it too.
- **`#nav-logout` in `nav.html`** is what Ronin turns into "Desktop". Keep the id.

## Checking a change
- `python -m pytest -q`. `test_every_address.py` covers new routes by itself.
- Then use it: run with a demo database, click through what changed, and look at 1440 and 820 wide. Reading the code is not checking.
- Text is at least 14.5px, contrast passes WCAG AA, and motion stops under reduced motion.

## Not built
Apple Watch sync (the address and keys are ready: `docs/apple-watch-health-sync.md`), and anything two-way over Telegram.
