import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List: Upgrade Priority',
  description:
    "Main Sequence tier list as an editorial upgrade priority: what to build and unlock first in a new Early Access save, with the official basis for every rank.",
};

// Editorial progression priority, NOT a datamined power ranking.
// The game publishes no tier data, no weapon DPS table and no module stats, so
// this list ranks what to build first in a new save and states the documented
// basis for each rank. Do not add invented numbers.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Power generation', 'Scanners and mining ship', 'Ship refinery', 'Science Lab'],
    note:
      'Foundation. The official introduction ties machines and mining drone bays to available power, and the store page describes scanning, refining on the ship and converting manufactured items into research. Skip any of these and nothing downstream runs.',
  },
  {
    tier: 'A',
    items: ['Conveyor belt backbone', 'Splitter Mk. 1', 'Storage containers', 'Mining drone bays'],
    note:
      'Automation. Belts and splitters decide whether the Science Lab stays fed. The Splitter Mk. 1 is configurable and machine outputs can be disabled, so this tier is about control as much as throughput. Container build costs changed in a September 2026 patch.',
  },
  {
    tier: 'B',
    items: ['Slipstream Drive', 'Dock and Shipyard module', 'Trading Outpost visit'],
    note:
      'Reach. Slipstream travel opens other sectors for Cobalt and Graphite, the Shipyard module is where a docked ship is edited, and the Trading Outpost unlocks new blueprints and modules. These are documented progression gates, not optional detours.',
  },
  {
    tier: 'C',
    items: ['Station Plasma Turret', 'Shield Generator Mk. 1', 'Combat-capable ship'],
    note:
      'Security. The Relic Destroyer gates the Interstellar Warp Drive, so defence is progression. Stations have a health value and turret tracking has been patched, but exact damage and shield values are not published.',
  },
  {
    tier: 'D',
    items: ['Interstellar Warp Drive', 'Astronomic Science', 'Xenobiologic Science'],
    note:
      'Expansion. The Interstellar Warp Drive is researched after defeating the Relic Destroyer and opens other star systems, where Astronomic and Xenobiologic science live. Treat this as the long-term horizon rather than a first-week target.',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Main Sequence Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every rank states its official basis.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page ranks <strong className="text-gray-200">what to prioritise first</strong> in a new
          Early Access save: the order in which systems remove your current bottleneck. It is not a
          ranking of weapons, ships or characters by power. Main Sequence does not publish tier data,
          DPS tables or module stat sheets, so any page claiming a precise S-tier weapon is guessing.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Each rank below is a judgement about progression order. The note under each tier states the
          documented system it rests on, so you can disagree with the rank while still trusting the
          facts.
        </p>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-5 items-start">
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
        <h2 className="text-2xl font-bold text-white mb-3">What This List Does Not Rank</h2>
        <ul className="text-sm text-gray-400 space-y-2 list-disc pl-5 leading-relaxed">
          <li>
            <strong className="text-gray-200">Individual weapons and shields.</strong> The official
            material names the plasma cannon, mining laser, Station Plasma Turret and Shield Generator
            Mk. 1, but publishes no damage or shield values.
          </li>
          <li>
            <strong className="text-gray-200">Ship hulls by power.</strong> Ships are player-designed
            module by module, so a hull ranking would rank player blueprints, not game content.
          </li>
          <li>
            <strong className="text-gray-200">Recipes and ratios.</strong> No belt speed, machine cycle
            time or recipe ratio has been published. See the{' '}
            <a href="/guides/conveyor-throughput-factory-ratios" className="text-amber-400 hover:underline">
              factory layout guide
            </a>{' '}
            for how to measure your own line.
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Why the Order Looks Like This</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          The order follows the game&apos;s documented dependencies rather than a preferred playstyle.
          Power gates machines and drone bays. Scanning and refining produce the materials a station
          needs. Science Labs convert manufactured items into research, which unlocks the modules that
          make later tiers possible. Slipstream travel then opens the sectors that hold Cobalt and
          Graphite, and the Relic Destroyer gates the interstellar drive.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          A player who prefers combat can move defence earlier without breaking the logic. A player who
          prefers building can delay the Trading Outpost trip. The one order we would not recommend is
          scaling machines before power, because every later system inherits the brownout.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h2 className="text-white font-semibold mb-2">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-1 list-disc pl-5">
          <li>
            <a
              className="text-amber-400 hover:underline"
              href="https://store.steampowered.com/app/2487190/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Steam store page (app 2487190)
            </a>
            , fetched 2026-11-29: the mining-to-station loop, module design, co-op, and the absence of published stat tables.
          </li>
          <li>
            <a
              className="text-amber-400 hover:underline"
              href="https://store.steampowered.com/news/app/2487190"
              rel="noopener noreferrer"
              target="_blank"
            >
              Steam official announcements and patch notes
            </a>
            , fetched 2026-11-29: power requirements, Science Labs, the Slipstream and warp progression, the Trading Outpost, and module cost changes.
          </li>
        </ul>
        <h2 className="text-white font-semibold mt-4 mb-2">Update Log</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          This is an editorial priority list for game version 1.0 (Early Access launch, 2026-11-29). If
          you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
