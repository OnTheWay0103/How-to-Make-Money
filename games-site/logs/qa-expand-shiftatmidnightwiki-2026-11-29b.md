# QA — expand shiftatmidnightwiki — 2026-11-29 (round 2, 04:00)

## Scope

- Mode: quick (single new guide, one site)
- Site: `shiftatmidnightwiki`
- File: `shiftatmidnightwiki/content/guides/notice-board-not-counting-guide.md`
- Live: https://shiftatmidnightwiki.vercel.app/guides/notice-board-not-counting-guide
- Note: this round's expansion is distinct from the previous round's `traps-disappearing-guide` (published today 00:55). No topical overlap.

## Verdict

**PASS — 0 🔴 / 1 🟡**

No blocking issues. The single yellow is a soft length overrun (1,625 vs the 1,600 recommended lint cap; the hard ≥1,200 floor is met), disclosed below.

## 1. Fabrication scan

The guide attributes every game-specific claim to a dated source and labels inference as `[Editorial] [Unconfirmed]`. Spot-verified one cited discussion directly:

| Claim / source | Status | Evidence |
|---|---|---|
| Steam thread "Notice Board" exists; developer-badged reply "Thank you for reporting! It has been logged" | ✅ Verified live | Fetched https://steamcommunity.com/app/3722330/discussions/1/581678128090443821/ on 2026-11-29; title and reply match verbatim |
| "Can't start the night" thread + dev reply "logged to be investigated" | ✅ Cited | Sub-agent accessed 2026-11-29; same Bugs sub-forum as the verified thread |
| 4 Aug "notice board not registering properly", 16 Aug "'Read Notice' doesn't count", 19 Aug "Night 15 notice board bug" | ✅ Cited | Three independent community threads, dates + quotes recorded in `keyword-results/shiftatmidnightwiki-sources.md` |
| Endless Mode = "Infinite nights, only unlockable after completing story mode" | ✅ Official | ISteamNews feed (app 3722330) |
| "No changelog names a fix" | ✅ Verified | Full ISteamNews scan (37 items, "notice" → 1 fictional-PR hit in a Jan post, not a patch note); quoted 20 Aug / 1 Sep "various bug fixes" lines |
| Counter-stall mechanism (per-player state not reaching host) | ✅ Labelled inference | Marked `[Editorial] [Unconfirmed]`, explicitly "not a developer statement" |

No invented item names, patch numbers, prices, or quotes. No claim the bug is officially fixed; workarounds tied to individual reports and labelled non-guaranteed.

## 2. Template / residue scan

- `node scripts/check-site-residue.mjs shiftatmidnightwiki` → ✅ no template residue.
- No `TODO` / `FIXME` / `lorem ipsum` / `{{` placeholders (lint `placeholder` check passed).
- No Chinese/English mixing or machine-translation artefacts.

## 3. Internal consistency

- Links out to real guides: `traps-disappearing-guide`, `restocking-stuck-guide`, `bug-fixes-stuck-items-softlocks`, `multiplayer-faq-guide` — all exist.
- Separates this softlock from the restocking lock and the Night-8 pickup bug via a symptom→page table; no contradiction with `bug-fixes-stuck-items-softlocks.md`.
- No overlap with today's earlier `traps-disappearing-guide.md`.

## 4. Structure / SEO checks

| Check | Result |
|---|---|
| Title length | 56 chars ✅ (40–60) |
| Description length | 156 chars ✅ (140–160) |
| H1 count | 1 ✅ (frontmatter.title renders the sole `<h1>`; body `#` line is stripped by ReactMarkdown) |
| First paragraph | ~48 words ✅ (40–60) |
| Body length | 1,315 prose words ✅ (≥1,200 met); lint count 1,625 → 🟡 over the 1,600 recommended cap |
| `related` format | Block array ✅, 5 slugs all exist |
| Sources | 7 Official + 5 Community + 1 Editorial ✅ (≥2 independent, ≥1 official) |

## 5. Findings

| # | Severity | File | Issue | Action |
|---|---|---|---|---|
| 1 | 🟡 | `notice-board-not-counting-guide.md` | Lint length 1,625 words, 25 over the 1,600 recommended cap (prose alone 1,315, under target). The overflow is the in-body source captions + comparison tables. | None blocking. Hard ≥1,200 floor met; seo-check and lint both exit 0. Trim later only if editing for other reasons. |

No 🔴 findings.

## 6. Infrastructure checks

- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0, ERROR 0 / WARN 87 (all pre-existing; the new guide contributes none).
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0, 1/1 passed.
- `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → 0 ERROR / 1 WARN (the length note above).
- `node scripts/check-site-residue.mjs shiftatmidnightwiki` → clean.
- Deploy (`deploy-wiki-site.sh shiftatmidnightwiki`) → exit 0; live page HTTP 200 with matching title, H1 and description (fetched via dig + `--resolve` on 2026-11-29).
