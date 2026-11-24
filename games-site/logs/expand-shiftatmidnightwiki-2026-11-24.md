# Expand Run — shiftatmidnightwiki — 2026-11-24

## Task
Write, QA, and deploy exactly one new guide for `shiftatmidnightwiki` (Shift At Midnight). Expansion target verified earlier (`expansion-targets.mjs --verify` exit 0; PV30=1404, status 加码).

## Topic chosen
**"Shift At Midnight: Do Customers Who Walk Out Count?"**
Slug: `customers-walking-out-doppelgangers-guide`

### Why this topic (frequency + evidence)
Players repeatedly confuse **background/browsing NPCs who walk in and leave without buying** with **doppelgangers they let escape**, and they misread the end-of-night "missed / escaped" count. The question is a specific, repeatable blocker on early nights and is not covered by any of the existing 58 guides (checked against the full title list and grep for walk-out/browsing/patience terms).

Frequency evidence (>=2 independent platforms):
- **Reddit r/ShiftAtMidnight**, "Trying to get night 3 right, have some questions." (2026-09-14): OP was told "I missed 2 people" and reset, asking whether browsing walk-outs were unevaluated monsters. Two replies: browsing customers "will never be Doppelgangers" (but can be thieves), and walk-outs are "fine - interactions are trigger based".
- **Reddit r/ShiftAtMidnight**, "people that dont stuff and leave" (2026-10-04): replies "Only cars and people who checkout can be doppelgängers" and background NPCs are bathroom nuisances only.
- **Steam Feedback**, "Looking at the customers up close from the front" (2026-09-06): players struggle to inspect the customer facing them at the counter, confirming the check happens at service.
- **Steam Feedback**, "Steamdeck QoL" (2026-10-06): "time restrictions on the last day make it impossible to..." — corroborates final-shift time pressure (patience) from a second platform.
- **Reddit**, "Legitimate Question.." (2026-09-20): a fake-ID underage drinker is confused with a doppelganger; replies clarify only non-humans are your target.

### Existing-coverage check
No existing guide covers the walk-out rule or the "who can be a doppelganger" distinction. The closest pages are `doppelganger-guide` (tells/screening), `thieves-shoplifters-guide` (thieves), `solo-guide`, and `after-night-13-guide` (Endless patience history). The new page links to these rather than duplicating them.

## Sources (all fetched/accessed 2026-11-24)
Official:
- Steam store page — https://store.steampowered.com/app/3722330/Shift_At_Midnight/ (appdetails HTTP 200). Quotes: "interrogate each customer as you serve", "Make sure they are human before you let them leave", "sell enough products to meet your quota each night".
- Steam changelog 2026-07-29 "BALANCING + BUG FIXES" — https://steamcommunity.com/games/3722330/announcements/detail/1839676055883047 — "Removed patience in ENDLESS MODE / POST-STORY MODE".
- Steam changelog 2026-09-01 "30 NEW CUSTOMERS + MORE" — https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679 — "Re-enabled patience for ENDLESS MODE".

Community:
- Reddit — https://www.reddit.com/r/ShiftAtMidnight/comments/1wfr0ax/trying_to_get_night_3_right_have_some_questions/
- Reddit — https://www.reddit.com/r/ShiftAtMidnight/comments/1wxdrag/people_that_dont_stuff_and_leave/
- Reddit — https://www.reddit.com/r/ShiftAtMidnight/comments/1wlc2q1/legitimate_question/
- Steam — https://steamcommunity.com/app/3722330/discussions/2/581684470096072404/ ("Steamdeck QoL")
- Steam — https://steamcommunity.com/app/3722330/discussions/2/581677493394753096/ ("Looking at the customers up close from the front")

Reddit content was retrieved via the PullPush archive API (reddit.com is unreachable from this host; direct browser/OpenCLI navigation times out). Permalinks are the canonical Reddit URLs.

## Word count
- Prose body: ~1,330 words
- All body text incl. tables: 1,598 words (within the 1,200–1,600 spec; linter clean)

## Verification results
| Gate | Command | Result |
|---|---|---|
| Build | `pnpm build` (in shiftatmidnightwiki) | ✅ exit 0, new route prerendered |
| Frontmatter | static check | ✅ title 51, description 158, 1 H1, related block array |
| Linter | `lint-guides.mjs shiftatmidnightwiki` | ✅ 0 ERROR |
| SEO local | `seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0 (ERROR 0) |
| SEO live | `seo-check.mjs --site ... --live --report logs/seo-fix-shiftatmidnightwiki-2026-11-24.md` | ✅ exit 0 (ERROR 0; L-DNS skipped online layer) |
| Ad slots | `check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0 |
| QA | quick | ✅ PASS (see logs/qa-report-shiftatmidnightwiki-2026-11-24.md) |

## Deploy
- Command: `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki`
  - First attempt without the DNS preload failed with the known CLI `fetch failed`; the documented `/tmp/vercel-dns-patch.cjs` workaround (api.vercel.com -> 76.76.21.9) resolved it. `vercel whoami` = ontheway0103.
- Deployment: https://shiftatmidnightwiki-60nc11pgt-zhaoq0103s-projects.vercel.app
- Production URL: https://shiftatmidnightwiki.vercel.app/guides/customers-walking-out-doppelgangers-guide
- Live HTTP: **200** on both resolved IPs (216.198.79.131, 64.29.17.131). H1 = 1, canonical self, no noindex, sitemap contains the URL, Adsterra container present.
- Deploy log: `logs/deploy-log.jsonl` has `fail` (first attempt) then `ok` (successful deploy) for 2026-11-24.

## Doubtful / skipped facts
- **Story Mode patience scope:** Community reports place a patience timer on the final Shift (and Endless Mode). Official notes only document patience being toggled in Endless/Post-Story. Marked `[Unconfirmed]` whether patience runs on every Story Mode night.
- **"Only counter + vehicle customers can be doppelgangers":** Community-reported in two independent Reddit threads; consistent with the official "as you serve" framing but not explicitly stated by the developer. Marked `[Community]`.
- **Browsing NPCs can be thieves:** Community-reported; linked to the existing thieves guide rather than restated as fact.
- No exact quota figures, damage values, or patch version numbers were invented.

## Notes for coordinator
- Do not commit/push from this run (per task). Files changed: one new guide + two logs (QA + this expand log).
- Live `seo-check --live` and `check-ad-slots --live` both hit the host's vercel.app DNS limitation; manual `--resolve` verification was used and is recorded above.
- Project ledger (`~/Desktop/个人AI助理/项目进度总览.md`) was intentionally not edited here to avoid concurrent overwrite; please register the expansion when committing.
