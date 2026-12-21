import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Glory To The Heroes Priority Tier List — What to Learn First',
  description:
    'An editorial Glory To The Heroes priority tier list for new soldiers: what to learn and spend time on first, based on official patch 0.2.7 rules and sources.',
};

// Editorial priority ranking, not a datamined power ranking.
// Basis: official Steam patch notes (0.2.4, 0.2.5, 0.2.7, 0.2.75) and FAQ (Oct 4, 2026).
// Exact numeric bonuses for Field Skills and Weapon Familiarity tiers are not published.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Training Range Level 1', 'Medical basics (bleeding, fractures, pain)', 'Free faction-issued kits', 'Cover and threat awareness'],
    note: 'Highest priority for a new enlistee: training teaches the controls (0.2.5), medical supplies address bleeding and limb damage (store page), free kits do not become permanent stash property (FAQ), and artillery, mines and FPV drones are constant threats (FAQ). Zero stash risk while learning.',
  },
  {
    tier: 'A',
    items: ['Squad radio and text chat', 'Buddy aid with F', 'Field Skills: Combat Medicine, Endurance, Strength', 'Weapon Familiarity in your starter family'],
    note: 'Strong early return: a squad radio is issued on every deploy and chat uses quick commands on / and prime (0.2.3); treating teammates on F (0.1.8) earns combined-arms rewards (0.2.7); Field Skills level from actions you already do, and higher familiarity tiers speed reloads and magazine checks (0.2.7).',
  },
  {
    tier: 'B',
    items: ['Workbench Workshop recipes', 'Vendor assignments and stash', 'Electronic warfare gear (Chuyka, Bulat)', 'Fieldcraft and Perception'],
    note: 'Useful once you know the maps: the Workshop has 24 recipes for drone wrecks, FPVs, EW gear, medical kits and ammo (0.2.7); Loot Explorer helps find ingredients (0.2.75); drone detectors notify about incoming drones and intercept video (0.1.95). Exact skill bonuses are [Unconfirmed].',
  },
  {
    tier: 'C',
    items: ['Contact before Rank 5', 'Night Ops Contact with borrowed gear', 'Fire-control optics before basic zeroing', 'Heavy launchers and RPGs'],
    note: 'Lower priority early: Contact requires Rank 5 (Senior Sergeant) since 0.2.7; Night Ops Contact is one life with no redeploys and only paid night or custom kits; sight zeroing in 50 m steps is a core habit before relying on advanced optics (0.2.7).',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam News: Complete FAQ & Roadmap (Oct 4, 2026)',
    url: 'https://store.steampowered.com/news/app/2239670/view/1845383656391441',
    date: '2026-12-21',
  },
  {
    label: 'Official — Steam News: Patch 0.2.7 (Dec 17, 2026)',
    url: 'https://store.steampowered.com/news/app/2239670/view/1852363463732844',
    date: '2026-12-21',
  },
  {
    label: 'Official — Steam News: Patch 0.2.5 (Dec 3, 2026)',
    url: 'https://store.steampowered.com/news/app/2239670/view/1851095567573360',
    date: '2026-12-21',
  },
  {
    label: 'Official — Steam appdetails API (appid 2239670)',
    url: 'https://store.steampowered.com/api/appdetails?appids=2239670&l=english&cc=us',
    date: '2026-12-21',
  },
  {
    label: 'Community — Steam user reviews (top-rated snapshot)',
    url: 'https://steamcommunity.com/app/2239670/reviews/?browsefilter=toprated&l=english',
    date: '2026-12-21',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Glory To The Heroes Tier List</h1>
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
          not. It measures <strong className="text-gray-200">learning and survival priority for a new soldier in Early
          Access 0.2.75</strong>, not raw weapon DPS or power. Exact per-skill and per-tier numeric bonuses are not
          published by the developer and are marked [Unconfirmed].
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">What Changes This Order</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
          <li>Your rank: Contact opens at Rank 5 (Senior Sergeant) and has its own mode-specific orders (Official, patch 0.2.7).</li>
          <li>Your mode: Night Ops Contact is one life with no redeploys and only paid night or custom kits; PvE co-op has no Military IDs or dynamic events (Official, patch 0.2.7).</li>
          <li>Your squad: squad priorities can be shared from Deploy (Medical, Electronics, Intel, Engineering, Supplies, Extraction) (Official, patch 0.2.75).</li>
          <li>Wipes: progression wipes are planned with major updates that alter progression, economy and balance (Official, FAQ &amp; Roadmap).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <span className={s.label.startsWith('Official') ? 'text-emerald-400' : 'text-sky-400'}>
                {s.label.startsWith('Official') ? 'Official' : 'Community'}:
              </span>{' '}
              <a href={s.url} className="text-amber-400 hover:underline break-all" target="_blank" rel="noopener noreferrer">
                {s.label.replace(/^(Official|Community) — /, '')}
              </a>{' '}
              <span className="text-gray-500">(checked {s.date})</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-21: Initial editorial list based on Early Access 0.2.75. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
