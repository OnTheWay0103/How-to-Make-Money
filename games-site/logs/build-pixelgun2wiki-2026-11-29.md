# Build log — pixelgun2wiki (Pixel Gun 2)

- Date: 2026-11-29
- Site dir: `pixelgun2wiki/`
- Steam appid: 3456950
- Developer / Publisher: Cubic Games Studio
- Release: 26 Nov 2026 (Free To Play, Windows; also PC/Steam Deck/mobile per official posts)
- Domain: https://pixelgun2wiki.vercel.app/
- GA4: measurementId `G-0YTTQ03MJ2`, propertyId `566101634` (auto-created by `new-site.mjs`)

## Page list (7 guides)

All pages: exactly one H1, first paragraph 40–60 words, `related` as YAML block arrays, `sources` blocks with ≥1 Official and ≥1 other.

| # | Slug | Title (chars) | Description (chars) | Prose words | Sources (Official / other) |
|---|------|---------------|---------------------|-------------|----------------------------|
| 1 | `beginner-guide` | 49 | 144 | 1577 | 4 (3 Official + 1 Community) |
| 2 | `destructible-maps-guide` | 50 | 145 | 1468 | 4 (3 Official + 1 Community) |
| 3 | `weapons-and-loadouts-guide` | 52 | 154 | 1456 | 4 (3 Official + 1 Community) |
| 4 | `game-modes-guide` | 47 | 150 | 1278 | 5 (4 Official + 1 Community) |
| 5 | `cross-platform-progression-guide` | 54 | 149 | 1352 | 5 (4 Official + 1 Community) |
| 6 | `release-date-platforms-faq` | 49 | 156 | 1291 | 6 (5 Official + 1 Community) |
| 7 | `pixel-pass-and-characters-guide` | 50 | 147 | 1295 | 7 (5 Official + 1 Community + 1 Editorial) |

Titles 47–54 chars (target 40–60); descriptions 144–156 (target 140–160); word counts 1278–1577 (floor 1200, lint ceiling 1600).

### Source URLs used (all accessed 2026-11-29)

- Steam store page: https://store.steampowered.com/app/3456950/Pixel_Gun_2/
- Steam appdetails API: https://store.steampowered.com/api/appdetails?appids=3456950&l=en
- Steam News (app 3456950): https://store.steampowered.com/news/app/3456950 — posts used: "Pixel Gun 2 is out" (2026-11-26), "Final Days of the Demo" (2026-11-26), "Heatwave has started" (2026-11-28), "Skins Are Coming to PG2" (2026-06-23), "Pixel Gun 2 Demo Q&A" (2026-06-19), "Pixel Gun 2 Demo: Balance Changes" (2026-06-18)
- Steam Community reviews: https://steamcommunity.com/app/3456950/reviews/?browsefilter=mostrecent (posts 2026-11-28)
- Official PG2 Hub: https://hub.pixelgun2.com (used only to confirm the official hub and its outbound links)

Unusable sources (recorded, no facts taken): `support.pixelgun2.com` (Cloudflare challenge), namu.wiki and atwiki (HTTP 403), Steam appreviews JSON API (302/000; reviews sampled from steamcommunity.com instead).

## Matrix summary

`keyword-results/pixelgun2-matrix.md` maps 7 built pages across distinct intents: beginner, maps/destruction, weapons/builds, game modes, cross-platform/multiplayer, release/platform FAQ, characters/skins/Pixel Pass. No `gameplay`/`general` catch-all bucket. MECE check recorded in the matrix.

### Pages dropped (gate 3: could not source core facts to ≥2 independent sources with ≥1 Official)

| Candidate | Reason |
|-----------|--------|
| Codes / redeem codes | No official code system found. The only confirmed gift is the demo thank-you (avatar + title + 750 Coins) via Cubic ID linking, not a redeem code. |
| Ranked weapon tier list (S/A/B power) | No published stat table and no stable consensus two days after launch. `/tier-list` was instead filled as an **editorial unlock-priority by class** (clearly labelled, no stat numbers), because the template throws on an empty array. |
| Best settings / settings values | No official settings list (sensitivity/FOV/presets). Controller/Steam Deck support is covered in pages 5–6. |
| Standalone characters/skills stat database | Per-character stat values are not officially published. Named characters and skins are covered in page 7 at the level the official demo patch states. |
| "Games like Pixel Gun 2" | List/opinion with no sourcing path. |
| Console (PS5/Xbox) release page | No console version announced; answered as an FAQ inside page 6 instead of padding a page. |

## Check results (verbatim)

- `node scripts/lint-guides.mjs pixelgun2wiki` → `0 ERROR / 0 WARN`, "全部通过 ✅" (7 files).
  - Note: `--changed` reports 0 files because the new guides are an untracked directory (`git status` shows `?? pixelgun2wiki/content/guides/`, not individual `.md` files); the full-site run is authoritative and passes.
