export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: 'Castlevania: Belmont’s Curse Wiki',
  shortName: 'Castlevania: Belmont’s Curse Wiki',
  description: 'Unofficial Castlevania: Belmont’s Curse wiki — boss order, weapon and Arcana guides, map routes, tier lists and FAQs for Konami's Evil Empire Metroidvania.',
  url: 'https://castlevaniabelmontscursewiki.vercel.app',
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-3S49JSN1ZZ',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
