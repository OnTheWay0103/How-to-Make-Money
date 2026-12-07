# Build Report — Am I Nima Wiki (aminimawiki)

- Date: 2026-12-08
- Agent: 建站协调员
- Site dir: `aminimawiki/`
- Live domain: https://aminimawiki.vercel.app
- Steam appid: 3224600
- Task: BUILD-2026-12-08-AMINIMA

## 1. Gate check (before build)

| Gate | Value | Pass |
|---|---|---|
| Gate 1 demand | 69 independent words, 20 guide-type | ✅ (≥20 / ≥15) |
| Gate 2 competition | `P_eff = 2` (aminima.wiki + aminima-guide.wiki); task brief P=2 | ✅ (<3) |
| Gate 3 writable | 8 pages fillable, ≥2 sources incl. ≥1 official | ✅ |

## 2. Game facts (verified 2026-12-08)

| Field | Value | Source |
|---|---|---|
| Title | Am I Nima | Steam / Steam Index |
| Developer | HO! Games | Steam Index |
| Publisher | HO! Games; Outersloth | Steam Index |
| Release | 2026-11-27 (some outlets 11-28) | Steam |
| Price | $17.99, −10% ≈ $16.19 through 2026-12-11; OST ≈ $5 | Steam / TheBigBois |
| Platforms | Windows + macOS via Steam, Steam Deck Playable | Steam Index |
| Engine | Unity (MadeWithUnity + BepInEx modding) | community evidence |
| Language | English text + full voice acting | Steam / TheBigBois |
| Endings | widely reported 11 (7 and 13 also cited → disputed) | ProdigyGamers / VKPlay |
| Words | 212 achievement / 224 old / 230+ store / 447 full table (disputed) | community + Steam |
| Achievements | 18 | TheBigBois |
| Demo | separate app, ~30–70 min, Days 1–2, progress not carried | community |

Conflicts recorded in `keyword-results/aminima-sources.md` §「事实冲突登记」: endings 7/11/13, words 212/224/230+/447, release 11-27 vs 11-28, father's marine-biologist reading `[Unconfirmed]`, Marrella/Marella spelling.

## 3. Deliverables

- `keyword-results/aminima-matrix.md` — 8 P0 rows, MECE groups, synonym absorption, 100% P0 coverage.
- `keyword-results/aminima-sources.md` — global sources A–I with URLs + fetch date; per-page source mapping; conflict register.
- `aminimawiki/` — generated from `templates/wiki-base/` via `new-site.mjs` (not copied from a live site).

### Generation command
```
node scripts/new-site.mjs --slug aminima --name "Am I Nima" \
  --developer "HO! Games" --publisher "HO! Games / Outersloth" \
  --release-date 2026-11-27 --steam-id 3224600 \
  --domain aminimawiki.vercel.app \
  --description "Unofficial Am I Nima guide hub: word recipes, all 11 endings, puzzle codes, memories, characters, and verified launch facts for HO! Games psychological horror." \
  --no-codes
```
- GA4 auto-created: propertyId `567904928`, measurementId `G-806FY60H2W`; written to `lib/seo-config.ts`; dashboard registry updated; 飞书人工表补了 `aminimawiki` 行。
- `--no-codes` warning: `lib/metadata.ts` strip pattern did not match because the template now uses double quotes. The only remaining "codes" mention is the keyword `"Am I Nima codes"`, which now correctly maps to the puzzle-answers page (not gift codes). Benign; noted.

## 4. Content — 8 pages, 5+ page types, ~10,599 words

| Slug | Page type | Title chars | Desc chars | Words |
|---|---|---|---|---|
| `aminima-beginner-guide` | beginner | 48 | 155 | 1,528 |
| `aminima-words` | mechanics | 53 | 147 | 1,291 |
| `aminima-endings` | endings | 47 | 145 | 1,269 |
| `aminima-memories` | collection | 48 | 157 | 1,276 |
| `aminima-puzzle-solutions` | puzzles/codes | 56 | 150 | 1,336 |
| `aminima-characters` | characters | 58 | 160 | 1,307 |
| `aminima-story-explained` | lore | 54 | 140 | 1,330 |
| `aminima-faq` | faq | 53 | 153 | 1,262 |

All pages: exactly one source-level H1, `related` as block arrays, 3 `sources` each (≥1 Official), `updated: 2026-12-08`. Total ≈ 10,599 words (>8,000; every page ≥1,200 by the `seo-check` counter).

Static content filled:
- `app/tier-list/page.tsx` — `PRIORITY_TIERS` = 3 tiers (S/A/B) ranking route-critical words and locks, with notes + a Sources block (Steam + IndieWalkthrough + tposegaming + ProdigyGamers). No empty placeholder.
- `app/faq/page.tsx` — 10 sourced Q&As; metadata title/description updated.
- `app/page.tsx` — 5 homepage FAQ Q&As (adds FAQPage schema).

## 5. Verification — all commands and exit codes

