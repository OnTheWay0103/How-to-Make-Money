import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = pageMetadata(
  'Gunfire Reborn Lunar Melody DLC: Heroes, Weapons & Act V',
  'Gunfire Reborn Lunar Melody DLC: Lang Yao, Loong, four new weapons, free Act V and Season 9 — facts, sources and builds. Verified official sources.',
  '/lunar-melody-dlc',
  ['Gunfire Reborn Lunar Melody', 'Gunfire Reborn Lunar Melody DLC', 'Gunfire Reborn Lang Yao', 'Gunfire Reborn Loong', 'Gunfire Reborn Act V', 'Gunfire Reborn Zhulong'],
);

const FAQ = [
  {
    question: 'When did Lunar Melody release?',
    answer: 'December 8, 2026, alongside the free Act V: Ancient Emberreach update and Season 9: Wonder Sigils. Source: official Steam news.',
  },
  {
    question: 'What does the DLC include?',
    answer: 'Two heroes (Lang Yao and Loong) and four weapons (Firefly, Red Prime, Wolfbrush and Meltpaint). Source: official Steam news, 2026-12-08.',
  },
  {
    question: 'Is Act V part of the DLC?',
    answer: 'No. Act V: Ancient Emberreach, the new enemies and the Zhulong boss are in the free base-game update. The DLC adds the two heroes and four weapons.',
  },
  {
    question: 'Is there a launch discount?',
    answer: 'Yes. The DLC has a two-week 10% launch discount; the base game and other DLCs are also discounted until 2026-01-05 at 02:00 UTC+8.',
  },
];

