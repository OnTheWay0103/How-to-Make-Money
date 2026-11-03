export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'SULFUR Wiki',
  shortName: 'SULFUR Wiki',
  description: 'SULFUR game guides: oils, scrolls, attachments, Town and Castle walkthroughs, the St. Lucia boss fight, beginner tips, and answers to common questions.',
  url: 'https://sulfurwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-DVGG1N5P6H',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
