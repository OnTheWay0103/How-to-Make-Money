import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Funnel Runners Weather and Hazard Tier List',
  description:
    'Funnel Runners weather and hazard tier list: an editorial threat ranking of tornadoes, acid rain, lightning and fires, built from official patch notes.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['End-game F5 tornado', 'Fire Tornado'],
    note: 'Run-ending threats. The match is built around roughly 20 minutes before the final F5 arrives, and the store describes the F5 tornado as the approaching disaster you must escape. Fire Tornadoes, added in Patch #014, absorb heavy fires into a raging column, move significantly faster and ignite everything in their path.',
  },
  {
    tier: 'A',
    items: ['Multi-Vortex tornado', 'Lightning and fallen power lines'],
    note: 'High-damage hazards with unpredictable geometry. Multi-Vortex tornadoes send sub-vortices orbiting the main funnel with unpredictable suction paths. Lightning and live power lines deliver heavy electric damage; a Portable Conductor protects you and nearby teammates from lightning, and Drenched status increases electricity damage.',
  },
  {
    tier: 'B',
    items: ['Acid Rain', 'Fire and burning crops'],
    note: 'Damage-over-time hazards that wear down a run. Patch #020 reworked Acid Rain so contamination builds radiation and locks a fixed portion of maximum Health and Stamina until cured with Iodine Pills. Fire Rework in Patch #018 makes standing near flames build heat gradually before igniting, and high-voltage cables dropped into flammable crop fields can start fires.',
  },
  {
    tier: 'C',
    items: ['Hail', 'Heavy rain (Drenched)', 'Mud Pools', 'Rakes'],
    note: 'Displacement and moderate damage hazards. Hail and Acid damage you without protection, while Umbrella Cover blocks rain, acid rain and hail. Drenched slows movement and increases electric damage. Mud Pools slow you down and Rakes flip into your face when stepped on.',
  },
  {
    tier: 'D',
    items: ['Collapsing structures and debris', 'Sewage pits', 'Bunker end-game fire'],
    note: 'Situational hazards that punish poor positioning. Buildings collapse piece by piece and loot in destroyed areas disappears. Sewage pits trap players and require help or an Effort minigame (which can be disabled in settings). Patch #020 added an end-game Bunker Fire so players cannot camp underground forever.',
  },
];

