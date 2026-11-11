export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'TCG Card Shop Simulator Wiki',
  shortName: 'TCG Card Shop Simulator Wiki',
  description: 'TCG Card Shop Simulator guides: 1.0 facts, money routes, grading, store layouts, Tetramon decks and the multiplayer answer, all sourced from Steam.',
  url: 'https://tcgcardshopsimulatorwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-BXDLZR61B2',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
