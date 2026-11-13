export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: '9 Kings Wiki',
  shortName: '9 Kings Wiki',
  description: 'Unofficial 9 Kings wiki and guide hub — beginner guides, king and card tier lists, build strategies and FAQs for Sad Socket's roguelike kingdom builder.',
  url: 'https://9kingswiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-NM7WP2RDKY',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
