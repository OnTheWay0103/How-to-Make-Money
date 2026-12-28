import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'GrimKeep Tier List: Heroes Ranked by Priority (Dec 2026)',
  description:
    'Editorial GrimKeep hero tier list for the December 22, 2026 patch: which heroes to start and unlock first, with official stats, perks and starting items.',
};

// Editorial priority ranking for GrimKeep. The developers publish no hero win rates or
// power tables; each hero's HP, gold, perk and starting item come from the official
// heroes page (grimkeepgame.com/heroes/, checked 2026-12-29). The tier placement is
// editorial judgment based on those official numbers and the pre-launch DevLog #11
// descriptions of The Beast, The Huntress and The Feral. Long-form reasoning lives in
// content/guides/grimkeep-all-characters.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['The Beast (start)', 'The Huntress (start)'],
    note: 'Both unlocked from the first run and the only heroes with official "good starting character" language. The Beast: 250 HP, 100 Gold, "Unlimited Rerolls: can get extra Rerolls, but they cost 10 Health" — DevLog #11 calls him "a pretty great starting character. A useful and flexible ability that will be good for many strategies." The Huntress: 200 HP, 150 Gold, "Tactical Fighter: Keeps unused Rerolls between Attacks", starts with Wolf Tooth Necklace (Every unused Reroll: Mult +1 and Defense -1). (Official: heroes page; Steam News Nov 20, 2026)',
  },
  {
    tier: 'A',
    items: ['The Feral', 'The Tailor', 'The Once Prince'],
    note: 'Strong, clear build axes. The Feral: 150 HP, 200 Gold, "Feral Power: Mult +1 for each 6 in Attacks", starts with Claymore (Each die of 5: Dice Points +32) — DevLog #11 says she is "pretty simple to unlock". The Tailor: 175 HP, 800 Gold, "Giant\'s Bane: Enemy Health is more than 2000: Defense +50", starts with Smooth Rock (If the enemy\'s Health is more than 2000: Mult is doubled) — an anti-high-HP boss kit. The Once Prince: 100 HP, 1000 Gold, "Full Regeneration: Heals fully at the end of combat", starts with Crown (Three of a Kind: Combo Points: +100) — big money, low HP. (Official: heroes page)',
  },
  {
    tier: 'B',
    items: ['The Prisoner', 'The Dunce'],
    note: 'Niche conditional perks. The Prisoner: 150 HP, 300 Gold, "Underdog\'s Determination: Become Deadly when under 50% Health", starts with Shackles (For each die in attack: +5 Dice Points, +5 Health) and "Plus 2 consumable slots instead of 1". The Dunce: 150 HP, "Lucky Dunce: Starts with 7 dice, but only 4 item slots", starts with Feathers (Six of a Kind: Mult +7); note the Dec 9 patch cut The Dunce starting gold from 200 to 50 (heroes page still says 200). (Official: heroes page; Steam News Dec 9, 2026)',
  },
  {
    tier: 'C',
    items: ['Relic-style reroll items', 'Wolf Tooth Necklace', 'Crown', 'Smooth Rock'],
    note: 'Starting items worth building around once you have the combo: Wolf Tooth Necklace (Huntress start) pays +1 Mult per unused reroll, Crown adds +100 Combo Points to Three of a Kind, Smooth Rock doubles Mult against enemies over 2000 HP, Feathers gives Six of a Kind Mult +7. All values are verbatim from the official items page; the ranking is editorial. (Official: grimkeepgame.com/items/)',
  },
];

const SOURCES = [
  {
    label: 'Official — GrimKeep heroes page (all 7 playable characters: HP, Gold, Perk, Starts With)',
    url: 'https://grimkeepgame.com/heroes/',
    date: '2026-12-29',
  },
  {
    label: 'Official — Steam News: DevLog #11: The Grim Personalities of GrimKeep (November 20, 2026)',
    url: 'https://store.steampowered.com/news/app/3509380',
    date: '2026-12-29',
  },
  {
    label: 'Official — Steam News: Patch Notes: Dec 9, 2026 (The Dunce starting gold 200 to 50)',
    url: 'https://store.steampowered.com/news/app/3509380',
    date: '2026-12-29',
  },
  {
    label: 'Official — Steam News: Patch Notes: Dec 22 - Happy Holidays! (v1.4, Win Badge, Feral unlock fix)',
    url: 'https://store.steampowered.com/news/app/3509380',
    date: '2026-12-29',
  },
  {
    label: 'Official — GrimKeep items page (item wording used in tier C)',
    url: 'https://grimkeepgame.com/items/',
    date: '2026-12-29',
  },
  {
    label: 'Official — Steam store page — GrimKeep (7 playable heroes, 11 dice types, 16 hero skills)',
    url: 'https://store.steampowered.com/app/3509380/GrimKeep/',
    date: '2026-12-29',
  },
];

// 2026-11-09 rule: the tier list must not ship as an empty placeholder. Filled with 4 tiers + sources (2026-12-29).
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">GrimKeep Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The developers publish no hero win rates or power tables. This page ranks{' '}
          <strong className="text-gray-200">which GrimKeep heroes are worth starting or unlocking first</strong> for
          the build of December 22, 2026, using each hero&apos;s official HP, gold, perk and starting item. The full
          write-up is in the{' '}
          <Link href="/guides/grimkeep-all-characters" className="text-amber-400 hover:underline">
            all characters guide
          </Link>{' '}
          and the{' '}
          <Link href="/guides/grimkeep-best-build-and-items" className="text-amber-400 hover:underline">
            best builds and items guide
          </Link>
          .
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

      <section id="sources" className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-gray-400">
          {SOURCES.map((s) => (
            <li key={s.label}>
              <a href={s.url} className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">{s.label}</a>
              <span className="text-gray-500"> — checked {s.date}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          Ranking is editorial, built from the official pages above. The developers publish no win rates or hero
          power tables; the official heroes page is the source for every stat and perk quoted here.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-29: initial list for the build of December 22, 2026 (official heroes page, Steam News Dec 9 and
          Dec 22, 2026, official items page). If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
