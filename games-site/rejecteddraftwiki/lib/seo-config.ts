export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Rejected Draft Wiki",
  shortName: "Rejected Draft Wiki",
  description: "Unofficial Rejected Draft wiki and guide hub: secret codes, beginner tips, redraw prestige, feat medals, automation and FAQs for the incremental autobattler.",
  url: "https://rejecteddraftwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-1VVZPPW2JW',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
