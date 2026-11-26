import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Companion & Class Overview',
  description: 'Expeditions: Samurai companion and class overview — all 8 companions and their current Early Access roles, plus the four starting classes: Guardian, Marauder, Scoundrel and Tactician.',
};

const COMPANION_ROLES = [
  { tier: 'Stealth', names: ['Antje', 'Ishiko'], note: 'Antje is a mobile rigger/burglar with the silent hunting bow; Ishiko is a shinobi specializing in disguise, deception and surprise attacks' },
  { tier: 'Combat', names: ['Johan', 'Piet', 'Kage', 'Tora'], note: 'Johan is a duelist and great shot; Piet is the quartermaster and frontline wall; Kage is a rōnin with yumi/katana; Tora is an indomitable onna-musha' },
  { tier: 'Diplomacy', names: ['Étienne'], note: 'Franciscan priest and scholar; best kept behind the lines for tactical and moral support' },
  { tier: 'Support', names: ['Raina'], note: 'Sawbones; heals and supports from a distance' },
  { tier: 'Hybrid', names: ['Kage', 'Tora'], note: 'Kage mixes ranged and melee; Tora bridges combat and story' },
];

const CLASS_NOTES = [
  { tier: 'Guardian', names: ['Frontline tank'], note: 'Focus → Second Wind; holds the line and protects the backline' },
  { tier: 'Marauder', names: ['Ranged damage'], note: 'Firearms/bows; Focus → Mark; ranged attacks bypass armor and Guard in Early Access' },
  { tier: 'Scoundrel', names: ['Stealth / mobility'], note: 'Superiority from positioning; dual daggers, bows and flanking' },
  { tier: 'Tactician', names: ['Support / control'], note: 'Coordination from adjacent allies; buffs, debuffs, extra actions and attacks of opportunity' },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Companion &amp; Class Overview</h1>
      <p className="text-gray-400 mb-2">Current companion roster and the four starting classes for the Early Access build (Update 2, November 25, 2026).</p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">Early Access — Update 2 (Nov 25, 2026); balance can change</div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">The 8 Companions — Current Roles</h2>
        <p className="text-gray-400 text-sm mb-6">Every companion has a personal story, a dedicated quest chain, and can become a friend, rival, or lover. The current official roster is Antje, Étienne, Johan, Kage, Piet, Raina, Tora and Ishiko.</p>
        {COMPANION_ROLES.map((row) => (
          <div key={row.tier} className="flex gap-4 mb-3 items-start">
            <span className={`shrink-0 w-24 rounded-lg flex items-center justify-center text-sm font-bold py-2 ${
              row.tier === 'Stealth' ? 'bg-purple-500/20 text-purple-400' :
              row.tier === 'Combat' ? 'bg-red-500/20 text-red-400' :
              row.tier === 'Diplomacy' ? 'bg-green-500/20 text-green-400' :
              row.tier === 'Hybrid' ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-500/20 text-gray-400'
            }`}>{row.tier}</span>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {row.names.map((w) => (
                  <span key={w} className="text-sm font-medium text-white bg-[#1a1a3e] px-3 py-1 rounded border border-[#2a2a5e]">{w}</span>
                ))}
              </div>
              <p className="text-xs text-gray-500">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Player Classes</h2>
        <p className="text-gray-400 text-sm mb-6">You create Captain Flynn — surname fixed, first name and appearance customizable — and choose one of four classes at character creation: Guardian, Marauder, Scoundrel or Tactician. Companions use their own variants of these roles.</p>
        {CLASS_NOTES.map((row) => (
          <div key={row.tier} className="flex gap-4 mb-3 items-start">
            <span className="shrink-0 w-24 rounded-lg flex items-center justify-center text-sm font-bold py-2 bg-blue-500/20 text-blue-400">{row.tier}</span>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {row.names.map((w) => (
                  <span key={w} className="text-sm font-medium text-white bg-[#1a1a3e] px-3 py-1 rounded border border-[#2a2a5e]">{w}</span>
                ))}
              </div>
              <p className="text-xs text-gray-500">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="bg-[#1a1a3e] border border-[#2a2a5e] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">A Note on Rankings</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          This page reflects the current Early Access build after Update 2 (November 25, 2026). Companion roles,
          class balance and perk values can change between patches; treat this as an overview, not a permanent
          tier ranking. For build advice, see the <a href="/guides/best-builds-guide" className="text-amber-400 hover:underline">Best Builds Guide</a>.
        </p>
      </div>
    </div>
  );
}
