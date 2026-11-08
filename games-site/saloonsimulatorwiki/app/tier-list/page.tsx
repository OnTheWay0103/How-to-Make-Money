import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Saloon Simulator Upgrade Priority — What to Buy First',
  description:
    'An editorial spending order for Saloon Simulator 1.0: stove and meal prices, first-floor furniture tier, the second guest room, staff wages and where decoration fits.',
};

// What this list measures: spending priority for the first 10 in-game days,
// i.e. which purchase returns the most per dollar and per service day.
// Official facts come from the Steam store page and the dated announcements
// listed in keyword-results/saloonsimulator-sources.md. Community figures are
// labelled [Community] and are not presented as published values.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Stove / meal-price upgrade', 'First-floor furniture tier'],
    note:
      'Official: the store page lists bar equipment and functional upgrades as saloon customisation, and the cook menu (up to three dishes, sweet/salty/spicy) as the food system. Community: a cast-iron stove lets meal prices rise by up to 50 cents, and Tier 2 furniture with the Wealth+ stat makes customers buy more than one item [Community]. Both change the price or volume of what you already sell every service day, which is why they outrank everything cosmetic.',
  },
  {
    tier: 'A',
    items: ['Second guest room', 'Room renovation tier', 'Bartender hire'],
    note:
      'Official: rooms for rent are a listed business system, and the January 2026 update ties reputation to unlocking guest room renovations. Community: a second room brought to Tier 2 with the same wealth stat pays roughly $7–9 per visit [Community]. The bartender is ranked here because the official update history gives the role drinks, payments, bar cleaning and ice refills — a large share of the manual work in a small saloon.',
  },
  {
    tier: 'B',
    items: ['Cook hire', 'Courtesan visits', 'Wagon customisation'],
    note:
      'Official: courtesans increase room rental income and guests still pay for the full stay after an hour, so they multiply rooms that already earn. Wagon customisation attracts pickier, higher-paying clients once customers are satisfied. The cook is ranked below the stove because a better menu only pays once prices can rise with it — but hiring a cook is the cheapest way to remove cooking from your own day.',
  },
  {
    tier: 'C',
    items: ['Waiter hire', 'Cleaner hire', 'Gold panning', 'Cosmetic tints and decoration'],
    note:
      'Waiter and cleaner become worth their daily wage only when queues and mess are the bottleneck; hiring them into a two-customer saloon is a net loss. Community players describe frontier work such as gold panning as small, repeatable income rather than a plan [Community]. Cosmetic tints and decoration are real features with no mechanical return, so they belong last in a spending order — but they are not wasted money if that is why you play.',
  },
];


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Saloon Simulator Upgrade Priority</h1>
      <p className="text-gray-400 mb-2">
        An editorial spending order, not a datamined price ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked [Community].
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to buy and hire first</strong> for the opening days of
          Saloon Simulator 1.0. The measure is return per dollar per service day. Official effects are named from the
          Steam store page and the developer&apos;s dated announcements; figures that only players have reported are
          labelled <strong className="text-gray-200">[Community]</strong> and are not presented as published values.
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
        <h2 className="text-2xl font-bold text-white mb-3">Why the order is what it is</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Two costs make the order matter: wages are paid daily, and the January 2026 update added a weekly debt or
          tribute to Mr. Locke. A purchase that raises income every service day pays those costs down; a purchase that
          only looks better does not. That is why equipment and furniture tiers sit above decoration, and why staff are
          ranked by the bottleneck they remove rather than by how useful they look in a menu.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Reputation is the other gate. The November 8, 2026 hotfix states that serving drinks and food and then sleeping
          updates reputation, which unlocks progress — so spending on growth is only useful if you are also completing
          service days. See the <a href="/guides/reputation-guide" className="text-amber-400 hover:underline">reputation guide</a>{' '}
          and the <a href="/guides/money-guide" className="text-amber-400 hover:underline">money guide</a> for the full
          reasoning.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Built from these sources</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-2">
          Steam store page and appdetails for Saloon Simulator (appid 1876930), accessed 2026-11-09; Steam announcements
          &ldquo;Update: Renovation, Reputation &amp; Rumble&rdquo; (2026-01-09), &ldquo;Update: Sweet as Sin&rdquo;
          (2026-04-14), &ldquo;Update: Let Her Cook!&rdquo; (2025-11-03), &ldquo;Update: Waiter, Cleaner, and Employee
          Management!&rdquo; (2025-12-16) and &ldquo;First hot-fix arrived&rdquo; (2026-11-08); and a community guide whose
          figures are labelled [Community].
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published figure we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
