export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Horses of Hoofprint Bay Wiki",
  shortName: "Horses of Hoofprint Bay Wiki",
  description: "Unofficial Horses of Hoofprint Bay wiki and guide hub — beginner, money, breeding, traits, coats, upgrades and achievements guides, updated as patches land.",
  url: "https://horsesofhoofprintbaywiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-6JW0V4Y8RC',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
