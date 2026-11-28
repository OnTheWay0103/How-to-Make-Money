---
title: "Main Sequence Factory Layout: Conveyors and Throughput"
description: "Main Sequence factory layout guide: how belts, splitters and machine groups fit together, and how to measure your own throughput instead of copying ratios."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "main sequence best layout"
  - "main sequence game best layout"
  - "main sequence factory"
  - "main sequence conveyor"
  - "main sequence automation"
related:
  - beginner-guide
  - research-guide
  - station-building
  - ship-building
  - co-op-multiplayer
sources:
  - tier: "Official"
    text: "Steam store page (app 2487190), fetched 2026-11-29: build machines, connect them with conveyor belts, plan production lines to keep everything flowing at full efficiency, and extend the same logic to automated supply routes between stations."
  - tier: "Official"
    text: "Steam announcement 'Introducing Main Sequence' (2025-08-12), fetched 2026-11-29: machines automate refining and crafting, stations must be expanded to fit more machines, and logistics must be solved so every item reaches where it is needed; power gates machines and mining drone bays."
  - tier: "Official"
    text: "Steam patch notes Playtest 2 Patch 1 (2026-09-14) and 0.1.0.109 (2026-11-17), fetched 2026-11-29: the Splitter Mk. 1 is configurable, assembler item filters exist, machine outputs can be disabled, and alternate recipes appear in the Assembler and Advanced Assembler."
  - tier: "Official"
    text: "Steam patch note 0.1.0.111 (2026-11-20), fetched 2026-11-29: conveyor belt performance was improved and belts were made to update in a deterministic order to stop desyncs."
  - tier: "Editorial"
    text: "The layout patterns, measurement method and troubleshooting table are our recommendations. The game has not published belt speeds, machine cycle times or recipe ratios, so this page deliberately contains no invented figures."
---

# Main Sequence Factory Layout: Conveyors and Throughput

Main Sequence does not publish belt speeds, machine cycle times or recipe ratios. That single fact should shape every layout decision you make. This guide covers what the game does document about machines and belts, how to measure throughput yourself, and which layout patterns hold up when a station grows.

## What the Game Actually Documents

The official store page describes the factory layer in one sentence: build machines, connect them with conveyor belts, and plan production lines to keep everything flowing at full efficiency. The same logic extends across systems through automated supply routes between stations, with a fleet keeping everything provisioned.

The developer's introduction adds the constraints. Machines automate refining and crafting. Stations have to be expanded to fit more machines, and you must solve logistics so every item ends up where it needs to be. Power gates both machines and mining drone bays.

The patch notes fill in specific parts that matter for layout:

- The **Splitter Mk. 1** is configurable, according to the September 2026 playtest patch notes.
- Assemblers have **item filters**, and machine outputs can be disabled.
- **Alternate recipes** exist and appear in the Assembler and Advanced Assembler.
- **Elevators** exist as a 2x2 multi-floor module, based on elevator fixes in the 0.1.0.112 notes.
- **Docks** and **drone bays** have item filters, based on the October 2026 hotfix.

What is not documented is equally important. There is no published belt rate, no published splitter ratio, no published machine speed, and no published recipe table. Any number you see in a video or another guide is version-specific at best.

## Why Other Games' Ratios Do Not Transfer

Satisfactory, Factorio and Dyson Sphere Program are the games the store page lists as references, and all three have well-known ratio tables. None of those tables describe Main Sequence. The machines are different, the recipes are different, and the game is in Early Access, where values change between patches.

Copying a 3-to-2 machine ratio from another game produces a line that looks planned but is actually guessed. The honest approach is to measure the line you built, in the version you are playing.

## How to Measure Throughput Yourself

You do not need datamining. You need a fixed observation window and one change at a time. The method below is our editorial recommendation, not an in-game tutorial.

1. **Pick a clean window.** Choose a stretch of belt between two machines with no manual insertions. Counting a line that you are also hand-feeding tells you nothing.
2. **Count inputs and outputs over the same period.** Use a fixed time window and count items entering the first machine and items leaving the last. If you cannot count exactly, count a full belt segment and note the item spacing.
3. **Compare the two ends.** A line that receives more than it outputs has a downstream bottleneck. A line that outputs less than its machines can consume has an upstream supply problem.
4. **Change one variable.** Add one machine, change one splitter configuration, or extend one belt. Then repeat the same measurement.
5. **Write the result down.** Keep a note per line with the version number. When a patch lands, your old measurement is a hypothesis, not a fact.

