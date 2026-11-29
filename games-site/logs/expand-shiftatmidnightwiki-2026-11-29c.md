# Expand report — shiftatmidnightwiki — 2026-11-29c

**Decision:** WROTE `private-lobby-guide`
**Game:** Shift At Midnight (Steam appid 3722330)
**Site:** shiftatmidnightwiki.vercel.app
**Round:** 2026-11-29, ET morning, round 3
**Scope:** one new guide, content only. No commit performed.

---

## 1. Page delivered

| Field | Value |
|---|---|
| Slug | `private-lobby-guide` |
| File | `shiftatmidnightwiki/content/guides/private-lobby-guide.md` |
| Title | `Shift At Midnight Private Lobby: Friends-Only Setup` — **51 chars** (spec 40–60) |
| Description | `How to make a private or password lobby in Shift At Midnight, why the lobby settings go missing on a fresh save, and what to do when randoms join.` — **146 chars** (spec 140–160) |
| Date / updated | 2026-11-29 / 2026-11-29 |
| H1 count | **1** (body title line; renderer strips it and uses `frontmatter.title` as the live H1) |
| Prose words | **1,322** excluding headings, tables and the Sources list (target 1,200–1,500) |
| Lint words | **1,599** including headings, tables and Sources (cap 1,600) |
| First paragraph | **53 words** (spec 40–60) |
| Frontmatter sources | **15 rows: 7 Official, 7 Community, 1 Editorial** |
| `related` | block array: `multiplayer-faq-guide`, `coop-strategy-guide`, `endless-mode-guide`, `voice-chat-mic-setup-guide`, `patch-notes-history`, `save-system-and-cloud-guide` (all exist) |
| Live URL | https://shiftatmidnightwiki.vercel.app/guides/private-lobby-guide |

### Structure

1. Intro — 53-word direct answer
2. Short answer — 5 cited bullets
3. What a private lobby is — co-op size and the official public server browser
4. The settings players report — four fields, with the official/community split stated
5. How to create a private lobby on Steam — 5 steps
6. Why the private option goes missing — four dated reports, the developer reply, no changelog fix
7. Workarounds, in order — 5 ranked steps
8. Does "friends only" actually work? — explicitly unresolved
9. Endless Mode private lobbies
10. Steam versus Xbox — table plus single-source caveat
11. If randoms keep joining
12. How to tell this apart from other lobby problems — differentiation table with internal links
13. FAQ — 5 questions
14. Sources — full URL list

---

## 2. Player problem chosen

**Hosts cannot create a private / friends-only / password lobby on a fresh save (and in Endless Mode): the lobby-options screen is skipped, the game opens a public lobby, and randoms join. Hosting from an existing save restores the options.**

Why it qualifies:

- **High-frequency:** at least six independent threads cluster around 25–30 July 2026 and the same complaint recurs in August–September 2026 (players still asking whether the game is friends-only, Xbox still lacking lobby options). The launch-week threads ran in parallel across General Discussions and the Bugs sub-forum.
- **Specific:** every report names the same missing screen and the same consequence — an open lobby that strangers can join; one thread is titled exactly "Doesn't prompt me to create private lobby on starting new endless mode save".
- **Official acknowledgement:** a developer-badged reply (hermionekw) on 2026-07-26: "Thank you for reporting, I have logged this :]".
- **Uncovered:** a case-insensitive grep of all 65 existing guides for `private lobby|friends only|password` returned **0 hits**. The closest page, `multiplayer-faq-guide`, only states "the host's lobby is a private session" and never explains lobby privacy, the missing settings screen, or the workaround. Distinct from today's other two guides (`traps-disappearing-guide`, `notice-board-not-counting-guide`) — different mechanic, different evidence, no shared threads.

---

## 3. Evidence seen (access date 2026-11-29)

### Official

| # | Source | Date | Key claim / URL |
|---|---|---|---|
| O1 | Steam discussion "Doesn't prompt me to create private lobby on starting new endless mode save" — developer reply (hermionekw) | 2026-07-26 | "Thank you for reporting, I have logged this :]"; OP: "It just launches me straight into the invite friends screen and randoms start joining" — https://steamcommunity.com/app/3722330/discussions/1/581677784229849207/ |
| O2 | Steam announcement "6 PLAYER LOBBIES + FIXES" | 2026-07-23 | "When creating a lobby, you can now select a max player count of 6 players" — confirms a lobby-creation settings screen exists |
| O3 | Steam announcement "OFFICIAL RELEASE DATE!" | 2026-07-10 | "There will be a Steam-only public server browser either on-launch, or shortly after launch" — public lobbies are intended |
| O4 | Steam announcement "SHIFT AT MIDNIGHT OUT NOW!!" | 2026-07-22 | "Play solo or with up to 2 extra friends!" |
| O5 | Steam announcement "CAN'T JOIN A LOBBY?" | 2026-07-22 | Official `networkissues` branch steps; addresses joining, not privacy |
| O6 | Steam News API — full scan of 37 items | 2026-11-29 fetched | Only lobby hits are O2 and O3; no changelog through 2026-09-01 names missing lobby options, friends-only or passwords |
| O7 | Pinned "PLEASE REPORT BUGS IN THE SUB FORUM" (hermionekw) | 2026-07-22 | Bug-report routing — https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ |

