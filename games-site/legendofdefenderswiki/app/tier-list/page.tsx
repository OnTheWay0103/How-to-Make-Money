import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    "Legend of Defenders tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.",
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
// Editorial ranking. No official tier list or stat table exists for Legend of
// Defenders, so every row below is a judgment built from the released roster,
// the official patch notes, and community-documented runs. It answers one
// narrow question: which units give the most per gold and per recruit at the
// current patch. "Best" is conditional because the game has no level cap.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Flame Gun', 'Mag Ranger', 'Forger', 'Blaze Tower', 'Dragon Mom'],
    note: 'Start here. Flame Gun is free and carries the first waves; Mag Ranger brings multi-skill ice damage; Forger stores castle HP, which is the actual failure condition; Blaze Tower is the top damage source in a fresh run; Dragon Mom adds a summon that scales with skill levels.',
  },
  {
    tier: 'A',
    items: ['Ice Angel', 'Cryomancer', 'Ember Mage', 'Frost Gun', 'Zap-Ranger', 'King Shield', 'Sky Hunt', 'Siege Bow'],
    note: 'Strong once the team commits to one element. Ice Angel and Cryomancer anchor control, Ember Mage and Frost Gun clear packs, Zap-Ranger adds lightning, King Shield brings holy damage. Sky Hunt is the anti-air answer and Siege Bow is the manually aimed starter cannon.',
  },
  {
    tier: 'B',
    items: ['Moon Blade', 'Markswoman', 'Toxmaster', 'Mad Doctor', 'Zap Dancer', 'Thorn Tower', 'Ice Turret', 'Fire Tree Turret'],
    note: 'Useful but narrower. Moon Blade and Markswoman are physical single-target units without elemental synergy; Toxmaster and Mad Doctor are damage-over-time specialists; Zap Dancer is a summoner; the three turrets are solid second choices when the element fits.',
  },
  {
    tier: 'C',
    items: ['Automancer', 'Time Bard', 'Hen Gen', 'Bloom'],
    note: 'Conditional. These appear in the roster, but their element or role was not confirmed in the sources checked on 2026-12-02. Level them to 5 to unlock the signature skill before judging, and do not spend shards on them first.',
  },
  {
    tier: 'Situational',
    items: ['Solar Turret', 'Captains', 'Gems'],
    note: 'Not a power rank. Solar Turret deliberately buffs incoming enemies for more gold and EXP, so it is a difficulty slider. Captains occupy a separate slot whose unlock condition is unconfirmed. Gems are team-wide buffs and should be judged by the slot they free up, not by rarity.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Legend of Defenders Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-2">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>
      <p className="text-xs text-gray-500 mb-8">
        Version checked: <strong className="text-gray-400">1.1.4 (2026-11-29)</strong>. Rankings are editorial and subject to change;
        the developers have never published a tier list, stat table or recruit probability.
      </p>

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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mb-4">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li><strong className="text-emerald-400">Official:</strong> Steam store page and AppDetails for app 4740930 (checked 2026-12-02); official patch notes 1.1.1–1.1.4 (2026-11-15 to 2026-11-29).</li>
          <li><strong className="text-sky-400">Community:</strong> legend-of-defenders.wiki — Heroes and Towers, Best Heroes (checked 2026-12-02).</li>
          <li><strong className="text-amber-400">Editorial:</strong> tier placement on this page. No damage multipliers or drop rates are claimed.</li>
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
