export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "LYSSA: Goddess of Rage Wiki",
  shortName: "LYSSA: Goddess of Rage Wiki",
  description: "Unofficial LYSSA: Goddess of Rage wiki and guide hub — codes, beginner guides, tier lists, boss strategies, and FAQs for LYSSA: Goddess of Rage, updated as patches land.",
  url: "https://lyssawiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-SK1BN9QF2X',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
