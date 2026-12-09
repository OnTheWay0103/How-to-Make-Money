import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import GunfirePlanner from '@/components/GunfirePlanner';

export const metadata: Metadata = pageMetadata(
  'Gunfire Reborn Build Planner 2026 (Free, No Login)',
  'Gunfire Reborn build planner 2026: pick a hero, weapon, blessing, ascension and scrolls, then copy a shareable checklist. Free, no login, no account.',
  '/build-planner',
  ['Gunfire Reborn build planner', 'Gunfire Reborn build calculator', 'Gunfire Reborn planner 2026', 'Gunfire Reborn build checklist'],
);

const FAQ = [
  {
    question: 'Is the planner free?',
    answer: 'Yes. It runs entirely in the browser; there is no account, paywall or server-side storage.',
  },
  {
    question: 'Does it calculate exact damage?',
    answer: 'No. It builds a checklist around a hero, weapon style, blessing, ascension focus and scrolls. It does not claim exact damage numbers; those depend on rolls, enemy type and patch.',
  },
  {
    question: 'How do I save a build?',
    answer: 'Use Copy + share link. The selections are encoded in the URL; bookmark or send that URL to reopen the same checklist.',
  },
];

export default function PlannerPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Build Planner', path: '/build-planner' }])} />
      <JsonLd data={faqPageSchema(FAQ)} />
      <div className="max-w-6xl mx-auto px-4 py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Update 12/8 · Season 9</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Gunfire Reborn Build Planner 2026</h1>
        <p className="text-gray-400 max-w-3xl mb-2">
          This Gunfire Reborn build planner turns a hero, weapon style, spiritual blessing, ascension focus and scrolls into a run checklist. The planner turns them into a run checklist you can copy or share.
        </p>
        <p className="text-sm text-gray-600 mb-8">Client-side only · No login · Builds are community starting points, not official rankings.</p>

        <h2 className="text-xl font-bold text-white mb-3">How the Gunfire Reborn build planner works</h2>
        <p className="text-sm text-gray-400 mb-4">
          The planner does not roll dice or simulate damage. It asks for the four decisions that matter before a run: which hero, which weapon category, which spiritual blessing and which Gemini link. Pick those first; scrolls and defensive layers come after the engine is online.
        </p>
        <figure className="mb-6">
          <img src="/images/planner-flow.svg" alt="Three-step planner flow: choose hero, weapon, blessing and scrolls; generate a checklist; share it through the page URL." className="w-full rounded-lg border border-[#1d3038]" width="900" height="220" />
          <figcaption className="text-xs text-gray-600 mt-2">Original diagram: choose, generate, share. Nothing is stored on a server.</figcaption>
        </figure>
        <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg mb-6">
          <table className="w-full text-sm">
            <thead className="bg-[#13252c] text-gray-300">
              <tr><th className="text-left p-3">Field</th><th className="text-left p-3">What it controls</th><th className="text-left p-3">Beginner default</th></tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Hero</td><td className="p-3">Skill engine and ascension tree</td><td className="p-3">Crown Prince</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Weapon style</td><td className="p-3">Main damage category, not one exact gun</td><td className="p-3">SMG</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Spiritual blessing</td><td className="p-3">The first-run multiplier</td><td className="p-3">Painkiller</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Ascension focus</td><td className="p-3">Where early talent points go</td><td className="p-3">Elemental</td></tr>
              <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Scrolls / Gemini</td><td className="p-3">Defense and stat sharing</td><td className="p-3">Spirit Feline</td></tr>
            </tbody>
          </table>
        </div>

        <GunfirePlanner />

        <section className="mt-10 space-y-5 text-sm text-gray-400 leading-relaxed">
          <h2 className="text-xl font-bold text-white">How to use the planner in 60 seconds</h2>
          <p>
            Pick the hero first. The hero decides which ascension tree matters and whether the build wants skill damage, weapon damage or a defensive loop. Then pick a weapon style, not a weapon name: a sniper build can use any high-CritX sniper, and a charge build can use any charge rifle with the right support. If you lock onto one exact drop before the run starts, you are gambling on RNG.
          </p>
          <p>
            Next choose the spiritual blessing. This is the first big multiplier and the piece most likely to decide whether the run feels easy or fragile. The planner presets a sensible blessing for six common heroes, but you can override it. After that, choose an ascension focus and the scrolls you actually expect to find. Do not tick every scroll; tick the two or three you will detour for.
          </p>
          <p>
            The output is a checklist, not a verdict. Copy it into a note or share the URL with a friend. The selections live in the URL, so the same link reopens the same plan. If you change one field, copy a new link; the old link keeps the old build.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">How to read your checklist</h2>
          <p>
            The first line is the engine: hero, weapon style, blessing and focus. If those four do not point at the same damage type or playstyle, the build will feel inconsistent. For example, a Crown Prince plan with a sniper rifle and a melee focus is not wrong because the game forbids it; it is wrong because the hero&apos;s elemental kit and the weapon category are not reinforcing each other.
          </p>
          <p>
            The scroll line is a shopping list, not a requirement. Spirit Feline and Paranormality are defensive picks that fit almost every plan; Elemental Share, CritX Share and Spore are Gemini links that only make sense with the matching damage type. If you cannot find the exact scroll, substitute by role: a big-hit cap, a shield conversion, a movement option or cooldown recovery.
          </p>
          <p>
            The notes under &quot;Start with&quot; are the part to read before you load in. They tell you which skill or weapon category to prioritize, not which button to press. If a note says &quot;take Chosen Note: Bass in Act 2&quot;, that is a decision point to remember, not a guarantee that the option will appear.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">What the planner does not do</h2>
          <p>
            It does not calculate exact damage, breakpoints or drop rates. Those depend on weapon rolls, enemy type, difficulty and the current patch. It also does not know which scrolls you have already picked up. Treat the checklist as a pre-run plan and the in-game build as the source of truth.
          </p>
          <p>
            It does not store anything on a server. There is no account, no database and no analytics event tied to your selections. If you clear the URL, the plan is gone; that is deliberate.
          </p>
          <p>
            It also does not replace the patch notes. When a hotfix changes a talent or a weapon interaction, the planner still shows the same four fields; it cannot know that a specific multiplier moved. Use the checklist to organize the run, then verify the key card text in-game. If a build page and the planner disagree with the current patch, the in-game text wins.
          </p>
          <p>
            The four-field limit is intentional. A planner that asks for every scroll, weapon perk and talent point becomes a spreadsheet, and most players stop using it before the run starts. Four decisions are enough to keep a build coherent: who you play, what you shoot, which blessing powers the run, and where the early talent points go.
          </p>

          <h2 className="text-xl font-bold text-white pt-2">Three example plans</h2>
          <div className="overflow-x-auto bg-[#0e1b20] border border-[#1d3038] rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#13252c] text-gray-300">
                <tr><th className="text-left p-3">Hero</th><th className="text-left p-3">Weapon</th><th className="text-left p-3">Blessing</th><th className="text-left p-3">Why</th></tr>
              </thead>
              <tbody className="text-gray-400">
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Crown Prince</td><td className="p-3">SMG</td><td className="p-3">Painkiller</td><td className="p-3">Most forgiving first run; elemental fusions do the work.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Lang Yao</td><td className="p-3">Charge rifle</td><td className="p-3">Presto Rain</td><td className="p-3">New DLC charge carry; wants Firefly or Rainbow Arch.</td></tr>
                <tr className="border-t border-[#1d3038]"><td className="p-3 text-gray-200">Loong</td><td className="p-3">Launcher</td><td className="p-3">Moon Detonation</td><td className="p-3">Aerial Moonburst; strong co-op revive with Breeze Guard.</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Use these as sanity checks. If your plan looks nothing like them, that is fine — but be able to explain which engine you are building and which defensive layer keeps it alive.
          </p>
        </section>

        <section className="mt-10 max-w-3xl">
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
          The planner does not store data. It is a checklist, not a damage calculator. Verify card names against the current in-game build after each hotfix.
        </p>
      </div>
    </>
  );
}
