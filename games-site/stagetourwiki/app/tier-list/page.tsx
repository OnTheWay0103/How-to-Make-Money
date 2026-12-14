import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'STAGE TOUR Input Tier List and Tour Mode Builds',
  description:
    'STAGE TOUR input tier list plus the three official Tour Mode builds: Multiplier, Crowd Energy and Note Streak. Editorial input difficulty ranking with sources.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Arcade 4-Lane'],
    note: 'Easiest input to learn. Uses Green, Red, Blue and Orange notes with no strumming; the official Game Guide recommends starting with 4-Lane before trying 5-Lane. Works on a standard gamepad or keyboard.',
  },
  {
    tier: 'A',
    items: ['Lead', 'Groove'],
    note: 'Classic five-fret hold-fret-and-strum style. The Game Guide calls this style easy to jump into but hard to master. Lead covers melody (guitar, keys, synths, horns); Groove covers bass and rhythm parts. Available in most modes except Karaoke.',
  },
  {
    tier: 'A-',
    items: ['Vocals'],
    note: 'Separate vocal highway judged on pitch and timing in standard modes. Needs a USB microphone (or controller mic) plus a standard controller or keyboard. Karaoke removes pitch judging and cannot fail, making it the most forgiving vocal entry point.',
  },
  {
    tier: 'B',
    items: ['Arcade 5-Lane'],
    note: 'Adds Yellow to Arcade 4-Lane, with Yellow mapped to two different keys: six keys for five notes. The Game Guide says patterns are more complex than 4-Lane, so try 4-Lane first.',
  },
  {
    tier: 'C',
    items: ['Drums'],
    note: 'Highest hardware requirement: four pads plus kick pedal, optional three cymbals for Pro Drums and a second kick pedal for Expert+. Tour Mode does not support Drums at launch. See the Drums guide for full setup and troubleshooting.',
  },
];

