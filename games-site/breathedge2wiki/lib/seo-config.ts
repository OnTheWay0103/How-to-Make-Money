export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Breathedge 2 Wiki',
  shortName: 'Breathedge 2 Wiki',
  description: 'Unofficial Breathedge 2 wiki — beginner guides, crafting and resource maps, ship upgrades, boss and exploration tips plus FAQs for the Early Access space survival game.',
  url: 'https://breathedge2wiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-3GEDD6ZYH1',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
