---
title: "Defilade Trenches and Buildings Guide: Cover and Defences"
description: "Defilade trenches, buildings and cover: how trench networks and defences work, how to clear buildings floor by floor, and what the soldier AI actually checks."
category: "Mechanics"
version: "Early Access v0.1.281 + AI updated 2026-12-29"
updated: "2026-12-31"
date: "2026-12-31"
keywords:
  - defilade trenches
  - defilade trench
  - defilade building
  - defilade cover
  - defilade sandbox
  - defilade defenses
  - defilade defenses guide
  - defilade trench warfare
related:
  - defilade-beginner-guide
  - defilade-soldier-ai-guide
  - defilade-game-modes-and-factions
  - defilade-air-and-vehicles-guide
  - defilade-patch-notes-and-roadmap
  - defilade-release-date-price-and-platforms-faq
sources:
  - tier: "Official"
    title: "Steam store page — Defilade (trench system, defences, buildings)"
    url: "https://store.steampowered.com/app/5246700/Defilade/"
    date: "2026-12-31"
    text: "Almost every single object, vehicle even trees standing or blown off, gets used as cover. They heal, plan rescues, execute deep trench warfare, garrison buildings and roof tops, fight in tunnel systems and medic teams even use stretchers to pick wounded up from the battlefield. Building complex trench systems anyway you want! With additional defenses like: Mines, Barbwire, Tank traps, Machine gun nests, tank trenches, trench bunkers, netting to protect from FPV drone strikes."
  - tier: "Official"
    title: "Steam News — Defilade Early Access Is Finally Here! (December 15, 2026) — TRENCHES section"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-15 (published); 2026-12-31 (re-read via Steam News API)"
    text: "trenches look completely different, curved walls with a lip of earth, rough timber, plank floors and sandbags along the edge, and big shells and bombs now batter them and cave them in, so a carpet bomb run down a trench line can bring most of it down. machine guns on a trench dig their own pit with real sandbags round the gun, and the blast wall is new, you drag it out in a line and can stack it two high. hold CTRL with a unit picked to see exactly what it can see. a house coming down blows smoke out of its walls floor by floor as it falls."
  - tier: "Official"
    title: "Steam News — AI Soldier Logic & Balances Update! (December 29, 2026) — Buildings section"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-29 (published); 2026-12-31 (re-read via Steam News API)"
    text: "Soldiers in a trench, in a house or on a roof stay there when you order them to shoot somebody they can already hit. Soldiers you send into a building now go through all of it, floor by floor, up to the roof, until nobody is left. The whole squad goes in. CLEAR BUILDING, the button, clears the whole building too. Soldiers going out onto a roof now gather under its door, go out together, and throw their grenades first. When the first soldiers of a HOUSE ASSAULT are hit, the rest of the squad goes in. In the sandbox, buildings now open up and show the inside for the side you are giving orders to. It is still a hard fight. One squad against a building full of enemies often loses, so bring more."
  - tier: "Official"
    title: "Steam News — Defilade Ancient Desert Ruins Map (December 28, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-28 (published); 2026-12-31 (re-read via Steam News API)"
    text: "The desert is a whole new map now, in SKIRMISH and in FRONTLINES, in single player and in multiplayer. There are real mountains, valleys, passes and dry rivers now. Most of these maps have two mountains with old halls inside them. Soldiers and tanks can fight right through them. Bombs, missiles and shells do not get through the rock, but FPV drones can fly in. In a skirmish, one of the flags is inside a mountain. You can build bases, barracks and factories on top of the hills. There are old mud houses, castles and a broken city wall. You can go into them and up on the roofs, and they break. Now and then a sandstorm rolls over the new desert as a wall of dust... Nobody can see inside the storm. Soldiers, vehicles, aircraft and drones on both sides are blind until the worst of it has passed. You can no longer dig a trench in water."
  - tier: "Official"
    title: "Steam News — Patch Fixes + Quick Match + Ambulance Medics + Pop Smoke: v0.1.247 (December 17, 2026) and Defilade Demo | 200K Wishlists (October 22, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-17 / 2026-10-22 (published); 2026-12-31 (re-read via Steam News API)"
    text: "vehicles now fire real smoke grenades out of their launchers. two go up, burst in front of the vehicle and leave a screen between it and the enemy... the smoke is grainy and you can just see through it at the edges... it hides the vehicle from ATGM teams and rocket men. Draw tank traps and barbed wire like you draw a trench. Camo nets hide your men from drones. Dig your tank in so only the turret shows. Bunkers, and machine guns on the trench edge."
  - tier: "Community"
    title: "Steam Community discussions (using trenches, assault trench order)"
    url: "https://steamcommunity.com/app/5246700/discussions/"
    date: "2026-12-31"
    text: "I clear out a piece of trenches, I do heavy suppressive fire, I drop off troops, order them to enter the trench, half the time some of them refuse to do so and get hit. I've had some success using the assault trench order instead of just right clicking. Pulled up with a Bradley, disembark, give the order, the guys start raining grenades on the opposition, and jumped in the trench. If you just right click them they will essentially go there and die trying. You need to either select auto first and then give the order so they pick the assault type themselves, or you need to select the trench assault."
