---
title: "Underkeep Beginner Guide: First Hours and Early Tips"
description: "New to Underkeep? Build a four-hero party, learn the grid controls, manage food and rest, and avoid the six mistakes that cost new players the most time."
category: "Guides"
version: "1.0.6"
updated: "2026-12-01"
date: "2026-12-01"
keywords:
  - "underkeep beginner guide"
  - "underkeep guide"
  - "underkeep walkthrough"
  - "underkeep game tips"
  - "how to play underkeep"
  - "underkeep first hours"
related:
  - underkeep-classes-guide
  - underkeep-best-party
  - underkeep-builds-guide
  - underkeep-maps-guide
sources:
  - tier: "Official"
    title: "Steam store page - Underkeep (app 2411200)"
    url: "https://store.steampowered.com/app/2411200/Underkeep/"
    date: "2026-12-01"
    text: "Released 5 November 2026 by Rake in Grass, Windows only, single-player, grid-based movement with turn-based combat, party of four, built-in automap with custom markers, save anytime, Steam Cloud. Price $22.95 / CNY 89.95 at the time of checking."
  - tier: "Official"
    title: "Steam announcement - 'Almost Ready to Descend'"
    url: "https://store.steampowered.com/news/app/2411200/view/1846651706674046"
    date: "2026-12-01"
    text: "Minimap notes were added before launch: 'You can now place your own notes directly on the minimap — mark suspicious walls, places you want to return to, unfinished business, or simply leave a warning for your future self.'"
  - tier: "Community"
    title: "VoidEngineer - Underkeep Player's Guide (patch 1.0.6)"
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3834286090"
    date: "2026-12-01"
    text: "Community-documented rules used in this guide: rest restores HP/Mana/Stamina for the party but consumes shared food; potions and inventory items do not consume a turn; after any hero acts the party cannot move until the round ends; the back row cannot use melee weapons without Reach; portal stones unlock fast travel; fallen heroes are revived at a Revival Statue for gold."
  - tier: "Editorial"
    title: "PC Gamer - Underkeep is my favorite old-school dungeon crawler since Legend of Grimrock"
    url: "https://www.pcgamer.com/games/rpg/underkeep-is-my-favorite-old-school-dungeon-crawler-since-legend-of-grimrock-and-yes-that-includes-queens-domain/"
    date: "2026-12-01"
    text: "Describes a shared category-based inventory, a detailed automap you can annotate freely, tools that apply automatically without being equipped, and fully turn-based combat where you can reposition before committing to melee."
---

# Underkeep Beginner Guide: First Hours and Early Tips

Underkeep is a first-person, grid-based dungeon crawler with turn-based combat, released on 5 November 2026 by Prague studio Rake in Grass. You build a party of four, descend through hand-built dungeons and a surprisingly large overworld, and survive by planning rather than reflexes. This guide covers what the first two hours expect from you, which settings to change, and the mistakes that cost new players the most time.

## What Kind of Game Is This?

Underkeep is not an action RPG. The party moves one grid square at a time and combat is fully turn-based, so you can stop and think in the middle of a fight. The store page describes it as a tribute to 1990s role-playing classics, and the developer's own site names Dungeon Master, Lands of Lore, Eye of the Beholder, Wizardry and Ishar as inspirations.

That matters for how you play. Damage comes from planning: positioning, stamina and mana management, status effects, and knowing when to retreat. The game says it plainly in its own store description — "the bold are rewarded, the careless are punished."

It is a single-player game. There is no co-op, no PvP, and no online component beyond Steam Cloud saves and achievements. If you were hoping to bring a friend, that is not this game.

## Step 1: Build Four Heroes You Can Actually Use

The party creator is the most consequential screen in the game, and the one most players get wrong on the first attempt. You choose four heroes, each with a race and a class. The store page states the design intent directly: "Pick four adventurers whose strengths and flaws define how you survive. Synergy is everything: a good team deepens your strategy, a bad one seals your grave."

A safe structure that the community consistently recommends is two front-row heroes and two back-row heroes. Most enemies can only hit your front row, so the two heroes in front need health, armor, or evasion. The back row should be built for ranged attacks or spells.

The three starter templates documented by the long-running community player guide are:

| Party | Front row | Back row | Why it works |
|---|---|---|---|
| Classic | Warrior + Paladin | Wizard + Voidcaller | Two sturdy front-liners, burst damage, dedicated healing. The most forgiving setup. |
| Hunter's Pack | Warrior + Thief | Ranger + Blood Mage | Mark one target, stack bleed, and focus fire. More damage, less safety. |
| Holy Order | Paladin + Thief | Voidcaller + Wizard | Two healers behind a tank and a dodger. Strong against undead. |

If you have never played a grid dungeon crawler, take the Classic party. You can rebuild your party later only by starting over, so do not treat the first creation screen as a throwaway.

Two creation habits matter more than the exact class list. First, look at the attribute rolls: the community guide notes that every hero's stats total roughly 22 to 25 points depending on race, so a high main stat usually means low Endurance, and Endurance is what gives you health. Second, if you pick a Raven, check its mutations immediately in the character panel. Ravens roll one beneficial and one harmful mutation, and a bad roll can define the whole run.

## Step 2: Change These Settings Before You Move

Several defaults make the game feel older than it is, and every one of them can be changed in the options menu.

