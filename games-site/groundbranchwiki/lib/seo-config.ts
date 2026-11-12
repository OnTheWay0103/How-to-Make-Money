export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'GROUND BRANCH Wiki',
  shortName: 'GROUND BRANCH Wiki',
  description: 'GROUND BRANCH guides: mods, game modes, maps, weapons, settings and co-op answers for the tactical FPS by BlackFoot Studios.',
  url: 'https://groundbranchwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-7X6PPBDF8X',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
