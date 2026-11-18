---
title: "Breathedge 2 Repair and Tool Guide: Crowbar to Twister"
description: "Which Breathedge 2 tool opens which object: crowbar, Twister, cutter and screwdriver mappings from official patches, plus the repair quests and materials."
category: "Tools"
version: "v0.8.11"
updated: "2026-11-18"
keywords: ["breathedge 2 repair tools", "breathedge 2 twister", "breathedge 2 twister upgrade", "breathedge 2 upgrade tools"]
related:
  - crafting-and-upgrades
  - locks-and-door-codes
  - exploration-and-chapters
sources:
  - tier: "Official"
    text: "Train crate, lamp shades, robots and doors can now only be unscrewed with the Twister, not dismantled with the crowbar - Steam patch 0.8.7, https://store.steampowered.com/news/app/2412960/view/1842846814447145, 2026-09-04"
  - tier: "Official"
    text: "Grate now needs the cutter only; train door with the coffinbot and the drillers' round door now need the screwdriver only; Zarya engine ice, taxi complex pump and intercom lock quest fixes - Steam patch 0.8.8, https://store.steampowered.com/news/app/2412960/view/1843481262689645, 2026-09-09"
  - tier: "Official"
    text: "Loudspeaker repair markers fixed and moved to the oxygen terminal - Steam patch 0.8.5, https://store.steampowered.com/news/app/2412960/view/1842212951313108, 2026-09-01"
  - tier: "Official"
    text: "Repairs compete with crafting for the same parts; a repair kit or a conductive object can close a circuit manually; machines are repaired with basic resources - Steam news, https://store.steampowered.com/news/app/2412960/view/1828894815560202, 2026-04-03"
  - tier: "Editorial"
    text: "The troubleshooting order and 'check the tool before the route' advice are our judgment - Breathedge 2 Wiki editorial"
---

# Breathedge 2 Repair and Tool Guide: Crowbar to Twister

Breathedge 2 gates objects behind specific tools, and the official patches have repeatedly moved those gates. A crowbar opens some things, the Twister unscrews others, the cutter handles grates, and the screwdriver handles specific doors. This page lists only mappings a patch note actually states.

## The Confirmed Tools

The official material names four tools outright, plus a repair kit and healing items.

| Tool | Confirmed use | Source |
|---|---|---|
| Crowbar | The starter tool example in the DIY design post; used to break and dismantle objects before patch 0.8.7 narrowed several of them | April 2026 design post; patches 0.8.7 and 0.8.8 |
| Twister | Unscrews the train crate, lamp shades, robots and doors | Patch 0.8.7, 4 September 2026 |
| Cutter | Cuts the grate that the crowbar used to break | Patch 0.8.8, 9 September 2026 |
| Screwdriver | Opens the train door with the Coffinbot and the drillers' round door | Patch 0.8.8, 9 September 2026 |
| Repair kit | Referenced as the item you want on hand when a cable is torn and sparking | April 2026 design post |

Two important caveats. First, this is not the full tool list; it is the set the patch notes happen to name. Second, "dismantle" and "open" are different actions: patch 0.8.7 moved dismantling of doors onto the Twister, while patch 0.8.8 moved opening specific doors onto the screwdriver. A door you cannot open and a door you cannot scrap are two different problems.

## Why the Mappings Changed

The tool changes came one week apart and they matter if you are following a launch-week video.

Patch 0.8.7 states: "The train crate, lamp shades, robots and doors could be dismantled with the crowbar — these objects can now only be unscrewed with the Twister."

Patch 0.8.8 states: "The grate inside the Pornhubble could be broken with the crowbar — now only the cutter works", and "The train door with the coffinbot and the drillers' round door could be opened with the crowbar — now only the screwdriver works."

So if a guide from early September tells you to hit something with the crowbar and nothing happens, the guide is out of date, not your game. Check the tool first.

## Object-by-Object Repair Table

The table below collects every object the official patch notes connect to a repair or tool action. It is deliberately limited to what is stated.

| Object | What official notes say | Patch |
|---|---|---|
| Station roof loudspeaker | Repair quest; markers fixed and moved to the oxygen terminal | 0.8.5 |
| Zarya engines | Break the ice off, then use the starter handle | 0.8.8 |
| Station door | Breaking the ice did not always advance the quest; fixed | 0.8.6 |
| 10g antenna | Petals count at 80% opened; hinge requires listed resources | 0.8.11 |
| Hatch battery | Quest no longer requires breaking ice if the battery was found elsewhere; any battery works | 0.8.6 |
| Intercom lock | Knock the lock off; the roof-battery stage now triggers | 0.8.8 |
| Taxi complex pump | Knocking the ice off now reliably starts it | 0.8.8 |
| Train crate | Only the Twister unscrews it | 0.8.7 |
| Lamp shades | Only the Twister unscrews them | 0.8.7 |
| Robots | Only the Twister unscrews them | 0.8.7 |
| Grate | Only the cutter works | 0.8.8 |
| Train door with Coffinbot | Only the screwdriver opens it | 0.8.8 |
| Drillers' round door | Only the screwdriver opens it | 0.8.8 |

