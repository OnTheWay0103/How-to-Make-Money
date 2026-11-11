import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    'TCG Card Shop Simulator tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.',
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
    items: ['Workbench (shop level 7)', 'Play tables'],
    note:
      'S is "this changes what the game is", not "this earns the most". The Workbench is where the rulebook and the 50-card deck editor live, so the playable Tetramon mode does not exist for you until shop level 7 — that makes leveling the real first goal. Play tables are the only place a duel starts, and the official 0.66 notes say the fee ceiling rises with your store rating, so tables get better the longer you keep the shop healthy.',
  },
  {
    tier: 'A',
    items: ['Card Storage Shelf', 'Restock Card (worker task)', 'Pack Opener Machine', "The Cardinal's Grading"],
    note:
      'A is throughput. The 0.66 notes make the Card Storage Shelf a requirement before workers can restock cards, so shelf plus task is one decision, not two. Pack Opener Machines buy at MY DIY and open packs for you, which is the only official way to open at scale. Grading (0.60) turns spare hits into higher-value stock, and the price graph shows market price per grade instead of one blended number.',
  },
  {
    tier: 'B',
    items: ['Bulk Donation Box', 'Tournament Prize Shelf', 'Tournament app', 'Wall display cases'],
    note:
      'B is reputation and events. The 0.65 notes say customers who take from a Bulk Donation Box have a high chance to leave a good review; reviews and store rating feed the play table fee ceiling. Tournaments (0.70) run 8–32 participants with a fee you set, so they are a second income line plus a reason for customers to stay. Display cases are presentation, not throughput.',
  },
  {
    tier: 'C',
    items: ['Bulk Box / OG Bulk Box', 'Corner Shelf', 'Box Shelf', 'Tetramon Shelf', 'Empty Box Storage', 'Scanner app'],
    note:
      'C is convenience. Bulk boxes went generic in 1.03, and the new OG Bulk Box (Omega Grade) only appears once your bulk value passes $5,000 at a base price of 4000 — so it is a late-game sink, not an early unlock. The extra shelf shapes and Empty Box Storage tidy the shop; the Scanner app (0.62) speeds reordering and raised the per-order box limit to 500. Useful, but none of it gates progress.',
  },
  {
    tier: 'D',
    items: ['Ceiling / floor / wall materials', 'Decoration and posters', 'Seasonal cosmetics'],
    note:
      'D is purely cosmetic: 7 ceiling, 27 floor and 28 wall materials from 0.60, 273 decoration options and 55 community art posters by 1.0, and seasonal items such as the Halloween playmat and card box. None of it is claimed to affect sales by the developer, and we will not pretend it does. Buy it when the shop already works.',
  },
];


// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页
// （lightyearfrontierwiki / sulfurwiki 就这样在线了 3 天）。
// 2026-11-12：本页已按 5 层 + 来源填好，守卫按注释要求删除。


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">TCG Card Shop Simulator Tier List</h1>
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
        <h2 className="text-2xl font-bold text-white mb-3">What This List Is Based On</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          Every rank above is anchored to a published mechanic, not to a hidden table: the Workbench unlock at shop
          level 7 and the 50-card deck editor come from the developer’s 1.0 update post; the fee ceiling that rises
          with store rating, the +8% per worker skill level and the Restock Card requirement come from the 0.66 patch
          notes; grading, pack opener machines and the 7/27/28 material counts come from 0.60; the Bulk Donation Box
          review effect comes from 0.65; tournaments and the 8–32 player size come from 0.70; the $5,000 OG Bulk Box
          threshold and the generic bulk box come from the 1.03 Halloween notes.
        </p>
        <p className="text-gray-500 text-xs leading-relaxed">
          Sources: Steam store page for app 3070070 and the official announcements on{' '}
          <a
            href="https://steamcommunity.com/app/3070070/allnews/"
            className="text-amber-400 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            steamcommunity.com/app/3070070/allnews
          </a>
          , all read on 2026-11-12. The order itself is editorial. The game publishes no per-item profit figures, so no
          tier is justified by a number we made up.
        </p>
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
