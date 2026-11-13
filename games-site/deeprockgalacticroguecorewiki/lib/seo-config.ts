export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Deep Rock Galactic: Rogue Core Wiki',
  shortName: 'Deep Rock Galactic: Rogue Core Wiki',
  description: 'Unofficial Deep Rock Galactic: Rogue Core wiki and guide hub — beginner guides, tier lists, boss strategies, and FAQs for Deep Rock Galactic: Rogue Core, updated as patches land.',
  url: 'https://deeprockgalacticroguecorewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-GXH2B3J0RP',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
