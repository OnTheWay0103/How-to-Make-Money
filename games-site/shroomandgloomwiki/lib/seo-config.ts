export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Shroom and Gloom Wiki',
  shortName: 'Shroom and Gloom Wiki',
  description: 'Shroom and Gloom is a moody first-person roguelike double-deckbuilder by Team Lazerbeam. Fight, cook and eat your way through the Gloom.',
  url: 'https://shroomandgloomwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-48J7Y5NVTH',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
