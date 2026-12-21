export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Glory To The Heroes Wiki",
  shortName: "Glory To The Heroes Wiki",
  description: "Unofficial Glory To The Heroes wiki and guide hub — beginner guides, maps, game modes, weapons, settings, and FAQs for the Early Access mil-sim.",
  url: "https://glorytotheheroeswiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-JV5FTHSG13',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
