import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Warhammer Survivors Tier List: Unlock Priority Order',
  description:
    'A Warhammer Survivors tier list for unlock priority: which champions are default, which to buy with gold next, and which rescues are worth the detour.',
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
    items: ['Malum Caedo', 'Neave Blacktalon', 'Lorai, Child of the Abyss', 'Juntar Bernskyn'],
    note:
      'Start here — default champions. The community unlock table lists these four as available from the beginning, and official material names Malum Caedo and Neave Blacktalon. No gold, challenge or rescue required. Champion power values: not published.',
  },
  {
    tier: 'A',
    items: ['Brother Luca Amasius', 'Sister Superior Amalia Novena'],
    note:
      'Buy next — gold unlocks. Official material confirms gold is the between-run meta currency; the 200 and 400 gold costs are community-reported. They are the fastest deliberate unlocks because they do not need stage progress. Power values: not published.',
  },
  {
    tier: 'B',
    items: [
      'Trooper Bartosz Kozlowski',
      'The Legend of Catachan',
      'K9 Mastiff',
      'Sebastian Yarrick',
      'Saint Celestine',
      'Gotrek Gurnisson',
      'Ulgromthier',
      'Callis',
      'Toll',
      'Rostus Oxenhammer',
    ],
    note:
      'Battlefield rescues. Unlocked by finding each champion in a specific stage; the stage locations are community-reported and version-sensitive. Free, but gated behind stage progress, so slower than a gold purchase. Power values: not published.',
  },
  {
    tier: 'C',
    items: ['Tor Garadon', 'Max Mahon', 'Black Templars Castellan', 'Mephiston'],
    note:
      'Challenge and paint-pot unlocks. Challenges are specific tasks and paint pots need exact colour recipes; both are community-reported. Slowest route and the most likely to change between patches — only these four names could be verified from the community-table excerpt we captured, so the remaining challenge and paint-pot roster slots are not documented here. Power values: not published.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Warhammer Survivors Tier List</h1>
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
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
