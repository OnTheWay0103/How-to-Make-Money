export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'VOID/BREAKER Wiki',
  shortName: 'VOID/BREAKER Wiki',
  description: 'Unofficial VOID/BREAKER wiki and guide hub — beginner walkthrough, weapon unlocks, boss strategies and FAQs for Stubby Games bullet-hell roguelite FPS.',
  url: 'https://voidbreakerwiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-DZW7V9PB1M',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