const HAZARD_TABLE: {
  hazard: string;
  behavior: string;
  counter: string;
  evidence: string;
}[] = [
  {
    hazard: 'F5 tornado (endgame)',
    behavior: 'Final high-priority tornado approaches; match ends when it arrives',
    counter: 'Repair the van and escape before it reaches the city',
    evidence: 'Steam store page; achievement First Escape! (82.6%)',
  },
  {
    hazard: 'Fire Tornado',
    behavior: 'Absorbs heavy fires, moves significantly faster, ignites everything in its path',
    counter: 'Keep clear of fire lines; use cover and open routes',
    evidence: 'Patch #014; Fireproof moodlet on firefighter skin',
  },
  {
    hazard: 'Multi-Vortex tornado',
    behavior: 'Sub-vortices orbit the main funnel with unpredictable suction paths',
    counter: 'Avoid the orbit area; crouch or shelter when caught',
    evidence: 'Patch #014; High Up global rate 91.0%',
  },
  {
    hazard: 'Lightning and live power lines',
    behavior: 'Lightning strikes and fallen cables deal electric damage',
    counter: 'Portable Conductor protects you and nearby teammates; avoid Drenched status',
    evidence: 'Devlog #005, #008; Electrified 43.7%',
  },
  {
    hazard: 'Acid Rain',
    behavior: 'Builds radiation; locks maximum Health and Stamina until cured',
    counter: 'Iodine Pills cure contamination; Umbrella Cover blocks acid rain',
    evidence: 'Patch #020; Devlog #008; On Fire 37.6% for fire exposure comparison',
  },
  {
    hazard: 'Fire',
    behavior: 'Heat builds gradually near flames before igniting; burning drains health',
    counter: 'Fireproof skin reduces fire damage; stay away from burning props',
    evidence: 'Patch #018; Devlog #008; achievements On Fire and Burning moodlet',
  },
  {
    hazard: 'Hail and heavy rain',
    behavior: 'Hail and acid warn and damage exposed players; rain causes Drenched',
    counter: 'Umbrella Cover or buildings; avoid getting soaked before a storm',
    evidence: 'Devlog #008; Patch #020 Hail visual upgrade',
  },
  {
    hazard: 'Mud Pools and Rakes',
    behavior: 'Mud slows movement; rakes flip up when stepped on',
    counter: 'Route around farm hazards; watch your step in Great Plains yards',
    evidence: 'Patch #014; achievements Mud Bath (0.2%) and That Will Leave a Mark (1.4%)',
  },
  {
    hazard: 'Collapsing structures and sewage pits',
    behavior: 'Buildings fall piece by piece; loot disappears in destroyed areas; pits trap players',
    counter: 'Leave unstable buildings early; help trapped teammates or use Effort minigame',
    evidence: 'Devlog #001, #005; Patch #010 Effort minigame',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Funnel Runners Weather and Hazard Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial threat ranking of Funnel Runners weather and environmental hazards, not an official tier list.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial ranking — hazard behavior comes from official Steam patch notes and Devlogs checked 2026-12-18.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Funnel Runners does not publish an official hazard tier list. This page ranks{' '}
          <strong className="text-gray-200">how urgently each weather or environmental hazard should shape your decisions</strong>{' '}
          in a normal run. Tiers combine official descriptions of what each hazard does, official patch notes that added or
          reworked it, and Steam global achievement unlock rates as rough exposure data. Higher tiers can end or cripple a
          run faster. It does not rank items or uniforms, because the game has no published weapon or item power ranking.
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

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Hazard Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-gray-300 border-b border-[#1d3038]">
                <th className="py-2 pr-3">Hazard</th>
                <th className="py-2 pr-3">Official behavior</th>
                <th className="py-2 pr-3">Counter or gear</th>
                <th className="py-2">Evidence</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              {HAZARD_TABLE.map((row) => (
                <tr key={row.hazard} className="border-b border-[#1d3038]/60">
                  <td className="py-2 pr-3 text-white">{row.hazard}</td>
                  <td className="py-2 pr-3">{row.behavior}</td>
                  <td className="py-2 pr-3">{row.counter}</td>
                  <td className="py-2">{row.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Percentages are Steam global achievement unlock rates captured December 18, 2026 from Steam&apos;s public
          achievement API. They measure how many players triggered an event such as being caught by a tornado or hit by
          lightning, not win rates. See the{' '}
          <Link href="/guides/achievements-guide" className="text-amber-400 hover:underline">achievements guide</Link>{' '}
          for the full 53-achievement list and{' '}
          <Link href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</Link>{' '}
          for survival basics.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Why Some Hazards Rank Higher</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          The F5 tornado sits alone at the top because it is the run-ending timer. Everything in the match, including the
          van repair loop, is built around escaping before it arrives. Fire Tornadoes join it in S tier because the official
          Patch #014 notes describe them as moving significantly faster and igniting everything in their path, turning a
          normal route into an active threat.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-3">
          Lightning and live power lines are A tier because they hit hard and are easy to underestimate while looting.
          The Portable Conductor is the direct answer: Devlog #008 says it protects you and close teammates from being hit
          by a lightning bolt. Multi-Vortex tornadoes are A tier because their orbiting sub-vortices make suction paths
          hard to predict.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Acid Rain rose in importance after Patch #020 on December 3, 2026. Radiation now locks a fixed portion of maximum
          Health and Stamina until you take Iodine Pills, so acid exposure can quietly shrink your ability to survive later
          storms. Hail, heavy rain, mud pools and rakes are lower because they slow or hurt you without directly ending the
          run, while collapsing buildings and sewage pits are largely avoidable with careful positioning.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-gray-400">
          <li>
            <strong className="text-gray-300">Official:</strong> Steam appdetails API and store page for Funnel Runners —
            release date, Early Access description and gameplay summary.{' '}
            <a href="https://store.steampowered.com/app/3712080/Funnel_Runners/" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">store.steampowered.com/app/3712080</a>{' '}
            (checked 2026-12-18)
          </li>
          <li>
            <strong className="text-gray-300">Official:</strong> Steam News announcements for appid 3712080 — Devlogs #000,
            #001, #005, #008 and Patch Notes #010, #014, #016, #018, #019, #020.{' '}
            <a href="https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3712080&count=100&maxlength=0&format=json" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">Steam News API</a>{' '}
            (checked 2026-12-18)
          </li>
          <li>
            <strong className="text-gray-300">Official:</strong> Steam achievements page and global achievement percentages
            API for appid 3712080 — exposure rates for High Up, Electrified, On Fire and related achievements.{' '}
            <a href="https://steamcommunity.com/achievements/3712080/" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">Steam achievements</a>{' '}
            (checked 2026-12-18)
          </li>
          <li>
            <strong className="text-gray-300">Official:</strong> Steam global achievement percentages —
            <a href="https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3712080" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer"> API </a>
            (checked 2026-12-18)
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Related Guides</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Read the <Link href="/guides/maps-and-biomes" className="text-amber-400 hover:underline">maps and biomes guide</Link>{' '}
          for where these hazards appear, the <Link href="/guides/van-repair-guide" className="text-amber-400 hover:underline">van repair guide</Link>{' '}
          for the escape objective, and the <Link href="/guides/updates-patch-notes" className="text-amber-400 hover:underline">patch notes guide</Link>{' '}
          for when each weather change landed.
        </p>
      </div>
    </div>
  );
}