const TOUR_BUILDS: {
  name: string;
  pedals: string;
  plan: string;
}[] = [
  {
    name: 'Multiplier Build',
    pedals: 'Altered Path + Forward Thinking + Less Is More',
    plan: 'Altered Path gives completing Octane Phrases +25 more Octane while reducing Octane capacity by 25. Less Is More adds +2 bonus Score Multiplier during Stage Power and reduces Octane Meter capacity by 25. Forward Thinking makes activating Stage Power at full Octane consume the meter, permanently adds +0.2 Multiplier range and resets Note Streak to 0. The plan is to lower the Octane ceiling to 50 so you can trigger Stage Power faster and stack multiplier bonuses.',
  },
  {
    name: 'Crowd Energy Build',
    pedals: 'Beyond Capacity + Popularity Contest + Triple Threat',
    plan: 'Popularity Contest adds +100 Crowd Energy capacity. Beyond Capacity grants +1 Score per 2 units of Crowd Energy at max Crowd Energy. Triple Threat adds +3 bonus Score Multiplier but counts every missed note as three misses. The plan is to build a large Crowd Energy buffer for score while accepting a harsher miss penalty.',
  },
  {
    name: 'Note Streak Build',
    pedals: 'Buffoonery + Double Time + Last Digit Trick',
    plan: 'Double Time makes each note add +1 Note Streak. Last Digit Trick gives 2x Score on the next note after an even streak and 3x Crowd Energy on the next note after an odd streak. Buffoonery permanently raises that colour note score by half the streak broken on a miss. The plan is to manipulate streak parity for consistent bonus scoring.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">STAGE TOUR Input Tier List and Tour Mode Builds</h1>
      <p className="text-gray-400 mb-2">
        An editorial ranking of how easy each STAGE TOUR input is to learn, plus the three official Tour Mode build combinations from the Stage Tour Game Guide.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial ranking — not an official tier list. Tour builds are quoted from the official Game Guide.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">how approachable each instrument input is for a new player</strong>.
          STAGE TOUR does not publish an official tier list, and per-song difficulty ratings are not published in the
          official sources checked December 14, 2026. The order below is editorial judgment based on the official Game
          Guide&apos;s descriptions of each input, its hardware requirements and its availability by mode. It does not rank
          songs or bandmates.
        </p>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-4 items-start">
            <span className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
              row.tier === 'S' ? 'bg-cyan-500/20 text-cyan-400' :
              row.tier === 'A' ? 'bg-green-500/20 text-green-400' :
              row.tier === 'A-' ? 'bg-emerald-500/20 text-emerald-300' :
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
        <h2 className="text-2xl font-bold text-white mb-3">Input Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-gray-300 border-b border-[#1d3038]">
                <th className="py-2 pr-3">Input</th>
                <th className="py-2 pr-3">Tier</th>
                <th className="py-2 pr-3">Hardware needed</th>
                <th className="py-2 pr-3">Tour Mode at launch</th>
                <th className="py-2">Official basis</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Arcade 4-Lane</td>
                <td className="py-2 pr-3">S</td>
                <td className="py-2 pr-3">Gamepad or keyboard</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Game Guide Ways to Play p.06-08</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Lead</td>
                <td className="py-2 pr-3">A</td>
                <td className="py-2 pr-3">Guitar controller (keyboard/gamepad [Unconfirmed])</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Game Guide Ways to Play p.06-09</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Groove</td>
                <td className="py-2 pr-3">A</td>
                <td className="py-2 pr-3">Guitar controller (keyboard/gamepad [Unconfirmed])</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Game Guide Ways to Play p.06-09</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Vocals</td>
                <td className="py-2 pr-3">A-</td>
                <td className="py-2 pr-3">USB microphone + controller or keyboard</td>
                <td className="py-2 pr-3">No (official FAQ)</td>
                <td className="py-2">Game Guide Vocals p.11</td>
              </tr>
              <tr className="border-b border-[#1d3038]/60">
                <td className="py-2 pr-3 text-white">Arcade 5-Lane</td>
                <td className="py-2 pr-3">B</td>
                <td className="py-2 pr-3">Gamepad or keyboard</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Game Guide Ways to Play p.06-08</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-white">Drums</td>
                <td className="py-2 pr-3">C</td>
                <td className="py-2 pr-3">Drum kit, MIDI e-kit or controller</td>
                <td className="py-2 pr-3">No (official FAQ)</td>
                <td className="py-2">Game Guide Drums p.10</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Editorial tiers are based on the official descriptions above. See the{' '}
          <Link href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</Link> for setup,{' '}
          <Link href="/guides/controllers-compatibility" className="text-amber-400 hover:underline">controller compatibility</Link> for hardware lists and{' '}
          <Link href="/guides/drums-guide" className="text-amber-400 hover:underline">drums guide</Link> for Pro Drums and MIDI.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Official Tour Mode Builds</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          These three build combinations are presented as examples in the official Stage Tour Game Guide&apos;s Tour
          Strategies section (p.16). They are official examples of Effect Pedal combinations, not an official power
          ranking. Pedal effects below are paraphrased from the Game Guide and Official FAQ; exact wording is in the
          guide.
        </p>
        <div className="space-y-4">
          {TOUR_BUILDS.map((build) => (
            <div key={build.name} className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
              <h3 className="text-white font-semibold mb-1">{build.name}</h3>
              <p className="text-sm text-cyan-300 mb-2">{build.pedals}</p>
              <p className="text-sm text-gray-400 leading-relaxed">{build.plan}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 leading-relaxed mt-4">
          The official FAQ also lists example Effect Pedals such as Altered Path, Strike Bowler and Gift Horse, and
          Consumables such as Green Charm and Super Star. For the full Tour Mode structure, including stages, Star
          rewards, Signature Effects and Crowd Goals, read the{' '}
          <Link href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</Link>.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>
            Official —{' '}
            <a href="https://stgame.io/gameguide" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              Stage Tour Official Game Guide
            </a>{' '}
            (Ways to Play p.06-11, Tour Strategies p.15-16; checked 2026-12-14).
          </li>
          <li>
            Official —{' '}
            <a href="https://stagetour.com/pages/faq" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              STAGE TOUR Official FAQ
            </a>{' '}
            (instruments, difficulties, Tour Mode launch support; checked 2026-12-14).
          </li>
          <li>
            Community —{' '}
            <a href="https://stagetour.wiki/guides/difficulty" className="text-amber-400 hover:underline" target="_blank" rel="noopener noreferrer">
              stagetour.wiki difficulty page
            </a>{' '}
            (noted per-song difficulty tiers were not published as of 2026-08-27; checked 2026-12-14).
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          Input tier order is editorial. No official tier list or per-song chart ratings exist in the sources checked
          December 14, 2026.
        </p>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mt-4">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Initial ranking published 2026-12-14 against the launch version of STAGE TOUR. If you find a published stat we
          missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