### Community

| # | Thread | Date | Key claim |
|---|---|---|---|
| C1 | "Lobby Issue / Servers without Passwords" | 2026-07-26 | "ZERO options" on a fresh save; options appear when hosting "off of an existing save game" |
| C2 | "endless mode private lobby" | 2026-07-27 | Story Mode shows lobby settings, Endless Mode does not; reply gives the single-player-then-rehost workaround |
| C3 | "PASSWORD YOUR LOBBIES" | 2026-07-25 | "friends only" reported still public; "doesn't allow any lobby options on a new game, only on loading existing saves"; "Can confirm 150%" |
| C4 | "STOP MAKING PUBLIC LOBBIES IF YOU ONLY WANT TO PLAY WITH YOUR FRIENDS" | 2026-07-29 | Confirms players expect a friends-only option |
| C5 | "Xbox version" | 2026-09-27 | Steam has name/type/password/max players; Xbox "just creates a lobby instantly" |
| C6 | "How does multiplayer work" + "Public Lobbies" | 2026-08-29 / 2026-07-26 | New players still ask whether play is friends-only; hosts kick joiners from public lobbies |

### Source bar

≥2 independent sources **and** ≥1 official: satisfied (7 Official, 7 Community, 1 Editorial). The official tier includes a developer-badged reply plus Steam announcements. No competitor article or search suggestion is used as a fact source.

---

## 4. Fabrication and scope guards

- **No invented facts:** no patch numbers, no claimed fix, no invented menu labels beyond the four fields players describe.
- **Official/community split stated in the article:** only the max-player field is labelled official; lobby name, type and password are labelled community descriptions.
- **Uncertainty marked:** "friends only" enforcement is `[Unconfirmed]`; the Xbox parity table is `[Unconfirmed]`; workarounds are `[Editorial]` or attributed to one report.
- **Date-bounded:** the article says the reports cluster in launch week and tells readers to check the current build before assuming the bug remains.
- **No claim of resolution:** the page states the developer logged the report and no changelog through 2026-11-29 announces a fix.
- **Related slugs verified present** in `content/guides/`.
- **H1 rule verified:** one `#` title line; `components/ReactMarkdown.tsx` strips the first heading.

---

## 5. Verification

| Step | Command | Result |
|---|---|---|
| Expansion target | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | exit 0 — PV30=1400, status `加码` |
| Article lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | exit 0 — **new guide has 0 WARN**; only the pre-existing `notice-board-not-counting-guide` length WARN remains |
| SEO (local) | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | exit 0 — ERROR 0 / WARN 77 (all pre-existing; new page absent from WARN) |
| SEO (live, report) | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | exit 0 — ERROR 0 / WARN 87 (baseline) |
| Ad slots | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | exit 0 — 1/1 passed |
| Deploy | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | exit 0 — deployment `shiftatmidnightwiki-m52rhn0p1-zhaoq0103s-projects.vercel.app`; script reported HTTP 200, production alias not readable via `vercel inspect` |
| Live page | `curl` plain and `--resolve shiftatmidnightwiki.vercel.app:443:216.198.79.67` | **HTTP 200** both ways; `<title>` = `Shift At Midnight Private Lobby: Friends-Only Setup · Shift At Midnight Wiki`; description matches; `<h1>` count = 1 |

**Deploy note:** the first attempt exited 126 because zsh split the unquoted `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"` assignment and tried to execute the preload file. Quoting the value fixed it. The deploy script then hit a transient Vercel CLI "Not authorized", refreshed the session and retried successfully. No site code or config was changed.

---

## 6. Files created / modified

- Created: `shiftatmidnightwiki/content/guides/private-lobby-guide.md`
- Created: `logs/expand-shiftatmidnightwiki-2026-11-29c.md` (this report)
- Updated: `logs/seo-fix-shiftatmidnightwiki.md` (written by the SEO check)
- Updated: `logs/deploy-log.jsonl` (written by the deploy script)
