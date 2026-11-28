export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Pixel Gun 2 Wiki",
  shortName: "Pixel Gun 2 Wiki",
  description: "Pixel Gun 2 is a free-to-play 5v5 voxel shooter with fully destructible arenas, build-driven loadouts and cross-platform PC and mobile progression.",
  url: "https://pixelgun2wiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-0YTTQ03MJ2',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