| Check | Command | Exit | Result |
|---|---|---|---|
| Install | `pnpm install` (aminimawiki) | 0 | deps linked |
| Build | `pnpm build` | 0 | ✓ Compiled successfully, 8 guides SSG, 21 pages |
| Residue | `node scripts/check-site-residue.mjs aminimawiki` | 0 | no residue |
| Guide lint | `node scripts/lint-guides.mjs aminimawiki` | 0 | 8/8 pass |
| Local SEO | `node scripts/seo-check.mjs --site aminimawiki` | 0 | ERROR 0 / WARN 1 (canonical known gap) |
| Dashboard | `node scripts/check-dashboard-registry.mjs --site aminimawiki` | 0 | registered |
| Vercel link | `vercel link --yes --project aminimawiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | projectId `prj_SiUWuvC77ZKpc0ZTRHmuFeGgRN2u` |
| Deploy | `NODE_OPTIONS="--require /tmp/vercel-dns-preload.cjs" ./deploy-wiki-site.sh aminimawiki` | 0 | deploy-log status=ok |
| Live SEO | `node scripts/seo-check.mjs --site aminimawiki --live --report logs/seo-fix-aminimawiki.md` | 0 | ERROR 0 / WARN 11 (title/desc len + canonical only) |
| Ad slots | `node scripts/check-ad-slots.mjs aminimawiki` | 1 | only zone IDs missing (human step; see §7) |
| Ad slots live | `node scripts/check-ad-slots.mjs aminimawiki --live` | 1 | same |

## 6. Live verification (content-level)

IP via `dig @1.1.1.1 +short aminimawiki.vercel.app` → 216.198.79.3 / 64.29.17.3. Verified with `curl --resolve aminimawiki.vercel.app:443:216.198.79.3`.

| Path | HTTP | H1 | Title |
|---|---|---|---|
| `/` | 200 | 1 | Am I Nima Wiki |
| `/guides` | 200 | 1 | All Guides · Am I Nima Wiki |
| `/faq` | 200 | 1 | Am I Nima FAQ: Release Date, Price and Platforms · Am I Nima Wiki |
| `/tier-list` | 200 | 1 | Am I Nima Tier List: Words and Locks Priority Order · Am I Nima Wiki |
| `/guides/aminima-beginner-guide` | 200 | 1 | Am I Nima Beginner Guide: How the Five Days Work · Am I Nima Wiki |
| `/guides/aminima-puzzle-solutions` | 200 | 1 | Am I Nima Puzzle Codes: Basement, Lab and Locker Answers · Am I Nima Wiki |
| `/guides/aminima-endings` | 200 | 1 | Am I Nima All Endings: How to Get All 11 Routes · Am I Nima Wiki |

- `/sitemap.xml` → 200, 16 `<loc>` (8 static + 8 guides), all 8 guide slugs present.
- `/robots.txt` → 200.
- `/google12f8715471cef7b7.html` → 200 (GSC file).

Note: `vercel inspect` returned no alias after 3 retries (known CLI/DNS flakiness). Per profile, verified by content instead: the live pages serve this build's unique titles and the sitemap lists all new slugs.

### Trust-page identity fix + redeploy

The first deploy's generated trust pages duplicated the company name (`HO! Games / HO! Games / Outersloth`) because `publisher = "HO! Games / Outersloth"` while `developer = "HO! Games"`, so `{{RIGHTS_HOLDERS}}` produced `HO! Games / HO! Games / Outersloth`. Fixed `app/about/page.tsx`, `app/terms/page.tsx`, `components/Footer.tsx`, `lib/schema.ts`, `README.md` to "developed and published by HO! Games with Outersloth" / "HO! Games / Outersloth", and set schema OS/platform to Windows + macOS. Rebuilt (`pnpm build` exit 0), local SEO exit 0, redeployed (deploy-log status=ok, 2026-12-08T05:04:31). Live `/about` verified 200, H1=1, 0 duplicate occurrences; final live seo-check exit 0 (ERROR 0 / WARN 11).

## 7. Open items (human) — Adsterra zones

`check-ad-slots` fails only because `lib/adsterra-zones.ts` has no zone IDs yet:
```
zone global/SocialBar 无广告 ID
zone guide/NativeBanner 无广告 ID
```
Rendering structure is correct (global + PageAdBanner mounted in layout; GuideLayout inlines the guide zone). Resolution: paste the two Adsterra snippets into 飞书「站点台账(人工)」 for `aminimawiki`; the 20:00 `sync-ledger-manual` run calls `adsterra-sync.mjs`, writes the zones file and deploys. The agent MUST NOT hand-edit the zones file. Re-run `node scripts/check-ad-slots.mjs aminimawiki --live` after the human fill.

## 8. Other follow-ups

- GSC property creation/verification (human step; verification file already live 200).
- `public/icon.png` is still the template icon.
- Re-check the disputed counts (endings, word total) at D+60 per lifecycle plan (cycle candidate: single-player linear, 6–8 pages to ride the launch peak).
- No `git commit` was made (per task; main Agent commits).

## 9. Result

✅ Built, deployed, live 200 with single H1 across verified routes. Local SEO exit 0; live SEO exit 0 (ERROR 0). Dashboard registered. GA4 auto-created. 8 guides, ~10,599 words, 5+ page types, 100% P0 matrix coverage. One expected human open item: Adsterra zone IDs.
