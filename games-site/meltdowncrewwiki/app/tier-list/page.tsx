import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Meltdown Crew Tier List: Upgrade Priority for December 2026',
  description:
    'Editorial Meltdown Crew tier list for the December 15, 2026 build: which upgrades, lobby tools and habits to prioritise first, with official notes and dates.',
};

// Editorial priority ranking for Meltdown Crew. Duhndal publishes no win-rate, price or
// stat table; the facts quoted here come from the Steam store page and appdetails API,
// the Steam News feed (ISteamNews API, 8 posts read 2027-01-01) and the developer's
// Steam Community announcements. Tier placement is editorial judgment. Long-form
// write-ups live in content/guides/meltdown-crew-upgrades.md and
// .../meltdown-crew-door-codes.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Fuel rods for the shift', 'Mercury floppy disk (3,000 after Dec 11)'],
    note: 'Buy more fuel rods than the shift demand says — a solo player who reached Shift 10 reports "it\'s highly unlikely your starting fuel rods will survive the entire shift" (Community, Steam Community discussion). Duhndal cut the Mercury floppy disk price from 7,500 to 3,000 on December 11, 2026 and increased the lifetime of Mercury and Xenon infused fuel rods on December 14, 2026 — the only upgrades the official notes consciously strengthened. (Official: Steam News Dec 11 and Dec 14, 2026)',
  },
  {
    tier: 'A',
    items: ['Radio (500 after Dec 11)', 'Upgraded rods: Mercury / Xenon', 'Host only: Upgrades lobby setting'],
    note: 'The December 11 patch cut the radio price from 1,000 to 500 and the store page calls phones part of the communication loop ("grab a phone and connect with your friends running around in the reactor"). Mercury and Xenon rods got a lifetime increase on December 14. For public lobbies, hosts can now pick "Host only: Upgrades" or "Host only: Upgrades and supplies" so strangers cannot spend the upgrade money. (Official: Steam News Dec 11 and Dec 14, 2026; Steam store page)',
  },
  {
    tier: 'B',
    items: ['Battery capacity', 'Compactor', 'Invite code lobbies', 'Freeplay with a money slider'],
    note: 'A 9.8-hour reviewer calls extra battery capacity and the compactor "completely optional" (Community, review Dec 12, 2026). Invite codes (Dec 14) make inviting friends without a Steam friend request possible, and Freeplay (Dec 14) adds a Starting Money slider with "no upper limit" plus an Endless Shift Mode — but disables story elements and achievements. (Official: Steam News Dec 14, 2026; Community: Steam reviews)',
  },
  {
    tier: 'C',
    items: ['Geiger counter', 'Vending machine / VHS player', 'Door keypad (secret door)'],
    note: 'A reviewer argues the Geiger counter adds little because the game already shows how irradiated you are (Community, review Dec 21, 2026). The vending machine and VHS player are flavour items touched only by bug fixes (Dec 11). The secret door keypad is real: the December 14 patch fixed its achievement only going to the host, and the hidden achievement "What\'s in here?" is 15.0% unlocked — a side goal, not a run-winner. (Official: Steam News Dec 14, 2026; global achievement API Jan 1, 2027)',
  },
];

const SOURCES = [
  {
    label: 'Official — Steam store page and appdetails API: Meltdown Crew (price, features, phones, fuel rods)',
    url: 'https://store.steampowered.com/app/4824220/Meltdown_Crew/',
    date: '2027-01-01',
  },
  {
    label: 'Official — Steam News: Small Update - Patch Notes (December 11, 2026) — Mercury disk 7,500 to 3,000, radio 1,000 to 500, single-player fixes',
    url: 'https://store.steampowered.com/news/app/4824220',
    date: '2027-01-01',
  },
  {
    label: 'Official — Steam News: Freeplay Mode, Invite Codes & More! (December 14, 2026) — Freeplay options, purchase restrictions, Mercury and Xenon rod lifetime',
    url: 'https://store.steampowered.com/news/app/4824220',
    date: '2027-01-01',
  },
  {
    label: 'Official — Steam News: Cart & Door Improvements (December 15, 2026) — cart physics, door interactions',
    url: 'https://store.steampowered.com/news/app/4824220',
    date: '2027-01-01',
  },
  {
    label: 'Official — Steam global achievement percentages (What\'s in here? 15.0%)',
    url: 'https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=4824220',
    date: '2027-01-01',
  },
  {
    label: 'Community — Steam Community discussion "Who has the highest level solo run?" (NMT-001 shift routine, buy more rods than the demand)',
    url: 'https://steamcommunity.com/app/4824220/discussions/0/581691347362270560/',
    date: '2027-01-01',
  },
  {
    label: 'Community — Steam reviews (English, top-rated): SolSection (battery capacity, compactor optional) and Shadows953 (Geiger counter)',
    url: 'https://steamcommunity.com/app/4824220/reviews/?browsefilter=toprated&b=english',
    date: '2027-01-01',
  },
];

// 2026-11-09 rule: the tier list must not ship as an empty placeholder. Filled with 4 tiers + sources (2027-01-01).
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Meltdown Crew Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial upgrade priority order for the December 15, 2026 build — not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Duhndal publishes no stat or price table for Meltdown Crew, so this page ranks{' '}
          <strong className="text-gray-200">what to prioritise first</strong> in the build of December 15, 2026, using the
          official patch notes and the Steam store page. Tier placement is editorial judgment; the facts in each note are
          quoted from the source and dated. Full write-ups are in the{' '}
          <Link href="/guides/meltdown-crew-upgrades" className="text-amber-400 hover:underline">
            upgrades guide
          </Link>{' '}
          and the{' '}
          <Link href="/guides/meltdown-crew-door-codes" className="text-amber-400 hover:underline">
            door codes guide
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
          Ranking is editorial, built from the official pages above. The developers publish no prices or stats tables for
          Meltdown Crew; every number quoted here is from a dated Steam News announcement or the store page.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-8">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          2027-01-01: initial list for the build of December 15, 2026 (Steam News December 11–15, 2026; Steam store page).
          If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
