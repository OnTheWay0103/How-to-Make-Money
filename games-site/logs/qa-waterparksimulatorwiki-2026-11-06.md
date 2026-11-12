# QA Report — waterparksimulatorwiki — 2026-11-06

## Verdict

**✅ PASS** — one new guide, no blocking findings.

- Mode: quick (single-page expansion)
- Scope: `waterparksimulatorwiki/content/guides/ticket-machine-entrance-queue-guide.md`
- Result: PASS (0 🔴 / 0 🟡)

## Content review

### Fact and fabrication check

- Core mechanism claims are tied to official patch notes: 0.2.32 (queue length + second-machine bug), 0.2.35 (machine improvement), 0.2.74 (two-seller cap removed), 0.2.86 (online ticket research tied to 100 visitors), 0.4 (achievements disabled in Sandbox/Easy), 1.0.30 (ticket booth permissions).
- Player-behaviour claims (cash queue preference, ~5 guests/day at the second machine, 85–87 stall, fence + flyer workaround) are labelled `[Community]` and sourced to two Steam threads.
- Unverified details are explicitly marked `[Unconfirmed]`:
  - the cash-vs-card payment split;
  - why the AI prefers the cash counter;
  - the tutorial-save research-table bug and its workaround.
- No invented boss/weapon/price/system-requirement data. No invented patch number or version claim. The page states only that 1.0.120 (2026-10-28) does not list a ticket-machine change.
- No Chinese-language markers leaked into the English page; markers use `[Official]`, `[Community]`, `[Third-party]`, `[Unconfirmed]`.

### Consistency with existing pages

- Guest caps: defers to `guest-limit-park-capacity-guide` rather than re-deriving the 25/50/75/100/200 model.
- Cashier hiring: defers to `staff-management-guide`; no conflicting wage or staff-slot number is asserted.
- Achievement naming: "Full House" / 100 visitors matches `achievements-guide.md`.
- Console target: 70 guests matches the official PlayStation note already used on the guest-limit page.
- No duplicated full section from any of the 28 existing guides.

### Dedup check

Grep across existing guides (new file excluded) returned 0 hits for `ticket machine`, `ticket atm`, `entrance queue`, `second ticket`, `online ticket`, `card machine`, and `cash instead of card`. `100 visitors` appears only in the achievements list, not as an entrance/queue explanation.

### Writing spec

| Item | Result |
|---|---|
| Title | 55 chars (40–60) |
| Description | 158 chars (140–160) |
| H1 | 1 |
| First paragraph | 52 words (40–60) |
| Body | 1,494 words (1,200–1,500) |
| Internal links | 8 |
| `related` | block-style YAML array, 6 valid slugs |
| Source frontmatter | 11 entries, 7 official |

## Infrastructure review

| Check | Command | Result |
|---|---|---|
| Build | `cd waterparksimulatorwiki && pnpm build` | exit 0; new route generated |
| Guide lint | `node scripts/lint-guides.mjs waterparksimulatorwiki --changed` | exit 0 |
| SEO local | `node scripts/seo-check.mjs --site waterparksimulatorwiki` | exit 0; ERROR 0 / WARN 45 |
| SEO live | `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md` | exit 0; ERROR 0 / WARN 46 |
| Ad slots | `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | exit 0 |
| Ad slots live | `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | exit 0 |
| Residue | `node scripts/check-site-residue.mjs waterparksimulatorwiki` | exit 0 |

SEO WARNs are all pre-existing (legacy page lengths, static-page canonical known gap). The new page does not appear in any WARN bucket.

## Live verification

Production alias was reported as "unknown" by `vercel inspect` on all retries, so verification was content-level:

- `dig @1.1.1.1 waterparksimulatorwiki.vercel.app` → `216.198.79.195`; requests used `curl --resolve`.
- New URL: HTTP 200.
- H1 count: 1.
- Canonical: self-referencing `https://waterparksimulatorwiki.vercel.app/guides/ticket-machine-entrance-queue-guide`.
- Ad containers: 2.
- New section text "The fix order that clears the entrance" and body text "ticket machine is not in the build menu" both present in live HTML.
- `/sitemap.xml`: HTTP 200, 37 URLs, contains the new slug.
- `/guides`: HTTP 200, lists the new slug.

## Open items

- 🟡 None for this page.
- Residual limitation (not a page defect): `steamcommunity.com` timed out from this network, so both Steam discussion threads were read via search-index summaries. This is disclosed in the sources file and in the guide's source notes. Official patch notes were fetched directly and returned HTTP 200.
- Pre-existing site WARNs (shared by legacy pages) remain untouched, per the 2026-10-29 decision not to rewrite legacy TDH for length/canonical.
