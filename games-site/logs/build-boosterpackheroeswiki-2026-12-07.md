# Build Report — Booster Pack Heroes Wiki (boosterpackheroeswiki)

- **Date:** 2026-12-07
- **Agent:** 建站协调员
- **Site dir:** `boosterpackheroeswiki/`
- **Live domain:** https://boosterpackheroeswiki.vercel.app
- **Steam appid:** 4618570
- **Result:** ✅ Built, deployed, live 200, SEO ERROR 0, QA PASS

---

## 1. Game facts (verified)

| Field | Value | Source |
|---|---|---|
| Title | Booster Pack Heroes | Steam store page |
| Developer | zup | Steam store page |
| Publisher | Funday Games | Steam store page |
| Release date | 2026-11-10 | Steam store page |
| Genre | single-player incremental auto-battler / tower defence | Steam store page + tags |
| Launch scale | 14 chapters, 10 packs, 40 units, 40 relics, 500+ upgrades | Steam launch announcement (via booster-pack-heroes.wiki) |
| Price | $9.99 regular / $6.99 launch sale; ¥29.00 regional | Steam store page; booster-pack-heroes.wiki/platforms |
| Review | Overwhelmingly Positive, 95% of 2,470 | Steam store page |
| Platforms | PC (Windows/macOS), iOS, Android | Steam; howtovideogame mobile |
| Steam Deck | Playable (small text, mouse option) | booster-pack-heroes.wiki/platforms |
| Achievements | 37 Steam achievements | howtovideogame; booster-pack-heroes.wiki |

Primary sources used (full list in `keyword-results/boosterpackheroes-sources.md`):
Steam store page (official), booster-pack-heroes.wiki (community dedicated wiki),
warpnav Act 1 guide, Gamerblurb, TposeGaming, Grindnstrat, howtovideogame, mumuplayer summary.

## 2. Page matrix summary

`keyword-results/boosterpackheroes-matrix.md` — 8 rows, MECE, P0 = 7. Clusters:
beginner/system (1), relic reference (3), unit synergy (1), boss+walkthrough (1),
achievements (1), FAQ (1). Content-type mix: repeated-lookup 50%, search-entry 25%,
deep 12.5%, beginner 12.5%.

## 3. Pages written (8 guides)

| # | Slug | Type | Title length | Desc length | Words* |
|---|---|---|---:|---:|---:|
| 1 | `beginner-guide` | beginner | 49 | 145 | 2,061 |
| 2 | `relic-tier-list` | tier-list | 55 | 148 | 1,720 |
| 3 | `best-relic-builds` | tier-list | 46 | 153 | 1,560 |
| 4 | `unit-synergies` | tier-list | 47 | 152 | 1,324 |
| 5 | `how-to-get-all-relics` | how-to | 44 | 144 | 1,560 |
| 6 | `boss-walkthrough-guide` | boss / deep | 49 | 147 | 1,644 |
| 7 | `achievements-guide` | tier-list | 46 | 146 | 1,305 |
| 8 | `faq-guide` | faq | 50 | 153 | 1,244 |

\* Word counts include tables; every page exceeds the 1,200-word floor. Total ≈ 12,400 words
(launch target ≥ 8,000).

Also filled:
- `app/tier-list/page.tsx` — relic priority tiers S/A/B/C + Sources (removes the empty-placeholder guard).
- `app/faq/page.tsx` — 8 verified Q&As (release, price, multiplayer, Steam Deck, mobile, cross-save, length, review).
- `lib/metadata.ts` — removed the `codes` keyword (buy-to-play, no codes), added `relics`.

## 4. Prerequisites produced

- `keyword-results/boosterpackheroes-matrix.md` — word → page → intent → source → priority.
- `keyword-results/boosterpackheroes-sources.md` — per page ≥2 sources with ≥1 official, URL + fetch date.

## 5. Infrastructure results

| Check | Command | Result |
|---|---|---|
| Dashboard registry | `node scripts/check-dashboard-registry.mjs --site boosterpackheroeswiki` | ✅ exit 0 |
| GA4 | auto-created by `new-site.mjs` | ✅ **G-P7YSY33KVB** (property 567571282) |
| Static content check | title/desc length, H1, related block | ✅ 8/8 pass |
| Lint | `node scripts/lint-guides.mjs boosterpackheroeswiki` | ✅ 0 ERROR / 2 WARN (length > soft 1,600) |
| Residue | other-game names + `{{TOKEN}}` + `codes` | ✅ CLEAN |
| Build | `pnpm install && pnpm build` | ✅ Compiled successfully; 21 routes; all 8 guides prerendered |
| Local SEO | `seo-check.mjs --site boosterpackheroeswiki` | ✅ ERROR 0 / WARN 1 (static canonical, known) |
| Deploy | `./deploy-wiki-site.sh boosterpackheroeswiki` | ✅ HTTP 200; dashboard registered |
| Live SEO | `seo-check.mjs --site … --live --report logs/seo-fix-boosterpackheroeswiki.md` | ✅ ERROR 0 / WARN 12 (all known: static title/desc length + canonical) |
| Live pages | homepage + 8 guides + /faq + /tier-list | ✅ all HTTP 200, H1 = 1 |
| sitemap | `<loc>` count | ✅ 8 guides + 8 static pages |
| Ad-slot structure | layout global + PageAdBanner; PageAdBanner guide + `/guides/` exclusion; GuideLayout inline | ✅ correct |
| Ad-slot IDs | `check-ad-slots.mjs boosterpackheroeswiki` | ⏳ pending — zones empty until human fills ledger (expected; no fabricated IDs) |

## 6. Deploy notes

- Vercel project created and linked: `prj_KB56lcW0wHPURLaRdl91SvXvdGFY` (team `zhaoq0103s-projects`).
- CLI used the `/tmp/vercel-dns-preload.cjs` workaround for the local `vercel.app` DNS issue.
- Production alias confirmation via `vercel inspect` was "unknown," so the alias was verified
  independently: `dig @1.1.1.1` + `curl --resolve` returned 200 and H1=1 on the production domain.
- Not committed to git (coordinator commits). Working tree contains the new site, matrix, sources,
  QA report, and this build report.

## 7. QA verdict

`logs/qa-boosterpackheroeswiki-2026-12-07.md` → **✅ PASS, 0 blockers**.
2 non-blocking lint WARNs (two pages slightly over the soft length ceiling).

## 8. Open item for the coordinator

The Adsterra zone IDs for `boosterpackheroeswiki` are not yet in `lib/adsterra-zones.ts`, because
the manual 飞书 ledger row has only the GA4 columns filled. Per project rule the ad code is filled
by a human in the manual ledger and synced at 20:00; do not hand-edit the zones file. Until then,
`check-ad-slots.mjs` will report "无广告 ID" for this site (structure is correct).
