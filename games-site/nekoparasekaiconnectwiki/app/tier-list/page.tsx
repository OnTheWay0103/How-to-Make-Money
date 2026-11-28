import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { itemListSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Tier List: What to Prioritise First',
  description:
    "Nekopara Sekai Connect priority tier list — an editorial order of what to clear, level, and raise first, built from official achievements and store facts, not invented stats.",
};

// This page ranks PROGRESSION TRACKS, not characters. No official character
// stat sheet, rarity table, or skill multiplier list has been published, so a
// character power ranking would be fabrication. Each tier note states the
// official basis (achievement milestone / completion rate) behind the order.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Soleil Arc stages'],
    note: 'Main story and the most-travelled progression path. Clearing Stage 100 is the first major milestone (19.5% of Steam players at check); Stage 300 is the long spine. Push this until you hit a real wall.',
  },
  {
    tier: 'A',
    items: ['One Neko to Level 150', 'One Accessory to Level 50'],
    note: 'Concentrate resources. The Level 150 Neko achievement (12.8%) and the Level 50 Accessory achievement (10.1%) confirm both are explicit targets. One invested carry clears more than a broad, shallow roster.',
  },
  {
    tier: 'B',
    items: ['Neko Rank 100', 'Rhythm game'],
    note: 'Neko Rank is collection-wide; 18.5% of players reached 100. Raise it steadily once your carry can clear content. The rhythm game is an official store-page mode with original songs and a low entry cost.',
  },
  {
    tier: 'C',
    items: ['Main Tower Floor 100', 'Mystery House Area 1 (Hard)'],
    note: 'Side challenge tracks. Tower Floor 100 sat at 11.0% and Mystery House Area 1 (Hard) at 9.9%. They test depth, not the first-hour loop, so attempt them after the story and your carry are stable.',
  },
  {
    tier: 'D',
    items: ['Make 30 Friends', 'Shop upgrades'],
    note: 'Social and sandbox goals. The 30-friends achievement (9.4%) and the official shop-building mode are part of the game’s pitch, but they are not the fastest route to clearing harder content.',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页
// （lightyearfrontierwiki / sulfurwiki 就这样在线了 3 天）。
// 本页已填入 5 层优先度 + Sources，守卫保留用于防止未来被清空。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

const SOURCES = [
  'Steam store page (app 4437450), fetched 2026-11-29: semi-auto battles, sandbox shop building, and the rhythm game.',
  'Steam achievements page, fetched 2026-11-29: Soleil Arc Stage 100/300, Neko Rank 100/200/300, Level 150 Neko, Level 50 Accessory, Main Tower Floor 100/200, Mystery House Area 1 (Hard), Make 30 Friends, Player Rank 100 — plus the global completion rates quoted above.',
  'Official support FAQ category page (faq.goodsmilegame.com), fetched 2026-11-29: gacha and gem purchases are confirmed systems.',
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <JsonLd
        data={itemListSchema(
          PRIORITY_TIERS.flatMap((row) =>
            row.items.map((item) => ({ name: `${row.tier} — ${item}`, url: '/tier-list' }))
          )
        )}
      />

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Nekopara Sekai Connect Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order for progression, not a datamined character power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page ranks <strong className="text-gray-200">what to prioritise first</strong> and states the basis for
          each rank: official achievement milestones where the game publishes them, and clearly-labelled editorial
          judgment where it does not. It is a route through the game’s confirmed systems, not a claim about which
          character is strongest.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The percentages in the tier notes are global Steam achievement completion rates captured on 29 November 2026.
          They are a rough map of where players stop, not a difficulty score and not a recommendation metric.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Why There Is No Character Tier List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Community character tier lists exist, and some are written confidently. We do not reproduce them as fact
          because the official sources publish no rarities, base stats, growth curves, or skill multipliers to rank
          against. Presenting a player-opinion order as the definitive power ranking would be exactly the kind of
          fabrication this site is supposed to avoid.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          What we can rank is the order in which the confirmed progression tracks reward investment. That is what the
          tiers below do. For the confirmed character roster, see the{' '}
          <a href="/guides/characters" className="text-amber-400 hover:underline">characters page</a>; for the
          resource order behind these tiers, see the{' '}
          <a href="/guides/team-building" className="text-amber-400 hover:underline">team-building guide</a>.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">Priority Tiers</h2>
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
        <h2 className="text-2xl font-bold text-white mb-3">What This List Does Not Claim</h2>
        <ul className="text-sm text-gray-400 space-y-2 list-disc pl-5">
          <li>It does not claim any character is better than another. No official stat table exists to support that.</li>
          <li>It does not claim the percentages are difficulty scores. They are completion rates, which reflect popularity, time, and matchmaking as much as challenge.</li>
          <li>It does not claim the order is permanent. Patches, banners, and new Worlds can change what is efficient; re-check after updates.</li>
          <li>It does not rank accessories or cards by power. Only the existence of a Level 50 accessory milestone is confirmed.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-xs text-gray-500 space-y-1 list-disc pl-4">
          {SOURCES.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Last checked 29 November 2026. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
