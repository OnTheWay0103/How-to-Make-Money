export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Mud and Blood Wiki",
  shortName: "Mud and Blood Wiki",
  description: "Unofficial Mud and Blood wiki and guide hub: beginner tips, Classic, Campaign, Trench and Mazocore guides, ribbons, achievements and FAQs for Steam 1.0.",
  url: "https://mudandbloodwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-HTC3QL0R62',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
