export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Godzilla: Destroy All Monsters Melee Remastered Wiki',
  shortName: 'Godzilla: Destroy All Monsters Melee Remastered Wiki',
  description: 'Unofficial wiki for Godzilla: Destroy All Monsters Melee Remastered: all 12 kaiju, unlock routes, combat mechanics, stages, and beginner guides.',
  url: 'https://godzillameleewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-BJP0BBNB7E',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
