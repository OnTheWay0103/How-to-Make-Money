---
title: "GrimKeep Beginner Guide: Core Loop, Combos and First Runs"
description: "GrimKeep beginner guide: how damage is built, how the 5-dice combos work, the 11 dice types, the Sacrifice mechanic and what to focus on in your first runs."
category: "Beginner"
version: "Patch of December 22, 2026 (v1.4)"
updated: "2026-12-29"
date: "2026-12-29"
keywords:
  - grimkeep beginner guide
  - grimkeep how to sacrifice
  - grimkeep gameplay
  - grimkeep guide
  - grimkeep how to play
  - grimkeep sacrifice
  - grimkeep tips
related:
  - grimkeep-dice-and-combos
  - grimkeep-all-characters
  - grimkeep-crucible-guide
  - grimkeep-best-build-and-items
  - grimkeep-roadmap-and-patch-notes
  - grimkeep-bosses-and-final-boss
sources:
  - tier: "Official"
    title: "Steam store page — GrimKeep (About This Game, What's In the Game)"
    url: "https://store.steampowered.com/app/3509380/GrimKeep/"
    date: "2026-12-29"
    text: "GrimKeep is a roguelite dice-builder in a nightmare fairytale. Find items, roll your dice, and optimize your build to fire off massive damage. Big Damage Isn't Rolled. It's Built. Further enhance your build at the Crucible. Melt items and their abilities into something new. 200+ items with endless combinations; 60+ unique monsters; 7 playable heroes; 11 dice types; 16 hero skills to unlock."
  - tier: "Official"
    title: "Official site — GrimKeep FAQ (damage, rerolls, how hard, save and quit)"
    url: "https://grimkeepgame.com/faq/"
    date: "2026-12-29"
    text: "Every attack in GrimKeep scores (Dice Points + Combo Points) × Mult. The Huntress (200 HP) keeps unused rerolls between attacks. The Beast (250 HP) can take extra rerolls, but each one costs 10 Health. GrimKeep is built to kill you, and a lost run starts over from the beginning. What you unlock stays unlocked. A run lasts anything from a coffee break to one to three hours. If you quit in the middle of a fight, the run is waiting when you come back, but that fight starts over."
  - tier: "Official"
    title: "Official site — Combos and the damage formula"
    url: "https://grimkeepgame.com/combos/"
    date: "2026-12-29"
    text: "Every attack produces a damage number from three values working together: Dice Points (base value from dice faces rolled) + Combo Points (added by the combo you hit) × Mult (multiplies everything above it). A Deadly die raises Mult. A Strong die raises Combo Points. The combo you roll determines base Combo Points before any items trigger."
  - tier: "Official"
    title: "Steam News — #6 June Devlog: Anatomy of a Fight (June 25, 2026)"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-06-25 (published); 2026-12-29 (re-read via Steam News API)"
    text: "You have 5 dice, that you will roll and re-roll, to achieve a Combo. The combos give you points that go into your attack, together with the points on the dice. This score will be multiplied by a Mult. The enemy will show you what they'll do after your attack. The dice you didn't submit in attack will be used in defense, counting combos and dice points in a similar way. You can also fully defend."
  - tier: "Official"
    title: "Steam News — DevLog 9 (November 5, 2026)"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-11-05 (published); 2026-12-29 (re-read via Steam News API)"
    text: "Players seemed to expect the attacks to be about finding one combo and attacking with it. Since the game allows you to submit more dice, among which there might be several combos, that expectation caused players to generally make weaker attacks. The game has been picking the most valuable combo present in your dice selection, and giving you dice points only for that one combo, and then dice points for all dice that were part of any combo."
  - tier: "Official"
    title: "Steam News — Day 2 Patch Notes (December 1, 2026)"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-12-01 (published); 2026-12-29 (re-read via Steam News API)"
    text: "In GrimKeep, the Skills are limited to three. They were not intended to be grindy or even necessary to have. The more important way to progress is to find, equip, and figure out more items. When you equip a new item, it becomes unlocked. This means it'll be in rotation from the start in your next run. More items = better chance for good builds."
  - tier: "Official"
    title: "Steam News — Demo Patch Notes 0.0.4188 (Oct 20, 2026) and Dev Update: Balance Pass (Oct 23, 2026)"
    url: "https://store.steampowered.com/news/app/3509380"
    date: "2026-10-20 / 2026-10-23 (published); 2026-12-29 (re-read via Steam News API)"
    text: "If the enemy's next attack would kill you and you still have a sacrifice left, the sacrifices counter on the combo sheet shakes to remind you. The tutorial has a new step that explains sacrifices. Added tutorial steps and UI highlighting to make it easier to discover the Sacrifice mechanic. Increased Death's free re-rolls to 3."
  - tier: "Community"
    title: "Steam Community discussion and Steam reviews (accessed December 29, 2026)"
    url: "https://steamcommunity.com/app/3509380/discussions/"
    date: "2026-12-29"
    text: "Tank build is legitimate as long as you can withstand periodic pierce attacks, that is at least minor healing ability is a must. After my first 2 runs and taking the time to understand how combo points are built vs multipliers, every run after I have at least beat the first boss, which nets you 3 progression points."
