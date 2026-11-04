export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Airframe Ultra Wiki',
  shortName: 'Airframe Ultra Wiki',
  description: 'Airframe Ultra guides and reference: weapons and combat, airframe building, multiplayer, system requirements, release details, and the demo.',
  url: 'https://airframeultrawiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-G5W2TT8K98',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
