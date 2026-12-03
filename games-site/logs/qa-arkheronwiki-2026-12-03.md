# QA Report — Arkheron Wiki — 2026-12-03

## Executive Summary

- **Mode:** quick (new site, full first batch)
- **Scope:** 1 site, 8 guide pages
- **Result:** PASS on content and infrastructure, with **one external blocker**: Adsterra zones are not populated, so `check-ad-slots.mjs` cannot reach exit 0 until a human fills the two ad-code columns in the Feishu manual ledger.
- **Deploy:** https://arkheronwiki.vercel.app (HTTP 200; final deployment `arkheronwiki-4up0wd945`)
- **Final live re-check after copy cleanup:** 8/8 sampled URLs return 200; 0 "boss" mentions on `/about`; sitemap 16 URLs; GA4 present.

## Content Audit

### Fabrication check — verified claims

| Claim used in guides | Verdict | Evidence |
|---|---|---|
| Early Access release 2026-11-27 | Official | Steam store page, fetched 2026-12-03 |
| $24.99 standard price | Official | Steam announcement "Arkheron costs $24.99. Your friends play free." |
| PC (Steam), PS5, Xbox Series X\|S; crossplay | Official | arkheron.com/en_US/ and Steam store page |
| 13 Eternals at launch | Official | Steam store page |
| 10 active Eternals + 3 inactive (Rynshi, Grimwold, Tsu'bo) | Official | Early Access 1.0 patch notes |
| Relics: 2-piece bonus; 4-piece Eternal transformation + fifth ability; loadout locks | Official | Steam store page |
| Shasur kit names, Silence 4s, Child of War 25% heal | Official | Early Access 1.0 patch notes |
| Spires: win by two, maximum 7 rounds; objects clear each round; item price escalation 25 | Official | Early Access 1.0 patch notes |
| Ascension: drop anywhere, heat spots, Shrine upgrades 1000/1200, Rejuvenate 100, 30-player adaptive map | Official | Early Access 1.0 patch notes |
| Friend Pass: free client, joins owner's party for Ascension and Spires; free play through 2026-12-20 | Official | arkheron.com/en_US/ and news index |
| Early Access duration "more than a year but less than two" | Official | Steam store page |
| Progression uses Books, Chapters, quests, Collections; cosmetic rewards | Official | Steam store page |
| Memories/Book of Preludes, Player Profiles, Training while queuing | Official | Provisional 1.0 / Early Access 1.0 patch notes |

### Community-labelled claims

The following are explicitly labelled `[Community]` or "community-reported" in the guides:

- Ascension classic lobby as 15 teams of three (45 players).
- Role archetypes and 2-piece bonus effects for non-Shasur Eternals.
- Pages currency, six-month Books / two-month Chapters, Prologue and Book One timing.
- Supporter Edition at $49.99 and cosmetic packs at $14.99.
- Xbox Game Pass first three months of Game Preview.
- Ranked tested in August 2026, fuller support planned after Early Access.
- Friend Pass access to Tutorial/Training solo and Custom Games with an owner.
- Dahla Curtain Call "from 35" damage and Ravah stealth "40%" balance figures.

### Corrections made during QA

- Removed an unverified "founded by Rob Pardo" clause from the FAQ; not present in the fetched official pages.
- Re-attributed Dahla's cone/35-damage detail and Ravah's 40% stealth figure from "patch notes" to "community coverage", because the fetched official patch-note text did not contain those numbers.
- Changed Leodin's transformation-ability cell from "Sky Strike" to "Aerial radiant impact (community description)" because the official notes list Sky Strike as a kit ability but do not confirm it as the ultimate.

### Template residue and game-appropriate copy

`node scripts/check-site-residue.mjs arkheronwiki` → **exit 0**, no residue. No other game name, studio, or template phrase found in `app/`, `lib/`, `components/`, or `content/`.

Template copy that assumed a boss-based PvE game was rewritten for a PvP game: `/about` now describes builds, Relics and modes; the homepage quick-link says "build or a system" instead of "boss or a system"; the `/guides` description no longer says "boss strategies"; the `Arkheron boss guide` keyword was replaced with `Arkheron relic guide`. Live `/about` has 0 "boss" mentions.

### Internal consistency

- Active Eternal list is identical in `tier-list.md`, `all-eternals.md`, `relics-and-sets.md`, and `faq.md`.
- Price ($24.99) is consistent across FAQ, guide, and homepage FAQ.
- Spires rules (win by two, max 7) are consistent in `game-modes.md`, `faq.md`, and `best-builds-relics.md`.
- Friend Pass modes (Ascension + Spires) are consistent in `progression-and-friend-pass.md` and `faq.md`.
- No codes page exists; the FAQ explains why (buy-to-play, no redeem codes).

## Infrastructure

| Check | Command | Result |
|---|---|---|
| Build | `pnpm build` | ✅ exit 0, 21 static pages, 8 guide routes |
| Lint (changed) | `node scripts/lint-guides.mjs arkheronwiki --changed` | ✅ 0 ERROR / 4 length WARN |
| Residue | `node scripts/check-site-residue.mjs arkheronwiki` | ✅ exit 0 |
| SEO local | `node scripts/seo-check.mjs --site arkheronwiki` | ✅ exit 0, ERROR 0 / WARN 2 |
| SEO live | `node scripts/seo-check.mjs --site arkheronwiki --live --report logs/seo-fix-arkheronwiki.md` | ✅ exit 0, ERROR 0 / WARN 11 |
| Sitemap | live `/sitemap.xml` | ✅ 16 URLs = 8 static + 8 guides |
| Robots | live `/robots.txt` | ✅ 200 |
| Dashboard | `node scripts/check-dashboard-registry.mjs --site arkheronwiki` | ✅ registered |
| GA4 | live HTML | ✅ G-VKMMK66YDV present |
| Ad slots | `node scripts/check-ad-slots.mjs arkheronwiki --live` | ❌ blocked — zones have no Adsterra IDs (external) |

### Live HTTP verification

| URL | Code |
|---|---|
| `/` | 200 |
| `/guides/beginner-guide` | 200 |
| `/guides/tier-list` | 200 |
| `/guides/all-eternals` | 200 |
| `/guides/faq` | 200 |
| `/sitemap.xml` | 200 |
| `/robots.txt` | 200 |

### Deferred WARNs (per 2026-10-29 decision)

- Static-page canonical missing (`S-CANONICAL-STATIC`, `L-CANONICAL` ×4).
- Title/description length on home, `/guides`, and one guide live title (`all-eternals`).
- `tier-list.md` first paragraph is 92 words (target 40–60).

These are recorded, not chased, per the standing rule to defer canonical and length work.

## Blocker — Adsterra Zones

`lib/adsterra-zones.ts` is intentionally empty (the generator does not invent ad IDs). `adsterra-sync.mjs --site arkheronwiki` reports the manual ledger has no ad-code rows to inject. The Feishu row created by `new-site.mjs` contains only the site name and GA4 fields.

- **Impact:** `check-ad-slots.mjs` fails both zones (`global/SocialBar`, `guide/NativeBanner`).
- **Required action (human):** fill `广告位1-SocialBar-code` and `广告位2-NativeBanner-code` in the Feishu `站点台账(人工)2026-12` row for `arkheronwiki`. The 20:00 `sync-ledger-manual` / `adsterra-sync` job will inject and deploy.
- **Not done by the build agent:** no ad code was fabricated or copied from another site.

## Verdict

**PASS** for content, build, SEO, dashboard, GA4, and deployment. **Ad-slot gate blocked by missing human-provided Adsterra codes**; this is an external configuration gap, not a content or code failure.
