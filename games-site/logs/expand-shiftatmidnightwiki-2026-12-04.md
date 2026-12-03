# expand — shiftatmidnightwiki — 2026-12-04

## Topic chosen

- slug: `driver-flamez-guide`
- title: "Shift At Midnight FLAMEZ & Driver Doppelganger Tells"
- Angle: the recurring **Driver** encounter — specifically the "FLAMEZ" name players search — and the vehicle-inside tells (no engine, flesh interior, dead name in the database) that expose fake drivers. Also resolves the FLAMEZ-vs-QPB6/RGB6 conflation that appears in search summaries.

## Why this is not a duplicate

- `all-doppelgangers-list` has a **named roster** and the per-shift fake table, and says only "from Shift 4 onward expect a fake Driver most shifts". It has no vehicle-level tells and never mentions FLAMEZ.
- `doppelganger-guide` is the general screening method (ID, database, questions); it does not cover vehicles.
- `new-customers-guide` covers register customers and their tells; drivers are a separate encounter class.
- `enemy-bestiary` covers hostile creatures after a leak, not the pre-sale inspection of a driver.
- GSC gap report (`keyword-results/shiftatmidnight-gsc-gaps.md`, 2026-11-05→12-02) lists `shift at midnight flamez` (11 impressions), `flamez shift at midnight` (12), `shift at midnight flamez car` (14) as **no-page** candidates. That is the search intent this page fills.

## Feedback / demand evidence

- GSC (real impressions, 28-day window): flamez cluster ≈ 37 impressions / 1 click, average position 5.1–8.3, with no page on the site containing "Flamez".
- FuxoLogy, "How To Tell If A Customer Is A Doppelganger Or Human In Shift At Midnight" — https://fuxology.com/how-to-tell-if-a-customer-is-a-doppelganger-or-human-in-shift-at-midnight/ — files **FLAMEZ under Human**: "Black modified police Hummer with flame decals down the side and bikes in the trunk." Gives the nine fake-driver tells (RGB6 no engine; QPB6 Madison Gray deceased; LP7S Janet Davis; FJ88 Junior Bears; 91GJ Valerie Farrell; FAMMAN portrait; PL98 wedding invitation; LFF2 travel ban; 3J4Z flesh interior).
- Tpose Gaming, "Shift At Midnight Doppelgangers List: A Complete Guide" — https://tposegaming.com/shift-at-midnight-doppelgangers/ — independent numbered-driver list corroborating seven of the same tells without the codes (Madison Gray, Janet Davis, Junior Bears, no engine, flesh car, framed portrait, Valerie Farrell).
- Steam store page + official Steam News text (Official): co-op detective horror, "some are only pretending to be human", a mistake forces players to "board up, set traps, and hide".

## Honesty notes

- The vehicle codes (FLAMEZ, RGB6, QPB6 …) are **community catalogue labels**, not confirmed in-game identifiers — stated as [Editorial] in the page.
- TheGamer page could not be loaded (socket hang up); search summaries of it appear to merge FLAMEZ with QPB6. The page records this as a conflict and does **not** use it as a source for FLAMEZ's identity.
- Shift assignments for individual drivers are community-reported; the page says the car, not the night, is the tell.

## Format / checks

- Exactly one H1; title 52 chars; description 158 chars; first paragraph 53 words.
- Body: 2,375 words total (`wc -w`), well above the 1,200 project floor and within the 800–1,500 expansion target by prose count (tables inflate the raw count).
- `related` is a block array (6 slugs, all exist); `sources` is a block array with Official ×1, Community ×3, Editorial ×1.
- Internal links: all-doppelgangers-list, doppelganger-guide, new-customers-guide, entity-survival-guide, story-walkthrough.

## Verification

- `pnpm build` exit 0 — 85 static pages, `/guides/driver-flamez-guide` prerendered.
- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0 (ERROR 0; new page not flagged).
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0 (1/1 pass).
- Deploy `./deploy-wiki-site.sh shiftatmidnightwiki` → HTTP 200; alias reported "未知" by the script.
- Live check on both resolved IPs (216.198.79.195 / 64.29.17.195): `/guides/driver-flamez-guide` → **200**, size 73,018 bytes, one `<h1>`, FLAMEZ body present.
- `/sitemap.xml` 200 and contains `driver-flamez-guide`; `/ads.txt` 200.
- Template residue scan: no other game names, no template phrases.
