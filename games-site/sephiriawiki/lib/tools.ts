import type { InteractiveToolConfig } from '@/components/InteractiveTool';

/**
 * 内嵌交互工具的数据配置（2027-01-02 试点 → 2027-01-02 迁移到模板 InteractiveTool）。
 * key = guide slug（页面里 TOOLS[slug] 存在才渲染工具）。
 * 数据全部来自本站 builds-guide 的 Quick Build Picks / Six Weapon Styles / Core Build Archetypes /
 * The Skill Tree 表；不新增事实、不算伤害。
 */
export const TOOLS: Record<string, InteractiveToolConfig> = {
  'builds-guide': {
    kicker: 'Interactive tool',
    heading: 'Sephiria Build Selector',
    intro:
      'Pick what you want from a run — and toggle Hard Mode or co-op — to get a starting-point build from this guide\'s archetype tables. It is a picker, not a damage calculator.',
    chooserLabel: '1. What do you want from a run?',
    options: [
      {
        key: 'survive',
        label: 'I want survivability',
        facts: [
          { label: 'Recommended weapon', value: 'Sword & Shield' },
          { label: 'Build archetype', value: 'Tanky Shield' },
          { label: 'Talent tree to lean on', value: 'Resilience' },
        ],
        summary: 'Block, counter and outlast — the lowest-risk melee build.',
        notes: ['Defense-focused artifacts; tablet priorities on mitigation.'],
        links: [
          { href: '/guides/sword-shield-build-guide', label: 'Sword & Shield build guide →' },
          { href: '/guides/weapons-guide', label: 'All weapons →' },
          { href: '/guides/talents-guide', label: 'Talent trees →' },
        ],
      },
      {
        key: 'boss',
        label: 'Big boss damage',
        facts: [
          { label: 'Recommended weapon', value: 'Greatsword' },
          { label: 'Build archetype', value: 'Stagger Heavy' },
          { label: 'Talent tree to lean on', value: 'Combat' },
        ],
        summary: 'Heavy hits and stagger chains shut down bosses.',
        notes: ['Stagger-boosting artifacts; heavy-hitting tablets.'],
        links: [
          { href: '/guides/greatsword-build-guide', label: 'Greatsword build guide →' },
          { href: '/guides/weapons-guide', label: 'All weapons →' },
          { href: '/guides/talents-guide', label: 'Talent trees →' },
        ],
      },
      {
        key: 'fast-melee',
        label: 'Fast melee',
        facts: [
          { label: 'Recommended weapon', value: 'Dagger or Katana' },
          { label: 'Build archetype', value: 'Glass Cannon Melee' },
          { label: 'Talent tree to lean on', value: 'Combat' },
        ],
        summary: 'Burst/crits (Dagger) or combo flow (Katana), high skill ceiling — zero margin for error.',
        notes: ['Damage artifacts; crit/attack-speed tablets.'],
        links: [
          { href: '/guides/dagger-build-guide', label: 'Dagger build guide →' },
          { href: '/guides/katana-build-guide', label: 'Katana build guide →' },
          { href: '/guides/weapons-guide', label: 'All weapons →' },
        ],
      },
      {
        key: 'safe-ranged',
        label: 'Safe ranged play',
        facts: [
          { label: 'Recommended weapon', value: 'Crossbow' },
          { label: 'Build archetype', value: 'Safe Ranged' },
          { label: 'Talent tree to lean on', value: 'Resilience' },
        ],
        summary: 'Kite from range and stay out of attack windows — the safest Hard Mode pick.',
        notes: ['Ranged damage artifacts; utility tablets. DOT route: Crossbow → Kagumede → Purple Jacket.'],
        links: [
          { href: '/guides/crossbow-build-guide', label: 'Crossbow build guide →' },
          { href: '/guides/weapons-guide', label: 'All weapons →' },
          { href: '/guides/talents-guide', label: 'Talent trees →' },
        ],
      },
      {
        key: 'aoe-caster',
        label: 'AoE caster',
        facts: [
          { label: 'Recommended weapon', value: 'Staff' },
          { label: 'Build archetype', value: 'Meteor Mage' },
          { label: 'Talent tree to lean on', value: 'Combat' },
        ],
        summary: 'Elemental spells and miracle burst on groups; the highest ceiling with the right tablets.',
        notes: ['Magic artifacts; tablet stacking on spell power; cooldown talents for miracles.'],
        links: [
          { href: '/guides/staff-build-guide', label: 'Staff build guide →' },
          { href: '/guides/weapons-guide', label: 'All weapons →' },
          { href: '/guides/talents-guide', label: 'Talent trees →' },
        ],
      },
      {
        key: 'coop',
        label: 'Co-op support',
        facts: [
          { label: 'Recommended weapon', value: 'Sword & Shield + utility artifacts' },
          { label: 'Build archetype', value: 'Tank / Support (co-op)' },
          { label: 'Talent tree to lean on', value: 'Resilience' },
        ],
        summary: 'Tank the front line while the team revives and resets; pair with a ranged DPS in co-op.',
        notes: ['In co-op cover two archetypes: a frontliner plus a ranged DPS (Crossbow or Staff).'],
        links: [
          { href: '/guides/coop-guide', label: 'Co-op guide →' },
          { href: '/guides/weapons-guide', label: 'All weapons →' },
        ],
      },
    ],
    toggles: [
      {
        id: 'hard-mode',
        label: 'Hard Mode (no potions in boss fights)',
        note: 'Hard Mode overrides the talent tree to Resilience — defensive tools matter more than raw damage.',
      },
      {
        id: 'coop',
        label: 'Co-op (2–4 players)',
        note: 'Co-op: pair a frontliner (Sword & Shield or Greatsword) with a ranged DPS (Crossbow or Staff); add an AoE Staff and a utility/support build instead of four DPS builds.',
      },
    ],
    table: {
      label: '2. Browse the six weapon styles',
      filterColumn: 'risk',
      filters: [
        { value: '', label: 'All six' },
        { value: 'Low', label: 'Low' },
        { value: 'Low-Medium', label: 'Low-Medium' },
        { value: 'Medium', label: 'Medium' },
        { value: 'Medium-High', label: 'Medium-High' },
        { value: 'High', label: 'High' },
      ],
      columns: [
        { key: 'weapon', label: 'Weapon' },
        { key: 'playstyle', label: 'Playstyle' },
        { key: 'risk', label: 'Risk' },
        { key: 'bestFor', label: 'Best for' },
      ],
      rows: [
        { weapon: 'Sword & Shield', playstyle: 'Block, counter, outlast — balanced melee', risk: 'Low', bestFor: 'New players, survivability' },
        { weapon: 'Greatsword', playstyle: 'Slow, heavy hits with big payoff and stagger', risk: 'Medium-High', bestFor: 'Big single hits and stagger pressure' },
        { weapon: 'Dagger', playstyle: 'Fast, combo-heavy close combat — burst and crits', risk: 'High', bestFor: 'Aggressive, high-skill play' },
        { weapon: 'Katana', playstyle: 'Combo flow and counterplay — mid melee', risk: 'Medium', bestFor: 'Rhythm-based combat' },
        { weapon: 'Crossbow', playstyle: 'Ranged shots, kiting, sustained DPS', risk: 'Low-Medium', bestFor: 'Newer players, boss safety' },
        { weapon: 'Staff', playstyle: 'Ranged casting, elemental damage, AoE', risk: 'Medium', bestFor: 'Safe distance play, AoE coverage' },
      ],
    },
    links: [
      { href: '/guides/weapons-guide', label: 'Weapons guide →' },
      { href: '/guides/artifacts-guide', label: 'Artifacts guide →' },
      { href: '/guides/tier-list', label: 'Tier list →' },
    ],
  },
};
