import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Warhammer Survivors Tier List: Power & Unlock Priority',
  description:
    'A Warhammer Survivors tier list in two lenses: community power tiers for the launch roster, plus our own unlock-priority order for gold and rescue runs.',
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
    items: ['Malum Caedo', 'Neave Blacktalon', 'Lorai, Child of the Abyss', 'Juntar Bernskyn'],
    note:
      'Start here — default champions. The community unlock table lists these four as available from the beginning, and official material names Malum Caedo and Neave Blacktalon. No gold, challenge or rescue required. Champion power values: not published.',
  },
  {
    tier: 'A',
    items: ['Brother Luca Amasius', 'Sister Superior Amalia Novena'],
    note:
      'Buy next — gold unlocks. Official material confirms gold is the between-run meta currency; the 200 and 400 gold costs are community-reported. They are the fastest deliberate unlocks because they do not need stage progress. Power values: not published.',
  },
  {
    tier: 'B',
    items: [
      'Trooper Bartosz Kozlowski',
      'The Legend of Catachan',
      'K9 Mastiff',
      'Sebastian Yarrick',
      'Saint Celestine',
      'Gotrek Gurnisson',
      'Ulgromthier',
      'Callis',
      'Toll',
      'Rostus Oxenhammer',
    ],
    note:
      'Battlefield rescues. Unlocked by finding each champion in a specific stage; the stage locations are community-reported and version-sensitive. Free, but gated behind stage progress, so slower than a gold purchase. Power values: not published.',
  },
  {
    tier: 'C',
    items: ['Tor Garadon', 'Max Mahon', 'Black Templars Castellan', 'Mephiston'],
    note:
      'Challenge and paint-pot unlocks. Challenges are specific tasks and paint pots need exact colour recipes; both are community-reported. Slowest route and the most likely to change between patches — only these four names could be verified from the community-table excerpt we captured, so the remaining challenge and paint-pot roster slots are not documented here. Power values: not published.',
  },
];

// 2026-12-08：社区强度榜（来源见页面 Sources 节）。只列已公开的榜单，
// 不补数值、不把主观排名写成官方结论。
const POWER_S_TIER: { champion: string; weapon: string; why: string }[] = [
  {
    champion: 'Celestant-Prime',
    weapon: 'Hammer of Sigmar (Ghal Maraz)',
    why: 'All stats scale every 1,000 kills, which makes him the strongest long-run pick on the launch list.',
  },
  {
    champion: 'High Abbess Morvenn Vahl',
    weapon: 'Fidelis',
    why: 'High base stats, damage reduction, Sororitas follower synergy and a strong evolution path.',
  },
  {
    champion: 'Saint Celestine',
    weapon: 'Ardent Blade',
    why: 'High mobility, extra redeployments, and she gets stronger after reviving.',
  },
  {
    champion: 'Knight-Commander Pask',
    weapon: 'Battle Cannon',
    why: 'Huge starting Wounds and damage reduction, plus Toughness gains each level. The trade is slow movement.',
  },
  {
    champion: 'Yndrasta, the Celestial Spear',
    weapon: 'Blade of the High Heavens',
    why: 'Boss damage, mobility and sustain all scale; the community list treats her as the boss-killer pick.',
  },
  {
    champion: 'Lieutenant Titus',
    weapon: 'Chainsword',
    why: 'Extra attacks and weapon scaling, then Archeotech at level 13 for a strong late game.',
  },
  {
    champion: 'Trooper Bartosz Kozlowski',
    weapon: 'Lasgun',
    why: 'The best follower/minion scaling on the list, with extra redeployments and good movement.',
  },
  {
    champion: 'Chief Librarian Mephiston',
    weapon: 'Smite',
    why: 'Reliable steady progression, with Red Thirst kill milestones doing the heavy lifting.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Warhammer Survivors Tier List</h1>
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
        <h2 className="text-2xl font-bold text-white mb-3">Community Power Tiers (Launch Window)</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          There is <strong className="text-gray-200">no official tier list</strong> and no published damage
          values. The table below reproduces the S tier from PowerUpGaming&apos;s 11 November 2026 launch
          ranking, which covers all 43 champions. We are relaying the ranking, not endorsing every placement.
        </p>

        <div className="overflow-x-auto mb-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#1d3038] text-left text-gray-400">
                <th className="py-2 pr-4 font-medium">Champion</th>
                <th className="py-2 pr-4 font-medium">Signature weapon</th>
                <th className="py-2 font-medium">Why the launch list puts it in S</th>
              </tr>
            </thead>
            <tbody>
              {POWER_S_TIER.map((row) => (
                <tr key={row.champion} className="border-b border-[#14252b] align-top">
                  <td className="py-2.5 pr-4 text-gray-200 font-medium whitespace-nowrap">{row.champion}</td>
                  <td className="py-2.5 pr-4 text-gray-400">{row.weapon}</td>
                  <td className="py-2.5 text-gray-400 leading-relaxed">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          <strong className="text-gray-200">A tier:</strong> Valius, Lord-Commander Carthalos, Marneus Calgar,
          Brother Luca Amasius, the Black Templars Castellan, Malum Caedo, Neave Blacktalon, Amalia Novena,
          Max Mahon, Lyssa Revenya, Gotrek Gurnisson, Maleneth Witchblade, Aveline Aboye, Chaplain Fo&apos;Baran,
          Shakana Goldenblade, Hendrick the Silver Wolf, Armand Callis and Tor Garadon.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          <strong className="text-gray-200">B tier:</strong> Canoness Aurora Veritas, K9 Mastiff, Hanniver Toll,
          Juntar Bernskyn, Sharynn Azurwrath, Sergeant Furan, Lorai, Major Docheval, Mistress Verentia,
          Rostus Oxenhammer, Ulgromthier, The Legend of Catachan, Technoarcheologist Daedalosus and
          Commissar Yarrick.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          <strong className="text-gray-200">C tier:</strong> Balphamus Vaulk, Lord-Magnate Brokk Grungsson and
          Drekki Flynt.
        </p>
        <p className="text-gray-500 text-xs leading-relaxed mb-4">
          The lists disagree, which is the honest signal that this is early. A separate launch-week ranking
          based on the October demo puts Celestant-Prime, Morvenn Vahl, Kozlowski, Malum Caedo and Neave
          Blacktalon in its S tier; it ranks Malum Caedo S where the 43-champion list ranks him A, and it
          explicitly calls itself &quot;not a final ranking&quot; of the full roster. Neither list uses published
          damage values, because the developer has not released any.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          For the stage side of progression, the new{' '}
          <a href="/guides/warhammer-survivors-stages-guide" className="text-amber-400 hover:underline">
            stages and unlock-order guide
          </a>{' '}
          lists all 16 maps and the level chain.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2">
          <li>
            PowerUpGaming,{' '}
            <a
              href="https://powerupgaming.co.uk/2026/11/11/warhammer-survivors-tier-list-best-characters-ranked/"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Warhammer Survivors Tier List: Best Characters Ranked (November 2026)
            </a>{' '}
            — 43-champion S/A/B/C list, accessed 2026-12-08.
          </li>
          <li>
            Warhammer Survivors Guide Wiki,{' '}
            <a
              href="https://warhammer-survivors-guide.wiki/tier-list/"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Tier List
            </a>{' '}
            — launch-week demo ranking with explicit caveats, accessed 2026-12-08.
          </li>
          <li>
            Steam store page,{' '}
            <a
              href="https://store.steampowered.com/app/3669620/Warhammer_Survivors/"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Warhammer Survivors
            </a>{' '}
            — official roster size and feature list, accessed 2026-12-08.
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
