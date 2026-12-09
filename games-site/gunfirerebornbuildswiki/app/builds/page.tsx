import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = pageMetadata(
  'Gunfire Reborn Builds 2026: Lunar Melody & Act V',
  'Gunfire Reborn builds 2026: six current archetypes for Lunar Melody and Act V, with weapons, blessings, Gemini links and a free planner. Updated 2026.',
  '/builds',
  ['Gunfire Reborn best builds 2026', 'Gunfire Reborn builds Lunar Melody', 'Gunfire Reborn Act V build', 'Gunfire Reborn Lang Yao build', 'Gunfire Reborn Loong build'],
);

const BUILDS = [
  {
    hero: 'Crown Prince',
    title: 'Painkiller Miasma',
    weapon: 'SMG or Injector',
    blessing: 'Painkiller / Elemental Master',
    gemini: 'Elemental Share',
    focus: 'Elemental',
    why: 'The most gear-independent starter. Apply Corrosion with Smoke Grenade, then spray a high-RoF Lightning or Fire weapon. Miasma clears rooms; Combustion spikes bosses.',
  },
  {
    hero: 'Ao Bai',
    title: 'Dual-Wield Explosives',
    weapon: 'Two launchers or explosive pistols',
    blessing: 'Atomic Bomb / Sustained Dual-Wield',
    gemini: 'Magazine Share or Spore',
    focus: 'Explosion + Battle',
    why: 'Turns dense rooms into craters without demanding headshots. Keep Dual-Wield active and stack blast radius; Magazine Share fixes the reload gap.',
  },
  {
    hero: 'Lei Luo',
    title: 'Lightning Sniper Burst',
    weapon: 'High-CritX sniper',
    blessing: 'Gradual Improvement / Thunder & Glory',
    gemini: 'CritX Share',
    focus: 'Lightning + Weapon',
    why: 'Fatal Current plus a high-CritX sniper deletes elites and chunks bosses. Link CritX to the off-hand so both slots scale together.',
  },
  {
    hero: 'Li',
    title: 'Blazing Meteor Nuke',
    weapon: 'Fast Fire rifle or SMG',
    blessing: 'Blazing Meteor / Flare Calling',
    gemini: 'Elemental Share (Fire)',
    focus: 'Skill + Fire',
    why: 'A room-wide fire nuke. Use a fast Fire weapon to refuel Spiritual Flame, then drop Blazing Meteor on the next spawn cluster.',
  },
  {
    hero: 'Lang Yao',
    title: 'Presto Rain Charge',
    weapon: 'Firefly or Rainbow Arch',
    blessing: 'Presto Rain / Unbidden Notes',
    gemini: 'CritX or Spore',
    focus: 'Charge + Lucky Shot',
    why: 'New in Lunar Melody. Convert charge speed into Lucky Shot chance, take Chosen Note: Bass in Act 2 for Vulnerable, and fire fully charged shots into elites.',
  },
  {
    hero: 'Loong',
    title: 'Aerial Moonburst',
    weapon: 'Launcher',
    blessing: 'Moon Detonation / Clear Shadow Radiance',
    gemini: 'Explosion Range',
    focus: 'Flight + Moonburst',
    why: 'New in Lunar Melody. Stay airborne above ground hazards, carpet arenas with Moonburst, and use Breeze Guard for an instant squad revive.',
  },
];

const FAQ = [
  {
    question: 'Are these builds official?',
    answer: 'No. They are community archetypes assembled from the in-game talent trees and current patch notes. Use them as a starting point, not a tier verdict.',
  },
  {
    question: 'Do I need the Lunar Melody DLC for these builds?',
    answer: 'Only the Lang Yao and Loong builds require Lunar Melody. The other four use base-game or earlier-DLC heroes.',
  },
  {
    question: 'What should I do first in a run?',
    answer: 'Pick one engine: a hero skill, a weapon category and one Gemini link. Do not split ascensions across three trees before the first boss.',
  },
];

