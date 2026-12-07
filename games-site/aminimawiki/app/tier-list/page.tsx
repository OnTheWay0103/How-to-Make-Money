import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Am I Nima Tier List: Words and Locks Priority Order',
  description:
    "Am I Nima tier list and priority order — which words, locks and ending answers to secure first, with the reasoning and sources behind each rank.",
};

// This game has no classes or weapon tiers, so the tier list is a priority
// order: which words, locks and answer words to secure first to unlock the
// ending routes and the collection systems. Ranks are editorial, but every
// item below is a real in-game word, code or route documented by the sources
// listed at the bottom of the page.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Bunker code 44416664', 'POND cabinet', 'Obsession (Life + Fossil)', 'Fear (Mom + Nima)'],
    note: 'Route-critical or very cheap. The bunker code gates the secret lab ending and the Bunker achievement; POND is seconds of work for a collectible; Obsession is the memory gate on Loop 2; Fear is the direct Carnage trigger.',
  },
  {
    tier: 'A',
    items: ['Repression (Heart + Pretend)', 'Ego (Knowledge + Pride)', 'Acceptance (Death + Forgiveness)', 'Judgement (Mom + Pearl)'],
    note: 'Ending answer words. Repression and Ego open Fissure and several defiance routes; Acceptance and Judgement are the front-door verdict words once you sink deeply with merged memories.',
  },
  {
    tier: 'B',
    items: ['Freedom (Escape + Happy)', 'Surgery (Guts + Hospital)', 'Drown (Dad + Swimming)', 'Mom (Nima + Stranger)'],
    note: 'Utility and collection. Freedom and Surgery are the gentle way to handle Whiskers and the rat; Drown supports the Martyr route; Mom is needed to address Annabelle in several conversations.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Am I Nima Tier List</h1>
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
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1 list-disc pl-5">
          <li>Official: Steam store page, Am I Nima (appid 3224600) — https://store.steampowered.com/app/3224600/ — fetched 2026-12-08</li>
          <li>Community: IndieWalkthrough codes page (POND, 44416664, lab route) — https://indiewalkthrough.com/am-i-nima/codes/ — fetched 2026-12-08</li>
          <li>Community: tposegaming word guide (recipes, hidden words) — https://tposegaming.com/am-i-nima-words/ — fetched 2026-12-08</li>
          <li>Community: ProdigyGamers endings guide (route-to-word mapping) — https://prodigygamers.com/2026/11/30/am-i-nima-all-endings-guide-how-to-unlock-all-11-endings-true-routes/ — fetched 2026-12-08</li>
        </ul>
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
