import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tier List — Best Characters (Dec 2026)',
  description:
    "Editorial FreeStyle Football 2 tier list for the December 23, 2026 build: S-tier Queen Swift, Thor, Pitbull, Butter, Son Heung-min; A-tier Chris, Jelly, Sanchez, Lena, Mukamba, Tarantula; B-tier Qri, ranked from official patch notes.",
};

// Editorial ranking built from the official balance statements in the Steam News
// patch notes (Dec 8, 15 and 22, 2026). JOYCITY publishes no win or pick rates.
// The long-form reasoning lives in content/guides/best-characters-tier-list.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Queen Swift (FW)', 'Thor', 'Pitbull (MF)', 'Butter (FW)', 'Son Heung-min (FW, paid DLC)'],
    note: 'Official patch text calls Swift, Thor and Pitbull top performers across tiers (Dec 15) and nerfs them; Butter gets a direct buff the same day; Son Heung-min is the paid World Class star (Dec 17) whose League restriction was lifted Dec 22. Thor is a header specialist whose position is not published [Unconfirmed]. (Official: Steam News Dec 15 / Dec 22; official site roster data; Steam store editions.)',
  },
  {
    tier: 'A',
    items: ['Chris (MF)', 'Jelly (MF)', 'Sanchez (MF)', 'Lena (DF)', 'Mukamba (DF)', 'Tarantula (DF)'],
    note: 'Solid, not dominant. Chris, Sanchez and Lena were buffed (Dec 8 / Dec 22); Jelly is the mid-range shooter (June demo notes); Mukamba is the aerial defender; Tarantula was buffed but the Dec 15 note calls his pick rate low. (Official: Steam News Dec 8, Dec 15, Dec 22.)',
  },
  {
    tier: 'B',
    items: ['Qri (FW)'],
    note: 'The most-tuned character in the notes: "continues to underperform in higher-tier matches" after two reworks (Dec 15), and her Mid-Range Shots were cut 85 → 77 (Dec 22). Players recommend her for dribbling and ground shots. (Official: Steam News Dec 15 / Dec 22; Community: Steam forum.)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam News: December 17 (Thu) Update Patch Notes (character balance)',
    url: 'https://steamcommunity.com/games/4004820/announcements/detail/1851729137132554',
    date: '2026-12-28',
  },
  {
    label: 'Official — Steam News: December 23 (Wed) Build Update',
    url: 'https://steamcommunity.com/games/4004820/announcements/detail/1852363463751103',
    date: '2026-12-28',
  },
  {
    label: 'Official — Steam News: December 10 (Thu) Season 0 Patch Notes',
    url: 'https://steamcommunity.com/games/4004820/announcements/detail/1851095567589662',
    date: '2026-12-28',
  },
  {
    label: 'Official — official site roster data (positions)',
    url: 'https://webservice-cf.joycityglobal.com/web/fsf2/resources/js/common.js',
    date: '2026-12-28',
  },
  {
    label: 'Community — Steam Community: "Which kicks is Qri good at?" (General Discussions)',
    url: 'https://steamcommunity.com/app/4004820/discussions/0/572683525334031599/',
    date: '2026-12-28',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，留空等于主动让搜索引擎收录空页。
// 本站 PRIORITY_TIERS 已按官方补丁说明填写 3 层 + Sources（2026-12-28），不再是空占位。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">FreeStyle Football 2 Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This Tier List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">characters by position and strength</strong> for the
          build of December 23, 2026. JOYCITY publishes no win rates or pick rates, so every placement is an editorial
          reading of the balance statements in the official patch notes — and the basis for each tier is quoted in its
          note. The full reasoning is in the <Link href="/guides/best-characters-tier-list" className="text-amber-400 hover:underline">character tier list guide</Link>.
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

      <section id="sources" className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-gray-400">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">{s.label}</a>
              <span className="text-gray-500"> — checked {s.date}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          Ranking is editorial, built from the official balance statements above; JOYCITY publishes no win-rate or pick-rate data.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-28: initial list for the build of December 23, 2026 (Dec 8, Dec 15 and Dec 22 balance notes).
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