export default function BuildsPage() {
  return (
    <>
      <JsonLd data={articleSchema('Gunfire Reborn Best Builds 2026', 'Six current builds for Update 12/8.', '/builds')} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Builds', path: '/builds' }])} />
      <JsonLd data={faqPageSchema(FAQ)} />

      <div className="max-w-5xl mx-auto px-4 py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Update 12/8 · Season 9 · Act V</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Gunfire Reborn Builds 2026</h1>
        <p className="text-gray-400 max-w-3xl mb-2">
          Gunfire Reborn builds 2026: six archetypes that scale from Normal through Reincarnation 10 and Act V: Ancient Emberreach.
          Each build is built around one engine — a hero skill, a weapon category and a Gemini link — rather than one lucky drop.
        </p>
        <p className="text-sm text-gray-600 mb-8">Last updated 2026-12-09 · Version: Update 12/8 (Act V & Season 9)</p>

        <h2 className="text-xl font-bold text-white mb-3">Gunfire Reborn builds 2026 at a glance</h2>
        <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg mb-6">
          <table className="w-full text-sm">
            <thead className="bg-[#13252c] text-gray-300">
              <tr><th className="text-left p-3">Hero</th><th className="text-left p-3">Build</th><th className="text-left p-3">Weapon</th><th className="text-left p-3">Blessing</th><th className="text-left p-3">Gemini</th></tr>
            </thead>
            <tbody>
              {BUILDS.map((build) => (
                <tr key={build.hero} className="border-t border-[#1d3038]">
                  <td className="p-3 text-gray-200 font-medium">{build.hero}</td>
                  <td className="p-3 text-gray-400">{build.title}</td>
                  <td className="p-3 text-gray-400">{build.weapon}</td>
                  <td className="p-3 text-gray-400">{build.blessing}</td>
                  <td className="p-3 text-gray-400">{build.gemini}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="mb-8">
          <img src="/images/build-engine-flow.svg" alt="Diagram of a Gunfire Reborn build as four inputs — hero, weapon, spiritual blessing and Gemini link — feeding one run checklist." className="w-full rounded-lg border border-[#1d3038]" width="900" height="300" />
          <figcaption className="text-xs text-gray-600 mt-2">Original diagram: pick one hero, one weapon category, one blessing and one Gemini link before adding a second damage tree.</figcaption>
        </figure>

        <div className="grid gap-5">
          {BUILDS.map((build, index) => (
            <article key={build.hero} className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
              <div className="flex flex-wrap items-baseline gap-3 mb-3">
                <span className="text-xs text-gray-500">#{index + 1}</span>
                <h2 className="text-xl font-semibold text-white">{build.hero} — {build.title}</h2>
                <span className="text-xs text-amber-400 border border-amber-500/30 rounded px-2 py-0.5">{build.focus}</span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm mb-3">
                <div><dt className="text-gray-500">Weapon</dt><dd className="text-gray-300">{build.weapon}</dd></div>
                <div><dt className="text-gray-500">Blessing</dt><dd className="text-gray-300">{build.blessing}</dd></div>
                <div><dt className="text-gray-500">Gemini</dt><dd className="text-gray-300">{build.gemini}</dd></div>
              </dl>
              <p className="text-sm text-gray-400 leading-relaxed">{build.why}</p>
            </article>
          ))}
        </div>

        <section className="mt-10 space-y-5 text-sm text-gray-400 leading-relaxed">
          <h2 className="text-xl font-bold text-white">How to choose a Gunfire Reborn build in 2026</h2>
          <p>
            Start with the content you actually play. A build that clears normal rooms quickly is not automatically the build that kills Act V bosses. Solo players need a self-contained engine: damage, crowd control and at least one defensive layer. Four-player squads can afford a narrower carry because someone else can revive, freeze or draw aggro. If you queue with random players, favour a hero that does not need the squad to set up its damage.
          </p>
          <p>
            The second decision is range. Sniper and charge builds want open lanes and predictable boss tells; explosive and melee builds want dense spawn clusters. Gunfire Reborn gives every hero a viable path, but it does not give every hero the same margin for error. Crown Prince, Ao Bai and Nona are forgiving because their kits create space or absorb mistakes. Lei Luo and Lang Yao reward positioning and charge timing; if you are still learning Act V, do not start there.
          </p>
          <p>
            The third decision is gear dependence. A build that needs one exact weapon is a lottery ticket. The six builds on this page are written around weapon categories and Gemini links, so a good drop can slot in without restarting the run. That is also why the planner asks for a weapon style rather than a specific gun.
          </p>

          <p>
            Solo and co-op change the ranking more than raw damage does. In solo, a build needs its own aggro reset, its own defence and its own boss damage. In co-op, you can specialize: one player freezes, one applies Vulnerable, one brings the revive. That is why Nona and Loong look better in a squad than their raw numbers suggest, and why a glass-cannon Lei Luo can be the best pick when someone else is holding the line.
          </p>
          <p>
            If you play with randoms, assume no one will cover you. Bring a build that can start its engine without a setup combo, and keep one defensive scroll even if it costs damage. A dead carry contributes nothing; a slightly slower carry that survives the pack is worth more over a full Act.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Build checklist by act</h2>
          <p>
            <strong className="text-gray-200">Act 1:</strong> lock the engine. Take the spiritual blessing that matches your hero, put early ascensions into one tree, and do not split points across three colours. A finished first tree beats three half-finished ones.
          </p>
          <p>
            <strong className="text-gray-200">Acts 2–3:</strong> finish the Gemini link and start watching for one defensive scroll. Spirit Feline, Paranormality or Phantom Skin are worth a detour. If your build needs a specific scroll to function, it is not a beginner build.
          </p>
          <p>
            <strong className="text-gray-200">Acts 4–5:</strong> damage is usually online; survival is not. Cap big hits, add movement speed, and stop chasing a second damage tree. Act V adds lava, vertical space and Zhulong&apos;s burst; a build that cannot survive one mistake will not see the second phase.
          </p>
          <p>
            <strong className="text-gray-200">Reincarnation 7–10:</strong> treat every elite pack as a boss. Clear from cover, reset your cooldowns, and keep one escape tool. The enemy speed and damage scaling punish greed far more than low DPS.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Build by goal</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Goal</th><th className="text-left p-3">Build</th><th className="text-left p-3">Why</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">First R10 climb</td><td className="p-3">Crown Prince Painkiller</td><td className="p-3">Gear-independent and forgiving.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Boss burst</td><td className="p-3">Lei Luo sniper</td><td className="p-3">Fatal Current plus high-CritX sniper.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Room clear</td><td className="p-3">Ao Bai explosives</td><td className="p-3">No headshot requirement; dense-room delete.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">New DLC charge</td><td className="p-3">Lang Yao Presto Rain</td><td className="p-3">Charge speed into Lucky Shot and Vulnerable.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Co-op safety</td><td className="p-3">Loong Moonburst</td><td className="p-3">Flight, AoE and an instant revive.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-white pt-2">Common build mistakes</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong className="text-gray-200">Building for the weapon you want, not the weapon you have.</strong> Pick a category; let the exact drop decide the rest.</li>
            <li><strong className="text-gray-200">Ignoring defence until R7.</strong> By then, one bad hit can end the run before your damage matters.</li>
            <li><strong className="text-gray-200">Copying a boss build into normal rooms.</strong> Sniper builds lose time to spread-out trash; explosive builds can overkill a single elite.</li>
            <li><strong className="text-gray-200">Treating this page as a tier list.</strong> These are starting points. The tier page explains which heroes have the widest margin, not which build fits your gear.</li>
          </ul>
          <p>
            If you only remember one rule: build one engine, then buy survival. The planner is intentionally shallow for the same reason. It gives you a checklist to test, not a spreadsheet that pretends to know your rolls.
          </p>
        </section>

        <div className="mt-10 bg-[#0e1b20] border border-[#1d3038] rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-2">Build the checklist yourself</h2>
          <p className="text-sm text-gray-400 mb-4">
            Pick a hero, weapon, blessing and scrolls; the planner produces a shareable checklist. No login, no server storage.
          </p>
          <Link href="/build-planner" className="inline-flex bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">
            Open the build planner →
          </Link>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white mb-4">FAQ</h2>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details key={item.question} className="bg-[#0e1b20] border border-[#1d3038] rounded-lg">
                <summary className="px-4 py-3 cursor-pointer text-sm font-medium text-white">{item.question}</summary>
                <div className="px-4 pb-3 text-sm text-gray-400">{item.answer}</div>
              </details>
            ))}
          </div>
        </section>

        <p className="text-xs text-gray-600 mt-8">
          Sources: official Steam news for Update 12/8 and 12/9 (Lunar Melody, Act V, Season 9); in-game talent trees; community build databases. Card names and numbers can change with hotfixes.
        </p>
      </div>
    </>
  );
}
