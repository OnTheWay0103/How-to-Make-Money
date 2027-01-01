'use client';

import { useState } from 'react';
import Link from 'next/link';

/**
 * Sephiria Build Selector — an interactive picker embedded in /guides/builds-guide.
 *
 * 2027-01-02 试点加：纯资讯页容易被 AI 摘要替代，交互工具（用户输入 → 结果）提供不同价值。
 * 数据全部来自 builds-guide.md 的「Quick Build Picks / The Six Weapon Styles / Core Build Archetypes /
 * The Skill Tree」几张表与 sephiria 专题 build 指南；不新增事实、不预测 DPS。
 * 初始态（无交互）也渲染默认选项，保证 SSR/爬虫能看到完整 HTML。
 */

type GoalKey =
  | 'survive'
  | 'boss'
  | 'fast-melee'
  | 'safe-ranged'
  | 'aoe-caster'
  | 'coop';

interface GoalPick {
  key: GoalKey;
  label: string;
  weapon: string;
  archetype: string;
  why: string;
  talent: 'Combat' | 'Resilience' | 'Utility';
  buildGuide: { slug: string; label: string };
  extra: string;
}

const GOALS: GoalPick[] = [
  {
    key: 'survive',
    label: 'I want survivability',
    weapon: 'Sword & Shield',
    archetype: 'Tanky Shield',
    why: 'Block, counter and outlast — the lowest-risk melee build.',
    talent: 'Resilience',
    buildGuide: { slug: 'sword-shield-build-guide', label: 'Sword & Shield build guide' },
    extra: 'Defense-focused artifacts; tablet priorities on mitigation.',
  },
  {
    key: 'boss',
    label: 'Big boss damage',
    weapon: 'Greatsword',
    archetype: 'Stagger Heavy',
    why: 'Heavy hits and stagger chains shut down bosses.',
    talent: 'Combat',
    buildGuide: { slug: 'greatsword-build-guide', label: 'Greatsword build guide' },
    extra: 'Stagger-boosting artifacts; heavy-hitting tablets.',
  },
  {
    key: 'fast-melee',
    label: 'Fast melee',
    weapon: 'Dagger or Katana',
    archetype: 'Glass Cannon Melee',
    why: 'Burst/crits (Dagger) or combo flow (Katana), high skill ceiling — zero margin for error.',
    talent: 'Combat',
    buildGuide: { slug: 'dagger-build-guide', label: 'Dagger build guide (Katana: katana-build-guide)' },
    extra: 'Damage artifacts; crit/attack-speed tablets.',
  },
  {
    key: 'safe-ranged',
    label: 'Safe ranged play',
    weapon: 'Crossbow',
    archetype: 'Safe Ranged',
    why: 'Kite from range and stay out of attack windows — the safest Hard Mode pick.',
    talent: 'Resilience',
    buildGuide: { slug: 'crossbow-build-guide', label: 'Crossbow build guide' },
    extra: 'Ranged damage artifacts; utility tablets. DOT route: Crossbow → Kagumede → Purple Jacket.',
  },
  {
    key: 'aoe-caster',
    label: 'AoE caster',
    weapon: 'Staff',
    archetype: 'Meteor Mage',
    why: 'Elemental spells and miracle burst on groups; the highest ceiling with the right tablets.',
    talent: 'Combat',
    buildGuide: { slug: 'staff-build-guide', label: 'Staff build guide' },
    extra: 'Magic artifacts; tablet stacking on spell power; cooldown talents for miracles.',
  },
  {
    key: 'coop',
    label: 'Co-op support',
    weapon: 'Sword & Shield + utility artifacts',
    archetype: 'Tank / Support (co-op)',
    why: 'Tank the front line while the team revives and resets; pair with a ranged DPS in co-op.',
    talent: 'Resilience',
    buildGuide: { slug: 'coop-guide', label: 'Co-op guide' },
    extra: 'In co-op cover two archetypes: a frontliner plus a ranged DPS (Crossbow or Staff).',
  },
];

interface WeaponRow {
  name: string;
  playstyle: string;
  risk: string;
  bestFor: string;
  slug: string;
}

const WEAPONS: WeaponRow[] = [
  { name: 'Sword & Shield', playstyle: 'Block, counter, outlast — balanced melee', risk: 'Low', bestFor: 'New players, survivability', slug: 'sword-shield-build-guide' },
  { name: 'Greatsword', playstyle: 'Slow, heavy hits with big payoff and stagger', risk: 'Medium-High', bestFor: 'Big single hits and stagger pressure', slug: 'greatsword-build-guide' },
  { name: 'Dagger', playstyle: 'Fast, combo-heavy close combat — burst and crits', risk: 'High', bestFor: 'Aggressive, high-skill play', slug: 'dagger-build-guide' },
  { name: 'Katana', playstyle: 'Combo flow and counterplay — mid melee', risk: 'Medium', bestFor: 'Rhythm-based combat', slug: 'katana-build-guide' },
  { name: 'Crossbow', playstyle: 'Ranged shots, kiting, sustained DPS', risk: 'Low-Medium', bestFor: 'Newer players, boss safety', slug: 'crossbow-build-guide' },
  { name: 'Staff', playstyle: 'Ranged casting, elemental damage, AoE', risk: 'Medium', bestFor: 'Safe distance play, AoE coverage', slug: 'staff-build-guide' },
];

