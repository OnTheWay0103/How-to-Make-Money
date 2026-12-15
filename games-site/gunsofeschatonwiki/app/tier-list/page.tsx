import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Guns of Eschaton Tier List: What to Learn First',
  description:
    'Guns of Eschaton starter priority tier list: which systems to master first, from the Cherokee Codex and weak-point sequences to parry, bullets and Hounds builds.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Cherokee Codex', 'Weak-point sequences'],
    note: 'Learn this first. Official copy says the hand-drawn Cherokee Codex is used to study enemy behaviour, weak points, anatomy, rituals and hidden rules, and December 14 guidance says to hit weak points in the right order because headshots alone will not save you. The crosshair turns yellow on the next weak point.',
  },
  {
    tier: 'A',
    items: ['Parry and dash'],
    note: 'Official store copy lists calculated parries and dashes as core survival tools, and the official post confirms there is no jump button: you dash and climb where the game shows you. Community guides say parries can trigger Bullet Time and that Stamina is spent on defensive actions.',
  },
  {
    tier: 'A-',
    items: ['Manual reload and hammer'],
    note: 'You reload by hand and cock the hammer before firing. The official store page says every bullet matters and frames the revolver cylinder as a row of consumables or the timeline of your battle plan. Mastering this rhythm is what makes the first rank usable.',
  },
  {
    tier: 'B',
    items: ['Bullet choice', 'Cylinder planning'],
    note: 'Official copy says to choose the right bullet for the right monster and lists custom bullets among build ingredients. Mercy Bullet and Silver Bullet are named in official hotfix notes. Community guides list more ammo types and chamber-loading rules that are not officially confirmed.',
  },
  {
    tier: 'B-',
    items: ["Hounds' Camp", 'Build layers', 'Three sacramental paths'],
    note: 'The official store page lists active and passive abilities, custom bullets, talismans, armor, consumables and the powers of three sacramental paths. The Hounds names, signature weapons and Camp services are community-reported. Visit Hounds\' Camp and talk to everyone, as the official post advises.',
  },
  {
    tier: 'C',
    items: ['PvP invasions'],
    note: 'Optional. Official launch data says about 3.6% of players had been invaded and more than 80% of co-op players had never met an invader. Invasions can be turned off under Multiplayer → General → Allow Invasions, and the Host setting applies in co-op.',
  },
];

