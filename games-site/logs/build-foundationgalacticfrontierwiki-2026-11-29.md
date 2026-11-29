# Build log — foundationgalacticfrontierwiki (Foundation: Galactic Frontier)

- **Date:** 2026-11-29
- **Agent:** 建站协调员 (build-game-site, mode: new)
- **Game:** Foundation: Galactic Frontier — Steam appid 4223760
- **Developer / Publisher:** FunPlus
- **Release:** global launch 2025-10-21; Steam store version dated 2026-11-05 (build parameter)
- **Site directory:** `foundationgalacticfrontierwiki/`
- **Domain:** https://foundationgalacticfrontierwiki.vercel.app
- **Codes:** page built (game has redeem codes; no `--no-codes`)

## Scaffold

```
node scripts/new-site.mjs --slug foundationgalacticfrontier --name "Foundation: Galactic Frontier" \
  --developer "FunPlus" --publisher "FunPlus" --release-date 2026-11-05 --steam-id 4223760 \
  --domain foundationgalacticfrontierwiki.vercel.app --dir foundationgalacticfrontierwiki
```

- Generated from `templates/wiki-base/`.
- **GA4 auto-created:** property `566197948`, measurement `G-7SGRM7F6ZG` (written to `lib/seo-config.ts` by the script, not hand-edited).
- Dashboard registry entry added automatically; `check-dashboard-registry` exit 0.
- 飞书「站点台账(人工)2026-11」 row added (站点 + GA4 columns).

## Pages (8 guides)

| Slug | Words (linter method) | Title len | Desc len |
|---|---:|---:|---:|
| `codes` | 1,300 | 51 | 149 |
| `beginner-guide` | 1,252 | 51 | 153 |
| `tier-list` | 1,271 | 55 | 150 |
| `fleet-power-formations` | 1,296 | 54 | 153 |
| `crew-system` | 1,251 | 47 | 153 |
| `port-occupation-stellar-halo` | 1,272 | 50 | 159 |
| `summoning-pity` | 1,287 | 52 | 160 |
| `faq-platforms` | 1,307 | 55 | 158 |
| **Total** | **10,236** | — | — |

All pages: exactly 1 markdown H1, `related` as YAML block arrays, titles 47–55 chars, descriptions 149–160 chars, ≥1,200 words each. Every page has ≥2 independent sources with ≥1 Official, in frontmatter with URL + access date.

Template static pages filled with verified facts (not guides):
- `app/faq/page.tsx` — 10 Q&As (release/launch, platforms, crossplay + shared progression, F2P, PS5/Xbox absent, guild multiplayer, Steam, Steam Deck, developer/licence, what the game is).
- `app/tier-list/page.tsx` — 4-tier **unlock/build priority** list (S/A/B/C: Energy Core → Crew Cabins/Cargo Hold → Repair Cabin/Research Office/Recruitment Hall → hangar/Nexus → weapons/cosmetics), each note states its basis. Deliberately framed as "what to unlock first", distinct from the champion/ship rankings in the `tier-list` guide.

## Page matrix and sources

- `keyword-results/foundationgalacticfrontier-matrix.md` — MECE groups A–H, 8 P0 pages + 2 static pages, keyword→page mapping, differentiation vs the static `/tier-list`.
- `keyword-results/foundationgalacticfrontier-sources.md` — sources with URLs, publish/access dates, tier, and an explicit "could not verify" section.

Sources used (official unless noted):

- **Official:** `foundation.game` "Mastering Fleet Power" (2025-12-03), "Port Occupation" (2025-10-21), "Home Port" (2025-10-21), "Frequently Asked Questions" (2026-10-09), "10 Tips" JP edition (2026-03-26).
- **Community:** BlueStacks summoning guide (2025-12-05), BlueStacks redeem codes (2026-11-01), Clashiverse crew guide (2026-01-15), Clashiverse beginner wiki (2025-11-09), Murpo port-occupation reference, fgfwiki port-occupation.

Community-only / conflicting figures are labelled `[Unconfirmed]` in the body: crew Level-20 unlock, batch-of-30 guarantee, Nexus Tier 4/7, summon rates (1.02%/2.31% vs ~9.51%/41.58%), which champions are gacha-pullable, fragment costs, flagship→weapon-type mapping, building costs.

## Verification exit codes

| Gate | Command | Result | Exit |
|---|---|---|---|
| Guide lint | `node scripts/lint-guides.mjs foundationgalacticfrontierwiki` | 8 pages, all pass | **0** |
| SEO local | `node scripts/seo-check.mjs --site foundationgalacticfrontierwiki` | ERROR 0 / WARN 1 (canonical) | **0** |
| SEO live | `node scripts/seo-check.mjs --site foundationgalacticfrontierwiki --live --report logs/seo-fix-foundationgalacticfrontierwiki.md` | ERROR 0 / WARN 12 (title/desc length, canonical — deferred) | **0** |
| Ad slots (static) | `node scripts/check-ad-slots.mjs foundationgalacticfrontierwiki` | zones empty (human Adsterra task); render-layer mounts pass | **1** |
| Dashboard registry | `node scripts/check-dashboard-registry.mjs --site foundationgalacticfrontierwiki` | registered | **0** |
| Build | `pnpm install && pnpm build` in site dir | ✓ Compiled successfully, 21/21 pages, all 8 guides SSG | **0** |

