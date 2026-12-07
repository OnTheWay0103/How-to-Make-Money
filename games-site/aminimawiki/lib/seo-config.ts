export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Am I Nima Wiki",
  shortName: "Am I Nima Wiki",
  description: "Unofficial Am I Nima guide hub: word recipes, all 11 endings, puzzle codes, memories, characters, and verified launch facts for HO! Games psychological horror.",
  url: "https://aminimawiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-806FY60H2W',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