---

# GrimKeep Beginner Guide: Core Loop, Combos and First Runs

GrimKeep is a roguelite dice-builder where **every attack scores (Dice Points + Combo Points) × Mult**. You roll five dice, re-roll some, submit a poker/Yatzy-style combo to attack and leave the rest for defense, then let your items turn that combo into damage. This guide covers what the game expects from you in the first runs.

## What kind of game is GrimKeep?

The Steam store page calls it "a roguelite dice-builder in a nightmare fairytale" and puts the design slogan up front: **"Big Damage Isn't Rolled. It's Built."** You pick a hero, cross a branching map of the cursed city, collect items and dice, and try to "cut through the horrors… to get to the Princess. Then end her."

GrimKeep launched on **November 30, 2026** on Steam (Windows and macOS, Steam Deck Verified) and PlayStation 5 at **$14.99**. It is single-player and turn-based — the official FAQ says "Every fight in GrimKeep is turn-based. You get as long as you need to read the board and commit."

## What is the core combat loop?

The June 25 devlog "Anatomy of a Fight" describes the basics in the developers' own words:

| Step | What happens | Official wording |
|---|---|---|
| 1. Roll | You start with **5 dice** | "You have 5 dice, that you will roll and re-roll, to achieve a Combo." |
| 2. Reroll | Reroll dice before committing | "roll and re-roll" |
| 3. Attack | Submit dice that make a combo | "The combos give you points that go into your attack, together with the points on the dice." |
| 4. Multiply | The total is multiplied | "This score will be multiplied by a Mult, as the final step before dealing you damage to the enemy." |
| 5. Defense | Unused dice defend you | "The dice you didn't submit in attack will be used in defense… You can also fully defend." |
| 6. Enemy turn | The enemy acts as its intent showed | "The enemy will show you what they'll do after your attack." |

A turn is not "find the one best combo". DevLog 9 says players "seemed to expect the attacks to be about finding one combo and attacking with it", and that "this expectation caused players to generally make weaker attacks" — because you can submit more dice, and several combos can be present in one selection.

## What is the damage formula exactly?

The official combos page states it in one line: **(Dice Points + Combo Points) × Mult**.

- **Dice Points** — "Base value from dice faces rolled"
- **Combo Points** — "Added by the combo you hit"
- **Mult** — "Multiplies everything above it"

"Dice types, items and hero perks each feed one of those three numbers, and that is where a build comes from." A Deadly die raises Mult; a Strong die raises Combo Points; the combo you roll sets the base Combo Points **before any items trigger**.

## Which combos matter and what do they pay?

The official combos page publishes the full in-game chart. These are base values before any item modifies them:

| Combo | Base CP |
|---|---:|
| Royal Court (all six dice showing a 6) | 100 |
| Six in a Row | 50 |
| Six of a Kind | 45 |
| Three Pairs | 40 |
| Castle / Tower | 40 |
| Three in a Row | 20 |
| Three of a Kind | 15 |
| Two Pairs | 10 |
| Pair | 5 |
| High Value | 0 |

The page groups these as Singles, Pairs, Straights, Kinds and Forms and lists 16 combos in total, from High Value up to Royal Court. The best base combo is **Royal Court** (100 CP); the FAQ adds that "the Crown alone adds +100 Combo Points to Three of a Kind".

## What do the 11 dice types do?

Every die rolls 1–6; the **type** changes what activating it does (official dice page): Normal (no effect), Strong (+10 Combo Points), Deadly (+1 Mult), Poison ("2% of the target's Max Health at the start of its turn for each stack"), Armored (+10 Defense), Gold (+10 Gold), Healing (+3% Max Health), High (only rolls 4, 5 or 6), Low (only rolls 1, 2 or 3), Sixes (always rolls 6) and Ones (always rolls 1). The official FAQ describes how you manage the bag: "you add dice, upgrade them, change their type and cut the ones that dilute your odds". More detail is in the [dice and combos guide](/guides/grimkeep-dice-and-combos).

## What is the Sacrifice mechanic?

Sacrifice is the game's emergency continue. It appears in several official patch notes, but the FAQ does not describe it in detail:

- Oct 20 demo patch: "**If the enemy's next attack would kill you and you still have a sacrifice left, the sacrifices counter on the combo sheet shakes to remind you**" and "The tutorial has a new step that explains sacrifices."
- Oct 23: "Added tutorial steps and UI highlighting to make it easier to discover the Sacrifice mechanic" and "Lower cost of resetting sacrifices at **The Mystic**."
- Dec 4: the redesigned Left and Right Monkey Paw each read "**Consume: Sacrifice +1**".
- Dec 1: "Fix final boss music not restarting after revive."

