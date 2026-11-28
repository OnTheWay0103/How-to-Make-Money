export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Spirit Crossing Wiki",
  shortName: "Spirit Crossing Wiki",
  description: "Unofficial Spirit Crossing wiki and guide hub — codes, beginner guides, tier lists, boss strategies, and FAQs for Spirit Crossing, updated as patches land.",
  url: "https://spiritcrossingwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-G18M96ZJ4Z',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
