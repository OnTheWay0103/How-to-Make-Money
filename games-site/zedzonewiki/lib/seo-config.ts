export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'ZED ZONE Wiki',
  shortName: 'ZED ZONE Wiki',
  description: 'Unofficial ZED ZONE wiki and guide hub — beginner guides, survival, base building, weapons, co-op, console commands, and release facts for the 1.0 sandbox.',
  url: 'https://zedzonewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-9TPQ670WF5',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
