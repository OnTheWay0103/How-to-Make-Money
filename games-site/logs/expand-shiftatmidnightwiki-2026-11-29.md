# Expand — shiftatmidnightwiki — 2026-11-29

## Deliverable

- **Slug**: `traps-disappearing-guide`
- **File**: `shiftatmidnightwiki/content/guides/traps-disappearing-guide.md`
- **Live URL**: https://shiftatmidnightwiki.vercel.app/guides/traps-disappearing-guide
- **Word count**: 1,499 prose words (lint count 1,583 incl. headings and source captions); within the 800–1,500 prose target and under the 1,600 lint cap.
- **Title**: "Shift At Midnight Traps Disappearing: Why and What to Try" (57 chars)
- **Description**: 159 chars
- **Structure**: exactly 1 H1; first paragraph 53 words; `related` is a block array.

## Player problem chosen

Traps disappear permanently in Shift At Midnight — not after triggering, but as a reported bug. The consequences range from losing purchased stock to a no-trap encounter with a Weeping Angel-style monster that one co-op group described as a softlock. The guide separates expected trap consumption from reported deletion, ranks the posted workarounds, and covers the Demented reserve-trap precaution.

## Evidence seen (access date 2026-11-29)

### Community reports

1. **"Trap bug"** — posted 2026-08-23
   https://steamcommunity.com/app/3722330/discussions/1/582806239606634207/
   Picked-up trap missing from inventory and ground but held; throwing it or loading next day deleted it permanently; roughly 3 bear traps and 2–3 shock traps vanished on all co-op saves regardless of host; afterward "no more traps appear in the store anymore". Zero replies.
2. **"Bear Traps vanished"** — posted 2026-11-12
   https://steamcommunity.com/app/3722330/discussions/1/738187822665683000/
   Both stockroom bear traps gone around Night 11; team faced a "weeping angel" monster with no item capable of damaging it. Zero replies.
3. **"Endless Mode item bugs"** — posted 2026-08-23
   https://steamcommunity.com/app/3722330/discussions/1/582806239606573841/
   After quitting at the start of a new night and reloading, placed items could not be picked up, "traps and boxes as well"; throwing an object into the affected item reportedly made it retrievable.
4. **"Specifically killed from traps entities get you softlocked"** — posted 2026-08-22
   https://steamcommunity.com/app/3722330/discussions/1/582806239606500572/
   Teammate left the lobby carrying the group's only trap; trap gone; group restarted.
5. **"Demented softlock"** — posted 2026-08-12
   https://steamcommunity.com/app/3722330/discussions/1/581679396200451910/
   Co-op group had the Demented and no trap, and could not progress; poster unsure whether bug or intended.

### Official sources

6. **Steam store page** — https://store.steampowered.com/app/3722330/Shift_At_Midnight/ (accessed 2026-11-29)
   Confirms traps are a core defensive tool ("Barricade the doors, place traps, and find a place to hide").
7. **Steam News hub, all announcements** — https://steamcommunity.com/app/3722330/allnews/ (read 2026-11-29)
   Newest gameplay changelog: "30 NEW CUSTOMERS + MORE" (2026-09-01): "Added 2 bear traps and 2 planks in the storage room for the first shift of ENDLESS MODE", "Can now purchase 3 additional bear traps instead of 2", "Lots of various bug fixes and crash fixes". No line names trap loss. Every later post is a sale, bundle, or awards notice.
8. **Pinned "PLEASE REPORT BUGS IN THE SUB FORUM"** (developer hermionekw, 2026-07-22, edited 2026-07-30) — https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/
   Official instruction to report bugs in the Bugs sub-forum.

### Additional context source

9. **"Unable to move or interact // Toilet paper thrown after customer conversation"** — posted 2026-08-10 — https://steamcommunity.com/app/3722330/discussions/1/582804934666411356/
   Used only for the trap-before-barricade interaction-lock order (placing a bear trap inside an already-barricaded door froze movement; reversing the order worked).

## Sources used in the guide

- **Official (3)**: Steam store page; Steam news hub; pinned developer bug-report post.
- **Community (5)**: Trap bug; Bear Traps vanished; Endless Mode item bugs; Specifically killed from traps; Demented softlock. Plus the 10 August interaction-lock thread as context.
- **Editorial (2)**: the site's Traps and Special Monsters guides; this guide's synthesis entry.

## Why this angle was uncovered

- 63 existing guides were listed and the closest pages read: `traps-guide.md`, `bug-fixes-stuck-items-softlocks.md`, `coop-items-disappearing-guide.md`, `item-locations.md`, `hunt-special-monsters-guide.md`, `restocking-stuck-guide.md`, `gas-pump-guide.md`, `accessibility-options-guide.md`.
- `traps-guide.md` covers trap types, roles, placement and budget. It states traps are spent when triggered but has no section on trap deletion, missing stock, or the no-trap Demented state.
- `bug-fixes-stuck-items-softlocks.md` covers items becoming un-pickable after Night 8 and the final entity not taking damage; it does not cover traps vanishing from inventory or the store.
- `coop-items-disappearing-guide.md` covers guest-side item desync, not trap stock deletion or the Demented reserve question.
- `item-locations.md` covers where supplies sit, not trap persistence.
- `hunt-special-monsters-guide.md` covers the Demented's counter but not what to do when no trap is available.
- No existing title or body section targets "traps disappearing" or "Demented softlock". The SERP gap check also surfaced no dedicated page on this angle.

## Verification

| Step | Command | Result |
|---|---|---|
| SEO (live) | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | exit 0; ERROR 0 / WARN 87 |
| Ad slots | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | exit 0; 1/1 passed |
| Lint (changed) | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | exit 0; new guide clean (only pre-existing coop-strategy H1 warning) |
| Deploy | `./deploy-wiki-site.sh shiftatmidnightwiki` | exit 0 after `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs` (known Vercel CLI `fetch failed`; `api.vercel.com` pinned to 76.76.21.61) |
| Live check | `curl --resolve shiftatmidnightwiki.vercel.app:443:216.198.79.67 https://shiftatmidnightwiki.vercel.app/guides/traps-disappearing-guide` | HTTP/2 200; title, description and H1 match the frontmatter |

**Note on the first deploy attempt**: it failed with the documented Vercel CLI `fetch failed` caused by local DNS resolution to a dead `api.vercel.com` IP. The retry used the project memory workaround (in-process `dns.lookup` override), and no site code or config was changed for it.
