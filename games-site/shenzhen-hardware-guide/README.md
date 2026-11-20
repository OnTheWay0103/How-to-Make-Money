# Shenzhen Hardware Guide (first version)

Static HTML site, no build step. Deploy:

    cd ../games-sites-v2
    ./node_modules/.bin/wrangler deploy --config ../shenzhen-hardware-guide/wrangler.jsonc

Preview: https://shenzhenhardwareguide.guideforge.workers.dev

## Placeholders to replace before promoting
- `hello@shenzhenhardwareguide.com` — used on About / Privacy / Terms and in the booking form mailto. Register the domain and create the mailbox first.
- Prices ($299 / $599 / $2,499) are indicative and must be confirmed as your real rates.
- Booking form is mailto-only; swap for Calendly / Tally / a Worker endpoint when you have one.
- Canonicals and sitemap point at https://shenzhenhardwareguide.com (not yet purchased).
- GA4: G-XSE8QH3PB4 (property 565335732).

## Content provenance
Market facts: TravelChinaGuide, Shenzhen Futian Government (EN), Cathay Pacific, Digital Trends.
Rate benchmarks: China Sourcing Agents, GZY Elite listing, Eastbound Travel.
Checked 2026-11-21. Re-check floors/hours quarterly.
