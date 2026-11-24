---
title: "Shroom and Gloom Combat Deck Guide: Cards, Combos, Bosses"
description: "How the Shroom and Gloom combat deck works: status keywords, the roast-and-eat engine, soup pots, card growth, three build families and boss preparation."
category: "Combat"
version: "0.6.74"
updated: "2026-11-25"
date: "2026-11-25"
keywords:
  - "shroom and gloom best deck"
  - "shroom and gloom decks"
  - "shroom and gloom cards"
  - "shroom and gloom best build"
  - "shroom and gloom boss"
  - "shroom and gloom first boss"
  - "shroom and gloom final boss"
  - "shroom and gloom roguelike deckbuilder"
related:
  - beginner-guide
  - explore-deck-guide
  - characters-guide
  - progression-unlocks-guide
  - platforms-price-guide
sources:
  - tier: "Official"
    title: "Steam store page - Shroom and Gloom (app 3271280)"
    url: "https://store.steampowered.com/app/3271280/Shroom_and_Gloom/"
    date: "2026-11-25 (fetched)"
    text: "Official copy: 'Use the combat deck to survive fierce battles!' and 'Shroom and Gloom offers unique ways for players to grow and modify their cards infinitely. Grow low level starting cards into over-powered attacks, or modify rare cards into game-breaking super-weapons!' On food: 'season, skewer or roast your foes, then eat them to restore lost health. Better yet, throw your roasted enemies into a pot, and cook up some game-changing soups!'"
  - tier: "Official"
    title: "Steam announcement - 'Shroom Patch Notes: 0.6.39'"
    url: "https://store.steampowered.com/news/app/3271280/view/676258159214461057"
    date: "2026-09-16 (published); 2026-11-25 (read)"
    text: "Documents concrete combat-card changes, including Flash Turret applying 2 Vulnerable instead of 3, Analysis drawing a Data card, Chugger Chugger dealing 5 damage and making Sticky Residue on a fatal hit, Splatter Saw making Chugger-Chugger when an enemy dies, and Shurikens persisting for 3. Also introduces Dice for rerolls and clarifies cleaning and over-cleaning (Sparkle)."
  - tier: "Official"
    title: "Steam announcement - 'Shroom Patch Notes: 0.6.41'"
    url: "https://store.steampowered.com/news/app/3271280/view/676258159214462058"
    date: "2026-09-22 (published); 2026-11-25 (read)"
    text: "Shivering Horror now shows which card will be taken; Creeping Horror has a distinct card icon; enemies that retreat with a lodged card return as a veteran version that must be defeated; Evolve status is hidden on some smaller enemies; Poisoned status numbers no longer tick down."
  - tier: "Official"
    title: "Steam announcement - 'Shroom Patch Notes: 0.6.60'"
    url: "https://store.steampowered.com/news/app/3271280/view/678513764320936530"
    date: "2026-10-30 (published); 2026-11-25 (read)"
    text: "The Gloom Worm received new art and animation. Enemy damage and HP scaling was improved in The Facility, making its second and third acts more challenging. Also fixes lodged-card behaviour on enemies that flee and a Grimoire interaction with cards that have 'make' intents."
  - tier: "Community"
    title: "togame.io - Shroom and Gloom: Eat Roast Mushroom Enemies"
    url: "https://togame.io/a/shroom-and-gloom-eat-roast-mushroom-enemies/"
    date: "2026-11-25 (accessed)"
    text: "Explains the basic loop: Roast deals 3 damage and creates a Toasty only on a fatal hit; Toasty is food that commonly heals about 5 HP and is usually consumed; Season, Skewer and Flambe make better food; a Soup Pot in a kitchen or camp converts saved food into stronger soups."
  - tier: "Community"
    title: "dq7reimagined - Shroom and Gloom Best Builds"
    url: "https://dq7reimagined.com/shroom-and-gloom/builds/"
    date: "2026-09-13 (updated); 2026-11-25 (accessed)"
    text: "Describes three build families: Paperboy food/healing that converts healing into energy and card growth; Lunch Lady sustain that can pivot to a Hot Poker finisher; Janitor Machine/Cover Fire or Gunk/Sparkling Clean. Notes that Foresight is a persistent passive layer and that a run should commit to the first real engine it finds."
  - tier: "Community"
    title: "SteamAH - Shroom and Gloom: All 14 Achievements Guide"
    url: "https://steamah.com/shroom-and-gloom-all-14-achievements-guide/"
    date: "2026-11-25 (accessed)"
    text: "Community achievement guide naming several enemies and bosses: Gloomworm (Gloom Slayer), Gunkworm (Gunk Slayer), Megashroom (Want Some More), Lekker Limbs (First Course) and Whatever Man (Soft Headed). Conditions are player-compiled, not developer-published."
