export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "FreeStyle Football 2 Wiki",
  shortName: "FreeStyle Football 2 Wiki",
  description: "Unofficial FreeStyle Football 2 wiki: 5v5 characters, tier list, controls, ranked League, editions, achievements and FAQs, checked against official patch notes.",
  url: "https://freestylefootball2wiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-F0KB9CYLTR',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
