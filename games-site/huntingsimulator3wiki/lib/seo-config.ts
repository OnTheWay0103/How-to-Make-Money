export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Hunting Simulator 3 Wiki",
  shortName: "Hunting Simulator 3 Wiki",
  description: "Unofficial Hunting Simulator 3 wiki and guide hub — beginner guides, tier lists, boss strategies, and FAQs for Hunting Simulator 3, updated as patches land.",
  url: "https://huntingsimulator3wiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-7XSRGYHKN6',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