- `node scripts/seo-check.mjs --site pixelgun2wiki --report logs/seo-fix-pixelgun2wiki.md` → `ERROR 0 / WARN 1` (only `S-CANONICAL-STATIC`, a documented known gap).
- `node scripts/seo-check.mjs --site pixelgun2wiki --live` → `ERROR 0 / WARN 12` (all `L-TITLE-LEN` / `L-CANONICAL` / `L-DESC-LEN` length/canonical warnings; title/desc length is explicitly non-blocking per project policy).
- `node scripts/check-ad-slots.mjs pixelgun2wiki` → **exit 1**
  ```
  ❌ pixelgun2wiki
     zone global/SocialBar 无广告 ID
     zone guide/NativeBanner 无广告 ID
  ```
  This is the expected pre-human state: `lib/adsterra-zones.ts` is empty on purpose and is filled only from the 飞书「站点台账(人工)」 ad columns via the 20:00 `adsterra-sync` (the two most recent builds, `mainsequencewiki` and `nekoparasekaiconnectwiki`, ship with the same empty zones). Ad IDs were NOT fabricated, per the rule that the Agent reports the list but does not fill it.
- `node scripts/check-dashboard-registry.mjs --site pixelgun2wiki` → **exit 0**, `✓ pixelgun2wiki 已在 dashboard 注册`.

Additional gates run by the deploy script:
- `check-site-residue.mjs pixelgun2wiki` → `✓ 无模板残留` (exit 0).
- Static SEO gate → `ERROR 0 / WARN 1` (passes).

## Deploy

- Tool: `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh pixelgun2wiki`
- Final production deployment: https://pixelgun2wiki-j1coh9900-zhaoq0103s-projects.vercel.app (created 2026-11-29 04:42 CST)
- First deployment this session: https://pixelgun2wiki-jcmegxxmj-zhaoq0103s-projects.vercel.app
- Production alias: **https://pixelgun2wiki.vercel.app/ → HTTP 200**
  - `vercel inspect` could not auto-confirm the alias (known CLI flakiness), so the alias was verified by fetching each page directly via `dig @1.1.1.1` + `curl --resolve`.

Live verification (alias host):

| Path | HTTP | H1 count | Title |
|------|------|----------|-------|
| `/` | 200 | 1 | Pixel Gun 2 Wiki |
| `/guides/beginner-guide` | 200 | 1 | Pixel Gun 2 Beginner's Guide: How to Start Strong · Pixel Gun 2 Wiki |
| `/guides/destructible-maps-guide` | 200 | 1 | Pixel Gun 2 Destructible Maps: Arena Tactics Guide · Pixel Gun 2 Wiki |
| `/guides/weapons-and-loadouts-guide` | 200 | 1 | Pixel Gun 2 Weapons and Loadouts: Classes and Builds · Pixel Gun 2 Wiki |
| `/guides/game-modes-guide` | 200 | 1 | Pixel Gun 2 Game Modes: Campaign, PvP and Co-op · Pixel Gun 2 Wiki |
| `/guides/cross-platform-progression-guide` | 200 | 1 | Pixel Gun 2 Cross-Platform Progression and Multiplayer · Pixel Gun 2 Wiki |
| `/guides/release-date-platforms-faq` | 200 | 1 | Pixel Gun 2 Release Date, Price and Platforms FAQ · Pixel Gun 2 Wiki |
| `/guides/pixel-pass-and-characters-guide` | 200 | 1 | Pixel Gun 2 Characters, Skins and Pixel Pass Guide · Pixel Gun 2 Wiki |
| `/tier-list` | 200 | 1 | Pixel Gun 2 Weapon Classes to Prioritise First · Pixel Gun 2 Wiki |
| `/faq` | 200 | 1 | Pixel Gun 2 FAQ: Release Date, Price and Platforms · Pixel Gun 2 Wiki |

The final redeploy was verified live: the `pixel-pass-and-characters-guide` page contains the newly added Community/Editorial source text (the first deploy predated that edit).

## Non-guide pages filled

- `app/faq/page.tsx`: `FAQ_ITEMS` filled with 8 verified Q&As (release date, free-to-play, platforms, cross-platform, co-op, demo progress, skins, Cubic ID); metadata title/description set to 40–60 / 140–160.
- `app/tier-list/page.tsx`: empty placeholder (which throws at build) replaced with an editorial "weapon classes to prioritise first" list (4 tiers, official class roles, explicitly not a stat ranking) plus a visible Sources block.

## Still pending (human / coordinator)

- Adsterra ad IDs: fill the `pixelgun2wiki` row's two ad-code columns in 飞书「站点台账(人工)2026-11」; the 20:00 `sync-ledger-manual` will write `lib/adsterra-zones.ts` and redeploy, after which `check-ad-slots.mjs` should pass.
- GSC verification file is present from the template; GSC property/status is a ledger/manual step.
- Icon: `public/icon.png` is still the template icon (`new-site.mjs` notes this as a manual follow-up).
- No commit was made (coordinator commits).
