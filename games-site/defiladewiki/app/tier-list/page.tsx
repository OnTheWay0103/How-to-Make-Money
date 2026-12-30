import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Defilade Tier List: Factions and Units Ranked by Priority (Dec 2026)',
  description:
    'Editorial Defilade tier list for the December 29, 2026 build: which faction and units to pick first, with official notes, dates and sources for every claim.',
};

// Editorial priority ranking for Defilade. The developers publish no win-rate or power
// tables; the facts quoted here come from the Steam store page, the Steam News announcements
// (ISteamNews API, 38 items, read 2026-12-31) and the developer's pinned Steam Community
// threads. Tier placement is editorial judgment. The long-form write-ups live in
// content/guides/defilade-game-modes-and-factions.md and .../defilade-air-and-vehicles-guide.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['West (start faction)', 'East (start faction)', 'Rebels (start faction)'],
    note: 'All three factions are playable from a Skirmish match; there is no unlock sequence reported in official text. West has the A-10 Warthog ("the A-10s cannon is a real GAU-8 recorded on the range") and Apache / Black Hawk / Bradley / Leopard 2A4 models (December 15 and October 22, 2026). East has the SU-35, the KA-52 attack helicopter ("joins the east", December 16) and the BMP/BMP-3. Rebels are called "a bit like a wild card" with tunnel networks, IEDs, exploding land drones and RPG/AA units stackable on any vehicle (store page). Pick the faction whose style you want — the game offers no "best faction" data. (Official: Steam store page; Steam News)',
  },
  {
    tier: 'A',
    items: ['C-RAM on your HQ', 'Air defence (Gepard, ZU-23, Kub, Verba)', 'Bridge tank', 'Ambulance + medics'],
    note: 'Defensive tools with named, documented effects: a "C-RAM on every HQ that shoots down rockets, shells, bombs and drones" (December 15); December 18 made "air defence 15% more effective" and named the Gepard, ZU-23, Kub and Verba, and December 29 added 10 percent more; the bridge tank lays its own crossing in Frontlines (December 15) and in Defend waves (December 16); the ambulance gained its own medics who "take less damage and everyone shoots them last" (December 17). These are editorially placed here because the official notes describe them as core counters rather than optional extras. (Official: Steam News Dec 15, 16, 17, 18, 29)',
  },
  {
    tier: 'B',
    items: ['Tanks', 'ATGM TEAM', 'FPV drone / one-way drone', 'Grad / howitzer artillery'],
    note: 'Documented numbers only: tanks "are 20% stronger", "3 shells into the front to destroy one, or 4 rockets", main gun 115 m at soldiers and 264 m at vehicles (December 18); ATGM TEAM costs 700 in skirmish, down from 1000 (December 18); one-way drone costs 1700 supply for the East and 1900 for the Rebels (December 21) and is "easier to shoot down, every hit on it does 35% more"; FPV drones now one per 15 seconds per base, up to 4 ready (December 29, v0.1.281); Grad reaches 20 percent further with spread 15 percent wider, howitzer reaches 15 percent less far (December 29). The faction for the Grad and howitzer is not stated in the patch text. (Official: Steam News Dec 18, 21, 29)',
  },
  {
    tier: 'C',
    items: ['AI generals: ECHELON, GAMBIT, DEM, SPEARHEAD', 'Quick Match / lobbies', 'Map generator (Realistic Autumn V2, new desert)'],
    note: 'ECHELON is the default general in Skirmish and Frontlines ("sends its squads out in pairs", December 15); GAMBIT "gathers his army before he attacks, comes around the side and raids your bases" (December 25); DEM answers tricks with "wider flanks, a lot of mines and surprises" (December 15). A community reply adds SPEARHEAD "builds up and waits until it is about 1.8 to 1 ahead" and puts Gambit\'s first attack at "3:30" (Community, 2026-12-31) — treat those numbers as player observation. Difficulty is now DIFFICULTY 25–400% (December 29). Quick Match picks 1v1 or 2v2 (December 17); the lobby list shows up to 50 games at a time (December 15). (Official: Steam News; Community: discussion thread)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam store page and appdetails API: Defilade (factions, defences, price, categories)',
    url: 'https://store.steampowered.com/app/5246700/Defilade/',
    date: '2026-12-31',
  },
  {
    label: 'Official — Steam News: Defilade Early Access Is Finally Here! (December 15, 2026) — modes, jets, C-RAM, bridge tank',
    url: 'https://store.steampowered.com/news/app/5246700',
    date: '2026-12-31',
  },
  {
    label: 'Official — Steam News: Patch Fixes + Balance + Map Edge: v0.1.250 (December 18, 2026) — tank, ATGM, ammo truck, air defence numbers',
    url: 'https://store.steampowered.com/news/app/5246700',
    date: '2026-12-31',
  },
  {
    label: 'Official — Steam News: AI Soldier Logic & Balances Update! (December 29, 2026) — DIFFICULTY 25–400%, Grad, howitzer, air defence',
    url: 'https://store.steampowered.com/news/app/5246700',
    date: '2026-12-31',
  },
  {
    label: 'Official — Steam News: Patch Fixes + Direct Fire and Tunnel Barracks: v0.1.261 (December 21, 2026) — one-way drone, Scud, IED',
    url: 'https://store.steampowered.com/news/app/5246700',
    date: '2026-12-31',
  },
  {
    label: 'Official — Steam News: Patch Fixes + Quick Match + Ambulance Medics + Pop Smoke: v0.1.247 (December 17, 2026)',
    url: 'https://store.steampowered.com/news/app/5246700',
    date: '2026-12-31',
  },
  {
    label: 'Community — Steam Community discussion "What is the difference between the different AIs?" (Gambit / Echelon / Spearhead / Dem comments)',
    url: 'https://steamcommunity.com/app/5246700/discussions/0/519767654848801632/',
    date: '2026-12-31',
  },
];

// 2026-11-09 rule: the tier list must not ship as an empty placeholder. Filled with 4 tiers + sources (2026-12-31).
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Defilade Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for the December 29, 2026 build — not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The developers publish no win-rate or balance table for Defilade, so this page ranks{' '}
          <strong className="text-gray-200">what to pick or build first</strong> in the early access build of December 29,
          2026 (v0.1.281 plus the AI Soldier Logic update), using the official patch notes and the developer&apos;s pinned
          Steam threads. Tier placement is editorial judgment; the facts in each note are quoted from the source and
          dated. Full write-ups are in the{' '}
          <Link href="/guides/defilade-game-modes-and-factions" className="text-amber-400 hover:underline">
            game modes and factions guide
          </Link>{' '}
          and the{' '}
          <Link href="/guides/defilade-air-and-vehicles-guide" className="text-amber-400 hover:underline">
            air and vehicles guide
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
          Ranking is editorial, built from the official pages above. The developers publish no win rates or balance tables
          for Defilade; every number quoted here is from a dated Steam News announcement or the store page.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-31: initial list for the build of December 29, 2026 (Steam News December 15–29, 2026; Steam store page).
          If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
