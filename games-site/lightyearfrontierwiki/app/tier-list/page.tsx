import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lightyear Frontier Tier List: What to Unlock First',
  description:
    'Lightyear Frontier 1.0 priority tiers for tools, constructs and automation: what each rank measures, why the Seed Shooter leads, and traps that stall a farm.',
};

/**
 * This is a progression-priority list, not a combat power ranking.
 * Every rank below is tied to an official unlock point or an official
 * throughput rule. Numbers that the developers have not published are
 * marked as not published instead of being estimated.
 */
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: [
      'Seed Shooter Mk 2 (Lock-On)',
      'Seed Shooter Mk 4 (Seed Stacking)',
      'Automation Pipes at Milestone 4',
    ],
    note: 'Removes the two biggest repeat costs in the loop: targeting every mound by hand, and feeding every machine by hand. Lock-On starts at Mk 2 and Seed Stacking at Mk 4; automation opens at Milestone 4.',
  },
  {
    tier: 'A',
    items: [
      'Spike Saw Mk 2 (Sweep)',
      'Vacuum Harvester Mk 2 (Harvest Vortex)',
      'Irrigation Hose Mk 2 (Hydro Splash)',
      'Sprout Cannon Mk 2 (Volley)',
      'Sawmill and Mineral Crusher',
    ],
    note: 'Second-order time savers. The Mk 2 tool abilities clear, harvest, water and plant in bulk, while the Sawmill and Mineral Crusher turn the logs and rock chunks you already haul into usable materials.',
  },
  {
    tier: 'B',
    items: [
      'Fertilizer Infuser II',
      'Mulch and Fertilizer',
      'Storage Shed II and Silo III',
      'Eco Driving',
      'Grinder II, Furnace II and Oil Presser II',
    ],
    note: 'Throughput and upkeep. Fertilizers raise mound yield without changing soil type, storage tiers keep an automated line from clogging, Eco Driving cuts fuel use by a published 20%, and the higher-tier processors are the throughput step after the basic machines.',
  },
  {
    tier: 'C',
    items: ['Appearance options', 'Skyblazer', 'Decorative constructs', 'Extra Mech Sets'],
    note: 'Nice once the farm runs. Cosmetics change how the mech looks, and Skyblazer is a Milestone 13 and 14 reward, so it arrives late by design. Neither raises output, which is why they sit below the production upgrades.',
  },
];

