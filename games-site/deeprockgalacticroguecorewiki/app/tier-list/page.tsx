import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Deep Rock Galactic: Rogue Core Reclaimer Tier List',
  description:
    'A Deep Rock Galactic: Rogue Core Reclaimer tier list for Update 03: which class to learn first, which excels in solo, and which four-player teams should pick.',
};

// Editorial priority ranking for Update 03 (2026-11-04). It measures
// "what to learn/unlock first", not raw damage. Community tier lists disagree
// by mode, so the notes state the basis instead of presenting one truth.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Falconer', 'Retcon'],
    note: 'Falconer is the highest-impact ranged pick: the Shock Drone adds burst and stuns, Thunder Rod multiplies electric team damage, and Remote Drone Revive is the safest rescue in the game. Retcon is the best run-saver: Rewind Time undoes a bad commit, and its self-revive tool makes it the strongest solo class in community rankings. Both reward learning but pay back immediately.',
  },
  {
    tier: 'A',
    items: ['Guardian', 'Spotter'],
    note: 'Guardian is the best class to learn the loop on: area denial and armor restoration make mistakes survivable, though its damage ceiling is lower. Spotter is the best force multiplier: crit marks and a deployable ammo source raise the whole team, but its value drops in solo because there is nobody to amplify.',
  },
  {
    tier: 'B',
    items: ['Slicer'],
    note: 'Slicer has the highest melee burst and excellent mobility, but it is the most upgrade- and skill-dependent class. Community lists split on it: Destructoid places it in S-tier, while solo-focused lists put it lower. Treat Slicer as A-tier once you own the melee upgrades and have a team that holds space; B-tier as a first unlock.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Deep Rock Galactic: Rogue Core Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to prioritise first</strong> and states the basis for
          each rank: measured values where the game publishes them, and clearly-labelled editorial judgment where it does
          not.
        </p>

        {PRIORITY_TIERS.length === 0 && (
          <p className="text-sm text-gray-500">The ranking is being built.</p>
        )}

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-4 items-start">
            <span className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
              row.tier === 'S' ? 'bg-cyan-500/20 text-cyan-400' :
              row.tier === 'A' ? 'bg-green-500/20 text-green-400' :
              row.tier === 'B' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-400'
            }`}>{row.tier}</span>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {row.items.map((m) => (
                  <span key={m} className="text-sm font-medium text-white bg-[#0e1b20] px-3 py-1 rounded border border-[#1d3038]">{m}</span>
                ))}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mb-6">
        <h3 className="text-white font-semibold mb-2">Sources and Basis</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          Class roles come from the official Rogue Core site. The ranking is editorial and cross-checked against
          community tier lists that disagree by mode: TheGamer ranks Falconer highly, Destructoid puts Guardian and
          Slicer in S-tier, and Mobalytics&apos; solo list favours Retcon, Spotter, and Falconer. No numeric power
          values are published by the developer, so none are claimed here.
        </p>
        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
          <li><a className="text-amber-400 hover:underline" href="https://www.deeprockgalactic.com/roguecore">Official Rogue Core site and FAQ</a> (accessed 2026-11-14)</li>
          <li><a className="text-amber-400 hover:underline" href="https://www.thegamer.com/deep-rock-galactic-rogue-core-reclaimer-class-guide-which-to-pick/">TheGamer — Reclaimer class guide</a> (accessed 2026-11-14)</li>
          <li><a className="text-amber-400 hover:underline" href="https://www.destructoid.com/deep-rock-galactic-rogue-core-reclaimers-tier-list-best-classes-to-use/">Destructoid — Reclaimer tier list</a> (accessed 2026-11-14)</li>
          <li><a className="text-amber-400 hover:underline" href="https://mobalytics.gg/gamebase/guides/drg-rogue-core-tier-list-solo">Mobalytics — solo tier list</a> (accessed 2026-11-14)</li>
        </ul>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Checked against Update 03 (4 November 2026). If you find a published stat we missed,
          <a href="/contact" className="text-amber-400 hover:underline"> send it in</a>.
        </p>
      </div>
    </div>
  );
}
