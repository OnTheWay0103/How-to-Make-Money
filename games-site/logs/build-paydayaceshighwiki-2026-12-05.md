# Build Record — paydayaceshighwiki (PAYDAY: Aces High) — 2026-12-05

Built as the 建站 sub-agent. Site generated with the canonical generator (not copied). Coordinator to commit — working tree left with site dir, matrix/sources, SEO report, QA report, this record, and deploy-log append.

## Verified game facts (used in content)

| Field | Value | Source |
|-------|-------|--------|
| Title | PAYDAY: Aces High | Steam appid 3456660 |
| Developer | Fast Travel Games | Steam store page |
| Publisher | Fast Travel Games (self-published), officially licensed from Starbreeze Entertainment | Steam + PAYDAY official site |
| Release date | 2026-11-05 | Steam / Gematsu / Mixed-News |
| Price | $24.99 (Quest + Steam); 10% Steam discount for PAYDAY 1/2/3 owners until 2026-12-31; Quest in Meta Horizon+ | Steam / Pixel Herald |
| Platforms | Meta Quest 3 & 3S (standalone); PC VR via SteamVR incl. Steam Frame, Index, Rift S, Quest via Link. Quest 2 NOT supported. PSVR2 not at launch ("possible later", no date). No Xbox/PS. | Steam / Pixel Herald / Mixed-News |
| Players | Up to 4-player online co-op; crossplay Quest↔PC VR; no cross-buy/cross-progression; solo with AI crewmates (bots can't be commanded) | Steam / Pixel Herald / UploadVR |
| Engine | Unreal Engine 5 (5.6.1) — community-reported | PCGamingWiki |
| Model | Buy-to-play, VR Only, no redeem codes (built with `--no-codes`) | Steam |
| Story | Framed by Warren Jupiter; revenge heists on banks, museums, his penthouse | PAYDAY official site |
| Four Aces | Hearts=Mastermind (support/AR/mobility), Clubs=Ghost (stealth/hacking/pistols), Diamonds=Technician (SMGs/deployables), Spades=Enforcer (shotguns/explosives) | PAYDAY official site + "Meet the Aces" news |
| Demo | Free demo 2026-10-19→26, closed (Kitty mask reward) | Mixed-News |
| Heists | 6 at launch; 3 named: Flowtrust Bank, Cosmopolitan Museum of Art, Jupiter's penthouse; free post-launch "Coup De Grâce" (Dec 2026, community-reported) | RoadToVR / VRblogs |

Unverified/community-only claims are labelled `[Community-reported]` / `[Unconfirmed]` in the guides (difficulty tier count, skill categories, weapon/gadget specifics, remaining heist names, subscription terms, review scores).

## Generator command

```
node scripts/new-site.mjs --slug paydayaceshigh --name "PAYDAY: Aces High" \
  --developer "Fast Travel Games" --publisher "Fast Travel Games" \
  --release-date 2026-11-05 --steam-id 3456660 --no-codes \
  --description "Unofficial PAYDAY: Aces High wiki and VR co-op heist guide hub — the four Aces, weapons, heists, skills, and Quest/PC VR crossplay, with sources on every page."
```
- GA4 auto-created: **propertyId 567356198 / measurementId G-SXN9QZT1ZY**.
- Dashboard registered: `PAYDAY: Aces High Wiki`.
- 飞书「站点台账(人工)2026-12」row added (Site + GA4 columns).
- Post-gen fix: removed leftover "PAYDAY: Aces High codes" keyword from `lib/metadata.ts` (template change missed by `--no-codes`) and swapped in heists/characters. No manual edits to `lib/seo-config.ts` or `lib/adsterra-zones.ts`.

## Pages (8) + word counts

| Slug | Category | Words |
|------|----------|------:|
| beginner-guide | Beginner | 1776 |
| the-aces | Characters | 1722 |
| weapons-gadgets | Weapons & Gear | 1543 |
| heists-maps | Heists & Maps | 1419 |
| skills-progression | Progression | 1394 |
| vr-platforms-crossplay | Platforms | 1407 |
| co-op-multiplayer | Multiplayer | 1384 |
| faq | FAQ | 1393 |

Static pages filled: `/faq` (8 verified Q&As), `/tier-list` (editorial Aces new-player priority + sources), home FAQ (4 Q&As). All guides: 1 H1, title 43–53 chars, description 145–159 chars, block-style `related`, ≥2 sources incl. ≥1 official.

## Matrix & sources

- `keyword-results/paydayaceshigh-matrix.md`
- `keyword-results/paydayaceshigh-sources.md` (official O1–O4 + independent I1–I8, with fetch date 2026-12-05 and per-page source mapping)

## Verification results

| Gate | Command | Result |
|------|---------|--------|
| Build | `pnpm build` | ✅ exit 0, 21 pages, 8 guides |
| Lint | `lint-guides.mjs paydayaceshighwiki` | 0 ERROR / 2 WARN (2 pages >1600 words) |
| SEO local | `seo-check.mjs --site paydayaceshighwiki` | ✅ exit 0, ERROR 0 / WARN 1 |
| SEO live | `seo-check.mjs --site paydayaceshighwiki --live --report logs/seo-fix-paydayaceshighwiki.md` | ✅ exit 0, ERROR 0 / WARN 10 (length+canonical deferred) |
| Vercel link | `vercel link --project paydayaceshighwiki --scope zhaoq0103s-projects` | ✅ projectId prj_t3WJf5XSsscJCXXoXAHBy1yeIK5w |
| Deploy | `NODE_OPTIONS=--require /tmp/vercel-dns-preload.cjs ./deploy-wiki-site.sh paydayaceshighwiki` | ✅ HTTP 200; https://paydayaceshighwiki.vercel.app |
| Live pages | dig+curl --resolve | `/`, `/guides/beginner-guide`, `/guides/vr-platforms-crossplay`, `/tier-list`, `/faq`, `/sitemap.xml` all 200; each page 1 H1; sitemap 16 loc |
| Dashboard registry | `check-dashboard-registry.mjs --site paydayaceshighwiki` | ✅ exit 0 |
| Ad slots | `check-ad-slots.mjs paydayaceshighwiki [--live]` | ⚠️ FAIL — zones empty; human Feishu fill → 20:00 sync; NOT hand-edited/invented. Structural mounting correct (layout global + PageAdBanner guide + GuideLayout guide). |

## Warnings / open items for coordinator

1. **Ad zones empty** (`global`, `guide`): expected for a new site; resolve by filling the two Adsterra columns in 飞书「站点台账(人工)」 → 20:00 `sync-ledger-manual`. Do not hand-edit `lib/adsterra-zones.ts`.
2. **2 guides > 1600 words** (beginner 1776, the-aces 1722): WARN only; above required ≥1200 floor.
3. **`/ads.txt` 404**: template has none; not required for Adsterra Social Bar/Native Banner.
4. **GSC / Adsterra codes** are human tasks via the Feishu manual ledger (GSC file + two ad columns). GA4 already done.
5. **Uncommitted**: site dir + matrix/sources + SEO/QA/build records + deploy-log append are in the working tree. Coordinator commits (no git actions taken by this sub-agent). The deployed content matches the working tree.

## Deploy-log

`logs/deploy-log.jsonl` appended: `{"site":"paydayaceshighwiki","status":"ok","url":"https://paydayaceshighwiki.vercel.app"}`.