If an object is not in this table, we have not found an official statement about it. That is not a claim that no tool works; it is a claim that we will not guess.

## The Repair Kit and the Improvised Fix

The April design post describes a situation worth internalizing: you find a torn, sparking cable and have no repair kit. The suggested answer is to look for something conductive, such as an empty metal barrel, and close the circuit manually.

That is the design philosophy in one example. Repairs are not a resource tax you pay through a menu; they are a physical problem with more than one solution. The same post says machines can be repaired with basic resources and then upgraded with DIY modules.

Patch 0.8.6 fixed a quest rule that had the same spirit: the hatch battery quest used to require breaking ice even if you had already found a battery elsewhere. Now any battery from any location works. The game is slowly learning to accept alternative solutions.

## Repair Materials Compete With Crafting

The April post says the same category of DIY item is used across devices and for repairing world objects, and that you will sometimes have to choose between crafting gear, building a weapon, or fixing something important.

Patch 0.8.11 fixed the display of resources required to repair the 10g antenna hinge, which confirms that world repairs consume named resources rather than a generic currency.

Practical rule: before you spend a rare part on a module, check whether an active quest is waiting on a repair that needs the same category. The game will not warn you. The [crafting and DIY guide](/guides/crafting-and-upgrades) covers how module durability interacts with that choice.

## Repair-Related Quest Bugs Worth Knowing

Early Access means some repair quests could break. These are the ones official patches fixed, which also tells you what the intended behavior is.

- **Antenna progress.** Knocking ice off the 10g antenna very quickly sometimes did not count and blocked progression (fixed 0.8.6). The petals now count at 80% opened (0.8.11).
- **Engine explosion timing.** Flying far away from the engine right as it exploded did not count toward the quest (fixed 0.8.11).
- **Wires at the station.** An issue with the wire-plugging quest was fixed in 0.8.11.
- **Taxi inspection.** The quest could be completed by opening and closing the same element repeatedly (fixed 0.8.11). If a guide describes that trick, it is describing an exploit.
- **Loudspeaker markers.** Markers were wrong and moved to the oxygen terminal (fixed 0.8.5).

If you hit a repair step that will not advance, check the patch number in your build before you assume the quest is broken. Several of the known blockers are already fixed.

## Doors, Save States, and Getting Stuck

Repair work happens near doors, and doors have their own history. Patch 0.8.7 reworked door open and close logic because doors could close on the character and trap them. Patch 0.8.8 fixed getting stuck near the Police sign, and patch 0.8.10 fixed getting stuck in the Station Caretaker, in an antenna installation, and in a niche inside a taxi.

There is also a save-related trap that is now fixed: saving at the very end of the shuttle flight, before the character got up from the couch, produced a save that broke the game. Saving is now only available after fully exiting the flight scene.

## A Troubleshooting Order That Works

When something will not open or will not advance, work through this order. It is editorial, but every step is grounded in a documented mechanic. There is a parallel checklist for locks and containers on the [locks and door codes page](/guides/locks-and-door-codes).

1. **Check the tool.** After patches 0.8.7 and 0.8.8, several objects changed tools. Try the Twister, cutter and screwdriver before assuming a bug.
2. **Check whether the action is open or dismantle.** A door may be openable with one tool and scrap-able with another.
3. **Check the stage condition.** The antenna counts petals at 80%, and the hatch accepts any battery. Partial progress may be enough.
4. **Check for a physical alternative.** The design post's conductive-barrel example is the model: the game often accepts a workaround.
5. **Check the build number.** If you are on a build older than 0.8.11, several known blockers are still live.
6. **Report it.** The in-game bug report tool is under Esc, and you can attach a save file.

## What We Could Not Confirm

There is no official complete list of objects and tools. The patch notes name a subset, and that subset is what this page covers. We also have no official crafting recipe list, no repair cost table, and no confirmation of how many tools exist beyond the four named here.

If your problem is a locked container rather than a broken machine, the [door codes and lockers page](/guides/locks-and-door-codes) covers what is and is not confirmed about codes. If the problem is the upgrade attached to the tool, read the [crafting guide](/guides/crafting-and-upgrades), and for a tour of the places these repairs live in, see the [exploration guide](/guides/exploration-and-chapters).
