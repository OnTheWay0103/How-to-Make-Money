export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "PAYDAY: Aces High Wiki",
  shortName: "PAYDAY: Aces High Wiki",
  description: "Unofficial PAYDAY: Aces High wiki and VR co-op heist guide hub — the four Aces, weapons, heists, skills, and Quest/PC VR crossplay, with sources on every page.",
  url: "https://paydayaceshighwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-SXN9QZT1ZY',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
