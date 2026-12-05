export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Psycho-Sleuth Wiki",
  shortName: "Psycho-Sleuth Wiki",
  description: "Unofficial Psycho-Sleuth wiki — characters, cognitive disorders, chapter structure, endings, and beginner tips for the PHOSEPO mystery visual novel.",
  url: "https://psychosleuthwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-3EWFMPE4F5',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
