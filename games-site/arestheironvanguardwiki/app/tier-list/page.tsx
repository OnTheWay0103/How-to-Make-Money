import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ARES: The Iron Vanguard Tier List: Best Classes',
  description:
    "ARES: The Iron Vanguard tier list for December 2026: Hunter, Warlord, Warlock, Engineer and Ranger ranked by community consensus and official role design.",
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
    items: ['Hunter'],
    note: 'Dual blades, high mobility and explosive combos. Community tier lists consistently put Hunter at the top for skilled players; the cost is close range and low forgiveness. This is community consensus, not an official Com2uS ranking.',
  },
  {
    tier: 'A',
    items: ['Warlord', 'Warlock'],
    note: 'Warlord is the safest starter: hammer and shield, the only dedicated Block, and counter damage. Warlock is the area-farming specialist with ranged cosmic magic. Both are strong without a specific high-grade suit.',
  },
  {
    tier: 'B',
    items: ['Engineer'],
    note: 'Heavy gauntlet, drones and bombardment. Strong in encounters that reward setup and area control, but more conditional and more knowledge-dependent than the A-tier classes.',
  },
  {
    tier: 'NR',
    items: ['Ranger'],
    note: 'Added November 18, 2026 with the Steam launch. Long bow main weapon and chain sword sub-weapon. Too new for a settled community verdict, so it is not ranked rather than guessed.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">ARES: The Iron Vanguard Tier List</h1>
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

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-gray-400 leading-relaxed">
          <li>
            <strong className="text-gray-200">Official:</strong> class role descriptions and Suit Change system — Hive minisite,{' '}
            <a href="https://event.withhive.com/ci/minisite/main/aresglobal" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">event.withhive.com</a>{' '}
            (fetched 2026-12-04).
          </li>
          <li>
            <strong className="text-gray-200">Official:</strong> Steam description and Ranger class —{' '}
            <a href="https://store.steampowered.com/app/5366290/" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">Steam store page</a>{' '}
            and Com2uS Steam launch release (fetched 2026-12-04).
          </li>
          <li>
            <strong className="text-gray-200">Community:</strong> Hunter S-tier, Warlord A-tier and Warlock farming assessment —{' '}
            <a href="https://free-apps-android.com/ares-the-iron-vanguard/" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">free-apps-android</a>{' '}
            (published 2026-10-23).
          </li>
          <li>
            <strong className="text-gray-200">Editorial:</strong> the tier placements are an editorial synthesis of the sources above; no official tier list exists.
          </li>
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
