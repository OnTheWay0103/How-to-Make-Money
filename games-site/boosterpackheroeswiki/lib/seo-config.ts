export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Booster Pack Heroes Wiki",
  shortName: "Booster Pack Heroes Wiki",
  description: "Unofficial Booster Pack Heroes wiki and guide hub — relic tier lists, best builds, boss and chapter walkthroughs, achievements, and FAQs for zup's incremental auto-battler.",
  url: "https://boosterpackheroeswiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-P7YSY33KVB',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
