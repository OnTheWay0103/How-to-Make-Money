export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Football Life Simulator Wiki',
  shortName: 'Football Life Simulator Wiki',
  description: 'Unofficial Football Life Simulator wiki — career and money guides, training tips, city and lifestyle systems, best choices plus FAQs for the football life sim.',
  url: 'https://footballlifesimulatorwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-YT371BGHRJ',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
