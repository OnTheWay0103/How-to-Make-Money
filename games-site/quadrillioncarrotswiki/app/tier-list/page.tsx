import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Unlock First',
  description:
    "An editorial unlock priority tier list for Quadrillion Carrots (December 2026 update): Hold to Pull, Pitchfork, Collector, Carrot Price, Grenade Launcher and more, with sources.",
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Hold to Pull (1 coin)', 'Pitchfork (333 coins)', 'First Collector (450 coins)'],
    note: 'The first hour. Hold to Pull turns tapping into holding for a single coin; the Pitchfork is the first tool that digs a whole patch and the store page names it as a core tool; a Collector at 450 coins starts moving loose carrots while you dig. (Official: Steam store page About This Game; Community: quadcarrots.wiki beginner tips and robot prices.)',
  },
  {
    tier: 'A',
    items: ['Carrot Price tier 1 (1,500)', 'Inventory → automatic boxing', 'Sprint (15)', 'Jump → Double Jump (50 + 120)', 'Carrot Vision (100)'],
    note: 'Income and mobility. Carrot Price tier 1 raises every carrot\'s sale value for the rest of the run; the player unlocks are cheap and speed up every field. Carrot Price total cost across tiers is 69,320 coins with Unlock Radius, so only tier 1 belongs in A. (Official: Steam News removed the final Carrot Price upgrade; Community: quadcarrots.wiki upgrade costs.)',
  },
  {
    tier: 'B',
    items: ['Rake (777)', 'Pitchfork upgrades', 'Plucker + Hauler upgrades', 'First selling point in a new zone'],
    note: 'Mid-game throughput. The Rake gathers loose carrots; the Pitchfork tracks (10,670 coins) clear the bigger mainland fields; robot upgrades (Plucker 15,680 / Hauler 8,550) keep loose carrots from piling up. (Official: Steam store page “grab them with a rake”; Community: upgrade cost table.)',
  },
  {
    tier: 'C',
    items: ['Grenade Launcher (9,000)', 'Carrot Vacuum (6,000)', 'Turbo Motor ultimate (4 Carrot Souls)', 'Beacon (5,000)'],
    note: 'Late-game and boss tools. The Grenade Launcher clears large fields and is the community pick for the Forgotten Island boss; the Vacuum only pulls planted carrots once fully upgraded with Turbo Motor. The Beacon summons robots when moving crews between zones. (Official: Steam store page names all four; Steam News Dec 12 adds the island and boss; Community: ultimate costs.)',
  },
  {
    tier: 'D',
    items: ['Fountains + upgrades (4,490)', 'Boomerang upgrades (18,000)', 'Maxing every track (240,572 total)'],
    note: 'Completion-only. Fountain buffs are temporary (120 s base); Boomerang and the remaining tracks are needed for Weapons of Mass Digging (35.7% of players) and Peak Carrot Performance (54.8%), not for finishing the game. (Official: Steam achievements; Community: 14-group cost table.)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam store page: Quadrillion Carrots (About This Game)',
    url: 'https://store.steampowered.com/app/5152560/Quadrillion_Carrots/',
    date: '2026-12-25',
  },
  {
    label: 'Official — Steam News: Gameplay Improvements & Bug Fixes (Oct 29, 2026) and Day One Patch (Dec 4, 2026)',
    url: 'https://store.steampowered.com/news/app/5152560',
    date: '2026-12-25',
  },
  {
    label: 'Official — Steam achievements: Quadrillion Carrots (global unlock rates)',
    url: 'https://steamcommunity.com/stats/5152560/achievements/',
    date: '2026-12-25',
  },
  {
    label: 'Community — quadcarrots.wiki: Best Upgrades and Tool Order (datamined costs)',
    url: 'https://quadcarrots.wiki/guides/best-upgrades-and-tool-order/',
    date: '2026-12-25',
  },
  {
    label: 'Community — quadcarrots.wiki: Beginner Tips and Tricks',
    url: 'https://quadcarrots.wiki/guides/beginner-tips-and-tricks/',
    date: '2026-12-25',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Quadrillion Carrots Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial unlock priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to buy or unlock first</strong> in the
          December 2026 build (after the December 18 update and the December 12 free expansion). Quadrillion Carrots
          has no classes or PvP, so the tiers measure <strong className="text-gray-200">coins to payback</strong> and how
          much a purchase opens the next part of the game. Tool roles are official (Steam store page); prices and upgrade
          costs are community datamined numbers from quadcarrots.wiki and are marked as such below.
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
          <li>The December 4, 2026 Day One Patch reduced the cost of Sell Point radius upgrades and removed the final Carrot Price upgrade, so Carrot Price tops out lower than the community table first recorded (Official: Steam News Day One Patch).</li>
          <li>The October 29, 2026 update replaced the Pitchfork Reach upgrade with Toss, so Pitchfork upgrade advice older than that date is stale (Official: Steam News Gameplay Improvements).</li>
          <li>The December 12, 2026 free expansion made the Forgotten Island a second +15% Income field and added the Elden Mandrake boss, which is where the Grenade Launcher and Carrot Vacuum earn their place (Official: Steam News Free Expansion; Community: quadcarrots.wiki Forgotten Island guide).</li>
          <li>If you already own a working robot crew (Plucker + Collector + Hauler), tool upgrades move up one tier; if you play slow and manual, Carrot Price stays in A or higher (Editorial).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url + s.label}>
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
          2026-12-25: Initial editorial list for the December 18, 2026 build. See the{' '}
          <a href="/guides/tools-and-upgrades-guide" className="text-amber-400 hover:underline">tools and upgrades guide</a> for
          the full cost tables. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
