export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Electoral Carnage Wiki',
  shortName: 'Electoral Carnage Wiki',
  description: 'Unofficial Electoral Carnage wiki — character list, tier list, controls, codes and beginner tips for Bomb Sequitur Games’ free-to-play presidential fighting game.',
  url: 'https://electoralcarnagewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-S2XPFPG1W5',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
