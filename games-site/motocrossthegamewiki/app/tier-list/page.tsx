import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Priority Tiers — What to Learn and Tune First (Dec 2026)',
  description:
    'Editorial Motocross The Game priority tiers for the December 17, 2026 build: what to learn, tune and enable first, each tier tied to official Steam notes.',
};

// Editorial priority ranking for a motocross simulator: there are no characters or
// weapons to tier, so the list ranks what a new rider should do first, what to change
// in the settings, and what is not in the build yet. Built only from the official
// Steam store page and December 17 / December 20 Steam News posts. The long-form
// reasoning lives in content/guides/controls-and-settings.md and
// content/guides/how-to-play-beginner-guide.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Beginner preset (all riding aids)', 'MTG Explained episodes 1-5', 'Landing Assist (on)'],
    note: 'Start here. The December 17 update gives three presets and says Landing Assist "is on by default in the Beginner preset". The December 20 post lists episode 1 (Controls and Controller Setup) first and says to start there. (Official: Steam News Dec 17, Dec 20)',
  },
  {
    tier: 'A',
    items: ['Retune Gain & Sensitivity', 'Flick Speed', 'Lean Angle Mode', 'Lap-by-lap habit: gear and speed before the jump face'],
    note: 'After the December 17 retune, "-5" in Gain or Sensitivity "does not mean the same as on the previous build", so retuning is mandatory. Flick Speed caps large stick movements; Lean Angle Mode trades Angle Mode (100) for Speed Mode (0). (Official: Steam News Dec 16, Dec 17)',
  },
  {
    tier: 'B',
    items: ['Estrella as first track', 'In Air Steer Speed', 'Combined Brake Ratio', 'Rear Rider sensitivities and Deadzone'],
    note: 'Worth tuning once the basics hold. The December 17 update makes Estrella the first track in the menus and the August update calls Estrella MX "our most beginner-friendly track". In Air Steer Speed, Combined Brake Ratio and the rider sensitivities are new Dec 17 settings. (Official: Steam News Aug 4, Dec 17)',
  },
  {
    tier: 'C',
    items: ['Freeride (Reche Canyon preview)', 'Whips & Scrubs (episodes 13-14)', 'Frame Generation'],
    note: 'Optional or risky. Freeride is a preview (WIP) map for solo and private events; whip and scrub are the last two MTG Explained episodes. Frame Generation is disabled by default and "Frame Generation with FSR can cause the game to crash" per the Dec 17 known issues. (Official: Steam News Dec 17, Dec 20)',
  },
  {
    tier: 'D',
    items: ['Terrain deformation', 'Console versions', 'Esports tournaments'],
    note: 'Not in the build on December 28, 2026. The store page lists these under "Coming next"; terrain deformation "won\'t be part of the initial Early Access release" per the October update. Do not plan around them yet. (Official: Steam store page; Steam News Oct 4)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam News: Major Physics Update Now Available (December 17, 2026)',
    url: 'https://store.steampowered.com/news/app/3188660',
    date: '2026-12-28',
  },
  {
    label: 'Official — Steam News: Get Ready: A Major Physics Update Is Coming (December 16, 2026)',
    url: 'https://store.steampowered.com/news/app/3188660',
    date: '2026-12-28',
  },
  {
    label: 'Official — Steam News: New to MTG? Learn to ride with MTG Explained (December 20, 2026)',
    url: 'https://store.steampowered.com/news/app/3188660',
    date: '2026-12-28',
  },
  {
    label: 'Official — Steam store page — Motocross The Game (About This Game, Coming next)',
    url: 'https://store.steampowered.com/app/3188660/Motocross_The_Game/',
    date: '2026-12-28',
  },
  {
    label: 'Official — Steam News: End of September Development Update (October 4, 2026)',
    url: 'https://store.steampowered.com/news/app/3188660',
    date: '2026-12-28',
  },
  {
    label: 'Community — Steam Community discussion list (General Discussions, December 2026)',
    url: 'https://steamcommunity.com/app/3188660/discussions/',
    date: '2026-12-28',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，留空等于主动让搜索引擎收录空页。
// 本站 PRIORITY_TIERS 已按官方公告填写 5 层 + Sources（2026-12-28），不再是空占位。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Motocross The Game Priority Tiers</h1>
      <p className="text-gray-400 mb-2">
        An editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Motocross The Game has no characters or weapons to rank, so this page ranks{' '}
          <strong className="text-gray-200">what a new rider should learn, enable and tune first</strong> for the build
          of December 17, 2026. Every item traces to an official Steam announcement or the store page; the full reasoning
          is in the{' '}
          <Link href="/guides/how-to-play-beginner-guide" className="text-amber-400 hover:underline">
            how to play beginner guide
          </Link>{' '}
          and the{' '}
          <Link href="/guides/controls-and-settings" className="text-amber-400 hover:underline">
            settings guide
          </Link>
          .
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

      <section id="sources" className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-gray-400">
          {SOURCES.map((s) => (
            <li key={s.label}>
              <a href={s.url} className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">{s.label}</a>
              <span className="text-gray-500"> — checked {s.date}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          Ranking is editorial, built from the official announcements above; the developers publish no win rates or
          settings performance tables.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2026-12-28: initial list for the build of December 17, 2026 (December 16 and 17 physics update notes,
          December 20 MTG Explained post, Steam store page).
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
