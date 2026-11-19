export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Carnival Hunt Wiki',
  shortName: 'Carnival Hunt Wiki',
  description: 'Carnival Hunt is a 5v1 asymmetrical horror game: five wind-up Bunnies manage noisy keys to escape a twisting carnival while one player hunts as the Monster.',
  url: 'https://carnivalhuntwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-803RVT2F4W',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
