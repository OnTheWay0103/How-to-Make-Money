'use client';

import { useState } from 'react';
import Link from 'next/link';

/**
 * Kaiju Picker — interactive picker embedded in /guides/tier-list-guide.
 *
 * 2027-01-02 试点：纯资讯页容易被 AI 摘要替代；交互工具（用户输入 → 结果）提供不同价值。
 * 数据全部来自本站 tier-list-guide 的档位（S/A/B/C）与 all-characters-guide 的
 * 「Roster at a Glance」表（archetype / best at / main weakness）以及
 * 「Choosing a Main Without Guessing」的问题 → 推荐；不新增数值、不编造 frame data。
 * 初始态（无交互）就渲染默认结果，保证 SSR/爬虫能读到完整 HTML。
 */

type Tier = 'S' | 'A' | 'B' | 'C';

interface Kaiju {
  name: string;
  tier: Tier;
  archetype: string;
  bestAt: string;
  weakness: string;
  slug?: string;
}

const KAIJU: Kaiju[] = [
  { name: 'King Ghidorah', tier: 'S', archetype: 'Zoner', bestAt: 'Space control', weakness: 'Melee' },
  { name: 'Anguirus', tier: 'S', archetype: 'Counter', bestAt: 'Defence that damages', weakness: 'No range, low power' },
  { name: 'Heisei Godzilla', tier: 'S', archetype: 'All-rounder', bestAt: 'Starting out, spacing', weakness: 'Slow projectiles' },
  { name: 'Kiryu', tier: 'A', archetype: 'Weapons platform', bestAt: 'Versatility', weakness: 'Energy cost' },
  { name: 'Mecha-King Ghidorah', tier: 'A', archetype: 'Ranged grappler', bestAt: 'Anti-zoner control', weakness: 'Slow, energy-dependent' },
  { name: 'Gigan', tier: 'A', archetype: 'Rushdown', bestAt: 'Close pressure', weakness: 'Energy attacks, Laser Eye' },
  { name: 'Mechagodzilla (Showa)', tier: 'A', archetype: 'Zoner/bruiser', bestAt: 'Ranged arsenal', weakness: 'Dry bar = weak melee' },
  { name: 'Orga', tier: 'B', archetype: 'Grappler', bestAt: 'Grab range', weakness: 'Getting into range' },
  { name: 'Megalon', tier: 'B', archetype: 'Hit-and-run', bestAt: 'Evasion, pop-ups', weakness: 'Below-average defence' },
  { name: 'Destoroyah', tier: 'B', archetype: 'Bruiser', bestAt: 'Unblockable damage', weakness: 'Speed' },
  { name: 'Rodan', tier: 'B', archetype: 'Speed', bestAt: 'Mobility', weakness: 'Worst defence in the game' },
  { name: 'Godzilla 2000', tier: 'C', archetype: 'Fast all-rounder', bestAt: 'Tempo', weakness: 'Less power, more fragile' },
];

interface QuestionPick {
  key: string;
  label: string;
  picks: string[];
  why: string;
}

const QUESTIONS: QuestionPick[] = [
  { key: 'get-in', label: '"How do I get in?"', picks: ['Gigan', 'Megalon', 'Anguirus'], why: 'Close pressure / hit-and-run / counter — kits built to reach and punish.' },
  { key: 'keep-out', label: '"How do I keep them out?"', picks: ['King Ghidorah', 'Mechagodzilla (Showa)', 'Mecha-King Ghidorah'], why: 'Zoners and a ranged grappler — decide the range the fight happens at.' },
  { key: 'win-exchange', label: '"How do I win one exchange?"', picks: ['Destoroyah', 'Rodan', 'Orga'], why: 'One big hit or one clean read ends the round.' },
  { key: 'learn', label: '"How do I not lose before I learn?"', picks: ['Heisei Godzilla', 'Kiryu'], why: 'Highest floor / flexible — forgiving while you learn the matchups.' },
];

const TIER_STYLE: Record<Tier, string> = {
  S: 'border-purple-400/50 bg-purple-400/10 text-purple-300',
  A: 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300',
  B: 'border-sky-400/50 bg-sky-400/10 text-sky-300',
  C: 'border-gray-500/50 bg-gray-500/10 text-gray-300',
};

