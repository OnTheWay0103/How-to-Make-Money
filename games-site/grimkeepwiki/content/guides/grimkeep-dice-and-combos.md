---
title: "GrimKeep Dice and Combos: Damage Formula and Dice Types"
description: "GrimKeep dice and combos guide: the (Dice Points + Combo Points) x Mult formula, all 16 combos with base CP, 11 dice types and the Unidentified items."
category: "Mechanics"
version: "Patch of December 22, 2026 (v1.4)"
updated: "2026-12-29"
date: "2026-12-29"
keywords:
  - grimkeep dice combos
  - grimkeep unidentified items
  - grimkeep unidentified brew
  - grimkeep unidentified crystal
  - grimkeep unidentified scroll
  - grimkeep dice
  - grimkeep combos
related:
  - grimkeep-best-build-and-items
  - grimkeep-beginner-guide
  - grimkeep-crucible-guide
  - grimkeep-all-characters
  - grimkeep-roadmap-and-patch-notes
sources:
  - tier: "Official"
    title: "Official site — Dice: the eleven dice types"
    url: "https://grimkeepgame.com/dice/"
    date: "2026-12-29"
    text: "Each die rolls a value from 1 to 6. The value determines which combos trigger: a pair, a straight, five of a kind. But the type of die determines what activating that die actually does to your run. Strong Dice: Adds +10 to Combo Points when activated. Deadly Dice: Adds +1 to Mult when activated. Poison Dice: Poisons the enemy when activated. Poison deals 2% of the target's Max Health at the start of its turn for each stack. Armored Dice: Adds +10 to Defense when activated. Gold Dice: Adds +10 to Gold when activated. Healing Dice: Heals +3% of Max Health when activated. High Dice: Only rolls 4, 5 or 6. Low Dice: Only rolls 1, 2 or 3. Sixes Dice: Always rolls 6. Ones Dice: Always rolls 1."
  - tier: "Official"
    title: "Official site — Combos and the damage formula"
    url: "https://grimkeepgame.com/combos/"
    date: "2026-12-29"
    text: "Every attack produces a damage number from three values working together: Dice Points (Base value from dice faces rolled) + Combo Points (Added by the combo you hit) x Mult (Multiplies everything above it). The full combo chart as it appears in-game: High Value 0 CP; Pair 5 CP; Two Pairs 10 CP; Three Pairs 40 CP; Three in a Row 20 CP; Four in a Row 25 CP; Five in a Row 35 CP; Six in a Row 50 CP; Three of a Kind 15 CP; Four of a Kind 20 CP; Five of a Kind 30 CP; Six of a Kind 45 CP; Royal Court 100 CP; Full House 25 CP; Castle 40 CP; Tower 40 CP."
  - tier: "Official"
    title: "Official site — Items: every rarity and effect"
    url: "https://grimkeepgame.com/items/"
    date: "2026-12-29"
    text: "A selection from the 200+ items in the full game. Unidentified Brew — Legendary — Consume to get Max health +50. Unidentified Potion — Legendary — Consume to increase dice slots by 1. Unidentified Scroll — Legendary — Consume to get an extra Item Slot. Burning Torch — Legendary — Each die in an attack: Mult +1 and Health -2."
  - tier: "Official"
    title: "Steam News — Dev Update: Balance Pass (October 23, 2026)"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-10-23 (published); 2026-12-29 (re-read via Steam News API)"
    text: "We have added 4 new types of dice: Low Die - only has 1,2,3 faces. High Die - only has 4,5,6 faces. Die of 6 - only has sixes. Die of 1 - only has ones. Added Unidentified Crystal item. Added Ring of Truth item. Added Left Monkey Paw. Added Right Monkey Paw."
  - tier: "Official"
    title: "Steam News — Day 2 Patch Notes (December 1, 2026) and Patch Notes 12/04/2026"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-12-01 / 2026-12-04 (published); 2026-12-29 (re-read via Steam News API)"
    text: "Unidentified Brew tooltip is now in line with the other unidentified objects. Stacked pairs count for Three Pairs (six of a kind, 4+2). Armored Status effect: Adds +10% of Defense per instance, to Defense when activated. (Effect Changed from 20% to 10%). "
  - tier: "Official"
    title: "Steam News — Patch Notes: Dec 22 (December 22, 2026)"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-12-22 (published); 2026-12-29 (re-read via Steam News API)"
    text: "Hemlock Dust changed so it differs from Poisoned Throwing Knives. Rigged Dice text now says it works in combat only. Dice are now redrawn after dying and being revived."
  - tier: "Community"
    title: "Steam Community discussions — 'Tale Continues Acheivement', 'Wyvern is...' (accessed December 29, 2026)"
    url: "https://steamcommunity.com/app/3509380/discussions/"
    date: "2026-12-29"
    text: "Armored Status is the main way to scale over 1k; there is an armor that gives you Armored when an Armor Die is activated. Tank build is legitimate as long as you can withstand periodic pierce attacks, that is at least minor healing ability is a must."
