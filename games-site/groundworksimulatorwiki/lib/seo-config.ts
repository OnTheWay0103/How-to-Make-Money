export const defaultViewport = {
  width: 'device-width' as const,
  initialScale: 1,
  themeColor: '#0d1117',
};

export const SITE_CONFIG = {
  name: "Groundwork Simulator Wiki",
  shortName: "Groundwork Simulator Wiki",
  description: "Unofficial Groundwork Simulator wiki: gold-mining money routes, machines and attachments, washing and water, co-op, controls and the Early Access roadmap.",
  url: "https://groundworksimulatorwiki.vercel.app",
  ogImage: '/icon.png',
  locale: 'en_US',
  twitterHandle: '',
  // Fill in per site. Leave '' to render nothing.
  // GA4: create the property, then add the dashboard service account as a reader.
  googleAnalyticsId: 'G-815F21N072',
  // AdSense is paused project-wide (docs/STRATEGY-域名与部署.md §6) — leave ''.
  googleAdsenseId: '',
} as const;
