export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "A Game About Digging A Hole Together Wiki",
  shortName: "A Game About Digging A Hole Together Wiki",
  description: "Unofficial A Game About Digging A Hole Together wiki: release, keys, upgrades, co-op crossplay, achievements and patch 1.0.4 notes, sourced from official pages.",
  url: "https://agameaboutdiggingaholetogetherwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-QRFHC88GW5',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
