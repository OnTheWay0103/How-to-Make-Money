# Build Record — spiritcrossingwiki (2026-11-28)

## Game

| 项 | 值 |
|---|---|
| Game | Spirit Crossing |
| Steam appid | 2321960 |
| Developer / Publisher | Spry Fox / Spry Fox |
| Release | 2026-11-16 |
| Price | $29.99 USD / ¥68.00 CNY |
| Platforms | PC (Steam, Epic), Nintendo Switch, Nintendo Switch 2, iOS |
| Reviews at build | Very Positive, 527 user reviews |
| Genre line | cozy social MMO about rebuilding a storm-swept world of spirits with friends |
| Site | https://spiritcrossingwiki.vercel.app |
| GA4 | G-G18M96ZJ4Z (property 566118706, created by new-site.mjs) |
| Dashboard | registered |

## Pages

| Slug | Type | lint words | Sources |
|---|---|---:|---|
| beginner-guide | beginner | 2,020 | 5 Official + 1 Editorial |
| money-guide | boss-or-mechanic (economy) | 2,070 | 4 Official + 1 Editorial |
| multiplayer-guide | boss-or-mechanic (social) | 1,691 | 4 Official + 1 Editorial |
| customization-guide | boss-or-mechanic (appearance) | 1,677 | 5 Official + 1 Editorial |
| fluffalo-fishing-guide | boss-or-mechanic (fishing) | 1,642 | 5 Official + 1 Editorial |
| platforms-price-faq | faq | 1,645 | 6 Official + 1 Editorial |

Total 10,745 words (lint count). Static `/faq` filled with 12 verified Q&As; `/tier-list` filled with a 4-tier editorial priority list and 4 official sources (no fabricated power ranking).

## Gates

| Gate | Result |
|---|---|
| `pnpm build` | ✅ exit 0, 19 static pages |
| `lint-guides.mjs` | ✅ 0 ERROR / 6 WARN (length over 1,600 suggestion; pages intentionally long) |
| `check-site-residue.mjs` | ✅ exit 0 |
| `seo-check.mjs --site --live --report` | ✅ ERROR 0 / WARN 11, exit 0 |
| `check-dashboard-registry.mjs` | ✅ exit 0 |
| `check-ad-slots.mjs` | ❌ zones empty — human Adsterra codes not yet in 飞书 manual ledger; MUST NOT hand-edit zones |
| Deploy | ✅ one deploy, HTTP 200 |
| Live home / guide | 200 / 200; H1 count 1 on both |

## Deploy Notes

- Project created via Vercel REST API (`prj_EAD0fduoZXLk8zrx5CGS6GCU7yxJ`) because `vercel whoami` initially hung on `fetch failed`.
- CLI deploy used `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs` to pin `api.vercel.com` to `76.76.21.9` (known local DNS issue).
- Deployment URL: `https://spiritcrossingwiki-1hxrxzbil-zhaoq0103s-projects.vercel.app`; production alias verified by live content at `spiritcrossingwiki.vercel.app` (HTTP 200, correct titles/H1).
- `vercel inspect` could not report the alias; live fetch confirmed the correct site, so alias risk is low but not machine-verified.

## Open Items

1. **Adsterra codes (human):** fill `广告位1-SocialBar-code` and `广告位2-NativeBanner-code` for `spiritcrossingwiki` in 飞书「站点台账(人工)2026-11」. After the 20:00 sync, rerun `node scripts/check-ad-slots.mjs spiritcrossingwiki --live`.
2. **GSC:** manual ledger GSC column still human task; verification file already present.
3. **WARN accepted:** canonical on static pages (project-wide known gap, 2026-10-29 decision) and title/description length WARNs (same decision).
4. **Source gaps marked `[Unconfirmed]`:** name change, face/body re-edit, hair dye, personal fluffalo mount, bait, full fish list, iOS price, Steam Deck compatibility tier.
