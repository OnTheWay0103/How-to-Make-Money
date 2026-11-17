export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Killer Bean Wiki',
  shortName: 'Killer Bean Wiki',
  description: 'Unofficial Killer Bean wiki — beginner guides, weapon tier lists, boss strategies, builds and FAQs for the Early Access action roguelike, updated with patches.',
  url: 'https://killerbeanwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-244HLEHSGZ',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
