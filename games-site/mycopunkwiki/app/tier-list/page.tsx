import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mycopunk Tier List: Best Employees for a New Save',
  description:
    'Mycopunk tier list ranking the five employees for a fresh save: what each rank measures, the official ability basis, and why the Mycologist sits last.',
};

// Ranking basis: value to a new player in the first ten hours of a fresh save,
// assuming no prior unlocks. It is editorial, but every note is tied to an
// official ability/upgrade name from the Steam 1.0 notes or patch notes, and
// community claims are labelled. The game publishes no pick rate or win rate.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Glider'],
    note:
      'Flight plus salvo rockets. The 1.0 notes confirm the rockets have a lock-on and a health cost (a bug fix mentions rockets not consuming health when not locked on), and Star Fuel affects fly duration. That combination gives a new player an escape and a ranged option in one kit. Community threads call Glider the strongest early pick; that is opinion, but it agrees with the official kit description.',
  },
  {
    tier: 'A',
    items: ['Bruiser', 'Scrapper'],
    note:
      'Bruiser brings Nose Dive (an official airborne slam) and a shield referenced in the 1.0 notes as "Bruiser\'s ground pound and shield" — the most forgiving front-line kit. Scrapper brings the Grapple Pole, one of the few base abilities named in official material, and turns it into team mobility. Both are strong in co-op and safe solo.',
  },
  {
    tier: 'B',
    items: ['Wrangler'],
    note:
      'The Wrangler\'s official upgrades — Tumbleweed, Landing Roll, Deadeye, Rocket Jump, Yank em! — point to a mobile skirmisher. It rewards good positioning more than the S and A picks, so it ranks lower for a first save rather than lower in absolute power. Community guides describe a lasso and air dash.',
  },
  {
    tier: 'C',
    items: ['Mycologist'],
    note:
      'Not a weak character; a late one. The 1.0 notes say she must be rescued in Expedition Alpha, so she is unavailable at the start of a fresh save. Her infection passive and Sporelift/Fungal Skewer are official, but a new-player ranking cannot place a locked employee above the starting four.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Mycopunk Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for a fresh save, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every note is tied to a published ability or source.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This list ranks the five employees by <strong className="text-gray-200">value to a new player
          in the first ten hours of a fresh save</strong>, assuming no prior unlocks and no cosmetic
          collection. It is not a damage ranking. Pigeons at Play publishes no per-employee damage,
          pick rate or win rate, so any page claiming exact percentage gaps is estimating.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The ranking weighs three things: how quickly the employee helps you survive mistakes, how
          much it helps a team, and whether it is available at the start. The Mycologist is the clearest
          example of the last point — her kit is fine, but she is locked behind Expedition Alpha.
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
        <h2 className="text-2xl font-bold text-white mb-3">What Would Change the Ranking</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          A balance patch that moves an employee&apos;s core upgrade between rarities, or a change to
          solo enemy scaling, would move this list. The 1.0 notes already moved several upgrades
          between Standard and Rare, so the ranking is dated to patch 2.0.5 (9 November 2026).
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you play exclusively in a four-player squad, the order shifts: the Bruiser and Scrapper
          rise because their value is team-shaped, while a solo ranking would put more weight on the
          Glider&apos;s escape tools. The <a href="/guides/characters-guide" className="text-amber-400 hover:underline">characters guide</a>
          {' '}breaks down each kit in detail.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2 list-disc pl-5">
          <li>
            Official — Steam 1.0 update notes (employee sections, Mycologist abilities, Bruiser shield and Nose Dive, Expedition Alpha):{' '}
            <a href="https://store.steampowered.com/news/app/3247750/view/1846651706696016" className="text-amber-400 hover:underline">store.steampowered.com/news/app/3247750</a>, checked 2026-11-19.
          </li>
          <li>
            Official — Steam 1.0-and-the-Moon notes (Glider Star Fuel, Wrangler and Scrapper upgrade names):{' '}
            <a href="https://store.steampowered.com/news/app/3247750/view/1846651706688126" className="text-amber-400 hover:underline">store.steampowered.com/news/app/3247750</a>, checked 2026-11-19.
          </li>
          <li>
            Community — employee ability names and player discussion (Glider early strength):{' '}
            <a href="https://bloxodes.com/wiki/mycopunk/employees" className="text-amber-400 hover:underline">bloxodes.com/wiki/mycopunk/employees</a>, checked 2026-11-19.
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Dated to patch 2.0.5 (9 November 2026). If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
