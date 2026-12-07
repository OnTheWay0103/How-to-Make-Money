import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    "Groundwork Simulator tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.",
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Excavator (grading bucket)', 'Wheel loader'],
    note:
      'Core dig-and-load. The excavator opens the working face and, with a grading bucket, covers light finishing; wheel loaders (including the 960 with a 6.2 m³ bucket) move the material. Nothing else matters if the chain cannot dig and load. [Official][Editorial]',
  },
  {
    tier: 'A',
    items: ['Dozer', 'Water pump + wash plant'],
    note:
      'Ground prep and the money step. The dozer grades pads and roads; the wash plant with its water supply is where dug dirt becomes gold, and the Water Pump Pro moves about five times the water of the portable pump. [Official][Editorial]',
  },
  {
    tier: 'B',
    items: ['Hauler / truck + trailer', 'Motor grader'],
    note:
      'Move and finish. Haulers and trucks carry material and equipment; the motor grader finishes haul roads with front and main blades and automatic levelling. Buy when hauling or road condition is your bottleneck. [Official][Editorial]',
  },
  {
    tier: 'C',
    items: ['Quick-coupler attachments', 'Rock crusher', 'Conveyors'],
    note:
      'Force multipliers once the basics run. Quick couplers swap standard, stone and flat grading buckets (plus a tiltrotator); the rock crusher splits boulders into rock, gravel and dirt; conveyors stage material. Upgrade the bottleneck, not the part already keeping up. [Official][Editorial]',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页
// （lightyearfrontierwiki / sulfurwiki 就这样在线了 3 天）。
// 填好 3–5 层排序 + Sources 后再删掉这段守卫；或按
// docs/STRATEGY-内容生产.md 把本页换成别的页型。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Groundwork Simulator Tier List</h1>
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
          not.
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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>
            Official —{' '}
            <a href="https://store.steampowered.com/app/5306540/Groundwork_Simulator/" className="text-amber-400 hover:underline">
              Groundwork Simulator on Steam
            </a>{' '}
            (developer, release date, platforms, co-op, water/wash-loop description).
          </li>
          <li>
            Official —{' '}
            <a href="https://store.steampowered.com/news/app/5306540" className="text-amber-400 hover:underline">
              Steam announcements
            </a>{' '}
            (0.1.4.7 motor grader, 960 wheel loader and quick couplers; 0.1.3.3 Water Pump Pro; 0.1.3.1 mini-map).
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          Tier order is editorial and states its basis. Power, weight and price figures are not officially published, so they are not scored here.
        </p>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-4">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