---

# Defilade Trenches and Buildings Guide: Cover and Defences

Trench networks, multi-storey buildings and a cover system that checks whether a soldier is hidden and whether he can see are the heart of Defilade. This guide explains what the official patch notes say about each defensive tool, how clearing a building works after the December 29, 2026 update, and why a plain right-click into a trench often ends badly.

## Why do trenches matter in Defilade?

The store page promises "Building complex trench systems anyway you want!" with "Mines, Barbwire, Tank traps, Machine gun nests, tank trenches, trench bunkers, netting to protect from FPV drone strikes" ([Official]). The December 15 post redescribed trenches as "curved walls with a lip of earth, rough timber, plank floors and sandbags along the edge" ([Official]).

A trench is more than cover. In the December 17 patch a right-click beside a trench "now sends your squad into it, and several squads share the trench" ([Official]), and in the December 26 patch "Soldiers now dig a trench forward from inside it when the enemy is near. They no longer climb out into the fire" ([Official]). Trenches can also be destroyed: "big shells and bombs now batter them and cave them in, so a carpet bomb run down a trench line can bring most of it down" ([Official], December 15).

## Which defensive structures and tools exist?

Defensive items named in official text. Stats and costs are not published outside the in-game wiki, so any number here comes from the patch note that named it.

| Defence / tool | What the official text says | Source |
|---|---|---|
| Trench | Curved walls, timber, sandbags; can be caved in by shells and bombs | December 15, 2026 |
| Trench bunker | Listed in the store page defence list | Store page |
| Tank trench | Listed on store page; tanks "drive around and straight in" from the front | Store page; December 25 |
| Machine gun nest | "machine guns on a trench dig their own pit with real sandbags round the gun" | December 15, 2026 |
| Blast wall | "you drag it out in a line and can stack it two high" | December 15, 2026 |
| Mines | Listed on store page; "mine drop" B-52 line is a separate ability | Store page; December 15 |
| Barbwire | "Draw tank traps and barbed wire like you draw a trench" | October 22, 2026 |
| Tank traps | Same quote; "hesco, fob walls, wire and tank traps still stop men on foot" | October 22; December 21 |
| Camo net | "Camo nets hide your men from drones"; store page "netting to protect from FPV drone strikes" | October 22, 2026 |
| Hesco / FOB walls | "hesco, fob walls, wire and tank traps still stop men on foot, that is what they are built for" | December 21, 2026 |
| HQ C-RAM | "a C-RAM on every HQ that shoots down rockets, shells, bombs and drones" | December 15, 2026 |
| Smoke (pop smoke) | "vehicles now fire real smoke grenades out of their launchers... it hides the vehicle from ATGM teams and rocket men" | December 17, 2026 |

An armoured vehicle can also be **dug in**: "Dig your tank in so only the turret shows" ([Official], October 22). A tank in its tank trench "can now be repaired and get a new driver" ([Official], December 26).

## How do you clear a building?

Clearing a building is the biggest thing that changed on December 29, 2026. The official update says ([Official]):

- "Soldiers you send into a building now go through all of it, floor by floor, up to the roof, until nobody is left. The whole squad goes in."
- "CLEAR BUILDING, the button, clears the whole building too. Before, the squad stopped on the lowest floor."
- "They go straight up through floors where nobody is."
- "Soldiers going out onto a roof now gather under its door, go out together, and throw their grenades first."
- "When the first soldiers of a HOUSE ASSAULT are hit, the rest of the squad goes in."
- "It is still a hard fight. One squad against a building full of enemies often loses, so bring more."

The **CLEAR BUILDING** button is the standing order for a full sweep. **HOUSE ASSAULT** is a separate assault order that used to abort when the first soldier was hit; it now continues. Roofs are "a held roof still costs men" — the update explicitly warns that taking a roof is expensive.

Player feedback from before December 29 is mostly about the old behaviour: a 20-hour reviewer complains that "Your soldiers forget what trenches are for sooo they stay out in the open" ([Community]). Treat pre-December 29 complaints as describing an older build.

### How do buildings work as cover?

