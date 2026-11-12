import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Priority List — What to Set Up First',
  description:
    'GROUND BRANCH priority list: the setup order that matters in V1.0 — armour plates, the Ready Room, Command Menu, optics and breaching, ranked by what the official notes document.',
};

// TODO(per site): replace with a ranking you can defend. Rules:
//   - Say what the list measures (power? unlock priority? cost efficiency?).
//   - Every claim that is a number must come from an official source or a test
//     you can describe; otherwise write "not published" instead of guessing.
//   - If the game has no classes/weapon tiers, rename the page — see the
//     page-type decision in docs/STRATEGY-内容生产.md.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Plates in your carrier', 'The Ready Room at The Farm', 'Command Menu (K)'],
    note:
      'S is "you will lose fights without this". The V1.0 notes introduce armor inserts as a real system: JPC takes two plates front and back, MPC takes four, each front or back plate adds 2.85 kg and each side plate 1 kg, and only the plate area is protected — so an empty carrier is weight without protection. The Ready Room at The Farm is where quick missions, online matches and the Prologue operations launch from, and the Command Menu on K is the only documented way to command a hostage in Extraction. None of this is a damage number; it is the setup that the documented systems assume you have done.',
  },
  {
    tier: 'A',
    items: ['Plate discipline (read the Armor HUD)', 'Soft armor under the carrier', 'A suppressor role (MK3)'],
    note:
      'A is "this changes how fights go". The Armor HUD sits next to the stance indicator and shows white for intact, yellow plus a crack for damaged but functional, and red with a diagonal line for depleted, with F/B/L/R letters per plate; Settings › HUD › Character Status › Show Armor controls it. Soft armor is pistol-rated only and Hotfix 2 changed it so rifle rounds penetrate on the first hit, which is why it is A and not S. The MK3 is the quietest weapon in the arsenal — .22 LR, ten rounds, integrally suppressed — and the official description frames it as the sentry-clearing tool, which makes it a role pick rather than a damage pick.',
  },
  {
    tier: 'B',
    items: ['Optic for the light level', 'Door breaching method', 'Frag grenades (M67)'],
    note:
      'B is "situationally decisive". Moon Phase lets you set darkness from new moon to full moon and moonlight casts shadow, so the optic question changes with the mission parameter, and the AN/PVS-17C MNS night vision scope is the documented 4.5× option. Doors are now lockable and can be opened with explosive charges or by shooting the handle, and Hotfix 2 widened the handle hit zone. The M67 kills inside 5 m with no obstruction, falls off beyond that, and has a 15 m maximum effective radius; the M84 flashbang no longer works through walls.',
  },
  {
    tier: 'C',
    items: ['Cosmetics', 'Second primary configuration'],
    note:
      'C is "nice once the basics are done". V1.0 added hairstyles, beards, gloves, rugby shirts, running shoes and kneepad variants of every trouser model, plus the M500 Tactical as a second M500 configuration. None of it changes whether you survive a patrol, so it belongs last. The developers publish no damage, recoil or rate-of-fire numbers, which is why this page ranks setup order and not weapon power.',
  },
];

// 2026-11-09：空占位不允许上线。tier-list 在 sitemap 里以 0.8 提交，
// 留空等于主动让搜索引擎收录一张「The ranking is being built.」的空页
// （lightyearfrontierwiki / sulfurwiki 就这样在线了 3 天）。
// 填好 3–5 层排序 + Sources 后再删掉这段守卫；或按
// docs/STRATEGY-内容生产.md 把本页换成别的页型。
if (PRIORITY_TIERS.length === 0) {
  throw new Error(
    'tier-list placeholder: fill PRIORITY_TIERS (3–5 tiers + sources) or change this page type before building. See docs/STRATEGY-内容生产.md.',
  );
}


export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">GROUND BRANCH Priority List</h1>
      <p className="text-gray-400 mb-2">
        An editorial setup order, not a damage ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what to set up and learn first</strong>, not which gun is
          strongest. GROUND BRANCH does not publish damage, recoil, time-to-kill or rate-of-fire values, so a power
          ranking would be invented. Each rank states the documented rule behind it instead.
        </p>

        {PRIORITY_TIERS.length === 0 && (
          <p className="text-sm text-gray-500">The ranking is being built.</p>
        )}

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

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5 mb-4">
        <h3 className="text-white font-semibold mb-2">Sources</h3>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-1">
          <li>Steam store page, app 16900 — accessed 2026-11-12.</li>
          <li>Steam announcement “GROUND BRANCH V1.0 Now Available!” (Build Update #064), 2026-07-16.</li>
          <li>Steam announcement “Build Update #066: V1.0 Hotfix 2”, 2026-07-30 — soft armour penetration change.</li>
          <li>Steam announcement “Intel Report #034”, 2026-10-29 — V1.1.0 scheduling.</li>
        </ul>
      </div>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          If you find a published stat we missed, <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
