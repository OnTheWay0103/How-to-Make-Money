import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Drunken Goddess Reflux Tier List: Best Cards and Upgrades',
  description:
    'Editorial Drunken Goddess Reflux card tier list for Ver.1.0.2 (December 17, 2026): which Drunken Deception cards and Sin Souls to unlock and upgrade first.',
};

// Editorial priority ranking for Drunken Goddess Reflux. The developers publish no card
// win rates or power tables; card names and the achievement list are official (Steam,
// checked 2026-12-30), while thresholds and per-level effects are community-compiled
// [Community]. The tier placement is editorial judgment based on those numbers.
// Long-form reasoning lives in content/guides/drunkengoddessreflux-cards.md and
// content/guides/drunkengoddessreflux-best-builds-and-combos.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Check', 'Demon\'s Blessing', 'Bell of Confusion'],
    note: 'The core of every turn and every Overkill. Check (basic, Lost Souls I to III: thresholds 1 / 13 / 25 / 37; reveals one glass, 30 / 60 / 90% chance of a second) is played on nearly every turn. Demon\'s Blessing (Mammotreau / Greedy Soul I, 50 coins; 10 / 22 / 34 / 46) multiplies one glass x2 to x5 ABV — the multiplier that turns a win into an Overkill (Femme at max + 10 or more), which is needed from Level 3 to open Femme\'s room and the Goddess Fragment route. Bell of Confusion (Belphemead / Slothful Soul I, 50 coins; 10 / 22 / 34 / 46) forces Femme to drink two glasses, always works at MAX, and completes the Overkill combo. (Community card tables; card names in the official Steam achievement list)',
  },
  {
    tier: 'A',
    items: ['Breakthrough', 'Doping', 'Pukey Kiss'],
    note: 'High-value tools that change what a bad turn costs. Breakthrough (Satavodka / Wrathful Soul I, 50 coins; 2 / 14 / 26 / 38) smashes one glass and skips your drink, and gives 1-2 Checks next draw at higher levels. Doping (Beelzebourbon / Gluttonous Soul I, 50 coins; 1 / 13 / 25 / 37) creates Demon\'s Liver status cards that cut your intake by 1-4 per glass for two turns. Pukey Kiss (Asmoretto / Lustful Soul I, 50 coins, unlocked after an Overkill room visit; max - 4 to max - 1) moves that turn\'s intake onto Femme and is required to win the Goddess Fragment — A rank only because it is situational (near your max) and slow to unlock. (Community; Pukey Kiss is an official achievement name)',
  },
  {
    tier: 'B',
    items: ['Double Fist', 'Heaven or Hell', 'Cool Off'],
    note: 'Useful, with a catch. Double Fist (basic; 2 / 14 / 26 / 38) drinks two glasses and starts selection immediately, with a 10-50% chance to halve your intake — strong as a finisher after Check and Blessing, awkward before them. Heaven or Hell (Lucifabsinthe / Prideful Soul I, 50 coins; 2 / 14 / 26 / 38) flips a coin to turn a glass into Water (-3) or Hellspirytus (9); the MAX coin (10% speed) is easiest to time. Cool Off (basic; 2 / 14 / 26 / 38) cuts current intoxication by 8-10 but permanently lowers your max, and chaining it to zero routes to the rare SELF-POLLUTION bad ending (2.5% of players) — emergency brake only. (Community)',
  },
  {
    tier: 'C',
    items: ['Resetting Shot', 'Bad Buzz', 'Resetting your hand'],
    note: 'Situational or drawback cards. Resetting Shot (Leviavit / Envious Soul I, 50 coins; 2 / 14 / 26 / 38; often appears after swallowing several other Sin Souls) rerolls your hand into random cards, with a 25 / 50 / 100% chance of a bonus Check — fine when your hand is full of dead Cool Offs, otherwise a last priority. Bad Buzz is not a pick: Femme\'s Hangover rule turns a random card into it (+1 to +4 per glass for two turns). Demon\'s Liver, by contrast, is a positive status from Doping and should be kept. (Community)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam achievements list for Drunken Goddess Reflux (card names Drunken Deception, Pukey Kiss, Bad Buzz; achievement names)',
    url: 'https://steamcommunity.com/achievements/4150720',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam store page (Drunken Goddess Reflux, Drunken Deception cards mention in Ver.1.0.1 note)',
    url: 'https://store.steampowered.com/app/4150720/Drunken_Goddess_Reflux/',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam News: Patch Notes Ver.1.0.1 (December 11, 2026; pause while a card is active, View Hand button)',
    url: 'https://store.steampowered.com/news/app/4150720',
    date: '2026-12-30',
  },
  {
    label: 'Community — Community-compiled Drunken Deception card tables (thresholds and per-level effects; unverified against game files)',
    url: 'https://drunkengoddessrefluxs.wiki/guides/cards/',
    date: '2026-12-30',
  },
  {
    label: 'Community — Community-compiled Femme\'s Deception rules (Hangover / Bad Buzz, Last Call, Brain Fog)',
    url: 'https://drunken-goddess.wiki/rules',
    date: '2026-12-30',
  },
];

// 2026-11-09 rule: the tier list must not ship as an empty placeholder. Filled with 4 tiers + sources (2026-12-30).
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Drunken Goddess Reflux Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial card and upgrade priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — card names are official; thresholds and effects are community-compiled.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The developers publish no card win rates or power tables. This page ranks{' '}
          <strong className="text-gray-200">which Drunken Deception cards and Sin Souls are worth unlocking or upgrading first</strong>{' '}
          for Ver.1.0.2 (December 17, 2026), based on the community-compiled per-level tables. The full card list with
          every threshold is in the{' '}
          <Link href="/guides/drunkengoddessreflux-cards" className="text-amber-400 hover:underline">
            all cards guide
          </Link>
          , the combinations are in the{' '}
          <Link href="/guides/drunkengoddessreflux-best-builds-and-combos" className="text-amber-400 hover:underline">
            best builds and combos guide
          </Link>
          , and the drink values behind each Sin Soul are on the{' '}
          <Link href="/guides/drunkengoddessreflux-drinks-and-abv" className="text-amber-400 hover:underline">
            drinks and ABV page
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
          Ranking is editorial, built from the sources above. Card names and the achievement list are official (Steam);
          the developers publish no win rates or card power tables, and the thresholds quoted are community-compiled
          and have not been verified in-game on this site.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-30: initial list for Ver.1.0.2 (December 17, 2026), built from Steam achievement and store text plus
          community card tables. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
