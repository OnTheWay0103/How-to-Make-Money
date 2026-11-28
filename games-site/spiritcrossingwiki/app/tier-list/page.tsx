import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Spirit Crossing Priority Tier List: What to Do First',
  description:
    'An editorial Spirit Crossing priority list: spirit requests, Tiny Scrap co-op harvesting, tournaments, waystation goals, and cosmetics, with official sources.',
};

// This is a priority list, not a power ranking. Spirit Crossing has no confirmed
// class/weapon tiers, so the page ranks what to do first for coins and progress.
// The order is editorial; every number is taken from Spry Fox patch notes.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Daily spirit requests', 'Tier 3 co-op harvesting'],
    note: 'Spirit requests pay 50 / 200 / 750 coins by tier after 16.0.1. Assisting on Tier 3 nodes gives 2–3 Tiny Scrap, worth 15 coins each, up to 200 per day.',
  },
  {
    tier: 'A',
    items: ['Fishing and Blot tournaments', 'Riches tool enhancement'],
    note: 'Hourly Fish/Blot tournaments allow 10 entries per day after 16.0.1; 6-hour events allow 2. Riches trades resources for bonus coins while harvesting.',
  },
  {
    tier: 'B',
    items: ['Waystation goals', 'Beacon upkeep', 'Recipe Fragments'],
    note: 'Communal goals grant Beacon Energy, and repairing decor for waystation goals grants Recipe Fragments. Keep enough fragments for recipes; surplus recycles for 3 coins each.',
  },
  {
    tier: 'C',
    items: ['Housing decor', 'Dyes and outfits', 'Fluffalo customization'],
    note: 'Cosmetic progression is long-term. Clothing costs coins plus Beacon Sparks, so check both before buying. No exclusive clothing or decor is locked behind Cozy Club.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Spirit Crossing Priority Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for coins and progress, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Spirit Crossing has no confirmed class or weapon tiers, so this page ranks{' '}
          <strong className="text-gray-200">what to prioritise first</strong> for coins and steady progress.
          Every number below comes from an official Spry Fox patch note; the ordering itself is editorial
          judgment, not a developer statement.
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
        <h2 className="text-2xl font-bold text-white mb-3">Why the Order Looks Like This</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Spirit requests are the most reliable coin source because the payout is fixed and repeatable.
          Co-op harvesting is next because Tiny Scrap has a hard daily cap, so it rewards time spent with
          other players rather than grinding alone. Tournaments are strong but schedule-bound, which is why
          they sit below the daily loops. Waystation goals are slower but unlock communal crafting and
          Beacon Energy. Cosmetics are last because they do not accelerate income.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you only have thirty minutes, do spirit requests and one Tier 3 harvesting pass. If you have an
          hour, add a tournament. Leave housing projects for a session where you can enjoy them.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 leading-relaxed space-y-2 list-disc pl-5">
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/news/app/2321960/view/680767470935476089">
              16.0.1 Post-launch Balancing Update
            </a>{' '}
            — spirit payouts 50/200/750 coins, Tiny Scrap 15 coins, Tier 2/3 values, tournament limits, gifting limits.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/news/app/2321960/view/694273194214818826">
              15.4 Update: Feast of Bears
            </a>{' '}
            — Recipe Fragments recycle for 3 coins, waystation goals, Beacon Energy, clothing costs.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/news/app/2321960/view/676255623445217423">
              15.3 Update: Sky Fish Summer
            </a>{' '}
            — Riches/Bounty enhancements, tournament structure, Tiny Scrap design.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/news/app/2321960/view/708914425087656779">
              16.0 launch notes
            </a>{' '}
            — Cozy Club does not lock exclusive clothing or decor.
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Based on the 16.0.1 patch (2026-11-24). If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
