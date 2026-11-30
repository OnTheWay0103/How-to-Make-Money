import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Underkeep Class Tier List for Patch 1.0.6',
  description:
    "Underkeep class tier list for patch 1.0.6 — an editorial ranking of all seven classes, the reasoning behind each tier, and the patch changes that moved them.",
};

// Editorial ranking built on the community class guide's skill analysis
// (mrbunnyban, patch 1.0.6) and the official patch notes. It measures
// "how much a class contributes to a four-hero party across the whole game",
// not raw single-target damage. Every claim that is a number is either from
// the patch notes or marked as community-reported.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Ranger', 'Blood Mage'],
    note: 'Ranger: accurate ranged damage that costs no resources, supported by the largest pool of hit-chance and ranged-damage gear. Blood Mage: spells paid with bones or HP, the only damaging spells that can crit, and Mark the Dead — a party-wide damage multiplier no enemy resists.',
  },
  {
    tier: 'A',
    items: ['Warrior', 'Paladin'],
    note: 'Warrior: the best weapon carrier, with Champion\'s Grip and a party-wide damage roar. Paladin: front-line tank plus healer, with Zeal finishers that are extra effective against undead and demons.',
  },
  {
    tier: 'B',
    items: ['Wizard', 'Voidcaller'],
    note: 'Wizard: the best answer to high-evasion enemies because spells never miss, but limited points force one element and leave it exposed to resistances. Voidcaller: the most flexible support kit — healing, cleansing, auras and an unresisted damage type — but competes with the Blood Mage for the same slot.',
  },
  {
    tier: 'C',
    items: ['Thief'],
    note: 'Thief: accurate and mobile, but most of its damage depends on bleed, poison and crits, and a large share of enemies are immune to one or more of them. Patch 1.0.6 improved its accuracy; encounter design still limits it.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Underkeep Class Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial ranking for patch 1.0.6 — judging what each class contributes to a four-hero party, not raw damage.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Community-informed ranking — patch changes are sourced; tier placement is editorial judgment.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">how much each class contributes to a party across the whole game</strong>:
          early comfort, mid-game coverage, late-game scaling and how often its kit is nullified by enemy immunities. It is not a
          damage-per-round table. A class can be S-tier and still be the wrong pick for a specific party.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The ranking starts from the community class guide&apos;s skill analysis, updated for patch 1.0.6, and from the official patch
          notes. Where a tier depends on a mechanic only the community has documented, the note says so.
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
        <h2 className="text-2xl font-bold text-white mb-3">What Moved in the Patches</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Tier lists for this game go stale quickly. The changes that matter most since launch:
        </p>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li><strong className="text-gray-200">Patch 1.0.6</strong> lowered Ranger base hit chance from Dexterity × 10 to Dexterity × 9, raised the practical Dexterity target for ranged heroes, and turned the Thief&apos;s Cloak of Swiftness into Cloak of Shadows with a melee accuracy bonus.</li>
          <li><strong className="text-gray-200">Patch 1.0.5</strong> fixed Paladins missing their +1 Wisdom and raised Stoneborn&apos;s starting Strength bonus for Warriors and Paladins from +3 to +4.</li>
          <li><strong className="text-gray-200">Patch 1.0.6</strong> also added Respec Potions, which matters for ranking: a class that needs a specific gear breakpoint is less punishing when you can move points later.</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Use a Tier List in This Game</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Underkeep is balanced around parties, not classes. Three rules matter more than the tiers:
        </p>
        <ol className="text-gray-400 text-sm leading-relaxed space-y-2 list-decimal pl-5">
          <li><strong className="text-gray-200">Cover the roles.</strong> Every party needs front-line durability, a healing source and a way to damage high-evasion enemies. S-tier picks do not replace a missing healer.</li>
          <li><strong className="text-gray-200">Check equipment requirements.</strong> A class is only as good as the gear it can equip; Strength 8 and Wisdom 8 breakpoints decide some builds.</li>
          <li><strong className="text-gray-200">Expect immunities.</strong> Bleed, poison and crit immunity are common, which is why the Thief sits low despite good numbers.</li>
        </ol>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Tier placement is editorial, based on mrbunnyban&apos;s In-depth Class Guide and VoidEngineer&apos;s Underkeep Player&apos;s Guide
          (both Steam Community, updated for patch 1.0.6), plus the official Steam patch notes for 1.0.5 and 1.0.6. Checked 1 December 2026.
          If you find a mechanic that changes the ranking, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
