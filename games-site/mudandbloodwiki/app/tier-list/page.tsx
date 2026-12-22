import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mud and Blood Tier List: Best Units and Roles (1.0)',
  description:
    'An editorial Mud and Blood tier list for Steam 1.0: the best classes, unit cards and vehicles ranked by how much they solve suppression, morale and anti-tank.',
};

// Editorial priority ranking, not a datamined power ranking.
// Basis: official Steam store page, 1.0 patch notes (Dec 22, 2026), D-Day patch (Jun 7, 2025),
// No Mercy patch (Oct 6, 2024), plus community references (WarpNav, GameKee, Steam Discussions).
// It measures how much a role helps a small squad survive a 1.0 mission, not raw DPS.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Engineer', 'Gunner', 'Medic', 'Officer'],
    note: 'Core four for a six-man squad. Engineer clears wire and mines and carries bazooka, TNT or flamethrower; nearly every 100-wave community build opens with one (Community: Steam Discussion, GameKee). Gunner provides the suppression that lets a small squad hold a lane (Community: WarpNav, GameKee). Medic is described by community guides as the only unit that can save dying soldiers without items and heals nearby men; 0.4.8 patch notes confirm Trench medics heal per tick based on experience. Officer steadies morale and cohesion, and Campaign added a morale bar to soldier portraits in 0.4.5 (Official: Steam News 0.4.5, 0.4.8; Community: GameKee, WarpNav).',
  },
  {
    tier: 'A',
    items: ['Scout', 'Sniper', 'Bazooka / anti-tank', 'Signaller', 'Sarge'],
    note: 'Strong specialist picks. Scout has double vision, detects ambushes and improves artillery accuracy; St-Lo survivors recommend Scout plus one or two suppression units to breach houses (Community: GameKee, Steam Discussion). Sniper has the longest range and counters enemy snipers, which matters because 1.0 gives 25% of German snipers a scoped G43 (Official: Steam News 1.0). Bazooka teams check again for vehicles in the way before firing and are the reliable answer to Puma, StuG and Panther (Official: Steam News 1.0; D-Day patch). Signaller calls off-map support, but watch dispersion (Community: WarpNav). Sarge is a classic sixth-man pick in community 100-wave builds (Community: Steam Discussion).',
  },
  {
    tier: 'B',
    items: ['Commando', 'Sapper', 'Mortar / grenade troops', 'M7 Priest', 'M10', 'Churchill', 'Greyhound'],
    note: 'Situational but valuable. Commandos brought frag grenades in 0.4.7 and can stealth to objectives; Sappers build fortifications and minefields (Official: Steam News 0.4.7; Community: GameKee, Steam Discussion). Mortar and grenade troops work from covered open positions (Community: WarpNav). The M7 Priest costs 15 TP and fires 105 mm direct or indirect, with German counter-battery risk; M10s are kept behind the line for armour in several builds; a Churchill can absorb fire in front of a trench; Greyhounds keep pressure in Trench mode (Official: Steam News 1.0; Community: Steam Discussion).',
  },
  {
    tier: 'C',
    items: ['French Resistance fodder', 'Extra rookies', 'Early Sherman / Stuart', 'Stationary AT gun'],
    note: 'Lower priority or niche. Trench players advise keeping French units to at most about a tenth of the assault force and not mixing fodder into the main attack (Community: Steam Discussion). Replacing a dead veteran with a 0-XP rookie causes a steep drop in combat power (Community: WarpNav). Some players call most vehicles too expensive and the stationary AT gun good in range but weak in damage (Community: Steam Discussion). These are player opinions, not published stats; no official tier list exists for Mud and Blood.',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam store page and appdetails (appid 1391530)',
    url: 'https://store.steampowered.com/app/1391530/',
    date: '2026-12-23',
  },
  {
    label: 'Official — Steam News: Mud (Mod) and Blood 1.0 (Dec 22, 2026)',
    url: 'https://store.steampowered.com/news/app/1391530/view/448834719639930567',
    date: '2026-12-23',
  },
  {
    label: 'Official — Steam News: Mud and Blood D-Day patch (Jun 7, 2025)',
    url: 'https://store.steampowered.com/news/app/1391530/view/524219173974313382',
    date: '2026-12-23',
  },
  {
    label: 'Official — Steam News: No Mercy mega patch 0.4.7 (Oct 6, 2024)',
    url: 'https://store.steampowered.com/news/app/1391530/view/4704663339706379630',
    date: '2026-12-23',
  },
  {
    label: 'Community — WarpNav: Mud and Blood 1.0 starter guide',
    url: 'https://warpnav.com/mud-and-blood-guide',
    date: '2026-12-23',
  },
  {
    label: 'Community — GameKee: Mud and Blood overview',
    url: 'https://www.gamekee.com/mudandblood/644663.html',
    date: '2026-12-23',
  },
  {
    label: 'Community — Steam Discussion: What is the current best strat for classic?',
    url: 'https://steamcommunity.com/app/1391530/discussions/0/592899068296974727',
    date: '2026-12-23',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Mud and Blood Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial role and priority ranking — not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">how much a role helps a small squad survive a Steam 1.0 mission</strong>:
          suppression, survivability, morale and anti-tank. There is no official tier list for Mud and Blood, and the game does not
          publish unit stats. Each rank rests on official patch notes where a unit behaviour is stated, and on clearly-labelled
          community sources where it is not. Unconfirmed values are marked [Unconfirmed]. For the full reasoning and mode-by-mode
          squads, read the <a href="/guides/best-squad-guide" className="text-amber-400 hover:underline">best squad, classes and weapons guide</a>.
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
          <li>Mode: Classic rewards bunkers and suppression, Campaign rewards scouts and medics, Trench rewards officers, cards and Greyhounds (Official: Steam News 1.0; Community: Steam Discussion).</li>
          <li>Enemy wave: German snipers with scoped G43s and Puma or StuG armour shift anti-tank and Scout value upward (Official: Steam News 1.0; D-Day patch).</li>
          <li>Weather and time: Mazocore rain makes weapons jam more often and snow slows morale recovery (Official: Steam News 1.0).</li>
          <li>Mods: modded runs disable Steam achievements and leaderboard submissions, so keep a vanilla profile for achievement hunting (Official: Steam News 1.0).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url}>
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
          2026-12-23: first version for Steam 1.0. If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
