export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Professor Layton and the New World of Steam Wiki",
  shortName: "Professor Layton and the New World of Steam Wiki",
  description: "Unofficial Professor Layton and the New World of Steam wiki: beginner tips, puzzle system explainers, daily puzzles, minigames, and FAQ.",
  url: "https://professorlaytonandthenewworldofsteamwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-924DTQTXPG',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
