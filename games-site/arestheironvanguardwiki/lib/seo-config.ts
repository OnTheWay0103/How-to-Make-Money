export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "ARES: The Iron Vanguard Wiki",
  shortName: "ARES: The Iron Vanguard Wiki",
  description: "Unofficial ARES: The Iron Vanguard wiki — classes, builds, Suit Change, codes, tier lists and progression guides from official sources, updated as patches land.",
  url: "https://arestheironvanguardwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-68RM60G2JD',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
