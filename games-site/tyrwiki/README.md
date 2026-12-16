# Tyr Wiki

Unofficial wiki and guide hub for **Tyr**, developed and published by Stoke Games.

- Live site: https://tyrwiki.vercel.app
- Steam: https://store.steampowered.com/app/2445260/
- Release date: 2026-09-02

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

Unofficial fan project, not affiliated with Stoke Games.
Unconfirmed mechanics are labelled in the guides rather than presented as fact.