---

# Shroom and Gloom Combat Deck Guide: Cards, Combos, Bosses

Combat in Shroom and Gloom is not a block-and-trade game. You win by reading intent, applying the right status, and making the killing blow with a card that turns the corpse into food. This guide covers the keywords, the roast-and-eat engine, three build families, and how to prepare for the Gloom Worm and other bosses.

## The short version

| Question | Answer |
|---|---|
| What wins fights? | Efficient kills plus food generation, not tanking [Official][Community] |
| Is there a block stat? | Community guides report no block system; health is the resource [Community] |
| How do I heal in combat? | Roast or prepare an enemy, kill it, eat the resulting food [Official] |
| What is the best upgrade? | A card you will keep, ideally one that produces food or scales permanently [Community] |
| When should I use a soup pot? | When you can bank food instead of eating it immediately [Community] |
| Are bosses officially documented? | Only partially; enemy names appear in patches and achievements [Official] |

## How a combat turn works

Community guides describe a conventional deckbuilder frame: you draw a hand, spend energy on cards, read each enemy's intent, and end the turn. What changes the feel is the healing model. Because there is no block card to hide behind, incoming damage sticks until you convert an enemy into food. [Community]

That makes target selection more important than raw damage. If two enemies are alive and one will attack next turn, the attacking one is usually the correct kill even if the other has lower health. [Community] Applying Vulnerable first and landing the big hit second is the standard way to make a kill affordable. [Community]

## The keywords that decide fights

| Keyword | What it does | Status |
|---|---|---|
| Vulnerable | Makes the target take more damage; set up before a burst | Official (named in patch notes) |
| Poisoned | Damage over time on enemies; since 0.6.41 the stack no longer ticks down each turn | Official |
| Decay | Reduces a card's value over time; introduced on 0.6.39 cards such as Writhing Mass and Oozing Canister | Official |
| Gunk | An unplayable, lingering card; cleaning removes it, over-cleaning creates Sparkle | Official |
| Lodged | A card stays inside an enemy; if that enemy flees, its veteran version returns with the card | Official |
| Evolve | Signals an enemy has a stronger evolved form; hidden on some small enemies since 0.6.41 | Official |
| Sparkle | Visual state from over-cleaning a card | Official |
| Veteran | A retreated enemy that returns stronger, sometimes carrying your lodged card | Official |

Two of these matter more than beginners expect. **Lodged** turns a failed kill into a future problem: an enemy that retreats with your card must be beaten again as a veteran. [Official] **Evolve** means an enemy you leave alive can become a harder fight, and the indicator is deliberately hidden on some small enemies. [Official]

## The roast-and-eat engine

The core combat loop is official: you "season, skewer or roast your foes, then eat them to restore lost health". [Official] Community guides fill in the timing:

1. **Soften the target** with a cheap attack or Vulnerable so the food card can finish it. [Community]
2. **Land the roast as the killing blow.** A non-fatal roast produces no food. [Community]
3. **Decide immediately whether to eat.** Eat now if the next hit could kill you; hold the food if a soup pot or an eat-trigger payoff is coming. [Community]
4. **Do not hoard food at full health.** Saved food is only worth it if it becomes soup or triggers a card. [Community]

Community card lists describe Roast as a 1-energy, 3-damage starter that creates a Toasty on a fatal hit; Toasty heals roughly 5 HP. Season, Skewer and Flambe produce better or multiple food items. [Community] Those numbers are patch-sensitive.

The engine has a second layer: cards that care about eating. Community build guides describe Paperboy runs where eating raises permanent damage, healing generates energy, and card growth draws more cards. [Community] Once two or three of those links exist, a fight stops being a damage race and becomes a resource loop.

## Soups, pots and the camp layer

Soups are the official reason not to eat every Toasty immediately. The store page says you can "throw your roasted enemies into a pot, and cook up some game-changing soups". [Official] Patch notes confirm the Soup Pot is a camp structure and that patch 0.6.60 fixed it behaving incorrectly after a reboot or reset. [Official]

Community guides describe the pot as a kitchen or camp fixture: feed saved food in, get a stronger heal or a run buff. [Community] Recipes are not published and can vary by fixture, so bank food when healthy rather than memorising a table.

The same camp layer includes the Nutrient Fabricator, the Grimoire and the Workbench. [Official] They are explore-side structures that change combat directly, so a combat guide that ignores camps only describes half the power curve.

## Infinite growth: what to upgrade

The store page promises that you can "grow and modify their cards infinitely". [Official] The practical question is where to point that growth.

