import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ZED ZONE Tier List: What to Unlock First in 1.0',
  description:
    'An editorial ZED ZONE priority tier for 1.0 — which skill lines, base systems and gear to unlock first, with the reasoning and official sources behind each rank.',
};

// This list measures UNLOCK PRIORITY for a new character, not raw power.
// The developer does not publish skill-point costs, damage multipliers or XP
// rates, so no numerical values are claimed. Every rank is editorial judgment
// anchored on the official system descriptions cited below.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['One reliable weapon line', 'Fitness and carry capacity', 'A repeatable sustain option'],
    note: 'These make every other activity possible. A character with one dependable attack, enough endurance to travel, and a way to recover condition can clear the tutorial and survive a bad spawn. Without them, every fight and every trip is a gamble.',
  },
  {
    tier: 'A',
    items: ['Heavy Strike or firearm handling', 'Power and lighting', 'Water, bed and storage'],
    note: 'These remove a specific common failure. Heavy Strike gives melee an answer to a tough target; firearm handling makes the four attachment slots worth carrying; power turns a shelter into a base; water and a bed stop the first week from ending in a supply run. Unlock these once the S tier is stable.',
  },
  {
    tier: 'B',
    items: ['Turret unlocks', 'Farming and food production', 'A specialised weapon branch'],
    note: 'Strong, but only after you have a base and an economy that can support them. The four automatic turret types unlock through the skill tree, and farming needs planter boxes and a stable location. Investing here before the S and A tiers leaves you with systems you cannot yet run.',
  },
  {
    tier: 'C',
    items: ['Niche utility nodes', 'A second weapon branch', 'Convenience and cosmetic-adjacent unlocks'],
    note: 'Useful later and reasonable to delay. A second weapon branch spreads your points before the first one is finished, and convenience nodes do not solve a hard target. Take these when the build already works, not while it is still forming.',
  },
];

// 2026-11-09: a tier-list page with an empty array must not ship. It is submitted
// in the sitemap at priority 0.8, so an empty page is a live thin page.
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">ZED ZONE Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial unlock-priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to unlock first for a new character</strong>.
          It is not a claim about which skill is strongest at maximum level. The developer does not publish
          skill-point costs, damage multipliers or XP rates, so the ranking is based on role and opportunity cost:
          a skill that changes what you can do outranks a skill that makes an unpublished number slightly bigger.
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
        <h2 className="text-2xl font-bold text-white mb-3">Why This Order</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The official store page describes three training lines (Melee, Firearms, Fitness), six advanced
          directions, 20+ routes and 60+ skills, with skills unlocked gradually through the PDA Terminal.
          The 1.0 skill-tree rework added 30+ melee, ranged, fitness and tech skills, including Heavy Strike,
          Solar Power, Appliances and Electric Fence. The four automatic turret types unlock through the skill
          tree, which is why they sit in B rather than S: they are strong, but they need a base and power first.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The ranking also reflects the mode split. Horde Mode carries experience, attribute points and skills
          between runs, so a Horde character can experiment without risking a long-lived world character. A
          Standard character should assume its choices stick, because the official material we checked does not
          document a respec.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2 list-disc pl-5">
          <li>
            <strong className="text-gray-200">Official:</strong>{' '}
            <a href="https://store.steampowered.com/app/1211600/ZED_ZONE/" className="text-amber-400 hover:underline">
              Steam store page — ZED ZONE
            </a>{' '}
            (accessed 2026-11-11). Three training lines, six directions, 20+ routes, 60+ skills, PDA Terminal,
            and the four automatic turret types.
          </li>
          <li>
            <strong className="text-gray-200">Official:</strong>{' '}
            <a href="https://steamcommunity.com/app/1211600/allnews/" className="text-amber-400 hover:underline">
              Steam announcement — Beta 0.9.99.8.15 New Skill Tree
            </a>{' '}
            (published 2026-10-10; accessed 2026-11-11). 30+ new skills, Heavy Strike, Solar Power, Appliances,
            Electric Fence, and the attribute-experience note.
          </li>
          <li>
            <strong className="text-gray-200">Official:</strong>{' '}
            <a href="https://steamcommunity.com/app/1211600/allnews/" className="text-amber-400 hover:underline">
              Steam announcement — Zed Zone 1.0 Is Out Now
            </a>{' '}
            (published 2026-11-06; accessed 2026-11-11). Turret unlocks, Horde carry-over progression and the
            4-player Horde cap.
          </li>
          <li>
            <strong className="text-gray-200">Editorial:</strong> the tier assignment, the “unlock priority”
            framing and the build advice are our synthesis. No skill-point costs, damage values or XP rates are
            claimed because the developer does not publish them.
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
          For the full skill-tree explanation and three sample builds, read the{' '}
          <a href="/guides/zed-zone-best-build" className="text-amber-400 hover:underline">best build guide</a>.
        </p>
      </div>
    </div>
  );
}
