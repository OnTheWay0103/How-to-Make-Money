import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 2026-12-01: AdSense 合规合并时删掉的页面补 301，避免高流量 URL 直接 404。
  // 规则：已被 GSC 收录/有曝光的 URL MUST NOT 直接删除；合并时保留原 URL 或 301 到最接近的现页。
  async redirects() {
    return [
      { source: '/guides/relics-guide', destination: '/guides/artifacts-guide', statusCode: 301 },
      { source: '/guides/best-relic-combos', destination: '/guides/artifacts-guide', statusCode: 301 },
      { source: '/guides/weapons-tier-list', destination: '/tier-list', statusCode: 301 },
      { source: '/guides/updates-roadmap', destination: '/guides/patch-1-0-31-build-changes-guide', statusCode: 301 },
      { source: '/guides/infinite-mode-guide', destination: '/guides/endgame-guide', statusCode: 301 },
      { source: '/guides/gauntlet-mode', destination: '/guides/endgame-guide', statusCode: 301 },
      { source: '/guides/boss-rush-mode', destination: '/guides/endgame-guide', statusCode: 301 },
      { source: '/guides/endgame-challenges', destination: '/guides/endgame-guide', statusCode: 301 },
      { source: '/guides/daily-challenges', destination: '/guides/endgame-guide', statusCode: 301 },
      { source: '/guides/secret-bosses', destination: '/guides/boss-guide', statusCode: 301 },
      { source: '/guides/boss-progression-chart', destination: '/guides/boss-guide', statusCode: 301 },
      { source: '/guides/boss-weakness-chart', destination: '/guides/boss-guide', statusCode: 301 },
      { source: '/guides/blade-arts', destination: '/guides/combo-system-guide', statusCode: 301 },
      { source: '/guides/chapter-3-guide', destination: '/guides/chapter-guide', statusCode: 301 },
      { source: '/guides/new-game-plus', destination: '/guides/endgame-guide', statusCode: 301 },
      { source: '/guides/endgame-builds', destination: '/guides/builds-guide', statusCode: 301 },
      { source: '/guides/build-archetypes-chart', destination: '/guides/builds-guide', statusCode: 301 },
      { source: '/guides/best-starting-weapon', destination: '/guides/weapons-guide', statusCode: 301 },
      { source: '/guides/secret-endings', destination: '/guides/endgame-guide', statusCode: 301 },
    ];
  },
};

export default nextConfig;
