import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tyr Tank Tier List — December 2026 (Patch 12/03)',
  description:
    'Editorial Tyr tank tier list for December 2026 (patch 12/03): S, A and B tiers with class labels, recent official patch changes and community sources.',
};

const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Ikarus', 'Ark', 'Atlas'],
    note: 'Top of Destructoid\'s community tier list and repeatedly targeted by official balance notes (Ark ability cooldown 7s to 14s and roof armor overmatch change; Atlas reload and tech node trims; Ikarus flight buffs and nerfs across July to October 2026).',
  },
  {
    tier: 'A',
    items: ['Alecto', 'Kestrel', 'Arbalest', 'Tempest', 'Valor', 'Fortis', 'Ranger'],
    note: 'Solid, role-defining picks. Alecto was cut on December 3 (mantlet 40mm to 22mm, hull 12mm to 11mm) as a high-skill duelist; Tempest and Valor received small November and December buffs; Ranger is described by the developers as a jack-of-all-trades.',
  },
  {
    tier: 'B',
    items: ['Phantom', 'Rook', 'Maul', 'Helio', 'Parallax', 'Tricera'],
    note: 'Playable with clear niches but fewer standout strengths in the current patch notes. Phantom gained -8/+8 gun arc on December 3; Parallax penetration went from 80mm to 70mm on November 9; Tricera is the newest core heavy.',
  },
  {
    tier: 'Alpha',
    items: ['Seeker', 'Terrapin', 'Fuse (graduates Dec 17)', 'Pyre (joins Dec 17)'],
    note: 'Alpha Program vehicles are excluded from Ranked until they graduate. Fuse joins the unlock track with the December 17 Ignite Update and Pyre enters the Alpha Program.',
  },
];

const RANKING_TABLE: {
  tank: string;
  className: string;
  recentChange: string;
  tier: string;
  basis: string;
}[] = [
  {
    tank: 'Ikarus',
    className: 'Light',
    recentChange: 'Flight Form aim speed bonus 30% to 40% and Shell Damage node 2/4/6/8/10 (Oct 8)',
    tier: 'S',
    basis: 'Destructoid S tier; community favourite',
  },
  {
    tank: 'Ark',
    className: 'Medium',
    recentChange: 'Ability cooldown 7s to 14s (Oct 8); roof overmatch for 70mm+ penetration (Oct 22)',
    tier: 'S',
    basis: 'Destructoid S tier; official notes call it a strong bush sniper',
  },
  {
    tank: 'Atlas',
    className: 'Heavy',
    recentChange: 'Base reload 13s to 14s (Oct 8); turret cheek 85mm to 83mm (Oct 22); gun depression fixed (Dec 3)',
    tier: 'S',
    basis: 'Destructoid S tier; official design notes call frontal armor its defining strength',
  },
  {
    tank: 'Alecto',
    className: 'Light',
    recentChange: 'Mantlet 40mm to 22mm, hull 12mm to 11mm (Dec 3); max health 1000 to 1050 (Oct 22)',
    tier: 'A',
    basis: 'Destructoid A tier; strong at high skill, weak at low skill per official notes',
  },
  {
    tank: 'Tempest',
    className: 'Medium',
    recentChange: 'Ability cost 33 to 25 (Dec 3); top speed 44 to 46 (Aug 13)',
    tier: 'A',
    basis: 'Destructoid A tier; teleport loop buffed',
  },
  {
    tank: 'Valor',
    className: 'Medium',
    recentChange: 'Heal 150% to 160% of base shell damage (Nov 9)',
    tier: 'A',
    basis: 'Destructoid A tier; the roster\'s healing tank',
  },
  {
    tank: 'Ranger',
    className: 'Medium',
    recentChange: 'Regenerative Suspension energy 2 to 3; Party Ramp noted as more popular (Oct 8)',
    tier: 'A',
    basis: 'Destructoid A tier; official notes describe it as a jack-of-all-trades',
  },
  {
    tank: 'Phantom',
    className: 'Light',
    recentChange: 'Gun depression/elevation -5/+5 to -8/+8 (Dec 3); hover tilt only while stationary (Oct 22)',
    tier: 'B',
    basis: 'Destructoid B tier; strong scout with a slower gun and light armor',
  },
  {
    tank: 'Parallax',
    className: 'Medium',
    recentChange: 'Penetration 80mm to 70mm (Nov 9); renamed from Deadeye (Oct 22)',
    tier: 'B',
    basis: 'Community tier placement; official notes still call it a strong off-angle shooter',
  },
  {
    tank: 'Tricera',
    className: 'Heavy',
    recentChange: 'Graduated to core roster (Oct 22); Smoke Wall ability and Densifier component',
    tier: 'B',
    basis: 'Newest core heavy; community placement not yet settled',
  },
];

