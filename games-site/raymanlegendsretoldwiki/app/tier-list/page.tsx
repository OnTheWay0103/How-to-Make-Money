import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Priority Order — What to Play First',
  description:
    'A sourced Rayman Legends Retold priority order: finish realms, raise Teensies, play the new musical stages, then chase outfits. No invented character power tiers.',
};

// This is an editorial PRIORITY order, not a datamined power tier list.
// Rayman Legends Retold is a local co-op 3D platformer: the four heroes share the
// core move set and the ~70 outfits are cosmetic, so there is no legitimate
// character/weapon power ranking to publish. The list below ranks what to do
// first, and every factual claim is tied to an official or community source.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Clear realm story levels', 'Open hub gates'],
    note: 'Finish each realm before farming collectibles. Story progress opens hub doors, Guardian fights and the route to the Land of the Livid Dead. Source: Ubisoft / Xbox Wire.',
  },
  {
    tier: 'A',
    items: ['Rescue Teensies', 'Find King and Queen rooms'],
    note: 'Teensies gate hub doors and the sixth realm. Community guides report 10 per level, two in secret challenge rooms; exact totals are community-documented.',
  },
  {
    tier: 'B',
    items: ['Play the four new musical stages', 'Try a dragon ride'],
    note: 'Ubisoft confirms four new musical stages and 3D dragon-riding sequences. They teach timing and hide collectibles and outfits.',
  },
  {
    tier: 'C',
    items: ['Buy outfits you like', 'Earn Kung Foot uniforms'],
    note: 'Roughly 70 cosmetic skins are bought with Lums or earned from chests and music stages. They change appearance, not power. Source: Ubisoft / Steam.',
  },
  {
    tier: 'D',
    items: ['Cave of Trials', 'Dark Rayman invasion stages'],
    note: 'Optional challenge content. The Cave of Trials is official; the Dark Rayman invasion route is community-documented as a Shadow Ray unlock.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Rayman Legends Retold Priority Order</h1>
      <p className="text-gray-400 mb-2">
        What to do first — not a character power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial priority order — no invented stats.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Why There Is No Character Tier List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Retold has four playable heroes — Rayman, Globox, Barbara and Grand Minimus — but they share the
          same core move set and the roughly 70 outfits are cosmetic. Ubisoft publishes no power tiers, and
          community wikis disagree on whether there are minor animation differences. Publishing an S-to-D
          character ranking would be fabricated, so this page ranks <strong className="text-gray-200">what to
          prioritise first</strong> instead.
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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>Ubisoft News, “Rayman Legends Retold Out Now” — new sixth world, four new musical stages, dragon rides, Cave of Trials, Victor Velour outfits (fetched 2026-12-04).</li>
          <li>Xbox Wire, “Building on Artistic Legacy” — solo or four-player couch co-op, hidden Teensies, boss battles, four new musical stages (fetched 2026-12-04).</li>
          <li>Steam appdetails, appid 4084710 — cosmetic outfits, 50 achievements, shared/split-screen co-op (fetched 2026-12-04).</li>
          <li>Community: TheGamer and República DG Teensie and outfit guides — 10 Teensies per level and roughly 70 skins (fetched 2026-12-04).</li>
        </ul>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-4">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          This is a launch-window priority order. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
