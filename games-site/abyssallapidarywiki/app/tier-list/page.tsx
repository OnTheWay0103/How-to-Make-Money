import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Abyssal Lapidary Tier List: Best Tools and Upgrades (2026)',
  description:
    'Editorial Abyssal Lapidary priority tier list for v1.0.8 (December 28, 2026): which tools, licences and upgrades to get first, with sources for each claim.',
};

// Editorial priority ranking for Abyssal Lapidary (v1.0.8, December 28, 2026).
// The developer publishes no tool, skill or ore tier tables. Official-backed items
// (licence thresholds, the monocle, leeches and their blueprints, the Crusher,
// the stele rites) are placed on official numbers where they exist; community-reported
// items are marked [Community]. Long-form reasoning lives in the guides under
// content/guides/abyssal-lapidary-*.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: [
      'Monocle (head-mounted loupe)',
      'Point Chisel / Hammer',
      'Gouge / Shovel',
      'Crystalmonger (Copper)',
      'Commissions for Reputation',
    ],
    note: 'Do these first. The monocle is the only tool that tells you whether your current tool can hurt a gem: "The monocle now compares tool and ore hardness and toughness and displays efficiency" (Steam News, Oct 23, 2026). Hammer and Point Chisel work on Hardness; Gouge and Shovel on Toughness, so owning one of each pair covers both rock types [Community]. Crystalmonger stock is community-rated as low-speculation early ore. Commissions are the main source of the Reputation behind the licence gates (Copper to Silver 40, Silver to Gold 100, Gold to Crystal 270 — Steam News, Oct 23, 2026).',
  },
  {
    tier: 'A',
    items: [
      'Silver Licence (40 Reputation)',
      'Hand Drill (Hardness / Toughness switch)',
      'Precision Chisel',
      'Crusher (45 kg + 60 kg)',
      'Stele Rites (Unity first)',
    ],
    note: 'The first licence gate (40 Reputation) opens the next stage of the rebuilt advancement system; the next gates are 100 and 270 (Steam News, Oct 23, 2026). The Hand Drill "can switch between Hardness and Toughness modes" (Steam News, Nov 20, 2026) and is the most flexible stripping tool. Precision Chisel is community-recommended for fragile stones because it hits a single voxel [Community]. The Crusher arrived with v1.0 (Dec 10, 2026) and can be expanded by another 60 kg on top of its 45 kg capacity (Dec 14, 2026). Stele rites arrived with v1.0 and Unity is the cheapest entry per community guides [Community].',
  },
  {
    tier: 'B',
    items: [
      'Concave Cutting tiers (12 methods)',
      'Hauyne gems for faceting score',
      'Jewellery Presets',
      'Display cabinets for Allure',
      'Mineral Hunter leads',
    ],
    note: 'Mid-game upgrades. Three tiers of Concave Cutting unlock 12 cutting methods including Heart, Swallowtail, Ginkgo and Crescent (Steam News, Dec 14, 2026). Hauyne "raises Perfect Zone Share and grants a faceting completion bonus" (Dec 14, 2026). Jewellery Presets let you "save multiple sets of jewellery and switch between them with one click" (Dec 14, 2026). Display cabinets "raise your workshop\'s appeal" and "may also grant special effects" (Steam News, Oct 16, 2026); community guides say Allure is needed for higher licences [Community]. The Mineral Hunter sells named minerals such as Glutton (Dec 14, 2026).',
  },
  {
    tier: 'C',
    items: [
      'Crystalmonger Supply IV (Diamond+)',
      'Grey / White Leech Extraction Needles + blueprints',
      'Purification Spike blueprint',
      'Master Licence (Tier 9)',
      'Steam Workshop designs',
    ],
    note: 'Late-game. Lightning Crystal Ore is available at Crystalmonger\'s Supply IV from Diamond Licence upward after the limited-time event (Steam News, Dec 14, 2026). Grey and White Leech Extraction Needles and their permanent Crafting Blueprints are sold by Mason, Ironmonger, and a Purification Spike blueprint was added (Dec 14, 2026). Master Licence (Tier 9) is the highest rank and opens the inner hall and invitation-only auctions (Steam News, Dec 10, 2026). Steam Workshop shares jewellery designs, with a developer warning about malware mods (Dec 10, 2026).',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam News: Demo 0.2.15 Patch Notes (October 23, 2026): monocle, licence thresholds 40/100/270',
    url: 'https://store.steampowered.com/news/app/3797790',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam News: Patchnote 0.2.20 (November 20, 2026): Hand Drill Hardness/Toughness modes',
    url: 'https://store.steampowered.com/news/app/3797790',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam News: Abyssal Lapidary Out Now! (December 10, 2026): v1.0 content, Crusher, Stele Rites, Master Licence',
    url: 'https://store.steampowered.com/news/app/3797790',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam News: Dec. 14 Patch v1.0.6: Concave Cutting, Hauyne, Leech blueprints, Crusher 45 kg + 60 kg',
    url: 'https://store.steampowered.com/news/app/3797790',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam News: Steam Next Fest Demo announcement (October 16, 2026): display cabinets and appeal',
    url: 'https://store.steampowered.com/news/app/3797790',
    date: '2026-12-30',
  },
  {
    label: 'Official — Steam store page — Abyssal Lapidary (About This Game)',
    url: 'https://store.steampowered.com/app/3797790/Abyssal_Lapidary/',
    date: '2026-12-30',
  },
  {
    label: 'Community — Steam discussions: "How not to damage gems? In need of advice" (Hardness/Toughness tool pairing, precision chisel)',
    url: 'https://steamcommunity.com/app/3797790/discussions/0/613217072871327781/',
    date: '2026-12-30',
  },
];

