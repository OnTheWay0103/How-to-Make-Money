# Build Record — psychosleuthwiki (Psycho-Sleuth) — 2026-12-05

Built as the 建站 sub-agent. Site generated with the canonical generator (`scripts/new-site.mjs`, not copied). Coordinator commits — working tree left with site dir, matrix/sources, SEO report, QA report, this record, and deploy-log append. No git actions taken.

## Verified game facts (used in content)

| Field | Value | Source |
|-------|-------|--------|
| Title | Psycho-Sleuth (JP 病能探偵 / ZH 異病偵探 / 异病侦探) | Steam appid 3432860 |
| Developer | PHOSEPO (Taiwanese indie team) | Steam store page |
| Publishers | Thermite Games, Smilegate (STOVE) | Steam store page; official press release |
| Release | 2026-11-04 on Steam (press release says Nov 5; one-day regional/storefront artefact, not a delay) | Steam store page; GamesPress |
| Price | ¥65 CNY base; $19.99 US; Deluxe ¥117; OST ¥24; artbook ¥28; both DLC ¥52; 10% launch discount (time-limited) | Steam store page; WeLoveIt |
| Platforms | Windows PC; Steam + STOVE; coverage also places it on Epic Games Store. No PS5/Switch/Xbox at launch; port depends on sales, no date [Unconfirmed] | Steam store page; GamesPress; Gamemeca |
| Players | Single-player only; no co-op/multiplayer | Steam store page |
| Genres/tags | Adventure, Indie; Visual Novel, Mystery, Detective, Multiple Endings, Psychological Horror, Dark Humor | Steam store page |
| Premise | Cult "Li" traps 13 "Afflicted Ones" in a gothic cathedral; kill without being caught → ascend to godhood | Steam store page; GamesPress |
| Core mechanic | Contagious cognitive disorders ("Pathosyncs" / "Disease Abilities") warp perception, evidence and testimony | Steam store page; GamesPress; NoisyPixel |
| Named disorders (official) | OCD forces absolute truth; spatial neglect erases one side; prosopagnosia blurs faces; Alien Limb Syndrome (dismemberment ambiguity) | Steam store page; GamesPress |
| Gameplay loop | Investigation → Debate Mode (accept/reject statements with evidence; HP penalty) → Truth Reconstruction (arrange panels: motive → power → method → staging → alibi) | Steam store page; GamesPress; NoisyPixel; MonsterVine |
| Chapters | 5, each a werewolf-style round with investigation + trial [Community-reported] | NoisyPixel (5 chapters); community walkthroughs |
| Length | ~20–25 hours [Community-reported]; 500,000+ character script, fully voiced key scenes, 40+ CGs, 50+ tracks | GamesPress; review/community |
| Languages | EN / JP / SC / TC / KR interface + subtitles; Japanese-only full audio | Steam store page |
| Demo | Free, app 3753800; median ~3–3.3h; covers Ch1 + start of Ch2 [Community-reported] | Steam demo page; SteamDB; Steamograph |
| Characters | Lyle (protagonist, illusion power), Lena (sister, truth-forcing OCD), Eirys (selective blindness), Alice (idol, camera phobia/perception), plus Fayse, Raze, Silas, Cotari, Hyper, Elian, Kizuna, The Proxy, Believers | Official fan-creation post (roster); NoisyPixel; 4Gamers |
| Reception | Steam "Very Positive" (~92% of 265 EN reviews sampled); Metacritic 78 (Steam) / 81 (WeLoveIt); NoisyPixel 7/10; OpenCritic ~86th percentile | Steam store page; WeLoveIt; NoisyPixel; OpenCritic |
| Model | Buy-to-play VN, no redeem codes (built with `--no-codes`) | Steam store page |

Unverified/community-only claims are labelled `[Community-reported]` / `[Unconfirmed]` in the guides (chapter beats, exact bad-ending names, character-to-disorder mappings beyond Lyle/Lena, demo length, playtime, port status, Steam Deck rating, review aggregates). No chapter numbers, rosters, disorder lists, endings or mechanics were invented.

## Naming correction

The keyword report suggests `fayde`; the actual character is **Fayse** in official/community sources. All content uses **Fayse** and does not perpetuate the misspelling.

## Generator command

