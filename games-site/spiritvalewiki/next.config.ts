import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 2026-12-01: AdSense 合规合并时删掉的页面补 301，避免高流量 URL 直接 404。
  // 规则：已被 GSC 收录/有曝光的 URL MUST NOT 直接删除；合并时保留原 URL 或 301 到最接近的现页。
  async redirects() {
    return [
      { source: '/guides/world-boss-guide', destination: '/guides/world-boss-chart', statusCode: 301 },
      { source: '/guides/pvp-guide', destination: '/guides/pvp-arena', statusCode: 301 },
      { source: '/guides/card-optimization', destination: '/guides/cards-guide', statusCode: 301 },
      { source: '/guides/enchanting-guide', destination: '/guides/advanced-artifacts-grimoires-guide', statusCode: 301 },
      { source: '/guides/market-flipping-guide', destination: '/guides/trading-market-guide', statusCode: 301 },
      { source: '/guides/guild-wars', destination: '/guides/guild-guide', statusCode: 301 },
      { source: '/guides/solo-leveling', destination: '/guides/leveling-guide', statusCode: 301 },
      { source: '/guides/best-leveling-spots', destination: '/guides/leveling-guide', statusCode: 301 },
      { source: '/guides/class-synergy', destination: '/guides/builds-guide', statusCode: 301 },
      { source: '/guides/weaver-guide', destination: '/guides/advanced-classes-guide', statusCode: 301 },
      { source: '/guides/weekly-reset-guide', destination: '/guides/daily-quests-guide', statusCode: 301 },
      { source: '/guides/solo-party-guide', destination: '/guides/party-composition', statusCode: 301 },
    ];
  },
};

export default nextConfig;