// 2026-11-09 rule: the tier list must not ship as an empty placeholder. Filled with 4 tiers + sources (2026-12-30).
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Abyssal Lapidary Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for v1.0.8 (December 28, 2026), not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The developers publish no tool, skill or ore tier tables. This page ranks{' '}
          <strong className="text-gray-200">what to buy or unlock first</strong> in Abyssal Lapidary: tools that
          make ore processing safe, the licence gates that open the workshop, and the mid- and late-game upgrades
          that pay off. Official-backed items cite the Steam News patch note; community-reported items are tagged
          [Community]. The full write-ups are in the{' '}
          <Link href="/guides/abyssal-lapidary-beginner-guide" className="text-amber-400 hover:underline">
            beginner guide
          </Link>
          , the{' '}
          <Link href="/guides/abyssal-lapidary-licenses-and-skill-tree" className="text-amber-400 hover:underline">
            licences and skill tree guide
          </Link>{' '}
          and the{' '}
          <Link href="/guides/abyssal-lapidary-crafting-and-blueprints" className="text-amber-400 hover:underline">
            crafting and blueprints guide
          </Link>
          .
        </p>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-4 items-start">
            <span
              className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
                row.tier === 'S'
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : row.tier === 'A'
                    ? 'bg-green-500/20 text-green-400'
                    : row.tier === 'B'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-gray-500/20 text-gray-400'
              }`}
            >
              {row.tier}
            </span>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {row.items.map((m) => (
                  <span
                    key={m}
                    className="text-sm font-medium text-white bg-[#0e1b20] px-3 py-1 rounded border border-[#1d3038]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="sources" className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-gray-400">
          {SOURCES.map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                className="text-amber-400 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                {s.label}
              </a>
              <span className="text-gray-500"> — checked {s.date}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          Ranking is editorial, built from the official Steam News patch notes and store page listed above plus
          community Steam discussions where tagged. The developers publish no win rates, tool-tier tables or
          skill-point efficiency data; the licence thresholds (40 / 100 / 270) and the named items are the only
          official numbers quoted here.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-30: initial list for v1.0.8 (December 28, 2026) — built from Steam News patch notes October 16
          to December 28, 2026 and the Steam store page. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">
            send it in
          </a>
          .
        </p>
      </div>
    </div>
  );
}
