import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    'Football Life Simulator tier list: the game has no roster to rank, so this page ranks the decisions that actually shape a first season, with sources for each tier.',
};

// This game has no characters, classes or weapons to rank. Ranking one would mean
// inventing a roster. Instead the page ranks *decisions*, and every note is tied
// to a published mechanic (Steam announcements, patch notes, achievements).
// Page-type decision recorded in docs/STRATEGY-内容生产.md §2.3.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Energy and recovery', 'Training that earns XP'],
    note:
      'Energy gates both training and matches, and the 11 Nov 2026 patch changed the stadium click specifically to stop players skipping days and arriving at matches with no energy — the notes name in-match fainting and vomiting as the result. Training sits beside it because since June 2025 stats no longer rise directly: sessions and gym visits award experience, and you level up.',
  },
  {
    tier: 'A',
    items: ['Match condition before kickoff', 'A cash buffer'],
    note:
      'Condition and match fitness decide whether a match is playable, and 1.0 added injuries and treatment on top. Money belongs here rather than lower because the wage is the only confirmed income and the casino is a confirmed way to lose it — a buffer is what keeps a bad week from becoming a bad month.',
  },
  {
    tier: 'B',
    items: ['Home upgrades', 'One friendship thread', 'Interviews and press'],
    note:
      'Better home items give passive buffs to energy recovery and mood (community reporting, not official), which is why they rank below energy itself but above cosmetics. Social ties affect morale, and the interview system was rewritten in May 2025 to make questions meaningful — both are slow-burn multipliers rather than immediate wins.',
  },
  {
    tier: 'C',
    items: ['Clothes, watches, haircuts', 'Relics and collectibles', 'Nightlife beyond one night a week'],
    note:
      'All confirmed features, none with a documented competitive return. Appearance has a social effect but no published stat, Relics are confirmed only as a system with no published purpose, and nightlife carries an explicit scandal warning from the developer.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
        Football Life Simulator Tier List: Decisions, Not Players
      </h1>
      <p className="text-gray-400 mb-2">
        There is no roster to rank in this game, so this list ranks what you should do first.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every note is tied to a published mechanic or source.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Most tier lists rank characters, weapons or classes. Football Life Simulator has none of
          those: it is a single-player life sim where the systems you spend time on are the actual
          build. So this page ranks <strong className="text-gray-200">decisions</strong>, from the
          ones that change a whole season (S) to the ones that are mostly decoration (C).
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The ranking answers one question: if you only have time for three things this week, which
          three? It is editorial judgment, not a developer statement — but every note below points at
          a mechanic that is documented in the sources at the bottom of the page.
        </p>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-4 items-start">
            <span
              className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
                row.tier === 'S'
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : row.tier === 'A'
                    ? 'bg-green-500/20 text-green-400'
                    : row.tier === 'B'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-gray-500/20 text-gray-400'
              }`}
            >
              {row.tier}
            </span>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {row.items.map((m) => (
                  <span
                    key={m}
                    className="text-sm font-medium text-white bg-[#0e1b20] px-3 py-1 rounded border border-[#1d3038]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Why These Ranks, and Not Others</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The ordering follows one rule: a decision ranks higher when it changes the resources that
          everything else depends on. Energy is first because it gates training and matches both. XP
          is next because the June 2025 rework made it the only route to a better player. Money is
          third because a wage is the one confirmed income, which makes protecting it worth more
          than optimising it.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          What is deliberately <em>not</em> ranked: cars. They are confirmed, they matter for travel
          in the rebuilt open city, and they are genuinely useful — but they are transport, not a
          stat. Buying the most expensive car will not make you a better footballer, and no official
          source suggests it will. The same goes for watches, haircuts and Relics.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mb-8">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-xs text-gray-500 space-y-1 leading-relaxed">
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam store data for app 3158270 —
            single-player, developer and publisher Ludu Arts, 1.0 release 2026-11-04 (
            <a
              href="https://store.steampowered.com/app/3158270/"
              className="text-amber-400 hover:underline"
            >
              store page
            </a>
            ), checked 2026-11-18.
          </li>
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam announcements — update #6
            (2025-06-24) removing direct stat gains in favour of experience, and the 2026-11-11 patch
            note explaining the stadium calendar change to prevent energy-loss fainting (
            <a
              href="https://steamcommunity.com/games/3158270/announcements/"
              className="text-amber-400 hover:underline"
            >
              announcements
            </a>
            ), checked 2026-11-18.
          </li>
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam achievements — Iron Fist
            91.1%, Hard Worker 3.5%, Condition Beast 5.4% (
            <a
              href="https://steamcommunity.com/stats/3158270/achievements/"
              className="text-amber-400 hover:underline"
            >
              achievements
            </a>
            ), checked 2026-11-18.
          </li>
          <li>
            <strong className="text-sky-400">Community:</strong> TechTudo hands-on (2025-11-03) for
            energy, hunger and toilet needs, and the risky money activities; MegaGames for item buffs
            to energy recovery and mood. Details and caveats in{' '}
            <a href="/guides/money-guide" className="text-amber-400 hover:underline">
              the money guide
            </a>
            .
          </li>
          <li>
            <strong className="text-amber-400">Editorial:</strong> the tier assignment itself is our
            judgment, not a developer statement.
          </li>
        </ul>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Built 2026-11-18 against game version v1.03. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">
            send it in
          </a>
          .
        </p>
      </div>
    </div>
  );
}
