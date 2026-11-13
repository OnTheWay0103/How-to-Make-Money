import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Paralives Tier List: First-Week Priorities, Not Power',
  description:
    'Paralives has no class or power tiers. This priority list ranks what to spend time and money on first in Early Access 0.1.9b, with the basis for every rank.',
};

// This game has no classes, weapons or combat power, so a conventional tier
// list would be invented. The ranking below measures one thing: what to
// prioritise with time and money during the first in-game week. Every note
// says whether it rests on an official source, community documentation, or
// editorial judgement. No number is presented as a game stat unless a source
// publishes it; where the game publishes nothing, the note says "not published".
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Hunger', 'Sleep', 'Bathroom', 'Hygiene'],
    note: 'Core Needs first. Community documentation lists these four as the core needs; the game does not publish a needs count or decay rate, so treat the list as community-reported. Low needs distort emotions and Wants, and they hurt work performance. Official patch 0.1.7 adds two cheap fixes: refrigerator food storage and bed assignment.',
  },
  {
    tier: 'A',
    items: ['One job per adult', 'One job-relevant skill'],
    note: 'Income and the skill that gates it. The official store page lists flexible career progression as a key feature. Community documentation says applications use Application Points, some roles require a minimum in a fundamental skill, and listings change daily. Concentrate on one domain instead of spreading points across many skills.',
  },
  {
    tier: 'B',
    items: ['One relationship to level 3', 'Fridge and bed assignment', 'Coffee for shift mornings'],
    note: 'Stability upgrades. Official patch 0.1.7 sets friendship level 3 as the threshold for move-in and hugs. Community documentation says relationship labels level separately and Together Cards appear after roughly 20 minutes of group interaction. Coffee is official: it ignores the sleep need for 2 hours while draining the bathroom need, so it is a bridge, not a replacement.',
  },
  {
    tier: 'C',
    items: ['Four-room house', 'Roof before decoration', 'Terrain and exterior later'],
    note: 'Build only what the household can afford. The official store page advertises grid-less building and even an 8-story mansion, but the October 2026 development update lists disappearing floors and corrupted lots among the bugs the first major update will fix. A one-floor, four-room shell is the lowest-risk build. Basements are not in Early Access yet.',
  },
  {
    tier: 'D',
    items: ['Mods', 'Decorative clutter', 'Extra hobbies and skills', 'Second floor'],
    note: 'Defer until the base loop is stable. Steam Workshop mods are officially supported, but the 0.1.9 known-issues list still includes mods going missing, and the 0.1.7 notes say mods may stop working after updates. Decorative clutter and a second floor add performance and bug surface before they add value.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Paralives Tier List</h1>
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
          not. Paralives has no classes, weapons or combat power, so there is no legitimate strength tier list. The
          metric here is <strong className="text-gray-200">first-week priority</strong>: what keeps a household stable
          and what can wait. No official pay table, needs count or furniture-efficiency value is published, so those
          numbers are not invented here.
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
        <h2 className="text-2xl font-bold text-white mb-3">What Each Tier Measures</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border border-[#1d3038]">
            <thead className="bg-[#0e1b20] text-white">
              <tr>
                <th className="px-3 py-2">Tier</th>
                <th className="px-3 py-2">Question it answers</th>
                <th className="px-3 py-2">Evidence basis</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-t border-[#1d3038]">
                <td className="px-3 py-2 font-semibold">S</td>
                <td className="px-3 py-2">What breaks the household fastest if ignored?</td>
                <td className="px-3 py-2">Official patch notes for fixes; community documentation for the core needs list</td>
              </tr>
              <tr className="border-t border-[#1d3038]">
                <td className="px-3 py-2 font-semibold">A</td>
                <td className="px-3 py-2">What unlocks income and progression?</td>
                <td className="px-3 py-2">Official store page for careers; community documentation for Application Points</td>
              </tr>
              <tr className="border-t border-[#1d3038]">
                <td className="px-3 py-2 font-semibold">B</td>
                <td className="px-3 py-2">What makes the daily loop cheaper?</td>
                <td className="px-3 py-2">Official patch notes 0.1.7; community documentation for relationship labels</td>
              </tr>
              <tr className="border-t border-[#1d3038]">
                <td className="px-3 py-2 font-semibold">C</td>
                <td className="px-3 py-2">What shelter is enough?</td>
                <td className="px-3 py-2">Official store page and 0.1.9 known issues; editorial judgement on build scope</td>
              </tr>
              <tr className="border-t border-[#1d3038]">
                <td className="px-3 py-2 font-semibold">D</td>
                <td className="px-3 py-2">What adds risk before it adds value?</td>
                <td className="px-3 py-2">Official known issues for mods and saves; editorial judgement</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2">
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/app/1118520/Paralives/">
              Steam store page — Paralives
            </a>{' '}
            (Early Access status, careers, building, Workshop), accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://www.paralives.com/news/development-update-october-2026">
              Paralives development update — October 2026
            </a>{' '}
            (economy is “a bit too easy to come by”, planned rebalance, Build Mode bug list), accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/news/app/1118520">
              Steam news — Patch Notes 0.1.7 and 0.1.9
            </a>{' '}
            (coffee, bed assignment, fridge storage, friendship level 3, known issues), accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://paralives.wiki.gg/wiki/Live_Mode">
              Paralives Wiki — Live Mode
            </a>{' '}
            (core needs, Wants, relationship labels), community source, accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://paralives.wiki.gg/wiki/Career">
              Paralives Wiki — Career
            </a>{' '}
            (Application Points, ranks, strikes), community source, accessed 2026-11-14.
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          No official pay table, needs count, decay rate or furniture-efficiency value is published. Anything not
          listed above is editorial judgement and is labelled as such.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Checked against game version 0.1.9b on 2026-11-14. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
