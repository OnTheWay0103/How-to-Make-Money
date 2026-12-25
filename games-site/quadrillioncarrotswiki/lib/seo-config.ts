export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Quadrillion Carrots Wiki",
  shortName: "Quadrillion Carrots Wiki",
  description: "Unofficial Quadrillion Carrots wiki: safe code solver, robot locations, upgrades, collectibles, Mandrakes, achievements and beginner tips for the carrot harvester.",
  url: "https://quadrillioncarrotswiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-2YGSJ2MRXB',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