const COMPARISON = [
  {
    system: 'Cherokee Codex and weak points',
    tier: 'S',
    official: 'Hand-drawn Codex for enemy weak points and hidden rules; hit weak points in order; crosshair turns yellow on the next one.',
    community: 'Codex flips to the enemy you aim at and does not pause combat; named early sequences.',
    href: '/guides/beginner-guide',
  },
  {
    system: 'Parry and dash',
    tier: 'A',
    official: 'Calculated parries and dashes; no jump button; dash and climb where shown.',
    community: 'Parry cue is the weapon flash or chambering sound; perfect parry triggers Bullet Time; Stamina costs.',
    href: '/guides/beginner-guide',
  },
  {
    system: 'Manual reload and hammer',
    tier: 'A-',
    official: 'Reload by hand; cock the hammer; every bullet matters; cylinder as a row of consumables.',
    community: 'Starting Duster reloads one cartridge at a time; fire five and reload six is a suggested habit.',
    href: '/guides/weapons-bullets-guide',
  },
  {
    system: 'Bullets and cylinder',
    tier: 'B',
    official: 'Choose the right bullet for the right monster; custom bullets; Mercy Bullet and Silver Bullet named in hotfix notes.',
    community: 'Additional ammo types such as Armor-Piercing and Wrath; regular rounds cost Dust, special rounds do not.',
    href: '/guides/weapons-bullets-guide',
  },
  {
    system: "Hounds' Camp and build layers",
    tier: 'B-',
    official: 'Abilities, custom bullets, talismans, armor, consumables and three sacramental paths; six Hounds confirmed by a review.',
    community: 'Hound names, tarot labels, signature weapons, respec and Camp services.',
    href: '/guides/hounds-builds',
  },
  {
    system: 'PvP invasions',
    tier: 'C',
    official: 'Online PvP; toggle in Multiplayer → General → Allow Invasions; solo invasions tied to Buffalo-Grip Pills.',
    community: 'Invader treated as a mini-boss; invasion cooldown around 30 minutes per the December 8 official post.',
    href: '/guides/coop-crossplay',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Guns of Eschaton Starter Priority Tier List</h1>
      <p className="text-gray-400 mb-2">
        An editorial learning-priority order for new players, not a datamined power ranking. It ranks which systems to practise first, based on official descriptions with community reports labelled separately.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial ranking — official sources do not publish a tier list or damage numbers.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what a new player should learn first</strong>. Official Steam, PlayStation and Xbox store pages checked December 15, 2026 do not publish weapon damage values, Boss health numbers or an official tier list, so this is not a weapon damage ranking. The order below is editorial judgment based on how often each system appears in official copy, official launch tips and official patch notes, plus a visible label wherever a claim comes only from community guides. Systems are linked to the full guides for each topic.
        </p>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-4 items-start">
            <span className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
              row.tier === 'S' ? 'bg-cyan-500/20 text-cyan-400' :
              row.tier.startsWith('A') ? 'bg-green-500/20 text-green-400' :
              row.tier.startsWith('B') ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-400'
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
        <h2 className="text-2xl font-bold text-white mb-3">System Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-gray-300 border-b border-[#1d3038]">
                <th className="py-2 pr-3">System</th>
                <th className="py-2 pr-3">Tier</th>
                <th className="py-2 pr-3">What official sources confirm</th>
                <th className="py-2 pr-3">Community-reported detail</th>
                <th className="py-2">Guide</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              {COMPARISON.map((row) => (
                <tr key={row.system} className="border-b border-[#1d3038]/60">
                  <td className="py-2 pr-3 text-white align-top">{row.system}</td>
                  <td className="py-2 pr-3 align-top">{row.tier}</td>
                  <td className="py-2 pr-3 align-top text-xs">{row.official}</td>
                  <td className="py-2 pr-3 align-top text-xs">{row.community}</td>
                  <td className="py-2 align-top text-xs">
                    <Link href={row.href} className="text-amber-400 hover:underline">Read</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Why This Order</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The S tier is the Cherokee Codex and weak-point sequencing because official copy calls the Codex a core tool for studying enemies and says headshots alone will not save you. The official December 14 post says you reload by hand, cock the hammer and hit weak points in the right order, which makes the Codex the system every other system depends on.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Parry and dash sit in A because official store copy lists calculated parries and dashes as core survival tools and confirms there is no jump button. Manual reload and hammer control sit in A- because the official copy says every bullet matters and frames the revolver cylinder as a battle plan timeline. Bullet choice and cylinder planning are B because official copy calls them build ingredients, while specific ammo types beyond Mercy Bullet and Silver Bullet are community-reported.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Build layers and Hounds&apos; Camp are B- because the official store page lists abilities, custom bullets, talismans, armor, consumables and three sacramental paths, but the Hound names and Camp specifics come from community guides and a Creative Bloq review. PvP invasions are C because they are optional and can be switched off. For a practical walkthrough of the early game, see the <Link href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</Link> and the <Link href="/guides/weapons-bullets-guide" className="text-amber-400 hover:underline">weapons and bullets guide</Link>.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-xs text-gray-500 space-y-2">
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam store page and appdetails for appid 3734220, covering the Cherokee Codex, 20+ weapons, custom bullets, parries and dashes, builds and three sacramental paths. <a href="https://store.steampowered.com/app/3734220/Guns_of_Eschaton/" className="text-amber-400 hover:underline">store.steampowered.com/app/3734220</a> (checked 2026-12-15)
          </li>
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam announcement Guns of Eschaton Free Demo is back (December 14, 2026), covering reload by hand, hammer cocking, weak-point order, yellow crosshair, no jump button, dash, Allow Invasions path and the demo. <a href="https://steamcommunity.com/games/3734220/announcements/detail/1851729137129833" className="text-amber-400 hover:underline">Steam announcement 1851729137129833</a> (checked 2026-12-15)
          </li>
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam announcement Co-op Invasions: What We Found and What&apos;s Coming (December 9, 2026) and Co-op Progression Explained (December 10, 2026), covering invasion rates, Host and Guest rules and the toggle. <a href="https://steamcommunity.com/games/3734220/announcements/detail/1851729137111936" className="text-amber-400 hover:underline">Steam announcement 1851729137111936</a> and <a href="https://steamcommunity.com/games/3734220/announcements/detail/1851729137115840" className="text-amber-400 hover:underline">1851729137115840</a> (checked 2026-12-15)
          </li>
          <li>
            <strong className="text-sky-400">Community:</strong> GameTrek Beginner Tips &amp; Tricks and All Archetypes (updated December 11, 2026) supply the community detail labelled above; they are not official facts. <a href="https://gmtreks.com/guns-of-eschaton/page/01M9B98EJKXJZA6A59K0F15G33" className="text-amber-400 hover:underline">gmtreks.com beginner tips</a> (checked 2026-12-15)
          </li>
          <li>
            <strong className="text-amber-400">Editorial:</strong> Creative Bloq review (December 4, 2026) notes that clever weak-spot sequences make every shot count and that builds draw on all six Hounds. <a href="https://www.creativebloq.com/reviews/guns-of-eschaton-review-viktor-antonovs-high-noon-hell-is-worth-the-pain" className="text-amber-400 hover:underline">creativebloq.com review</a> (checked 2026-12-15)
          </li>
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          This list was first published on December 15, 2026 for launch patch 1.0.3.3. If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
