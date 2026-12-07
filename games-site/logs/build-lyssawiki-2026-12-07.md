# Build Report — LYSSA: Goddess of Rage Wiki (lyssawiki)

- **Date:** 2026-12-07
- **Agent:** 建站协调员（建站 Agent）
- **Site dir:** `lyssawiki/`
- **Live domain:** https://lyssawiki.vercel.app
- **Steam appid:** 5096020
- **Result:** ✅ Built, deployed, live 200 with single H1 on all routes; SEO ERROR 0; QA PASS with one expected open item (Adsterra zone IDs pending human fill). Commit not pushed (per task).

---

## 1. Game facts (verified 2026-12-07)

| Field | Value | Source |
|---|---|---|
| Title | LYSSA: Goddess of Rage | Steam store page |
| Developer | PANORAMIK GAMES LTD | Steam store page |
| Publisher | PANORAMIK GAMES LTD | Steam store page |
| Steam release date | 4 Dec 2026 | Steam store page (`Release Date: 4 Dec, 2026`) |
| Mobile availability | Android (Google Play `com.panoramik.lyssa`), iOS (`id6469112395`) | Official wiki main page links |
| Price | Free To Play | Steam store page |
| Genre | turn-based tactical card RPG / deckbuilding PvP | Steam tags + official wiki |
| Commanders | 6: Ethan (all), Rachie (League 25), Ceres (League 24), Melissa (League 22), Roxie + Gia (News Square events) | Official wiki Commanders |
| Mercenaries | 143, of which 41 Legendary | Official wiki Mercenaries |
| Factions | Peacekeepers / Freemen / Syndicate | Official wiki Mercenaries |
| Attack types | melee (front 2 rows), ranged (back 2 rows) | Official wiki Mercenaries |
| Rarity | Common / Rare / Epic / Legendary | Official wiki Mercenaries |

**Conflict / honesty notes:** Steam blurb says "real-time PvP" but Steam tags (Turn-Based Tactics/Strategy) and the official wiki describe turn-based combat — pages present combat as turn-based and flag the wording. No PS5/console version confirmed → `[Unconfirmed]`. Co-op and cross-save undocumented → `[Unconfirmed]`. No redeem codes found (official wiki search 0 hits for codes/redeem/promo) → codes page says so, no invented codes.

---

## 2. Generation

```
node scripts/new-site.mjs --slug lyssa --name "LYSSA: Goddess of Rage" \
  --developer "PANORAMIK GAMES LTD" --publisher "PANORAMIK GAMES LTD" \
  --release-date 2026-12-04 --steam-id 5096020 --dir lyssawiki
```
- Generated from `templates/wiki-base/` (not copied from a live site).
- GA4 auto-created: propertyId `567736895`, measurementId `G-SK1BN9QF2X`; written to `lib/seo-config.ts`; dashboard registry updated.
- Dashboard registry: `node scripts/check-dashboard-registry.mjs --site lyssawiki` → ✓ exit 0.
- Template residue: `node scripts/check-site-residue.mjs lyssawiki` → ✓ no residue.

---

## 3. Content — 8 pages, 5 page types, ~12,189 words

| Slug | Page type | Title chars | Desc chars | Words (approx) |
|---|---|---|---|---|
| `lyssa-codes` | codes | 52 | 142 | ~1,665 |
| `lyssa-beginner-guide` | beginner | 53 | 149 | ~1,646 |
| `lyssa-tier-list` | tier-list | 50 | 152 | ~1,549 |
| `lyssa-characters` | characters | 51 | 152 | ~1,479 |
| `lyssa-battle-guide` | mechanics | 51 | 157 | ~1,571 |
| `lyssa-progression-guide` | mechanics/economy | 54 | 158 | ~1,523 |
| `lyssa-tips` | beginner/tips | 48 | 156 | ~1,378 |
| `lyssa-faq` | faq | 48 | 159 | ~1,378 |

All pages: title 48–54 chars, description 142–159 chars, exactly one source-level H1 (rendered H1 = 1), `related` block arrays, `sources` block arrays with ≥1 Official source, `updated: 2026-12-07`. Total ≫ 8,000 words; each page ≥ 1,200.

Also filled:
- `app/tier-list/page.tsx` — `PRIORITY_TIERS` = 3 tiers (S: Ethan; A: Melissa/Ceres/Rachie; B: Gia/Roxie) with notes + Sources section (official wiki + Steam + community tier list).
- `app/faq/page.tsx` — 10 verified Q&As; metadata title 47 chars, description 159 chars.
- `app/page.tsx` — 4 homepage FAQ Q&As (adds FAQPage schema).

