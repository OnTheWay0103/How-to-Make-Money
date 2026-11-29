export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Foundation: Galactic Frontier Wiki",
  shortName: "Foundation: Galactic Frontier Wiki",
  description: "Unofficial Foundation: Galactic Frontier wiki and guide hub — codes, beginner guides, tier lists, boss strategies, and FAQs for Foundation: Galactic Frontier, updated as patches land.",
  url: "https://foundationgalacticfrontierwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-7SGRM7F6ZG',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
