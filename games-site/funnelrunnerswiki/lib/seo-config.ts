export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Funnel Runners Wiki",
  shortName: "Funnel Runners Wiki",
  description: "Unofficial Funnel Runners wiki and guide hub — beginner tips, van repair steps, all maps, multiplayer co-op, all 53 achievements and patch notes.",
  url: "https://funnelrunnerswiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-P9F4DP7NJ8',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
