import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '1666: Amsterdam Priority List — What to Learn First',
  description:
    'An editorial priority order for 1666: Amsterdam Early Access: which systems to learn first, the official basis for each rank, and what the game never publishes.',
};

// Editorial priority order, not a character or weapon power ranking. Panache has
// published no stat table, no Originals name list and no damage numbers, so a
// "best character" tier list would be invented. These tiers rank what to learn
// first, and every tier states the official basis for its rank.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['The Esbat loop', 'Perfect Dodge'],
    note: 'Learn these first. The Esbat loop (investigate by day, mark the target, confront it at night) is the spine of the game, and patch 0.2.3 rebuilt dodge timing around Perfect Dodge — it staggers the enemy, opens a one-hit knockdown window, and pays bonus Kinesia on the follow-up hit. Basis: Steam store page About the Game; official patch 0.2.3, 16 November 2026.',
  },
  {
    tier: 'A',
    items: ['Day investigation', 'Aaron (cat) routes'],
    note: 'Both feed the loop. Daytime work is where targets are identified and marked; switching to Aaron opens routes Noa cannot take. Basis: Steam store page (gablestones, "Investigate by day. Face your demons at night"); patch 0.2.3 movement fixes for Aaron.',
  },
  {
    tier: 'B',
    items: ['Witch Hunter Level 2 encounters'],
    note: 'A 0.2.3 addition that appears at the highest threat level. It is shielded and stores Kinesia when its defences are struck, so it punishes panic hitting. Worth drilling once the dodge window is reliable. Basis: official patch 0.2.3.',
  },
  {
    tier: 'C',
    items: ['Optional relic hunting', 'Achievements'],
    note: 'Do these after the loop is comfortable. Official material does not publish an achievement list or relic map; community guides cover specific relics, and those steps are marked unconfirmed on this site. Basis: our editorial call; Steam store page lists no achievements total.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">1666: Amsterdam Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking. Start with the{' '}
        <a href="/guides/esbat-boss-guide" className="text-cyan-400 hover:underline">Esbat and boss guide</a>, then the{' '}
        <a href="/guides/combat-witchcraft-guide" className="text-cyan-400 hover:underline">combat and witchcraft guide</a>.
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
