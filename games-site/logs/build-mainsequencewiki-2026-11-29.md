# Build Record — mainsequencewiki (2026-11-29)

## Game

| 项 | 值 |
|---|---|
| Game | Main Sequence |
| Steam appid | 2487190 |
| Demo appid | 3640620 (free, separate app) |
| Developer / Publisher | Tumbling Dumpling Studio / Mythwright |
| Release | 2026-11-12 (Early Access) |
| Price | 24.99 USD / 24.99 EUR / 21.99 GBP launch price; CNY listing ¥87.00 on 2026-11-29 (20% launch discount ended after 2 weeks) |
| Platforms | Windows PC (Steam) only |
| Genres | Indie / Simulation / Strategy / Early Access |
| Reviews at build | Very Positive, 82% of 546 user reviews positive (store page, 2026-11-29) |
| Site | https://mainsequencewiki.vercel.app |
| GA4 | G-E02G0H351X (property 566138949, pre-existing) |
| Dashboard | registered (`check-dashboard-registry.mjs` exit 0) |
| Scaffold | pre-existing, `--no-codes`; no codes page added |

## Pages

| Slug | Type | Target keyword | Lint words | Sources |
|---|---|---|---:|---|
| beginner-guide | beginner | main sequence beginner guide | 1,498 | 4 Official + 1 Editorial |
| research-guide | boss-or-mechanic | main sequence how to research | 1,281 | 4 Official + 1 Editorial |
| conveyor-throughput-factory-ratios | boss-or-mechanic | main sequence best layout | 1,414 | 4 Official + 1 Editorial |
| co-op-multiplayer | faq | main sequence multiplayer | 1,202 | 4 Official + 1 Community + 1 Editorial |
| ship-building | boss-or-mechanic | main sequence how to use warp drive | 1,340 | 5 Official + 1 Editorial |
| station-building | boss-or-mechanic | main sequence how to move station | 1,352 | 5 Official + 1 Editorial |
| faq-controls-performance | faq | main sequence game controller support | 1,069 | 4 Official + 1 Editorial |

Total: 9,156 words (lint count), 7 guides.
Static `/faq`: 12 verified Q&As (release, price, platforms, demo, co-op, demo co-op, consoles, specs, controllers, Steam Deck, languages, mods).
Static `/tier-list`: 5-tier editorial progression priority (Foundation / Automation / Reach / Security / Expansion), with documented basis per tier and an explicit "what this list does not rank" section. No fabricated power ranking.

Matrix: `keyword-results/mainsequence-matrix.md` (7 P0/P1 rows, MECE, astronomy homonyms excluded).
Sources: `keyword-results/mainsequence-sources.md` (15 official docs + 1 review aggregate + 1 editorial).

## Fact discipline

- Every mechanic, module, science branch and number is traceable to the Steam store page or an official Steam announcement/patch note fetched 2026-11-29.
- The game publishes no belt speeds, machine cycle times, recipe ratios, co-op player cap, controller support or Steam Deck rating. Those are marked `[Unconfirmed]` or "not published"; no Factorio/Satisfactory ratios were imported.
- `how to repair ship` and `how to move station` have no documented mechanic. Both pages say so explicitly and describe only documented alternatives (respawn/fleet recovery; build a second station).
- No `ca-pub` / AdSense text. Ads remain Adsterra via layout only.

## Gates

| Gate | Command | Result |
|---|---|---|
| Install | `pnpm install` | ✅ exit 0 (pnpm installed globally via npm after corepack MODULE_NOT_FOUND) |
| Build | `pnpm build` | ✅ exit 0, 20 static pages, 7 guide routes |
| Guide lint (full) | `node scripts/lint-guides.mjs mainsequencewiki` | ✅ 7 files, 0 ERROR / 0 WARN |
| Guide lint (changed) | `node scripts/lint-guides.mjs mainsequencewiki --changed` | ✅ exit 0 but 0 files matched: git root is `How-to-Make-Money/`, so the script's `mainsequencewiki/content/guides` pathspec misses `games-site/...`; full lint used as evidence |
| Residue | `node scripts/check-site-residue.mjs mainsequencewiki` | ✅ exit 0 |
| SEO local | `node scripts/seo-check.mjs --site mainsequencewiki` | ✅ exit 0, ERROR 0 / WARN 1 (known static canonical gap) |
| Deploy | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh mainsequencewiki` | ✅ exit 0 |
| SEO live | `node scripts/seo-check.mjs --site mainsequencewiki --live --report logs/seo-fix-mainsequencewiki.md` | ✅ exit 0, ERROR 0 / WARN 9 (canonical static, title/description length — known not-processed WARNs) |
| Ad slots | `node scripts/check-ad-slots.mjs mainsequencewiki` | ❌ exit 1 — only because `lib/adsterra-zones.ts` has empty zone arrays. Render layer passes: layout mounts `ADSTERRA_ZONES.global` + `<PageAdBanner />`, PageAdBanner renders guide zone and excludes `/guides/*`, GuideLayout inlines guide zone. Zone codes are a human task (飞书人工表 → 20:00 sync). |
| Dashboard registry | `node scripts/check-dashboard-registry.mjs --site mainsequencewiki` | ✅ exit 0 |

## Deploy and live verification

- Production URL: https://mainsequencewiki.vercel.app
- Deployment id: `dpl_` build produced `https://mainsequencewiki-qazh6flbq-zhaoq0103s-projects.vercel.app`; alias reported HTTP 200 by deploy script. `vercel inspect` alias read failed 3× (known CLI issue), so the alias was verified by content instead: live FAQ title is the new `FAQ: Price, Platforms and Co-op · Main Sequence Wiki`, which only exists in this deployment.
- Live checks (dig 216.198.79.131 + curl --resolve, 2026-11-29):

| Path | HTTP | Title | H1 count |
|---|---:|---|---:|
| `/` | 200 | Main Sequence Wiki | 1 |
| `/guides/beginner-guide` | 200 | Main Sequence Beginner Guide: Your First Station · Main Sequence Wiki | 1 |
| `/faq` | 200 | FAQ: Price, Platforms and Co-op · Main Sequence Wiki | 1 |
| `/tier-list` | 200 | Tier List: Upgrade Priority · Main Sequence Wiki | 1 |

- `sitemap.xml`: 15 URLs = 8 static + 7 guides.
- FAQ page contains the new 12 Q&As; tier-list contains the 5 tiers.

## Open items

1. **Ad zones (human)**: fill the two Adsterra zone codes via 飞书「站点台账(人工)」; the 20:00 `sync-ledger-manual` job injects them and redeploys. Until then `check-ad-slots.mjs` exits 1 and live pages render no ad containers by design.
2. **GSC**: submit `https://mainsequencewiki.vercel.app/sitemap.xml` and confirm the property; verification file `public/google12f8715471cef7b7.html` is in place.
3. **Rendered title length WARNs** (home 18, `/guides` 31, guide 69 incl. `· Main Sequence Wiki` suffix) are project-wide template WARNs; length WARNs are explicitly not processed per 2026-10-29 decision.
4. **Unconfirmed mechanics**: ship repair and station relocation have no official documentation; pages mark them `[Unconfirmed]` and should be revisited if a patch adds either.
5. **No codes page**: intentional (`--no-codes`); no codes copy anywhere in the site.
6. Progress ledger `~/Desktop/个人AI助理/项目进度总览.md` left for the coordinator to update at commit time (this build ran as a delegated sub-agent).
