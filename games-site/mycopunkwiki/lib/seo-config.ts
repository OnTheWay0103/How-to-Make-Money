export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Mycopunk Wiki',
  shortName: 'Mycopunk Wiki',
  description: 'Unofficial Mycopunk wiki — beginner guides, weapon and build tier lists, co-op and crossplay answers, mission walkthroughs and FAQs, updated as patches land.',
  url: 'https://mycopunkwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-M7BZWLT4JL',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
