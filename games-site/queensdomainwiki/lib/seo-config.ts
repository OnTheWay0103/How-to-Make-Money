export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Queen's Domain Wiki',
  shortName: 'Queen's Domain Wiki',
  description: 'Queen's Domain is a first-person action RPG by Freshly Baked Games. Explore Neasied Island, master stamina-based combat, and defeat Queen Siraatsu.',
  url: 'https://queensdomainwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-09Q43LD5XF',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
