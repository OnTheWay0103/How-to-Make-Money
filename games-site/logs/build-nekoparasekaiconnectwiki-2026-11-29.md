# Build Record — nekoparasekaiconnectwiki (2026-11-29)

## Game

| 项 | 值 |
|---|---|
| Game | Nekopara Sekai Connect |
| Steam appid | 4437450 |
| Developer / Publisher | GOOD SMILE COMPANY（NEKO WORKs 监修/共同开发，Yostar 宣传协力） |
| Release | Mobile 2026-04-14 · Steam 2026-11-18 |
| Price | Free to Play + in-app purchases（官方站：基本無料（ゲーム内課金あり）） |
| Platforms | iOS (App Store), Android (Google Play), PC (Steam, Windows) |
| Genre | Adventure / RPG / Free To Play；官方类型「ハートフルネココミュRPG」 |
| Steam reviews at build | Mixed, 68% positive from 437 reviews（2026-11-29 抓取） |
| Site | https://nekoparasekaiconnectwiki.vercel.app |
| GA4 | G-LRG7PMLPWD (property 566164422) — 建档前已配置 |
| Dashboard | registered（`check-dashboard-registry.mjs` exit 0） |

## Pages

| Slug | Type | lint words | Sources (tier counts) |
|---|---|---:|---|
| beginner-guide | beginner | 1,598 | 3 Official + 1 Press release + 1 Editorial |
| codes | codes | 1,261 | 2 Official + 2 Press release + 1 Community + 1 Editorial |
| characters | characters | 1,242 | 3 Official + 1 Press release + 1 Community + 1 Editorial |
| team-building | boss-or-mechanic | 1,369 | 3 Official + 1 Community + 1 Editorial |
| accessories-comm-mode | boss-or-mechanic | 1,234 | 3 Official + 1 Press release + 1 Community + 1 Editorial |
| platforms-faq | faq | 1,304 | 3 Official + 2 Press release + 1 Editorial |

Total 8,008 words (lint count). `/faq` filled with 12 verified Q&As plus a visible Sources list; `/tier-list` filled with a 5-tier **progression priority** list (not a character power ranking) plus sources. Home page shows 4 verified Q&As and auto-lists the 6 most recent guides.

## Source Base

| Tier | Distinct sources | What they supported |
|---|---|---|
| Official (4) | Steam store page (app 4437450); official site nekoconne.com; Steam achievements page; official support FAQ (faq.goodsmilegame.com) | Release, price, platforms, languages, specs, premise, credits, 13 character names, achievement systems (Soleil Arc, Neko Rank, Main Tower, Mystery House, Accessories, Friends), gacha/gem categories |
| Press release / coverage (3) | GamesPress mobile launch release; Steam launch coverage (anitoonsplus / monstervine); AUTOMATON WEST | Mobile 2026-04-14 / 30 countries; Steam 2026-11-18; 220-pull mobile bonus; 130-ticket Steam campaign dates; account linking; Jasmine; Date costumes; new World; event reruns; interaction mode |
| Community (3) | Pressroom Game code status (checked 2026-05-04); LDPlayer reroll guide (403, search summary only); GamerBraves tier list (403) | Only used to (a) corroborate "no codes" and (b) state that community reroll/tier claims exist and are unverified. Not used as mechanics facts. |

Source register with URLs + access dates: `keyword-results/nekoparasekaiconnect-sources.md`. Page matrix: `keyword-results/nekoparasekaiconnect-matrix.md`.

## Scope Decision: No Standalone Reroll Page

The brief suggested a reroll-guide. The harvested Suggest report (`keyword-results/nekoparasekaiconnect.md`) contains **zero reroll queries**, and the only reroll details available are community claims that could not be verified (LDPlayer returned 403; the search summary was the only evidence). Building a standalone page would have meant inventing demand and mechanics. Instead:

- The reroll decision (free-pull volume, account linking, stop rule) is covered inside `beginner-guide.md`, with the community method explicitly marked `[Unconfirmed]`.
- The 6th page slot went to `platforms-faq`, which targets real harvested queries (`pc release date`, `steam release date`, `global release`, `release date`) and carries the Steam launch campaign.

This is recorded as a P1 candidate in the matrix; if the coordinator wants a reroll page later, it needs a keyword source and a verifiable client procedure.

## Content Integrity Notes

- **Characters:** only the 13 names on the official site plus Jasmine (Steam launch coverage) are listed. No rarities, stats, skills, heights, or birthdays are given — they are explicitly marked as unpublished.
- **Tier list:** ranks progression tracks, not characters. The page states why: no official stat/rarity table exists. Achievement completion rates are labelled as completion rates, not difficulty scores.
- **Codes:** states "no active official redeem codes found as of 2026-11-29" and explains distribution channels. Community-reported redemption path is marked `[Unconfirmed]`.
- **Accessories / Comm Mode:** confirmed only what the achievement and official genre label support; unlock conditions and stat values are marked `[Unconfirmed]`.
- **Multiplayer:** reports the Steam page's own "Single-player" mode list alongside the friends achievement and community PvP/Co-op tags, without claiming a scope that is not published.
- **Mature content:** quotes the developer's Steam note (no nudity, all characters adults); no ESRB/PEGI/CERO rating is asserted because none was found.

