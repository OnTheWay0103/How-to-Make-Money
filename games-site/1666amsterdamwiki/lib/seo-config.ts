export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: '1666: Amsterdam Wiki',
  shortName: '1666: Amsterdam Wiki',
  description: 'A dark third-person action-adventure in 1666 Amsterdam: hunt The Originals by day as Noa the Collector, confront them under the moon at night, and switch to Aaron the cat to reach what Noa cannot.',
  url: 'https://1666amsterdamwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-G9D6YS7VZM',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
