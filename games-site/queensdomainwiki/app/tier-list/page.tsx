import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Queen's Domain Tier List: What to Upgrade First",
  description:
    "An editorial Queen's Domain upgrade priority list: which weapons, mobility tools and combat options to upgrade first, with the reasoning and sources for each tier.",
};

// An editorial priority list, not a datamined power ranking. The game publishes
// no official tier list and no damage table, so every rank states its basis.
// Sources: Steam store page (app 1799840) for the official feature set, and
// community weapon testing for the level-10 evolution behaviour.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Holy Sword Endu line', 'Rusted Spear'],
    note: 'Level these first. The Endu line is traversal (Wind Dash) as well as damage, and it feeds the ending 2 sword. The Rusted Spear is the cheapest reliable pierce weapon and evolves into a poison option at level 10.',
  },
  {
    tier: 'A',
    items: ['Wooden Club', 'Rusted Short Sword', 'Azure Torch'],
    note: 'Strong early value. The club is the fastest route to an Impact weapon and the first boss is weak to Impact. The short sword is a dependable slash baseline. The Azure Torch is mandatory for the Tower of Knowledge gargoyle puzzle and flesh barriers, even after its damage falls off.',
  },
  {
    tier: 'B',
    items: ['Rusted Longhammer', 'Cestus', 'Throwing Dagger'],
    note: 'Situational but worth owning. The longhammer hits harder than the club at the cost of speed. The Cestus uppercut works as an extra jump for a few traversal gaps. Throwing Daggers are free ranged chip damage once the Dagger Belt is found.',
  },
  {
    tier: 'C',
    items: ['Pandora Blade', 'Vampiric Scimitar', 'Blood Moon'],
    note: 'Long-term projects or luxury picks. The Pandora Blade can reach level 100 but starts weak. The Vampiric Scimitar (42 Ancient Coins) and Blood Moon are lifesteal options that compete with key purchases, so buy them after the Blood Key Stone.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Queen&apos;s Domain Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial upgrade-priority order for a first playthrough, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — the game publishes no official tier list.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to upgrade first</strong>, not raw damage. The criterion
          is how much a weapon or tool changes the next ten hours: traversal access, damage-type coverage, puzzle
          utility, and how cheaply it reaches its level-10 evolution. Weapons gain experience from hits, add 3% damage
          per level, and many evolve at level 10, so a low base weapon you actually swing beats a high base weapon you
          never use.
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">The Three-Slot Rule</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          You carry three melee weapons and three throwing weapons. The practical setup is one slash, one pierce, and one
          impact weapon, plus throwing tools for range and utility. If all three melee slots share a damage type, some
          fights become a slog for no reason — the first boss is explicitly weak to Impact.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          For locations, evolution names, and the full weapon table, read the{' '}
          <a href="/guides/weapons-and-evolutions" className="text-amber-400 hover:underline">weapons and evolutions guide</a>.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2 list-disc pl-5">
          <li>
            <a href="https://store.steampowered.com/app/1799840/" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Steam store page — Queen&apos;s Domain (app 1799840)
            </a>{' '}
            — official weapon counts (50+ melee, 20+ throwing) and the Holy Sword Endu feature. Checked 25 November 2026.
          </li>
          <li>
            <a href="https://showgamer.com/en/guides/7182-vse-oruzhie-v-queen-s-domain-gde-nayti-i-kak-uluchshit" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Showgamer — weapons, locations and upgrades
            </a>{' '}
            — community testing for the 3% per level curve, the level-10 evolution rule, and the three-plus-three loadout.
            Checked 25 November 2026.
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          This page is editorial. It is not affiliated with Freshly Baked Games or Future Friends Games, and the ranks
          may change as the game is patched.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Version 1.0, 25 November 2026. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
