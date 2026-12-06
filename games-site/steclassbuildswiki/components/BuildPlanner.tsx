'use client';

import { useMemo, useState } from 'react';

type ClassKey = 'Ranger' | 'Sniper' | 'Demolisher' | 'Guardian' | 'Engineer' | 'Medic';
type JobKey = 'Hold the asset' | 'Push the objective' | 'Support the squad' | 'Break enemy density';
type RangeKey = 'Close range' | 'Mid range' | 'Long range';

const CLASSES: Record<ClassKey, { role: string; priority: string; avoid: string; base: string }> = {
  Ranger: {
    role: 'General-purpose movement and routine work',
    priority: 'A primary that covers the range you actually fight at, plus a sidearm you can use while moving.',
    avoid: 'Wandering away from the objective because a distant lane looks busy.',
    base: 'Useful between the base, the objective and extraction; ping threats on the way.',
  },
  Sniper: {
    role: 'Sightline and priority-target control',
    priority: 'A long-range primary for the lane you watch, a close-range sidearm, and a way back to the squad.',
    avoid: 'An isolated perch with one exit; a Sniper who cannot reposition is a free kill.',
    base: 'Watch the approach to the wall or MHQ, not an empty lane behind it.',
  },
  Demolisher: {
    role: 'Explosive pressure against density',
    priority: 'An explosive tool for clusters or a priority target, plus a sidearm for the reload gaps.',
    avoid: 'Explosives that block allies or land on the squad’s own wall.',
    base: 'Relieve pressure on the hold; warn the team before using explosives near the base.',
  },
  Guardian: {
    role: 'Holding a defended position',
    priority: 'A primary you can keep firing under pressure, a sidearm for when the lane closes, and survival utility.',
    avoid: 'Defending the lane you prefer instead of the lane that threatens the asset.',
    base: 'Stand where the MHQ, ARC or survey point is actually exposed; move with the Engineer’s plan.',
  },
  Engineer: {
    role: 'Construction and repair',
    priority: 'Construction and repair tools, plus a weapon you can use while working.',
    avoid: 'Spending the shared ore on a pet project while the mission asset is exposed.',
    base: 'Build the wall, tower or ammo station the mission asks for, then repair it between phases.',
  },
  Medic: {
    role: 'Recovery and revives',
    priority: 'Your unlocked revive/recovery tool, a reliable sidearm, and cover or smoke that buys rescue time.',
    avoid: 'Reviving under fire or abandoning the only defended asset for a body in the open.',
    base: 'Keep the asset covered while you rescue; let the Guardian hold the lane.',
  },
};

const CLASS_META: Record<ClassKey, { symbol: string; short: string; color: string }> = {
  Ranger: { symbol: '➤', short: 'Move', color: '#22d3ee' },
  Sniper: { symbol: '◎', short: 'Sightline', color: '#a78bfa' },
  Demolisher: { symbol: '✹', short: 'Pressure', color: '#fb923c' },
  Guardian: { symbol: '▣', short: 'Hold', color: '#4ade80' },
  Engineer: { symbol: '⚒', short: 'Build', color: '#facc15' },
  Medic: { symbol: '✚', short: 'Recover', color: '#f472b6' },
};

const JOB_TIPS: Record<JobKey, string> = {
  'Hold the asset': 'Anchor the shortest path to the asset. A quiet lane is not the same as a safe lane.',
  'Push the objective': 'Move with the objective, not ahead of it. The squad still needs someone covering the asset.',
  'Support the squad': 'Stay close enough to help, far enough to survive. Support that dies first is not support.',
  'Break enemy density': 'Use explosives or control where they relieve pressure on the hold, not where they block allies.',
};

const RANGE_TIPS: Record<RangeKey, string> = {
  'Close range': 'Keep a sidearm or close-range option ready; do not rely on a long-range primary in a swarm.',
  'Mid range': 'The most flexible band: confirm your primary works at the distance the objective actually fights at.',
  'Long range': 'You need a fallback position and a way back; a long sightline with no exit is a trap.',
};

