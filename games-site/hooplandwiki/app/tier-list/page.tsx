import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hoop Land Mode Tier List: What to Play First',
  description:
    'A Hoop Land tier list for new players: which of the five modes to start with, ranked by how quickly each one teaches controls, management and recruiting.',
};

// Ranking basis: how quickly each mode teaches a new player the systems, and
// whether it is available for free. Not a power ranking of teams — Hoop Land
// does not publish cross-team ratings, so we rank entry priority instead.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Exhibition', 'Franchise'],
    note: 'Exhibition teaches the controls in single games with zero commitment. Franchise is the free mobile mode and the fastest way to learn team management on a pro club.',
  },
  {
    tier: 'A',
    items: ['Career'],
    note: 'Follow one player from high school to the draft. Best once the basics click, because it layers development, relationships and minutes on top of the on-court game.',
  },
  {
    tier: 'B',
    items: ['Campus'],
    note: 'Run a college program: recruiting, prestige, facilities and Campus Goals. A long-game mode that rewards patience more than immediate results.',
  },
  {
    tier: 'C',
    items: ['Commissioner'],
    note: 'Control the whole league — rules, expansion, CPU toggles, awards and endless seasons. Best for players who already know the systems; no online multiplayer is available.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Hoop Land Mode Tier List</h1>
      <p className="text-gray-400 mb-2">
        An entry-priority order for new players, not a datamined team ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every claim is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">which mode to start with</strong> and states the basis for
          each rank. Hoop Land does not publish cross-team ratings, so this is deliberately a ranking of entry
          priority — how quickly a mode teaches you the game and whether it is available for free — not a power
          ranking of teams or players.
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2 leading-relaxed">
          <li>
            <strong className="text-gray-200">Official:</strong>{' '}
            <a href="https://hooplandgame.com/a/what-is-hoop-land-everything-you-need-to-know/" className="text-amber-400 hover:underline">
              Koality Game — What Is Hoop Land? Everything You Need to Know
            </a>{' '}
            (accessed 2026-12-14). Source for the five modes, the Franchise-is-free mobile model, and Premium Edition gating.
          </li>
          <li>
            <strong className="text-gray-200">Official:</strong>{' '}
            <a href="https://hooplandgame.com/a/how-to-play-hoop-land-complete-beginners-guide/" className="text-amber-400 hover:underline">
              Koality Game — How to Play Hoop Land: Complete Beginner&apos;s Guide
            </a>{' '}
            (accessed 2026-12-14). Source for which modes suit beginners and the order to learn them.
          </li>
        </ul>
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
