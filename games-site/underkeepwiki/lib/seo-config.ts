export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Underkeep Wiki",
  shortName: "Underkeep Wiki",
  description: "Unofficial Underkeep wiki — beginner guide, all seven classes, party builds, boss tactics, maps, and a sourced FAQ for Rake in Grass's dungeon crawler.",
  url: "https://underkeepwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-X5PZ576W5S',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
