export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Saloon Simulator Wiki',
  shortName: 'Saloon Simulator Wiki',
  description: 'Unofficial Saloon Simulator wiki — beginner tips, money making, staff and room management, reputation, moonshine and patch notes for the western saloon sim.',
  url: 'https://saloonsimulatorwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-9Q3V58SVYV',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
