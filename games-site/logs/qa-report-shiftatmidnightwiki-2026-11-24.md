# QA Report — shiftatmidnightwiki — 2026-11-24

> Mode: quick (this round's change only) | Scope: 1 site, 1 new guide
> New file: `shiftatmidnightwiki/content/guides/customers-walking-out-doppelgangers-guide.md`
> Result: ✅ PASS — 0 blockers (🔴). Two environment WARNs (🟡) recorded, no content defects.

## 1. Execution summary

| Item | Result |
|---|---|
| Build (`pnpm build`) | ✅ exit 0; `/guides/customers-walking-out-doppelgangers-guide` prerendered |
| Static frontmatter | ✅ title 51 chars, description 158 chars, exactly 1 H1, `related` block array |
| Guide linter (`lint-guides.mjs`) | ✅ 0 ERROR; new page has no length/H1 WARN |
| Local SEO (`seo-check.mjs --site`) | ✅ exit 0 (ERROR 0 / WARN 77 — existing pages only) |
| Live SEO (`seo-check.mjs --live --report`) | ✅ exit 0 (ERROR 0; L-DNS WARN — see §4) |
| Ad slots (`check-ad-slots.mjs`, non-live) | ✅ exit 0 |
| Live page HTTP | ✅ HTTP 200 on both resolved IPs |
| Live H1 / canonical / noindex | ✅ H1 = 1; canonical self; no noindex |
| Sitemap | ✅ contains exact URL `/guides/customers-walking-out-doppelgangers-guide` |

## 2. Fiction / fact verification

- Doppelganger, counter service, pump/driver checks, thieves, patience, Endless Mode are all sourced to the Steam store page (official), the 29 Jul 2026 and 1 Sep 2026 Steam changelogs (official), or named Reddit/Steam player threads (community).
- Every uncertain point is flagged: browsing-NPC rule is `[Community]`; Story Mode patience beyond the final Shift is `[Unconfirmed]`.
- No invented numbers, names, item stats, patch versions, or dates. No "we tested" claims; written as a researcher summarising documented reports.
- Quotes are copied from the fetched source text (store description, Steam changelog text, Reddit comments, Steam thread previews). The Steam "Steamdeck QoL" quote is marked truncated in the thread listing.

## 3. Consistency / structure

- Title: "Shift At Midnight: Do Customers Who Walk Out Count?" (51 chars)
- Description: 158 chars, unique, matches page intent.
- Body: ~1,330 words of prose + tables (1,598 total body words); first paragraph 52 words.
- Internal links (8, all existing slugs): doppelganger-guide, thieves-shoplifters-guide, beginner-guide, solo-guide, coop-strategy-guide, shop-rating-cleaning-guide, after-night-13-guide, serve-doppelgangers-money-guide.
- Sources: 9 entries, 3 `Official`, 5 `Community`, 1 `Editorial`.
- No template residue (residue check passed in deploy step 0b).

## 4. Warnings (🟡), non-blocking

1. **Live SEO DNS skip (L-DNS):** `seo-check.mjs --live` could not resolve `shiftatmidnightwiki.vercel.app` from the CLI's own dig and skipped the online layer. Manual live checks were run instead: HTTP 200 (both IPs 216.198.79.131 and 64.29.17.131), H1 = 1, title/description correct, canonical self, no noindex, sitemap contains the new URL, Adsterra `container-...` present in HTML. This is a host DNS limitation, not a site defect.
2. **Live ad-slot script:** `check-ad-slots.mjs --live` failed only on DNS resolution ("无法解析 shiftatmidnightwiki.vercel.app"). The non-live check exits 0, and the live HTML contains the Adsterra container id, so the ad slot renders on the new page.
3. Existing-site WARNs (28 title length, 28 description length, 17 under-1,200-word pages, 2 lead-length, 1 canonical, 1 internal-link) are pre-existing and out of scope; per 2026-10-29 decision, canonical and title/description length WARNs are not actioned.

## 5. Verdict

✅ **PASS.** Deploy-ready and deployed. No 🔴 blockers. The two 🟡 items are environment/DNS artifacts, not content or configuration faults.

## 6. Evidence commands

```
cd shiftatmidnightwiki && pnpm build                 # exit 0
node scripts/lint-guides.mjs shiftatmidnightwiki      # 0 ERROR
node scripts/seo-check.mjs --site shiftatmidnightwiki # exit 0, ERROR 0
node scripts/seo-check.mjs --site shiftatmidnightwiki --live \
  --report logs/seo-fix-shiftatmidnightwiki-2026-11-24.md   # exit 0, ERROR 0 (L-DNS)
node scripts/check-ad-slots.mjs shiftatmidnightwiki   # exit 0
curl --resolve shiftatmidnightwiki.vercel.app:443:<ip> \
  https://shiftatmidnightwiki.vercel.app/guides/customers-walking-out-doppelgangers-guide  # 200
```
