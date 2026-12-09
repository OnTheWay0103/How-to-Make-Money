import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = pageMetadata(
  'Gunfire Reborn Tier List 2026: All 16 Heroes & Weapons',
  'Gunfire Reborn tier list 2026: all 16 heroes ranked S/A for Act V and Reincarnation, plus weapon-category picks. Community ranking, updated Dec 2026.',
  '/tier-list',
  ['Gunfire Reborn tier list 2026', 'Gunfire Reborn heroes tier list', 'Gunfire Reborn best hero', 'Gunfire Reborn weapon tier list'],
);

const HEROES = [
  { name: 'Crown Prince', tier: 'S', role: 'Elemental / beginner', pack: 'Base game', note: 'Free, forgiving, strong elemental fusions.' },
  { name: 'Lei Luo', tier: 'S', role: 'Sniper / lightning', pack: 'Base game', note: 'Best single-target burst with a high-CritX sniper.' },
  { name: 'Li', tier: 'S', role: 'Fire / skill clear', pack: 'Visitors of Spirit Realm', note: 'Room-wide fire nukes; strong at R7–R10.' },
  { name: 'Xing Zhe', tier: 'S', role: 'Essence / weapon scaling', pack: 'Visitors of Spirit Realm', note: 'Turns a good weapon drop into a carry.' },
  { name: 'Nona', tier: 'S', role: 'Mecha / safe solo', pack: 'Artisan and Magician', note: 'Iron Wing draws aggro and revives; very safe solo.' },
  { name: 'Lyn', tier: 'S', role: 'Freeze / burst', pack: 'Realm of Frost and Inkwash', note: 'Freeze and shatter; strong crowd control.' },
  { name: 'Lang Yao', tier: 'S', role: 'Charge / debuff DPS', pack: 'Lunar Melody', note: 'New; charge weapons and Vulnerable stacking.' },
  { name: 'Loong', tier: 'S', role: 'Flight / launchers', pack: 'Lunar Melody', note: 'New; permanent-flight style and instant co-op revive.' },
  { name: 'Ao Bai', tier: 'A', role: 'Explosives / dual-wield', pack: 'Base game', note: 'Easy room clear; less boss burst than S picks.' },
  { name: 'Qing Yan', tier: 'A', role: 'Melee / close range', pack: 'Base game', note: 'Armor-based brawler; wants close-range weapons.' },
  { name: 'Tao', tier: 'A', role: 'High fire-rate', pack: 'Base game', note: 'Rewards SMGs/rifles; scales with fire rate.' },
  { name: 'Qian Sui', tier: 'A', role: 'Tank / mobility', pack: 'Base game', note: 'Shield block and dash; good for learning fights.' },
  { name: 'Zi Xiao', tier: 'A', role: 'Scroll-heavy', pack: 'Artisan and Magician', note: 'Needs the right scrolls; high ceiling.' },
  { name: 'Momo', tier: 'A', role: 'Ink / weapon skills', pack: 'Realm of Frost and Inkwash', note: 'Ink Domain defense; weapon-skill builds.' },
  { name: 'Yo Yo', tier: 'A', role: 'Summon / staff', pack: 'Echoes From Primal Grove', note: 'Summons and staff affinity; slower start.' },
  { name: 'Cang Jue', tier: 'A', role: 'Charged weapons', pack: 'Echoes From Primal Grove', note: 'Charged-weapon precision; needs charge support.' },
];

const WEAPON_STYLES = [
  { style: 'Sniper rifle', tier: 'S', note: 'Lei Luo and CritX builds; boss burst.' },
  { style: 'Charge rifle', tier: 'S', note: 'Lang Yao and charge builds; Presto Rain.' },
  { style: 'Launcher', tier: 'S', note: 'Loong and Ao Bai; room clear and Flight synergy.' },
  { style: 'SMG', tier: 'S', note: 'Crown Prince and Tao; high proc rate.' },
  { style: 'Rifle', tier: 'A', note: 'Li and general fire builds; needs a skill engine.' },
  { style: 'Shotgun', tier: 'A', note: 'Qing Yan and close-range builds.' },
  { style: 'Injector', tier: 'A', note: 'Elemental proc builds; lower raw DPS.' },
  { style: 'Pistol', tier: 'A', note: 'Nona and weapon-skill builds.' },
];

