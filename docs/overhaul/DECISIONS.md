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
- **Nothing was put on the Mac.** This work is on the branch only, so the version you use is unchanged until you say so.
