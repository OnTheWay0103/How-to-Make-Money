import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Backrooms: Code Yellow Priority List: What to Secure First',
  description:
    'An editorial Backrooms: Code Yellow priority list: what to secure first across your first shifts, the official basis for each tier, and what is not published.',
};

// This is a priority list, not a power ranking. The game publishes no classes,
// weapon tiers or item stats, so the tiers rank "what keeps a shift solvent"
// using only mechanics named in the Steam store page or a patch note.
// Rules: say what the list measures; every tier states its official basis;
// write "not published" instead of guessing a number.
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['A route you can reverse', 'A save you can reload'],
    note: 'Measures survival to deposit. The store page pays funding only when the team returns, and Patch #9 makes the host save the game before adding a player. A reversible route and a recent save are the two things that turn a bad run into a bad run instead of a lost session. Basis: Steam store page (return to earn funding); Steam patch #9 (save, exit, create lobby, load save, invite); Steam patch #11 (save/load item duplication fix).',
  },
  {
    tier: 'A',
    items: ['Tripod camera', 'Camera footage in the dropbox'],
    note: 'Measures completed task value. The tripod camera is the most documented task tool: Patch #7 fixed pickup destroying it, Patch #4 fixed depositing footage to the dropbox, and a 25 September quick patch fixed recorded footage not completing the task. A camera you never deposit is worth nothing. Basis: Steam patches #4 and #7, 25 September 2026.',
  },
  {
    tier: 'B',
    items: ['Med syringe', 'A heal you finish'],
    note: 'Measures run continuation. The med syringe has one documented failure: stopping the use halfway could bug the inventory. The tier is high because a heal extends a run, and the caveat is explicit because a cancelled heal can cost more than it saves. Basis: Steam quick patch for the med syringe, 25 September 2026.',
  },
  {
    tier: 'C',
    items: ['Tape', 'Furniture moved as a marker'],
    note: 'Measures route retention. Tape is a confirmed marker (Patch #8 fixed the stuck Remove Tape prompt; Patch #12 fixed directional tape disappearing on clients), and furniture is confirmed movable (Patch #3). These do not add firepower; they stop the team from losing the route back. Basis: Steam patches #3, #8 and #12.',
  },
  {
    tier: 'D',
    items: ['Cardboard cutout', 'Unconfirmed props'],
    note: 'Last because the function is not documented. The cardboard cutout exists (Patch #3 fixed it exploding on placement; Patch #13 fixed it clipping through walls and floors), but no patch note says what it is for. Do not spend a shift budget on an item whose purpose you cannot verify. Basis: Steam patches #3 and #13; function not published.',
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
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Backrooms: Code Yellow Priority List</h1>
      <p className="text-gray-400 mb-2">
        What to secure first across your first shifts — an editorial priority order, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every tier states its official basis, and nothing unpublished is presented as a number.
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This List</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          This page ranks <strong className="text-gray-200">what keeps a shift solvent</strong>, not what deals the most
          damage. Backrooms: Code Yellow publishes no classes, weapon tiers or item stats, so a power ranking would be
          invented. Each tier below names the official patch note or store-page sentence it rests on, and the last tier
          says plainly that the item&apos;s function is not documented.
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

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-xs text-gray-500 space-y-2 leading-relaxed">
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam store page — 1-6 player online co-op, tasks,
            data, return to earn funding, $9.99, Windows only, 498 reviews at 50% positive.
            <a className="text-amber-400 hover:underline break-all" href="https://store.steampowered.com/app/4694270/Backrooms_Code_Yellow/"> store.steampowered.com/app/4694270</a>, checked 2026-11-19.
          </li>
          <li>
            <strong className="text-emerald-400">Official:</strong> Steam patches #3, #4, #7, #8, #9, #11 and #12
            (furniture, dropbox, tripod camera, tape, save/lobby workflow, save/load duplication, directional tape),
            plus the med syringe quick patch. Indexed under
            <a className="text-amber-400 hover:underline break-all" href="https://store.steampowered.com/news/app/4694270"> store.steampowered.com/news/app/4694270</a>, checked 2026-11-19.
          </li>
          <li>
            <strong className="text-amber-400">Editorial:</strong> the tier grouping and the phrase &quot;keeps a shift
            solvent&quot; are this site&apos;s judgment. The game does not publish an item tier list, prices, or stats, so
            no numerical ranking is given.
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
