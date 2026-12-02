# QA — expand shiftatmidnightwiki — 2026-12-02

## Scope

- Mode: quick (single new guide, one site)
- Site: `shiftatmidnightwiki`
- File: `shiftatmidnightwiki/content/guides/camouflage-entity-guide.md`
- Live: https://shiftatmidnightwiki.vercel.app/guides/camouflage-entity-guide

## Verdict

**PASS — 0 🔴 / 0 🟡**

## 1. Fabrication scan

Every game-specific claim is attributed to a dated source and graded `[Official]` / `[Community]` /
`[Editorial]`.

| Claim | Status | Evidence |
|---|---|---|
| Camouflage disguises as the stockroom wall | ✅ Community | allthings.how (fetched 2026-12-02) says "Disguises itself as the stockroom wall"; igra4.ru (translated) says "disguises itself as the warehouse wall" |
| Shoot or melee kills it | ✅ Community | allthings.how "Shoot or hit it"; igra4.ru "shoot it or hit it with a melee weapon" → "the monster disappears" |
| Jumpscare but no health loss | ✅ Community | allthings.how "you get jumpscared but lose no health"; igra4.ru "health does not decrease" |
| Entities at start of/during shift, after missed fake, Blood Moon | ✅ Community | allthings.how |
| Official store page does not name a wall entity | ✅ Official | Fetched store.steampowered.com/app/3722330; described doppelgangers/returning monster, no wall entity |
| Anomaly-Lens-only doppelgangers (Aria Romero, Yasmin Carvalho, Evan Walker, Wade Callahan); Amelia Kramer not visible through lens | ✅ Existing site + community | Matches `all-doppelgangers-list` and `new-customers-guide`; corroborated by tposegaming fetch |

No invented patch numbers, prices, spawn tables, or quotes. The guide explicitly says no source confirms
a guaranteed spawn trigger or fixed location.

## 2. Template / residue scan

- `check-site-residue.mjs shiftatmidnightwiki` → ✅ no template residue
- `lint-guides.mjs --changed` → ✅ all passed
- No `TODO` / `FIXME` / placeholders.

## 3. Internal consistency

- All 6 `related` slugs exist; all 6 body links resolve to real guides.
- Terminology matches the rest of the site (Anomaly Lens, Emotoscope, NET Database, The Entity, Blood Moon).
- No contradiction with `entity-survival-guide` or `enemy-bestiary`; the new page explicitly distinguishes
  the Camouflage from The Entity and from doppelgangers.

## 4. Gates

- SEO local: ERROR 0 / WARN 77; SEO live: **exit 0**, ERROR 0 / WARN 87 (deferred WARNs only)
- Ad slots: local exit 0, `--live` exit 0
- Dashboard registry: ✅
- Live page: HTTP 200, present in sitemap.xml
