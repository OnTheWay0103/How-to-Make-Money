# Expansion Report — shiftatmidnightwiki — 2026-11-30

## Decision: WROTE camera-view-stuck-guide

- **Slug:** `camera-view-stuck-guide`
- **File:** `shiftatmidnightwiki/content/guides/camera-view-stuck-guide.md`
- **Live URL:** https://shiftatmidnightwiki.vercel.app/guides/camera-view-stuck-guide
- **Live HTTP:** 200 (verified via `dig @1.1.1.1` + `curl --resolve`; title, description, 1 H1, self-canonical all match)

## Why this topic

Picked from the Steam bug sub-forum (discussions/1) sorted by 27 Nov 2026 activity, then followed the lead into a General Discussions thread. The strongest high-frequency, uncovered, developer-acknowledged problem was the **stuck camera / CCTV view soft-lock**: players forced into the security-camera view (most often after Sheriff Clyde Dawson's second visit) where Escape and all input die while co-op friends keep playing; the only exit is a force-quit.

Coverage check: no existing slug covers the camera view (`restocking-stuck-guide` covers the shelf-screen lock; `bug-fixes-stuck-items-softlocks` covers pickup/stuck-customer/final-entity; `rakes-guide` covers tactical use of security cameras against the Rake). Camera **tactics** are covered; the camera **lock bug** is not. Confirmed not a duplicate.

Rejected candidates (already covered or saturated):
- "CONNECTIVITY ISSUES" / "disconnected from host" / "cannot join this session" — saturated: covered by `multiplayer-faq-guide`, and many competitor guides exist.
- "Stuck Restocking Items" — `restocking-stuck-guide`.
- "Bear Traps vanished" / "Vanishing dropped items" — `traps-disappearing-guide` / `coop-items-disappearing-guide`.
- "BUG didn't get empty home achievement" — `achievements-not-unlocking-guide`.
- Crashes / black screen — `mid-game-crash-black-screen-guide`, `pc-performance-guide`, `black-screen-stuck-kwalee-logo-guide`.

## Evidence (real, none fabricated)

- Steam General Discussions thread "Bug with the camera view" (app 3722330), OP 17 Oct 2025 + 14 replies through July 2026 — multiple distinct users: "still getting the bug", "same", "I am also having this bug repeatedly", "stuck in the cctv when Clyde was running out for the second time". Related variants: stuck talking to a customer in their car; camera locked while stocking after a friend talked to a customer (reset by a friend shooting the player).
- Developer-badged reply from "Jake Kwalee" (20 Oct 2025): "Ahhh sorry you ran into this one will bring it up with the QA team".
- Steam announcement "30 NEW CUSTOMERS + MORE" (1 Sep 2026): "Added Security Cameras in ENDLESS MODE. These can be viewed on the computer and let you keep an eye on anything that might emerge from the forest."
- Full scan of all 37 Steam News items (newest 2026-11-23): no changelog names a camera-view fix; latest gameplay changelog is 2026-09-01.

## Spec compliance

- **Title:** 54 chars (target 40–60) — "Shift At Midnight Stuck in Camera View: How to Get Out"
- **Description:** 157 chars (target 140–160)
- **H1:** exactly 1
- **Prose words (excl. headings/tables/sources):** 1,461 (target 1,200–1,500)
- **First paragraph:** 49 words (target 40–60)
- **related:** block array of 6 existing slugs (bug-fixes-stuck-items-softlocks, restocking-stuck-guide, save-system-and-cloud-guide, coop-strategy-guide, solo-guide, rakes-guide) — all verified present
- **Sources by tier:** Official 3, Community 2, Editorial 1 (total 6; ≥2 independent, ≥1 official satisfied)

## Gate results

- **SEO:** `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → **exit 0**, ERROR 0 / WARN 87 (WARNs are pre-existing and the deferred canonical/title-desc-length items; the new page adds no ERROR). Report refreshed post-deploy.
- **Ad slots:** `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → **exit 0** (plain) and **exit 0** (`--live`).
- **Residue:** `check-site-residue.mjs shiftatmidnightwiki` → clean.
- **QA (quick):** **PASS**. Names used (Clyde Dawson, entity, Endless Mode, security cameras) all confirmed in existing guides/official sources; no template residue; "Unconfirmed" marker applied to undocumented camera controls; save-timing claim ("per shift") consistent with `save-system-and-cloud-guide`; all 6 internal links resolve.

## Deploy

- First `./deploy-wiki-site.sh shiftatmidnightwiki` attempt failed at `vercel deploy` with `fetch failed` (known transient Vercel CLI network error; `vercel whoami` and `api.vercel.com` both reachable, so not auth/DNS).
- Retried `vercel deploy --prod --yes` directly → **READY**, Aliased to `https://shiftatmidnightwiki.vercel.app` (deployment dpl_BE9xCE2QoWziK5SQcpGs7JwoJQLF).
- Live page verified HTTP 200 with matching title/description.

## Notes / manual follow-up

- `lint-guides.mjs --changed` emits one WARN: "正文 1650 字，超出 800–1600 的建议区间" (its own word-count metric, which includes table/heading text). Non-blocking; the task's prose-word bound (1,200–1,500) is met at 1,461.
- NOT committed — coordinator to commit per instructions.