| Metric to record | How to observe it | Why it matters |
|---|---|---|
| Input rate | Items entering the first machine in a fixed window | Shows whether supply matches demand |
| Output rate | Items leaving the final machine in the same window | Shows the real line capacity |
| Queue behaviour | Whether items back up before a machine or after it | Locates the bottleneck |
| Power draw | Station power balance while the line runs | A starved line can be a power problem |
| Version | Current patch number | Makes old measurements comparable |

## Three Layout Patterns That Hold Up

There is no single correct factory shape. These three patterns are editorial recommendations built on the documented machine-and-belt system.

| Pattern | How it works | Best for | Trade-off |
|---|---|---|---|
| Linear bus | One main belt with branches feeding machine groups | Early stations with a few recipes | Easy to read, but the bus becomes a bottleneck as branches multiply |
| Dedicated cell | A closed loop of machines producing one item, with its own input and output | Complex recipes and research inputs | Efficient and easy to measure, but needs more belts and space |
| Satellite outpost | A separate station or sector focused on one resource, connected by supply routes | Ore processing and bulk materials | Uses the documented inter-station logistics, but adds fleet and defence overhead |

For a first station, the linear bus is the easiest to debug. For research inputs, a dedicated cell is usually worth the extra belts because it isolates the lab from construction demand. Satellite outposts become attractive once you have the Slipstream Drive and can move between sectors.

## Splitters, Filters and Disabled Outputs

The Splitter Mk. 1 is configurable, and assemblers accept item filters. Those two facts are enough to build sorted lines without inventing new mechanics.

A practical use is to keep one output lane reserved for a priority consumer. Configure the splitter so the priority lane receives what it needs, and let the rest continue to storage or the next machine. If a machine's output is not needed, disable that output instead of letting it back up into the line; the patch notes confirm outputs can be disabled and were fixed to stay disabled after adjacent belts were rebuilt.

Item filters also help with mixed belts. If a belt carries more than one item type, filters at the destination stop the wrong item from entering a machine. This is slower than dedicated belts but saves space in tight stations.

## Power and Space Planning

Power is the constraint that turns a clever layout into a stopped one. The developer's introduction says machines and drone bays need enough power, and multiple patch notes fix machines that kept running while a station was depowered. Two planning rules follow:

- **Keep power headroom.** Do not run the station at 100 percent of generation. Leave room for a new machine or a drone bay without a brownout.
- **Separate power modules from production blocks.** When a line stops, you want to see the power state immediately, not dig through a wall of machines.

Space planning matters just as much. Leave gaps between machine groups, keep belt runs short and visible, and reserve a column for vertical expansion. Elevators are documented as multi-floor modules, which means vertical growth is a real option when the floor plan fills up.

## Scaling Beyond One Station

The store page describes automated supply routes between stations and a fleet that keeps everything provisioned. That is the game's answer to a factory that outgrows one floor plan: move bulk production to a dedicated station or sector, then connect it with logistics rather than one enormous belt.

Before you build the second station, make sure the first one is measurable. A station you cannot diagnose will not become easier to diagnose when it is one of five. The [station building guide](/guides/station-building) covers module choices, and the [research guide](/guides/research-guide) explains which unlocks gate the logistics modules. A hauler designed for cargo, covered in the [ship building guide](/guides/ship-building), is what turns a supply route from a plan into a working line.

## Troubleshooting Table

| Symptom | Likely cause | First check |
|---|---|---|
| Machines idle with full input | Downstream belt or machine is blocked | Look for a backed-up output |
| Belt empty at the far end | Upstream supply or splitter routing | Count items entering the line |
| Line runs, then stops in bursts | Buffer too small or supply intermittent | Watch the input queue over time |
| Whole station slows at once | Power deficit | Check station power balance |
| Items entering the wrong machine | Mixed belt without filters | Add item filters at the destination |
| Line behaves differently after a patch | Recipe or machine values changed | Re-measure; do not trust old ratios |

## Layout Checklist

- [ ] Measure one line before expanding the station
- [ ] Record input rate, output rate and the current patch number
- [ ] Leave power headroom for the next machine
- [ ] Keep at least one gap between machine groups
- [ ] Use the Splitter Mk. 1 configuration instead of guessing a split
- [ ] Add item filters wherever belts carry mixed items
- [ ] Disable unused machine outputs rather than letting them back up
- [ ] Reserve space for vertical expansion with elevators
- [ ] Move bulk production to a satellite station once the main floor is full

The factory in Main Sequence rewards measurement more than memorisation. Build a line you can observe, change one thing at a time, and write down what happened. That habit survives every Early Access patch; a copied ratio table does not.
