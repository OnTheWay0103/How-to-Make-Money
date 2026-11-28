export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Nekopara Sekai Connect Wiki",
  shortName: "Nekopara Sekai Connect Wiki",
  description: "Unofficial Nekopara Sekai Connect wiki — gift codes, reroll tips, tier lists, characters, team building and FAQs for the free-to-play Neko RPG, updated as patches land.",
  url: "https://nekoparasekaiconnectwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-LRG7PMLPWD',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
