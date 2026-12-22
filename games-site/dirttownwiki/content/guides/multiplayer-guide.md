---
title: "Dirt Town Multiplayer & Co-op Guide: Roles and Setup"
description: "Dirt Town supports up to four players in online co-op. See how the crew pay multiplier works, how to split excavator, hauler and dozer roles, and what is not."
category: "Guides"
version: "1.0"
updated: "2026-12-23"
date: "2026-12-06"
keywords:
  - "dirt town multiplayer"
  - "dirt town co-op"
  - "dirt town 4 player"
  - "dirt town online co-op"
  - "dirt town crossplay"
  - "dirt town co-op roles"
  - "dirt town max players"
  - "dirt town more than 4 players"
related:
  - beginner-guide
  - money-guide
  - machines-guide
  - faq
sources:
  - tier: "Official"
    text: "Dirt Town lists Single-player, Multi-player, Co-op, and Online Co-op on Steam; up to four players online; Steam Cloud and Family Sharing; 25 languages; Windows and macOS - Steam store page, https://store.steampowered.com/app/5275590/Dirt_Town/, checked 2026-12-06"
  - tier: "Community"
    text: "Four-player online co-op; world pay multiplier 1.0/1.5/1.75/2.0; respawn fee 100; autosave every five minutes with five backups - Dirt Town Wiki Early Access and co-op page, https://dirttowngame.wiki/guides/early-access-release-and-coop/, checked 2026-12-06"
  - tier: "Community"
    text: "Suggested co-op split of one excavator operator, one or two hauler drivers, and one dozer or compactor operator; terrain changes stay synchronized; towing chain recovery; built-in Map Editor - NineWiki complete guide, https://ninewiki.com/guide/dirt-town-complete-guide/, checked 2026-12-06"
  - tier: "Community"
    text: "Gear advice for heavy uphill pushes and loaded haulers, two or three overlapping compactor passes, wide compacted turnaround loops, and reversing risk on soft ground - NineWiki, https://ninewiki.com/guide/dirt-town-complete-guide/, checked 2026-12-06"
  - tier: "Editorial"
    text: "The role rotation and session planning advice are our synthesis of the community sources, not developer instructions - Dirt Town Wiki editorial"
---

# Dirt Town Multiplayer & Co-op Guide: Roles and Setup

Dirt Town supports up to four players in online co-op, and the mode uses the same contracts as solo play. This guide covers the player cap, the role split that keeps a crew productive, how the pay multiplier rewards a full lobby, and which multiplayer features are not documented yet.

## How Many Players Can Join?

The Steam page lists **Single-player, Multi-player, Co-op, and Online Co-op**, and community documentation puts the online cap at **four players** [Official][Community]. There is no documented split-screen or local co-op mode, and no source checked for this guide describes one. If you want to play together, plan for online.

The store also lists **Steam Cloud** and **Family Sharing**, plus **25 supported languages** [Official]. Steam Cloud is useful for a crew because your progress follows your account rather than one machine, though it does not replace a shared save system.

### Can More Than Four Players Join?

**No — the documented online cap is four players, and no source checked for this guide describes a larger lobby, a server setting, or a mod that raises it.** Steam lists Online Co-op, and community documentation puts the cap at four [Official][Community]. There is no documented dedicated-server option or custom lobby size that would allow a fifth player, and local split-screen is not documented either [Unconfirmed]. If your group is bigger than four, plan to rotate players between sessions — no spectator or queue system is documented. See the [FAQ](/guides/faq) for the same answer in short form.

## What the Store Confirms

Before planning a session, it helps to separate confirmed features from assumptions:

| Feature | Status |
|---|---|
| Single-player | Confirmed [Official] |
| Online co-op | Confirmed [Official] |
| Up to four players | Confirmed [Official][Community] |
| Steam Cloud | Confirmed [Official] |
| Family Sharing | Confirmed [Official] |
| Local split-screen | Not documented |
| Dedicated servers | Not documented |
| Crossplay between platforms | Not documented |

The absence of a line item is not proof that a feature does not exist. It means no official source we checked states it. Treat the bottom three rows as [Unconfirmed] rather than false.

## The Crew Pay Multiplier

Co-op pay scales with the number of players in the world [Community]:

| Players | Multiplier | Effective pay on a 14,750 contract |
|---:|---:|---:|
| 1 | 1.0× | 14,750 |
| 2 | 1.5× | 22,125 |
| 3 | 1.75× | 25,812.5 |
| 4 | 2.0× | 29,500 |
| 5+ | Not documented | Not documented — cap is four [Official][Community] |

The numbers in the right column are simple arithmetic on the documented multiplier, not an in-game tested value. The pattern is the important part: going from one player to two adds 50%, while going from three to four adds only 25%. A duo captures most of the multiplier benefit with the least coordination overhead, and a full crew of four has the highest ceiling but also the most people who can get in each other's way.

The multiplier is described as world pay, so it applies to the shared contract rather than to an individual's private balance. For how contract values are structured, see the [Money Guide](/guides/money-guide).

## The Three-Job Split

Community guidance suggests dividing a four-player crew into three functional roles [Community]:

