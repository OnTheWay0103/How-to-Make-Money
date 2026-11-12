# QA Report — shiftatmidnightwiki (expansion)

**Date:** 2026-11-13
**Scope:** `shiftatmidnightwiki/content/guides/how-long-to-beat-guide.md` (1 new guide, expansion)
**Mode:** quick

## Verdict: PASS

New expansion guide on story length and replay value. No fabrication, no template residue, no broken internal links, no duplicate title/description. SEO (local + live) exits 0 with ERROR 0. Ad-slot coverage passes. Live page returns HTTP 200 and appears in sitemap.

## Per-file results

| File | Body words | Title len | Desc len | H1 | File verdict |
|---|---|---|---|---|---|
| how-long-to-beat-guide.md | 1341 | 57 | 149 | 1 | PASS |

## Fact traceability

Every game-specific claim is graded in the article and traceable to a listed source:

- 13-night story, Endless Mode beta unlock, Q4 2026 roadmap, 15/30 new customers, cloud saves — official Steam announcements (2026-07-21 / 07-23 / 08-20 / 09-01), quoted verbatim in `sources:`.
- ~3.5 hours playtime, "ends at 13 days" complaint — one recent English Steam review, labeled [Community], flagged as a single reviewer benchmark not an average.
- Chapter select, multiple endings routing, "no traditional NG+" — community guides, labeled [Community].
- Ten achievements — consistent with the site's `achievements-guide`.

No invented mechanic, boss, item, or system. The page explicitly warns against unsupported "dozens of hours" and "NG+" claims.

## Residue

- Other-game name residue: none.
- Template-description residue: none.
- Fake studio/publisher residue: none.

## Link integrity

- `related:` 6 guides all exist (after-night-13, endings, achievements, endless-mode, story-walkthrough, beginner).
- Body links (achievements, endings, after-night-13, story-walkthrough) all exist.

## Infrastructure

- `seo-check.mjs --site shiftatmidnightwiki` → exit 0, ERROR 0 (77 WARN, pre-existing/deferred).
- `seo-check.mjs --site shiftatmidnightwiki --live` → exit 0, ERROR 0 (87 WARN, pre-existing/deferred).
- `check-ad-slots.mjs shiftatmidnightwiki` → PASS.
- Live verify: `/guides/how-long-to-beat-guide` HTTP 200, title rendered, present in sitemap (checked via `dig @1.1.1.1` + `curl --resolve`, not bare fetch).

## Ambiguity flagged (not a blocker)

The production alias could not be confirmed by `deploy-wiki-site.sh` ("alias → 未知"). Independently verified: the live host serves the new page with HTTP 200 and the sitemap lists it, so the alias points at this deploy.
