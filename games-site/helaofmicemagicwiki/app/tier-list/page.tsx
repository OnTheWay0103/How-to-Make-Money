import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Unlock First',
  description:
    "An editorial unlock priority tier list for Hela: of Mice & Magic (Patch 1.3.1): glide, double jump, stamina, plunge, animal friends and remedies, with sources.",
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Glide (Flying Soup · Owl)', 'Double Jump (Jump Mixture · Squirrel)', 'Stamina upgrades (Moose)'],
    note: 'Movement is the whole game: there is no combat, and stamina is what limits climbing and gliding. The first-hour route is brew the Arctic Tonic, then Learn to Glide. Swap order of double jump and the first stamina upgrade to taste (Official: Steam achievements list Swish! for glide, Boing! for double jump and Whoosh! for fully upgraded stamina; Windup launch news; Community: helaofmicemagics.wiki Abilities).',
  },
  {
    tier: 'A',
    items: ['Plunge (Plunge Boost · Fox)', 'Magpie (flying summon)', 'Hare (fast travel / mount)', 'Pike (water crossing)'],
    note: 'Plunge is the third movement trick and the game lists Smash! as a main achievement; the three animal friendships (A Fast Friendship, A Soaring Friendship, A Splashing Friendship) shorten long treks and are required for the main harmony quests in community walkthroughs (Official: Steam achievements; Windup official FAQ on Steam; Community: helawalkthrough.com walkthrough).',
  },
  {
    tier: 'B',
    items: ['Tailwind remedy (Dark Voice)', 'Recollector remedy (Summer Memories)', 'Matchmaker remedy (Almost Lovers)'],
    note: 'These three remedies come with the three Harmony quests, and each has its own achievement (Winds Of Change, Down a Memory Lane, Love Will Find a Way). They open story progress rather than raw speed, so they sit behind the movement kit (Official: Steam achievements; Steam API completion rates 26.2%, 20.1%, 18.3%).',
  },
  {
    tier: 'C',
    items: ['Rituals (Glimmer)', 'Trinkets and cosmetics', 'Secret recipe (Little Chef)'],
    note: 'Rituals are short optional puzzles: Cogs Are Turning asks for 10 in one session. Trinkets, hats and fur colours are cosmetic (Customization Station). The secret recipe (Little Chef, 1.7% of players) is a completionist goal (Official: Steam achievements; Windup official FAQ on Steam).',
  },
  {
    tier: 'D',
    items: ['Physics stunts for achievements only (The Floor Is Lava, Arctic Mouse Trap, Danger Mouse)'],
    note: 'Fun but optional: stay airborne for 3 minutes, close the minifridge on a friend, ride the boxcar into a crash. They do not open any part of the story (Official: Steam achievements).',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam achievements: Hela: of Mice & Magic',
    url: 'https://steamcommunity.com/stats/3161310/achievements/',
    date: '2026-12-24',
  },
  {
    label: 'Official — Steam global achievement percentages API',
    url: 'https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3161310',
    date: '2026-12-24',
  },
  {
    label: 'Official — Windup official FAQ (Launch Edition) on Steam',
    url: 'https://steamcommunity.com/app/3161310/discussions/0/563675011759620302/',
    date: '2026-12-24',
  },
  {
    label: 'Official — Steam News: Hela: of Mice & Magic - Your Magical Adventure Begins Today! (Dec 1, 2026)',
    url: 'https://store.steampowered.com/news/app/3161310',
    date: '2026-12-24',
  },
  {
    label: 'Community — helaofmicemagics.wiki: Abilities, altar unlocks',
    url: 'https://helaofmicemagics.wiki/guides/abilities/',
    date: '2026-12-24',
  },
  {
    label: 'Community — helawalkthrough.com: full walkthrough and quest order',
    url: 'https://helawalkthrough.com/walkthrough/',
    date: '2026-12-24',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Hela: of Mice &amp; Magic Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial unlock priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to unlock first</strong> in Patch 1.3.1
          (December 2026). Hela has no classes, weapons or combat stats, so the tiers measure{' '}
          <strong className="text-gray-200">speed of access to the world</strong> and story progress, based on the
          official achievement list, the developer FAQ, and the harmony-quest order in community walkthroughs.
          Glimmer numbers and altar locations come from community guides and are marked as such where used.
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
          <li>Patch 1.3 (December 11, 2026) moved fast travel back to the Witch&apos;s house to right after you first leave her home, so less backtracking is needed; exploration still rewards movement abilities (Official: Steam News Patch 1.3).</li>
          <li>The game has no combat, so nothing on this list competes with gear power or damage (Official: Windup official FAQ on Steam).</li>
          <li>Community walkthroughs put 3 Harmony quests (Dark Voice, Summer Memories, Almost Lovers) and 23 rituals behind the final door; the remedies that come with those quests are tied to story progress (Community: helawalkthrough.com).</li>
          <li>If you play with a full party of four, the Shade System matters less because there are already four mice, so movement still outranks everything else (Official: Windup official FAQ on Steam).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
          {SOURCES.map((s) => (
            <li key={s.url + s.label}>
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
          2026-12-24: Initial editorial list for Patch 1.3.1 (December 2026). See the{' '}
          <a href="/guides/abilities-and-altars" className="text-amber-400 hover:underline">abilities and altars guide</a>,{' '}
          <a href="/guides/brewing-and-remedies" className="text-amber-400 hover:underline">brewing guide</a> and{' '}
          <a href="/guides/updates-and-patches" className="text-amber-400 hover:underline">patch notes</a> for the reasoning.
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
