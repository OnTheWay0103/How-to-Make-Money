import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Layton New World of Steam Priority Tier List: What First',
  description:
    'Editorial priority tier list for Professor Layton and the New World of Steam: what to learn and do first — hint coins, Coindar, daily puzzles, minigames and updates explained.',
};

// Editorial priority ranking — NOT a character/weapon power ranking (the game has no
// combat or character tiers). It ranks the systems from the official store page, Game
// Overview and FAQ (checked 2026-12-31) by "what should a new player learn or do first".
// Every tier cites the official wording it is based on.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Understand the puzzle system', 'Hint coins + the hint button', 'Coindar (hint-coin robot)'],
    note: 'Solves the game\'s core loop: the official Game Overview says "Solve the puzzle, and the story moves forward." Hint coins are the intended safety net (Steam: Coindar is "a robot that can detect hidden hint coins"). Learn these three first — they apply to every puzzle in the game. (Official: Game Overview; Steam store page)',
  },
  {
    tier: 'A',
    items: ['Save files (3) and autosave', 'Fast travel', 'Daily Puzzles'],
    note: 'Quality-of-life and long-tail content. The FAQ: "You can have up to three save files" and the autosave function saves progress "at certain points". Fast travel and Coindar are listed under "A Completely Revamped Exploration System" (Steam). Daily Puzzles add a new puzzle every day for over a year, playable before finishing the story. (Official: FAQ; Steam store page)',
  },
  {
    tier: 'B',
    items: ["Sir Steeps's Café Stand", 'Falcon and the Curious Egg', 'Go! Robo-Duck! Go!'],
    note: 'The three minigames described on the official Game Overview — listen-and-serve, item transformation in three modes (Reversal, Evolution, Fusion), and a programmed duck robot. Fun side content; the official text does not make them required for the story. (Official: Game Overview, Minigames section)',
  },
  {
    tier: 'C',
    items: ['Town development puzzles', 'Secret Content extras', 'Pre-order soundtrack'],
    note: 'Timing-dependent and bonus content. Town-development puzzles are official ("puzzles that contribute to Steam Bison\'s development") but arrive as the story unfolds; Secret Content holds Puzzle Index / Layton\'s Challenges / Top Secret (all post-save); the Layton Series Soundtrack Selection was a pre-order bonus (window closed December 9, 2026 JST). (Official: Steam page; official Guidelines; FAQ)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam store page and appdetails: Professor Layton and the New World of Steam (puzzles, Coindar, fast travel, town development, Daily Puzzles, 672 reviews)',
    url: 'https://store.steampowered.com/app/3384600/',
    date: '2026-12-31',
  },
  {
    label: 'Official — LAYTON series site Game Overview (puzzles move the story; minigames: Sir Steeps\'s Café Stand, Falcon and the Curious Egg, Go! Robo-Duck! Go!)',
    url: 'https://www.layton.jp/jouki/en-us/game/',
    date: '2026-12-31',
  },
  {
    label: 'Official — LAYTON series site FAQ (3 save files, autosave, Daily Puzzle entry, Switch account)',
    url: 'https://www.layton.jp/jouki/en-us/guide/faq/',
    date: '2026-12-31',
  },
  {
    label: 'Official — LAYTON series site Guidelines (Secret Content items; content restrictions)',
    url: 'https://www.layton.jp/jouki/en-us/guideline/',
    date: '2026-12-31',
  },
  {
    label: 'Community — Steam user review summary: 71% of the 672 user reviews positive (Mostly Positive)',
    url: 'https://store.steampowered.com/app/3384600/',
    date: '2026-12-31',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Professor Layton and the New World of Steam Tier List</h1>
      <p className="text-gray-400 mb-2">
        What to learn and do first — an editorial priority order, not a power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every claim is traced to an official source or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This game has no characters, weapons or builds to rank — it is a puzzle adventure with a single player character.
          So this page ranks <strong className="text-gray-200">what a new player should understand first</strong> and states
          the official wording behind each tier. There are no measured win rates here, and anything not published officially is
          marked [Unconfirmed].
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

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What the List Does Not Say</h2>
        <ul className="text-sm text-gray-400 leading-relaxed list-disc pl-5 space-y-1">
          <li>It does not rank puzzles (LEVEL5&apos;s official guidelines prohibit publishing puzzle solutions or compilations of them).</li>
          <li>It does not rank characters, because the game has no combat tiers.</li>
          <li>It does not claim time-savings — no official playtime figures are published.</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 leading-relaxed list-disc pl-5 space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url + s.label}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">{s.label}</a>{' '}
              <span className="text-gray-500">— checked {s.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find an official fact we missed, <Link href="/contact" className="text-amber-400 hover:underline">send it in</Link>.{' '}
          <Link href="/guides" className="text-cyan-400 hover:underline">Read the guides →</Link>
        </p>
      </div>
    </div>
  );
}
