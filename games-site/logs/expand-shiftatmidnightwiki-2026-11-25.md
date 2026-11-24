# Expand — shiftatmidnightwiki — 2026-11-25

## Result
WROTE 1 guide: `music-box-location-guide` — "Shift At Midnight Music Box Location: How to Find It"

## Topic gate
- Problem: players cannot find the small Jack-in-the-box music box during an Entity hunt, miss the three-melody deadline, and get the Marionette spawned on them. Repeated across Reddit threads and a Steam discussion; search demand confirmed via Google Suggest (`where is the music box`, `cant find music box`, `music box location`, `jack in the box location`, `music box not spawning`).
- Uncovered check: 59 existing guides. `marionette-guide` covers the mechanic and the fight but gives no location/search guidance beyond "somewhere in your store". Grep for `find the music box` / `music box location` returns only that vague line. No slug or title covers the locating intent. New page scoped to finding/rewinding; fight links out to `marionette-guide`.

## Sources used (fetched 2026-11-25)
- Official: Steam announcement "6 PLAYER LOBBIES + FIXES" (2026-07-23) — "Made Jack in the box louder."
- Official: Steam announcement "15 CUSTOMERS + BUG FIXES" (2026-08-18) — "Added individual volume sliders for each player".
- Official: Steam store page app 3722330 — hunt/hide/traps context.
- Community: Reddit `1v5ijvq` (can't find the box; "rewind before the song goes off 3 times"), `1v4vrqu` (can't find it at all), `1v7oiqr` (music cue heard before spawn), `1v9ia5t` (3 replays, no box/no Marionette), `1vqdl56` (pain point is failing to find the box).
- Community: Steam discussion "Night 9 - Marionette First Appears" (2026-11-12) — box not rewound → Marionette.
- Community: top-rated Steam review quoting the in-game "DO NOT allow it to play 3 times" warning.

## Honest labelling
Shift 9 start, three-play count, rewind preventing spawn = Community (no official text states them). No official spawn table exists; fixed spawn points, audio direction, guaranteed spawn and rewind aggro are marked [Unconfirmed].

## Checks
- `pnpm install` → ok
- `pnpm build` → exit 0; `/guides/music-box-location-guide` prerendered
- `node scripts/lint-guides.mjs shiftatmidnightwiki` → 0 ERROR / 24 WARN (new page length WARN only)
- `node scripts/seo-check.mjs --site shiftatmidnightwiki` → exit 0, 0 ERROR / 77 WARN
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0
- Deploy via `deploy-wiki-site.sh` with DNS patch → deployment `https://shiftatmidnightwiki-e4ohjjzj7-zhaoq0103s-projects.vercel.app`; alias confirmation unknown from CLI
- Live `/guides/music-box-location-guide` → HTTP 200, H1=1, robots index/follow, canonical present, 2 ad containers, sitemap contains URL
- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki-2026-11-25.md` → exit 0, 0 ERROR / 87 WARN

## Frontmatter
- title 52 chars; description 154 chars; H1 1; related block array (8 existing slugs); body ~1,900 prose words.
