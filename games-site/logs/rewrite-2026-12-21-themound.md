# Rewrite Log — 2026-12-21 — themoundwiki /guides/enemy-bestiary

Task: `REWRITE-2026-12-21-themound`. No `git add` / `git commit` run. No edits to `logs/expand-daily.json`, `keyword-results/CANDIDATE-POOL.md`, `lib/seo-config.ts`, `lib/adsterra-zones.ts`, spiritvalewiki, dashboard, or any other site.

**Status:** ✅ Rewritten, built, deployed, live verified, QA PASS.

## Frontmatter title / description

| Field | Before | After |
|---|---|---|
| title | `The Mound Enemies Guide: Bestiary, Behaviour & Counters` (55 chars) | `The Mound Enemies & Creatures Guide: Bestiary and Counters` (58 chars) |
| description | `Every enemy the developer actually names in The Mound: Y'm-bhi, Tue Tue, Mi-Go, Crawling Canopy, centipedes and undead — behaviour and counters.` (144 chars) | `Every enemy in The Mound: Omen of Cthulhu — Y'm-bhi, Tue Tue, Mi-Go, Crawling Canopy, Tsathoggua and Frog-Fishman — with behaviour, counters and patch changes.` (159 chars) |

Other frontmatter: `version 1.0 → 1.1`; `updated 2026-11-04 → 2026-12-21`; keywords now target `the mound enemies`, `the mound creatures`, `themound bestiary`, `the mound tsathoggua`, `the mound frog-fishman`; `related` expanded to 7 valid block-list slugs; added 16 `sources` entries (15 Official Steam announcements + 1 Editorial). URL slug unchanged (`/guides/enemy-bestiary`).

## What changed factually / structurally

- **Added the missing Halloween Major Update — *Cult of Tsathoggua* (2026-10-29)**, the largest factual gap (page was last updated 2026-11-04 and never mentioned it):
  - New enemies: **Tsathoggua** (colossal entity ruling Tsathoggua's Lair, immune to conventional weapons; lair has torches, salts and healing supplies; defeating it earns the **Eye of Servitude**), **Frog-Fishman** (Tsathoggua's Lair and selected maps near the Mound), **New Tentacles** (Portal Contracts).
  - Unlock quest **The Shrine of Tsathoggua**: prisoner on the Galleon's lower deck after southern regions unlock; Eyes of Tsathoggua in shrines during Treasure Hunt missions; max one per expedition; lost Eyes don't count; 6 unlock the lair; only host needs the map unlocked.
  - **Cursed Treasures** table: Screaming Idol, The Trees Will Listen, Mi-Go's Beacon, Blood Price (with red flash / sound / warning tells).
  - Mentioned new weapons (Swivel Breech Flintlock, Hand Grenade) with link to Weapons Guide; extended sanity effect to new items.
