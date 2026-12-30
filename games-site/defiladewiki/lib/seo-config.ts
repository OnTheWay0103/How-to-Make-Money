export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Defilade Wiki",
  shortName: "Defilade Wiki",
  description: "Unofficial Defilade wiki: beginner tips, soldier AI, modes, factions, units and patch notes for the Defilade early access RTS, updated after each patch.",
  url: "https://defiladewiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-5G5FJBF6NM',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
