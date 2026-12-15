import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Beatblock Atom Map Difficulty Tier List',
  description:
    'Beatblock Atom Map tier list: an editorial difficulty ranking of atoms and Fusion goals, based on official Steam achievements, unlock rates and 2.0 patch notes.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Master, post-game and full-map S ranks', 'Expert challenges'],
    note: 'Hardest goals by official data: "didn\'t get blown up lmao" (Through the Minefield on Expert) is 0.0%, "...All For One." (all main Atom Map S ranks) is 0.2%, "In the name of the Bounce Note, I\'ll punish You!" (Lonely S rank) is 0.2%, and Bounces/Mines/Sides/Inverses full-atom S ranks sit at 0.3%–0.6%. The 2.0 update also adds post-game songs beyond the main maps.',
  },
  {
    tier: 'A',
    items: ['Fusion atom', 'Collab map', 'Named late-game songs'],
    note: 'Fusion (renamed from Challenge in version 1.9.1) combines block types. Single-song S-rank achievements in this pool include DAMOCLISM (8.8%), Era Chimæra (6.7%), Fragmented Existence (7.3%), NISENEN (6.5%) and +ERABY+E CONNEC+10N (6.5%). The Collab map includes Drops from the Soundodger 2 collaboration.',
  },
  {
    tier: 'B',
    items: ['Bounces atom', 'Mines atom'],
    note: 'Mid-to-late mechanics with stronger unlock rates: BEATROCK (get it?) S rank is 22.4% and BLOW A FUSE S rank is 30.7%. Version 2.0 added VESSEL COMPLEX to Bounces and 1.9.0 added Femme Fatale and Take a Number (Polished Gem Mix) to Mines.',
  },
  {
    tier: 'C',
    items: ['Sides atom'],
    note: 'Side-input mechanics: the S-rank achievement "Past Relics" on Destroy, Destroy unlocks at 22.8%. The all-Sides-atom achievement "Side Hustle" is 0.5%, reflecting the difficulty of S-ranking every chart in one atom rather than one song.',
  },
  {
    tier: 'D',
    items: ['Introduction atom', 'Early basics'],
    note: 'Tutorial and first mechanics: Rhythmic Shield S rank ("Warmed Up") unlocks at 28.7%, and Move Right Along! was added to the Introduction atom in version 1.5.0. "The Graduate" (all Introduction S ranks) is 0.6% because it asks for every level, not because any single chart is among the hardest.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Beatblock Atom Map Difficulty Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial difficulty ranking of Beatblock atoms and challenge pools, not an official tier list.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial ranking — atom names, songs and unlock rates come from official Steam sources checked 2026-12-16.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Beatblock does not publish an official difficulty tier list or per-song difficulty stars. This page ranks{' '}
          <strong className="text-gray-200">how demanding each Atom Map area and challenge pool is to complete at S rank</strong>.
          The order is editorial judgment based on official Steam achievement descriptions, Steam global achievement
          unlock percentages (December 16, 2026), and the official 2.0 patch notes. Higher tiers generally mean lower
          unlock rates and more mechanics combined. It does not rank every individual song.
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
        <h2 className="text-2xl font-bold text-white mb-3">Atom Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-gray-300 border-b border-[#1d3038]">
                <th className="py-2 pr-3">Atom / area</th>
                <th className="py-2 pr-3">Official evidence</th>
                <th className="py-2 pr-3">Named songs</th>
                <th className="py-2 pr-3">Representative achievement</th>
                <th className="py-2">Global %</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Introduction</td>
                <td className="py-2 pr-3">Achievement &quot;The Graduate&quot;</td>
                <td className="py-2 pr-3">Rhythmic Shield, Move Right Along!</td>
                <td className="py-2 pr-3">Warmed Up (S rank Rhythmic Shield)</td>
                <td className="py-2 pr-3">28.7%</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Mines</td>
                <td className="py-2 pr-3">Achievement &quot;Explosive Situation&quot;</td>
                <td className="py-2 pr-3">Femme Fatale, Take a Number (Polished Gem Mix)</td>
                <td className="py-2 pr-3">Defused (S rank BLOW A FUSE)</td>
                <td className="py-2 pr-3">30.7%</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Sides</td>
                <td className="py-2 pr-3">Achievement &quot;Side Hustle&quot;</td>
                <td className="py-2 pr-3">Destroy, Destroy (achievement-linked)</td>
                <td className="py-2 pr-3">Past Relics (S rank Destroy, Destroy)</td>
                <td className="py-2 pr-3">22.8%</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Bounces</td>
                <td className="py-2 pr-3">Achievement &quot;Off The Wall&quot;</td>
                <td className="py-2 pr-3">BEATROCK (get it?), VESSEL COMPLEX</td>
                <td className="py-2 pr-3">Off the Rails (S rank BEATROCK)</td>
                <td className="py-2 pr-3">22.4%</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Inverses</td>
                <td className="py-2 pr-3">Achievement &quot;Opposite Day&quot;</td>
                <td className="py-2 pr-3">ILOVEYOU.vbs (achievement-linked)</td>
                <td className="py-2 pr-3">Y2K (S rank ILOVEYOU.vbs)</td>
                <td className="py-2 pr-3">27.8%</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Fusion (was Challenge)</td>
                <td className="py-2 pr-3">1.9.1 rename; 2.0 adds Fusion song lonely</td>
                <td className="py-2 pr-3">Fragmented Existence, Heated Battle!, :))))</td>
                <td className="py-2 pr-3">End of an Era (S rank Era Chimæra)</td>
                <td className="py-2 pr-3">6.7%</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-white">Master / Collab / post-game</td>
                <td className="py-2 pr-3">1.9.1 rename; 2.0 split atom map and post-game</td>
                <td className="py-2 pr-3">what&apos;s a keygen?, Drops, Novena</td>
                <td className="py-2 pr-3">...All For One. (all main Atom Map S ranks)</td>
                <td className="py-2 pr-3">0.2%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Unlock rates from Steam&apos;s global achievement percentages API (2026-12-16). Song-to-atom links come from
          official patch notes and achievement text; where an atom is not named for a song, the table marks it as
          achievement-linked rather than claiming an official assignment. See the{' '}
          <Link href="/guides/atoms-songs-marathon" className="text-amber-400 hover:underline">songs and atoms guide</Link>{' '}
          for the full list of named tracks and the{' '}
          <Link href="/guides/achievements-guide" className="text-amber-400 hover:underline">achievements guide</Link>{' '}
          for all 41 goals.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>
            Official —{' '}
            <a href="https://steamcommunity.com/achievements/3045200" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Steam achievement page for Beatblock (41 achievements, descriptions and atom names)
            </a>{' '}
            (checked 2026-12-16)
          </li>
          <li>
            Official —{' '}
            <a href="https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3045200" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Steam global achievement percentages API
            </a>{' '}
            (checked 2026-12-16)
          </li>
          <li>
            Official —{' '}
            <a href="https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Steam News feed for Beatblock
            </a>{' '}
            (2.0 full release and 1.9.1 atom renames, checked 2026-12-16)
          </li>
          <li>
            Official —{' '}
            <a href="https://store.steampowered.com/app/3045200/Beatblock/" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Beatblock Steam store page
            </a>{' '}
            (Atom Map, Fusion levels, Marathon mode, 40+ songs, checked 2026-12-16)
          </li>
        </ul>
        <p className="text-gray-400 text-sm leading-relaxed mt-3">
          For beginner advice read the{' '}
          <Link href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</Link>, and for
          release details see the{' '}
          <Link href="/guides/release-date-platforms" className="text-amber-400 hover:underline">release date and platforms guide</Link>.
        </p>
      </div>
    </div>
  );
}
