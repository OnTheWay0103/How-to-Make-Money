# Quadrillion Carrots Wiki

Unofficial wiki and guide hub for **Quadrillion Carrots**, developed by TryMyGames and published by Own It Interactive.

- Live site: https://quadrillioncarrotswiki.vercel.app
- Steam: https://store.steampowered.com/app/5152560/
- Release date: 2026-12-03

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

Unofficial fan project, not affiliated with TryMyGames / Own It Interactive.
Unconfirmed mechanics are labelled in the guides rather than presented as fact.
