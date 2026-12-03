export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Arkheron Wiki",
  shortName: "Arkheron Wiki",
  description: "Arkheron wiki: tier lists, best Eternals and builds, Relic sets, game modes and beginner guides for Bonfire Studios' team PvP game.",
  url: "https://arkheronwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-VKMMK66YDV',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
