# ASFA, a personal OS

One person's day on one screen: training, food, sleep, steps, spending, scents and an apprenticeship search, with thirteen small agents watching over it. It runs on my own Mac, keeps its data there, and is entered from [Ronin](https://github.com/3yther/ronin), my animated desktop (a copy is in `desktop/`).

![Command](docs/overhaul/after/command.jpg)

*Every screenshot here uses invented data.*

## What's in it

| Page | What it does |
|---|---|
| **Command** | A living constellation of everything logged, what needs doing next, and one box that logs plain sentences, typed or spoken: `500ml water`, `barbell bench 60kg 3x8`, `slept 7.5h 4/5` |
| **Day** | Reminders, supplements, goals, focus time, a line about the day, and spending |
| **Gym** | Sessions with targets for the next set, records, muscle recovery, cardio, and the weekly plan |
| **Fuel** | Meals, macros, water, food search and barcodes |
| **Scout** | Apprenticeships from GOV.UK, when programmes open, a tracker, part-time jobs, employers to watch, and alerts |
| **Scents** | A shelf of bottles, what to wear tonight, and what has been neglected |
| **Agents**, **Mission Control** | Thirteen agents, each one plain function that checks something real: roles closing, stalled lifts, entries that can't be right, backups, security holes in packages |
| **System** | What may remind you, when, and where; exports; logging for another day |

Claude can use it too: `scripts/asfa_mcp.py` gives a chat the tools to log things and read the day back.

## Run it

```bash
python3.12 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python app.py          # http://127.0.0.1:5000, data in asfa.db
```

No key is needed. `.env.example` lists what can be added: a database, food search, job sources, email. To look round with invented data, run `ASFA_DB_PATH=demo.db python scripts/demo_data.py` first and start the app with the same `ASFA_DB_PATH`.

## Tests

```bash
python -m pytest -q
```

About 1,880 tests in under a minute, on throwaway SQLite files. `tests/test_every_address.py` sends nonsense and strangers to every address the app has.

## How it's kept private

There is no sign-in. ASFA answers requests that started on the Mac it runs on and refuses everything else: other computers, proxies and tunnels, other websites, and other names pointed at `127.0.0.1`. Pages load nothing from the web and run only ASFA's own scripts. The rules are at the top of `app.py`, and `tests/test_only_this_mac.py` holds them in place. **Don't put it on a public server.**

## Built with

Python 3.12, Flask, PostgreSQL or SQLite, APScheduler, plain JavaScript and three.js. [CLAUDE.md](CLAUDE.md) explains how it fits together, and [docs/overhaul](docs/overhaul) has the December 2026 audit, plan and decisions.
