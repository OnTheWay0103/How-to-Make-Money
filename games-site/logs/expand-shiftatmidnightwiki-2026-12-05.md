# expand — shiftatmidnightwiki — 2026-12-05

## Topic chosen

- slug: `outdoor-tasks-forest-guide`
- title: "Shift At Midnight Outdoor Tasks: Forest Meat Run Guide"（54 字符）
- Angle: the **outdoor / forest side-task loop** — the four random "employer" tasks, of which **Collect Meat is the only outdoor one** (15 pieces, 60-second timer, $10–$30), plus the handoff problem of leaving the register, the fixed outdoor story beats, and the forest threats (Rakes, Antler Men, Blood Moon) / trap-vs-customer risk you meet outside.

## Why this is not a duplicate

- No existing page treats the **random employer-task system** as a topic. `gas-pump-guide` / `speedrun-guide` / `advanced-tactics` mention only the fixed Shift 4 rat and Shift 9 roach bonuses in passing.
- `night-10-bucket-stuck-guide` and `forest-limbs-stuck-guide` each cover one **fixed** outdoor task; neither lists the random tasks or the meat run.
- `rakes-guide` and `antler-men-forest-folk-guide` cover specific **threats**, not the outdoor task loop; `traps-guide` covers trap placement but not the "traps kill customers in Endless" problem reported in the Steam thread.
- `grep -ril` across the 72 existing guides: "collect meat" appears once (a passing line in `antler-men-forest-folk-guide`), and no page documents the 4 random tasks, their timer or reward.

## Feedback / demand evidence (real)

- GSC gap report (`keyword-results/shiftatmidnight-gsc-gaps.md`, 2026-11-05→12-02): **"shift at midnight explore the forest" 14 impressions, 1 click, 7.14% CTR, avg rank 3.4** — the only "new page" gap candidate with clicks and a strong rank; all other gap rows are brand/name lookups already landed on existing pages.
- Steam discussion **"Don't Let Them Come Out Of The Forest!"** (app 3722330) — 11 comments / 9 distinct players about Endless/post-story forest creatures killing customers, "a giant red light with the rakes in it", spawns from "ANY part of the forest", and "customers walk into [traps] and get killed". https://steamcommunity.com/app/3722330/discussions/0/581678128090521315/ (accessed 2026-12-05). Establishes that protecting customers and placing traps safely are real, debated problems.
- Two independent community write-ups agree on the meat task numbers — Tpose Gaming ("15 pieces scattered outside", "60-second timer", "$10–30 reward", "The store doesn't pause for your side quest") and NineWiki ("15 pieces of meat", "60-second timer", "between $10 and $30"). Corroborated across sources, so the numbers are stated (labelled [Community], not patch-confirmed).
- shiftatmidnight.blog outdoor-events page: "even when an outdoor task pays well" someone must still know what is happening inside; set a destination, return route and explicit handoff before leaving.

## Sources used (tier → URL → fetch date)

- Official — Steam store appdetails, appid 3722330: https://store.steampowered.com/app/3722330/ — 2026-12-05. Randomly generated shifts; stocking/cleanliness/quota; board up + traps + hide.
- Official — Steam announcement "BALANCING, BUG FIXES AND A BITTA CONTENT" (2026-07-29): Rakes emerge from the forest; shoot before the playable area. https://steamcommunity.com/games/3722330/announcements/detail/1839676055883047
- Official — Steam announcement "30 NEW CUSTOMERS + MORE" (2026-09-01): forest security cameras; 2 bear traps + 2 planks on first Endless shift. https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679
- Community — Tpose Gaming survival guide: https://tposegaming.com/how-to-beat-shift-at-midnight-guide/ — 2026-12-05
- Community — NineWiki survival guide: https://ninewiki.com/guide/shift-at-midnight-survival-guide-monsters-bosses-strategies/ — 2026-12-05
- Community — shiftatmidnight.blog outdoor events / blood moon: https://shiftatmidnight.blog/guides/blood-moon-nights — 2026-12-05
- Community — Steam thread "Don't Let Them Come Out Of The Forest!": https://steamcommunity.com/app/3722330/discussions/0/581678128090521315/ — 2026-12-05
- Editorial — handoff protocol, meat-run checklist, mistake table (our synthesis).

## Spec compliance

- Title: 54 chars (40–60)
- Description: 153 chars (140–160)
- H1: exactly 1
- First paragraph: 56 words (40–60)
- Prose: 1,407 words excluding headings/tables/frontmatter (≥1,200 floor met); lint's table-inclusive count 1,804 (non-blocking WARN)
- `related`: block array of 6 existing slugs (rakes-guide, antler-men-forest-folk-guide, night-10-bucket-stuck-guide, forest-limbs-stuck-guide, gas-pump-guide, story-walkthrough)
- `sources`: block array, Official ×3 / Community ×4 / Editorial ×1 (≥2 independent + ≥1 official satisfied)
- Honesty: task numbers and "store doesn't pause" marked [Community], not patch-confirmed; conflicting speed/pest-name reports noted; "What is confirmed and what is not" table included. No fabricated proper nouns, prices beyond the cited $10–30, DLC, PvP, or systems.

## Gate results

- lint `--changed` → exit 0 (0 ERROR / 1 WARN: length 1,804 by table-inclusive metric, non-blocking)
- residue → clean
- SEO local → exit 0 (ERROR 0 / WARN 77)
- SEO live with report → **exit 0** (ERROR 0 / WARN 87; new page adds no ERROR)
- ad-slots plain → exit 0; `--live` → exit 0 (1/1)
- QA quick → **PASS** (no 🔴 blockers) — see `logs/qa-shiftatmidnightwiki-2026-12-05.md`

## Deploy

- `NODE_OPTIONS="--require /tmp/vercel-dns-preload.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` → success. New deployment `shiftatmidnightwiki-mlea5w8tt-zhaoq0103s-projects.vercel.app`; production https://shiftatmidnightwiki.vercel.app/ → HTTP 200. (`vercel inspect` could not read the alias in 3 attempts — known local issue; verified via direct HTTP instead.)
- Live new page: `https://shiftatmidnightwiki.vercel.app/guides/outdoor-tasks-forest-guide` → **200**, 79,189 bytes, exactly 1 `<h1>`, present in `/sitemap.xml` (dig @1.1.1.1 + curl --resolve).
- `logs/seo-fix-shiftatmidnightwiki.md` refreshed post-deploy.

## Notes

- Not committed — coordinator to commit per instructions. Working tree contains: new guide, this expand record, QA report, SEO report, and the deploy-log append.
- Reused `/tmp/vercel-dns-preload.cjs` (not a repo file) for the api.vercel.com DNS workaround, consistent with prior rounds.
