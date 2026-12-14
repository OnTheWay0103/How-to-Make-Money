export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Hoop Land Wiki",
  shortName: "Hoop Land Wiki",
  description: "Unofficial Hoop Land wiki and guide hub — beginner guides, mode breakdowns, build tips, and FAQs for the Koality Game basketball sim, updated as patches land.",
  url: "https://hooplandwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-0PNPE10MX8',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
