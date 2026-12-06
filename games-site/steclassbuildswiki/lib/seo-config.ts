export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Starship Troopers: Extermination Wiki",
  shortName: "Starship Troopers: Extermination Wiki",
  description: "Starship Troopers: Extermination class builds for Guardian, Sniper, Medic and more — current-patch loadouts, weapon tier list and a six-class comparison table.",
  url: "https://steclassbuilds.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-BBFE41SJF5',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
