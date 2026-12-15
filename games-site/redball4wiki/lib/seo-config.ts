export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Red Ball 4 Wiki",
  shortName: "Red Ball 4 Wiki",
  description: "Unofficial Red Ball 4 wiki and guide hub — level walkthroughs, boss strategies, achievement tips, and FAQs for the Steam release of Red Ball 4.",
  url: "https://redball4wiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-PP9NWV6NNX',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
