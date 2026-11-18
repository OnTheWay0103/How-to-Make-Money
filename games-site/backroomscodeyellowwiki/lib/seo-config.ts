export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Backrooms: Code Yellow Wiki',
  shortName: 'Backrooms: Code Yellow Wiki',
  description: 'Unofficial Backrooms: Code Yellow wiki - co-op guides, entity counters, task and funding explainers, and FAQs for the 1-6 player Early Access horror game.',
  url: 'https://backroomscodeyellowwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-3SPELMGGSS',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
