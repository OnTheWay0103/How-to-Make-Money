# Build log — huntingsimulator3wiki (Hunting Simulator 3)

- **Date:** 2026-11-29
- **Agent:** 建站协调员 (build-game-site, mode: new)
- **Game:** Hunting Simulator 3 — Steam appid 2482760
- **Developer / Publisher:** Nacon Studio Ghent / Nacon
- **Release date:** 2026-10-29 (PC, PS5, Xbox Series X|S)
- **Site directory:** `huntingsimulator3wiki/`
- **Domain:** https://huntingsimulator3wiki.vercel.app
- **Codes:** none (built with `--no-codes`; hunting sim has no redeem codes)

## Scaffold

Command:

```
node scripts/new-site.mjs --slug huntingsimulator3 --name "Hunting Simulator 3" \
  --developer "Nacon Studio Ghent" --publisher "Nacon" --release-date 2026-10-29 \
  --steam-id 2482760 --domain huntingsimulator3wiki.vercel.app \
  --dir huntingsimulator3wiki --no-codes
```

- Template generated from `templates/wiki-base/`.
- GA4 auto-created: property `566157958`, measurement `G-7XSRGYHKN6`.
- Dashboard registry entry added automatically.
- Feishu「站点台账(人工)2026-11」row added with 站点 + GA4 columns.
- No codes text left in the site (the `--no-codes` warning about `lib/metadata.ts` was benign: the template no longer had a codes string there).

## Pages (8 guides)

| Slug | Words | Title len | Desc len |
|---|---:|---:|---:|
| `hunting-simulator-3-beginner-guide` | 1,384 | 54 | 156 |
| `hunting-simulator-3-animal-list` | 1,270 | 47 | 155 |
| `hunting-simulator-3-maps-guide` | 1,347 | 57 | 154 |
| `hunting-simulator-3-money-guide` | 1,313 | 57 | 149 |
| `hunting-simulator-3-weapons-guide` | 1,265 | 54 | 159 |
| `hunting-simulator-3-simfauna-guide` | 1,252 | 52 | 160 |
| `hunting-simulator-3-trophy-guide` | 1,262 | 56 | 152 |
| `hunting-simulator-3-multiplayer-crossplay` | 1,245 | 55 | 160 |
| **Total** | **10,338** | — | — |

All pages: exactly 1 markdown H1, `related` as YAML block arrays, title 47–57 chars, description 149–160 chars. Every page has >=2 independent sources with >=1 Official, listed in frontmatter with URL + access date.

Template pages also filled with verified facts:
- `app/page.tsx` — 4 homepage FAQ items.
- `app/faq/page.tsx` — 10 Q&As (release, price, multiplayer, crossplay, species, maps, demo/Game Pass, skill tree, platforms, Steam Deck).
- `app/tier-list/page.tsx` — 4-tier editorial "what to prioritise first" list (S/A/B/C), each note states its basis; credit figures marked community-reported.

## Page matrix and sources

- `keyword-results/huntingsimulator3-matrix.md` — MECE groups A–H, 8 P0 pages + 2 template pages, word→page mapping, differentiation strategy.
- `keyword-results/huntingsimulator3-sources.md` — source list with URLs, access dates, tier, and an explicit "could not verify" section.

Sources used per page (all accessed 2026-11-29):

- Official: Nacon beginner blog, Steam store page (app 2482760), Nacon roadmap/FAQ (posted 2026-10-28), Steam launch announcement (posted 2026-10-29).
- Community: `huntingsimulator3game.wiki` (animals, maps, weapons, beginner, trophy scoring), `huntingsimulator3.wiki` (beginner, maps, SimFauna, animal list, weapons), `huntingsimulator3-wiki.wiki` (tips), `huntingsimulator3.com` (multiplayer, achievements).

Community-only numbers are labelled `[Unconfirmed]` in the body: tag quotas, backpack ~590 credits, dog crate 1,000 credits, tower 22-hour skip, early-run ~3,000 credits, model-to-caliber pairings, PC specs.

## Verification exit codes

| Gate | Command | Result | Exit |
|---|---|---|---|
| Guide lint | `node scripts/lint-guides.mjs huntingsimulator3wiki` | 8 pages, all pass | **0** |
| SEO local | `node scripts/seo-check.mjs --site huntingsimulator3wiki` | ERROR 0 / WARN 1 (canonical known gap) | **0** |
| SEO live | `node scripts/seo-check.mjs --site huntingsimulator3wiki --live --report logs/seo-fix-huntingsimulator3wiki.md` | ERROR 0 / WARN 12 (title/desc length, canonical — explicitly deferred) | **0** |
| Ad slots (static) | `node scripts/check-ad-slots.mjs huntingsimulator3wiki` | zones empty (human Adsterra task); render-layer mounts pass | **1** |
| Dashboard registry | `node scripts/check-dashboard-registry.mjs --site huntingsimulator3wiki` | registered | **0** |
| Build | `pnpm build` in site dir | ✓ Compiled successfully, 21/21 pages, all routes present | **0** |

