import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rejected Draft Priority Tier List — What to Unlock First',
  description:
    'An editorial Rejected Draft priority tier list for Early Access: what to unlock, upgrade and automate first, based on official and community sources.',
};

// Editorial priority ranking, not a datamined power ranking.
// Basis: official Steam store page and announcements (Oct 16, Oct 29, Nov 4, Dec 8, 2026),
// plus community references (rejecteddraft.org progression, rejecteddraft.wiki priority/stuck,
// howtovideogame when-to-redraw, gamehandbooks automation/feat-medals, GrindNStrat).
// It measures what to prioritise first in Early Access (December 2026), not raw DPS.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Redraw early (1,000 Quintessence bonus)', 'First wins on new Scrap sketches', 'Auto-Challenge + Auto-Retry', 'Portfolio Review + Sketch Hiding'],
    note: 'Highest return for a new player: the first Redraw grants a bonus 1,000 Quintessence and the tutorial advises taking it early once easy sketches are beaten (Community: howtovideogame quoting the tutorial). First wins on new sketches feed the Glossary multiplier and beat repeat falloff. Auto-Challenge, Auto-Retry, Portfolio Review and Sketch Hiding turn manual clicking into a working idle loop and stop Portfolio Review stalling on walls (Community: GrindNStrat; rejecteddraft.wiki stuck guide; Store page: "more of the game learns to run itself").',
  },
  {
    tier: 'A',
    items: ['Upgrade automation toggles beside Max', 'Portfolio Prioritizer (3 groups)', 'Masterpiece Archive: reward decay and Rough rarity', 'Enhance Feat Medals in universe 00-0000'],
    note: 'Strong early scaling: upgrade automation lives to the right of the Max button and removes manual buying (Community: gamehandbooks; rejecteddraft.wiki). Portfolio Prioritizer sets priorities for up to 3 sketch groups and upgrades rarity chances plus generators rank first in the developer\'s rough upgrade order (Community: rejecteddraft.wiki priority). Feat Medals multiply all currency rewards before exponents and can only be enhanced in 00-0000, with unenhanced medals giving about one tenth (Community: howtovideogame; rejecteddraft.org).',
  },
  {
    tier: 'B',
    items: ['Unscramble + guarantee for rare sketches', 'Cards from universe clears', 'Brushes from The Artist', 'Targeted / Auto-Redraw sliders'],
    note: 'Mid-game systems that pay off once the Gallery is wide: unscrambling enables the separate guarantee control, and community tier analysis recommends guaranteeing scarce Masterpiece sketches (Community: QuestHub; rejecteddraft.org tier list). Cards permanently raise stat and currency rewards from their sketches and Brushes are equippable bonuses from defeating The Artist (Official: Nov 4, 2026 Steam announcement). Targeted and Auto-Redraw unlock later in the Masterpiece Archive and reduce reset micromanagement (Community: howtovideogame).',
  },
  {
    tier: 'C',
    items: ['Grinding one sketch to max victories', 'Pushing deep past the softcap', 'Using web-build screenshots as build advice', 'Hoarding limited tools across a Redraw'],
    note: 'Lower priority: repeat victories drop to 50% and cap near 10 early (Community: GrindNStrat), pushing deep into the softcap rarely pays compared with a fresh run, the browser and Steam builds are separate games with different progression (Official: Nov 4 announcement), and limited tools such as Reward Booster refill on Redraw, so spend them before resetting (Community: howtovideogame).',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam store page and About This Game (appid 4574820)',
    url: 'https://store.steampowered.com/app/4574820/',
    date: '2026-12-22',
  },
  {
    label: 'Official — Steam News: One Week Until Launch: Reincarnation, Brushes, Cards & More! (Nov 4, 2026)',
    url: 'https://store.steampowered.com/news/app/4574820/view/1848557880481178',
    date: '2026-12-22',
  },
  {
    label: 'Official — Steam News: Two Centuries of Playtime in 25 Days (Dec 8, 2026)',
    url: 'https://store.steampowered.com/news/app/4574820/view/1851095567589949',
    date: '2026-12-22',
  },
  {
    label: 'Community — rejecteddraft.org: Progression from Redraw to Reincarnation and Tier List (v0.9773)',
    url: 'https://rejecteddraft.org/progression/',
    date: '2026-12-22',
  },
  {
    label: 'Community — How To Video Game: Rejected Draft: When to Redraw',
    url: 'https://howtovideogame.com/rejected-draft-when-to-redraw/',
    date: '2026-12-22',
  },
  {
    label: 'Community — RejectedDraft Wiki: Upgrade Priority and Stuck guides',
    url: 'https://rejecteddraft.wiki/tips/priority',
    date: '2026-12-22',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Rejected Draft Tier List</h1>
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
          not. It measures <strong className="text-gray-200">early-run and first-reset priority in Early Access
          (December 2026)</strong>, not raw damage. There is no official tier list for Rejected Draft, and the numbers
          here come from the developer&apos;s announcements or from community references quoted where they are not
          official. Unconfirmed values are marked [Unconfirmed].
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
        <h2 className="text-2xl font-bold text-white mb-3">What Changes This Order</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li>Your progression layer: Redraw options such as Targeted and Auto-Redraw only unlock later in the Masterpiece Archive (Community: howtovideogame).</li>
          <li>Your Feat Medal count: enhanced medals raise Feat Mult before exponents; the developer asked a player about enhanced medals when discussing PR-1 difficulty (Official/Community: Steam discussion, Nov 16, 2026).</li>
          <li>Your build: web and Steam are separate games, so builds and guides from one edition can fail in the other (Official: Nov 4, 2026 announcement).</li>
          <li>Your save mode: Easy Mode auto-enhances Feat Medals for free but disables Steam achievements and leaderboards (Community: rejecteddraft.wiki; rejecteddraft.org).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <span className={s.label.startsWith('Official') ? 'text-emerald-400' : 'text-sky-400'}>
                {s.label.startsWith('Official') ? 'Official' : 'Community'}:
              </span>{' '}
              <a href={s.url} className="text-amber-400 hover:underline break-all" target="_blank" rel="noopener noreferrer">
                {s.label.replace(/^(Official|Community) — /, '')}
              </a>{' '}
              <span className="text-gray-500">(checked {s.date})</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-22: Initial editorial list for the Early Access build (December 2026). See the{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>,{' '}
          <a href="/guides/redraw-guide" className="text-amber-400 hover:underline">redraw guide</a> and{' '}
          <a href="/guides/feat-medals-guide" className="text-amber-400 hover:underline">Feat Medals guide</a> for the
          reasoning. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
