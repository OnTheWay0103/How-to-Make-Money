export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "STAGE TOUR Wiki",
  shortName: "STAGE TOUR Wiki",
  description: "Unofficial STAGE TOUR wiki and guide hub — release date, platforms, price and bundles, controller compatibility, drums, setlist, bandmates, crossplay and FAQs.",
  url: "https://stagetourwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-JMFJPJ9Q75',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
