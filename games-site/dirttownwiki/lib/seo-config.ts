export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Dirt Town Wiki",
  shortName: "Dirt Town Wiki",
  description: "Dirt Town is a physics-based heavy-machinery sandbox: dig, haul, grade and build roads across a persistent landscape with up to four players.",
  url: "https://dirttownwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-9S6HQHK4V9',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
