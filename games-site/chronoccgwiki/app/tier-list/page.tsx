import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chrono CCG Priority List: What to Build First',
  description:
    "An editorial priority order for new Chrono CCG players: which deck pieces to build first, what to learn, and which purchases can wait for later.",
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
    items: ['One legal Diver pair', 'Cheap Agents (1–3 energy)'],
    note: 'Start with the deck, not with a single card. A legal deck is 42 cards led by two Divers, and the Divers decide which Syndicates you may use. A same-Syndicate pair narrows the pool but makes every draw more predictable. Cheap Agents matter because the player without the attack token has to block early; the board cap is six Agents.',
  },
  {
    tier: 'A',
    items: ['One Immortalize payoff', 'Fast and Immediate Actions'],
    note: 'Pick one Agent whose Immortalize condition you can meet reliably; the transformation upgrades every copy in your hand and deck, so a supported flip is worth more than three half-supported ones. Fast Actions enter the Chain and pass priority; Immediate Actions do neither, which makes them the cleanest way to interact without giving the opponent a window.',
  },
  {
    tier: 'B',
    items: ['Energy Reserve discipline', 'A second Syndicate (only if needed)'],
    note: 'Up to three unspent Energy Crystals carry into the next round, and Reserve energy can only pay for Actions. Banking energy before a big Action turn is a skill, not a gimmick. Splashing a second Syndicate widens your card pool but costs consistency; do it for a plan, never for one card.',
  },
  {
    tier: 'C',
    items: ['Timeline package', 'Expensive finishers', 'Cosmetics and bundles'],
    note: 'Only one Timeline is active at a time, and its rules apply to both players, so a Timeline package is a commitment rather than a free upgrade. Expensive finishers are worth crafting once your curve can reach them. Store bundles, crystals and cosmetics are optional: finish the functional deck before spending on anything cosmetic.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Chrono CCG Priority List: What to Build First</h1>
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
