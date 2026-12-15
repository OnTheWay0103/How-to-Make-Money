import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Red Ball 4 World and Boss Difficulty Tier List',
  description:
    'Red Ball 4 tier list: editorial difficulty ranking of the five worlds and bosses, based on Steam achievement goals, unlock rates and community reports.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Mine Cave / Boulder Cube (61–75)'],
    note: 'Final world. Community reports describe key-and-door puzzles, spikes, cannons and a boss that never tires: Boulder Cube must be damaged by hitting wall switches to drop ceiling stones. Official Brave knight unlocks at 57.3%, the lowest of the story bosses.',
  },
  {
    tier: 'A',
    items: ['Lunar Space Station / Astro Cube (46–60)'],
    note: 'Gravity-reversal rooms, lasers on moving platforms and closing laser beams in the boss fight. Community guides call Astro Cube the toughest of the regular bosses. Official Safe moon unlocks at 61.8%.',
  },
  {
    tier: 'A-',
    items: ['Box Factory / Mecha Cube (31–45)'],
    note: 'Dense hazard design: punch presses, lasers, conveyor belts, chain trolleys and a Robo Cube puzzle in the Mecha Cube fight. This chapter contains the most level-specific achievements (31, 33, 34, 35, 37, 39, 40, 42, 44).',
  },
  {
    tier: 'B',
    items: ['Deep Forest / Sumo Cube (16–30)'],
    note: 'Adds switches, moving platforms, sawblades and Ninja Cubes that take two hits. Sumo Cube summons sawblades and Ninja Cube waves. Episode 2 - Perfect unlocks at 70.9%.',
  },
  {
    tier: 'C',
    items: ['Green Hills / Monocle Cube (1–15)'],
    note: 'Tutorial world with water, ramps, moving platforms, one cart and the first roller-coaster loop. Monocle Cube is the slowest, most forgiving boss. Episode 1 - Perfect unlocks at 82.1% and early achievements are above 87%.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Red Ball 4 World and Boss Difficulty Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial difficulty ranking of the five Red Ball 4 worlds and their bosses, not an official tier list.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial ranking — world names and boss mechanics come from community sources; level numbers and unlock rates come from Steam.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">how difficult each world and its boss are to clear</strong>.
          Red Ball 4 does not publish an official difficulty tier list or per-level difficulty ratings. The order below is
          editorial judgment based on the official Steam level structure and achievement goals, Steam global achievement
          unlock rates as a rough difficulty proxy, and community descriptions of each world&apos;s hazards and boss phases.
          It does not rank individual levels or claim an official power ranking.
        </p>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-4 items-start">
            <span className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
              row.tier === 'S' ? 'bg-cyan-500/20 text-cyan-400' :
              row.tier === 'A' ? 'bg-green-500/20 text-green-400' :
              row.tier === 'A-' ? 'bg-emerald-500/20 text-emerald-300' :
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
        <h2 className="text-2xl font-bold text-white mb-3">World Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-gray-300 border-b border-[#1d3038]">
                <th className="py-2 pr-3">World</th>
                <th className="py-2 pr-3">Levels</th>
                <th className="py-2 pr-3">Boss</th>
                <th className="py-2 pr-3">Theme / hazards</th>
                <th className="py-2 pr-3">Chapter Perfect unlock</th>
                <th className="py-2">Source basis</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Green Hills</td>
                <td className="py-2 pr-3">1–15</td>
                <td className="py-2 pr-3">Monocle Cube</td>
                <td className="py-2 pr-3">Water, ramps, cart, loop</td>
                <td className="py-2 pr-3">82.1%</td>
                <td className="py-2">Steam achievements + Fandom community</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Deep Forest</td>
                <td className="py-2 pr-3">16–30</td>
                <td className="py-2 pr-3">Sumo Cube</td>
                <td className="py-2 pr-3">Switches, moving platforms, saws</td>
                <td className="py-2 pr-3">70.9%</td>
                <td className="py-2">Steam achievements + Fandom community</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Box Factory</td>
                <td className="py-2 pr-3">31–45</td>
                <td className="py-2 pr-3">Mecha Cube</td>
                <td className="py-2 pr-3">Presses, lasers, conveyor belts</td>
                <td className="py-2 pr-3">65.5%</td>
                <td className="py-2">Steam achievements + Fandom community</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Lunar Space Station</td>
                <td className="py-2 pr-3">46–60</td>
                <td className="py-2 pr-3">Astro Cube</td>
                <td className="py-2 pr-3">Low gravity, lasers</td>
                <td className="py-2 pr-3">60.3%</td>
                <td className="py-2">Steam achievements + Fandom community</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-white">Mine Cave</td>
                <td className="py-2 pr-3">61–75</td>
                <td className="py-2 pr-3">Boulder Cube</td>
                <td className="py-2 pr-3">Keys, spikes, cannons</td>
                <td className="py-2 pr-3">57.3%</td>
                <td className="py-2">Steam achievements + Fandom community</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Unlock rates from Steam&apos;s global achievement percentages API (2026-12-15). World names and boss names are
          community-sourced; Steam itself only references episodes and bosses. Editorial tiers are based on the official
          descriptions above. See the{' '}
          <Link href="/guides/boss-guide" className="text-amber-400 hover:underline">boss guide</Link> for fight phases,{' '}
          <Link href="/guides/walkthrough-guide" className="text-amber-400 hover:underline">walkthrough</Link> for level notes and{' '}
          <Link href="/guides/achievements-guide" className="text-amber-400 hover:underline">achievements guide</Link> for all 80 goals.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>
            Official —{' '}
            <a href="https://store.steampowered.com/app/5030470/Red_Ball_4/" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Red Ball 4 Steam store page (appid 5030470)
            </a>{' '}
            and appdetails API: 75 levels, boss battles, 80 achievements (checked 2026-12-15)
          </li>
          <li>
            Official —{' '}
            <a href="https://steamcommunity.com/stats/5030470/achievements" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Steam achievement stats page for Red Ball 4
            </a>
            : episode boss, Perfect and Champion achievement wording (checked 2026-12-15)
          </li>
          <li>
            Official —{' '}
            <a href="https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5030470" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Steam global achievement percentages API
            </a>
            : unlock rates used in the table (checked 2026-12-15)
          </li>
          <li>
            Community —{' '}
            <a href="https://flashgaming.fandom.com/wiki/Red_Ball_4" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Red Ball 4 Fandom wiki
            </a>{' '}
            and{' '}
            <a href="https://red-ball-4.fandom.com/wiki/Red_Ball_4_Wiki" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Red Ball 4 Wiki
            </a>
            : world names, hazard themes, boss names and mechanics (checked 2026-12-15 via search index)
          </li>
        </ul>
        <p className="text-gray-400 text-sm leading-relaxed mt-3">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