### Ad-slot note (expected, not a build defect)

`lib/adsterra-zones.ts` is empty on purpose. Ad IDs come only from 飞书「站点台账(人工)」 via the 20:00 `adsterra-sync` job. The render layer is correct: `app/layout.tsx` mounts `ADSTERRA_ZONES.global` + `<PageAdBanner />`, `PageAdBanner` renders the guide zone and skips `/guides/*`, `GuideLayout` renders the guide zone inline. After the human fills the two ad columns and the 20:00 sync runs, `check-ad-slots` should pass with no code change. Matches the two most recent new-site builds (huntingsimulator3wiki, nekoparasekaiconnectwiki).

## Deploy

- Linked: `vercel link --yes --project foundationgalacticfrontierwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` → project `prj_jrAM7XDs8HdUmn2hwAIHNsVN9t6z`.
- Deployed: `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh foundationgalacticfrontierwiki`.
- New deployment URL: `https://foundationgalacticfrontierwiki-ehgch4e9m-zhaoq0103s-projects.vercel.app`
- Production alias `https://foundationgalacticfrontierwiki.vercel.app/` returned **HTTP 200**. `vercel inspect` could not confirm the alias (known CLI flakiness); this is the **first** deploy of a brand-new project, so the alias necessarily points to it, and the live content check below confirms the new build is serving.

## Live verification

IP resolved via `dig @1.1.1.1`: `216.198.79.195`.

| URL | HTTP | H1 count |
|---|---:|---:|
| `/` | 200 | 1 |
| `/guides/beginner-guide` | 200 | 1 |
| `/guides/port-occupation-stellar-halo` | 200 | 1 |
| `/faq` | 200 | 1 |
| `/tier-list` | 200 | 1 |
| `/sitemap.xml` | 200 | — |

- Sitemap `<loc>` count: **16** (= 8 static pages + 8 guides; ≥ guide count).
- Content spot-check: `/guides/codes` live HTML contains `FURTHERFUTURE` → the new build is live.
- Guide title renders as `… · Foundation: Galactic Frontier Wiki` (template suffix); title length is a deferred WARN.

## Gaps / follow-ups

1. **Adsterra (human):** fill `广告位1-SocialBar-code` and `广告位2-NativeBanner-code` for `foundationgalacticfrontierwiki` in 飞书「站点台账(人工)2026-11」. The 20:00 sync writes `lib/adsterra-zones.ts` and deploys. Do **not** hand-edit zones.
2. **GSC (human/ops):** GSC verification file is present from the template, but no GSC property was created/verified in this task. Run `node scripts/gsc-auth.mjs --status` and submit the sitemap after the property exists.
3. **Icon:** `public/icon.png` is still the template icon; replace with a Foundation: Galactic Frontier icon when available.
4. **Homepage metadata:** `SITE_CONFIG.description` is 183 chars and the rendered homepage title is 34 chars — both length WARNs, deferred per the 2026-10-29 decision; `lib/seo-config.ts` is not hand-edited by the Agent.
5. **Codes:** only the three codes verifiable from a dated source (BlueStacks, 2026-11-01) are listed; older 2026 event codes are treated as expired and not listed. No code is invented.

## What was NOT written (no fabrication)

- No Steam review count, review score, or "Very Positive" claim (store.steampowered.com unreachable; no figure stated anywhere).
- No invented prices — the game is free-to-play; no pack prices claimed.
- No invented codes; only `FOUNDATION`, `STELLARSTART`, `FURTHERFUTURE` (dated source), with no per-code reward amounts invented.
- No invented patch versions, patch names, or patch dates.
- No invented champion "power numbers"; tier placements are labelled `[Editorial]`/`[Unconfirmed]`.
- No invented summon rates; both conflicting source figures are shown and labelled, banner named authoritative.
- No claim of PS5/Xbox/Switch or Steam Deck — explicitly "not announced / not confirmed".
- No invented crew figures presented as official — Level 20 unlock, batch 30, Nexus Tier 4/7 labelled `[Unconfirmed]`.
- No edits to `lib/seo-config.ts` or `lib/adsterra-zones.ts`; no `<AdsterraSlot>` copied into pages; no writes to `CANDIDATE-POOL.md`; no pages deleted and no `noindex` added.
- **No git commit / push** — left for the main coordinator.
