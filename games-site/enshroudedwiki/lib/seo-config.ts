export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Enshrouded Wiki',
  shortName: 'Enshrouded Wiki',
  description: 'Unofficial Enshrouded wiki and guide hub — beginner guides, survival mechanics, base building, boss strategies and FAQs for Keen Games’ survival RPG.',
  url: 'https://enshroudedwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-YFCKE4Q4JP',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
