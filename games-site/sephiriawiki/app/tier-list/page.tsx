import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sephiria Weapon & Artifact Tier List (1.0.31)',
  description: 'Sephiria weapon and artifact tier list for 1.0.31 — all six branches ranked for solo, co-op and beginner play, plus the artifact classes each build wants.',
};

const WEAPON_TIERS = [
  { tier: 'S', weapons: ['Staff'], note: 'The element-synergy king — with the right tablets it has the highest ceiling. Build-dependent. 1.0.31 note: the Sword & Shield Magic Wand node was removed, so do not plan old element lines around it.' },
  { tier: 'S', weapons: ['Sword & Shield'], note: 'The most consistent weapon — balanced stats and a reliable block make it the "no bad matchup" pick. 1.0.31 added Blinding Silence and Garden of Needle Ice, strengthening its lightning and ice lines.' },
  { tier: 'A', weapons: ['Crossbow'], note: 'Strong sustained DPS and the safest pick for Hard Mode. 1.0.31 added M-9200 (Ammo Compression: 10+ rounds → +20% damage).' },
  { tier: 'A', weapons: ['Greatsword'], note: 'Heavy stagger makes boss fights mechanical. 1.0.31 added Bloodletting Gearblade (converts max HP into a damage window). Community-reported 1.0 standouts (Thor Greatsword S3G, Red Snake Crusher) are not named in the official patch notes we checked.' },
  { tier: 'B', weapons: ['Katana'], note: 'Good combo flow, but its power is skill-gated — mediocre in unskilled hands.' },
  { tier: 'B', weapons: ['Dagger'], note: 'High burst ceiling, inconsistent floor — the artifacts you find decide whether it pays off.' },
];

const SOLO_TIERS = [
  { tier: 'S', weapons: ['Crossbow'], note: 'Safe distance beats everything — the safest pick for Hard Mode solo runs.' },
  { tier: 'S', weapons: ['Sword & Shield'], note: 'Consistent in every matchup; blocking covers your mistakes.' },
  { tier: 'A', weapons: ['Staff'], note: 'AoE and element coverage carry solo clears once you have the right tablets.' },
  { tier: 'A', weapons: ['Greatsword'], note: 'Stagger chains shut down boss patterns for aggressive solo play.' },
  { tier: 'B', weapons: ['Katana'], note: 'Combo flow works, but power is skill-gated without a team to capitalize.' },
  { tier: 'B', weapons: ['Dagger'], note: 'High burst ceiling, inconsistent floor — the artifacts you find decide whether it pays off.' },
];

const BEGINNER_TIERS = [
  { tier: 'Best', weapons: ['Sword & Shield'], note: 'Forgiving, consistent, every upgrade line is useful — the community\'s first-time pick.' },
  { tier: 'Good', weapons: ['Crossbow', 'Staff'], note: 'Crossbow teaches positioning at safe range; Staff gives AoE and element coverage.' },
  { tier: 'Situational', weapons: ['Greatsword', 'Katana'], note: 'Greatsword punishes slow wind-ups; Katana needs combo and counterplay practice.' },
  { tier: 'Avoid', weapons: ['Dagger'], note: 'Hard difficulty with an inconsistent floor — come back once you know the enemy patterns.' },
];

const ARTIFACT_TIERS = [
  { tier: 'S', name: 'Sustain (life-leech, regen)', note: 'Build-defining in practice — sustain artifacts keep runs alive and are the strongest class in solo play.' },
  { tier: 'A', name: 'Element damage multipliers', note: 'Match your tablet element and these carry your damage from Chapter 3 onward.' },
  { tier: 'A', name: 'Defense and damage reduction', note: 'Strong in Hard Mode, where the 6 modifiers punish mistakes.' },
  { tier: 'B', name: 'Mobility and dodging', note: 'Situationally excellent — kiting builds and bullet-hell boss phases love them.' },
  { tier: 'C', name: 'Economy and utility', note: 'Niche value: gold, potion finds, and exploration bonuses. Take them when nothing better drops.' },
];