const SOURCES = [
  {
    label: 'Destructoid — Tyr tanks tier list: Best ones to use (community/media tier list)',
    href: 'https://www.destructoid.com/tyr-tanks-tier-list/',
  },
  {
    label: 'Steam News — official Tyr patch notes and developer updates (appid 2445260)',
    href: 'https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2445260&count=60&maxlength=0&format=json',
  },
  {
    label: 'Steam store page — Tyr (appid 2445260)',
    href: 'https://store.steampowered.com/app/2445260/Tyr/',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Tyr Tank Tier List</h1>
      <p className="text-gray-400 mb-2">
        Editorial tank ranking for December 2026 (current balance patch: December 3, 2026).
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — Stoke Games does not publish official win rates or tier lists.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This tier list orders tanks by how reliably they perform in the current December 2026 patch. It combines the
          community tier list published by Destructoid with the official Stoke Games patch notes from July through
          December 2026. Stoke Games does not publish official win rates, so no tier here is an official statistic. A
          tank marked S is not unbeatable; it simply has tools that stay strong across most maps and skill levels.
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
        <h2 className="text-2xl font-bold text-white mb-3">Tank Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1d3038] text-gray-300">
                <th className="py-2 pr-3">Tank</th>
                <th className="py-2 pr-3">Class</th>
                <th className="py-2 pr-3">Recent official change</th>
                <th className="py-2 pr-3">Tier</th>
                <th className="py-2">Basis</th>
              </tr>
            </thead>
            <tbody>
              {RANKING_TABLE.map((r) => (
                <tr key={r.tank} className="border-b border-[#1d3038]/60 align-top">
                  <td className="py-2 pr-3 text-white font-medium">{r.tank}</td>
                  <td className="py-2 pr-3 text-gray-400">{r.className}</td>
                  <td className="py-2 pr-3 text-gray-400">{r.recentChange}</td>
                  <td className="py-2 pr-3 text-cyan-400">{r.tier}</td>
                  <td className="py-2 text-gray-400">{r.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Class labels follow official notes where stated and community guides otherwise. See the{' '}
          <Link href="/guides/tanks-list" className="text-cyan-400 hover:underline">full Tyr tank list</Link> for every named vehicle,
          the <Link href="/guides/armor-penetration-guide" className="text-cyan-400 hover:underline">armor guide</Link> for weak spots,
          and the <Link href="/guides/builds-shells-components-guide" className="text-cyan-400 hover:underline">builds guide</Link> for components.
        </p>
      </section>

      <section className="mb-12 bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h2 className="text-white font-semibold mb-2">What Changes on December 17</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          The Ignite Update on December 17, 2026 moves Fuse from the Alpha Program to the unlock track and adds Pyre to the
          Alpha Program. Pyre&apos;s flame mortar clears bushes and leaves scorched earth that slows tanks, which could
          shift the value of bush-reliant tanks such as Ark. Re-rank after the patch notes are published; this list will be
          updated then.
        </p>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-xs text-gray-500 space-y-1 list-disc pl-5">
          {SOURCES.map((s) => (
            <li key={s.href}>
              {s.label} — <a href={s.href} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer">{s.href}</a> (checked 2026-12-16)
            </li>
          ))}
        </ul>
        <p className="text-gray-400 text-sm leading-relaxed mt-3">
          Spotted a mistake or a stat we missed? <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
