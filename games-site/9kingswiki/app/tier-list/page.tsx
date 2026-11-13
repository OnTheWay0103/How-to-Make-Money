import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    '9 Kings tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.',
};

// What this list measures: WHICH KING TO PLAY FIRST, in 1.0.
// It is not a power ranking — the developers have never published one, and the
// closest they came was a patch-note joke ("Every king shall be S-Tier one day").
// Each note below is either a fact from an official patch note or is marked as
// editorial. No numeric stat here is invented; where the game publishes no
// number the note says "not published".
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['King of Nothing', 'King of Nomads'],
    note:
      'Start here. Nothing has the most legible scaling rules in the game: Soldier gains +1% damage per unit added and Paladin gains HP per DMG buff (Patch #14), and the deck received its own decree pool in the same patch. Nomads teaches positioning — Migration moves plots and the deck is deliberately troop-focused (Patch #13). Official strength ranking: not published; this is a learning-order judgement.',
  },
  {
    tier: 'A',
    items: ['King of Blood', 'King of Time', 'King of Stone'],
    note:
      'Second wave. Blood and Progress were the two decks rebuilt in Patch #29, and Blood has the most detailed official documentation of any deck (Oblation, Cemetery, Pagoda, Mangler, Demon Altar). Time received a dedicated feature patch (#15) and is the only deck with its own "broken decrees". Stone is the most measurable deck: two 1.0 achievements give exact targets (99 traps, 100% crit). Higher ceilings, less forgiving openings.',
  },
  {
    tier: 'B',
    items: ['King of Nature', 'King of Spells'],
    note:
      'Good once you know the board. Nature splits into two win conditions (Orchard/Elf scaling vs Mycelium poison) and its perks are count-based: Toxic speeds poison ticks, Gardener adds Orchards per plot level (Patch #30). Spells scales off enchantment and Tome counts (Arcane, Sorcerous), which rewards a deck-building discipline most new players do not have yet. Both are strong; both punish an unfocused build.',
  },
  {
    tier: 'C',
    items: ['King of Progress', 'King of Greed'],
    note:
      'Leave for last. Progress needs time to compound — Reinforce gives +2% HP per second in battle and heals beyond max HP (Patch #29), so it underperforms in short fights. Greed has the thinnest official documentation of the nine: the 1.0 notes give it two decrees (Foreclosure, Golden Hour) and name no effects, and no official gold-generation numbers are published. Exact win rates for any king: not published.',
  },
];

const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: 'Steam announcement — Patch #14: Rainbow Decrees, Nothing Makeover (2025-08-21)',
    url: 'https://store.steampowered.com/news/app/2784470/view/544492356480532639',
    note: 'Soldier "+1% damage for every unit added"; Paladin "HP boost for every DMG boost"; King of Nothing gets "his own pool of decrees".',
  },
  {
    label: 'Steam announcement — Patch #13: King of Nomads (2025-08-01)',
    url: 'https://store.steampowered.com/news/app/2784470/view/544487282992743770',
    note: 'Nomads is "a troop-focused deck" with two building cards; Migration "will finally allow you to move your plots".',
  },
  {
    label: 'Steam announcement — Patch #15: King of Time (2025-10-08)',
    url: 'https://store.steampowered.com/news/app/2784470/view/534358622649452261',
    note: '"The King of Time introduces, initially, 5 new decrees, 9 unique perks, and 9 broken decrees."',
  },
  {
    label: 'Steam announcement — Patch #29: The big deck rework (2026-07-29)',
    url: 'https://store.steampowered.com/news/app/2784470/view/676250550367421716',
    note: 'Blood and Progress reworked: Oblation, Cemetery, Pagoda, Mangler, Demon Altar, Recycler, Reinforce, Converter.',
  },
  {
    label: 'Steam announcement — Patch #30: Rainbow Content, Perk Rework (2026-09-15)',
    url: 'https://store.steampowered.com/news/app/2784470/view/713408417186710024',
    note: 'Count-based perks: Arcane, Sorcerous, Toxic, Gardener, Rebellious, Diabolical, Destructive.',
  },
  {
    label: 'Steam announcement — 9 Kings - 1.0 is Released! (2026-11-12)',
    url: 'https://store.steampowered.com/news/app/2784470/view/669507471507718907',
    note: '130+ cards, 140+ decrees, 110+ perks; per-king decree list; achievements "It\'s a Trap" (99 traps) and "Everyone\'s a Critic" (100% crit).',
  },
  {
    label: 'Steam store page — 9 Kings',
    url: 'https://store.steampowered.com/app/2784470/9_Kings/',
    note: 'Release date, price, platforms and review score as of 2026-11-14.',
  },
];


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">9 Kings Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page ranks <strong className="text-gray-200">which king to play first in 1.0</strong> — a learning order, not
          a power ranking. The developers have never published a strength ranking for the nine kings, so any claim that one
          king is objectively strongest is editorial. Each note below states the official patch note it rests on, and marks
          anything judgement-based as such.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Numbers that the game does not publish are written as <strong className="text-gray-200">not published</strong> rather
          than guessed. Where a number is quoted — 99 traps, 100% crit, +2% HP per second, +1% damage per unit — it comes
          from an official Steam announcement listed under Sources.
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

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          All sources below are official: Steam announcements from the developer or the Steam store page. Accessed 14 November 2026.
        </p>
        <ul className="space-y-3">
          {SOURCES.map((source) => (
            <li key={source.url} className="text-sm leading-relaxed">
              <a href={source.url} className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">
                {source.label}
              </a>
              <p className="text-gray-500">{source.note}</p>
            </li>
          ))}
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
