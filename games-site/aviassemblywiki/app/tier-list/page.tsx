import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    'Aviassembly tier list and priority order — an editorial ranking of what to unlock, build, or level first, based on the current build.',
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Cargo capacity', 'Engine optimal speed'],
    note: 'Every mission pays for cargo delivered, so capacity compounds. Update 10 increased cargo in the first two cockpits, and Update 6 gave every engine an airspeed-efficiency curve with a published optimal-speed stat — flying outside it wastes fuel you paid for.',
  },
  {
    tier: 'A',
    items: ['Seaplane pontoons', 'Firefighting', 'Helicopters (after balloons)'],
    note: 'All three are 1.0-era income or access unlocks. Firefighting pays coins per fire put out, pontoons make water loading easier, and the four boat landing strips are only practical with a helicopter. Helicopter engines require unlocking balloons first, so this tier depends on finishing the balloon branch.',
  },
  {
    tier: 'B',
    items: ['Rotation joints', 'Hollow fuselages', 'Camera parts'],
    note: 'Build flexibility rather than income. Update 10 let rotation joints clamp angles, set rotation speed and auto-return, which is what makes wheel steering mechanisms possible; hollow fuselages arrived in 1.0 and open up new layouts. Useful, but none of them moves cargo by itself.',
  },
  {
    tier: 'C',
    items: ['Hard mode'],
    note: 'Deliberately last: hard mode lowers quest rewards and cuts scrap so you cannot unlock everything. It is meant for players who have already finished the campaign, not as a first playthrough choice.',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页
// （lightyearfrontierwiki / sulfurwiki 就这样在线了 3 天）。
// 填好 3–5 层排序 + Sources 后再删掉这段守卫；或按
// docs/STRATEGY-内容生产.md 把本页换成别的页型。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

const SOURCES = [
  {
    label: 'Steam store page — Aviassembly',
    url: 'https://store.steampowered.com/app/2660460/Aviassembly/',
    note: 'feature list, single-player scope, Creative mode',
  },
  {
    label: 'Steam announcement — Aviassembly: Out now! (2026-11-12)',
    url: 'https://store.steampowered.com/news/app/2660460',
    note: 'firefighting rewards, pontoons, hard mode, hollow fuselages',
  },
  {
    label: 'Steam announcement — Update 10 (2026-09-12)',
    url: 'https://store.steampowered.com/news/app/2660460',
    note: 'cargo increase in the first two cockpits, rotation joint controls, camera part',
  },
  {
    label: 'Steam announcement — Update 6 (2026-04-30)',
    url: 'https://store.steampowered.com/news/app/2660460',
    note: 'engine optimal speed, controllability, wheel friction',
  },
  {
    label: 'Steam announcement — Update 5: Helicopters (2026-03-03)',
    url: 'https://store.steampowered.com/news/app/2660460',
    note: 'helicopter parts, four boat landing strips, balloons before helicopter engines',
  },
];


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Aviassembly Tier List</h1>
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url + s.label} className="text-sm text-gray-400 leading-relaxed">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                {s.label}
              </a>
              {' — '}
              {s.note}
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-3 leading-relaxed">
          Aviassembly publishes no datamined part or vehicle tier values as of 13 November 2026, so this page ranks
          priorities by what the official patch notes say each unlock enables. Treat the letter grades as editorial
          judgment, not measurements.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
