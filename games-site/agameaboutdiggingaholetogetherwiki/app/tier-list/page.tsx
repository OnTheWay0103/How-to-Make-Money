import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    "An editorial upgrade priority tier list for A Game About Digging A Hole Together (Patch 1.0.4): backpack, jetpack and heat capacity first, then tools and support items.",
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
    items: ['Backpack capacity (3 → 75 slots)', 'Jetpack', 'Heat capacity'],
    note: 'Highest return in the first runs. The December 12 update lists backpack capacity by level as 3, 6, 12, 20, 30, 50 and 75 slots (Official: Patch note). The Help Center treats heat as a routine limit — cool down at the kiddie pool, carry cold drinks, upgrade heat capacity — and mentions the jetpack as the movement tool guests notice lag on (Official: Help Center). Community tier list agrees: backpack and jetpack first (Community: digging-a-hole-together.wiki).',
  },
  {
    tier: 'A',
    items: ['Shovel', 'Drill'],
    note: 'The shop chart above the shovel upgrades shows which tool is best for which ground, and the first shovel stays useful for sand for quite a while (Official: Help Center). Move to the next tool when the ground changes rather than maxing the shovel.',
  },
  {
    tier: 'B',
    items: ['Hammer (deepest dirt)', 'Lamps', 'Cold drinks'],
    note: 'The hammer is for the deepest dirt, not for rocks (Official: Help Center). Cold drinks are a portable heat reset; community guides call lamps one-use and a recurring cost (Community).',
  },
  {
    tier: 'C',
    items: ['Dynamite', 'Sticky Steps', 'Water balloons'],
    note: 'Dynamite is the official answer to a big rock; Sticky Steps are placed in a wall and stood on, not climbed like a ladder (Official: Help Center). Water balloons are community-listed for cooling lava pockets.',
  },
  {
    tier: 'D',
    items: ['Cosmetic outfits (Bling, Goose)'],
    note: 'Achievements and style only: Bling King requires completing a run in the Bling outfit and Sun\'s out, Gans out requires equipping the Goose outfit (Official: Steam achievements). Buy them after the gear that helps you dig.',
  },
];

const SOURCES = [
  {
    label: 'Official — rokaplay Help Center: A Game About Digging A Hole Together FAQ',
    url: 'https://helpdesk.rokaplay.com/help/a-game-about-digging-a-hole-together',
    date: '2026-12-23',
  },
  {
    label: 'Official — Steam News: Second Quick Update (Dec 12, 2026)',
    url: 'https://store.steampowered.com/news/app/4018610',
    date: '2026-12-23',
  },
  {
    label: 'Official — Steam News: Patch 1.0.4 (Dec 18, 2026)',
    url: 'https://store.steampowered.com/news/app/4018610',
    date: '2026-12-23',
  },
  {
    label: 'Official — Steam achievements: A Game About Digging A Hole Together',
    url: 'https://steamcommunity.com/stats/4018610/achievements/',
    date: '2026-12-23',
  },
  {
    label: 'Community — digging-a-hole-together.wiki: Best Upgrades Tier List',
    url: 'https://digging-a-hole-together.wiki/guides/digging-a-hole-together-best-upgrades',
    date: '2026-12-23',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页
// （lightyearfrontierwiki / sulfurwiki 就这样在线了 3 天）。
// 填好 3–5 层排序 + Sources 后再删掉这段守卫；或按
// docs/STRATEGY-内容生产.md 把本页换成别的页型。


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">A Game About Digging A Hole Together Tier List</h1>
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
          not. It measures <strong className="text-gray-200">upgrade priority for Patch 1.0.4 (December 2026)</strong>, not
          raw power. Rokaplay does not publish upgrade prices, so the dollar order is not ranked; where a number is shown it
          comes from an official patch note.
        </p>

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
        <h2 className="text-2xl font-bold text-white mb-3">What Changes This Order</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li>Patch 1.0.4: the developer lists Maximum Efficiency as &ldquo;Fully upgrade all Tools, Jetpack, Backpack and Heat Capacity,&rdquo; which confirms the four upgrade tracks (Official: Steam achievements).</li>
          <li>The December 12 update raised backpack capacity to 3, 6, 12, 20, 30, 50 and 75 slots, making the early backpack tiers even cheaper to pay off (Official: Steam News).</li>
          <li>Crossplay with Nintendo Switch 2 is unavailable while the Switch 2 version catches up, so platforms in a session are limited to the same build (Official: Patch 1.0.4).</li>
          <li>The store page says a full game is around 2 to 4 hours for a first run and multiple runs are required for the true ending, so long-term upgrades pay off across runs rather than one (Official: Steam store page).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url + s.label}>
              <span className={s.label.startsWith('Official') ? 'text-emerald-400' : 'text-sky-400'}>
                {s.label.startsWith('Official') ? 'Official' : 'Community'}:
              </span>{' '}
              <a href={s.url} className="text-amber-400 hover:underline break-all" target="_blank" rel="noopener noreferrer">
                {s.label.replace(/^(Official|Community) — /, '')}
              </a>{' '}
              <span className="text-gray-500">(checked {s.date})</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-23: Initial editorial list for Patch 1.0.4 (December 2026). See the{' '}
          <a href="/guides/upgrades-and-tools" className="text-amber-400 hover:underline">upgrades and tools guide</a>,{' '}
          <a href="/guides/money-and-runs" className="text-amber-400 hover:underline">money guide</a> and{' '}
          <a href="/guides/updates-and-fixes" className="text-amber-400 hover:underline">patch notes</a> for the reasoning.
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
