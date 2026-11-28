---
title: "Main Sequence Station Building Guide: Power and Modules"
description: "Main Sequence station building guide: module choices, power planning, docks, drone bays, elevators and defence, plus what the game says about moving a station."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "main sequence how to move station"
  - "main sequence station"
  - "main sequence station building"
  - "main sequence base building"
  - "main sequence station modules"
related:
  - beginner-guide
  - research-guide
  - conveyor-throughput-factory-ratios
  - ship-building
  - co-op-multiplayer
sources:
  - tier: "Official"
    text: "Steam store page (app 2487190), fetched 2026-11-29: build a space station as a permanent base of operations, expand and automate it, and design stations module by module."
  - tier: "Official"
    text: "Steam announcement 'Introducing Main Sequence' (2025-08-12), fetched 2026-11-29: the Command module edits the station in the Designer, machines automate refining and crafting, stations must be expanded for more machines, and power gates machines and mining drone bays."
  - tier: "Official"
    text: "Steam patch notes Playtest 2 Patch 3 (2026-09-17), fetched 2026-11-29: Station Plasma Turret cost changed from 10 Lightweight Frames to 10 Capacitors, Container cost changed from 5 Titanium Plates to 2 Lightweight Frames, and Shipyard Core fixes."
  - tier: "Official"
    text: "Steam patch notes 0.1.0.112 (2026-11-24) and 0.1.0.109 (2026-11-17), fetched 2026-11-29: Elevator 2x2 fixes, bottom station turret tracking, relic ships attacking abandoned docks, and station health being reset from 0 when loading."
  - tier: "Official"
    text: "Steam announcement 'Playtest Week' (2026-09-09), fetched 2026-11-29: abandoned stations can be discovered and a Trading Outpost unlocks blueprints and modules."
  - tier: "Editorial"
    text: "The build order, layout advice and station relocation workaround are our recommendations. The official material does not describe a station relocation feature."
---

# Main Sequence Station Building Guide: Power and Modules

A station is your permanent base in Main Sequence, and the store page is explicit about why it matters: it is where you expand and automate production. You edit it through the Designer from the Command module. This guide covers a sensible build order, the documented modules, power planning, and the question every new commander asks: can you move a station?

## What a Station Is For

The opening loop ends at a station. You start with a mining ship in an asteroid belt, scan and refine ore, and then build a space station as a permanent base of operations. Once the station exists, the game shifts from flying to building: machines, belts, power, research and defence.

That makes the first station a decision point. A station built as a mining outpost and a station built as a research hub need different modules and different power budgets. The developer's introduction says stations must be expanded to fit more machines and that logistics must be solved so every item reaches where it is needed, so the first layout should assume growth rather than try to finish everything at once.

## A Sensible Build Order

The game does not prescribe a build order. This one is our recommendation, based on the documented constraints.

1. **Power generation.** Machines and mining drone bays need enough power; a station without headroom cannot grow.
2. **Command module.** The Command module is the documented entry point for editing the station in the Designer.
3. **One production machine and a belt.** Prove the machine-to-belt loop before adding more.
4. **A Science Lab.** Research is the progression spine, and the lab is fed by manufactured items.
5. **Storage.** Containers absorb bursts and make bottlenecks visible.
6. **Docks and drone bays.** Docks let you edit docked ships; drone bays automate mining.
7. **Defence.** Turrets and shields come before the first serious attack wave, not after.

| Build stage | Module examples | Documented reason |
|---|---|---|
| Power | Reactor and power modules | Machines and drone bays require enough power |
| Command | Command module | Designer access for the station |
| Production | Refinery, Assembler, Advanced Assembler | Machines automate refining and crafting |
| Research | Science Labs | Manufactured items convert into research |
| Storage | Container | Container cost changed in a September 2026 patch |
| Mobility | Dock, Shipyard module | Shipyard edits a docked ship |
| Mining | Mining drone bay | Second documented mining route |
| Vertical | Elevator 2x2 | Multi-floor module referenced in patch notes |
| Defence | Station Plasma Turret, Shield Generator Mk. 1 | Station health and turret tracking are patched systems |

Module costs are not fixed. The September 2026 patch changed the Station Plasma Turret from 10 Lightweight Frames to 10 Capacitors and the Container from 5 Titanium Plates to 2 Lightweight Frames. Check current costs in game rather than trusting an old build video.

## Power Planning

Power is the most common silent failure in a station. The developer's introduction says machines and mining drone bays run only with enough power, and the patch notes repeatedly fix machines that kept working or animating while a station was depowered.

