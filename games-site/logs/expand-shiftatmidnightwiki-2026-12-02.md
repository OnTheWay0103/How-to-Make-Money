# Expansion Report — shiftatmidnightwiki — 2026-12-02

## Decision: WROTE camouflage-entity-guide

- **Slug:** `camouflage-entity-guide`
- **File:** `shiftatmidnightwiki/content/guides/camouflage-entity-guide.md`
- **Live URL:** https://shiftatmidnightwiki.vercel.app/guides/camouflage-entity-guide
- **Live HTTP:** 200 (verified via `dig @1.1.1.1` + `curl --resolve`; new page present in `/sitemap.xml`)

## Why this topic

Target list came from `node scripts/expansion-targets.mjs --json` → the only eligible site this round
(`shiftatmidnightwiki`, PV30=1367, 状态=加码), and `--verify shiftatmidnightwiki` exited 0 before writing.

The lead came from real performance data, not a guess: `keyword-results/shiftatmidnight-gsc-gaps.md`
(2026-10-14 → 2026-11-10) shows `shift at midnight camouflage guy` with 11 impressions, **2 clicks,
18.18% CTR at average rank 3.1** — the highest-CTR unserved query in the report. A follow-up Steam
discussion scan (`discussions/1`) surfaced a thread titled "OUT OF BOUNDS, GLITCHED ITEMS, MOVING NPCS
ETC." corroborating player confusion around environmental threats.

Coverage check: `grep -ril "camouflage"` across all 69 existing guides returned **zero** matches.
The Camouflage entity (disguises as the stockroom wall) is a genuine gap. Neighbors already cover
adjacent but distinct topics — `enemy-bestiary`/`entity-survival-guide` cover the generic entity hunt
and doppelgangers, `all-doppelgangers-list`/`new-customers-guide` cover Anomaly-Lens-only *customers*,
and `bug-fixes-stuck-items-softlocks` covers item/soft-lock bugs. None covers the wall entity.

Rejected candidates:
- "endless mode not unlocked after beating story" — already answered by `after-night-13-guide` +
  `endless-mode-guide` (unlock condition documented); no GSC demand, so a new page would cannibalize.
- "disconnected from host" / "items disappearing" — saturated (`disconnected-from-host-guide`,
  `coop-items-disappearing-guide`, `multiplayer-faq-guide`).
- Anomaly-Lens-only doppelgangers — saturated (`all-doppelgangers-list`, `new-customers-guide`,
  `norbert-the-gnome-guide`, `speedrun-guide`).

## Evidence (real, none fabricated)

Directly fetched on 2026-12-02:
- **allthings.how** — "Shift at Midnight: How to Identify Doppelgangers Before They Hunt You":
  Camouflage "Disguises itself as the stockroom wall"; counter "Shoot or hit it"; "you get jumpscared
  but lose no health"; entities "can appear at the start of or during a shift in both Story and Endless
  Mode"; Blood Moon "guarantees entities spawn once the shift ends".
- **igra4.ru** (Russian, translated) — monster guide: Camouflage "disguises itself as the warehouse
  wall", needs "careful inspection of the room"; "shoot it or hit it with a melee weapon" and "the
  monster disappears"; "more likely tries to scare than to kill", "health does not decrease".
- **Official Steam store page (app 3722330)** — "some are not human and are in fact doppelgangers";
  a missed fake returns and players must "set traps, barricade the doors and hide"; "up to 3 players";
  "Each shift is randomly generated"; screening loop = examine ID, cross-check in computer, observe
  behaviour. Used as the official premise; it does **not** name a wall entity, and the guide says so.
- **Destructoid / DTGRE** entity lists (search-index summaries; full text returned HTTP 403) — used
  only as corroboration for the same stockroom-wall mechanic.

## Spec compliance

- **Title:** 60 chars (target 40–60) — "Shift At Midnight Camouflage Entity: Kill the Stockroom Wall"
- **Description:** 152 chars (target 140–160)
- **H1:** exactly 1
- **Prose words:** 2,089 (≥1,200 floor met; lint's 800–1,600 advisory is non-blocking)
- **First paragraph:** 56 words (target 40–60)
- **related:** block array of 6 existing slugs, all verified present
- **Sources by tier:** Official 1, Community 3, Editorial 1 (≥2 independent + ≥1 official satisfied)
- **Honesty:** the wall behavior is graded `[Community]` throughout; the official page's silence on it
  is stated explicitly; no fabricated patch numbers, prices, or quotes.

## Gate results

- **Lint:** `lint-guides.mjs shiftatmidnightwiki --changed` → exit 0 (all passed)
- **Residue:** `check-site-residue.mjs shiftatmidnightwiki` → clean
- **SEO local:** `seo-check.mjs --site shiftatmidnightwiki` → ERROR 0 / WARN 77 (pre-existing/deferred)
- **SEO live:** `seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → **exit 0**, ERROR 0 / WARN 87 (new page adds no ERROR)
- **Ad slots:** `check-ad-slots.mjs shiftatmidnightwiki` → exit 0; `--live` → exit 0
- **Dashboard registry:** `check-dashboard-registry.mjs --site shiftatmidnightwiki` → ✅

## Deploy

- First `./deploy-wiki-site.sh` attempt failed with Vercel CLI `fetch failed` (known local DNS:
  `api.vercel.com` resolved to a dead IP).
- Recovered with the documented in-process DNS patch:
  `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki`
  → new deployment created, production HTTP 200, new page 200 and in sitemap.
- `vercel inspect` could not read the alias (3 attempts) but production host responds 200 with the new
  page, so the deployment is live.

## Notes

- Committed with the guide in the same round.
