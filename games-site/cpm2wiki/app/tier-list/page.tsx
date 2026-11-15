import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CPM 2 Tier List: What to Buy and Tune First',
  description:
    'A CPM 2 priority tier list by car and engine role: the light platform to buy first, the AWD rally base, drag V8s, drift builds and collectibles, with sources.',
};

// This page ranks SPENDING PRIORITY by car/engine role, not raw power.
// CPM 2 publishes no official power rankings, so no tier here claims to be a
// datamined best-car list. Every figure quoted in the notes is either from the
// official store pages or from the community stock-data guide, and it is
// labelled as such. Per-car engine swap compatibility is NOT documented by the
// developer and is not asserted anywhere on this page.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Light RWD platform (K20-class)', 'Turbo three (G16-class)'],
    note: 'Buy this first because it is the cheapest way to learn every mode. Community stock data records the K20 at 125 kg in a 511 kg Ariel Nomad, and the G16 turbo three in the GR Yaris — light engines in light cars, which means cheaper tyres, brakes and fuel while you learn. Official store: 82 challenges and four disciplines all pay, so a car that can enter most of them is worth more than a fast car that can enter one.',
  },
  {
    tier: 'A',
    items: ['Toyota Celica (3S)', 'GR Yaris (G16)'],
    note: 'The AWD rally base. Community stock data lists the Celica as a 3S 1,998 cc turbo four, 146 kg, E154F five-speed manual AWD, 260 hp and 1,321 kg, and the GR Yaris as a G16 with a GRDAT automatic 4WD. AWD is the forgiving drivetrain on loose surfaces, and rally is the largest single one-time coin payout in the game at 35 tracks x 100 coins (community-measured).',
  },
  {
    tier: 'B',
    items: ['LT1 6.2 V8', 'COYOTE 5.0 V8', 'S68 4.4 twin-turbo V8'],
    note: 'Drag power, bought third rather than first. Community stock data records these engines at 158-209 kg, which is weight you feel in every corner that is not a straight line. Drag class is set by your 402 m time, not by price, so a big engine can move you into a class you cannot win. Buy after tyres and brakes, not before.',
  },
  {
    tier: 'C',
    items: ['Mazda RX-7 (13B)', 'BMW M2 G87 (S58)', 'Torsen / 2-way diff cars'],
    note: 'Drift and rotation builds. The community stock data records diff type per car (Torsen, Open, Active M, electronic, 1-way and 2-way), and the differential changes how the car rotates under power more than any exhaust does. The 13B rotary is listed at 192.7 kg for 1,309 cc — heavy for its size, which is a balance decision, not a defect. Whether a specific engine can be swapped into a specific car is not officially documented.',
  },
  {
    tier: 'D',
    items: ['Ferrari LaFerrari (F140)', 'Lancia 037 (limited)'],
    note: 'Collectibles and show cars, bought last. The F140 V12 is listed with a 9,250 rpm redline and the Lancia 037 is a limited car that is also the Steam-linking gift, which cannot be sold or traded and is granted once per Steam account. Neither earns coins faster than the cars above; both are reasons to keep playing after the garage works.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">CPM 2 Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial buying-priority order by car and engine role, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page ranks <strong className="text-gray-200">what to buy and tune first</strong>, in order, for a new
          player. It does <strong className="text-gray-200">not</strong> rank cars by top speed or horsepower, because
          OGames does not publish either figure and any such ranking would be invented.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The order is built from three things the game does confirm — 82 parking and driving challenges, four official
          racing disciplines, and full engine, turbocharger, gearbox and exhaust swaps — plus the engine weights and
          drivetrains transcribed by the community stock-data guide. Where a figure is community-measured, the note says
          so. Where the developer has published nothing, the note says that too.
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
        <h2 className="text-2xl font-bold text-white mb-3">The Numbers Behind the Order</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Every value below is transcribed by the community stock-data guide from the values the game shows. They are
          player-recorded, not official documentation, and are marked <strong className="text-gray-200">[Unconfirmed]</strong>
          {' '}here because no official stat sheet exists. Engine stats were rebalanced in the 11 November 2026 hotfix.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border border-[#1d3038] rounded">
            <thead className="bg-[#0e1b20] text-gray-300">
              <tr>
                <th className="px-3 py-2 border-b border-[#1d3038]">Car</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Engine</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Engine weight</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Drivetrain</th>
                <th className="px-3 py-2 border-b border-[#1d3038]">Why it is ranked here</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr>
                <td className="px-3 py-2 border-b border-[#1d3038]">Ariel Nomad</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">K20, 1,998 cc</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">125 kg</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">6-speed sequential RWD</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Lightest engine-and-car pairing recorded; cheapest learning platform</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-[#1d3038]">Toyota Celica</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">3S, 1,998 cc turbo</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">146 kg</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">5-speed manual AWD</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">AWD rally base; 260 hp and 1,321 kg per the same guide</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-[#1d3038]">GR Yaris</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">G16, 1,618 cc</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Not listed</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Automatic 4WD</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Small turbo AWD; the guide records 299 hp with an upgraded turbo</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-[#1d3038]">Mustang GTD GT3</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">COYOTE, 4,951 cc</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">158 kg</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">10-speed automatic RWD</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Drag V8; heavy enough to change balance outside a straight line</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-[#1d3038]">BMW M2 G87</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">S58, 2,993 cc</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">155.2 kg</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">8-speed automatic RWD</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Turbo six drift/circuit base; rear Active M diff</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-[#1d3038]">Mazda RX-7</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">13B, 1,309 cc</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">192.7 kg</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Manual RWD</td>
                <td className="px-3 py-2 border-b border-[#1d3038]">Rotary, heavy for its size; drift base with a Torsen rear</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Mercedes W124</td>
                <td className="px-3 py-2">M119, 4,915 cc</td>
                <td className="px-3 py-2">176.9 kg</td>
                <td className="px-3 py-2">4-speed automatic RWD</td>
                <td className="px-3 py-2">1,620 kg and 288 wheel hp; a reminder that weight is the first stat</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What This List Does Not Claim</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li><strong className="text-gray-200">No official power ranking exists.</strong> OGames publishes no horsepower or top-speed table, so no car here is called &quot;the fastest&quot;.</li>
          <li><strong className="text-gray-200">No swap compatibility chart.</strong> The store confirms engine swaps exist; it does not document which engine fits which car.</li>
          <li><strong className="text-gray-200">No drag-class predictions.</strong> Class is set by your 402 m time and your tune, not by the car on its own.</li>
          <li><strong className="text-gray-200">No prices.</strong> Car prices change with updates, so the order is by role and running cost, not by sticker price.</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-3 list-disc pl-5">
          <li>
            <strong className="text-gray-200">Official — Steam store page, CPM 2</strong>:{' '}
            <a href="https://store.steampowered.com/app/4252340/CPM_2/" className="text-amber-400 hover:underline">store.steampowered.com/app/4252340</a>{' '}
            (accessed 2026-11-16). 82 parking and driving challenges, four disciplines, engine/turbo/gearbox/exhaust
            swaps, suspension and camber adjustment, free to play, early access since 2026-10-08.
          </li>
          <li>
            <strong className="text-gray-200">Official — Google Play listing, Car Parking Multiplayer 2</strong>:{' '}
            <a href="https://play.google.com/store/apps/details?id=com.olzhas.carparking.multyplayer2" className="text-amber-400 hover:underline">play.google.com/store/apps/details?id=com.olzhas.carparking.multyplayer2</a>{' '}
            (updated 2026-11-07, accessed 2026-11-16). 160 cars, 82 challenges, Dyno Run, manual transmission with
            clutch.
          </li>
          <li>
            <strong className="text-gray-200">Community — Steam guide, CPM 2 Stock vehicle information</strong>:{' '}
            <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3816535600" className="text-amber-400 hover:underline">steamcommunity.com/sharedfiles/filedetails/?id=3816535600</a>{' '}
            (accessed 2026-11-16). Engine codes, displacements, engine weights, drivetrains, diff types and recorded
            dyno values used in the table above.
          </li>
          <li>
            <strong className="text-gray-200">Community — Steam guide, How to Earn Coins</strong>:{' '}
            <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3823884365" className="text-amber-400 hover:underline">steamcommunity.com/sharedfiles/filedetails/?id=3823884365</a>{' '}
            (published 2026-10-21, accessed 2026-11-16). Rally payout of 35 tracks x 100 coins and the drag class
            structure that makes class coverage matter more than peak power.
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Based on the November 2026 early access build, the official store listings and the community stock-data guide,
          read 2026-11-16. Engine stats were rebalanced in the 11 November hotfix, so recorded dyno values may be out of
          date. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>. Buying and trading are covered in
          the <a href="/guides/cpm2-cars-buy-sell-guide" className="text-amber-400 hover:underline">cars guide</a>, and
          the upgrade order in the <a href="/guides/cpm2-engine-swap-tuning-guide" className="text-amber-400 hover:underline">tuning guide</a>.
        </p>
      </div>
    </div>
  );
}