1. **Excavator operator (one player).** Digs material, loads haulers, and handles precise placement such as boulders or trench work.
2. **Hauler drivers (one or two players).** Move material from the cut to the target or to the load-out. Two haulers keep the excavator from waiting; one hauler is enough if the cycle is short.
3. **Dozer or compactor operator (one player).** Builds roads, maintains the dump area, and compacts surfaces so loaded trucks do not bog down.

The logic behind the split is queue management. An excavator that has to stop digging to drive its own loads loses the most expensive machine's productive time. A hauler that has to stop and push its own stuck truck blocks the route. Assigning the slow, high-value tasks to dedicated players keeps the loop moving.

With fewer than four players, collapse the roles in this order:

- **Three players:** one excavator, one hauler, one dozer/compactor. This is the cleanest split and the one we recommend for a first session.
- **Two players:** one excavator and one hauler, with both players doing dozer work when the road needs it. Accept that compaction will lag.
- **Solo:** you are all three roles. Do the digging first, then haul, then compact in batches rather than switching every load.

This role advice is [Editorial], built on the community split. It is not a developer-prescribed system; the game does not appear to lock players into classes.

## How Co-op Actually Plays

Terrain changes are shared. Craters, track marks, and reshaped ground stay synchronized for everyone in the session [Community]. That has two consequences.

First, **your mistakes are collective.** A trench dug across the haul road slows every player, not just the one who dug it. Call out major terrain changes before you make them, especially near the dump area or the only route between the cut and the target.

Second, **progress compounds.** A road built by one player benefits everyone for the rest of the session. Spending ten minutes on a compacted access road often saves more than ten minutes of stuck-truck recovery later.

The world itself is persistent within the session, and the game autosaves every **five minutes** with **five backups** [Community]. That is frequent enough that a bad decision is rarely catastrophic, but the backups are a safety net, not a strategy.

## Recovering Stuck Vehicles

A stuck hauler is the most common co-op interruption. Community guidance recommends a **towing chain** to recover it rather than resetting the vehicle [Community]. Towing keeps the load and the machine in the world, while a reset can cost you position and momentum.

Practical recovery sequence:

1. **Stop the stuck vehicle from digging deeper.** Spinning the wheels on soft ground usually makes it worse.
2. **Bring a heavier machine around to solid ground.** Do not park the rescue vehicle on the same soft patch.
3. **Attach the towing chain and pull slowly.** A smooth pull beats a running start.
4. **Fix the surface afterward.** If a spot regularly eats trucks, it needs drainage, gravel, or compaction, not another rescue.

Death and respawn have a fee of **100** [Community]. It is minor compared with contract money, but a crew that keeps rolling loaded haulers off embankments will notice it.

## Driving Habits That Save a Crew

NineWiki's community advice translates directly into co-op habits [Community]:

- **Use first or second gear for heavy uphill pushes** and for loaded haulers leaving mud. Horsepower does not help if the wheels are spinning.
- **Compact in two or three overlapping passes.** One pass looks flat but does not carry a loaded truck.
- **Build wide turnaround loops.** A tight turnaround is where a loaded hauler jackknifes.
- **Avoid reversing on soft ground.** If you must reverse, do it slowly and straight; a turn under load is how trucks get stuck.

These are small habits, but in a four-player session they decide whether the crew spends its time moving material or recovering machines. The [Machines Guide](/guides/machines-guide) covers which machine suits which job.

## The Map Editor

The built-in **Map Editor** supports custom terrain, rock deposits, quarry layouts, and motocross arenas [Community]. For a co-op group, this is the feature that extends the game beyond the two shipped maps. A crew can build a quarry layout around the machines it likes, or a motocross arena for vehicle practice.

The sources checked here do not document how maps are shared between players or whether a custom map can be used in an online session. Treat map sharing as [Unconfirmed] and test it with your group before planning a session around it.

## What Is Not Confirmed

Several common multiplayer questions do not have official answers in the sources checked:

- **How to host or join a session.** The store confirms online co-op but does not document the invite or lobby flow. [Unconfirmed]
- **Dedicated servers.** No official mention. The mode appears to be session-based, but this is not stated. [Unconfirmed]
- **Crossplay.** Windows and macOS are both supported, but whether the two can play together is not documented. [Unconfirmed]
- **Mod support.** No Steam Workshop or official mod support is documented. [Unconfirmed]

If any of these matter to your group, verify them in-game or through the official community hub rather than relying on a guide. The [FAQ](/guides/faq) keeps the same distinctions.

## Is Co-op Worth It?

For a physics sandbox, co-op is close to the ideal format. The work naturally divides into dig, haul, and build, and the multiplier rewards a full crew. The main cost is coordination: four players who all want to drive the excavator will be slower than two players with clear jobs.

Our recommendation is to start with two or three players, agree on roles before the first contract, and build one good access road before chasing payouts. Once the crew has a rhythm, add the fourth player. That progression is [Editorial], but it follows directly from how the multiplier and the role split interact.

For the solo opening, see the [Beginner Guide](/guides/beginner-guide). For contract values and what to buy with the crew's money, see the [Money Guide](/guides/money-guide).
