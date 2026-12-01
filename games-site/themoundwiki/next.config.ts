import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 2026-12-01: AdSense 合规合并时删掉的页面补 301，避免高流量 URL 直接 404。
  // 规则：已被 GSC 收录/有曝光的 URL MUST NOT 直接删除；合并时保留原 URL 或 301 到最接近的现页。
  async redirects() {
    return [
      { source: '/guides/enemy-guide', destination: '/guides/enemy-bestiary', statusCode: 301 },
      { source: '/guides/enemy-weakness-chart', destination: '/guides/boss-weakness-drops-chart', statusCode: 301 },
      { source: '/guides/combat-survival-mechanics', destination: '/guides/combat-survival-guide', statusCode: 301 },
      { source: '/guides/sanity-management', destination: '/guides/sanity-guide', statusCode: 301 },
      { source: '/guides/sanity-mechanics', destination: '/guides/sanity-guide', statusCode: 301 },
      { source: '/guides/extraction-zones', destination: '/guides/extraction-guide', statusCode: 301 },
      { source: '/guides/solo-survival-guide', destination: '/guides/solo-guide', statusCode: 301 },
      { source: '/guides/walkthrough-story-guide', destination: '/guides/walkthrough-guide', statusCode: 301 },
      { source: '/guides/contract-optimization', destination: '/guides/contracts-guide', statusCode: 301 },
      { source: '/guides/coop-multiplayer-guide', destination: '/guides/coop-strategy-guide', statusCode: 301 },
      { source: '/guides/crossplay-multiplayer', destination: '/guides/coop-strategy-guide', statusCode: 301 },
      { source: '/guides/team-roles', destination: '/guides/coop-strategy-guide', statusCode: 301 },
      { source: '/guides/team-communication', destination: '/guides/voice-chat-fix-guide', statusCode: 301 },
      { source: '/guides/squad-loadout-chart', destination: '/guides/loadout-guide', statusCode: 301 },
      { source: '/guides/best-weapons-gear-guide', destination: '/guides/weapons-guide', statusCode: 301 },
      { source: '/guides/ranged-weapons-guide', destination: '/guides/weapons-guide', statusCode: 301 },
      { source: '/guides/survival-loadouts', destination: '/guides/loadout-guide', statusCode: 301 },
      { source: '/guides/advanced-combat', destination: '/guides/combat-survival-guide', statusCode: 301 },
      { source: '/guides/character-build-chart', destination: '/guides/characters-classes', statusCode: 301 },
      { source: '/guides/environmental-hazards', destination: '/guides/maps-locations-guide', statusCode: 301 },
      { source: '/guides/speedrun-tips', destination: '/guides/walkthrough-guide', statusCode: 301 },
      { source: '/guides/demo-guide', destination: '/guides/beginner-guide', statusCode: 301 },
    ];
  },
};

export default nextConfig;