```
node scripts/new-site.mjs --slug psychosleuth --name "Psycho-Sleuth" \
  --developer "PHOSEPO" --publisher "Thermite Games" \
  --release-date 2026-11-04 --steam-id 3432860 --no-codes \
  --description "Unofficial Psycho-Sleuth wiki — characters, cognitive disorders, chapter structure, endings, and beginner tips for the PHOSEPO mystery visual novel."
```
- GA4 auto-created: **propertyId 567398514 / measurementId G-3EWFMPE4F5** (飞书「站点台账(人工)2026-12」row added).
- Dashboard registered: `Psycho-Sleuth Wiki` (`check-dashboard-registry` exit 0).
- Post-gen fix: removed leftover `"Psycho-Sleuth codes"` keyword from `lib/metadata.ts` (the `--no-codes` strip missed it because the template uses double quotes). No manual edits to `lib/seo-config.ts` or `lib/adsterra-zones.ts`.
- Coherence edits for a VN (template said "bosses/weapons/progression"): home quick links + subtitle, `/guides` description, `/about` coverage bullets, `/contact` wording, header tier-list label ("Cast Priority"), `lib/metadata.ts` keyword. Not factual claims.

## Pages (8) + word counts

| Slug | Category | Words |
|------|----------|------:|
| beginner-guide | Beginner | 1490 |
| cognitive-disorders-guide | Core Mechanics | 1518 |
| characters-guide | Characters | 1395 |
| chapter-structure | Story Structure | 1322 |
| endings-and-deaths | Endings | 1266 |
| debate-and-truth-reconstruction | Core Mechanics | 1393 |
| platforms-and-release | Platforms & Release | 1290 |
| faq | FAQ | 1291 |

Static pages filled:
- `/faq` — 8 verified Q&As with sources.
- `/tier-list` — 4-tier **cast-priority** list (S/A/B/C), labelled editorial + updated 2026-12-05, with a Sources block. No numeric power claims.
- Home page FAQ — 5 verified Q&As.

All guides: 1 H1; title 49–58 chars; description 145–160 chars; block-style `related`; ≥2 sources incl ≥1 Official; first paragraph 40–60 words.

## Matrix & sources

- `keyword-results/psychosleuth-matrix.md` — 8 pages + 2 static pages, MECE, P0 ≥5.
- `keyword-results/psychosleuth-sources.md` — official O1–O5 + independent I1–I16, fetch date 2026-12-05, per-page source mapping.

## Verification results

| Gate | Command | Result |
|------|---------|--------|
| Build | `pnpm install && pnpm build` | ✅ exit 0, "Compiled successfully", 21 pages, 8 guides |
| Lint | `lint-guides.mjs psychosleuthwiki` | ✅ 0 ERROR / 0 WARN |
| SEO local | `seo-check.mjs --site psychosleuthwiki` | ✅ exit 0, ERROR 0 / WARN 1 (canonical static, deferred) |
| SEO live | `seo-check.mjs --site psychosleuthwiki --live --report logs/seo-fix-psychosleuthwiki.md` | ✅ exit 0, ERROR 0 / WARN 13 (length + canonical, deferred) |
| Vercel link | `vercel link --project psychosleuthwiki --scope zhaoq0103s-projects` | ✅ projectId prj_eYUb4so5PgX3EKDROv25VP4i0FW4 |
| Deploy | `vercel --prod --yes` | ✅ readyState READY; Aliased https://psychosleuthwiki.vercel.app |
| Live pages | dig+curl --resolve | `/`, `/guides`, 8 guides, `/faq`, `/tier-list`, `/sitemap.xml`, `/robots.txt` all 200; sitemap 16 loc; guide H1 = 1 |
| Dashboard registry | `check-dashboard-registry.mjs --site psychosleuthwiki` | ✅ exit 0 |
| Ad slots | `check-ad-slots.mjs psychosleuthwiki [--live]` | ⚠️ FAIL — zones empty; human Feishu fill → 20:00 sync; NOT hand-edited. Structural mounting correct. |

## Warnings / open items for coordinator

1. **Ad zones empty** (`global`, `guide`): expected for a new site; resolve by filling the two Adsterra columns in 飞书「站点台账(人工)2026-12」 → 20:00 `sync-ledger-manual`. Do not hand-edit `lib/adsterra-zones.ts`.
2. **SEO WARN 13**: static-page title lengths, static-page canonical, 3 descriptions. Per 2026-10-29 decision (canonical + length deferred), not blocking and not changed.
3. **GSC / Adsterra codes**: human tasks via the Feishu manual ledger. GA4 already done.
4. **Demo/MT/port specifics** are community-reported or unconfirmed; kept labelled rather than asserted.
5. **Uncommitted**: site dir + matrix/sources + SEO/QA/build records + deploy-log append are in the working tree. Coordinator commits. The deployed content matches the working tree.

## Deploy-log

`logs/deploy-log.jsonl` appended:
`{"ts":"2026-12-05T21:11:53+0800","site":"psychosleuthwiki","commit":"uncommitted","status":"ok","url":"https://psychosleuthwiki.vercel.app"}`
