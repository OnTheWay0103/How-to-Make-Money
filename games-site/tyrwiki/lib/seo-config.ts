export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Tyr Wiki",
  shortName: "Tyr Wiki",
  description: "Tyr wiki and guide hub for Stoke Games free-to-play tank shooter: tank builds, armor and penetration, spotting, tier list, ranked modes and update history.",
  url: "https://tyrwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-5PMJ8DBHND',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