The official Dev Disclaimer explains the design: "every single building, every floor and every room can be accessed" and soldiers "only know what they or their squad spotted or heard" ([Official]). Buildings are also destructible: "a house coming down blows smoke out of its walls floor by floor as it falls" ([Official], December 15), and "old mud houses, castles and a broken city wall... they break" ([Official], December 28).

In **Sandbox**, after December 29, "buildings now open up and show the inside for the side you are giving orders to" ([Official]) — useful for practising a building clear.

### What about tunnels?

The Rebels dig **tunnel networks** (store page) and, as of December 21, can dig a **tunnel barracks into a tunnel wall** that "trains squads 4 times slower than one up top, and they come out underground" ([Official]). The December 28 desert update: "You can no longer dig a trench in water."

## How does the cover system decide a shot?

The developer's pinned thread says a single soldier "can evaluate 26 different cover positions, checking whether he's hidden when crouching and whether he can see the enemy when peeking out" ([Official]). Cover includes "almost every single object, vehicle even trees standing or blown off" (store page) and moving vehicles are recalculated as cover ([Official]).

What that means in play:

- **Hide or peek is a position check, not a line rule.** A soldier behind a wall can be hidden when crouching and visible when he rises to shoot.
- **Line of sight is physical.** The 100v100 test counted "20,669 checks to determine whether something was physically blocking a line through the environment" ([Official]).
- **Your view and their view are different.** "Hold CTRL with a unit picked to see exactly what it can see" ([Official], December 15).
- **Invisible = lost.** "Stay out of sight long enough and they lose you" ([Official]).

## How do trenches and defences interact with smoke and weather?

- **Smoke:** vehicles fire "real smoke grenades out of their launchers"; smoke "hides the vehicle from ATGM teams and rocket men" and "in co-op your friend sees the same smoke" ([Official], December 17).
- **Sandstorm:** on the new desert map, "Nobody can see inside the storm. Soldiers, vehicles, aircraft and drones on both sides are blind until the worst of it has passed. The storm covers the rivers too, and it swallows smoke, fire and explosions as it rolls over them" ([Official], December 28).
- **Night:** the map generator has "DUSK carries a FRONTLINES war on into the night" as a time-of-day option ([Official], December 15).
- **Walls stop people, not shells:** "hesco, fob walls, wire and tank traps still stop men on foot" ([Official]).
- **Facing:** "an outpost, bunker or machine gun you place with a quick click now faces the enemy" ([Official], December 26).

## Why do my soldiers refuse to enter the trench?

Community players reported a recurring problem: "I order them to enter the trench, half the time some of them refuse to do so and get hit... now I tell them to move up the trench network towards where there are still enemies. Oh look half of them immediately jump out and get murdered" ([Community]). Replies suggest two fixes:

- **Use the assault trench drill, not a plain right-click** ([Community]).
- **Pick the drill first, then the order**: "select auto first and then give the order so they pick the assault type themselves, or select the trench assault" ([Community]).

The official Dev Disclaimer supports this: "The default is more of a 'follow orders even if I die', the rest are based on real world military drills" ([Official]).

## How do you use the new desert map's terrain?

The December 28 **Ancient Desert Ruins Map** update replaces the flat sand in Skirmish and Frontlines with "real mountains, valleys, passes and dry rivers" ([Official]). Useful notes for trench players:

- Most maps "have two mountains with old halls inside them. Soldiers and tanks can fight right through them. Bombs, missiles and shells do not get through the rock, but FPV drones can fly in."
- "In a skirmish, one of the flags is inside a mountain."
- "You can build bases, barracks and factories on top of the hills."
- "There are oases, a river and water wheels."
- "Graphics cards with 4 GB of memory or less keep the old desert. So do Macs with 8 GB and very old graphics cards."

## Quick checklist for your first trench line

1. Pick a line the enemy has to cross — a trench "caves in" from big shells and bombs ([Official]).
2. Put a **machine gun nest** on the line and a **tank trench** behind it ([Official], store page).
3. Add **barbed wire and tank traps** in front ("draw... like you draw a trench") ([Official], October 22).
4. Put a **camouflage net** over the trench to hide the men from drones ([Official], October 22).
5. Build a **bunker** on the trench so it faces the same way as the trench ([Official], December 26).
6. Keep the **C-RAM** on the HQ alive; it shoots down rockets, shells, bombs and drones ([Official], December 15).
7. For attacks, use **assault trench** or **HOUSE ASSAULT** and bring more than one squad ([Official]; [Community]).

See the [soldier AI guide](/guides/defilade-soldier-ai-guide) for how the cover checks work in detail, the [air and vehicles guide](/guides/defilade-air-and-vehicles-guide) for what the drones and artillery do to trenches, and the [beginner guide](/guides/defilade-beginner-guide) for your first skirmish.