Three habits prevent most power problems:

- **Keep a visible margin.** If the station is at its generation limit, the next machine causes a brownout.
- **Group power modules.** When something stops, you want to read the power state without dismantling the factory.
- **Add drone bays after power, not before.** Drone bays automate mining, but they also add load. A station that cannot power its machines cannot power its drones.

## Expanding in Place

The station grows through the Designer, not through a separate build menu. The Command module is the documented access point. Expansion is limited by floor space, power and module unlocks, which is why the layout should leave gaps.

Elevators are the vertical answer. Patch 0.1.0.112 fixed ghost elevators when disassembling an Elevator 2x2 and duplicate elevator floors when adding and removing elevators from the same column. Those fixes confirm that elevators stack into floors and that the game supports vertical station growth.

A practical expansion pattern is to keep production on one floor and power, storage and defence on another. That separation makes each floor easier to diagnose and gives you room to add a machine group without rebuilding the whole station.

## Can You Move a Station?

The official material we reviewed does not describe a station relocation or "move station" action. We are marking it `[Unconfirmed]` rather than inventing a menu path.

What is documented is expansion in place and the existence of multiple stations. The store page describes automated supply routes between stations and a fleet keeping everything provisioned. The playtest announcement describes abandoned stations and a Trading Outpost elsewhere in the system.

If you want production somewhere else, the documented path is to build another station and connect it with logistics, not to drag the first one. That is slower, but it is the only path the official sources support. Treat any claim that a station can be packed up and moved as unverified until a patch note says otherwise.

## Docks, Drone Bays and Ship Access

Docks are more than parking. The Shipyard module is where you edit a docked ship in the Designer, so a station without a dock limits your ship work. The October 2026 hotfix also fixed the "No item" filter not being selectable in docks and drone bays, which confirms both have item filters.

Drone bays are the second documented mining route. Patch 0.1.0.112 changed how mining drone bays cache nearby resources and added desync checks for mining drones, so their behaviour is still being tuned. Build them where the station can support the power draw and where the cached resources are actually useful.

## Defence and Station Health

Stations can be damaged. Patch 0.1.0.109 fixed station health being reset from 0 when loading a game, which only makes sense if stations have a health value that can reach 0. The store page's alien defence network is the reason.

Defence modules named in the official material include the Station Plasma Turret and the Shield Generator Mk. 1. Patch 0.1.0.112 fixed bottom station turrets not tracking enemies correctly, which suggests turret placement affects coverage. Our recommendation is to spread turrets rather than stack them on one face, and to keep a shield module near the part of the station you can least afford to lose.

## Abandoned Stations and the Trading Outpost

Exploration is not only about ore. The September 2026 playtest announcement says you can discover abandoned stations and visit a Trading Outpost to unlock new blueprints and modules. Patch 0.1.0.112 also fixed relic ships attacking abandoned docks, which confirms abandoned structures exist in the world.

For a station builder, the outpost is the interesting one. Blueprints and modules bought there expand what you can place, so a trip to the outpost can be worth more than another ore run. Treat abandoned stations as exploration targets, not as free bases; the official material does not say they can be claimed.

## Common Station Building Mistakes

1. **Building machines before power.** The station looks complete and produces nothing.
2. **Filling every gap.** Expansion needs space; a dense first layout has to be torn down later.
3. **Skipping the dock.** Without a dock and Shipyard module, ship editing is limited.
4. **Adding drone bays without power headroom.** Mining automation causes a station-wide brownout.
5. **Ignoring defence until an attack wave arrives.** Station health is a real value, and turrets need placement thought.
6. **Believing a station can be moved.** No official relocation feature is documented.

## Station Checklist

- [ ] Confirm power generation before placing production machines
- [ ] Place the Command module and learn the Designer entry point
- [ ] Build one machine and one belt before scaling
- [ ] Add a Science Lab and keep it fed
- [ ] Add a dock and Shipyard module for ship work
- [ ] Leave space for a second production floor
- [ ] Place turrets with coverage in mind, not in one stack
- [ ] Visit a Trading Outpost for new blueprints and modules
- [ ] Build a second station instead of trying to move the first

Stations and ships share the same Designer, so the [ship building guide](/guides/ship-building) explains the module logic from the other side. For the production layer inside the station, read the [factory layout guide](/guides/conveyor-throughput-factory-ratios). The [research guide](/guides/research-guide) explains which unlocks add the modules this page references, from the Science Lab to the Shield Generator Mk. 1.
