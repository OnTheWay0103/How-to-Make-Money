import Link from 'next/link';
import type { Metadata } from 'next';
import { defaultMetadata } from '@/lib/metadata';
import { faqPageSchema, videoGameSchema, websiteSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = defaultMetadata;

const FAQ_ITEMS = [
  {
    question: 'What changed in the Gunfire Reborn 12/8 update?',
    answer:
      'The December 8, 2026 update added the paid Lunar Melody DLC, the free Act V: Ancient Emberreach map, and Season 9: Wonder Sigils. The DLC adds two heroes, Lang Yao and Loong, and four weapons: Firefly, Red Prime, Wolfbrush and Meltpaint. Source: official Steam news, 2026-12-08.',
  },
  {
    question: 'How many heroes are in Gunfire Reborn in December 2026?',
    answer:
      'The PC Steam version has 16 playable heroes: six from the base game and ten from five DLCs, including Lang Yao and Loong from Lunar Melody. Source: official DLC pages and the in-game roster; community wikis track the same count.',
  },
  {
    question: 'Do I need the Lunar Melody DLC to play Act V?',
    answer:
      'No. Act V: Ancient Emberreach, the new enemies and the Zhulong boss are part of the free base-game update. Lunar Melody is the paid DLC that adds Lang Yao, Loong and the four new weapons. Source: official Steam news, 2026-12-08.',
  },
  {
    question: 'What is the best beginner build?',
    answer:
      'Crown Prince with a Painkiller / elemental setup is the most forgiving starter because it needs less gear than sniper or charge-weapon builds. This is a community consensus, not an official ranking; see the builds page for the exact checklist.',
  },
  {
    question: 'Does the build planner save my build?',
    answer:
      'The planner stores the build in the page URL. Use the copy button to save or share that URL; there is no account and no server-side storage.',
  },
];

const PAGES = [
  {
    href: '/builds',
    title: 'Best Builds 2026',
    body: 'Six current archetypes for the Lunar Melody DLC and Act V: Crown Prince, Ao Bai, Lei Luo, Li, Lang Yao and Loong.',
  },
  {
    href: '/build-planner',
    title: 'Build Planner',
    body: 'Pick a hero, weapon, spiritual blessing and scrolls. Get a shareable checklist — no login, no backend.',
  },
  {
    href: '/lunar-melody-dlc',
    title: 'Lunar Melody DLC',
    body: 'Lang Yao, Loong, Firefly, Red Prime, Wolfbrush, Meltpaint, Act V and the Zhulong boss, with official sources.',
  },
  {
    href: '/tier-list',
    title: '16-Hero Tier List',
    body: 'A community S/A ranking for all 16 PC heroes, with role, DLC and a short note for each pick.',
  },
  {
    href: '/beginner-builds',
    title: 'Beginner Route',
    body: 'A Reincarnation 1–10 route: three starter builds, defensive scrolls and the mistakes that end runs.',
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={websiteSchema()} />
      <JsonLd data={videoGameSchema()} />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      <section className="relative py-20 md:py-28 px-4 text-center bg-gradient-to-b from-[#041014] to-[#071013]">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-4">
          Update 12/8 · Season 9 · Act V
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Gunfire Reborn <span className="text-cyan-400">Builds 2026</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Gunfire Reborn builds 2026 for the Lunar Melody DLC and Act V — six archetypes, a free build planner,
          a 16-hero tier list and a beginner route for Reincarnation 1–10.
        </p>
        <p className="text-sm text-gray-600 mb-8">
          Updated 2026-12-09 · Every page lists its version and sources
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/builds" className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm">
            See the 2026 builds
          </Link>
          <Link href="/build-planner" className="inline-flex items-center gap-2 border border-gray-600 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 px-6 py-3 rounded-lg transition-colors text-sm">
            Open the build planner →
          </Link>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pt-12">
        <h2 className="text-2xl font-bold text-white mb-3">Gunfire Reborn builds 2026: Update 12/8 at a glance</h2>
        <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg mb-8">
          <table className="w-full text-sm">
            <thead className="bg-[#13252c] text-gray-300">
              <tr><th className="text-left p-3">What</th><th className="text-left p-3">Details</th><th className="text-left p-3">Access</th></tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Lunar Melody DLC</td><td className="p-3">Lang Yao, Loong, Firefly, Red Prime, Wolfbrush, Meltpaint</td><td className="p-3">Paid DLC</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Act V</td><td className="p-3">Ancient Emberreach, new enemies, Zhulong boss</td><td className="p-3">Free update</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Season 9</td><td className="p-3">Wonder Sigils, Sigil Arts, Cloud Script</td><td className="p-3">Free update</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Hotfix</td><td className="p-3">Update 12/9 fixed skill/weapon abnormalities</td><td className="p-3">Free update</td></tr>
            </tbody>
          </table>
        </div>
        <figure className="mb-8">
          <img src="/images/build-engine-flow.svg" alt="Diagram showing a Gunfire Reborn build as four inputs: hero, weapon, spiritual blessing and Gemini link, feeding one run checklist." className="w-full rounded-lg border border-[#1d3038]" width="900" height="300" />
          <figcaption className="text-xs text-gray-600 mt-2">Original diagram: one build engine, four inputs. Pick one of each before chasing a second damage tree.</figcaption>
        </figure>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white mb-2">Gunfire Reborn builds 2026: start here</h2>
        <p className="text-sm text-gray-500 mb-8">
          Five pages, one job each. No 300-page wiki — just the builds and tools that change a run.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 hover:border-cyan-500/60 transition-colors"
            >
              <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                {page.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{page.body}</p>
              <span className="inline-block mt-4 text-sm text-amber-400">Open →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Which page should I open?</h2>
        <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
          <table className="w-full text-sm">
            <thead className="bg-[#13252c] text-gray-300">
              <tr><th className="text-left p-3">Your goal</th><th className="text-left p-3">Page</th><th className="text-left p-3">Why</th></tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">I just started</td><td className="p-3"><a className="text-cyan-400 hover:underline" href="/beginner-builds">Beginner route</a></td><td className="p-3">First 10 hours, three starters, defensive scrolls.</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">I know my hero</td><td className="p-3"><a className="text-cyan-400 hover:underline" href="/builds">Builds 2026</a></td><td className="p-3">Six archetypes with weapon, blessing and Gemini.</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">I want a checklist</td><td className="p-3"><a className="text-cyan-400 hover:underline" href="/build-planner">Planner</a></td><td className="p-3">Pick four fields, copy a shareable plan.</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">I bought the DLC</td><td className="p-3"><a className="text-cyan-400 hover:underline" href="/lunar-melody-dlc">Lunar Melody</a></td><td className="p-3">New heroes, weapons, Act V and Zhulong.</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">I need a hero shortlist</td><td className="p-3"><a className="text-cyan-400 hover:underline" href="/tier-list">Tier list</a></td><td className="p-3">16 heroes S/A plus weapon-category picks.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-10 space-y-4 text-sm text-gray-400 leading-relaxed">
        <h2 className="text-2xl font-bold text-white mb-2">What this Gunfire Reborn builds site covers</h2>
        <p>
          The site covers the current PC Steam version of Gunfire Reborn after Update 12/8. That means the Lunar Melody DLC, the free Act V: Ancient Emberreach update and Season 9: Wonder Sigils. It does not cover mobile-only builds, console-specific differences or modded clients. If you play on a platform that is behind the PC patch, treat the version line on each page as a warning rather than a promise.
        </p>
        <p>
          The build pages use community archetypes, not official class guides. The tier list is a community ranking with a stated method, and the planner is a checklist tool, not a damage calculator. When a page makes a factual claim about the DLC, the update or a hero, it links to an official source or labels the claim as community-reported. If you find a claim that is no longer true after a hotfix, the version line is the first thing to check.
        </p>
        <p>
          It is written for players who want a working build now, not a wiki rabbit hole. If you are returning after a break, start with the Update 12/8 table and the tier list; if you are new, start with the beginner route. If you only have ten minutes, open the planner, pick the hero you already play, and use the checklist as your next run&apos;s plan.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-3">What changed in Update 12/8</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Paid DLC <strong className="text-gray-200">Lunar Melody</strong>: Lang Yao and Loong, plus Firefly, Red Prime, Wolfbrush and Meltpaint.</li>
            <li>• Free base-game update: <strong className="text-gray-200">Act V: Ancient Emberreach</strong>, new enemies and the Zhulong boss.</li>
            <li>• Season 9: <strong className="text-gray-200">Wonder Sigils</strong>, Sigil Arts and Cloud Script.</li>
            <li>• Launch discount: 10% off the DLC for two weeks; other Gunfire Reborn content is also discounted until 2026-01-05 (UTC+8).</li>
          </ul>
          <p className="text-xs text-gray-600 mt-4">
            Source: official Steam news posts dated 2026-12-08 and 2026-12-09.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-16 border-t border-[#1d3038] space-y-4 text-sm text-gray-400 leading-relaxed">
        <h2 className="text-2xl font-bold text-white mb-4">How the Gunfire Reborn 2026 meta works</h2>
        <p>
          The 2026 meta is not one build. It is a set of engines. Crown Prince and Li convert elemental or fire damage into room clear; Lei Luo turns a high-CritX sniper into boss burst; Ao Bai turns explosives into a low-aim clear; Lang Yao and Loong add charge-weapon and flight archetypes from Lunar Melody. The common thread is that each build commits to one engine instead of spreading points across three talent trees.
        </p>
        <p>
          Reincarnation changes the weighting. On lower difficulties, almost any completed damage engine clears rooms. Around Reincarnation 7, enemy speed and burst damage start ending runs before the damage matters. That is why the beginner route spends more time on defensive scrolls than on a second damage tree. A build that can survive one mistake is worth more than a build with a higher theoretical ceiling.
        </p>
        <p>
          Act V adds a third variable: verticality. The lava wasteland and floating isle reward movement and punish standing still. Loong&apos;s flight is the obvious answer, but any build with a movement option and a big-hit cap can adapt. The tier list reflects this: heroes with safety or repositioning tools get more credit than a pure damage ranking would give them.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-16 border-t border-[#1d3038] space-y-4 text-sm text-gray-400 leading-relaxed">
        <h2 className="text-2xl font-bold text-white mb-4">How to use this Gunfire Reborn builds site</h2>
        <p>
          If you are new, start with the beginner route. It explains the first ten hours, three starter builds and the defensive scrolls that stop runs from ending at Reincarnation 7. If you already know the game, open the builds page and pick the archetype that matches your hero and weapon category, then use the planner to turn it into a checklist.
        </p>
        <p>
          The tier list is a separate question. It answers &quot;which hero has the widest margin&quot;, not &quot;what should I equip right now&quot;. A hero can be S-tier and still be wrong for your gear; a hero can be A-tier and be the best pick for the weapon you just found. Use the tier page to shortlist, then go back to the builds page for the actual plan.
        </p>
        <p>
          This site is intentionally small. It covers the current Update 12/8 meta, the Lunar Melody DLC and the free Act V update. It does not try to be a 300-page wiki, a codes page or a mod directory. If a page is not here, it is usually because the answer changes too fast to keep honest or because another site already does it better.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-16 border-t border-[#1d3038]">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group bg-[#0e1b20] rounded-lg border border-[#1d3038]">
              <summary className="px-5 py-4 cursor-pointer text-white font-medium text-sm hover:text-cyan-400 transition-colors select-none">
                {item.question}
              </summary>
              <div className="px-5 pb-4 text-gray-400 text-sm leading-relaxed">{item.answer}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