export default function KaijuPicker() {
  const [question, setQuestion] = useState<string>('learn');
  const [tier, setTier] = useState<Tier | 'all'>('all');

  const q = QUESTIONS.find((x) => x.key === question) ?? QUESTIONS[3];
  const byName = (n: string) => KAIJU.find((k) => k.name === n);
  const list = KAIJU.filter((k) => tier === 'all' || k.tier === tier);

  return (
    <section
      aria-label="Interactive kaiju picker"
      className="not-prose my-10 rounded-xl border border-[#2a2a4e] bg-[#16162e]/60 p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-medium uppercase tracking-wider text-amber-400 bg-amber-400/10 rounded px-2 py-0.5">
          Interactive tool
        </span>
        <span className="text-xs text-gray-500">Pick by question, then browse the roster by tier</span>
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Which Kaiju Should You Play?</h2>
      <p className="text-sm text-gray-400 mb-5">
        Pick the question you want to answer each round to get a short list from this guide&apos;s tier
        ranking and roster table. It is a starting-point picker — not a damage calculator or frame-data
        source.
      </p>

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">1. What question do you want answered?</p>
        <div className="flex flex-wrap gap-2">
          {QUESTIONS.map((x) => (
            <button
              key={x.key}
              type="button"
              onClick={() => setQuestion(x.key)}
              aria-pressed={question === x.key}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                question === x.key
                  ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                  : 'border-[#2a2a4e] bg-[#101026] text-gray-300 hover:border-amber-400/50'
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-amber-400/40 bg-[#101026] p-4">
          <p className="text-xs uppercase tracking-wider text-amber-400 mb-2">Suggested picks</p>
          <ul className="space-y-2">
            {q.picks.map((n) => {
              const k = byName(n);
              if (!k) return null;
              return (
                <li key={n} className="flex flex-wrap items-baseline gap-2 text-sm">
                  <span className={`inline-block rounded border px-1.5 py-0.5 text-xs font-bold ${TIER_STYLE[k.tier]}`}>
                    {k.tier}
                  </span>
                  <span className="text-white font-medium">{k.name}</span>
                  <span className="text-gray-400">
                    {k.archetype} — best at {k.bestAt.toLowerCase()}; weakness: {k.weakness.toLowerCase()}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-gray-400 mt-3">{q.why}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <Link href="/guides/all-characters-guide" className="text-amber-400 hover:underline">
              All 12 kaiju &amp; playstyles →
            </Link>
            <Link href="/guides/unlock-all-monsters-guide" className="text-amber-400 hover:underline">
              Unlock order →
            </Link>
            <Link href="/guides/tier-list-guide" className="text-amber-400 hover:underline">
              Full tier list →
            </Link>
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">2. Browse the roster by tier</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {(['all', 'S', 'A', 'B', 'C'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              aria-pressed={tier === t}
              className={`rounded-lg border px-3 py-1 text-sm transition-colors ${
                tier === t
                  ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                  : 'border-[#2a2a4e] bg-[#101026] text-gray-300 hover:border-amber-400/50'
              }`}
            >
              {t === 'all' ? 'All 12' : `Tier ${t}`}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto rounded-lg border border-[#2a2a4e]">
          <table className="w-full text-sm">
            <thead className="bg-[#1c1c3a] text-gray-300">
              <tr>
                <th className="text-left px-3 py-2 font-medium">Tier</th>
                <th className="text-left px-3 py-2 font-medium">Kaiju</th>
                <th className="text-left px-3 py-2 font-medium">Archetype</th>
                <th className="text-left px-3 py-2 font-medium">Best at</th>
                <th className="text-left px-3 py-2 font-medium">Main weakness</th>
              </tr>
            </thead>
            <tbody>
              {list.map((k) => (
                <tr key={k.name} className="border-t border-[#2a2a4e] text-gray-300">
                  <td className="px-3 py-2">
                    <span className={`inline-block rounded border px-1.5 py-0.5 text-xs font-bold ${TIER_STYLE[k.tier]}`}>
                      {k.tier}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-white">{k.name}</td>
                  <td className="px-3 py-2">{k.archetype}</td>
                  <td className="px-3 py-2">{k.bestAt}</td>
                  <td className="px-3 py-2">{k.weakness}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
