import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shroom and Gloom Upgrade Priority — What to Unlock First',
  description:
    'An editorial Shroom and Gloom priority list: what to learn and unlock first in your opening hours, why food beats damage early, and what to defer until later.',
};

// This is NOT a power tier list. Shroom and Gloom publishes no win rates or
// card power data, so ranking characters or cards S-to-D would be invented.
// What we rank instead is upgrade priority: the order in which a new player
// should learn systems and spend early resources. Every row states its basis.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Learn the room loop', 'Roast-and-eat engine', 'One build engine'],
    note: 'Highest return in the first hours. Spend explore energy before the deck swap, make the killing blow a food card, and commit to one scaling engine instead of drafting a second archetype. Basis: official two-deck design plus community routing guides.',
  },
  {
    tier: 'A',
    items: ['Dig', 'Unlock', 'Rest', 'Light'],
    note: 'The four explore jobs that keep a run alive. Cover all four before adding luxury tools; running out of keys, rest or an ignition source ends more runs than a weak attack does. Basis: community starter-card and early-tips guides.',
  },
  {
    tier: 'B',
    items: ['Camp structures', 'Soup pot', 'Vulnerable setup', 'Boss prep'],
    note: 'Mid-run multipliers. Workbench damage, Grimoire edits and banked soup are cheaper than losing a boss attempt, and Vulnerable before a burst is the standard way to make a kill affordable. Basis: official patch notes naming these structures.',
  },
  {
    tier: 'C',
    items: ['Facility on a first run', 'Gloom Levels', 'Third pathway', 'Activist unlock'],
    note: 'Defer. The Facility and Janitor were officially called out as too complex for most new players before the 0.6.39 tuning; Gloom Levels and the full third pathway are announced but not live as of 0.6.74. Basis: official patch notes and roadmap.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Shroom and Gloom Upgrade Priority</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for your first hours — not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — the game publishes no card or character win rates.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to prioritise first</strong>, not which card is
          strongest. Shroom and Gloom does not publish damage tables or win rates, so any S-to-D card ranking would be
          invented. Each tier instead states what to learn or spend resources on, and the basis for that call:
          official Steam material where it exists, clearly-labelled community reporting where it does not.
        </p>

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

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-3">Why Food Outranks Damage Early</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          The official description makes eating the healing system: you season, skewer or roast enemies, then eat them
          to restore health, and soups made in a pot are stronger still. Community guides add that there is no block
          system, which means health is the defensive resource. A new player who upgrades raw damage before food
          sustain usually dies with a strong deck and an empty health bar. Upgrade the card that turns kills into
          health first, then let damage scale from there.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-3">What This List Deliberately Leaves Out</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          Character rankings, card rankings and Gloom Level rankings. The first two have no published data; the third
          is not live in the current build. Gloom Levels are announced for the Deeper Underground update, and patch
          0.6.60 added character-select pips with no functionality yet.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources &amp; Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-2">
          Official: Steam store page for Shroom and Gloom; Steam announcements 0.6.39 (Janitor/Facility difficulty),
          0.6.60 (Gloom Level pips) and the October 2026 roadmap. Community: togame.io two-deck routing guide,
          shroomgloom.online patch 0.6.74 beginner card list, Into Indie Games early-game tips.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Reviewed 2026-11-25 against patch 0.6.74. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