export default function TierListPage() {
  const tierColors: Record<string, string> = {
    'S': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    'Best': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    'A': 'bg-red-500/20 text-red-400 border-red-500/30',
    'Good': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'B': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'C': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    'Avoid': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Tier List</h1>
      <p className="text-gray-400 mb-2">Sephiria weapon and artifact tier rankings for 1.0.31 (updated December 1, 2026).</p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-purple-900/30 text-purple-400 border border-purple-800/50 mb-8">1.0.31 — subject to weekly balance changes</div>

      {/* Weapon Tier Lists */}
      {[
        { title: 'Weapon Rankings (Overall)', tiers: WEAPON_TIERS },
        { title: 'Solo Play Rankings', tiers: SOLO_TIERS },
        { title: 'Beginner Recommendations', tiers: BEGINNER_TIERS },
      ].map((section) => (
        <section key={section.title} className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">{section.title}</h2>
          {section.tiers.map((row) => (
            <div key={row.tier} className="flex gap-4 mb-3 items-start">
              <span className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold border ${tierColors[row.tier] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                {row.tier}
              </span>
              <div>
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {row.weapons.map((w) => (
                    <span key={w} className="text-sm font-medium text-white bg-[#1a0a2e] px-3 py-1 rounded border border-[#2a1a4e]">{w}</span>
                  ))}
                </div>
                <p className="text-xs text-gray-500">{row.note}</p>
              </div>
            </div>
          ))}
        </section>
      ))}

      {/* Artifact Class Tier List */}
      <section className="mb-12 pt-4 border-t border-[#2a1a4e]">
        <h2 className="text-2xl font-bold text-white mb-6">Artifact Class Rankings</h2>
        <p className="text-sm text-gray-500 mb-6">Artifacts reset each run — these are the classes worth prioritizing when they drop. See the <a href="/guides/artifacts-guide" className="text-purple-400 hover:underline">Artifacts Guide</a> for the full system.</p>
        {ARTIFACT_TIERS.map((row) => (
          <div key={row.tier} className="flex gap-4 mb-4 items-start">
            <span className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold border ${tierColors[row.tier] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
              {row.tier}
            </span>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-1">
                <span className="text-sm font-medium text-white bg-[#1a0a2e] px-3 py-1 rounded border border-[#2a1a4e]">{row.name}</span>
              </div>
              <p className="text-xs text-gray-500">{row.note}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="bg-[#1a0a2e] border border-[#2a1a4e] rounded-lg p-5 mb-4">
        <h3 className="text-white font-semibold mb-2">Basis &amp; sources</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          The six weapon branches are the official Steam store list. The 1.0.31 changes cited above come from the
          official Steam announcement “1.0.31 Update” (September 10, 2026, app 2436940). Tier placement is editorial
          judgement based on each weapon&apos;s mechanics, build interactions and community discussion; weapon-name
          standouts that are not in the official notes are labelled community-reported. See the
          <a href="/guides/weapons-guide" className="text-purple-400 hover:underline"> Weapons Guide</a> for the full
          per-branch breakdown and the <a href="/guides/patch-1-0-31-build-changes-guide" className="text-purple-400 hover:underline">1.0.31 patch guide</a> for the official change list.
        </p>
      </div>

      <div className="bg-[#1a0a2e] border border-[#2a1a4e] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">A Note on Tier Lists</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Sephiria 1.0 launched July 31, 2026. All six weapons are viable — weapon mastery
          and permanent progression matter more than tier rankings. Pick the playstyle you enjoy most.
          Artifact value depends heavily on your build; an S-tier artifact class for one weapon may be
          B-tier for another. Check the <a href="/guides/builds-guide" className="text-purple-400 hover:underline">Builds Guide</a>
          for weapon-specific artifact recommendations.
        </p>
      </div>
    </div>
  );
}
