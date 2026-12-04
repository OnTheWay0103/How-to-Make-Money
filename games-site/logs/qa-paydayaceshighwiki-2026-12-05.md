# QA Report — paydayaceshighwiki (2026-12-05)

- Mode: quick
- Scope: 1 site, 8 guides + 3 static filled pages (/faq, /tier-list, home FAQ)
- Verdict: **✅ PASS** (with 🟡 non-blocking gaps: ad zones not yet filled by human, 2 over-length pages)

## 1. Fabrication check (核心)

Built from official + independent sources, with unverified claims labelled. No invented numbers, weapon counts, map names or prices.

Verified facts used across guides:
- Developer / publisher: Fast Travel Games (self-published), officially licensed from Starbreeze — Steam store page + PAYDAY official site.
- Release: 2026-11-05, $24.99, VR Only, 4-player online co-op — Steam / Gematsu / Mixed-News.
- Platforms: Meta Quest 3 / 3S standalone; PC VR via SteamVR (Steam Frame, Index, Rift S, Quest via Link). **Quest 2 unsupported; PSVR2 not at launch** — Pixel Herald + Steam.
- Crossplay: Quest ↔ PC VR; **no cross-buy, no cross-progression** — Pixel Herald.
- Engine: Unreal Engine 5 (5.6.1) — PCGamingWiki (`[Community-reported]` on exact build).
- Four Aces: Hearts=Mastermind, Clubs=Ghost, Diamonds=Technician, Spades=Enforcer — official site + official "Meet the Aces" news.
- Demo: free demo Oct 19–26, 2026, now closed — Mixed-News.
- Heists: 6 at launch; 3 named (Flowtrust Bank, Cosmopolitan Museum of Art, Jupiter's penthouse). Other names kept out / marked [Community-reported] to avoid inventing labels.

Checks:
- No fabricated specific weapon/Boss/character names beyond what official/review sources state.
- "Roles are closer to cosmetic than locked classes" attributed to PressPlay/GamesCreed reviews, not asserted as official.
- "mods" query answered honestly as weapon upgrades, not a claimed mod scene (`[Unconfirmed]`).
- Prices, platform support, cross-buy stated exactly as sourced; regional prices flagged as references.

## 2. Template / cross-site residue

`node scripts/check-site-residue.mjs paydayaceshighwiki` → ✓ 无模板残留.
Manual grep for SpiritVale/Witchspire/Mistfall/Aincrad/The Mound/ARES/Iron Vanguard/ca-pub/REPLACE_ME/G-PLACEHOLDER → 0 hits.
`--no-codes` handled; the one leftover "codes" keyword in `lib/metadata.ts` (template change missed by the flag) was removed and replaced with "heists/characters". No codes page, no codes copy.

## 3. Internal consistency

- Character names, roles and role-colour mapping identical in `the-aces`, `beginner-guide`, `tier-list`, `faq`.
- Price ($24.99), release date, platform list, crossplay/no-cross-buy identical across `vr-platforms-crossplay`, `faq`, `beginner-guide`, `co-op-multiplayer`.
- Quest 2 "unsupported" and PSVR2 "no date" stated consistently; never claimed as supported.
- Engine (UE5) appears only in `faq` and is labelled community-reported.

## 4. Honesty / language

- Uncertainty labelled with `[Community-reported]` / `[Unconfirmed]` throughout (difficulty tiers, skill categories, six-heist naming, weapon gadget list, subscription terms, review scores).
- American English, no machine-translation artefacts, no "In the world of…" filler openers.
- Every page names its sources in frontmatter and cites inline.

## 5. Infrastructure checks

| Item | Command | Result |
|------|---------|--------|
| Build | `pnpm build` | ✅ exit 0, `✓ Compiled successfully`, 21 static pages, 8 guides generated |
| Lint guides | `node scripts/lint-guides.mjs paydayaceshighwiki` | 0 ERROR / 2 WARN (beginner-guide 1776 words, the-aces 1722 words — over the 800–1600 suggestion; floor ≥1200 met) |
| SEO local | `node scripts/seo-check.mjs --site paydayaceshighwiki` | ✅ exit 0, ERROR 0 / WARN 1 (static canonical — deferred) |
| SEO live | `node scripts/seo-check.mjs --site paydayaceshighwiki --live --report logs/seo-fix-paydayaceshighwiki.md` | ✅ exit 0, ERROR 0 / WARN 10 (title/desc length + canonical — deferred by 2026-10-29 decision) |
| Deploy | `NODE_OPTIONS=--require /tmp/vercel-dns-preload.cjs ./deploy-wiki-site.sh paydayaceshighwiki` | ✅ deployed; production https://paydayaceshighwiki.vercel.app → HTTP 200 |
| Dashboard registry | `node scripts/check-dashboard-registry.mjs --site paydayaceshighwiki` | ✅ exit 0（已注册）|
| GA4 | auto-created by new-site | ✅ property 567356198 / measurement G-SXN9QZT1ZY |
| Deploy log | `logs/deploy-log.jsonl` | ✅ appended `status:"ok"` |

Live page verification (dig + curl --resolve to bypass local DNS poisoning):

| URL | HTTP | `<h1>` |
|-----|:----:|:------:|
| `/` | 200 | 1 |
| `/guides/beginner-guide` | 200 | 1 |
| `/guides/vr-platforms-crossplay` | 200 | 1 |
| `/tier-list` | 200 | 1 |
| `/faq` | 200 | 1 |
| `/sitemap.xml` | 200 | n/a (16 `<loc>`: 8 guides + 8 static) |

## 6. Ad slots — 🟡 non-blocking gap (not fabricated)

`node scripts/check-ad-slots.mjs paydayaceshighwiki` and `--live` → **FAIL**:
```
zone global/SocialBar 无广告 ID
zone guide/NativeBanner 无广告 ID
```
Reason: `lib/adsterra-zones.ts` ships empty for a new site; zones are injected only from 飞书「站点台账(人工)」ad columns by `adsterra-sync.mjs` (20:00 `sync-ledger-manual`). Per project rule this file and ad code MUST NOT be hand-edited or invented. Structural mounting verified as correct:
- `app/layout.tsx` mounts `<PageAdBanner />` + `ADSTERRA_ZONES.global`;
- `components/PageAdBanner.tsx` mounts `ADSTERRA_ZONES.guide` and excludes `/guides/*`;
- `components/GuideLayout.tsx` inlines `ADSTERRA_ZONES.guide` for guide pages.
Once the two Feishu columns are filled and synced, both zones render site-wide. Depends on human input → not a content/QA blocker.

## 7. Minor observation

- `/ads.txt` returns 404 (template has no ads.txt). Not required by Adsterra Social Bar/Native Banner and not part of this build's gates; note only.

## 8. Blockers

None (🔴 = 0). Two 🟡 items recorded: ad-zone fill (human), and two over-length guides (cosmetic; above the suggested 1600-word ceiling, above the required 1200 floor).
