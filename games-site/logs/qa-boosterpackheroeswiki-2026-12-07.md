# QA Report — Booster Pack Heroes (boosterpackheroeswiki)

- **Date:** 2026-12-07
- **Mode:** quick (first batch, 8 guides)
- **Range:** 1 site, 8 guide pages + /faq + /tier-list static pages
- **Verdict:** ✅ **PASS — 0 blockers**

---

## 1. Fact-check

Every game-specific fact on the site traces to a source recorded in
`keyword-results/boosterpackheroes-sources.md`. No invented unit, relic, boss, price, or
mechanic was found.

| Fact | Value used | Source | Status |
|---|---|---|---|
| Developer / publisher | zup / Funday Games | Steam store page (app 4618570) | ✅ Confirmed |
| Release date | 2026-11-10 | Steam store page; Famitsu/Gamer launch report | ✅ Confirmed |
| Genre | single-player incremental auto-battler / tower defence | Steam store page + tags | ✅ Confirmed |
| Launch scale | 14 chapters, 10 packs, 40 units, 40 relics, 500+ upgrades | Steam launch announcement, via booster-pack-heroes.wiki | ✅ Confirmed |
| Price | $9.99 regular / $6.99 launch sale; ¥29.00 regional | Steam store page; booster-pack-heroes.wiki/platforms | ✅ Confirmed (sale is time-bound, stated) |
| Review | Overwhelmingly Positive, 95% of 2,470 | Steam store page | ✅ Confirmed (snapshot) |
| Steam Deck | Playable, small text, mouse option | booster-pack-heroes.wiki/platforms | ✅ Confirmed |
| Mobile | iOS 15.0+, ~500 MB, same day, same price | howtovideogame mobile; Famitsu/Gamer | ✅ Confirmed |
| Planes | Nature, Death, Frost, Chaos | howtovideogame how-long-to-beat | ✅ Confirmed |
| Boss names | Drums in the Dark, Eyes without Hunger, The Witch, Apogre, Forger, Spider Queen | warpnav Act 1; booster-pack-heroes.wiki Chapters | ✅ Confirmed |
| Relic effects | War Trumpet, Electric Banjo, etc. | Gamerblurb; TposeGaming | ✅ Confirmed as reported |
| Achievements | 37; Museum Curator / Prismatic Bestiary / Hall of Holos | howtovideogame; booster-pack-heroes.wiki Achievements | ✅ Confirmed |

### Honestly labelled as unconfirmed (not fabricated)

- **Final boss name/mechanics** — not documented in available sources; marked `[Unconfirmed]` on the boss page.
- **"Pyramid enemy / pyramid monster / pyramid foil"** — no authoritative source documents this; marked `[Unconfirmed]` on the boss page. The keyword is retained for coverage but no mechanics were invented.
- **Mobile → PC cross-save** — sources confirm Steam Cloud for PC/Deck but not mobile cross-progression; FAQ words it as "not confirmed."
- **Static Purse vs Coin Purse** — guides name the economy relic differently; the site notes the discrepancy instead of picking one as fact.
- **Achievement completion percentages** — labelled approximate `[Unconfirmed]`.

## 2. Template / cross-site residue

```
grep -rn "SpiritVale|Witchspire|mistfall|aincrad|The Mound|Skills & Raids|Sephiria|Shift At Midnight" boosterpackheroeswiki/
→ CLEAN
grep -rn "{{UPPER_SNAKE}}" boosterpackheroeswiki/
→ CLEAN
grep -rn "codes" boosterpackheroeswiki/app boosterpackheroeswiki/lib
→ CLEAN (buy-to-play site; --no-codes stripping verified)
```

`node scripts/check-site-residue.mjs boosterpackheroeswiki` → ✅ pass (run inside deploy script, step 0b).

## 3. Internal consistency

| Check | Result |
|---|---|
| Release date (all pages) | 2026-11-10 everywhere ✅ |
| Developer / publisher | zup / Funday Games everywhere ✅ |
| Price | $9.99 / $6.99 / ¥29.00 consistent between FAQ guide and static /faq ✅ |
| Review | 95% of 2,470 consistent ✅ |
| Act 1 boss names | identical in beginner-guide and boss-walkthrough-guide ✅ |
| Relic tier names | S-tier names match between relic-tier-list and best-relic-builds ✅ |
| Achievement count | 37 consistent ✅ |
| Steam Deck | Playable everywhere (not "Verified") ✅ |

## 4. Honesty labels

- Unconfirmed mechanics use English `[Unconfirmed]`, never Chinese markers.
- No fabricated DLC, multiplayer, or console claims; the site explicitly says single-player and no console version.
- No "AdSense approved" claims; ad copy (if any) refers only to Adsterra.
- Numbers are either sourced or marked as a snapshot/reported value.

## 5. Infrastructure

| Item | Result |
|---|---|
| `pnpm build` | ✅ Compiled successfully, 21 routes, all 8 guides prerendered |
| Static content check (title 40–60 / desc 140–160 / H1=1 / related block) | ✅ 8/8 pass |
| `lint-guides.mjs` | ✅ 0 ERROR / 2 WARN (length over soft 1,600 — non-blocking) |
| Residue scan | ✅ clean |
| Dashboard registry | ✅ exit 0 |
| GA4 | ✅ G-P7YSY33KVB (property 567571282) |
| Deploy | ✅ HTTP 200 |
| Live pages (homepage + 8 guides + /faq + /tier-list) | ✅ all 200, H1 = 1 |
| sitemap | ✅ includes all 8 guides + static pages |
| `seo-check.mjs --live` | ✅ ERROR 0 / WARN 12 (all known: static-page title/desc length + canonical) |
| Ad-slot structure | ✅ layout mounts global + PageAdBanner; PageAdBanner renders guide and excludes `/guides/`; GuideLayout inlines guide |
| Ad-slot IDs | ⏳ pending — zones are empty by design until the human fills `站点台账(人工)` ad columns; `check-ad-slots.mjs` therefore reports "无广告 ID" (expected, not a content defect) |

## 6. Blockers

**None for content, build, deploy, SEO, or live availability.**

The one open item is the Adsterra zone IDs, which by project rule are filled by a human in the
飞书 manual ledger and then synced at 20:00. The ad *structure* is verified correct; only the
per-site IDs are missing, and they must not be fabricated or hand-edited.

---

**QA summary:** ✅ PASS (8/8 pages) | ⚠️ 2 non-blocking lint WARN | 🔴 0 blockers