export default function LunarMelodyPage() {
  return (
    <>
      <JsonLd data={articleSchema('Gunfire Reborn Lunar Melody DLC', 'New heroes, weapons and Act V, with official sources.', '/lunar-melody-dlc')} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Lunar Melody', path: '/lunar-melody-dlc' }])} />
      <JsonLd data={faqPageSchema(FAQ)} />

      <div className="max-w-4xl mx-auto px-4 py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Released 2026-12-08</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Gunfire Reborn Lunar Melody DLC</h1>
        <p className="text-gray-400 mb-2">
          The Gunfire Reborn Lunar Melody DLC is the paid expansion released with the free Act V: Ancient Emberreach update and Season 9: Wonder Sigils.
          This page collects the confirmed contents and the builds that use them.
        </p>
        <p className="text-sm text-gray-600 mb-8">Last updated 2026-12-09 · Version: Update 12/8 + 12/9 hotfix</p>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
            <h2 className="text-xl font-bold text-white mb-3">Gunfire Reborn Lunar Melody DLC: two new heroes</h2>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><strong className="text-gray-200">Lang Yao</strong> — musician; Ensemble generates notes, Chord Strike fires a piercing AoE note, and charge weapons gain a buff.</li>
              <li><strong className="text-gray-200">Loong</strong> — cloud/moon flyer; Wind Rider flight, Moonburst AoE and a ranged instant revive for co-op.</li>
            </ul>
          </div>
          <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
            <h2 className="text-lg font-semibold text-white mb-3">Four new weapons</h2>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-400">
              <li>Firefly</li>
              <li>Red Prime</li>
              <li>Wolfbrush</li>
              <li>Meltpaint</li>
            </ul>
            <p className="text-xs text-gray-600 mt-3">Names from the official 2026-12-08 Steam news post.</p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-3">Free update vs paid DLC</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Content</th><th className="text-left p-3">Free update</th><th className="text-left p-3">Lunar Melody</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Act V: Ancient Emberreach</td><td className="p-3">Yes</td><td className="p-3">—</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Zhulong boss + new enemies</td><td className="p-3">Yes</td><td className="p-3">—</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Season 9: Wonder Sigils</td><td className="p-3">Yes</td><td className="p-3">—</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Lang Yao + Loong</td><td className="p-3">No</td><td className="p-3">Yes</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Four new weapons</td><td className="p-3">No</td><td className="p-3">Yes</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 space-y-4 text-sm text-gray-400 leading-relaxed">
          <h2 className="text-xl font-bold text-white">Lang Yao: charge weapons and Vulnerable</h2>
          <p>
            Lang Yao is built around notes. Ensemble generates notes while it is active, and Chord Strike spends them for a piercing AoE hit. The interesting part is the conversion: charge speed becomes Lucky Shot chance, so a charge rifle with good charge support scales twice. The official kit also points to a Bass / Mid Tone / High Pitch choice in the Act 2 ready room, which changes how notes convert.
          </p>
          <p>
            In practice, Lang Yao wants a charge rifle and a team that can hold enemies in place while the note sequence builds. The Presto Rain build on the builds page takes the charge-speed conversion and adds Chosen Note: Bass for Vulnerable. If you do not own a charge rifle you enjoy, treat Lang Yao as a project, not a first pick.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Loong: flight, Moonburst and co-op revives</h2>
          <p>
            Loong is the mobility pick. Wind Rider flight keeps Loong above ground hazards, Moonburst provides AoE damage, and Breeze Guard gives the squad a ranged instant revive. The official post describes a cloud-and-moon kit; the practical appeal is that Loong can avoid the lava and floor mechanics that punish grounded builds in Act V.
          </p>
          <p>
            The trade-off is aim and positioning. A Loong player who stays airborne but misses the Moonburst window contributes less than a grounded carry. The Moon Detonation build stacks Flight duration and Moonburst damage, then adds Cloudstride Jade to keep the uptime high. It is strong in co-op and safe in solo, but it is not a no-aim build.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">How Lunar Melody changes the build pool</h2>
          <p>
            The DLC does not invalidate the base-game builds. Crown Prince, Ao Bai and Lei Luo remain the cheapest routes into Reincarnation because they need no DLC purchase. What Lunar Melody adds is a second charge-weapon carry (Lang Yao) and a launcher/flight carry (Loong). If you already like charge rifles or launchers, the DLC gives those categories a new top-end option; if you do not, the base-game builds are still the better first purchase.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Weapon and build notes</h2>
          <p>
            The official post names the four weapons but does not publish a full stat sheet. Community testing currently places Firefly in charge-rifle builds (the Lang Yao Presto Rain plan) and Red Prime in high-CritX sniper conversations (the Lei Luo plan). Wolfbrush and Meltpaint are newer and less settled; treat any tier claim about them as early, and test them in a low-risk run before you build around them.
          </p>
          <p>
            The practical question is not &quot;which new weapon is best&quot; but &quot;does it fit the engine I already have&quot;. A charge rifle without charge-speed support is clunky; a sniper without CritX support is just a slow rifle. If the new weapon does not match your hero&apos;s skill loop, the base-game option is usually the better first pick.
          </p>
          <p>
            For build planning, the DLC adds two clear archetypes: Lang Yao charge/Vulnerable and Loong flight/Moonburst. Both are on the builds page with a planner preset. The other four builds are unchanged and remain the cheaper way to learn the game.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">What to check after the hotfix</h2>
          <p>
            Update 12/9 fixed skill and weapon abnormalities, arena access and a stage interaction. After a hotfix, re-read the in-game talent text before trusting a build page. Names can stay the same while a multiplier or trigger changes. If a build suddenly feels weaker, check the patch notes before changing the whole plan.
          </p>
          <p>
            The site&apos;s build pages carry a version line for this reason. If the version line is older than the current patch, treat the page as a starting point and verify the key interaction in-game. We would rather label a page &quot;needs re-check&quot; than present an outdated number as fact.
          </p>
          <p>
            The same caution applies to the new weapons. A launch-week tier claim is a hypothesis, not a settled fact. If a weapon feels weak in your first run, check whether your hero and blessing actually support it before writing it off; the weapon may be fine and the build may be wrong.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Should you buy Lunar Melody?</h2>
          <p>
            Buy it if you already play charge rifles or launchers and want a new hero for Act V. Skip it if you are still learning the game: the free base-game update already gives you Act V, the new enemies and the Zhulong fight, and the six base-game heroes can clear Reincarnation 10. The DLC is a playstyle expansion, not a difficulty unlock.
          </p>
          <p>
            The launch promotion is a two-week 10% discount on the DLC, with other Gunfire Reborn content discounted until 2026-01-05 at 02:00 UTC+8. Prices can change; check the Steam store before buying.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Act V preparation</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Bring a defensive layer. Zhulong&apos;s burst and the lava floor punish glass-cannon builds.</li>
            <li>Keep a movement option. The floating isle and vertical space reward repositioning.</li>
            <li>Do not greed a charge shot while standing in lava; the damage tick is not worth the trade.</li>
            <li>If you play co-op, assign one player to revive duty. Breeze Guard helps, but it is not a substitute for a plan.</li>
          </ul>
        </section>

        <figure className="mb-10">
          <img src="/images/act5-route.svg" alt="Act V route diagram: lava wasteland, rock-armored enemies, floating isle, Zhulong boss and Season 9 sigils." className="w-full rounded-lg border border-[#1d3038]" width="900" height="280" />
          <figcaption className="text-xs text-gray-600 mt-2">Original diagram: the Act V route from the lava wasteland to Zhulong. Act V is free; Lunar Melody adds the two heroes and four weapons.</figcaption>
        </figure>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Free Act V: Ancient Emberreach</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Feature</th><th className="text-left p-3">What it is</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Act V map</td><td className="p-3">Ancient Emberreach — lava wasteland, rock-armored enemies, floating isle above the clouds.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Final boss</td><td className="p-3">Zhulong, a purple-and-gold dragon that bursts through the cloud sea.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Season 9</td><td className="p-3">Wonder Sigils, Sigil Arts, Cloud Script gameplay and weapon-skin rewards.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Hotfix</td><td className="p-3">Update 12/9 fixed skill/weapon abnormalities and arena access issues.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-3">Builds that use the new content</h2>
          <p className="text-sm text-gray-400 mb-4">
            Lang Yao works with charge rifles; Loong works with launchers and Flight/Moonburst stacking. The other four builds use base-game or earlier-DLC heroes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/builds" className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">See all six builds →</Link>
            <Link href="/build-planner" className="border border-gray-600 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 px-5 py-2.5 rounded-lg text-sm transition-colors">Plan a Lang Yao / Loong build →</Link>
          </div>
        </section>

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
          Sources: Gunfire Reborn official Steam news 2026-12-08 (“Update Notes 12/8: DLC Lunar Melody Released, Act 5 and Season 9 Now Live”), 2026-12-08 hotfix, and 2026-11-xx Tavern Chat posts. Prices and discounts can change; check the Steam store before buying.
        </p>
      </div>
    </>
  );
}
