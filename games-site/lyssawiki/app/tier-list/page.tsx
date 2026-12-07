import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    "LYSSA: Goddess of Rage tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.",
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
// Measures: unlock priority and practical impact for a new account — not a
// datamined power score. Each rank is grounded in the official wiki's
// commander abilities and unlock conditions plus the Steam store description.
// No damage numbers or win rates are published for LYSSA commanders, so none
// are quoted here.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Ethan'],
    note: 'Free to all players, versatile, and easy to learn. Damages all enemies, summons mercenaries, and buffs allied Peacekeepers, so he works with a mixed starter squad.',
  },
  {
    tier: 'A',
    items: ['Melissa', 'Ceres', 'Rachie'],
    note: 'League-locked and strong once reached. Melissa stuns all enemies and buffs ranged (League 22); Ceres executes wounded enemies and deploys four units (League 24); Rachie counters attackers and buffs Freemen (League 25).',
  },
  {
    tier: 'B',
    items: ['Gia', 'Roxie'],
    note: 'Event-locked through News Square events, so you cannot plan an early account around them. Gia poisons then executes wounded and deploys permanent units; Roxie summons explosives, suppresses abilities, and drops health stims.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">LYSSA: Goddess of Rage Tier List</h1>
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
        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
          <li>
            Official LYSSA wiki, Commanders — abilities and unlock conditions:{' '}
            <a href="https://lyssa.wiki.gg/wiki/Commanders" className="text-amber-400 hover:underline">
              lyssa.wiki.gg/wiki/Commanders
            </a>{' '}
            (fetched 2026-12-07)
          </li>
          <li>
            Steam store page — free to play, commander skills power up the deck:{' '}
            <a href="https://store.steampowered.com/app/5096020/" className="text-amber-400 hover:underline">
              store.steampowered.com/app/5096020
            </a>{' '}
            (fetched 2026-12-07)
          </li>
          <li>
            Community mercenary tier list by CrusaderS and Roxanne (official wiki) — S/A/B/C/D/E definitions:{' '}
            <a
              href="https://lyssa.wiki.gg/wiki/Guides/Mercenary_Tier_List_by_CrusaderS_and_Roxanne"
              className="text-amber-400 hover:underline"
            >
              lyssa.wiki.gg/wiki/Guides/Mercenary_Tier_List_by_CrusaderS_and_Roxanne
            </a>{' '}
            (fetched 2026-12-07)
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
