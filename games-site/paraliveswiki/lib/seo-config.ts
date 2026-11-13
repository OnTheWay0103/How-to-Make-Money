export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Paralives Wiki',
  shortName: 'Paralives Wiki',
  description: 'Unofficial Paralives wiki and guide hub — beginner guides, build mode tips, Live Mode mechanics, mod guides and FAQs for Paralives Studio’s life sim.',
  url: 'https://paraliveswiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-QRHZ0M5R9Q',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
