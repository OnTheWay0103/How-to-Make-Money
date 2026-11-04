import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    'Airframe Ultra tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.',
};

// What this list measures: what to learn first, not which item is strongest.
// Airframe Ultra publishes no weapon damage or airframe stat tables, so a power
// ranking would be invented. Each rank below is editorial and says what it rests on.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Airbrake control', 'Boost management'],
    note: 'The official October devlog calls the airbrake an advanced technique that is deliberately not tutorialised, which makes it the clearest skill gap between new and experienced racers. Editorial: learn it before anything else.',
  },
  {
    tier: 'A',
    items: ['One melee weapon', 'One ranged backup'],
    note: 'Official open-beta notes list melee weapons as Bat, Pipe, Machete and Crowbar, with Blaster, Shotgun, SMG and Rebar Gun as ranged options and Chain among the special weapons. Editorial: commit to one of each rather than spreading your early purchases across every category.',
  },
  {
    tier: 'B',
    items: ['On-foot brawling', 'Bike and rider health'],
    note: 'Hands-on previews report that the bike and the rider have separate health, so being knocked off is a state you have to plan for. Editorial: practise the on-foot phase once racing feels stable.',
  },
  {
    tier: 'C',
    items: ['Cosmetics', 'Stars and bragging rights'],
    note: 'The devlog describes stars as bragging rights rather than power, and says more stars make the game harder. Editorial: treat cosmetics and star chasing as optional until the racing fundamentals are in place.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Airframe Ultra Tier List</h1>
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
