# QA — build pixelgun2wiki — 2026-11-29

## Scope

- Mode: quick (new site, 7 guides)
- Site: `pixelgun2wiki` — Pixel Gun 2 (Steam appid 3456950, release 2026-11-26, 334 reviews)
- Live: https://pixelgun2wiki.vercel.app/

## Verdict

**PASS — 0 🔴 / 2 🟡** (both 🟡 are deferred *human* tasks, not content/build defects)

## 1. Guides (7)

| Slug | Logic |
|---|---|
| beginner-guide | core loop, first loadout, campaign→PvP |
| destructible-maps-guide | destructible-arena mechanics |
| weapons-and-loadouts-guide | classes, weapons, loadout builds |
| game-modes-guide | Campaign / PvP / co-op modes |
| cross-platform-progression-guide | Cubic ID, PC/mobile/Steam Deck sync |
| release-date-platforms-faq | release, platforms, FAQ |
| pixel-pass-and-characters-guide | Pixel Pass + named characters (folded) |

Pages dropped for lack of sourcing (honest gate-3): redeem codes (no official code system), numeric weapon tier list (no published stats at D+3; `/tier-list` filled as labelled editorial unlock-priority, no numbers), best-settings values, standalone character-stat DB, "games like…", separate console page (no console announced).

## 2. Fabrication scan

Facts are attributed to official Steam store/news + Steam Community reviews. Spot-read `beginner-guide.md`: claims (free-to-play, fully destructible maps, build/perk-stacking, Cubic ID cross-platform progression, Campaign missions "Under Fire" + "Veilfall" in Alt Blockcisco) all trace to the Steam store page / Steam News posts cited in `sources:` with dates. Player-opinion lines explicitly labelled Community. `support.pixelgun2.com`, namu.wiki, atwiki were Cloudflare/403-blocked and **no facts** were taken from them (recorded in `keyword-results/pixelgun2-sources.md`).

## 3. Structure / SEO (live)

- `lint-guides.mjs pixelgun2wiki` → **0 ERROR / 0 WARN** (7 files, full-site run).
- `seo-check.mjs --site pixelgun2wiki --live --report logs/seo-fix-pixelgun2wiki.md` → exit 0, **ERROR 0 / WARN 12** (all deferred classes: static-page canonical + `/guides` desc 131 & `/tier-list` desc 163 char-length WARNs — the 2026-10-29 deferred set).
- Each sampled guide: exactly 1 H1, title 40–60, description 140–160; unique title/description; `related` block arrays.
- Live pages HTTP 200: `/`, `/guides`, `/tier-list`, `/faq`, `/about`, `/privacy` and the 7 guide pages.

## 4. Findings

| # | Severity | Issue | Action |
|---|---|---|---|
| 1 | 🟡 human | `check-ad-slots` exit 1 — `global/SocialBar` and `guide/NativeBanner` have no Adsterra IDs. Render layer is correct (layout mounts both); IDs come only from 飞书「站点台账(人工)2026-11」 + the 20:00 `sync-ledger-manual`. | Fill the two ad-code columns in the ledger. Same deferred state as mainsequencewiki / nekoparasekaiconnectwiki. |
| 2 | 🟡 human | GSC property + site icon are ledger/manual steps for any new site. | Submit GSC, set icon per SOP. |

No content/build 🔴 findings.

## 5. Infrastructure

- `check-dashboard-registry.mjs --site pixelgun2wiki` → exit 0 (local registration). GA4 auto-created: measurementId `G-0YTTQ03MJ2`, propertyId `566101634`. **Dashboard live serves it only after a dashboard redeploy** (webhook is dead) — handled this round by a manual dashboard redeploy.
- Deploy (`deploy-wiki-site.sh pixelgun2wiki`) → exit 0; alias `pixelgun2wiki.vercel.app` HTTP 200 (verified per-page via dig + `--resolve`).
