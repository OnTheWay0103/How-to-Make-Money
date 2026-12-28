export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Motocross The Game Wiki",
  shortName: "Motocross The Game Wiki",
  description: "Unofficial Motocross The Game wiki and guide hub — beginner guides, physics update notes, settings, tips and FAQs for Motocross The Game, updated as patches land.",
  url: "https://motocrossthegamewiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-QPMLYXZ0VS',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
