import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SULFUR Tier List: What to Prioritise First in 1.0',
  description:
    'SULFUR 1.0 priority tiers for oils, scrolls, attachments and Church upgrades: what each rank is based on, the durability tax, and the traps to avoid.',
};

/**
 * This is a progression-priority list, not a raw DPS ranking.
 * Every rank is tied to a published number or rule from the official
 * SULFUR wiki or a Steam announcement. Unpublished values are described
 * as not published instead of being estimated.
 */
const PRIORITY_TIERS: { tier: string; items: string[]; note: string }[] = [
  {
    tier: 'S',
    items: ['Muzzle Oil', 'Baptismal Font (10 Stamps)', 'Weapon level 5 (five slots)'],
    note: 'Low cost, no added durability tax, and useful on every gun. Muzzle Oil is the one oil checked here that explicitly does not increase durability loss; the Font makes every later experiment reversible; level 5 opens all five enchantment slots.',
  },
  {
    tier: 'A',
    items: [
      'Scroll of Light',
      'Add Damage Oil',
      'Reflex Sight',
      'Assault Scope',
      'A12C Muzzle Brake',
    ],
    note: 'Strong and broadly useful, but each has a real condition. Light converts a gun to a railgun at a 25% rate-of-fire cost; Add Damage is a flat +15; the sights add ADS critical chance; the brake cuts recoil by 35%.',
  },
  {
    tier: 'B',
    items: [
      'Embers, Plague, Surge, Earth, Nature and Frostbite scrolls',
      'Gold Laser Sight',
      'Priming Bolt',
      'Insurance',
    ],
    note: 'Situational or expensive. The elemental scrolls keep base damage but want the right gun; Gold Laser is a rare best-in-slot; Priming Bolt conserves ammunition and durability; Insurance costs 10,000 SULF Coins and is consumed on use.',
  },
  {
    tier: 'C',
    items: ['Big Oil', 'Hyper Lead Oil', 'Multishot Oil', 'Gun Crank'],
    note: 'Big numbers with a catch. Big Oil multiplies bullet drop by 20 and Hyper Lead by 40; Multishot removes 70% of damage; Gun Crank automates the trigger, not the action or the fire rate.',
  },
];

