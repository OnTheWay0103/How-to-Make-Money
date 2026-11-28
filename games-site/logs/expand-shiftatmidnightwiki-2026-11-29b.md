# Expand report — shiftatmidnightwiki — 2026-11-29b

**Decision:** WROTE `notice-board-not-counting-guide`
**Game:** Shift At Midnight (Steam appid 3722330)
**Site:** shiftatmidnightwiki.vercel.app
**Date:** 2026-11-29
**Scope:** content only. No `pnpm install`, no `next build`, no deploy, no commit performed.

---

## 1. Page delivered

| Field | Value |
|---|---|
| Slug | `notice-board-not-counting-guide` |
| File | `shiftatmidnightwiki/content/guides/notice-board-not-counting-guide.md` |
| Title | `Shift At Midnight Notice Board: Read Notice Not Counting` — **56 chars** (spec 40–60) |
| Description | `Shift At Midnight notice board stuck at 2/3? Reports show the Read Notice counter failing in co-op Endless Mode, why the night won’t start, and what to try.` — **156 chars** (spec 140–160) |
| Date / updated | 2026-11-29 / 2026-11-29 |
| H1 count in body | **1** (the title line; the renderer strips the first `#` line, so frontmatter.title is the only live H1) |
| Prose words | **1,315** excluding tables/headings/Sources; **1,455** including the Sources list (target 1,200–1,500) |
| Frontmatter sources | 13 rows: **7 Official, 5 Community, 1 Editorial** |
| `related` | block array: `endless-mode-guide`, `after-night-13-guide`, `coop-strategy-guide`, `bug-fixes-stuck-items-softlocks`, `restocking-stuck-guide` (all exist) |

### Structure

1. Intro — 53-word direct answer (stuck at 2/3, counter failed, night won't start)
2. The short answer — 5 cited bullets
3. What the notice board is — mechanic + per-player gate, with the Endless Mode official framing
4. The reported bug — four shapes (read not incrementing, one player never counts, only one recorded, interacting first blocks the read)
5. Dated reports — table of the five threads
6. Is it officially fixed? — two developer-badged replies + 37-item changelog scan
7. Why the counter can stall — clearly marked inference / `[Unconfirmed]`
8. What to try, in order — 6 ranked workarounds, each tied to a report
9. How to tell it apart — differentiation table with internal links
10. Preventing a softlock next night — checklist
11. Report it properly — Bugs sub-forum filing fields
12. FAQ — 5 questions
13. Sources — full URL list

---

## 2. Player problem chosen

**"Read Notice" counter not registering in co-op / Endless Mode, leaving the lobby softlocked at 2/3 and the night unable to start.**

Why this qualifies:

- **High-frequency / repeated:** 5 independent Steam Bugs threads across 2026-07-29 → 2026-08-19 (three weeks), plus two developer-badged replies. Live Google Suggest returns `shift at midnight notice board`.
- **Specific:** it is not a generic "game broken" complaint; every thread names the same counter and the same 2/3 (or 1/3) state.
- **Uncovered:** grep of all 66 existing guides for `read notice` and `2/3` returned **0 hits**. The only prior mention is one routine line in `new-customers-guide` ("Read the notice board before the shift starts"). No dedicated page, no bug coverage.
- **Distinct from today's traps guide:** different mechanic, different evidence, no shared threads or claims.

---

## 3. Evidence seen (with access date 2026-11-29)

### Official

| # | Source | URL |
|---|---|---|
| O1 | "Notice Board" — developer reply (hermionekw, `[developer]`), 2026-07-31: "Thank you for reporting! It has been logged" | https://steamcommunity.com/app/3722330/discussions/1/581678128090443821/ |
| O2 | "Can't start the night" — developer reply (hermionekw, `[developer]`), 2026-07-30: "Thank you for reporting, I have logged this to be investigated!!" | https://steamcommunity.com/app/3722330/discussions/1/581678128090402632/ |
| O3 | Steam announcement 2026-07-21: "ENDLESS MODE (BETA): Infinite nights, only unlockable after completing story mode." | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json |
| O4 | Steam announcement 2026-07-29: uses "ENDLESS MODE / POST-STORY MODE", ends "Various bug fixes and crash fixes" | same News API feed |
| O5 | Steam store page (co-op up to 3, Story Mode 13 shifts, Endless Mode BETA) | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ |
| O6 | News feed full scan (37 items): only `notice` hit is fictional PR text, 2026-01-27; no changelog names the board | same News API feed |
| O7 | Pinned "PLEASE REPORT BUGS IN THE SUB FORUM" (developer) | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ |

### Community

| # | Source | Date | Key claim |
|---|---|---|---|
| C1 | "Notice Board" | 2026-07-30 | Board often records only one player post-story; close/reopen clears it; "this happens very often"; two others confirm |
| C2 | "Can't start the night" | 2026-07-29 | In multiplayer Endless, interacting before reading stops the night; blocks others from reading |
| C3 | "Notice board not registering properly on endless mode" | 2026-08-04 | "the counter did not increment"; "Spamming it worked"; reply cites Day 18–19 |
| C4 | '"Read Notice" doesn't count' | 2026-08-16 | Three-player run stuck at 2/3; down-and-revive did not fix |
| C5 | "Endless Mode - Night 15 notice board bug" | 2026-08-19 | "1/3 players will never update the counter… softlocked at 2/3"; three lobbies in a row |

### Source bar

≥2 independent sources **and** ≥1 official: satisfied (7 Official, 5 Community, 1 Editorial). The official tier includes developer-badged replies and Steam announcements/store page; no competitor article or search suggestion is used as a fact source.

---

## 4. Fabrication and scope guards

- **No invented facts:** no patch numbers, no claimed fix, no invented counter maximum, no quotes beyond the short verbatim excerpts captured.
- **No claim of resolution:** the page explicitly says the developer logged it but no changelog through 2026-09-01 names it; "treat as open".
- **Uncertainty marked:** the co-op sync explanation is labelled `[Editorial]` and `[Unconfirmed]`; single-report workarounds are labelled as "one report, not a guarantee".
- **Single-source items not generalised:** "spamming worked", "close/reopen", "down-revive failed", "Day 18–19", "three new lobbies" are each attributed to one thread.
- **No overlap with `traps-disappearing-guide`:** no trap content, no shared sources, no shared claims.
- **No Reddit content cited:** Reddit was not used this round.
- **Related slugs verified present** in `content/guides/`.
- **H1 rule verified:** the body contains one `#` title line; `components/ReactMarkdown.tsx` strips the first heading, so `GuideLayout` renders exactly one live `<h1>` from `frontmatter.title`.

---

## 5. Files created / modified

- Created: `shiftatmidnightwiki/content/guides/notice-board-not-counting-guide.md`
- Modified: `keyword-results/shiftatmidnightwiki-sources.md` (appended `## 2026-11-29 轮次 — notice-board-not-counting-guide`)
- Created: `logs/expand-shiftatmidnightwiki-2026-11-29b.md` (this report)
