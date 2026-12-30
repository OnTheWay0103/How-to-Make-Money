export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Drunken Goddess Reflux Wiki",
  shortName: "Drunken Goddess Reflux Wiki",
  description: "Unofficial Drunken Goddess Reflux wiki and guide hub — beginner guides, tier lists, boss strategies, and FAQs for Drunken Goddess Reflux, updated as patches land.",
  url: "https://drunkengoddessrefluxwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-1KE20D7K5Z',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