---

# GrimKeep Dice and Combos Guide: Formula, Base Values and Unidentified Items

GrimKeep scores every attack as **(Dice Points + Combo Points) × Mult**. This page lists the official combo chart (16 combos, from High Value at 0 CP to Royal Court at 100 CP), the 11 dice types with their exact effects, and the Unidentified Brew, Crystal, Scroll and Potion items.

## How is damage calculated in GrimKeep?

The official combos page: "Every attack produces a damage number from three values working together":

| Part | Official definition | Raised by |
|---|---|---|
| **Dice Points** | "Base value from dice faces rolled" | die faces; items like "Each die of 6: Dice Points +30" (Zweihander) |
| **Combo Points (CP)** | "Added by the combo you hit" | combo base value; Strong dice (+10 each); item CP bonuses |
| **Mult** | "Multiplies everything above it" | Deadly dice (+1 each); items like "Three in a Row: Mult +2" (Red Rose) |

"Items, dice types, and hero perks all feed into one of these three values. A Deadly die raises Mult. A Strong die raises Combo Points. The combo you roll determines base Combo Points before any items trigger." The order is always **(Dice Points + Combo Points) × Mult**; see the [beginner guide](/guides/grimkeep-beginner-guide) for the turn loop.

## What is the full combo chart?

This is the official in-game chart (base Combo Points, before any item modifies them):

| Combo | Group | Base CP | Requirement (official wording) |
|---|---|---:|---|
| High Value | Singles | 0 | "Submit a single die in an attack and it registers as High Value, regardless of the number it shows." |
| Pair | Pairs | 5 | "Two dice showing the same number." |
| Two Pairs | Pairs | 10 | "Two separate pairs in a single roll." |
| Three Pairs | Pairs | 40 | "Three pairs at once." |
| Three in a Row | Straights | 20 | "Any three consecutive numbers." |
| Four in a Row | Straights | 25 | "Four consecutive numbers." |
| Five in a Row | Straights | 35 | "Five dice in sequence." |
| Six in a Row | Straights | 50 | "All six dice in sequence." |
| Three of a Kind | Kinds | 15 | "Three dice showing the same number." |
| Four of a Kind | Kinds | 20 | "Four matching dice." |
| Five of a Kind | Kinds | 30 | "Five matching dice." |
| Six of a Kind | Kinds | 45 | "All six dice showing the same face." |
| Royal Court | Kinds | 100 | "All six dice showing a 6. The highest base Combo Points in the game." |
| Full House | Forms | 25 | "Three of a Kind plus a Pair in the same roll." |
| Castle | Forms | 40 | "Three of a Kind plus another Three of a Kind in the same roll." |
| Tower | Forms | 40 | "Four of a Kind plus a Pair in the same roll." |

The FAQ adds that "**the Crown alone adds +100 Combo Points to Three of a Kind**" — so Three of a Kind (15 base) plus Crown is 115 CP, which is higher than a bare Royal Court. A December 4 patch note also confirms a rules edge case: "**Stacked pairs count for Three Pairs (six of a kind, 4+2).**"

## What is the best combo?

The official FAQ: "**The highest base combo in GrimKeep is the Royal Court: all six dice showing a 6, worth 100 Combo Points. Base values are only the start.**" Because items add to specific combos and can add Mult, the strongest combo in a given run depends on the items you hold — see the [best builds and items guide](/guides/grimkeep-best-build-and-items).

## What do the 11 dice types do?

Official dice page: "Each die rolls a value from 1 to 6… But the **type** of die determines what activating that die actually does to your run."

| Die type | Effect when activated (official wording) |
|---|---|
| Regular / Normal | "No special effect when activated" — the baseline die |
| Strong | "Adds +10 to Combo Points" |
| Deadly | "Adds +1 to Mult" |
| Poison | "Poisons the enemy… deals 2% of the target's Max Health at the start of its turn for each stack" |
| Armored | "Adds +10 to Defense" |
| Gold | "Adds +10 to Gold" |
| Healing | "Heals +3% of Max Health" |
| High | "Only rolls 4, 5 or 6" |
| Low | "Only rolls 1, 2 or 3" |
| Sixes | "Always rolls 6" |
| Ones | "Always rolls 1" |

