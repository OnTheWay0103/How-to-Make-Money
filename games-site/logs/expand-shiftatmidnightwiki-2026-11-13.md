# Expansion Report — shiftatmidnightwiki — 2026-11-13

## Topic

- **Slug**: `how-long-to-beat-guide`
- **Title**: "Shift At Midnight How Long to Beat: Story Length & Replay" (57 chars)
- **Intent**: Buyer/planning intent — how many hours the 13-night story takes, whether the game is replayable after the ending, and what Endless Mode / chapter select / achievements actually offer. Distinct from `/guides/after-night-13-guide` (post-game routing/replay mechanics) and `/guides/endings-guide` (ending requirements).
- **Type**: feedback-driven expansion, not system-inventory.

## Why this topic

Player feedback points at length and post-game value as a repeated question/complaint:

- Steam Community discussion thread **"How long to beat and is there replayability?"** is an active, unanswered question.
- Steam review: main game **"around 3 and a half hours"**, with extra time for achievements.
- Steam review: **"genuinely disappointed it ends at 13 days"** and **"why would i want to play some random mode?"** — a repeated sentiment.
- Steam bug-forum thread **"endless mode not unlocked after beating story"** shows Endless is the perceived post-campaign goal, matching the official unlock rule.

No single page answered the playtime question. `after-night-13-guide` covers post-story routing/replay mechanics but not "how long does it take"; the site's own `patch-notes-history` notes there is no consolidated playtime/patch reference.

## Dedup evidence (grep across all 46 existing guides, new file excluded)

| Keyword | Files hit |
|---|---:|
| `how long` (as playtime intent) | 0 |
| `hours to beat` | 0 |
| `playtime` | 0 |
| `3.5 hour` | 0 |
| `replayab` in title | 0 |

Replay *mechanics* are covered in `after-night-13-guide`; playtime/length intent was uncovered. Kept as a separate page to avoid cannibalizing the post-game page.

## Dedup decision — rejected topics

- **Forest Folk / horned / antler / deer people / Guilt / woods ritual** (GSC: antler guy 34, ritual in the woods 17, deer people 14, deer man 12, don't let them out of the forest 16; Steam thread "Forest Folk (Guilt/Horned people)"). Rejected: the **official Steam store page does not mention any forest folk, ritual, or Guilt mechanic**, and competitor body text is not a permitted fact source. Writing it would require fabrication. Logged as a research lead, not built.
- **Vanishing dropped items / stuck restocking** (Steam bug threads). Rejected: thin single/dual-report evidence; `bug-fixes-stuck-items-softlocks.md` already covers the major item/softlock cases.

## Sources

- Official Steam announcements: 2026-07-21 (13 Nights / Endless beta), 2026-07-23 (6-player lobbies + Q4 roadmap), 2026-08-20 (15 customers + cloud saves), 2026-09-01 (30 customers + chainsaw/cameras/pet).
- Community: Steam user reviews (recent, English) and Steam Community discussion hub, accessed 2026-11-13.
- Editorial: length/replay synthesis.

## Verification

- `seo-check --site shiftatmidnightwiki` → exit 0, ERROR 0.
- `seo-check --site shiftatmidnightwiki --live` → exit 0, ERROR 0.
- `check-ad-slots shiftatmidnightwiki` → PASS.
- QA quick → PASS (`logs/qa-report.md`).
- Live: `/guides/how-long-to-beat-guide` HTTP 200, title present, in sitemap (dig + curl --resolve).

## Follow-up next round

- If official material about the "forest folk / horned" cluster ever appears, revisit it as a page — currently unsourceable.
- `after-night-13-guide` and this page should stay cross-linked (done) so replay intent does not fragment.
