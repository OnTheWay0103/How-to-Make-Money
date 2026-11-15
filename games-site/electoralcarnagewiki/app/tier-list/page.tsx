import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Electoral Carnage Tier List: Best Characters',
  description:
    'An Electoral Carnage tier list built from developer balance notes and community data — no official win rates exist, so every placement is explained.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Washington', 'Teddy Roosevelt'],
    note: 'The two kits the developer keeps nerfing rather than buffing. Washington was nerfed in November 2025, March 2026, June 2026 and August 2026, and in May 2026 the developer wrote "I still aim for him to be high tier, but maybe not \'the best character in every matchup\' tier." Teddy is called "a frame data monster" in the July 2025 notes, where his command normals were so strong there was "no reason to use a regular punch".',
  },
  {
    tier: 'A',
    items: ['Obama', 'Nixon', 'Taft', 'Jackson', 'Magical Girl Trump'],
    note: 'Strong with a condition. Obama is the forgiving beginner pick whose super the team keeps "one of the best supers in the game". Nixon adds a tool with every Manifest Destiny stone but has to survive to scale. Taft reaches four times damage at high size (Community data) and loses size when hit. Jackson\'s Super 2 was called "completely overpowered" in the October 2026 notes. Magical Girl Trump has "the worst movement in the game" until she transforms into "the most overpowered character in the game".',
  },
  {
    tier: 'B',
    items: ['Biden', 'Lincoln', 'Robo Roosevelt', 'Reagan', 'Harrison'],
    note: 'Viable, but either less evidence or a drawback good players exploit. Biden needs several landed EX moves before his blast is huge. Lincoln was the slowest character at release. Robo Roosevelt is the most technical kit and has no published results. Reagan is five days old and Harrison five weeks old at this update, so neither has a balance history — Reagan\'s camera leaves him in 120 frames of lag when it whiffs.',
  },
  {
    tier: 'C',
    items: ['JFK'],
    note: 'The only character with a documented passive that helps the opponent: per the in-game info screen, his opponents start with half their super charge. He also gets no alternative super, since the developer says JFK "will always have only one". He compensates with a wavedash and a cancel into his super, but in a game decided by the first landed super, giving the opponent faster charge is a structural cost.',
  },
];

const SOURCES = [
  {
    label: 'Steam store page — Electoral Carnage',
    url: 'https://store.steampowered.com/app/3706810/Electoral_Carnage/',
    note: 'one-hit supers, no combos, and confirmation that no tier list or win-rate data is published',
  },
  {
    label: 'Steam announcements — balance and character posts (2025-07-17 to 2026-11-11)',
    url: 'https://store.steampowered.com/news/app/3706810',
    note: 'every nerf and buff named in the notes above, including the Washington, Teddy, Jackson and Magical Girl Trump statements',
  },
  {
    label: 'Steam Community guide — Character Info (updated 2026-08-01)',
    url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3766854709',
    note: 'JFK passive, Taft damage thresholds and Nixon stones — community transcription, marked as such above',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Electoral Carnage Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial ranking, not a win-rate chart.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — no official tier list or tournament results exist
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Electoral Carnage publishes no win rates, pick rates or matchup charts, and the community has no recorded
          tournament results. This list therefore ranks the thirteen fighters by the evidence that does exist: which
          characters the developer has repeatedly nerfed, which kits break a documented rule, and which carry a
          documented drawback.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Treat the gaps as differences in evidence, not measured differences in power. The full reasoning, including
          what would change each placement, is in the{' '}
          <a href="/guides/electoralcarnage-tier-list" className="text-amber-400 hover:underline">
            tier list guide
          </a>
          ; the roster itself is in the{' '}
          <a href="/guides/electoralcarnage-characters" className="text-amber-400 hover:underline">
            characters guide
          </a>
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
          No official basis for a tier order exists as of 16 November 2026 — the developer posts patch notes but no win
          rates. Statements drawn from the in-game character info screen are community-transcribed and marked in the
          guide. Balance changes ship frequently, so check the{' '}
          <a href="/guides/electoralcarnage-updates" className="text-amber-400 hover:underline">
            update history
          </a>{' '}
          before treating any placement as current.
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