## Gates

| Gate | Command | Result | Exit |
|---|---|---|---|
| Install | `pnpm install` | ✅ done | 0 |
| Build | `pnpm build` | ✅ compiled, 19 static pages, 6 guide routes | 0 |
| Guide lint | `node scripts/lint-guides.mjs nekoparasekaiconnectwiki` | ✅ 6 pages, 0 ERROR / 0 WARN | 0 |
| Residue | `node scripts/check-site-residue.mjs nekoparasekaiconnectwiki` | ✅ no template residue | 0 |
| SEO local | `node scripts/seo-check.mjs --site nekoparasekaiconnectwiki` | ✅ 0 ERROR / 1 WARN (static canonical, known gap) | 0 |
| Deploy | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh nekoparasekaiconnectwiki` | ✅ deployed, HTTP 200 | 0 |
| SEO live | `node scripts/seo-check.mjs --site nekoparasekaiconnectwiki --live --report logs/seo-fix-nekoparasekaiconnectwiki.md` | ✅ 0 ERROR / 12 WARN (canonical + length, accepted 2026-10-29) | 0 |
| Ad slots | `node scripts/check-ad-slots.mjs nekoparasekaiconnectwiki` | ❌ zones empty (human Adsterra task); render-layer mounts pass | 1 |
| Dashboard | `node scripts/check-dashboard-registry.mjs --site nekoparasekaiconnectwiki` | ✅ registered | 0 |

## Deploy and Live Verification

- Final deployment URL: `https://nekoparasekaiconnectwiki-knwvhrqbc-zhaoq0103s-projects.vercel.app` (second deploy, after a source-tier label fix; first was `nekoparasekaiconnectwiki-pg4ic2q90-…`).
- Production alias: `https://nekoparasekaiconnectwiki.vercel.app` (deploy script could not machine-confirm the alias; live content confirms the new build is serving — the accessories page now shows the "Press release" tier label).
- Live checks (via `dig` + `curl --resolve`, 216.198.79.195):

| Path | HTTP | `<title>` | H1 count |
|---|---|---:|---:|
| `/` | 200 | Nekopara Sekai Connect Wiki | 1 |
| `/guides/beginner-guide` | 200 | Nekopara Sekai Connect Beginner Guide: First Steps · … | 1 |
| `/guides/characters` | 200 | Nekopara Sekai Connect Characters: Confirmed Roster · … | 1 |
| `/faq` | 200 | FAQ: Release, Price & Platforms · … | 1 |
| `/tier-list` | 200 | Tier List: What to Prioritise First · … | 1 |

- `sitemap.xml`: 14 URLs (8 static + 6 guides); all 6 guide slugs present.

## Open Items

1. **Adsterra (human):** fill `广告位1-SocialBar-code` and `广告位2-NativeBanner-code` for `nekoparasekaiconnectwiki` in 飞书「站点台账(人工)2026-11」. After the 20:00 sync, rerun `node scripts/check-ad-slots.mjs nekoparasekaiconnectwiki --live`. Zones MUST NOT be hand-edited.
2. **GSC (human):** manual ledger GSC column; verification file is present, but property existence must be checked with `node scripts/gsc-auth.mjs --status` (not from the file).
3. **Accepted WARNs:** static-page canonical and title/description length, per the 2026-10-29 project decision. Not fixed.
4. **No reroll page:** see scope decision above. Needs a keyword source + verifiable procedure before it can be built.
5. **Source gaps marked `[Unconfirmed]`:** character rarities/stats/heights, accessory acquisition and stat values, Comm/interaction-mode unlock conditions, exact reroll steps, exact multiplayer scope, gem pack prices.

## Files Changed

- `keyword-results/nekoparasekaiconnect-matrix.md` (new)
- `keyword-results/nekoparasekaiconnect-sources.md` (new)
- `nekoparasekaiconnectwiki/content/guides/*.md` (6 new)
- `nekoparasekaiconnectwiki/app/faq/page.tsx` (filled 12 Q&As + sources)
- `nekoparasekaiconnectwiki/app/tier-list/page.tsx` (filled 5 priority tiers + sources)
- `nekoparasekaiconnectwiki/app/page.tsx` (4 verified home Q&As; corrected hero/quick-link copy)
- `logs/seo-fix-nekoparasekaiconnectwiki.md` (generated by seo-check --live)
- `logs/build-nekoparasekaiconnectwiki-2026-11-29.md` (this file)

No changes to `lib/seo-config.ts`, `lib/adsterra-zones.ts`, `dashboard/lib/sites.ts`, or any other site. No commit / `git add` performed.
