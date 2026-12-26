# Decisions

Choices made without stopping to ask, and where the brief and the repository disagreed.

## Where the brief and the repository differed

- **Database.** The brief says SQLite with no SQLAlchemy. The Mac runs PostgreSQL 18 locally, and Scout's apprenticeships use SQLAlchemy (`models.py`). Both kept: PostgreSQL holds the real data, SQLite runs the tests.
- **Branch point.** `overhaul` starts from `mac-hosting`, not `main`. That is the version running on the Mac and is 25 commits ahead.
- **Already done.** The Interview tab, Approvals tab, samurai entrance, Mission Control, the Cosmos black hole, scent pictures, morning summary, working agents and Claude logging tools were finished on 25 December. They were audited rather than rebuilt.
- **Mission Control is no longer Phaser.** It is Three.js.
- **`/admin/clear-password-override`** is already gone.

## Choices

- **Ronin** keeps its own repository, now with an `overhaul` branch too. `desktop/` here is a copy brought in with `git subtree`.
- **Removed features keep their data.** Tables and rows stay, only code goes, so anything can come back.
- **AI features go**, because the key has no credit and the brief rules out new paid services. Claude in chat does the same jobs through ASFA's tools, at no extra cost.
- **ASFA's trading status cards go.** They only asked two services that went with Railway. The scanner and the crypto bot live in their own repositories and were not touched.
- **Telegram stays, outbound only.** It needs a new token from you. The part that answered messages used the AI chat and went with it.
- **Apple Watch sync is untouched.** It comes last, so its endpoint and keys stay as they are.
- **Mac notifications and the Obsidian daily note are off** until you switch them on in System. Neither should start by surprise.
- **`app.py` is not split into packages.** It would touch every test for no change you'd notice. Removing dead code does most of the good.
- **Nothing was put on the Mac** until Amir said to. It was installed later on 26 December.
- **Reminders live on the Day page.** Command shows how many are waiting and links there, so the first screen stays calm.
- **A reminder missed by more than 20 minutes is dropped.** "Go to bed" at breakfast helps nobody. Backups, clean-ups and scans do run late.
- **The four evening switches became one message at 18:30**, with a part for each switch, rather than four.
- **A saved search learns what already matches the first time it runs**, so making one doesn't send you everything at once.
- **Day one is 26 December 2026.** `scripts/day_one.py` moved everything logged before it into `kept_*` tables in the same database, so averages, streaks and ranks begin that day. Nothing was deleted, and `--undo` puts it all back.
- **His own applications come before new roles.** They live in `scout_programmes`, imported from his tracker. Command and the morning summary show their next dated step first, and don't nudge him towards a company he has already applied to.
- **The brain is the microphone.** The log bar has gone from Command: click the brain and speak. The line to type on is still there but hidden. It opens with `/`, from a Next item that needs a number, and with your words in it when they weren't understood.
- **The microphone only listens on this Mac.** In Ronin it uses Apple's on-device recogniser. In a browser it appears only if that browser can do the same. Otherwise there is no button, because the usual browser version sends your voice to Google.
- **What you say is logged as soon as you stop**, with Undo beside it, rather than asking you to confirm.
- **The moving starfield and interface sounds went.** They were left from the old look, needed a 600 KB download from another site, and the pages already have their own backdrop.
- **The portfolio was corrected where it described ASFA** (it said password-gated, with trading and an AI layer). Your experience, education and wording are otherwise as they were.
- **Interactive pages keep a strict script policy** with a one-time code per page. Pictures may still come from the web, because the bottle search shows results before you pick one.
- **Rows for old features stay forever** unless you ask. The September split, interviews, sign-in sessions and old agents are still in the database.
- **Ronin's `overhaul` branch has the microphone too.** Both were installed on the Mac on 26 December, after a backup and a rehearsal on a copy of the data.
