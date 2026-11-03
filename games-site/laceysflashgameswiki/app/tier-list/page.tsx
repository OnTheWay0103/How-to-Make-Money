import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lacey's Flash Games — Minigame Priority Tier List",
  description:
    "An editorial Lacey's Flash Games priority list: which of the 11 minigames to play first for story, secrets, achievements, and the ARG — with the basis stated.",
};

// This list measures STORY AND SECRET PRIORITY, not combat power. The game has
// no classes or weapon tiers. Every rank is editorial, and the basis is named
// in each note; confirmed facts come from the Steam page and the community
// progress guide listed in the site's sources.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ["Lacey's Petshop", "Lacey's Love Meter"],
    note: 'The two confirmed ARG gates. Petshop hides the "20 times on the dog" route and the idle-static clue; Love Meter turns that clue into the Lacey + Uncle trigger.',
  },
  {
    tier: 'A',
    items: ["Lacey's Wardrobe", "Lacey's Slacking", 'A Casa'],
    note: 'High-value but not ARG-critical. Wardrobe has the "You\'re tired…" delay achievement; Slacking has the broken three-run loop; A Casa changes a state the Petshop reads later.',
  },
  {
    tier: 'B',
    items: ["Lacey's Nail Salon", "Lacey's Diner", "Maisie's Sticker Quiz"],
    note: 'Worth doing for completion and achievements. Nail Salon has a permanent hand state, Diner has the Uncle-leftovers trigger, Sticker Quiz has the "Gallery!" achievement.',
  },
  {
    tier: 'C',
    items: ["Jay's Hiphop Class", 'Jammers', "Maisie's Magic Potions"],
    note: 'Least documented. No confirmed break for Hiphop Class or Jammers; Magic Potions has an unconfirmed "Super Nova" command. Play these last.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Lacey's Flash Games Tier List</h1>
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
