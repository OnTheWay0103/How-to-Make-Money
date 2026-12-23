# A Game About Digging A Hole Together Wiki

Unofficial wiki and guide hub for **A Game About Digging A Hole Together**, developed by Mi'pu'mi Games GmbH and published by rokaplay Select / Shochiku.

- Live site: https://agameaboutdiggingaholetogetherwiki.vercel.app
- Steam: https://store.steampowered.com/app/4018610/
- Release date: 2026-12-04

## Development

```bash
pnpm install
pnpm dev
```

Build:

```bash
pnpm build
```

## Content

Guides live in `content/guides/*.md` with YAML frontmatter. `related` must be a block YAML list,
and each guide needs at least two `sources`, including one with `tier: "Official"`.
See `docs/STRATEGY-内容生产.md` for the page matrix and writing spec.

## Configuration

- Site metadata: `lib/seo-config.ts` (GA4 id empty until the property exists)
- Ad slots: `lib/adsterra-zones.ts` — injected by `scripts/adsterra-sync.mjs`, never edited by hand

## Notes

Unofficial fan project, not affiliated with Mi'pu'mi Games GmbH / rokaplay Select / Shochiku.
Unconfirmed mechanics are labelled in the guides rather than presented as fact.
