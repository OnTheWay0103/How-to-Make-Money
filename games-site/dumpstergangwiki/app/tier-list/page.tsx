import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    "Dumpster Gang unlock priority tier list — an editorial ranking of what to play and unlock first, with the official or community basis labelled for every tier.",
};

// Editorial progression priority list, not an official power ranking. Dumpster
// Gang has no published character/weapon power tiers; this ranks what to pursue
// first, grounded in official sources (O1 Steam API, O3 Steam announcements,
// O5 Xbox Wire interview, O6 Steam global achievement stats) and labelled
// community-reported claims (C1 Steam discussions, C2 Steam reviews).
// Fact baseline: 2026-12-20.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['10 main missions', 'Welcome to the Gang → Belly of the Beast'],
    note: 'Unlock prerequisite — play the 10 main missions first. Official (O6): 10 main-mission achievements, global completion falling from 88.3% (Welcome to the Gang) to 21.2% (Belly of the Beast). Bonus missions unlock after finishing the campaign (Community-reported, C2). Mission order follows community guides, not an official list.',
  },
  {
    tier: 'A',
    items: ['Optional challenges (100% per mission)', 'Shinies (Community-reported)'],
    note: 'Replay value and progression currency. Official (O6): each of the 10 main missions has a "— 100%" achievement for completing every optional challenge (global completion 2.8%–20.6%). Community (C2, Feena, 2026-12-18): completing challenges and extra tasks earns Shinies, exchanged at the base dumpster shop.',
  },
  {
    tier: 'B',
    items: ['Dumpster Dive cosmetics', 'Hat abilities', 'Golden Voucher (Community-reported)'],
    note: 'Cosmetics with gameplay effects. Official (O1, O3, O5): every hat carries a special gameplay ability (named examples: jester hat — super-powered sprinting jumps; umbrella hat — glide; Viking helmet; traffic cone), and the dumpster shop exists (v1.0.2 patch notes). Community-reported (C2): dumpster dives cost Shinies and 6 dives earn a self-pick voucher; exact hat count/names are not officially published.',
  },
  {
    tier: 'C',
    items: ['Hideout furniture unlocks', 'Trampolines & pianos', '10 / 50 Unique Items'],
    note: 'Long-tail collection and base building. Official (O5 interview): everything you steal returns to base permanently, and stealing specific items unlocks larger furniture such as trampolines and pianos. Official (O6): 10 Unique Items 65.8%, 50 Unique Items 9.4%.',
  },
  {
    tier: 'D',
    items: ['Bonus missions', 'Crown challenge', 'Jimothy body type'],
    note: 'Endgame and secrets. Official (O3, O6): Jimothy is a body type (v1.0.1 notes), Every Bonus Mission is 7.0%, and the hidden crown achievement (beat all 10 main missions without ever losing the crown) is 0.3%. Community-reported (C1, C6): Jimothy unlock steps and the complete bonus-mission list are not officially documented.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Dumpster Gang Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for what to play and unlock first — not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Dumpster Gang has no published character, weapon or hat strength tiers — hats only carry a
          &quot;special gameplay-enhancing ability&quot; (official). This page ranks{' '}
          <strong className="text-gray-200">what to prioritise first</strong> during the progression and labels the basis
          for every tier as <strong className="text-gray-200">Official</strong> (Steam store/API, official announcements,
          developer interview, Steam global achievement stats), <strong className="text-gray-200">Community</strong>{' '}
          (Steam reviews or discussions, marked Community-reported), or <strong className="text-gray-200">Editorial</strong>{' '}
          (our ordering of those facts).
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
                <th className="px-3 py-2 border-b border-[#1d3038]">When it unlocks</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Official evidence</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Source tier</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">10 main missions</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">S</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">From the start, one after another</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">10 main-mission achievements; global completion 88.3% (Welcome to the Gang) → 21.2% (Belly of the Beast)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (O6) + Editorial</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">Optional challenges (100% clears)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">A</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">During / after each main mission</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">10 &quot;— 100%&quot; achievements for every optional challenge; global completion 2.8%–20.6%</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (O6) + Editorial</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">Shinies and dumpster shop</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">A / B</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">After challenges and extra tasks</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Dumpster shop prompt confirmed in v1.0.2 patch notes (O3); Shinies described in a Steam review (C2, Feena)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (shop) + Community (rewards)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">Dumpster Dive cosmetics / Golden Voucher</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">B</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">At the base dumpster shop</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Each hat brings a special gameplay ability; Viking helmet, traffic cone (O3), jester hat, umbrella hat (O5) named; 6-dive voucher and hat totals are community-reported (C2)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (O1, O3, O5) + Community (C2)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">Hideout furniture (trampolines, pianos)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">C</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">On stealing specific items</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Xbox Wire interview (O5): stolen items stay at base permanently; stealing specific items unlocks trampolines and pianos</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (O5) + Editorial</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">10 / 50 Unique Items</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">C</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Any time while stealing</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Steal 10 different items (65.8%) and 50 different items (9.4%) achievements</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (O6)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">Crown challenge</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">D</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">After beating all 10 main missions without losing the crown</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Hidden achievement &quot;You (Didn&apos;t) Drop This, King&quot; (0.3%); crown hat mentioned in v1.0.2 notes (O3)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (O6, O3)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-t border-[#1d3038]">Jimothy body type</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">D</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Not officially documented</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Jimothy body type mentioned in v1.0.1 notes (O3); unlock steps only described by community/third-party sources (Community-reported)</td>
                <td className="px-3 py-2 border-t border-[#1d3038]">Official (existence) + Community (steps)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-3">
          No official hat strength tier list exists as of 2026-12-20, and the full hat count and names have not been
          published — third-party lists (for example &quot;26 hats&quot;) conflict and are unconfirmed. For step-by-step
          details see the{' '}
          <a href="/guides/missions-walkthrough" className="text-amber-400 hover:underline">missions walkthrough</a>,{' '}
          <a href="/guides/hats-and-unlocks" className="text-amber-400 hover:underline">hats and unlocks guide</a>, and{' '}
          <a href="/guides/exterminator-guide" className="text-amber-400 hover:underline">Exterminator guide</a>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-1.5 leading-relaxed">
          <li><span className="text-gray-200">Official (O1)</span> — Steam appdetails API, appid 2870790 (store data, captured 2026-12-20): steamcommunity.com / store.steampowered.com/app/2870790</li>
          <li><span className="text-gray-200">Official (O3)</span> — Steam news announcements: patch v1.0.1 (2026-12-09), v1.0.2 (2026-12-17), v1.0.2.1 (2026-12-18), and 2026-11-26 launch preview</li>
          <li><span className="text-gray-200">Official (O4)</span> — playdumpstergang.com press kit and dev blog</li>
          <li><span className="text-gray-200">Official (O5)</span> — Xbox Wire developer interview, 2026-12-18: news.xbox.com/en-us/2026/12/18/dumpster-gang-on-pc/</li>
          <li><span className="text-gray-200">Official (O6)</span> — Steam global achievement percentages, captured 2026-12-20: steamcommunity.com/stats/2870790/achievements</li>
          <li><span className="text-gray-200">Community (C1)</span> — Steam discussions: steamcommunity.com/app/2870790/discussions/</li>
          <li><span className="text-gray-200">Community (C2)</span> — Steam user reviews, including Feena (2026-12-18) on Shinies and the 6-dive voucher: steamcommunity.com/app/2870790/reviews/</li>
          <li><span className="text-gray-200">Editorial</span> — the S–D ordering of the above facts is our judgment, not the developer&apos;s ranking.</li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Current as of v1.0.2.1 (December 18, 2026); fact baseline December 20, 2026. This is an editorial priority
          list, not a datamined power ranking. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
