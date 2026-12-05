import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Psycho-Sleuth Tier List — Cast Priority for New Players',
  description:
    'A Psycho-Sleuth cast priority tier list: which characters and cognitive disorders to understand first as a new player, an editorial ranking updated 5 December 2026.',
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
// This page ranks CAST PRIORITY, not combat power: Psycho-Sleuth has no classes
// or weapon tiers. It answers "which characters and disorders should a new
// player understand first to read the cases?" The ranking is editorial and
// combines official condition details with review/community coverage; names
// are not a strength ranking and no numeric stat is claimed.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Lyle', 'Lena'],
    note: 'Start here. Lyle is the protagonist and unreliable narrator (illusion power), and Lena forces the truth around her. Their conditions define how every scene is framed (NoisyPixel; Steam store page).',
  },
  {
    tier: 'A',
    items: ['Eirys', 'Alice'],
    note: 'Conditions that change what testimony can be trusted. Eirys has selective blindness (sees only Lyle and Lena) and Alice is tied to camera phobia and perception (community-reported; 4Gamers).',
  },
  {
    tier: 'B',
    items: ['Raze', 'Fayse'],
    note: 'Trial-central participants whose statements drive early deductions. Learn their roles as the chapters introduce them; specific abilities are revealed through play (community-reported; YekPeak).',
  },
  {
    tier: 'C',
    items: ['Silas', 'Cotari', 'Hyper', 'Elian', 'Kizuna', 'The Proxy', 'Believers'],
    note: 'Know the names, learn the roles in play. The official fan-creation post lists them, but their conditions are not officially summarised (Steam community post; community-reported roster).',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Psycho-Sleuth Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-2">
          This is a <strong className="text-gray-200">cast-priority ranking for new players</strong>, not a power ranking.
          Psycho-Sleuth has no classes, weapons or levels, so the useful question is which characters and cognitive
          disorders you should understand first to read the cases correctly.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Tiers combine official condition details (Steam store page, official press release) with review and community
          coverage; any character whose ability is not officially summarised is marked community-reported. Editorial
          ranking, updated <strong className="text-gray-200">5 December 2026</strong>.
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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mb-6">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed list-disc pl-5 space-y-1">
          <li>Steam store page — 13 Afflicted premise, disorder examples, single-player: https://store.steampowered.com/app/3432860/ (fetched 2026-12-05)</li>
          <li>Official press release (GamesPress) — disease abilities and cast framing: https://www.gamespress.com/zh-CN/Seeing-Isnt-Believing-Cerebral-Mystery-Visual-Novel-Psycho-Sleuth-Laun (fetched 2026-12-05)</li>
          <li>Steam community fan-creation post — official character roster: https://steamcommunity.com/games/3432860/announcements/detail/684144008188919854 (fetched 2026-12-05)</li>
          <li>NoisyPixel review — Lyle/Lena abilities, 13-character cast: https://noisypixel.net/psycho-sleuth-review/ (fetched 2026-12-05)</li>
          <li>4Gamers and YekPeak — community-reported character and chapter coverage: https://www.4gamers.com.tw/news/detail/83239/psycho-sleuth-steam-very-positive-taiwan-japan-top-sellers and https://yekpeak.com/psycho-sleuth-chapter-four-walkthrough/ (fetched 2026-12-05)</li>
        </ul>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