const SOURCES: { label: string; url: string; date: string; note: string }[] = [
  {
    label: 'Steam announcement — SULFUR 1.0 OUT NOW',
    url: 'https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302230896',
    date: '2026-11-09',
    note: '1.0 launch, more than 60 firearms, the complete Enchantments system and the five new combined scrolls, price increase to $29.99, platform list.',
  },
  {
    label: 'Steam announcement — Patch Notes 1.0.5',
    url: 'https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848664643341518',
    date: '2026-11-09',
    note: 'Current build used for this page: 1.0.5, released 5 November 2026.',
  },
  {
    label: 'SULFUR official wiki — Weapons',
    url: 'https://sulfur.wiki.gg/wiki/Weapons',
    date: '2026-11-09',
    note: 'Caliber values and class multipliers behind base damage; quality affects audio and visuals, not stats; durability and repair rules.',
  },
  {
    label: 'SULFUR official wiki — Enchantments',
    url: 'https://sulfur.wiki.gg/wiki/Enchantments',
    date: '2026-11-09',
    note: 'Five slots maximum, each enchantment adds 1 durability per shot up to 6, one scroll per gun, flat damage divided by 8 on 12Ga in 1.0, Scroll of Light effects.',
  },
  {
    label: 'SULFUR official wiki — Gameplay',
    url: 'https://sulfur.wiki.gg/wiki/Gameplay',
    date: '2026-11-09',
    note: 'Weapon level thresholds of 50, 125, 313, 782 and 1,954 XP, one enchantment slot per level, death and Collection Box rules.',
  },
  {
    label: 'SULFUR official wiki — Oils',
    url: 'https://sulfur.wiki.gg/wiki/Oils',
    date: '2026-11-09',
    note: 'Oils are one-benefit and one-penalty perks; flat modifiers are calculated before percentage modifiers.',
  },
  {
    label: 'SULFUR official wiki — Attachments',
    url: 'https://sulfur.wiki.gg/wiki/Attachments',
    date: '2026-11-09',
    note: 'Muzzle, sight, laser and chamber categories; attachments are removed at the Weapon Workbench; Gold Laser Sight adds 20% critical chance.',
  },
  {
    label: 'SULFUR official wiki — Arthur',
    url: 'https://sulfur.wiki.gg/wiki/Arthur',
    date: '2026-11-09',
    note: 'Stamp purchase list, including the Baptismal Font at 10 Stamps.',
  },
  {
    label: 'SULFUR official wiki — Baptismal Font',
    url: 'https://sulfur.wiki.gg/wiki/Baptismal_Font',
    date: '2026-11-09',
    note: 'Sold by Arthur for 10 Stamps; removes all enchantments from a weapon for a fee that starts at 50 SULF Coins and rises after each use.',
  },
  {
    label: 'SULFUR official wiki — Muzzle Oil',
    url: 'https://sulfur.wiki.gg/wiki/Muzzle_Oil',
    date: '2026-11-09',
    note: 'Muzzle Velocity +200% and does not increase durability loss; sell value 125.',
  },
  {
    label: 'SULFUR official wiki — Add Damage Oil',
    url: 'https://sulfur.wiki.gg/wiki/Add_Damage_Oil',
    date: '2026-11-09',
    note: 'Damage +15 flat; sell value 250.',
  },
  {
    label: 'SULFUR official wiki — A12C Muzzle Brake',
    url: 'https://sulfur.wiki.gg/wiki/A12C_Muzzle_Brake',
    date: '2026-11-09',
    note: 'Recoil -35%; sold by Ralphie.',
  },
  {
    label: 'SULFUR official wiki — Reflex Sight and Assault Scope',
    url: 'https://sulfur.wiki.gg/wiki/Reflex_Sight',
    date: '2026-11-09',
    note: 'Reflex Sight gives +15% ADS critical chance; the Assault Scope page lists 4x zoom and +20% ADS critical chance.',
  },
  {
    label: 'SULFUR official wiki — Priming Bolt',
    url: 'https://sulfur.wiki.gg/wiki/Priming_Bolt',
    date: '2026-11-09',
    note: 'Converts full-auto to semi-auto, adds 10% damage and reduces spread, mainly to conserve ammunition and durability.',
  },
  {
    label: 'SULFUR official wiki — Insurance',
    url: 'https://sulfur.wiki.gg/wiki/Insurance',
    date: '2026-11-09',
    note: 'Returns an insured weapon to the Collection Box after death; one use; buy value 10,000, sell value 5,000.',
  },
  {
    label: 'SULFUR official wiki — Big Oil',
    url: 'https://sulfur.wiki.gg/wiki/Big_Oil',
    date: '2026-11-09',
    note: 'Damage +35, bullet size +25%, bullet drop x20, bullet speed -20%.',
  },
  {
    label: 'SULFUR official wiki — Hyper Lead Oil',
    url: 'https://sulfur.wiki.gg/wiki/Hyper_Lead_Oil',
    date: '2026-11-09',
    note: 'Damage +40%, bullet drop x40, bullet speed +100%.',
  },
  {
    label: 'SULFUR official wiki — Multishot Oil',
    url: 'https://sulfur.wiki.gg/wiki/Multishot_Oil',
    date: '2026-11-09',
    note: 'Damage -70%, projectile amount +200%, spread +40%.',
  },
];