Matrix: `keyword-results/lyssa-matrix.md` (8 P0 rows, MECE groups, 100% P0 coverage).
Sources: `keyword-results/lyssa-sources.md` (per-page ≥2 sources incl ≥1 official, URLs + fetch date 2026-12-07).

---

## 4. Build & verification

| Check | Command | Result |
|---|---|---|
| Install | `pnpm install` | ✓ |
| Build | `pnpm build` | ✓ Compiled successfully, 21 static pages, 8 guides SSG |
| Local SEO | `node scripts/seo-check.mjs --site lyssawiki` | ✓ exit 0, ERROR 0 / WARN 1 (canonical known gap) |
| Live SEO | `node scripts/seo-check.mjs --site lyssawiki --live --report logs/seo-fix-lyssawiki.md` | ✓ exit 0, ERROR 0 / WARN 10 (title/desc length + canonical; policy: not handled) |
| Live routes | curl each route | all 200, H1 = 1 each (see §5) |
| Sitemap | `/sitemap.xml` | 200, 16 `<loc>` (8 static + 8 guides) |
| robots | `/robots.txt` | 200 |
| GSC file | `/google12f8715471cef7b7.html` | 200 |
| Ad slots (structure) | `node scripts/check-ad-slots.mjs lyssawiki` | ❌ zone global/guide 无广告 ID (see §6) |

---

## 5. Deploy

- Vercel project created and linked: `prj_JbbAK9jd1fSdEWmrfbh1i90HxEsW`, org `team_Mwrd2QP7hPgKN6pawiY5tOCm`, projectName `lyssawiki`.
- Deployment: `./deploy-wiki-site.sh lyssawiki` → new deployment `https://lyssawiki-xqkr04jf2-zhaoq0103s-projects.vercel.app`, production URL `https://lyssawiki.vercel.app/` HTTP 200.
- Live content-level verification (alias inspect returned "unknown", so verified by content):
  - `/` → 200, H1=1, contains "LYSSA: Goddess of Rage Wiki"
  - `/guides` → 200, H1=1
  - `/guides/lyssa-codes` → 200, H1=1, contains "No confirmed LYSSA: Goddess of Rage redeem codes…"
  - `/guides/lyssa-beginner-guide` → 200, H1=1, contains "Captain's Path"
  - `/guides/lyssa-tier-list` → 200, H1=1, contains "Ethan"
  - `/guides/lyssa-characters`, `/guides/lyssa-battle-guide`, `/guides/lyssa-progression-guide`, `/guides/lyssa-tips`, `/guides/lyssa-faq` → all 200, H1=1
  - `/faq` → 200, H1=1; `/tier-list` → 200, H1=1

Note: `api.vercel.com` resolved to a dead IP (76.76.21.21) on this machine; deployment used a Node `dns.lookup` preload pointing api.vercel.com to reachable anycast 216.198.79.195. No repo/config change was made for this.

---

## 6. Open item (requires human) — Adsterra zone IDs

`node scripts/check-ad-slots.mjs lyssawiki --live` fails **only** with:
```
❌ lyssawiki
   zone global/SocialBar 无广告 ID
   zone guide/NativeBanner 无广告 ID
```
- The rendering wiring is correct: `app/layout.tsx` renders `ADSTERRA_ZONES.global` + `<PageAdBanner />`; `PageAdBanner` renders `guide` and excludes `/guides/`; `GuideLayout` inlines `guide`. No structural problems were reported.
- This is the standard new-site human step: paste the two Adsterra zone snippets into the 飞书「站点台账(人工)」 for `lyssawiki`; the 20:00 `sync-ledger-manual` run calls `adsterra-sync.mjs`, writes `lib/adsterra-zones.ts`, and deploys. Per rules, the Agent MUST NOT hand-edit `lib/adsterra-zones.ts`, so this cannot be closed at build time.
- After the human fill + sync, re-run `node scripts/check-ad-slots.mjs lyssawiki --live` to confirm exit 0.

---

## 7. Gaps / risks

- **Codes page is intentionally honest-empty** (no confirmed LYSSA codes). It will be updated when an official code appears.
- **Steam "real-time PvP" wording** vs turn-based tags documented and flagged; if the game is later confirmed to have real-time combat, update FAQ + battle guide.
- **Console (PS5) unconfirmed**; keyword exists but no official source.
- **Cross-save/co-op unconfirmed**.
- **Homepage meta description is 169 chars** (auto-generated by `new-site.mjs`); WARN only, and `lib/seo-config.ts` MUST NOT be hand-edited. Static-page title/description length WARNs are the documented 2026-10-29 policy (not handled).
- **`app/tier-list/page.tsx`** retains a template code comment mentioning other sites in a comment (not rendered); `check-site-residue` passes.