Community guidance is consistent:

- **Concentrate upgrades.** A practice dummy or training effect that repeatedly raises one core attack beats spreading small upgrades across many cards. [Community]
- **Upgrade the food card.** More damage on the roast effect means more reliable kills and more food. [Community]
- **Stop adding cards once the deck is diluted.** Shovel effects add weapons, which is good early and bad once the combat deck is a pile of unfocused hits. [Community]
- **Modify as well as grow.** The official copy separates growing low-level cards from modifying rare cards into super-weapons. [Official]

## Three build families that actually work

Community writing converges on three families; none is an official tier list.

### 1. Food and healing engine (Paperboy)

Healing becomes energy or card movement, eating raises permanent damage, and card growth draws more cards. The engine is slow to assemble but stable once it runs. Community examples include Cell Overdrive, Scavenger Blade, Vicarious Mace and Fever. [Community]

### 2. Sustain into a finisher (Lunchlady)

Build the food and healing shell first, then let a single payoff card close fights. Community guides name Hot Poker as the usual finisher and warn against forcing it before the support exists. [Community] This family is less explosive than the Paperboy engine but easier to pilot.

### 3. Machines or Gunk (Janitor)

Machine builds use Clunker, Cover Fire, turrets and Melties and are described as the easier entry. Gunk builds load cards with gunk, clean them, and convert cleanup into damage; they have a higher ceiling but need both generation and cleaning. [Community] Patch 0.6.39 explicitly reworked many Facility cards and made Melty and Gunk Pile temporary, so old Janitor guides are the most likely to be stale. [Official]

## Bosses and elites: what is actually known

The developer has not published a full boss list. What is officially confirmed:

- **The Gloom Worm** is a boss-scale enemy; patch 0.6.60 says "The Gloom Worm has received a make over, improving on her art and animation." [Official]
- **Gloom Slayer** and **Gunk Slayer** are hidden achievements, and the community achievement guide maps them to Gloomworm and Gunkworm respectively. [Official][Community]
- **Shivering Horror** and **Creeping Horror** are distinct enemies with card-stealing behaviour; 0.6.41 made the Shivering Horror show which card it will take and gave the Creeping Horror a different icon. [Official]
- **Bloat Shroom** and **Mechamuck** received enemy tweaks in 0.6.39. [Official]
- Community trackers additionally name **Megashroom**, **Lekker Limbs** and **Whatever Man** as quest or achievement targets. [Community]

Act placement, exact health and full movesets are not officially documented. Community databases list values, but they are build-specific and we have not independently verified them, so this page does not print them.

### How to prepare for a boss

1. **Enter with food banked, not just health.** A full bar with no food is one bad turn from death. [Community]
2. **Carry a Vulnerable source.** Burst windows matter more against a single large target. [Community]
3. **Keep the deck lean.** Boss fights punish a 25-card combat deck that draws its best card once. [Community]
4. **Respect lodged cards.** A fleeing enemy returns as a veteran. [Official]
5. **Do camp work before the door.** Workbench damage, Grimoire modifications and soup buffs are cheaper than losing the run. [Official][Community]

## Patch-sensitive notes

- **0.6.39** reworked a long list of Facility and cleaning cards, added Dice rerolls, and adjusted Facility explore danger. [Official]
- **0.6.41** changed Poisoned, Evolve visibility, lodged-card behaviour and two horror enemies. [Official]
- **0.6.60** rebalanced Facility acts two and three, redrew the Gloom Worm, and fixed several card and camp bugs. [Official]
- **0.6.74** is a single fix for a card-pack camera bug, not a balance patch. [Official]

## FAQ

**What is the strongest combat card?**
There is no official ranking. Community guides favour repeatable scaling and food-producing cards over one-off burst. [Community]

**Do I lose cards that get lodged in enemies?**
The card stays lodged; if the enemy retreats, you must beat its veteran version to resolve it. [Official]

**Should I always eat after a kill?**
No. Eat when you need health or when a card triggers on eating; otherwise bank food for a soup pot. [Community]

**Is there a final boss?**
The Gloom Worm is confirmed, but no complete final-boss structure is published. [Official][Unconfirmed]

## Bottom line

Build one engine, not three. Make the killing blow a food card, bank food when you are safe, and spend camp resources before a boss door. Read intent, apply Vulnerable before burst, and treat lodged cards and Evolve as warnings rather than trivia.

For the other half of the run, read the [Explore Deck Guide](/guides/explore-deck-guide). For who can run which engine, see the [Characters Guide](/guides/characters-guide), and for the opening loop, the [Beginner Guide](/guides/beginner-guide).
