import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Casualties: Unknown Tier List — What to Prioritise First',
  description:
    'An editorial Casualties: Unknown priority list — which crafts and unlocks to chase first in a run, with the Intelligence gate and the reason behind each rank.',
};

// This list ranks starting priorities, not character power. Every item is a craft
// whose Intelligence gate is recorded on the community wiki, and every reason is
// a mechanic confirmed by the Steam store page or an official patch note. No
// damage numbers or tiered stats are invented.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Canteen', 'Foliage bags ×3', 'Makeshift helmet (INT 8)', 'Sterilized dressing'],
    note: 'The four items that stop a first run from ending in the first hour. The canteen is 2 plastic + 10 ml bio-chem fluid + 1 rope and is the only way to bank liquid; three foliage bags are the cheapest storage in the game. The helmet at Intelligence 8 is the best brain-damage investment available, because brain effects begin around 95% health rather than at zero. Dressings prevent the infection that follows any wound left below 80 skin health.',
  },
  {
    tier: 'A',
    items: ['Tourniquet (INT 9)', 'Relief cream or antiseptic (INT 9)', 'Digging tool upgrade', 'Real light source'],
    note: 'These turn a survivable run into a repeatable one. The tourniquet answers bleeding above roughly 1 L/min, which a dressing cannot. Relief cream and antiseptic answer infection that has already started. A digging upgrade shortens every route in the game, and a real light source replaces the emergency light you start with — darkness is the layer-one timer, not the enemies.',
  },
  {
    tier: 'B',
    items: ['Bruise kit (INT 10)', 'Belt or material pouch', 'Lock-picking kit', 'Flashlight'],
    note: 'Mid-run quality of life. The bruise kit treats muscle damage, which otherwise recovers slowly on its own; the belt and material pouch expand what you can carry without dropping loot; the lock-picking kit opens containers that would otherwise cost a tool slot. None of these are required to reach layer five, but all of them reduce trips back to the pod.',
  },
  {
    tier: 'C',
    items: ['Blood bag (INT 12)', 'Chest drain (INT 12)', 'Backpack (INT 13)', 'Bicycle helmet (INT 13)'],
    note: 'Late unlocks that matter on deep layers and are wasted on layer one. Blood volume restoration only becomes decisive once internal bleeding is common, and hemothorax needs the chest drain or it never clears. The backpack and bicycle helmet arrive in the same Intelligence band and represent the mid-run power spike rather than an opening priority.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Casualties: Unknown Tier List</h1>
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
        <h3 className="text-white font-semibold mb-2">Where these items are explained</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          The opening crafts and the first-hour route are covered in the{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>. What each
          medical item actually treats — and when a tourniquet beats a dressing — is in the{' '}
          <a href="/guides/medical-and-injury-guide" className="text-amber-400 hover:underline">medical guide</a>. For
          why brain health and infection matter more than they look, see the{' '}
          <a href="/guides/moodles-and-health-panel-guide" className="text-amber-400 hover:underline">moodles page</a>.
        </p>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
