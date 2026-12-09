import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = pageMetadata(
  'Gunfire Reborn Beginner Build Guide (Reincarnation 1–10)',
  'Gunfire Reborn beginner build guide: three starters, a Reincarnation 1–10 route, defensive scrolls and the mistakes that end runs in 2026. Updated.',
  '/beginner-builds',
  ['Gunfire Reborn beginner build', 'Gunfire Reborn beginner guide', 'Gunfire Reborn Reincarnation build', 'Gunfire Reborn Act V beginner'],
);

const STARTERS = [
  {
    hero: 'Crown Prince',
    title: 'Painkiller elemental',
    why: 'Free, forgiving and does not need a specific weapon drop. Smoke Grenade applies Corrosion; a high-RoF Lightning or Fire weapon spreads Miasma.',
    checklist: ['Painkiller at the Act 1 Spiritual Remnant', 'Elemental Share Gemini', 'One defensive scroll before R7'],
  },
  {
    hero: 'Ao Bai',
    title: 'Dual-wield explosives',
    why: 'The simplest room-clear build. Two explosive weapons plus Dual-Wield removes the need for precise headshots.',
    checklist: ['Atomic Bomb or Sustained Dual-Wield', 'Magazine Share if reloads hurt', 'Stack blast radius'],
  },
  {
    hero: 'Nona',
    title: 'Iron Wing safety',
    why: 'If you own Artisan and Magician, Nona is the safest solo pick: Iron Wing draws aggro and can revive you while you learn boss patterns.',
    checklist: ['Iron Wing uptime', 'Pistol mastery', 'Keep a defensive scroll slot'],
  },
];

const FAQ = [
  {
    question: 'How hard is Reincarnation 10 for a beginner?',
    answer: 'It is a large jump from Normal. The main cause of failure is missing defensive layers, not missing damage. Add Spirit Feline, Paranormality or Phantom Skin before pushing R7–R10.',
  },
  {
    question: 'Do I need DLC to clear Act V?',
    answer: 'No. Act V: Ancient Emberreach is part of the free base-game update. The Lunar Melody DLC adds Lang Yao, Loong and four weapons, not the map.',
  },
  {
    question: 'What should I buy first?',
    answer: 'If you want the newest kits, Lunar Melody. If you want classic solo carries, Visitors of Spirit Realm (Li, Xing Zhe) or Artisan and Magician (Nona, Zi Xiao). Wait for a sale; the 12/8 promotion runs until 2026-01-05 (UTC+8).',
  },
];

