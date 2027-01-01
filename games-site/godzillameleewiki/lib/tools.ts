import type { InteractiveToolConfig } from '@/components/InteractiveTool';

/**
 * 内嵌交互工具的数据配置（2027-01-02 试点 → 迁移到模板 InteractiveTool）。
 * key = guide slug（页面里 TOOLS[slug] 存在才渲染工具）。
 * 数据来自本站 tier-list-guide 的 S/A/B/C 档位与 all-characters-guide 的
 * 「Roster at a Glance」/「Choosing a Main Without Guessing」表；不新增数值、不编造 frame data。
 */
export const TOOLS: Record<string, InteractiveToolConfig> = {
  'tier-list-guide': {
    kicker: 'Interactive tool',
    heading: 'Which Kaiju Should You Play?',
    intro:
      'Pick the question you want to answer each round to get a short list from this guide\'s tier ranking and roster table — then browse all 12 by tier. A starting-point picker, not a damage calculator or frame-data source.',
    chooserLabel: '1. What question do you want answered?',
    options: [
      {
        key: 'get-in',
        label: '"How do I get in?"',
        summary: 'Close pressure / hit-and-run / counter — kits built to reach and punish.',
        picks: [
          { name: 'Gigan', badge: 'A', detail: 'Rushdown — best at close pressure; weakness: energy attacks, Laser Eye.' },
          { name: 'Megalon', badge: 'B', detail: 'Hit-and-run — best at evasion, pop-ups; weakness: below-average defence.' },
          { name: 'Anguirus', badge: 'S', detail: 'Counter — best at defence that damages; weakness: no range, low power.' },
        ],
        links: [
          { href: '/guides/all-characters-guide', label: 'All 12 kaiju & playstyles →' },
          { href: '/guides/combat-mechanics-guide', label: 'Combat mechanics →' },
        ],
      },
      {
        key: 'keep-out',
        label: '"How do I keep them out?"',
        summary: 'Zoners and a ranged grappler — decide the range the fight happens at.',
        picks: [
          { name: 'King Ghidorah', badge: 'S', detail: 'Zoner — best at space control; weakness: melee.' },
          { name: 'Mechagodzilla (Showa)', badge: 'A', detail: 'Zoner/bruiser — best at ranged arsenal; weakness: dry bar = weak melee.' },
          { name: 'Mecha-King Ghidorah', badge: 'A', detail: 'Ranged grappler — best at anti-zoner control; weakness: slow, energy-dependent.' },
        ],
        links: [
          { href: '/guides/all-characters-guide', label: 'All 12 kaiju & playstyles →' },
          { href: '/guides/combat-mechanics-guide', label: 'Combat mechanics →' },
        ],
      },
      {
        key: 'win-exchange',
        label: '"How do I win one exchange?"',
        summary: 'One big hit or one clean read ends the round.',
        picks: [
          { name: 'Destoroyah', badge: 'B', detail: 'Bruiser — best at unblockable damage; weakness: speed.' },
          { name: 'Rodan', badge: 'B', detail: 'Speed — best at mobility; weakness: worst defence in the game.' },
          { name: 'Orga', badge: 'B', detail: 'Grappler — best at grab range; weakness: getting into range.' },
        ],
        links: [
          { href: '/guides/all-characters-guide', label: 'All 12 kaiju & playstyles →' },
          { href: '/guides/combat-mechanics-guide', label: 'Combat mechanics →' },
        ],
      },
      {
        key: 'learn',
        label: '"How do I not lose before I learn?"',
        summary: 'Highest floor / flexible — forgiving while you learn the matchups.',
        picks: [
          { name: 'Heisei Godzilla', badge: 'S', detail: 'All-rounder — best at starting out, spacing; weakness: slow projectiles.' },
          { name: 'Kiryu', badge: 'A', detail: 'Weapons platform — best at versatility; weakness: energy cost.' },
        ],
        links: [
          { href: '/guides/all-characters-guide', label: 'All 12 kaiju & playstyles →' },
          { href: '/guides/unlock-all-monsters-guide', label: 'Unlock order →' },
        ],
      },
    ],
    table: {
      label: '2. Browse the roster by tier',
      filterColumn: 'tier',
      filters: [
        { value: '', label: 'All 12' },
        { value: 'S', label: 'Tier S' },
        { value: 'A', label: 'Tier A' },
        { value: 'B', label: 'Tier B' },
        { value: 'C', label: 'Tier C' },
      ],
      columns: [
        { key: 'tier', label: 'Tier', badge: true },
        { key: 'kaiju', label: 'Kaiju' },
        { key: 'archetype', label: 'Archetype' },
        { key: 'bestAt', label: 'Best at' },
        { key: 'weakness', label: 'Main weakness' },
      ],
      badgeStyles: {
        S: 'border-purple-400/50 bg-purple-400/10 text-purple-300',
        A: 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300',
        B: 'border-sky-400/50 bg-sky-400/10 text-sky-300',
        C: 'border-gray-500/50 bg-gray-500/10 text-gray-300',
      },
      rows: [
        { tier: 'S', kaiju: 'King Ghidorah', archetype: 'Zoner', bestAt: 'Space control', weakness: 'Melee' },
        { tier: 'S', kaiju: 'Anguirus', archetype: 'Counter', bestAt: 'Defence that damages', weakness: 'No range, low power' },
        { tier: 'S', kaiju: 'Heisei Godzilla', archetype: 'All-rounder', bestAt: 'Starting out, spacing', weakness: 'Slow projectiles' },
        { tier: 'A', kaiju: 'Kiryu', archetype: 'Weapons platform', bestAt: 'Versatility', weakness: 'Energy cost' },
        { tier: 'A', kaiju: 'Mecha-King Ghidorah', archetype: 'Ranged grappler', bestAt: 'Anti-zoner control', weakness: 'Slow, energy-dependent' },
        { tier: 'A', kaiju: 'Gigan', archetype: 'Rushdown', bestAt: 'Close pressure', weakness: 'Energy attacks, Laser Eye' },
        { tier: 'A', kaiju: 'Mechagodzilla (Showa)', archetype: 'Zoner/bruiser', bestAt: 'Ranged arsenal', weakness: 'Dry bar = weak melee' },
        { tier: 'B', kaiju: 'Orga', archetype: 'Grappler', bestAt: 'Grab range', weakness: 'Getting into range' },
        { tier: 'B', kaiju: 'Megalon', archetype: 'Hit-and-run', bestAt: 'Evasion, pop-ups', weakness: 'Below-average defence' },
        { tier: 'B', kaiju: 'Destoroyah', archetype: 'Bruiser', bestAt: 'Unblockable damage', weakness: 'Speed' },
        { tier: 'B', kaiju: 'Rodan', archetype: 'Speed', bestAt: 'Mobility', weakness: 'Worst defence in the game' },
        { tier: 'C', kaiju: 'Godzilla 2000', archetype: 'Fast all-rounder', bestAt: 'Tempo', weakness: 'Less power, more fragile' },
      ],
    },
    links: [
      { href: '/guides/all-characters-guide', label: 'All 12 kaiju & playstyles →' },
      { href: '/guides/unlock-all-monsters-guide', label: 'Unlock order →' },
      { href: '/guides/tier-list-guide', label: 'Full tier list →' },
    ],
  },
};
