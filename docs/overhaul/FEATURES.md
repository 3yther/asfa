# Ideas for next

Proposals only. None of this is built. Everything here works on your Mac with no new paid service, no sign-in and nothing on the removed list. Effort: S is an evening, M a few, L a week or more.

**★ marks the five I'd do first.**

| | Idea | Kind | Why it suits you | Effort | Impact | Source |
|---|---|---|---|---|---|---|
| ★ | **Calories that correct themselves.** Each week, work out what you really burn from your meals and your weight trend, and offer a new target to accept or ignore | Functional | ASFA already estimates your burn on the Gym page, but your target never moves. This joins them up | M | High | [MacroFactor](https://help.macrofactorapp.com/dashboard/expenditure): expenditure from intake and trend weight |
| ★ | **Application packs.** Open a role in Scout and see everything for it: closing date, what it asks for, your notes, each stage and what's next, with a warning when a stage has gone quiet | Functional | Scout finds roles well, then leaves you to run the rest elsewhere. Every application becomes one place | M | High | Gap found in this audit: tracker cards hold a stage and little else |
| ★ | **Your year as a sky.** Every day a star, brighter the more you logged, on the Cosmos page. Hover for the day, filter to gym, sleep or food | Visual | Fits the constellation idea exactly, and shows gaps without a streak to break | M | High | Year heatmaps, as in [Heatmap Tracker](https://github.com/mokkiebear/heatmap-tracker) |
| ★ | **Say it from anywhere.** One key opens a small Ronin box over whatever you're doing: type or speak, it's logged, it goes | Functional | The log box is the best part of ASFA, but you have to enter ASFA to use it. The new mic would work here too | M | High | [Apple](https://developer.apple.com/videos/play/wwdc2025/260/): running app actions from Spotlight |
| ★ | **If-then plans.** Beside each goal, one line: "if it's 7 on a Tuesday, then I bench". The reminder comes at that moment, in your words | Functional | Goals on the Day page are only a slider. This gives them a when | S | High | [Gollwitzer and Oettingen](https://www.socmot.uni-konstanz.de/sites/default/files/Gollwitzer_Oettingen_11_Planning_Goal_Striving.pdf): 94 studies |
| | **On this day.** Command shows one line from a month or a year ago | Visual | Costs you nothing, and gets better the longer you log | S | Medium | [Journal Review](https://community.obsidian.md/plugins/journal-review) for Obsidian |
| | **Strength forecast.** A band on each lift's chart showing where it's heading, and the week you'd reach your next target | Visual | You already log effort on each set, which is what a fair forecast needs | M | Medium | [Review of effort-based loading](https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636) |
| | **Revision cards.** Short daily reviews of anything you're learning, spaced by how well you know each one. Make them by telling Claude | Functional | Works for certifications, coursework or any test, and gives the agents something new to look after | M | High | [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler): open source and runs locally |
| | **Sunday review.** One page: the week in five figures, what changed, one question to answer. Saved to your vault | Both | Auto-Docs already writes the facts. This makes it something you'd sit down with | S | Medium | [Review Builder](https://community.obsidian.md/plugins/review-builder) for Obsidian |
| | **What goes with what.** Plain findings such as "you lift more after 7 hours' sleep", shown only with enough days behind them, and the number of days stated | Functional | Food, sleep and training are in one place, and nothing compares them yet | M | Medium | Gap found in this audit: areas are never read together |
| | **Shortcuts for ASFA.** "Log water" and "what's next" as Mac shortcuts, with Siri and the menu bar | Functional | Uses what the Mac already has, and prepares the ground for the Watch | S | Medium | [Apple](https://support.apple.com/en-au/guide/shortcuts-mac/run-a-shortcut-from-a-url-apd624386f42/7.0/mac/26) |
| | **The desktop feels your day.** Ronin's weather, lanterns or lilies shift a little with sleep, training and deadlines | Visual | Ties the two halves together, and you'd notice it without opening anything | L | Medium | Ronin's own scene, which already changes with the real weather |
| | **Bottle calendar.** A month of what you wore, by colour, with the pairings you rated best | Visual | Makes the wear log worth keeping | S | Low | The Scents page: wears are stored but only counted |

## Prompt to build the ones you choose

```text
Work in github.com/3yther/asfa on a new branch from `overhaul` called `features`. Read CLAUDE.md and docs/overhaul first.

Build these from docs/overhaul/FEATURES.md, one at a time, in this order: [PASTE YOUR CHOICES]

For each one: say in three lines what it will do and where it lives, then build it, add tests, run the whole suite, and use it yourself with a demo database at 1440 and 820 wide. Use the existing design system and log box. Commit and push after each, with a clean secret scan.

Rules: no new paid services or sign-ins, nothing personal in the repo, only additive database changes, don't touch the trading bots, never touch main. If an idea needs Ronin, use its `overhaul` branch and show me a preview before installing anything. Finish with screenshots and anything unresolved.
```
