export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "PIT OF GOBLIN Wiki",
  shortName: "PIT OF GOBLIN Wiki",
  description: "Unofficial PIT OF GOBLIN wiki: beginner loop, enemies, magic, food values, shop upgrades, co-op and patch notes.",
  url: "https://pitofgoblinwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-P3P74TKDWV',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