const FAQ = [
  {
    question: 'Is this an official tier list?',
    answer: 'No. It is a community ranking for Update 12/8, based on Reincarnation and Act V performance. Every hero can clear Reincarnation 10 with the right build and defensive layers.',
  },
  {
    question: 'Who is the best hero for a beginner?',
    answer: 'Crown Prince is the most forgiving free starter. Nona is the safest solo pick if you own Artisan and Magician.',
  },
  {
    question: 'Where are the new heroes ranked?',
    answer: 'Lang Yao and Loong are placed in S because their new kits scale well into Act V; this is a first-week judgement and may move after more community data.',
  },
];

export default function TierListPage() {
  return (
    <>
      <JsonLd data={articleSchema('Gunfire Reborn Tier List 2026', 'All 16 heroes and weapon-category quick picks for Update 12/8.', '/tier-list')} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Tier List', path: '/tier-list' }])} />
      <JsonLd data={faqPageSchema(FAQ)} />

      <div className="max-w-5xl mx-auto px-4 py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Update 12/8 · 16 heroes</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Gunfire Reborn Tier List 2026</h1>
        <p className="text-gray-400 max-w-3xl mb-2">
          This Gunfire Reborn tier list 2026 ranks all 16 PC heroes S/A, plus weapon-category quick picks. It is a starting point for Reincarnation and Act V, not an official balance verdict.
        </p>
        <p className="text-sm text-gray-600 mb-8">Last updated 2026-12-09 · Version: Update 12/8 (Act V & Season 9)</p>

        <h2 className="text-xl font-bold text-white mb-3">Gunfire Reborn tier list 2026: all 16 heroes</h2>
        <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg mb-10">
          <table className="w-full text-sm">
            <thead className="bg-[#13252c] text-gray-300">
              <tr>
                <th className="text-left p-3">Tier</th>
                <th className="text-left p-3">Hero</th>
                <th className="text-left p-3">Role</th>
                <th className="text-left p-3">Unlock</th>
                <th className="text-left p-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {HEROES.map((hero) => (
                <tr key={hero.name} className="border-t border-[#1d3038]">
                  <td className={`p-3 font-bold ${hero.tier === 'S' ? 'text-amber-400' : 'text-cyan-400'}`}>{hero.tier}</td>
                  <td className="p-3 text-gray-200 font-medium">{hero.name}</td>
                  <td className="p-3 text-gray-400">{hero.role}</td>
                  <td className="p-3 text-gray-500">{hero.pack}</td>
                  <td className="p-3 text-gray-400">{hero.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-white mb-4">Weapon-category quick picks</h2>
        <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg mb-10">
          <table className="w-full text-sm">
            <thead className="bg-[#13252c] text-gray-300">
              <tr><th className="text-left p-3">Tier</th><th className="text-left p-3">Style</th><th className="text-left p-3">Why</th></tr>
            </thead>
            <tbody>
              {WEAPON_STYLES.map((weapon) => (
                <tr key={weapon.style} className="border-t border-[#1d3038]">
                  <td className={`p-3 font-bold ${weapon.tier === 'S' ? 'text-amber-400' : 'text-cyan-400'}`}>{weapon.tier}</td>
                  <td className="p-3 text-gray-200 font-medium">{weapon.style}</td>
                  <td className="p-3 text-gray-400">{weapon.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mb-10 space-y-4 text-sm text-gray-400 leading-relaxed">
          <h2 className="text-xl font-bold text-white">How this Gunfire Reborn tier list 2026 was built</h2>
          <p>
            The ranking weighs three things: how early a hero comes online, how much defensive margin the kit has, and how well it scales into Reincarnation 10 and Act V. A hero that needs three specific scrolls to function is not S-tier for a new player even if its ceiling is high. A hero that clears normal rooms but falls over to Zhulong is not S-tier either.
          </p>
          <p>
            The tiers are deliberately coarse. S means the hero has a wide margin across solo and co-op; A means the hero is strong but wants a specific weapon, scroll or squad. Every hero can clear Reincarnation 10 with enough investment, so do not read A as &quot;unusable&quot;. Read it as &quot;needs more support&quot;.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Best hero by goal</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Goal</th><th className="text-left p-3">Hero</th><th className="text-left p-3">Why</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">First run</td><td className="p-3">Crown Prince</td><td className="p-3">Free, forgiving, elemental fusions do the work.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Solo R10</td><td className="p-3">Nona</td><td className="p-3">Iron Wing draws aggro and revives; safe solo.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Boss burst</td><td className="p-3">Lei Luo</td><td className="p-3">High-CritX sniper plus Fatal Current.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">4-player co-op</td><td className="p-3">Loong / Lang Yao</td><td className="p-3">Flight revive / Vulnerable stacking.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Weapon purist</td><td className="p-3">Xing Zhe / Cang Jue</td><td className="p-3">Weapon scaling and charged-shot precision.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-white pt-2">Hero notes by role</h2>
          <p>
            The elemental and skill heroes — Crown Prince, Li, Xing Zhe and the new Lang Yao — are the easiest to build because their damage comes from the kit, not from a perfect gun roll. Crown Prince remains the best free all-rounder; Li has the highest room-clear ceiling; Xing Zhe turns a strong weapon drop into a carry; Lang Yao adds a charge-weapon option with Vulnerable utility. If you like pressing skills more than tracking headshots, start here.
          </p>
          <p>
            The weapon-first heroes — Lei Luo, Tao, Cang Jue and to a lesser extent Ao Bai — want a specific weapon category to feel complete. Lei Luo is the boss-burst pick; Tao rewards high fire-rate weapons; Cang Jue wants charged shots; Ao Bai wants explosives and dual-wield uptime. These heroes are not weaker, but they are more sensitive to what the run gives you.
          </p>
          <p>
            The defensive and utility picks — Nona, Loong, Momo and Qian Sui — trade some raw damage for safety or squad support. Nona is the safest solo carry because Iron Wing draws aggro and revives; Loong adds flight and an instant co-op revive; Momo brings Ink Domain defence; Qian Sui is the shield-block learner. If you keep dying before the boss, pick one of these before chasing an S-tier damage page.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">What the 12/8 update changed</h2>
          <p>
            The update added two heroes and four weapons, plus a free Act V and Season 9. It did not remove the base-game heroes or make the earlier DLCs obsolete. Crown Prince, Ao Bai and Lei Luo are still the cheapest route into Reincarnation, and Nona is still the safest solo pick. The new heroes expand the top end for charge rifles and launchers; they do not replace the fundamentals.
          </p>
          <p>
            Season 9&apos;s Sigil Arts and Cloud Script add another layer to build planning, but the tier list above is about hero kits, not seasonal modifiers. If a season mechanic changes a hero&apos;s ranking, the page version line should move; until then, treat the seasonal layer as a separate decision.
          </p>

          <p>
            Act V also changes the value of mobility. A hero that can leave the ground or reset position has an easier time with the lava and floating-isle sections, even if its raw damage is lower. That is why Loong&apos;s first-week placement is generous; the tier is partly a statement about Act V safety, not just damage. If you play only the base acts, the gap between S and A is smaller than this page suggests.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">How to read the tiers</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong className="text-gray-200">S does not mean faceless.</strong> It means the hero has fewer failure states, not that it plays itself.</li>
            <li><strong className="text-gray-200">A is not a skip.</strong> Several A heroes have higher ceilings than S heroes once the right scrolls drop.</li>
            <li><strong className="text-gray-200">New heroes move.</strong> Lang Yao and Loong are placed from first-week play; their positions can change after more community data.</li>
            <li><strong className="text-gray-200">Tier lists are not builds.</strong> Use the builds page or planner to turn a hero pick into an actual checklist.</li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-3 mb-10">
          <Link href="/builds" className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">See the six builds →</Link>
          <Link href="/build-planner" className="border border-gray-600 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 px-5 py-2.5 rounded-lg text-sm transition-colors">Plan a build →</Link>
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
          Sources: in-game hero roster and talent trees; official Steam news for Update 12/8; community tier discussions. This is a community ranking, not an official Duoyi/Gunfire Reborn Studio list.
        </p>
      </div>
    </>
  );
}
