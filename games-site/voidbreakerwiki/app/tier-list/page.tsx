import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VOID/BREAKER Tier List: Best Weapons and Mods',
  description:
    'VOID/BREAKER tier list for weapons, modules and permanent upgrades — an editorial priority order with the basis for every placement clearly stated.',
};

// Ranking basis (see content/guides/tier-list.md for the full reasoning):
//   1. developer design statements (official patch notes and announcements)
//   2. patch history — what was added late or buffed repeatedly
//   3. system fit — how many existing mechanics a pick plugs into
// This is NOT a damage or pick-rate ranking. No such data is published.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Zeus Strike', 'Hard Throw', 'Critical Overdrive', 'Recycler hack'],
    note: 'Changes how a run plays rather than adding a flat bonus. Zeus Strike turns tethered objects into lightning and Hard Throw makes them destroy the environment; Critical Overdrive makes all damage crit for a window; the Recycler hack turns unwanted mods into credits permanently.',
  },
  {
    tier: 'A',
    items: ['Sniper Rifle', 'SMG', 'Jump Stack', 'Armour Plate', 'Ice Breaker', 'Cold Snap', 'Nade Rage', 'Skirmisher'],
    note: 'Late additions with dedicated chassis (Sniper, SMG) or modules that answer a specific problem: extra jump, one free hit, guaranteed crits on frozen enemies, a freeze on taking damage, unlimited grenades for a window, and bonus weapon damage while wallrunning.',
  },
  {
    tier: 'B',
    items: ['LMG', 'Assault Rifle', 'Shotgun', 'Sharp Debris', 'Serrated Edge', 'Melee Reclaim'],
    note: 'Solid and build-defining in the right setup, but narrower. The LMG arrived at 1.0 with four chassis; the Assault Rifle is the accessible generalist; the Shotgun answers close range; the melee set builds Laceration stacks and resets dash.',
  },
  {
    tier: 'C',
    items: ['Marksman', 'Pistol', 'High Caliber', 'Shop rerolls'],
    note: 'Functional but not positioned as long-term picks. The Pistol is the starting weapon, the Marksman has had both buffs and nerfs, High Caliber trades fire rate for damage, and shop rerolls spend Voidium that permanent hack tiers would keep.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">VOID/BREAKER Tier List</h1>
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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
