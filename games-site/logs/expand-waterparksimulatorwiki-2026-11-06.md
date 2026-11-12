# Expansion Report — waterparksimulatorwiki — 2026-11-06

## Topic

- **Slug**: `ticket-machine-entrance-queue-guide`
- **Title**: "Waterpark Simulator Ticket Machine & Entrance Queue Fix" (55 chars)
- **Intent**: Entrance throughput — why guests join the staffed cash queue and skip the self-service ticket machine, how the machine unlocks, the second-machine bug, and what actually clears the line (including online ticket research).
- **Type**: feedback-driven expansion (complaint-driven), not system-inventory.

## Why this topic

Player feedback consistently points at the entrance as the blocker, not the guest cap:

- Steam discussion "All of my customer have cash instead of card": guests queue for the cash counter, roughly five guests/day use a second machine, arrivals leave when the line fills, and parks stall at 85–87 visitors.
- Steam discussion "Feedback Ticket Machines": players recommend against two ATMs because the second one gets stuck.
- The official patch history repeatedly targets this area: 0.2.32 increased ticket-machine/seller queue length and acknowledged a second-machine bug; 0.2.35 said machines were improved; 0.2.74 removed the two-seller hiring cap; 0.2.86 added online ticket research and explicitly tied it to the 100-visitor achievement.
- The 100-visitor achievement was the visible symptom players kept reporting.

No existing page covered this intent. The only prior mentions of the booth are passing lines about pass types, the cashier hire, or placing the booth at the front.

## Dedup evidence (grep across all 28 existing guides, new file excluded)

| Keyword | Files hit |
|---|---:|
| `ticket machine` | 0 |
| `ticket atm` | 0 |
| `entrance queue` | 0 |
| `second ticket` | 0 |
| `online ticket` | 0 |
| `card machine` | 0 |
| `cash instead of card` | 0 |
| `100 visitors` | 1 (`achievements-guide.md`, achievement list only) |

Existing passing mentions: `beginner-guide.md` (ticket types / cashier), `staff-management-guide.md` (cashier role), `park-design-layout-guide.md` (booth at the front). None explains entrance throughput, the machine, or the queue bottleneck.

## Sources (full URLs + access dates in `keyword-results/waterparksimulatorwiki-sources-2026-11-06.md`)

**Official (7)**
1. UPDATE 0.2.32 — 2025-09-09 — https://store.steampowered.com/news/app/3293260/view/1809869180194995 — longer queues; second-machine bug acknowledged.
2. UPDATE 0.2.35 — 2025-09-11 — https://store.steampowered.com/news/app/3293260/view/1810503566417317 — machines improved.
3. UPDATE 0.2.74 — 2025-10-16 — https://store.steampowered.com/news/app/3293260/view/1813674388943779 — two-seller cap removed.
4. UPDATE 0.2.86 — 2025-10-23 — https://store.steampowered.com/news/app/3293260/view/1814309641444901 — online ticket research tied to the 100-visitor achievement.
5. UPDATE 0.4 — 2026-05-08 — https://store.steampowered.com/news/app/3293260/view/1832065502814385 — achievements disabled in Sandbox/Easy.
6. UPDATE 1.0.30 — 2026-08-04 — https://store.steampowered.com/news/app/3293260/view/1839676055898488 — ticket booth permissions / entrance.
7. Steam store page — accessed 2026-11-06 — https://store.steampowered.com/app/3293260/Waterpark_Simulator/ — ticket selling is a core activity; release date 31 Jul 2026.

All seven official URLs were fetched with `dig @1.1.1.1` + `curl --resolve` and returned HTTP 200 on 2026-11-06.

**Community / third-party**
8. Steam discussion "All of my customer have cash instead of card" — accessed 2026-11-06 — https://steamcommunity.com/app/3293260/discussions/0/603040419439515590/ (Steam Community timed out from this network; content checked through search-index summaries, recorded as such in the sources file).
9. Steam discussion "Feedback Ticket Machines" — accessed 2026-11-06 — https://steamcommunity.com/app/3293260/discussions/0/603039786130910648/ (same access caveat).
10. waterparksimulator.art ticket-machine guide — accessed 2026-11-06 — https://waterparksimulator.art/guides/waterpark-simulator-ticket-machine/ — preset location left of entrance; research-table unlock.
11. waterparksimulator.wiki tickets-and-cheaters guide — accessed 2026-11-06 — https://waterparksimulator.wiki/guides/tickets-and-cheaters/ — sell the first rush yourself; new agents need a wave.