export default function BuildSelector() {
  const [goal, setGoal] = useState<GoalKey>('survive');
  const [weapon, setWeapon] = useState<string>('Sword & Shield');
  const [hardMode, setHardMode] = useState(false);
  const [coop, setCoop] = useState(false);

  const pick = GOALS.find((g) => g.key === goal) ?? GOALS[0];
  const w = WEAPONS.find((x) => x.name === weapon) ?? WEAPONS[0];
  const talent = hardMode ? 'Resilience' : pick.talent;

  return (
    <section
      aria-label="Interactive Sephiria build selector"
      className="not-prose my-10 rounded-xl border border-[#2a2a5e] bg-[#1a1a3e]/60 p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-medium uppercase tracking-wider text-amber-400 bg-amber-400/10 rounded px-2 py-0.5">
          Interactive tool
        </span>
        <span className="text-xs text-gray-500">Pick your goal, get a build starting point</span>
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Sephiria Build Selector</h2>
      <p className="text-sm text-gray-400 mb-5">
        Choose what you want from a run (and your weapon), and this tool matches it to one of the build
        archetypes on this page. It is a starting-point picker based on this guide&apos;s tables — it does
        not calculate damage numbers.
      </p>

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">1. What do you want from a run?</p>
        <div className="flex flex-wrap gap-2">
          {GOALS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGoal(g.key)}
              aria-pressed={goal === g.key}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                goal === g.key
                  ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                  : 'border-[#2a2a5e] bg-[#12122e] text-gray-300 hover:border-amber-400/50'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">2. Or pick a weapon</p>
        <div className="flex flex-wrap gap-2">
          {WEAPONS.map((x) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setWeapon(x.name)}
              aria-pressed={weapon === x.name}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                weapon === x.name
                  ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                  : 'border-[#2a2a5e] bg-[#12122e] text-gray-300 hover:border-amber-400/50'
              }`}
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            checked={hardMode}
            onChange={(e) => setHardMode(e.target.checked)}
            className="accent-amber-400"
          />
          Hard Mode (no potions in boss fights)
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            checked={coop}
            onChange={(e) => setCoop(e.target.checked)}
            className="accent-amber-400"
          />
          Co-op (2–4 players)
        </label>
      </div>

      <div className="rounded-lg border border-amber-400/40 bg-[#12122e] p-4">
        <p className="text-xs uppercase tracking-wider text-amber-400 mb-2">Your starting point</p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div>
            <dt className="text-gray-500">Recommended weapon</dt>
            <dd className="text-white font-medium">{pick.weapon}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Build archetype</dt>
            <dd className="text-white font-medium">{pick.archetype}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Talent tree to lean on</dt>
            <dd className="text-white font-medium">
              {talent}
              {hardMode && pick.talent !== 'Resilience' ? ' (Hard Mode overrides)' : ''}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">Weapon you picked</dt>
            <dd className="text-white font-medium">
              {w.name} — {w.bestFor} · risk: {w.risk}
            </dd>
          </div>
        </dl>
        <p className="text-sm text-gray-400 mt-3">{pick.why}</p>
        <p className="text-sm text-gray-400 mt-1">{pick.extra}</p>
        {w.name !== pick.weapon.split(' or ')[0].split(' + ')[0] && (
          <p className="text-xs text-gray-500 mt-2">
            Note: your picked weapon ({w.name}) differs from this goal&apos;s usual pick ({pick.weapon}); the
            archetype above follows the goal — see the weapon row below for what {w.name} does best.
          </p>
        )}
        {coop && (
          <p className="text-sm text-amber-300/90 mt-2">
            Co-op: pair a frontliner (Sword &amp; Shield or Greatsword) with a ranged DPS (Crossbow or Staff);
            add an AoE Staff and a utility/support build instead of four DPS builds.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href={`/guides/${pick.buildGuide.slug}`} className="text-amber-400 hover:underline">
            {pick.buildGuide.label} →
          </Link>
          <Link href="/guides/coop-guide" className="text-amber-400 hover:underline">
            Co-op guide →
          </Link>
          <Link href="/guides/weapons-guide" className="text-amber-400 hover:underline">
            All weapons →
          </Link>
          <Link href="/guides/talents-guide" className="text-amber-400 hover:underline">
            Talent trees →
          </Link>
          <Link href={`/guides/${w.slug}`} className="text-amber-400 hover:underline">
            {w.name} build →
          </Link>
        </div>
      </div>
    </section>
  );
}
