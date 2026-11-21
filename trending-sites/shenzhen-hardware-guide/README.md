# Shenzhen Hardware Guide (first version)

Static HTML site, no build step. Deploy (from the monorepo root):

    cd games-sites-v2
    ./node_modules/.bin/wrangler deploy --config ../trending-sites/shenzhen-hardware-guide/wrangler.jsonc

Preview: https://shenzhenhardwareguide.guideforge.workers.dev

## Placeholders to replace before promoting
- Contact email in the pages is currently `zhaoq8278@gmail.com`. Switch to `hello@...` once the domain mailbox exists.
- Prices ($299 / $599 / $2,499) are indicative and must be confirmed as your real rates.
- Booking form is mailto-only; swap for Calendly / Tally / a Worker endpoint when you have one.
- Canonicals and sitemap point at https://shenzhenhardwareguide.guideforge.workers.dev/.
- GA4: G-XSE8QH3PB4 (property 565335732).

## Content provenance
Market facts: TravelChinaGuide, Shenzhen Futian Government (EN), Cathay Pacific, Digital Trends.
Rate benchmarks: China Sourcing Agents, GZY Elite listing, Eastbound Travel.
Checked 2026-11-21. Re-check floors/hours quarterly.
