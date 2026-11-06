export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Lightyear Frontier Wiki',
  shortName: 'Lightyear Frontier Wiki',
  description: 'Unofficial Lightyear Frontier wiki and guide hub — beginner tips, multiplayer and crossplay help, crafting and mech upgrade guides for the co-op farming sim.',
  url: 'https://lightyearfrontierwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-3V1S57YXTH',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
