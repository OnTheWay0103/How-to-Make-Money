import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Arkheron Tier List: Best Eternals Ranked',
  description:
    "An editorial Arkheron tier list ranking the 10 launch Eternals by ease of use, team value and flexibility, with the evidence behind each placement.",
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
    items: ['Irenna', 'Karriv', 'Leodin'],
    note: 'Forgiving frontline kits with a clear team job. Useful from two pieces, so they contribute before a full set is complete.',
  },
  {
    tier: 'A',
    items: ['Shasur', 'Hollow', 'Penelope', 'Ravah'],
    note: 'Strong and readable, but they reward positioning and setup more than the S-tier anchors do.',
  },
  {
    tier: 'B',
    items: ['Vaton', 'Edani', 'Dahla'],
    note: 'Higher execution or a narrower job. Better once you know the matchups; still viable in the right trio.',
  },
  {
    tier: 'C',
    items: ['Rynshi', 'Grimwold', "Tsu'bo"],
    note: 'Inactive at launch — in the build but not in the launch rotation. Not ranked.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Arkheron Tier List</h1>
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 leading-relaxed space-y-2 list-disc pl-5">
          <li>
            Active launch roster and the inactive trio — Early Access 1.0 patch notes,
            https://www.arkheron.com/en_US/news/provisional-1-patchnotes/ (fetched 2026-12-03).
          </li>
          <li>
            Relic set rule and Eternal transformation — Steam store page,
            https://store.steampowered.com/app/3333850/ (fetched 2026-12-03).
          </li>
          <li>
            Role archetypes and two-piece bonus summaries — 2UpSkill roster guide (community-reported,
            fetched 2026-12-03; pre-launch, may lag balance patches).
          </li>
          <li>Placements are editorial judgment, not win-rate data.</li>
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
