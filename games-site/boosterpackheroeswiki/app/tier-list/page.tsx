import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Booster Pack Heroes Relic Tier List (S–C)',
  description:
    "Editorial Booster Pack Heroes relic tier list — which relics to equip first, which carry a build, and which are safe to destroy for slots. Updated 2026-12-07.",
};

// This ranking measures one thing: how much a relic changes a run when you
// build around it. The game does not publish an official tier list, so the
// S–C grouping is editorial, based on the reported effects in
// keyword-results/boosterpackheroes-sources.md. Sources are listed below.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['War Trumpet', 'Electric Banjo', 'Automatic Ballista', 'Giant’s Helmet', 'Mask of the Sun'],
    note: 'Build-defining. These turn a random draw into a plan or solve a whole failure mode on their own.',
  },
  {
    tier: 'A',
    items: ['Horseshoe', 'Titan’s Blood', 'Blue Hat', 'Book of Secrets', 'Magic Ring', 'Shock Needle'],
    note: 'Strong enablers. They carry a specific job or synergy and stay useful for most of a run.',
  },
  {
    tier: 'B',
    items: ['Echoing Bones', 'Bag of Books', 'Heavy Club', 'Scythe', 'Shadow Cloak', 'Golden Hammer'],
    note: 'Solid but conditional. Great when they match your army, mediocre when they do not.',
  },
  {
    tier: 'C',
    items: ['Frozen Sword', 'Rapier', 'Portal Seal', 'Belt of Duplication', 'Ritual Dagger'],
    note: 'Niche or sacrifice-heavy. Only worth a slot inside a specific combo.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Booster Pack Heroes Tier List</h1>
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

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li>
            <strong className="text-gray-200">Official:</strong> Booster Pack Heroes Steam store page (app 4618570)
            — 40 relics at launch; relic system overview. Fetched 2026-12-07.
          </li>
          <li>
            <strong className="text-gray-200">Editorial:</strong> Gamerblurb best-relics guide — ranked top relics and
            effect wording. Fetched 2026-12-07.
          </li>
          <li>
            <strong className="text-gray-200">Community:</strong> TposeGaming all-relics guide — individual effects.
            Fetched 2026-12-07.
          </li>
          <li className="text-gray-500">
            The S–C groupings are our editorial judgment. The game does not publish an official tier list.
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Updated 2026-12-07. If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
          For the full breakdown, see the <a href="/guides/relic-tier-list" className="text-amber-400 hover:underline">relic tier list guide</a>.
        </p>
      </div>
    </div>
  );
}
