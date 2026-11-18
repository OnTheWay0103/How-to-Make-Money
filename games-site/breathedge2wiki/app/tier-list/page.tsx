import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Breathedge 2 Tier List: What to Secure First in Space',
  description:
    'An editorial Breathedge 2 priority list: which systems to secure first in Early Access, the official basis for every tier, and what the game never publishes.',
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
    items: ['Oxygen supply', 'Temperature protection'],
    note: 'Secure these first. The official developer post calls oxygen "the core, the essence, the very soul of the game" and states that safe zones with free or infinite oxygen are gone, so oxygen is a resource. The store page adds temperature to the same warning list. Basis: Steam news, 17 October 2025; Steam store page About the Game.',
  },
  {
    tier: 'A',
    items: ['Screwdriver', 'Cutter', 'Twister', 'Crowbar'],
    note: 'Access beats damage. Patches 0.8.7 and 0.8.8 moved specific doors, crates, grates and lamps onto specific tools, so the tool set determines where you can go. A player with all four documented tools can open every barrier the official notes name. Basis: Steam patches 0.8.7 (4 September 2026) and 0.8.8 (9 September 2026).',
  },
  {
    tier: 'B',
    items: ['Repair access', 'Spare parts for world repairs'],
    note: 'Repairs compete with crafting for the same parts, and the official design post says you will have to choose between gear, a weapon and fixing something important. The post also offers a repair-kit-free workaround: close a torn circuit with something conductive. Basis: Steam news, 3 April 2026.',
  },
  {
    tier: 'C',
    items: ['DIY tool modules', 'Protective suit gear'],
    note: 'These raise your ceiling but cost durability. Item durability is tied to the attached module, the module is lost when it breaks, and a full set of the same protective type grants extra bonuses. Worth investing in once you know which tool you actually use. Basis: Steam news, 3 April 2026; patch 0.8.6 machine durability fix.',
  },
  {
    tier: 'D',
    items: ['Joke modules (e.g. the Leader bust)'],
    note: 'Last. The official post describes a bust that makes space cops salute before attacking. It is a memorable effect and a poor first purchase compared with oxygen or access. Basis: Steam news, 3 April 2026, used here as an example of a non-essential module.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Breathedge 2 Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-2">
          This page ranks <strong className="text-gray-200">what to prioritise first</strong> and states the basis for
          each rank: measured values where the game publishes them, and clearly-labelled editorial judgment where it does
          not.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          It measures <strong className="text-gray-200">how much a system unblocks</strong> — movement, access, survival
          time — not damage, rarity or power. Breathedge 2 publishes no weapon stat table, no character stat table and no
          boss list, so a power ranking would be invented. Read{' '}
          <a href="/guides/survival-mechanics" className="text-amber-400 hover:underline">the survival guide</a> and{' '}
          <a href="/guides/repairs-and-tools" className="text-amber-400 hover:underline">the tool guide</a> for the
          mechanics behind each tier.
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
        <ul className="text-sm text-gray-400 space-y-2 leading-relaxed">
          <li>
            <span className="text-emerald-400 font-medium">Official</span> — Steam store page, About the Game and Early
            Access Q&amp;A: https://store.steampowered.com/app/2412960/ (checked 2026-11-18).
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Official</span> — Steam news, 17 October 2025: oxygen is
            described as the core of the game and safe zones with free or infinite oxygen are gone:
            https://store.steampowered.com/news/app/2412960/view/1813674388974084 (checked 2026-11-18).
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Official</span> — Steam news, 3 April 2026: DIY system, suit
            gear sets, repair decisions and the Leader bust example:
            https://store.steampowered.com/news/app/2412960/view/1828894815560202 (checked 2026-11-18).
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Official</span> — Steam patches 0.8.6, 0.8.7 and 0.8.8 for the
            tool-gate changes and machine durability:
            https://store.steampowered.com/news/app/2412960/ (checked 2026-11-18).
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Checked against build v0.8.11 on 2026-11-18. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
