import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pixel Gun 2 Weapon Classes to Prioritise First',
  description:
    'An editorial unlock-priority order for Pixel Gun 2 weapon classes, built from the official class list and clearly labelled judgement where stats are not published.',
};

// What this list measures: UNLOCK/BUILD PRIORITY for a new player, not raw power.
// Pixel Gun 2 does not publish a stat table, and the only detailed class notes are
// from the June 2026 demo balance patch. Tiers below are editorial judgement from
// official class roles; no stat numbers are asserted.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Automatic weapons', 'Shotgun'],
    note: 'Start here for coverage: automatics cover mid-range pressure and the shotgun answers close pushes. The official demo patch groups automatics with light weapons that slow you down less while attacking.',
  },
  {
    tier: 'A',
    items: ['DMR', 'Sniper'],
    note: 'Add range once you can hold a lane. The demo patch reworked sniper and DMR damage and recoil; treat the current live values as unpublished.',
  },
  {
    tier: 'B',
    items: ['Rocket', 'Melee', 'Gadgets (Mine, Shuriken)'],
    note: 'Situational tools: rockets and gadgets help break or deny the destructible map, and melee is a close-range fallback. Fit these to the problem you actually meet.',
  },
  {
    tier: 'C',
    items: ['Machine gun', 'Minigun', 'Heavy sniper'],
    note: 'Heavier, more specialised picks. The demo patch traded movement and DPS on these classes, so treat them as later unlocks rather than first buys.',
  },
];

// Source: Steam store (build system) and Steam News "Demo: Balance Changes" (class list).
// Kept as plain data so it renders without locale/time-dependent build logic.

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Pixel Gun 2 Weapon Classes to Prioritise First</h1>
      <p className="text-gray-400 mb-2">
        An editorial unlock-priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to unlock and build first</strong>, not which weapon
          is strongest. Pixel Gun 2 does not publish a stat table, and the only detailed class notes come from the June
          2026 demo balance patch, so the tiers are editorial judgement drawn from the officially named class roles. No
          stat numbers are asserted here; where a number would be needed, this page says it is not published.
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

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-3">What this list does not claim</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          It does not claim any class is mathematically stronger. The game advertises a meta meant to be questioned, and
          balance changed during the demo. Use this as a starting order, then trust your own match results. For the full
          build method, see the weapons and loadouts guide.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>Steam store page, Pixel Gun 2 (app 3456950), accessed 29 November 2026: https://store.steampowered.com/app/3456950/Pixel_Gun_2/</li>
          <li>Steam News, &quot;Pixel Gun 2 Demo: Balance Changes&quot; (18 June 2026): https://store.steampowered.com/news/app/3456950</li>
          <li>Steam Community, Pixel Gun 2 user reviews (28 November 2026): https://steamcommunity.com/app/3456950/reviews/?browsefilter=mostrecent</li>
        </ul>
      </div>
    </div>
  );
}
