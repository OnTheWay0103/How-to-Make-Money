import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aces Tier List — New-Player Priority',
  description:
    "An editorial PAYDAY: Aces High tier list ranking the four Aces and their starting weapons by how forgiving they are for new VR players, not by raw power.",
};

// Editorial priority order, NOT a datamined power ranking. It ranks the four
// Aces by how forgiving their starting kit is for a player learning VR aim and
// heist flow. Basis: official role descriptions (PAYDAY official site, Meet the
// Aces) plus the review consensus that roles are closer to flavour than locked
// classes (PressPlay / GamesCreed, fetched 2026-12-05).
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Ace of Hearts — The Mastermind'],
    note: 'Most forgiving starter: healing, revives and mobility keep a learning crew alive, and the assault-rifle default is the easiest weapon family to control in VR. Editorial ranking, not a damage tier.',
  },
  {
    tier: 'A',
    items: ['Ace of Diamonds — The Technician', 'Ace of Spades — The Enforcer'],
    note: 'Technician adds SMGs and deployables, a flexible fit for gadget-minded players. Enforcer is the easiest to understand but the hardest to handle — shotguns and explosives reward close-range confidence. Editorial.',
  },
  {
    tier: 'B',
    items: ['Ace of Clubs — The Ghost'],
    note: 'Best for a coordinated, stealth-minded crew, but the least forgiving for new players: hacking and handguns assume steady aim and a quiet plan that reviews say rarely survives contact. Editorial.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">PAYDAY: Aces High Tier List</h1>
      <p className="text-gray-400 mb-2">
        A new-player priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — roles are closer to flavour than locked classes.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">which Ace to start with</strong>, not which Ace is strongest.
          Every Ace can use any loadout once you unlock it, so the list measures how forgiving a starting kit is for a
          player still learning VR aim and heist flow. The role descriptions come from the official PAYDAY site; the
          &ldquo;roles are loose&rdquo; judgment comes from launch reviews and is labelled as editorial.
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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-2">
          Role descriptions: PAYDAY official site (paydaythegame.com/aceshigh) and the official &ldquo;Meet the Aces&rdquo; news, fetched 2026-12-05.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          &ldquo;Roles are loose / any loadout on any Ace&rdquo; and the difficulty judgment: PressPlay and GamesCreed launch reviews, fetched 2026-12-05.
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