const SOURCES: { label: string; url: string; date: string; note: string }[] = [
  {
    label: 'Steam announcement — Lightyear Frontier 1.0 OUT NOW!',
    url: 'https://store.steampowered.com/news/app/1677110/view/1848557880480056',
    date: '2026-11-09',
    note: 'Milestones 13 and 14, Seed Stacking, automation at Milestone 4, Automation Pipes, Storage Outputs, Resource Filters, three Auto Craft recipes, Eco Driving at 20%, Skyblazer.',
  },
  {
    label: 'Steam announcement — 1.0 Farming & Tool Improvements',
    url: 'https://store.steampowered.com/news/app/1677110/view/1844751498224966',
    date: '2026-11-09',
    note: 'Seed Shooter Lock-On from Mk 2 and Seed Stacking from Mk 4, Spike Saw Sweep at Mk 2, Vacuum Harvester, Irrigation Hose and Sprout Cannon Mk 2 abilities, Mulch versus Fertilizer, Fertilizer Infuser II.',
  },
  {
    label: 'Steam announcement — 1.0 Automation Improvements',
    url: 'https://store.steampowered.com/news/app/1677110/view/1843481262695648',
    date: '2026-11-09',
    note: 'Automation starts at Milestone 4, Automators replaced by Automation Pipes, Storage Outputs, Resource Filters, up to three Auto Craft recipes per Crafting Construct.',
  },
  {
    label: 'Steam announcement — 1.0 Building, Constructs & Decorations',
    url: 'https://store.steampowered.com/news/app/1677110/view/1847286114036898',
    date: '2026-11-09',
    note: 'The 1.0 construct tier list, including Furnace III, Grinder III, Mineral Crusher II, Sawmill II, Silo III, Storage Shed II and Fertilizer Infuser II; Homestead Swiftness and Eco Driving.',
  },
  {
    label: 'Steam announcement — 1.0 Progression and Delivery Overhaul',
    url: 'https://store.steampowered.com/news/app/1677110/view/1846651706681945',
    date: '2026-11-09',
    note: 'Milestones 13 and 14 contain new recipes, Crafting Construct tiers, Mods, the Skyblazer Transform Mode and a new Mech set, and milestone unlocks were moved around.',
  },
  {
    label: 'Official website — Lightyear Frontier',
    url: 'https://lightyearfrontier.com/',
    date: '2026-11-09',
    note: 'Official game overview and the farm-with-a-mech premise used for the loop description.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Lightyear Frontier Tier List</h1>
      <p className="text-gray-400 mb-2">
        A progression priority order for 1.0, not a datamined power ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <p className="text-gray-300 leading-relaxed mb-10">
        This list ranks what to unlock and upgrade first in Lightyear Frontier 1.0, not combat power.
        The Seed Shooter line and Milestone 4 automation come first because they multiply every later
        hour of farming, while cosmetics and optional mobility come last.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What This List Measures</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Lightyear Frontier has no character classes, weapon rarities or combat tiers, so a
          conventional power ranking would have to be invented. This page ranks progression choices
          by time-to-value instead: how much repeated work an unlock removes from the rest of a run,
          against what it costs to reach.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Three inputs decide each rank. The first is the official unlock point: tool abilities are
          tied to Mk levels, and automation starts at Milestone 4. The second is an official
          throughput rule, such as storage outputs, resource filters or batch processing. The third
          is the size of the repeated task the item removes: planting, clearing, hauling, watering
          or repairing. When the developers have not published a number, this page says so rather
          than filling the gap.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The result is a farming list. A tool that saves ten minutes per field ranks above a
          cosmetic that changes how the mech looks, even if the cosmetic is more expensive or more
          exciting to unlock.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read the Tiers</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          <strong className="text-gray-200">S</strong> removes a chore you would otherwise repeat
          for the rest of the run. <strong className="text-gray-200">A</strong> removes a large but
          narrower chore, or converts hauled material into usable stock.{' '}
          <strong className="text-gray-200">B</strong> improves throughput and upkeep once the basic
          loop works. <strong className="text-gray-200">C</strong> is optional: it changes how the
          farm looks or moves, not how much it produces. Tiers are about order of investment, not
          about how strong an item is in isolation.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">The Priority Tiers</h2>

        {PRIORITY_TIERS.map((row) => (
          <div key={row.tier + row.items.join('-')} className="flex gap-4 mb-5 items-start">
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
        <h2 className="text-2xl font-bold text-white mb-3">Why the Seed Shooter and Early Automation Lead</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The Seed Shooter is the clearest example of an upgrade that changes the size of the job
          rather than the size of a number. From Mk 2, its Lock-On ability targets multiple mounds
          at once, and the developers describe the 1.0 version as much faster. From Mk 4, Seed
          Stacking lets you plant more than one seed in the same mound. Stacking also combines with
          the new Fertilizers, which raise mound yield without changing soil type. Together, those
          two upgrades turn a field from a hand-planted grid into a repeatable production block.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Automation is the other multiplier. The 1.0 build moves the first automation content to
          Milestone 4, replaces Automators with Automation Pipes, adds Outputs to many Storage
          Constructs, and lets one Crafting Construct queue up to three Auto Craft recipes. Resource
          Filters decide which items each storage accepts or sends. That combination is what makes a
          line self-feeding: pipes move stock, filters stop the wrong item from jamming a machine,
          and the recipe queue keeps working while you are elsewhere.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Neither upgrade is the most dramatic thing in the 1.0 patch. Skyblazer is more exciting,
          and the new Mech Set is more visible. But a flight mode does not plant a field, and a new
          look does not move resources into a machine. That is the whole basis for the S tier.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">The Strong Second Wave: Mk 2 Tools and Processing</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Every gathering tool gets a Mk 2 ability that widens the area it affects. The Spike Saw
          gains Sweep, which hits multiple objects continuously instead of resetting between swings,
          and destructible objects now show Weak Points that take bonus damage. The Vacuum Harvester
          gains Harvest Vortex, which pulls crops straight out of the ground. The Irrigation Hose
          gains a reworked Hydro Splash for large fields, and the Sprout Cannon gains Volley, which
          plants multiple sprouts at once.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          These belong in A rather than S because they speed up a job that the S-tier unlocks have
          already made smaller. You still need them, especially once fields grow, but they do not
          change what the loop is. They shorten it.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The Sawmill and Mineral Crusher belong in the same tier for a different reason. Raw logs
          and rock chunks are not finished materials. The Sawmill breaks logs into resources and the
          Mineral Crusher breaks rocks and mineral chunks into resources, so both machines convert
          the bulky objects your mech already hauls into stock you can use. The developers have not
          published recipe quantities or processing times, so this page does not give a
          materials-per-minute figure for either machine.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Throughput and Upkeep Upgrades</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          B tier is where a working farm becomes a comfortable one. Fertilizer Infuser II scales up
          fertilizer production, and the 1.0 split between Mulch and Fertilizer matters: Mulch
          changes a mound type, while Fertilizer raises yield without changing the type. Storage
          Shed II and Silo III matter more than they look, because an automated line with no storage
          headroom is a line that stops.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Eco Driving is the one hard fuel number in the 1.0 material: it reduces mech fuel
          consumption by 20% and is a Coziness buff tied to the home area. That is a published
          figure, unlike fuel capacity, consumption per mode or the refuelling rate, none of which
          the developers have published for 1.0.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The higher-tier processors are a throughput decision rather than a new machine category.
          The 1.0 notes add Grinder III, Furnace III and Oil Presser III to the existing lines, but
          they do not publish a throughput multiplier for those tiers. What is published is the tier
          list itself, so this page ranks them below the machines that unlock the processing loop in
          the first place.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What Sits at the Bottom, and Why</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          C tier is not a list of bad items. Appearance options let you change the look of the Mech
          Body and each arm and leg, and upgrading a part unlocks that appearance without removing
          the old one. Skyblazer is the new flight Transform Mode, and it is genuinely useful for
          traversal. But Skyblazer is listed among the Milestones 13 and 14 rewards, which the
          developers describe as the peak of mech power, so it is a late-game unlock by design.
          Decorative constructs and extra Mech Sets do not raise output at all. If your goal is a
          larger farm rather than a prettier one, these can wait.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Common Mistakes</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-3 list-disc pl-5">
          <li>
            <strong className="text-gray-200">Reading this as a damage tier list.</strong> There are
            no combat tiers in Lightyear Frontier. The only numbers that belong on this page are
            unlock points and published throughput rules.
          </li>
          <li>
            <strong className="text-gray-200">Building processors before hauling and storage.</strong>{' '}
            A machine with no input and no output space is decoration. Set up carrying, roads and
            filtered storage first.
          </li>
          <li>
            <strong className="text-gray-200">Hoarding Mods for a perfect build.</strong> The 1.0
            system has fewer Mod slots but stronger chips, so a working build arrives sooner than it
            did in Early Access.
          </li>
          <li>
            <strong className="text-gray-200">Following an Early Access milestone table.</strong> The
            1.0 progression overhaul moved many upgrades and constructs, and the developers have not
            published a complete milestone-to-unlock list. The in-game milestone menu is the
            authoritative source for your save.
          </li>
          <li>
            <strong className="text-gray-200">Filling every slot because you can.</strong> Seed
            Stacking and the new Fertilizers reward density, but a field you cannot harvest is not an
            upgrade. Match the field size to the tool tier you actually have.
          </li>
          <li>
            <strong className="text-gray-200">Ignoring Eco Driving.</strong> A 20% fuel reduction is
            one of the few published 1.0 efficiency numbers, and it costs nothing beyond building
            near your home area.
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What Is Not Ranked</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page does not rank individual recipes, exact fuel costs, mech health values or
          milestone-by-milestone unlocks, because the developers have not published them for 1.0.
          It also does not rank the two new regions, Sandswept Highlands and Hollow Marsh, as
          progression steps: they are content areas with their own resource expectations, not
          upgrades you equip.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          If a guide gives you a complete 1.0 unlock table with exact numbers for every milestone,
          treat it as datamined or estimated unless it cites a developer post. The official material
          checked for this page describes categories and rules, not a full stat sheet.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          All links were checked on 2026-11-09. Official sources are used for facts; the ranking
          itself is editorial judgment built on those facts.
        </p>
        <ul className="space-y-4">
          {SOURCES.map((s) => (
            <li key={s.url} className="text-sm leading-relaxed">
              <a href={s.url} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
              <span className="text-gray-500"> — accessed {s.date}</span>
              <p className="text-gray-500 text-xs mt-1">{s.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h3 className="text-white font-semibold mb-2">Update Log</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Built for the 1.0 build released 4 November 2026. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