export default function TierListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">SULFUR Tier List</h1>
      <p className="text-gray-400 mb-2">
        A progression priority order for 1.0.5, not a datamined DPS ranking.
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 mb-8">
        Editorial judgment — every number is either sourced or marked unconfirmed.
      </div>

      <p className="text-gray-300 leading-relaxed mb-10">
        This list ranks what to acquire and upgrade first in a fresh SULFUR run, not which gun has
        the highest damage number. It weighs cost, durability tax and how much an item changes the
        next few hours, so cheap universal tools outrank expensive situational power.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What This List Measures</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          SULFUR publishes enough numbers to rank progression honestly, but not enough to publish a
          clean DPS table for every weapon. The official wiki gives caliber values and class
          multipliers, and it states that weapon quality affects audio and visuals rather than
          stats. That means a tier list built on rarity colour would be measuring nothing.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page ranks by three practical inputs instead. The first is acquisition cost: SULF
          Coins, Stamps, or a rare drop. The second is the durability tax, because every enchantment
          adds one durability consumed per shot, up to six per shot, unless the item says otherwise.
          The third is the size of the problem the item solves: keeping a gun working, reaching a
          weak point, surviving a death, or covering a fight that resists your element.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          A cheap item that improves every gun ranks above an expensive item that improves one
          build. A powerful item with a hidden repair bill ranks below a modest item with no tax.
          That is why Muzzle Oil leads and Big Oil does not.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read the Tiers</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          <strong className="text-gray-200">S</strong> is the first thing to get because it is
          cheap, universal, and does not create a new cost.{' '}
          <strong className="text-gray-200">A</strong> is strong and broadly useful but carries a
          condition you have to plan around. <strong className="text-gray-200">B</strong> is
          situational, rare or expensive. <strong className="text-gray-200">C</strong> has a large
          headline number and a penalty big enough that most builds should skip it. Tiers describe
          order of investment, not raw power in a perfect build.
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
        <h2 className="text-2xl font-bold text-white mb-3">Why Muzzle Oil, the Font and Level 5 Lead</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Muzzle Oil is the cleanest early purchase in the game. It gives +200% muzzle velocity, and
          its own description states that it does not increase durability loss. Every other
          enchantment checked for this page adds one durability per shot, up to six, so an oil that
          avoids the tax is doing something structurally different. It also sells for only 125 SULF
          Coins, which makes it affordable before the first deep run. More range before bullet drop
          and drag take over is useful on every weapon class, not one build.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The Baptismal Font is second because it protects every later decision. It costs 10 Stamps
          from Arthur and lets you remove enchantments from a weapon for a fee that starts at 50
          SULF Coins and rises with use. Without it, every oil and scroll is permanent. With it, a
          bad experiment is recoverable, which matters more in a game where a single scroll can
          define a gun. The Font does not remove attachments; those go through the Weapon Workbench
          next to Ralphie, and that service costs money too.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Weapon level 5 is the third S-tier item because it is the real size of the build. A weapon
          starts at level 0 with no enchantment slots and gains one slot per level, with the
          official thresholds at 50, 125, 313, 782 and 1,954 XP. A level 5 gun holds five
          enchantments in any mix of oils and one scroll. Until you reach that, every build is a
          compromise. Levels come from damage dealt with that weapon, so the fastest route is to
          keep using the gun you intend to keep.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">The Strong but Conditional Picks</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The Scroll of Light is the most build-defining single item in the list. It converts a
          weapon into a railgun, adds 999 penetrations, halves penetration damage and cuts rate of
          fire by 25%. That is an A rather than an S because it wants a gun with a magazine and a
          fire rate you are willing to lose. On the right weapon it solves armour and lined-up
          enemies; on the wrong one it turns a working gun into a slow single-shot tool.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Add Damage Oil is the reliable flat option at +15 damage. Flat modifiers are applied before
          percentage modifiers, so a flat oil does more work on a low-base weapon than a percentage
          oil does. It has no listed penalty, which is why it sits above the dramatic oils. The
          catch is the 1.0 rule that flat damage modifiers are divided by 8 on 12Ga weapons,
          including negative ones, so this oil is much weaker on shotguns than the card suggests.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The sights and the muzzle brake are handling picks. The Reflex Sight gives +15% critical
          chance while aiming down sights and works on most guns. The Assault Scope gives 4x zoom and
          +20% ADS critical chance, and magnified sights also let you see through the fog that limits
          long-range visibility. The A12C Muzzle Brake cuts recoil by 35%, which is the simplest fix
          for a gun that walks off target. None of them changes what the gun does, so none of them
          outranks the universal S-tier picks.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Situational and Expensive</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Embers, Plague, Surge, Earth, Nature and Frostbite are the stage-one scrolls that keep a
          weapon's base damage intact while adding an element or a control effect. They are good, but
          they are B because the right choice depends on the enemy and the gun. A proc-based element
          wants a high fire rate or multiple pellets; a control effect wants a weapon you can afford
          to fire often. Buying one casually at 1,000 SULF Coins before you know the fight is how
          early runs run out of repair money.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          The Gold Laser Sight is a rare best-in-slot for critical builds because it adds +20%
          critical chance on top of the usual laser benefit. It is B rather than A because rarity is
          not a plan: you cannot budget for a drop. The Priming Bolt is the opposite kind of pick. It
          converts a full-auto gun to semi-auto, adds 10% damage and reduces spread slightly, and its
          real value is conserving ammunition and durability. That makes it a sensible purchase for a
          gun you cannot afford to repair constantly.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Insurance is the most expensive item on the page at 10,000 SULF Coins, and it is consumed
          when it returns a weapon to the Collection Box. That price keeps it out of the early game,
          but it is the only guaranteed way to keep a specific gun through a bad death. Treat it as
          B: excellent once you have a weapon worth 10,000 coins to protect, irrelevant before that.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">The High-Power Trap Tier</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Big Oil and Hyper Lead Oil have the largest damage numbers on the oils page, and both
          multiply bullet drop. Big Oil adds 35 flat damage and 25% bullet size but multiplies drop
          by 20 and cuts bullet speed by 20%. Hyper Lead adds 40% damage and doubles bullet speed,
          but multiplies drop by 40. These are close-range oils wearing long-range stat lines. On a
          shotgun in a small room they can be excellent; at any real distance the bullet becomes a
          mortar shell.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Multishot Oil is similarly extreme: +200% projectile amount for -70% damage and +40%
          spread. On a low-base weapon in a point-blank room, more pellets can win. On anything you
          want to aim, the spread and the damage loss usually cost more than the projectiles return.
          Gemini Oil is the milder version of the same trade at -30 flat damage for +100% projectile
          amount, which is why it is a reasonable pairing with Add Damage Oil rather than a trap on
          its own.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Gun Crank is the non-oil entry in C. It converts a semi-automatic, single-action or
          double-action gun to fully automatic, but it changes the trigger, not the action or the
          fire rate. A pump shotgun or a single-action revolver still has to cycle between shots.
          Holding the trigger automates the pull, not the weapon. If you expect a manual-action gun
          to become a spray weapon, you will be disappointed.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">The Durability Tax and the 12Ga Rule</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          Two rules explain most bad builds. The first is the durability tax: each equipped
          enchantment raises durability consumption by one per shot, up to six per shot, unless the
          item explicitly says it does not. A five-slot gun with five enchantments burns through
          durability far faster than the same gun with none, and repairs cost SULF Coins. That is why
          the S tier favours Muzzle Oil and why filling every slot just because you can is a common
          mistake.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          The second is the 1.0 shotgun rule. Flat damage modifiers are divided by 8 when applied to
          weapons chambered in 12Ga, including negative modifiers, and adding projectiles does not
          reduce it further. A +15 flat oil is therefore worth much less on a shotgun than on a 9mm
          pistol. Percentage damage oils do not take that division, which is why the correct oil
          choice changes with the caliber rather than staying fixed across your inventory.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Common Mistakes</h2>
        <ul className="text-gray-400 text-sm leading-relaxed space-y-3 list-disc pl-5">
          <li>
            <strong className="text-gray-200">Ranking guns by quality colour.</strong> Quality affects
            the audio and visual effect of a drop, not the stats. A Legendary pistol is still a
            pistol.
          </li>
          <li>
            <strong className="text-gray-200">Buying a scroll before choosing the gun.</strong> A
            scroll defines what the weapon is for. Pick the weapon and the fight first, then buy the
            scroll that fits.
          </li>
          <li>
            <strong className="text-gray-200">Filling all five slots immediately.</strong> Every
            enchantment adds durability consumption. Empty slots cost nothing; a gun that breaks
            mid-run costs coins and progress.
          </li>
          <li>
            <strong className="text-gray-200">Applying flat damage oils to a 12Ga weapon.</strong> The
            1.0 rule divides flat modifiers by 8 on shotguns, so the card value is not the value you
            get.
          </li>
          <li>
            <strong className="text-gray-200">Treating Big Oil or Hyper Lead as long-range picks.</strong>{' '}
            Their drop multipliers are 20 and 40. They are close-range tools with a damage headline.
          </li>
          <li>
            <strong className="text-gray-200">Forgetting the two removal services.</strong> The
            Baptismal Font removes oils and scrolls; the Weapon Workbench removes attachments. Both
            charge a fee, and a full strip needs both.
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">What Is Not Ranked</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          This page does not rank every individual gun by DPS, because the official wiki publishes
          caliber and class multipliers rather than a complete per-weapon table with fire rate,
          reload and uptime for all 60-plus firearms. It also does not rank combined stage-two
          scrolls as a group: the combination table is large, and the right result depends on the
          inputs you actually own.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          Where a value is not published, this page does not invent one. The ranking is editorial
          judgment built on the sourced numbers above, and the sources are listed so you can check
          every claim.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-3">Sources</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          All links were checked on 2026-11-09. Steam announcements are official developer posts;
          sulfur.wiki.gg is the official community wiki used here for item and mechanic data.
        </p>
        <ul className="space-y-4">
          {SOURCES.map((s) => (
            <li key={s.url + s.label} className="text-sm leading-relaxed">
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
          Built for patch 1.0.5, released 5 November 2026. If you find a published stat we missed,{' '}
          <a href="/contact" className="text-amber-400 hover:underline">send it in</a>.
        </p>
      </div>
    </div>
  );
}
