import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    "Winx Club - Moonlight Quest tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.",
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
// Editorial priority list — not an official power ranking. The game has no
// published character/weapon tier list; this ranks what to pursue first,
// grounded in official patch notes (1.0.3–1.0.5) and the official trailer.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Lunar Grimoire pages (32)', 'Lunar Seal fragments'],
    note: 'Story-critical. The official trailer says the Trix scatter the Lunar Grimoire and Bloom rebuilds the Lunar Seal. Patch 1.0.4 added a map badge on quests that reward a Grimoire page.',
  },
  {
    tier: 'A',
    items: ['Skill tree gems (resettable)', 'Combat Shield', 'Spell cooldown HUD'],
    note: 'Combat survival. Patch 1.0.3 added a skill tree reset so spent gems can be reassigned; 1.0.4 extended Combat Shield from 4 to 7 seconds with damage reflection and fixed HUD cooldowns to match real casting rates.',
  },
  {
    tier: 'B',
    items: ['Collectibles: gems, fabrics, flowers, discs', 'Pixies'],
    note: 'Exploration rewards. Patch 1.0.4 moved more than 90 collectibles out of unreachable spots and gave the Pixies menu colour portraits; 1.0.5 moved unreachable notes and collectibles back within reach.',
  },
  {
    tier: 'C',
    items: ['Magic Challenge (32 challenges, 4 modes)', 'Magix Arcade (1.0.5)', 'Wind Rider Cup (1.0.4)'],
    note: 'Side content and cosmetics. Challenge mode holds the 32 challenges and 24 characters; Magix Arcade added free minigames in 1.0.5; the Wind Rider Cup added flying-bike cups in 1.0.4.',
  },
  {
    tier: 'D',
    items: ['Bloom outfits (Dance Class, Formal Dance, Raincoat)'],
    note: 'Cosmetic priority only. Patch 1.0.5 added three outfits to a redesigned shop and lets Bloom keep her equipped outfit in boss fights; no official combat bonus is listed.',
  },
];


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Winx Club - Moonlight Quest Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to prioritise first</strong> and states the basis for
          each rank: measured values where the game publishes them, and clearly-labelled editorial judgment where it does
          not.
        </p>

        {PRIORITY_TIERS.length === 0 && (
          <p className="text-sm text-gray-500">The ranking is being built.</p>
        )}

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
        <h2 className="text-2xl font-bold text-white mb-3">Basis for Each Tier</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border border-[#1d3038]">
            <thead>
              <tr className="bg-[#0e1b20] text-gray-200">
                <th className="px-3 py-2 border-b border-[#1d3038]">Item</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Tier</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Why</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Official source</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Lunar Grimoire pages</td><td className="px-3 py-2 border-t border-[#1d3038]">S</td><td className="px-3 py-2 border-t border-[#1d3038]">Main story objective (32 pages per community trophy list)</td><td className="px-3 py-2 border-t border-[#1d3038]">Official trailer (Nov 28, 2026), patch 1.0.4</td></tr>
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Lunar Seal fragments</td><td className="px-3 py-2 border-t border-[#1d3038]">S</td><td className="px-3 py-2 border-t border-[#1d3038]">Rebuilding the seal is the story goal</td><td className="px-3 py-2 border-t border-[#1d3038]">Official trailer (Nov 28, 2026)</td></tr>
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Skill tree gems</td><td className="px-3 py-2 border-t border-[#1d3038]">A</td><td className="px-3 py-2 border-t border-[#1d3038]">Upgrades Bloom; reset lets you reassign spent gems</td><td className="px-3 py-2 border-t border-[#1d3038]">Patch 1.0.3 (Dec 1, 2026)</td></tr>
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Combat Shield</td><td className="px-3 py-2 border-t border-[#1d3038]">A</td><td className="px-3 py-2 border-t border-[#1d3038]">7 seconds and reflects damage after 1.0.4</td><td className="px-3 py-2 border-t border-[#1d3038]">Patch 1.0.4 (Dec 4, 2026)</td></tr>
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Collectibles and Pixies</td><td className="px-3 py-2 border-t border-[#1d3038]">B</td><td className="px-3 py-2 border-t border-[#1d3038]">Exploration, more than 90 moved to reachable spots</td><td className="px-3 py-2 border-t border-[#1d3038]">Patch 1.0.4 / 1.0.5</td></tr>
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Magic Challenge, Magix Arcade, Wind Rider Cup</td><td className="px-3 py-2 border-t border-[#1d3038]">C</td><td className="px-3 py-2 border-t border-[#1d3038]">Optional content, 32 challenges and 24 characters</td><td className="px-3 py-2 border-t border-[#1d3038]">Official trailer, patch 1.0.4 / 1.0.5</td></tr>
              <tr><td className="px-3 py-2 border-t border-[#1d3038]">Bloom outfits</td><td className="px-3 py-2 border-t border-[#1d3038]">D</td><td className="px-3 py-2 border-t border-[#1d3038]">Cosmetic; no combat bonus listed</td><td className="px-3 py-2 border-t border-[#1d3038]">Patch 1.0.5 (Dec 14, 2026)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-3">
          No official character or weapon tier list exists for Winx Club - Moonlight Quest as of 2026-12-18. See the
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline"> beginner guide</a>,
          <a href="/guides/bosses-and-trix-guide" className="text-amber-400 hover:underline"> boss guide</a> and
          <a href="/guides/minigames-and-challenges" className="text-amber-400 hover:underline"> minigames guide</a> for details.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Current as of Patch 1.0.5 (December 14, 2026). This is an editorial priority list, not a datamined power ranking.
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