Requirement met: ≥2 independent sources and ≥1 official. The page also uses 7 official sources.

## Writing spec

| Item | Result |
|---|---|
| Body word count | 1,494 (spec 1,200–1,500) |
| Title length | 55 chars (40–60) |
| Description length | 158 chars (140–160) |
| H1 count | 1 |
| First paragraph | 52 words (40–60) |
| Internal links | 8 |
| `related` format | block-style YAML array (6 slugs) |
| Unverified details | Payment-type split, AI queue preference, tutorial-save bug and its fix are marked `[Unconfirmed]` / attributed to community |

## Build / QA evidence

| Gate | Command | Result |
|---|---|---|
| Build | `cd waterparksimulatorwiki && pnpm build` | exit 0; route `/guides/ticket-machine-entrance-queue-guide` generated |
| Guide lint | `node scripts/lint-guides.mjs waterparksimulatorwiki --changed` | exit 0, "全部通过" |
| SEO local | `node scripts/seo-check.mjs --site waterparksimulatorwiki` | exit 0, ERROR 0 / WARN 45 |
| SEO live | `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md` | exit 0, ERROR 0 / WARN 46 |
| Ad slots | `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | exit 0 |
| Ad slots live | `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | exit 0 |
| Residue | `node scripts/check-site-residue.mjs waterparksimulatorwiki` | exit 0, no residue |

SEO WARNs are pre-existing (long descriptions, short legacy pages, static-page canonical known gap). The new page is not listed in any WARN bucket.

## Deploy evidence

- Command: `./deploy-wiki-site.sh waterparksimulatorwiki` → exit 0.
- Deployment URL printed: `https://waterparksimulatorwiki-f1dy53y4d-zhaoq0103s-projects.vercel.app` (final deploy after the first-paragraph attribution edit; the earlier deploy `ps5r75b5e` was superseded).
- The script reported the production alias as "未知" after 3 inspect attempts, so verification was done at content level as the Profile requires.

Live checks with `dig @1.1.1.1 waterparksimulatorwiki.vercel.app` → `216.198.79.195`, then `curl --resolve`:

| Check | Result |
|---|---|
| `https://waterparksimulatorwiki.vercel.app/guides/ticket-machine-entrance-queue-guide` | HTTP 200 |
| H1 count | 1 |
| Canonical | `https://waterparksimulatorwiki.vercel.app/guides/ticket-machine-entrance-queue-guide` (self) |
| Ad containers | 2 (`container-` occurrences) |
| New section text | "The fix order that clears the entrance" found |
| New body text | "ticket machine is not in the build menu" found |
| Sitemap | HTTP 200, 37 URLs, contains the new slug |
| `/guides` index | HTTP 200, lists the new slug |

## Files changed

- `waterparksimulatorwiki/content/guides/ticket-machine-entrance-queue-guide.md` (new)
- `keyword-results/waterparksimulatorwiki-sources-2026-11-06.md` (new)
- `.agent/expand-waterparksimulatorwiki-2026-11-06.md` (this report)
- `.agent/qa-waterparksimulatorwiki-2026-11-06.md` (QA verdict)
- `.agent/seo-fix-waterparksimulatorwiki.md` (regenerated by the live SEO command)
- `.agent/deploy-log.jsonl` (appended by `deploy-wiki-site.sh`)

No git commit was made. `.agent/expand-daily.json` and `.agent/qa-report.md` were not edited.

## Blockers

None. Residual limitation: `steamcommunity.com` timed out from this network, so the two Steam threads were read through search-index summaries rather than direct fetches; this is stated in the sources file and in the frontmatter source notes. All official patch-note URLs were fetched directly and returned HTTP 200.
