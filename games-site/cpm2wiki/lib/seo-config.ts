export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'CPM 2 Wiki',
  shortName: 'CPM 2 Wiki',
  description: 'Unofficial CPM 2 wiki — beginner tips, coin farming, engine swaps, tuning, car mods and maps for Car Parking Multiplayer 2, the open-world driving sim.',
  url: 'https://cpm2wiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-TTLLQTGDRJ',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
