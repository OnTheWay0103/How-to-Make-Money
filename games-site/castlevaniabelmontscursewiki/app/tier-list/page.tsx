import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tier List — What to Prioritise First',
  description:
    'Castlevania: Belmont’s Curse tier list — an editorial loadout priority order for weapons, Relics and Arcana, with every unpublished stat marked not published.',
};

// What this list measures: loadout priority for a first playthrough — which
// weapon / Relic / Arcana slot to invest in first. It is NOT a damage ranking.
// Konami has not published weapon damage, attack speed, Relic values or Arcana
// cooldowns, so no number appears below; where a number would normally go, the
// note says "not published". Confirmed names only: Vampire Killer, Life Drain,
// Family's Grace, the seven unnamed weapon categories, and Arcana special actions.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Vampire Killer (whip)', 'Arcana traversal special action'],
    note:
      'The whip is the only confirmed default weapon and the only one Konami ties to movement (trapeze swing and pounce). Arcana special actions are the confirmed traversal keys. Damage values: not published. Priority is editorial, based on the official Game System description.',
  },
  {
    tier: 'A',
    items: ['Defensive Relic', 'Life Drain'],
    note:
      'Relics trigger on offense and defense, and a defensive trigger is what turns a losing boss attempt into a learning attempt. Life Drain is the only spell Konami has named in patch notes, and 1.1.4 adjusted its range. Exact values: not published.',
  },
  {
    tier: 'B',
    items: ['Reach weapon category', 'Offensive Relic'],
    note:
      'Konami confirms seven weapon categories but does not name them or publish their stats. Treat a reach weapon as a swap for rooms that punish whip range, and an offensive Relic as a tempo pick, not a default.',
  },
  {
    tier: 'C',
    items: ['Crowd-clear weapon', 'Utility Relic'],
    note:
      'Situational. Worth a slot only when the current area spawns adds faster than the whip clears them. No official drop table or damage figure exists to rank these higher.',
  },
  {
    tier: 'D',
    items: ['Cosmetic costumes (Trevor / Sypha / Alucard Style)'],
    note:
      'Zero combat effect. They change Rose’s appearance only; they do not add playable characters. Included here so the Midnight Edition contents are not mistaken for power.',
  },
];


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Castlevania: Belmont’s Curse Tier List</h1>
      <p className="text-gray-400 mb-2">
        Weapon, Relic and Arcana priority for a first playthrough — not a damage ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">loadout priority</strong>: which weapon, Relic and Arcana
          slot is worth investing in first during a normal playthrough. It is not a damage ranking. Konami has not
          published weapon damage, attack speed, Relic values or Arcana cooldowns, so every stat that would normally
          decide a tier is marked <strong className="text-gray-200">not published</strong>; the order below is editorial
          and follows the official Game System description.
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
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Every confirmed item name and system claim above comes from one of these official pages. Accessed
          2026-11-14. Tier order itself is editorial and is not attributed to Konami.
        </p>
        <ul className="space-y-3 text-sm">
          <li>
            <a
              href="https://store.steampowered.com/app/4231820/Castlevania_Belmonts_Curse/"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Steam store page — Castlevania: Belmont’s Curse
            </a>
            <span className="text-gray-500"> — seven weapon categories, Relics trigger on offense and defense, bosses become Arcana.</span>
          </li>
          <li>
            <a
              href="https://www.konami.com/games/castlevania/belmonts_curse/us/en-us/"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              KONAMI official site — Game System
            </a>
            <span className="text-gray-500"> — whip traversal (trapeze / pounce), Arcana spells and special actions.</span>
          </li>
          <li>
            <a
              href="https://www.konami.com/games/castlevania/belmonts_curse/eu/en/update"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              KONAMI official update page — Ver. 1.1.4
            </a>
            <span className="text-gray-500"> — Life Drain range adjustment, the only spell named in patch notes.</span>
          </li>
          <li>
            <a
              href="https://www.konami.com/games/castlevania/belmonts_curse/eu/en/product"
              className="text-amber-400 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              KONAMI official product page — editions
            </a>
            <span className="text-gray-500"> — Family’s Grace (Relic) and the three cosmetic costumes.</span>
          </li>
        </ul>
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
