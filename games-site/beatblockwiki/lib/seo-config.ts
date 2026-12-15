export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Beatblock Wiki",
  shortName: "Beatblock Wiki",
  description: "Unofficial Beatblock wiki and guide hub — release date and price, beginner tips, songs and atoms, all 41 achievements, level editor, Workshop and FAQ.",
  url: "https://beatblockwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-8VZSB35T8V',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