Poison is the scaling damage type: because it is a percentage of Max Health, the dice page notes "it hurts most against high-health elites and bosses." The official FAQ adds that "you add dice, **upgrade them, change their type and cut the ones that dilute your odds**."

## What are the Unidentified items?

The Unidentified items are Legendary consumables listed on the official items page:

| Item | Rarity | Effect (official wording) |
|---|---|---|
| Unidentified Brew | Legendary | "Consume to get Max health +50" |
| Unidentified Potion | Legendary | "Consume to increase dice slots by 1" |
| Unidentified Scroll | Legendary | "Consume to get an extra Item Slot" |
| Unidentified Crystal | Unknown | Added in the October 23 balance pass ("Added Unidentified Crystal item"); effect **not listed** on the official items page — [Unconfirmed] |

The Brew, Potion and Scroll are the three ways to **permanently raise your limits** — max health, dice slots, item slots — so they are pick-up-now, consume-when-it-matters items. Patch notes on them: December 1 "Unidentified Brew tooltip is now in line with the other unidentified objects"; December 22 "Made unidentifiable item texts look normal after unlocking them in the Grimoire." The effect of **Unidentified Crystal** is not on the official item list, so this page does not guess it [Unconfirmed].

## How do I get more dice and more dice slots?

| Source | Effect | Official wording |
|---|---|---|
| Unidentified Potion | +1 dice slot | "Consume to increase dice slots by 1" |
| Bag items | Add extra dice "while equipped" | Bag of Strength: "While equipped: 3 extra Strong Dice. Any attack with 4 or more dice: You become Strong." |
| Extra Weight / Snake Oil | Chance to add a die every round | "Every round: -5 Health. 10% chance to add 1 Strong Die to your Dice Bag." (Dec 4) |
| Starting heroes | Some heroes start with more dice or slots | The Dunce: "Starts with 7 dice, but only 4 item slots"; The Prisoner: "Plus 2 consumable slots instead of 1" |

Several Steam reviews say they struggled to reach more dice or item slots because the sources are **rare drops** [Community]. The developer-side evidence for that is the October 20 fix: "The Duplicator no longer traps you when your inventory is full."

## What are status effects like Armored and Deadly?

Dice and items apply statuses like **Deadly**, **Armored**, **Strong** and **Poisoned**. The December 4 patch changed the numbers: "Armored Status effect: Adds +10% of Defense per instance, to Defense when activated. (Effect Changed from 20% to 10%)." The July 13 announcement adds Surgeon's Knife — "Every Round: Lose 5% Health and become Deadly" — and items such as Bag of Defence turn on Armored when you attack with 4 or more dice.

The December 9 patch also added a status effects tooltip change: "Status effects tooltip now shows you the total."

## Where do dice come from?

Dice enter your bag through: starting dice (5 for most heroes), shop purchases, Bag items (which carry dice while equipped), dice-type dice added by items such as Extra Weight's "10% chance to add 1 Strong Die to your Dice Bag", and the Unidentified Potion's +1 dice slot. The official FAQ says you "add dice, upgrade them, change their type and cut the ones that dilute your odds" — **cutting** (removing) dice is part of the loop, and items such as Remove a Die are named in the December 9 bug-fix note.

## Frequently asked questions

### Does a higher combo always deal more damage?

No. Mult and item triggers can outweigh raw Combo Points: Three of a Kind with Crown is 115 CP, and items like Smooth Rock "If the enemy's Health is more than 2000: Mult is doubled" can double the whole total.

### Do unused dice still help?

Yes. "The dice you didn't submit in attack will be used in defense, counting combos and dice points in a similar way" (June 25 devlog). Defense is also a stat items can add to: Armored dice add +10 Defense each.

### What does the game say about "healing dice"?

"Healing Dice: Heals +3% of Max Health when activated." It is a percentage of max health, so raising Max Health (e.g. Unidentified Brew's +50) also raises the value.

### Where can I see the full rule text of every item?

The official items page lists 45 items with exact wording; the [best builds and items guide](/guides/grimkeep-best-build-and-items) reprints the columns relevant to builds. For post-launch item changes see the [roadmap and patch notes](/guides/grimkeep-roadmap-and-patch-notes).

## Related pages

- [Beginner guide](/guides/grimkeep-beginner-guide) — the turn loop and the Sacrifice mechanic
- [Best builds and items](/guides/grimkeep-best-build-and-items) — which combos the official items reward
- [Crucible guide](/guides/grimkeep-crucible-guide) — merging two items into one
- [All characters](/guides/grimkeep-all-characters) — hero perks that change combo math
