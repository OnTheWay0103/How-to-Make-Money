export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Tape to Tape Wiki',
  shortName: 'Tape to Tape Wiki',
  description: 'Tape to Tape 1.0 guides: score with one-timers, learn all 19 squads, the unlock system, talents, relics, achievements, bosses and the Golfers final match.',
  url: 'https://tapetotapewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-DN7ERBL2FF',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
