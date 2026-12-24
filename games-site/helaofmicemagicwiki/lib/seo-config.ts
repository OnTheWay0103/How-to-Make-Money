export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Hela: of Mice & Magic Wiki",
  shortName: "Hela: of Mice & Magic Wiki",
  description: "Unofficial Hela: of Mice & Magic wiki: beginner guide, co-op and crossplay, Froggy abilities, brewing, achievements and patch 1.3.1 notes from official sources.",
  url: "https://helaofmicemagicwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-M5PT98QPF4',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