- **Move and turn animation:** turning this off gives you the snappy, old-school grid movement that makes exploration tolerable.
- **Item tooltip delay:** set it to zero. You will hover over hundreds of items.
- **Show items behind objects:** turn this on, or you will walk past loot forever.
- **Floating combat text:** set it to damage plus status. In a game where status effects decide fights, seeing "Bleed" or "Stun" land is information you need.
- **Difficulty:** three settings exist and can be changed at any time, including mid-dungeon. The game does not punish you for dropping to Easy for one bad fight.

Bind your skill keys early. Basic attacks sit on 1–4 by default, but the four "use skill" actions have no default binding. Binding them (F1–F4 is a common choice) turns a round from a dozen mouse clicks into four key presses. The community guide also documents four hidden "select hero" bindings that have to be added manually to `game_config.txt`; they are optional, but useful if you like playing without the mouse.

## Step 3: Learn the Loop: Explore, Rest, Fight, Retreat

The core loop is simple, but each part has a cost.

**Exploration** is grid movement through rooms, corridors, pressure plates and secret walls. Interact with everything in front of you: doors, levers, chests, alcoves, and people. Search garbage piles, hollow trees, graves (you need a shovel), and anything that looks breakable. Suspicious walls near dead ends are usually not decorative.

**Resting** restores health, mana and stamina for the whole party, but it consumes food. Food is a single shared number for the party, not a per-character inventory. You cannot rest while enemies are nearby, and digging graves also costs food. That makes food a real resource: pick up every apple, berry, loaf and ham you find, and do not rest casually at full health.

**Combat** is turn-based and rooted. Once any hero acts, the party cannot move until the round ends. That single rule decides most fights: if you attack, you have committed. Decide whether you want to retreat before you swing, not after.

**Retreat and revival** are legitimate tools. Fallen heroes can be revived at a Revival Statue, but it costs gold. Keep a reserve of gold for exactly that, and do not spend your last coins on a marginal equipment upgrade before a boss.

Potions and inventory items are free actions. They do not consume a hero's turn. Use them liberally; hoarding healing potions until the final room is how parties die.

## Step 4: Where to Go First

The starting area is Fangroot Forest, and the nearby village of Underkeep is your first hub. The community map set documents both: the forest contains the early resurrection shrines, an orc camp with keys, the first quest hooks, and entrances to the Rat Nest, Hollowgrave Tunnels and Spider Cave. The village holds the smithy, the alchemist, a merchant, and the first quest-givers.

A practical early order is:

1. Clear the immediate forest paths and talk to everyone in the village. Vendors and quest-givers are the cheapest source of power early on.
2. Do the small side caves — Rat Nest and Spider Cave — before committing to a long descent. They teach the combat vocabulary with low stakes.
3. Activate every portal stone you pass. Once activated, portal stones let you travel between them, which turns backtracking from a chore into a menu action.
4. Only then push into the first multi-level dungeon.

Do not treat every locked door or unbreakable rock as a failure. The map has a notes feature for a reason: mark it, come back with the right tool, and keep moving.

## Step 5: The Six Mistakes That Cost the Most Time

1. **Skipping the party plan.** A party with no front-line durability or no reliable healing will hit a wall around the first real dungeon. Rerolling an hour in is normal; planning for ten minutes at the start is faster.
2. **Ignoring food.** Rest is your only free healing. Running out of food in a deep dungeon forces a retreat or a wipe.
3. **Fighting everything for experience.** Encounters are not free. Every fight costs resources; some are worth skipping, and the game lets you walk away.
4. **Dumping Endurance on casters.** Casters need their main stat, but a caster with almost no health dies to one unlucky round. The community guides recommend keeping Endurance respectable even on back-row heroes.
5. **Never using items.** Potions are free actions. Use them.
6. **Not reading status text.** Immunity messages appear in the combat log. If bleed or poison is not landing, the enemy is immune, and continuing to spam the same skill is wasted turns.

## Step 6: What "Good Progress" Looks Like

By the end of your first session you should have: a party that survives a full dungeon without a wipe, at least two portal stones activated, a working food buffer, one reliable healing source, and a rough mental map of the village and forest. That is enough to start making build decisions rather than survival decisions.

From there, move to the class and party guides: they explain what each of the seven classes actually does and how to spend skill points without wasting them. Underkeep rewards planning more than it rewards grinding, and the first two hours are where that habit is set.

## Where to Go Next

Once the basics are comfortable, read the [Underkeep classes guide](/guides/underkeep-classes-guide) to understand what each of the seven classes actually does, then the [best party guide](/guides/underkeep-best-party) to pick four heroes that cover each other. When you are ready to leave the opening forest, the [map and region guide](/guides/underkeep-maps-guide) explains the order the world opens up.

## Sources and Verification

- Steam store page and appdetails API for app 2411200, read 1 December 2026 (release date, platforms, single-player, party of four, automap, price).
- Steam announcement "Almost Ready to Descend" (minimap notes, quality-of-life features).
- VoidEngineer's Underkeep Player's Guide, Steam Community, updated for patch 1.0.6 — community-documented controls, rest and food rules, portal stones, revival costs.
- PC Gamer's launch impressions — shared inventory, automap annotation, turn-based positioning.

Mechanics marked as community-documented in this guide are not stated on the store page and may change with patches. The version noted at the top of this page is the patch the guide was checked against.