export default function BuildPlanner() {
  const [cls, setCls] = useState<ClassKey>('Guardian');
  const [job, setJob] = useState<JobKey>('Hold the asset');
  const [range, setRange] = useState<RangeKey>('Mid range');
  const [copied, setCopied] = useState(false);

  const profile = CLASSES[cls];
  const meta = CLASS_META[cls];

  const notes = useMemo(
    () =>
      [
        `Class: ${cls}`,
        `Role: ${profile.role}`,
        `Job: ${job} — ${JOB_TIPS[job]}`,
        `Range: ${range} — ${RANGE_TIPS[range]}`,
        `Loadout check: ${profile.priority}`,
        `Base/objective: ${profile.base}`,
        `Avoid: ${profile.avoid}`,
        'Exact weapons and perks depend on class progression — check the live class screen. This is a role checklist, not a damage calculator.',
      ].join('\n'),
    [cls, job, range, profile],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(notes);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#0e1b20] border border-[#1d3038] rounded-xl p-5 md:p-7">
      <div className="mb-5">
        <span className="block text-xs uppercase tracking-wide text-gray-500 mb-2">1. Pick a class</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(Object.keys(CLASSES) as ClassKey[]).map((key) => {
            const m = CLASS_META[key];
            const selected = key === cls;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCls(key)}
                aria-pressed={selected}
                className="flex items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors"
                style={{
                  borderColor: selected ? m.color : '#2a414b',
                  backgroundColor: selected ? `${m.color}14` : '#071013',
                }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-bold"
                  style={{ color: m.color, border: `1px solid ${m.color}80`, backgroundColor: `${m.color}18` }}
                  aria-hidden="true"
                >
                  {m.symbol}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{key}</span>
                  <span className="block text-[11px] text-gray-400">{m.short}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <label className="block">
          <span className="block text-xs uppercase tracking-wide text-gray-500 mb-2">2. Squad job</span>
          <select
            value={job}
            onChange={(e) => setJob(e.target.value as JobKey)}
            className="w-full bg-[#071013] border border-[#2a414b] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
          >
            {(Object.keys(JOB_TIPS) as JobKey[]).map((key) => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-xs uppercase tracking-wide text-gray-500 mb-2">3. Fight range</span>
          <select
            value={range}
            onChange={(e) => setRange(e.target.value as RangeKey)}
            className="w-full bg-[#071013] border border-[#2a414b] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
          >
            {(Object.keys(RANGE_TIPS) as RangeKey[]).map((key) => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="rounded-lg bg-[#071013] border border-[#2a414b] p-4">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <span style={{ color: meta.color }} aria-hidden="true">{meta.symbol}</span>
          {cls} build checklist
        </h3>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-cyan-400 text-xs uppercase tracking-wide mb-1">Role</dt>
            <dd className="text-gray-300">{profile.role}</dd>
          </div>
          <div>
            <dt className="text-cyan-400 text-xs uppercase tracking-wide mb-1">Job: {job}</dt>
            <dd className="text-gray-300">{JOB_TIPS[job]}</dd>
          </div>
          <div>
            <dt className="text-cyan-400 text-xs uppercase tracking-wide mb-1">Range: {range}</dt>
            <dd className="text-gray-300">{RANGE_TIPS[range]}</dd>
          </div>
          <div>
            <dt className="text-cyan-400 text-xs uppercase tracking-wide mb-1">Loadout check</dt>
            <dd className="text-gray-300">{profile.priority}</dd>
          </div>
          <div>
            <dt className="text-cyan-400 text-xs uppercase tracking-wide mb-1">Base / objective</dt>
            <dd className="text-gray-300">{profile.base}</dd>
          </div>
          <div>
            <dt className="text-amber-400 text-xs uppercase tracking-wide mb-1">Avoid</dt>
            <dd className="text-gray-300">{profile.avoid}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-gray-500 leading-relaxed">
          Exact weapons and perks depend on class progression — check the live class screen. This is a role
          checklist, not a damage calculator.
        </p>
        <button
          type="button"
          onClick={copy}
          className="mt-4 inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          {copied ? 'Copied ✓' : 'Copy checklist'}
        </button>
      </div>
    </div>
  );
}
