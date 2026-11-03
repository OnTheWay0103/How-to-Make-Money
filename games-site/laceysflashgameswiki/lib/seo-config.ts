export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Lacey's Flash Games Wiki",
  shortName: "Lacey's Flash Games Wiki",
  description: "Unofficial Lacey's Flash Games wiki: ARG clues, beginner tips, a full walkthrough with all endings, character profiles, and every minigame explained.",
  url: 'https://laceysflashgameswiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-TPS5ZGGW8Y',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
