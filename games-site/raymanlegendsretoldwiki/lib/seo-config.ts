export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Rayman Legends Retold Wiki",
  shortName: "Rayman Legends Retold Wiki",
  description: "Rayman Legends Retold is a 3D reimagining of Rayman Legends, rebuilt on the Snowdrop engine with a new sixth realm, voiced cinematics, and revamped Kung Foot.",
  url: "https://raymanlegendsretoldwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-17R3HT6TF5',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
