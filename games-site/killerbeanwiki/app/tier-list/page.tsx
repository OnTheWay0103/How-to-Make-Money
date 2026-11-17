import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Killer Bean Tier List: What to Prioritise First',
  description:
    'An editorial Killer Bean priority list for Early Access: which modes and activities to do first, what each one teaches, and what remains unconfirmed.',
};

// Editorial priority order, not a weapon power ranking. The game publishes no
// weapon stat table, so a gun tier list would be invented. These tiers rank
// what a new player should do first, and every tier states its basis.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Campaign'],
    note: 'Start here. It is the only complete authored mode and teaches every combat verb: dive, dodge, melee, grenades, special moves, and weapon-skill adaptation. Basis: Steam store page Key Features.',
  },
  {
    tier: 'A',
    items: ['Battle Arena'],
    note: 'Best combat practice. Endless waves escalate into vehicles, aircraft, and mechs, so it exposes target-priority mistakes quickly. Basis: Steam store page; v0070 Battle Arena fixes.',
  },
  {
    tier: 'B',
    items: ['City V2 jobs'],
    note: 'Earn bean bucks through six job types while learning police, gang, and Shadow Agency escalation. Still rough and not a story mode. Basis: City Sandbox update, 20 October 2026.',
  },
  {
    tier: 'C',
    items: ['Multiplayer PvP', 'Conquest'],
    note: 'Play after the campaign. PvP is beta with four guns and ten maps; Conquest is the least publicly documented mode. Both are for variety, not first-week progression. Basis: Multiplayer announcement, 15 August 2026; Steam store page.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Killer Bean Tier List</h1>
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
        <h2 className="text-2xl font-bold text-white mb-3">Why There Is No Weapon Tier List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          Killer Bean does not publish a weapon stat table, and the official announcements do not name the four multiplayer guns.
          A weapon-by-weapon ranking would therefore be invented. If the developer publishes stats or a named arsenal, this page
          will be replaced with a sourced weapon list.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          What the game does confirm is that weapon skills are randomized, so the useful skill is judging a pickup by role:
          range, ammo economy, handling, and crowd answer. The <a href="/guides/weapons-combat-guide" className="text-amber-400 hover:underline">weapons and combat guide</a> explains that framework.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Basis and Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li>Steam store page: campaign, modes, bosses, factions, randomized weapon skills, Early Access roadmap — <a href="https://store.steampowered.com/app/1597080/Killer_Bean/" className="text-amber-400 hover:underline">store.steampowered.com/app/1597080</a> (checked 2026-11-18).</li>
          <li>Steam news, City Sandbox: six job types and bean bucks — <a href="https://store.steampowered.com/news/app/1597080/view/692023294602250683" className="text-amber-400 hover:underline">official announcement, 2026-10-20</a>.</li>
          <li>Steam news, Multiplayer PvP is here!: modes, ten maps and four guns — <a href="https://store.steampowered.com/news/app/1597080/view/545650698257172930" className="text-amber-400 hover:underline">official announcement, 2026-08-15</a>.</li>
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
