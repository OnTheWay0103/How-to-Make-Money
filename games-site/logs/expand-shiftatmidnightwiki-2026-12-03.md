# expand — shiftatmidnightwiki — 2026-12-03

## Topic chosen

- slug: `customer-stuck-duplicate-guide`
- title: "Shift At Midnight Stuck Customer: Duplicate & Overlap Fixes"
- Angle: a customer who spawns twice, overlaps another customer's dialogue, or stays after its items vanish — a store/queue-blocking problem distinct from the item-pickup bug page.

## Why this is not a duplicate

- `bug-fixes-stuck-items-softlocks` targets items/weapons that stop responding after Night 8 and other soft-locks; it mentions duplicate/stuck customers only in passing.
- `customers-walking-out-doppelgangers-guide` explains normal browsing NPCs (who are supposed to leave), not a customer who stays.
- `restocking-stuck-guide`, `camera-view-stuck-guide`, `night-wont-end-after-entity-guide` cover different locks (shelf prompt, CCTV, post-entity stall).
- No dedicated page existed for the customer-queue jam, and the search intent ("customer stuck", "duplicate customer", "customer won't leave", "customer blocking register") is distinct.

## Feedback evidence (real player reports)

- itch.io — Shift At Midnight comments, TheBeesKnees259: https://itch.io/post/14859250 — "the next two customers spawn right in front of me at the same time"; "approached the register at the same time, overlaying their dialogue"; Nate "failed to provide any items or any id" and remained "indefinitely unless you kill him". Note: page shows "1 year ago" (demo-era), so used as a player report, not current-build proof.
- Steam discussion — "Bug with the camera view" (related freeze variants): https://steamcommunity.com/app/3722330/discussions/0/811335793676363040/ — "stuck talking to someone in there car" (cleared "when the car finally left"); "friends get randomly stuck in an action and can't move or exit".
- Shift At Midnight Wiki — "Fixes for Stuck Customers and the Final Entity": https://shiftatmidnight-wiki.wiki/guide/shift-at-midnight-bugs — duplicate customers, overlapping dialogue/transactions, doorway congestion, customer stuck after items vanish; "no recovery method is established"; prevention: "Do not cancel dialogue to place multiple customers in the store."
- Steam store page (Official, screening/serving loop) and Steam News API (Official: no changelog names the issue; latest gameplay changelog 2026-09-01 with generic "bug fixes and crash fixes").

## Format / checks

- Exactly one H1; title 59 chars; description 151 chars; first paragraph 52 words.
- Body word count: 1,337 prose (excluding frontmatter and tables); 1,447 including table rows — within 800–1500 by both counts.
- `related` is a block array (5 slugs); `sources` is a block array with Official ×2, Community ×3, Editorial ×1.
- Internal links: bug-fixes, customers-walking-out, doppelganger, restocking, camera-view, night-wont-end, coop-strategy.

## Verification

- seo-check (live): `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0 (ERROR 0). New page not flagged for title/description/lead length or word count.
- ad-slots: `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0 (1/1 pass).
- deploy: `./deploy-wiki-site.sh shiftatmidnightwiki` → success; final deployment `shiftatmidnightwiki-hpxfs09c9-zhaoq0103s-projects.vercel.app`.
  - Note: first deploy attempt failed on Vercel CLI `fetch failed` (api.vercel.com default IP 76.76.21.21 unreachable from this host). Worked around with an in-process DNS override mapping api.vercel.com to a reachable neighboring IP (76.76.21.9) via `NODE_OPTIONS=--require /tmp/vercel-dns-preload.cjs`. `vercel whoami` and deploy then succeeded.
- live HTTP: `https://shiftatmidnightwiki.vercel.app/guides/customer-stuck-duplicate-guide` → **200**, title correct, exactly 1 `<h1>`, description correct.
- No git commit (per instruction); only the new guide file and this record were added. The deploy script also appended to `logs/deploy-log.jsonl`.
