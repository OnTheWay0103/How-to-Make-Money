# QA — expand shiftatmidnightwiki — 2026-11-29

## Scope

- Mode: quick (single new guide, one site)
- Site: `shiftatmidnightwiki`
- File: `shiftatmidnightwiki/content/guides/traps-disappearing-guide.md`
- Live: https://shiftatmidnightwiki.vercel.app/guides/traps-disappearing-guide

## Verdict

**PASS — 0 🔴 / 1 🟡 / 0 🟢**

No blocking issues. The single yellow is a sourcing limitation that is already disclosed in the guide.

## 1. Fabrication scan

Every game-specific term in the new guide was checked against a real source or the site's existing guides:

| Term / claim | Status | Evidence |
|---|---|---|
| Bear trap | ✅ Official | Steam store page feature list names traps; 1 Sep changelog names bear traps |
| "Shock traps" | ✅ Quoted player wording | "Trap bug" thread, 23 Aug 2026; not presented as an official trap name |
| Demented | ✅ Existing site term | `hunt-special-monsters-guide.md`, `enemy-bestiary.md` |
| Weeping Angel-style | ✅ Existing site comparison | `hunt-special-monsters-guide.md` |
| Endless Mode | ✅ Official | Steam store page and 1 Sep changelog |
| Night 11 | ✅ Player-reported | "Bear Traps vanished", 12 Nov 2026 |
| "2 bear traps and 2 planks" / "3 additional bear traps" | ✅ Verbatim official | Steam news hub, 1 Sep 2026 |
| No patch names trap loss | ✅ Verified | Steam news hub read 29 Nov 2026; later posts are sales/awards |
| Demented trap kill method | ✅ Existing site synthesis | `hunt-special-monsters-guide.md` + `traps-guide.md` |

No invented item names, prices, patch numbers, damage values, or mechanics. No claim that the bug is officially acknowledged or fixed.

## 2. Template / residue scan

- `node scripts/check-site-residue.mjs shiftatmidnightwiki` → ✅ no template residue.
- Grep for all other game names from the QA checklist in the new file → none.
- Grep for `TODO`, `PLACEHOLDER`, `{{`, `In the world of`, `Whether you're a`, `Remember to` → none.
- No Chinese/English mixed text, no machine-translation artefacts.

## 3. Internal consistency

- **Demented behaviour**: matches `hunt-special-monsters-guide.md` (freezes while observed, cannot be damaged in view, bear trap is the counter). ✅
- **Trap consumption**: matches `traps-guide.md` ("spent or destroyed when they trigger"). ✅
- **1 September changelog quotes**: match the same announcement already cited in `traps-guide.md`. ✅
- **Co-op item-state asymmetry**: matches `coop-items-disappearing-guide.md`; the new guide no longer duplicates the full desync discussion, it links out. ✅
- **No contradiction with `bug-fixes-stuck-items-softlocks.md`**: the new guide explicitly separates the Night 8 pickup bug from trap loss and links to it. ✅

## 4. Structure / SEO checks

| Check | Result |
|---|---|
| Title length | 57 chars ✅ (40–60) |
| Description length | 159 chars ✅ (140–160) |
| H1 count | 1 ✅ |
| First paragraph | 53 words ✅ (40–60) |
| Body length | 1,499 prose words ✅ (lint count 1,583, under 1,600 cap) |
| `related` format | Block array ✅, all 4 slugs exist |
| Internal links | Point to real guides (`traps-guide`, `hunt-special-monsters-guide`, `bug-fixes-stuck-items-softlocks`, `restocking-stuck-guide`, `coop-items-disappearing-guide`, `save-system-and-cloud-guide`) ✅ |
| Sources | 3 Official + 5 Community + 2 Editorial ✅ (≥2 independent, ≥1 official) |

## 5. Findings

| # | Severity | File | Issue | Action |
|---|---|---|---|---|
| 1 | 🟡 | `traps-disappearing-guide.md` | The 12 November "Bear Traps vanished" report is a single, zero-reply player report. It is used as one of five dated examples, not as proof of a general rule. | None required. The guide attributes it to one player and does not claim official confirmation. Monitor for a second November/December report or a changelog line. |

No 🔴 findings. No fabricated content, no template residue, no broken internal links, no duplicate intent with the existing trap guide.

## 6. Infrastructure checks

- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0, ERROR 0 / WARN 87 (all pre-existing warnings; the new guide contributes none).
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0, 1/1 passed.
- `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → exit 0; only pre-existing `coop-strategy-guide.md` H1 warning.
- Deploy → exit 0; live page HTTP/2 200 with matching title, description and H1.

## 7. Duplicate-coverage check

Read the closest existing pages before writing: `traps-guide.md`, `bug-fixes-stuck-items-softlocks.md`, `coop-items-disappearing-guide.md`, `item-locations.md`, `hunt-special-monsters-guide.md`, `restocking-stuck-guide.md`, `gas-pump-guide.md`, `accessibility-options-guide.md`. None contains a section on traps vanishing without triggering, trap stock disappearing from the store, or the no-trap Demented state. The new page links to the adjacent pages rather than repeating them.