So Sacrifice is a counter that lets you survive a lethal hit and revive, and items such as the Monkey Paws can top it up. The starting number and the Mystic's reset cost are **not published** in the official notes — [Unconfirmed].

## Is the game as hard as people say?

The developers addressed it twice. October 23: "**THE GAME IS VERY HARD** … the first map, 'The Outskirts' … we made it a bit more difficult… It seems we overdid it though, so now we're reining it in." December 1: "Early enemies are a bit less challenging, and the Skills have been made less expensive." December 18: "many players are unhappy with the balancing. We have made some updates already, but we're far from done."

The FAQ is blunt: "**GrimKeep is built to kill you**, and a lost run starts over from the beginning. What you unlock stays unlocked." So expect to die — dying is how you unlock.

## What carries over between runs?

1. **Items** — Dec 1: "When you equip a new item, it becomes unlocked. This means it'll be in rotation from the start in your next run." The August devlog adds a starting pool "drawn at random as post-combat rewards" and, once you reach the second map, a pool "tied to that map".
2. **Skills** — capped at **three** in a run. "They were not intended to be 'grindy' or even necessary to have." The December 22 **Run History** (Grimoire > Runs tab) lists "character, where it ended, Skill Points earned".
3. **Heroes** — two start unlocked (The Beast and The Huntress); the other five unlock over time. See [all characters](/guides/grimkeep-all-characters).

The August devlog also says upgrades "can be set per character too".

## Which hero should a beginner pick?

| Hero | HP | Gold | Perk | Why it matters |
|---|---:|---:|---|---|
| The Beast | 250 | 100 | "Unlimited Rerolls: can get extra Rerolls, but they cost 10 Health" | DevLog 11: "a pretty great starting character. A useful and flexible ability that will be good for many strategies." |
| The Huntress | 200 | 150 | "Tactical Fighter: Keeps unused Rerolls between Attacks" | "If The Beast tries to be noob-friendly, the second unlocked character almost does the opposite… not for the faint of heart." |

Both are unlocked from the first run. If you are brand new, the **Beast** is the intended first pick — rerolls with a health price are a safety net against bad rolls. The Huntress rewards holding rerolls; use her once you understand Mult stacking. Full stats are in [all characters](/guides/grimkeep-all-characters).

## What should you do in your first hour?

1. **Play the Beast.** Spend health for rerolls only when a reroll gets you to a stronger combo.
2. **Submit several dice per attack, not one** — the DevLog 9 warning above.
3. **Look at the enemy's intent.** It "will show you what they'll do after your attack"; if it is about to hit for 40, keep dice for defense.
4. **Buy items at shops and pick items after fights.** Items are the engine; skills are "slight variations" (Dec 1).
5. **When you die, roll Death's Die.** The July 23 devlog: it "might let you continue with full health, or give you various boons for the next game, or simply give you nothing if you're unlucky."
6. **Read every item card you pick up.** Equipping an item unlocks it permanently — "More items = better chance for good builds."

## What do other players say about the first hours?

The Steam store page showed **Mostly Positive — 79% of 569 reviews** on December 29, 2026. Several top reviews show the same complaints: meta progression is slow at first ("One cheapest upgrade costs 10 points. I got 0 and 0 points for two failed runs… and 3 points for a successful run") and enemy scaling ramps quickly. One positive reviewer disagreed: "after my first 2 runs and taking the time to understand how combo points are built vs multipliers, every run after I have at least beat the first boss, which nets you 3 progression points." These are player views.

## Frequently asked questions

### Can I save in the middle of a run?

Yes. The FAQ: "GrimKeep saves your run as you move across the map. If you quit in the middle of a fight, the run is waiting when you come back, but that fight starts over."

### Is GrimKeep multiplayer?

No. "GrimKeep is a single-player game: one run, your build, your decisions" (official FAQ). Steam lists Single-player only.

### Is there an in-game tutorial?

Yes — the notes mention tutorial steps for Sacrifice (Oct 20, Oct 23) and the December 22 patch adds a **Reset Tutorial** option in Settings. A **New Tutorial** is listed in the 2027 Q1 roadmap image (Patch 5).

### How long is a run?

"Depending on how you play, a run lasts anything from a coffee break to one to three hours" (FAQ).

## Next steps

Read the [dice and combos guide](/guides/grimkeep-dice-and-combos) for the full dice list and the Unidentified items, then the [best builds and items guide](/guides/grimkeep-best-build-and-items). When you reach the Crucible, see the [Crucible guide](/guides/grimkeep-crucible-guide). The [roadmap and patch notes](/guides/grimkeep-roadmap-and-patch-notes) page lists every change since launch.
