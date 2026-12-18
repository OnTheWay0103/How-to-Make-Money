export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Winx Club - Moonlight Quest Wiki",
  shortName: "Winx Club - Moonlight Quest Wiki",
  description: "Unofficial Winx Club: Moonlight Quest wiki and guide hub — beginner tips, all 8 regions, Trix boss fights, co-op multiplayer, minigames and patch notes.",
  url: "https://winxclubmoonlightquestwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-YSGC69H4BE',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
