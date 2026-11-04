export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Silica Wiki',
  shortName: 'Silica Wiki',
  description: 'Unofficial Silica game wiki: beginner guides, Sol, Centauri and Alien faction breakdowns, units, the 1.0 campaign, crossplay FAQ and patch notes.',
  url: 'https://silicagamewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-1Q0PM6HH8B',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
