export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "MONOMOON Wiki",
  shortName: "MONOMOON Wiki",
  description: "MONOMOON is a combat-free 2D puzzle metroidvania (metroidbrainia) where you decode a lost language and navigate a moonlit pixel world.",
  url: "https://monomoonwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-R2VWQVZEYH',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
