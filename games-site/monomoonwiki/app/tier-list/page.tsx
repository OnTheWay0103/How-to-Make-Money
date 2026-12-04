import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Guide Roadmap — What to Read First',
  description:
    "A reading roadmap for MONOMOON Wiki: which guides to open first, which to use when stuck, and which are for completion. Not a game-power tier list.",
};

// MONOMOON has no classes, weapons, or combat, so a conventional power tier
// list would be fabricated. This page instead ranks *reading priority* for the
// site's guides — an editorial judgment about what helps a new player first.
// Every entry is a page that exists, and the basis is stated below.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['beginner-guide', 'map-coordinates-guide'],
    note: 'Open these first. The beginner guide explains the no-combat loop, the Tome and the first route; the map guide teaches the 29x18 coordinate grid and the numeral glyphs that every other page uses.',
  },
  {
    tier: 'A',
    items: ['red-temple-puzzle-solutions', 'elevator-codes-guide', 'runes-translation-guide'],
    note: 'Use these when a specific door or lift blocks you. The Red Temple page lists all nine codes with methods; the elevator page covers the sky-tower floors and the 79 sequence; the runes page explains numerals, the 26-symbol alphabet and hidden text.',
  },
  {
    tier: 'B',
    items: ['golden-feathers-locations', 'faq'],
    note: 'Completion and purchase reference. The golden feathers page covers the five special collectibles and their prerequisites; the FAQ answers release date, price, platforms, length, Steam Deck and multiplayer questions.',
  },
];

if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">MONOMOON Guide Roadmap</h1>
      <p className="text-gray-400 mb-2">
        An editorial reading order, not a game-power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — MONOMOON has no classes or combat tiers to rank.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What This List Measures</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">reading priority for a new player</strong>, not
          in-game power. MONOMOON is a no-combat puzzle metroidvania, so a conventional tier list of
          classes, weapons or builds would be invented. Instead, each tier answers one question: which
          page removes the most friction, soonest? The order is editorial and can change as guides are
          added.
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
                  <a key={m} href={`/guides/${m}`} className="text-sm font-medium text-white bg-[#0e1b20] px-3 py-1 rounded border border-[#1d3038] hover:border-cyan-600">
                    {m}
                  </a>
                ))}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mb-8">
        <h2 className="text-white font-semibold mb-2">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>
            <strong className="text-gray-300">Official:</strong> Steam store page and appdetails for the
            no-combat, single-player, ~10-hour design and the stated lack of instructions —{' '}
            <a href="https://store.steampowered.com/app/3285880/" className="text-amber-400 hover:underline">store.steampowered.com/app/3285880</a>{' '}
            (fetched 2026-12-04).
          </li>
          <li>
            <strong className="text-gray-300">Official:</strong> Gamespress release for the 2026-11-11 date,
            $11.99 price and 10–15 hour main path —{' '}
            <a href="https://www.gamespress.com/pl/MONOMOON-Mysterious-Exploration-Driven-Metroidbrainia-Launches-on-Nov-" className="text-amber-400 hover:underline">gamespress.com release</a>{' '}
            (fetched 2026-12-04).
          </li>
          <li>
            <strong className="text-gray-300">Community:</strong> gamesomg walkthrough and 9to5gaming map
            guide for the 29x18 grid, coordinates and puzzle-page structure —{' '}
            <a href="https://gamesomg.com/monomoon-walkthrough/" className="text-amber-400 hover:underline">gamesomg walkthrough</a>{' '}
            and{' '}
            <a href="https://9to5gaming.com/monomoon-map-coordinates/" className="text-amber-400 hover:underline">9to5gaming map</a>{' '}
            (fetched 2026-12-04).
          </li>
        </ul>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h2 className="text-white font-semibold mb-2">Update Log</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          If a guide is missing from a tier or a published source disagrees with our order,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
