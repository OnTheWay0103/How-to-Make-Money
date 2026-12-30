export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Abyssal Lapidary Wiki",
  shortName: "Abyssal Lapidary Wiki",
  description: "Unofficial Abyssal Lapidary wiki and guide hub — ores and gems, gem cuts, licences, steles, merchants, crafting blueprints and endings, updated as patches land.",
  url: "https://abyssallapidarywiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-LDGE1XRZZF',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