### Ad-slot note (expected, not a build defect)

`lib/adsterra-zones.ts` is empty on purpose. Ad IDs come only from the 飞书「站点台账(人工)」 ad-code columns via the 20:00 `adsterra-sync` job. The rule says the Agent must not hand-edit the zones file or fill ad codes; this matches the two most recent new-site builds (`mainsequencewiki`, `nekoparasekaiconnectwiki`), which also shipped with empty zones and `check-ad-slots` exit 1. The render layer is correct: `app/layout.tsx` mounts `ADSTERRA_ZONES.global` + `<PageAdBanner />`, `PageAdBanner` renders the guide zone and skips `/guides/*`, and `GuideLayout` renders the guide zone inline. After the human fills the two ad columns and the 20:00 sync runs, `check-ad-slots` should pass without code changes.

## Deploy

- Project linked with `vercel link --yes --project huntingsimulator3wiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` (new project `prj_zqfkTMyg4KW8OIuzGm1d62zCr5Gx`).
- Deployed with `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh huntingsimulator3wiki` (known local DNS issue for `api.vercel.com`).
- Deployment URL: `https://huntingsimulator3wiki-ob3p1fodr-zhaoq0103s-projects.vercel.app`
- Production alias: `https://huntingsimulator3wiki.vercel.app/` returned HTTP 200. `vercel inspect` could not confirm the alias (known CLI flakiness), so the alias was verified directly with `dig @1.1.1.1` + `curl --resolve`.

## Live verification

IP resolved: `216.198.79.131`.

| URL | HTTP | H1 count |
|---|---:|---:|
| `/` | 200 | 1 |
| `/guides/hunting-simulator-3-beginner-guide` | 200 | 1 |
| `/guides/hunting-simulator-3-animal-list` | 200 | 1 |
| `/sitemap.xml` | 200 | — |

- Sitemap `<loc>` count: **16** (>= 8 guides; includes static trust pages).
- Content spot-check: the live weapons guide HTML contains "Hunting Simulator 3 Weapons Guide".
- GA4: `G-7XSRGYHKN6` set in `lib/seo-config.ts` by the scaffold script (not hand-edited).
- Dashboard: registered and verified.

## Gaps / follow-ups

1. **Adsterra (human):** fill `广告位1-SocialBar-code` and `广告位2-NativeBanner-code` for `huntingsimulator3wiki` in 飞书「站点台账(人工)2026-11」. The 20:00 sync will write `lib/adsterra-zones.ts` and deploy. Do **not** hand-edit zones.
2. **GSC (human/ops):** the GSC verification file is present from the template, but a GSC property was not created/verified in this task. Run `node scripts/gsc-auth.mjs --status` and submit the sitemap after the property exists.
3. **Icon:** `public/icon.png` is still the template icon; replace with a Hunting Simulator 3 icon when available.
4. **Species list:** Nacon has not published a complete text list of all 37 species. The animal list marks official names vs community-compiled names; the in-game regional encyclopedia is authoritative.
5. **Patch version:** no numbered post-launch patch was verifiable from an official source as of this build. No patch number is claimed anywhere on the site.

## What was NOT written (no fabrication)

- No Steam review counts, review scores, or "Very Positive" claims.
- No invented patch versions, patch names, or patch dates.
- No invented prices beyond the sourced launch listings ($39.99 PC / $49.99 console, Apex Predator Edition "higher"), and those are presented as launch listings that can change.
- No invented species beyond the official/community split, and every non-official name is labelled Community or `[Unconfirmed]`.
- No invented tag quotas, gear prices, or credit payouts presented as official — they are labelled `[Unconfirmed]`.
- No codes page, no "money glitch" steps, no cheat files, no mod downloads.
- No claim that multiplayer or crossplay exists at launch; the site states the opposite with the official roadmap/FAQ as the source.
- No edits to `lib/seo-config.ts` or `lib/adsterra-zones.ts`; no `<AdsterraSlot>` copied into individual pages; no writes to `keyword-results/CANDIDATE-POOL.md`; no pages deleted and no `noindex` added.
- **No git commit / push** — left for the main coordinator.
