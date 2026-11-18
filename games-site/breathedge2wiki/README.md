# Breathedge 2 Wiki

Unofficial wiki and guide hub for **Breathedge 2**, developed by RedRuins Softworks and published by HypeTrain Digital.

- Live site: https://breathedge2wiki.vercel.app
- Steam: https://store.steampowered.com/app/2412960/
- Release date: 2026-08-31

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

Unofficial fan project, not affiliated with RedRuins Softworks / HypeTrain Digital.
Unconfirmed mechanics are labelled in the guides rather than presented as fact.