- **Added Year One Roadmap (2026-11-06)**: Cult of Tsathoggua is first of four free major updates; next is *Pirates of the South Sea* this winter (new map, mode, enemies, weapons, occult item, sanity effects, treasure types).
- **Corrected official announcement count 40 → 41** (Steam Community announcements for appid 2569760, fetched 2026-12-21; 46 total news items include 5 external-press items). Verified `boss` = 0 hits and `parry` = 1 hit (Y'm-bhi) across the 41 official posts.
- **Restructured for player search intent**: the old page was ~half meta-commentary (17-row removal table, method section with `/tmp` paths, third-party roster table) and read as an audit report. The rewrite leads with a 51-word direct answer, a 12-row quick-answer table, an original threat/counter diagram, combat rules, full Y'm-bhi and Tue Tue behaviour tables, other named creatures, the Halloween update, Cursed Treasures, environment/weather table, roadmap, a condensed accuracy note (fabricated names retained for transparency), and a 4-question FAQ.
- **Word count tightened 3,957 → 1,600** (lint word count) so the page sits inside the 1,200–1,600 guideline; all sourced facts kept, meta bloat removed.
- **Added `themoundwiki/pnpm-workspace.yaml`** (`allowBuilds: unrs-resolver: true`) — pnpm v12.15.0 refused `pnpm install` with `ERR_PNPM_IGNORED_BUILDS`; same file exists on sibling sites (e.g. moonlightpeakswiki). After adding it, `pnpm install` exit 0.

## Sources (URL + date; all fetched 2026-12-21)

Official (Steam Community announcements, appid 2569760, via `ISteamNews/GetNewsForApp/v2`):
- https://store.steampowered.com/news/app/2569760/view/1847920302233866 — *🎃 The Mound – Halloween Major Update: Cult of Tsathoggua* (2026-10-29)
- https://store.steampowered.com/news/app/2569760/view/1847920302230130 — *The Mound: Everything that's changed since Launch* (2026-10-28)
- https://store.steampowered.com/news/app/2569760/view/1848664643345605 — *Year One Roadmap: 4 Major Updates!* (2026-11-06)
- https://store.steampowered.com/news/app/2569760/view/1819386365120892 — *The Y'm-bhi: Killing isn't enough* (2026-01-03)
- https://store.steampowered.com/news/app/2569760/view/1833334318580185 — *The Tue Tue: don't wake it* (2026-05-26)
- https://store.steampowered.com/news/app/2569760/view/1838407329269270 — *Patch 1.01* (2026-07-21)
- https://store.steampowered.com/news/app/2569760/view/1839676055881833 — *Patch 1.02* (2026-07-29)
- https://store.steampowered.com/news/app/2569760/view/1840944183776882 — *Patch 1.03* (2026-08-13)
- https://store.steampowered.com/news/app/2569760/view/1842212951310330 — *Patch 1.04* (2026-08-31)
- https://store.steampowered.com/news/app/2569760/view/1835236783573311 — *Playable demo is LIVE for Steam Next Fest!* (2026-06-16)
- https://store.steampowered.com/news/app/2569760/view/1835871199304473 — *Demo Update - Patch Notes* (2026-06-18)
- https://store.steampowered.com/news/app/2569760/view/1838407329253806 — *What's new since the demo?* (2026-07-15)
- https://store.steampowered.com/news/app/2569760/view/1823191198606327 — *Pack for the Unknown #2* (2026-01-30)
- https://store.steampowered.com/news/app/2569760/view/1816307528971778 — *Packing for the Unknown #1* (2025-11-17)
- https://store.steampowered.com/news/app/2569760/view/1811138915434461 — *Crafting the Jungle: an exclusive First Look* (2025-09-19)

Independent editorial:
- https://pixlperfect.uk/the-mound-omen-of-cthulhu-drops-new-area-weapons/ — *Pixl Perfect*, "The Mound: Omen of Cthulhu Drops New Area and Weapons" (published 2026-11-03; confirms Tsathoggua's Lair, Tsathoggua immune to normal weapons + Eye of Servitude, Frog-Fishman, tentacle threats)

Not reachable this session: `store.steampowered.com` direct (timeout; store appdetails unusable), LemonWire (timeout), Steam community HTML (DNS timeout). Steam News API `api.steampowered.com` was reachable directly. Quotes were verified verbatim against the official 41-post corpus (apostrophe-normalised where source uses curly quotes).

## Non-text elements

- **New original SVG:** `themoundwiki/public/images/enemy-bestiary-threat-counters.svg` (1100×650, English labels only, role/title/desc accessibility metadata, `xmllint --noout` exit 0). Embedded in body as `![The Mound enemy threats and counters diagram: ...](/images/enemy-bestiary-threat-counters.svg)` with caption. Depicts threat/counter cards for Y'm-bhi, Tue Tue, Mi-Go, Crawling Canopy, Tsathoggua, Frog-Fishman & new tentacles, plus corrupted teammate banner and "no official HP/tier/spawn tables" note. No competitor screenshot or AI-generated game art.
- **5 data tables** in body (all ≥5 rows): quick-answer enemy table (11 rows), Y'm-bhi behaviour table (9 rows), Tue Tue table (6 rows), Cursed Treasures table (4 rows + header), environment/weather table (4 rows + header). Live HTML shows 5 `<table>` elements.

## Commands and exit codes

| Command | Exit | Notes |
|---|---|---|
| `node scripts/lint-guides.mjs themoundwiki` | **0** | 45 files, 0 ERROR / 2 WARN (both pre-existing: characters-classes.md & price-platforms.md missing markdown H1); no findings for enemy-bestiary |
| `node scripts/seo-check.mjs --site themoundwiki` | **0** | 0 ERROR / 81 WARN site-wide; 0 findings for enemy-bestiary |
| `cd themoundwiki && pnpm install` (before workspace file) | 1 | `ERR_PNPM_IGNORED_BUILDS` for `unrs-resolver@1.12.2` |
| `cd themoundwiki && pnpm install` (after adding `pnpm-workspace.yaml`) | **0** | "Already up to date" |
| `cd themoundwiki && pnpm build` | **0** | 58 static pages; `/guides/enemy-bestiary` generated |
| `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh themoundwiki` | **0** | new deployment `https://themoundwiki-kc5tcwdzz-zhaoq0103s-projects.vercel.app`; script reported `alias → 未知`, so verified by content-level fetch (below) |
| `node scripts/seo-check.mjs --site themoundwiki --live --report logs/seo-fix-themoundwiki.md` | **0** | ERROR 0 / WARN 94; report written to `logs/seo-fix-themoundwiki.md` |
| `node scripts/check-ad-slots.mjs themoundwiki --live` | **0** | 1/1 pass |
| `node scripts/check-site-residue.mjs themoundwiki` | **0** | clean |
| `xmllint --noout themoundwiki/public/images/enemy-bestiary-threat-counters.svg` | **0** | valid XML |

## Live verification (2026-12-21, `dig @1.1.1.1` → 64.29.17.195)

- `https://themoundwiki.vercel.app/guides/enemy-bestiary` → HTTP **200**, 74,875 bytes.
- `<h1>` count **1**; title `The Mound Enemies & Creatures Guide: Bestiary and Counters · The Mound Wiki`; meta description decoded length 159.
- New content present: `Cult of Tsathoggua`, `Frog-Fishman`, `Eye of Servitude`, `enemy-bestiary-threat-counters.svg`, `41 Steam Community announcements`, `Tue Tue`, `Corrupted teammate` all found in live HTML.
- Guide image `<img src="/images/enemy-bestiary-threat-counters.svg" alt="...">` present with non-empty alt; SVG asset → HTTP **200**, `image/svg+xml`.
- Live HTML: 5 `<table>`, 11 `<h2>`, 3 `<h3>`, 1 `id="container-` ad container on the guide page; canonical `https://themoundwiki.vercel.app/guides/enemy-bestiary`.
- Sitemap/robots/home/FAQ/guides/tier-list live checks inside `seo-check --live` → 0 ERROR.

## QA quick verdict

**PASS** — no fabrication: every added fact traced to official Steam announcement text or the independent Pixl Perfect piece; unverified mechanics marked `[Unconfirmed]` (Frog-Fishman, new tentacles, Huemul specifics); fabricated legacy names kept clearly labelled in the accuracy note; `boss`=0 and `parry`=1 verified against all 41 official posts; no CJK/Chinese markers (0), no TODO/FIXME, no cross-site residue (residue script clean), all internal guide links resolve, `related` is a block array, 1 markdown H1, first paragraph 51 words, title 58 chars, description 159 chars, body 1,600 lint words, ≥1 Official source.

## Follow-ups / unresolved (outside task scope, not edited)

- `themoundwiki/public/images/enemy-bestiary-threat-counters.svg` and `themoundwiki/pnpm-workspace.yaml` are **untracked**; global gitignore ignores `Public/` (case-insensitive), so the SVG needs `git add -f` when committing (this task forbade git add/commit).
- Sibling `themoundwiki/content/guides/boss-weakness-drops-chart.md` (updated 2026-12-18) still states there is no named boss anywhere and cites 40 announcements; it predates the Oct 29 *Cult of Tsathoggua* update — should be refreshed to mention Tsathoggua (new enemy/colossal entity) and 41 posts.
- 21 other themoundwiki guides still cite "40 official announcements" (count is now 41 as of 2026-12-21); page-level stale counts are a known site-wide cleanup.
- `deploy-wiki-site.sh` could not confirm the production alias via `vercel inspect` (3 empty returns); content-level fetch confirms the new page is live, but `vercel inspect themoundwiki.vercel.app` is worth re-running.
- `themoundwiki/lib/seo-config.ts` still contains `googleAdsenseId` (`ca-pub-...`) — pre-existing, untouched per task constraints.