export default function BeginnerPage() {
  return (
    <>
      <JsonLd data={articleSchema('Gunfire Reborn Beginner Build Guide', 'Starter builds and a Reincarnation 1–10 route for Update 12/8.', '/beginner-builds')} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Beginner', path: '/beginner-builds' }])} />
      <JsonLd data={faqPageSchema(FAQ)} />

      <div className="max-w-4xl mx-auto px-4 py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Start here · Update 12/8</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Gunfire Reborn Beginner Build Guide</h1>
        <p className="text-gray-400 mb-2">
          This Gunfire Reborn beginner build guide covers the route from the first run to Reincarnation 10: three starter builds, the defensive layers that keep runs alive, and the mistakes that cost the most time.
        </p>
        <p className="text-sm text-gray-600 mb-8">Last updated 2026-12-09 · Version: Update 12/8 (Act V & Season 9)</p>

        <h2 className="text-xl font-bold text-white mb-3">Gunfire Reborn beginner build: three starters</h2>
        <section className="space-y-4 mb-10">
          {STARTERS.map((starter) => (
            <article key={starter.hero} className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
              <h2 className="text-lg font-semibold text-white mb-2">{starter.hero} — {starter.title}</h2>
              <p className="text-sm text-gray-400 mb-3">{starter.why}</p>
              <ul className="text-sm text-gray-300 space-y-1">
                {starter.checklist.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <figure className="mb-10">
          <img src="/images/reincarnation-path.svg" alt="Reincarnation route diagram: R1–R3 one hero and weapon, R4–R6 Gemini and defense, R7–R9 survival, R10 and Act V learn Zhulong." className="w-full rounded-lg border border-[#1d3038]" width="900" height="260" />
          <figcaption className="text-xs text-gray-600 mt-2">Original diagram: the Reincarnation route. Damage stops being the bottleneck around R7; defensive layers do.</figcaption>
        </figure>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Reincarnation 1–10 route</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Stage</th><th className="text-left p-3">Focus</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">R1–R3</td><td className="p-3">Learn one hero and one weapon category. Take the first blessing that matches the engine; do not chase a second element.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">R4–R6</td><td className="p-3">Complete the Gemini link and one defensive layer. Start checking Peddlers/Vaults for Spirit Feline or Paranormality.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">R7–R9</td><td className="p-3">Damage is usually enough; survival is not. Cap big hits, add movement speed and avoid greed for a second damage tree.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">R10 + Act V</td><td className="p-3">Expect Zhulong one-shots. Keep a defensive scroll, learn the boss tell, and do not stand in lava while charging a shot.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 space-y-4 text-sm text-gray-400 leading-relaxed">
          <h2 className="text-xl font-bold text-white">The first 10 hours</h2>
          <p>
            Spend the first runs learning one hero, not the whole roster. Crown Prince is the intended starter because his elemental kit gives you both room clear and a boss damage path without needing a specific drop. Ao Bai is the alternative if you prefer explosives and a bigger health pool. Do not switch heroes every run; the game rewards knowing one kit&apos;s cooldowns and ascension timing.
          </p>
          <p>
            Your first permanent upgrades should make the run more consistent, not more explosive. Unlock the talent levels that give you more choices, then spend Soul Essence on the weapons and heroes you actually use. A wider arsenal is less useful than a reliable first build.
          </p>
          <p>
            Do not judge a hero by a single bad run. Gunfire Reborn has a lot of run-to-run variance: a build that never finds its blessing will feel weak, and the same build with the right scroll will feel broken. Give each starter three runs before you decide.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Defensive scrolls to watch</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Scroll</th><th className="text-left p-3">Why it matters</th><th className="text-left p-3">When to take it</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Spirit Feline</td><td className="p-3">Caps a single big hit; stops one-shots.</td><td className="p-3">Before R7 or Act V.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Paranormality</td><td className="p-3">Converts HP into extra Shield for shield heroes.</td><td className="p-3">Crown Prince / Lei Luo / Lang Yao.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Phantom Skin</td><td className="p-3">Adds a defensive layer against burst.</td><td className="p-3">When you keep dying to elites.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Movement speed</td><td className="p-3">Lets you outrun +39% speed elites.</td><td className="p-3">Act IV–V kite fights.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Ability cooldown</td><td className="p-3">More uptime on the skill that keeps you alive.</td><td className="p-3">When defence is a cooldown, not a stat.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-white pt-2">Solo vs co-op</h2>
          <p>
            Solo rewards self-contained kits. Nona is the safest because Iron Wing draws aggro and can revive you; Crown Prince is the best free option because freeze and Corrosion create space. Co-op rewards overlap: one player freezes, one applies Vulnerable, one covers the revive. If you play with randoms, bring a build that does not need setup from others.
          </p>
          <p>
            Do not build four carries. A squad of four glass-cannon builds usually loses to one coordinated elite pack. One defensive utility pick is worth more than a fourth damage page in most Act V runs.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Act V for beginners</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Clear the free base-game update first; you do not need Lunar Melody to enter Act V.</li>
            <li>Learn Zhulong&apos;s burst tell before you try to greed damage. One wipe costs more time than one slow phase.</li>
            <li>Keep a movement tool for the floating isle and lava sections; standing still is the real boss.</li>
          </ul>
        </section>

        <section className="mb-10 space-y-4 text-sm text-gray-400 leading-relaxed">
          <h2 className="text-xl font-bold text-white">After the first clear</h2>
          <p>
            Once you clear the base game, resist the urge to immediately jump into Reincarnation 10. Run the same starter build through a few higher difficulties first. The point is not to prove the build can clear; it is to learn which enemy patterns kill you and which defensive layer fixes it. A player who knows the Act 4 elite timings will outperform a player with a better build and no pattern recognition.
          </p>
          <p>
            Start unlocking options that widen your decisions, not options that add another hero to learn. More weapon choices, more scroll choices and more talent flexibility make every run more consistent. A new hero is fun, but it resets your learning curve; pick one new kit at a time.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">What to unlock first</h2>
          <p>
            Prioritize the talent levels that give you more choices during a run, then the weapons you already use. If you play Crown Prince, unlock the elemental support that makes his kit smoother before buying a cosmetic or a new hero. If you play Nona, invest in the mecha/pistol loop before experimenting with a second archetype.
          </p>
          <p>
            Do not spend resources on a build you have not tested. A weapon or hero that looks strong on a tier list can feel completely different in your hands. Run it once in a low difficulty, then decide. The same rule applies to the Lunar Melody DLC: Act V is free, so you can test the new map before buying the two new heroes.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">When to change your build</h2>
          <p>
            Change one variable at a time. If a run fails, first ask whether you missed a defensive layer, then whether your weapon category matched the hero, then whether the blessing was online. Changing hero, weapon and scrolls at once teaches you nothing. If the same failure happens three runs in a row, change the build; if it happens once, change the plan.
          </p>
          <p>
            Finally, do not copy a build from a video without checking the version. A build recorded before Update 12/8 may still work, but its key interaction may have changed. The builds page and planner here are written for the current patch; use them as a baseline, then verify the card text in-game.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-3">Three mistakes that end runs</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-400">
            <li><strong className="text-gray-200">Splitting ascensions.</strong> Three half-finished trees are weaker than one completed engine.</li>
            <li><strong className="text-gray-200">No defensive scroll.</strong> High Reincarnation damage scales faster than raw HP; cap the big hit first.</li>
            <li><strong className="text-gray-200">Chasing a drop.</strong> Build around a weapon category, not one specific gun that may never appear.</li>
          </ol>
        </section>

        <div className="flex flex-wrap gap-3 mb-10">
          <Link href="/builds" className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">See the full builds →</Link>
          <Link href="/build-planner" className="border border-gray-600 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 px-5 py-2.5 rounded-lg text-sm transition-colors">Plan a starter build →</Link>
        </div>

        <section>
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
          Sources: in-game talent trees and difficulty scaling; official Steam news for Update 12/8; community build discussions. Card names and enemy behavior can change with hotfixes.
        </p>
      </div>
    </>
  );
}
