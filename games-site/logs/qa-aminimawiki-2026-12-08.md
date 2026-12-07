# QA Report — aminimawiki (2026-12-08)

- Mode: quick (本轮变更)
- Scope: 1 site, 8 guides + 3 static content pages (home FAQ, /faq, /tier-list)
- Result: ✅ PASS — 0 🔴 blockers, 2 🟡 warnings (both expected / human handoff)

## 1. Build & deploy

| Check | Command | Result |
|---|---|---|
| Install | `pnpm install` | ✅ exit 0 |
| Build | `pnpm build` | ✅ exit 0, `✓ Compiled successfully`, 8 guides SSG, 21 static pages |
| Residue | `node scripts/check-site-residue.mjs aminimawiki` | ✅ exit 0, no template residue |
| Guide lint | `node scripts/lint-guides.mjs aminimawiki` | ✅ 8/8 pass |
| Dashboard registry | `node scripts/check-dashboard-registry.mjs --site aminimawiki` | ✅ exit 0 |
| Deploy | `./deploy-wiki-site.sh aminimawiki` | ✅ exit 0, HTTP 200, deploy-log status=ok |
| Live SEO | `node scripts/seo-check.mjs --site aminimawiki --live --report logs/seo-fix-aminimawiki.md` | ✅ exit 0, ERROR 0 / WARN 11 |

Live WARN breakdown: `L-TITLE-LEN` (5), `L-CANONICAL` (4), `S-CANONICAL-STATIC` (1), `L-DESC-LEN` (1). All are the known canonical and title/description-length gaps that the 2026-10-29 decision says not to handle. No ERROR.

## 2. Content QA (fabrication check)

| Item | Verdict |
|---|---|
| Puzzle codes | Only two locks exist (POND bedroom cabinet, 44416664 bunker keypad). Both are corroborated by an independent codes guide; no invented third code, no fake gift codes. ✅ |
| Endings | Presented as 11 (community consensus) with the 7 (VKPlay) and 13 (one outlet) conflicts explicitly labeled disputed. Not asserted as a single fact. ✅ |
| Word count | Four口径 documented (212 achievement / 224 old / 230+ store / 447 full table), each attributed. No single number forced. ✅ |
| Characters | Nima, Annabelle Lee, the Stranger/parasite from Wikipedia + Steam + review coverage. Father's marine-biologist reading marked `[Unconfirmed]`. Marrella/Marella spelling variant noted. ✅ |
| Dates / price / platform | 2026-11-27, $17.99 (−10% to ~$16.19 through 12-11), Windows + macOS, Steam Deck Playable, Unity engine — cross-checked against Steam Index mirror and two reviews. ✅ |
| Content warnings | Stated from review coverage. ✅ |
| Cross-site contamination | Residue scan clean. ✅ |
| Templated placeholders | `/tier-list` filled with 3 priority tiers + Sources block (no empty `PRIORITY_TIERS`); `/faq` has 10 sourced Q&As; home has 5 FAQ Q&As (adds FAQPage schema). ✅ |

## 3. Warnings / open items (non-blocking)

🟡 **Adsterra zone IDs missing** — `node scripts/check-ad-slots.mjs aminimawiki` (and `--live`) exits 1 with only:
```
zone global/SocialBar 无广告 ID
zone guide/NativeBanner 无广告 ID
```
The rendering wiring is correct (layout mounts `ADSTERRA_ZONES.global` + `<PageAdBanner />`; `GuideLayout` inlines the guide zone); only the human-supplied zone snippets are absent. This is the standard new-site handoff: fill the two Adsterra snippets in 飞书「站点台账(人工)」, and the 20:00 `sync-ledger-manual` run writes `lib/adsterra-zones.ts` and deploys. Per rules the agent MUST NOT hand-edit the zones file.

🟡 **GA4/GSC human follow-up** — GA4 was auto-created (propertyId 567904928, measurementId G-806FY60H2W) and the dashboard registry check passes. GSC verification file is present and live 200; property creation/verification remains a human step per SOP.

## 4. Return to Coordinator

```
QA 结果: ✅ PASS (8/8 guides) | ⚠️ WARN 2 (ad zones missing = human; GA4/GSC follow-up) | 🔴 FAIL 0
Blockers: none. Safe to hand to main Agent for commit.
```
