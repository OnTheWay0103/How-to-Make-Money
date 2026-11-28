---
title: "Main Sequence Ship Building Guide: Modules and Warp"
description: "Main Sequence ship building guide: how the module Designer works, what cargo, reactor and weapon choices change, and how Slipstream and warp travel unlock."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "main sequence ship building"
  - "main sequence how to use warp drive"
  - "main sequence how to repair ship"
  - "main sequence slipstream drive"
  - "main sequence interstellar warp"
related:
  - beginner-guide
  - station-building
  - research-guide
  - conveyor-throughput-factory-ratios
  - co-op-multiplayer
sources:
  - tier: "Official"
    text: "Steam store page (app 2487190), fetched 2026-11-29: every ship is designed module by module, with cargo capacity, reactor placement and weapons as design choices; designs can be saved, shared with friends, or built in creative mode."
  - tier: "Official"
    text: "Steam announcement 'Introducing Main Sequence' (2025-08-12), fetched 2026-11-29: the Designer is accessed from the Shipyard module for a docked ship and from the main menu in creative mode."
  - tier: "Official"
    text: "Steam patch notes Playtest 2 Patch 4 (2026-09-21), fetched 2026-11-29: Ship Frame mass reduced 3 to 2 tonnes, Ship Corner Window and Small Habitat Window reduced 5 to 3 tonnes, and only Warp Fuel can be added to the Slipstream Drive."
  - tier: "Official"
    text: "Steam announcement 'Playtest Week' (2026-09-09), fetched 2026-11-29: Slipstream Drive travel to other sectors, and the Interstellar Warp Drive unlocked after defeating the Relic Destroyer."
  - tier: "Official"
    text: "Steam announcement 'Main Sequence Available Now!' (2026-11-12), fetched 2026-11-29: walking around your ship was a core design goal and modular ship building became one of the game's best features."
  - tier: "Editorial"
    text: "The role-based design advice and the repair section are our judgement. Manual ship repair is not described in the official material we reviewed and is marked [Unconfirmed]."
---

# Main Sequence Ship Building Guide: Modules and Warp

Ships in Main Sequence are not bought from a list. You design them module by module, deciding cargo capacity, reactor placement and weapons, then save the design or share it with friends. The Shipyard module edits a docked ship, and the main menu offers a creative designer. This guide explains the documented modules, the travel drives, and where the official information stops.

## Where You Build a Ship

The developer's August 2025 introduction gives three entry points to the Designer. In a station, the Command module edits the station. The Shipyard module edits a ship docked there. From the main menu, you can open a creative designer and save blueprints for later.

That third entry point is easy to forget. It means you can prototype a hull without spending station materials, then bring the blueprint into a real save. For a new player, the main-menu designer is the cheapest way to learn how modules snap together.

## What Modules Decide

The store page names cargo capacity, reactor placement and weapons as the three design decisions that shape a ship. The patch notes add more module names and show that mass is tracked.

| Module or choice | Documented role | Notes |
|---|---|---|
| Ship Frame | Structural mass | Mass reduced from 3 to 2 tonnes in a September 2026 patch |
| Ship Corner Window / Small Habitat Window | Habitat and appearance modules | Mass reduced from 5 to 3 tonnes |
| Reactor | Power source placement | Named on the store page as a design decision |
| Cargo modules | Cargo capacity | Named on the store page |
| Weapons | Combat | Plasma cannons and mining lasers appear in patch notes |
| Mining laser | Mining | A bottom-mounted version appears in a Ship Upgrading objective fix |
| Shield Generator Mk. 1 | Defence | Added with the Electromagnetic Science demo update |
| Landing Gear | Landing and docking | A demo hotfix fixed Landing Gear not unlocking when editing a ship |
| Large Thruster | Propulsion | A model gap was fixed in playtest patch notes |
| Tractor Beam | Cargo handling | A crash when pulling items was fixed |
| Slipstream Drive | In-system travel | Accepts only Warp Fuel, per the September 2026 notes |
| Interstellar Warp Drive | Travel to other star systems | Unlocked after defeating the Relic Destroyer |

The list is not exhaustive, and it is not a build guide. The game does not publish slot counts, mass limits or thrust values, so any "best hull" claim would be guesswork. What it does publish is that mass exists and that the developer has tuned it.

## Mass, Power and the Real Design Trade-off

The September 2026 patch reduced the mass of ship frames and windows. That tells you two things. Mass is a real design variable, and the developer is willing to change it between patches. The patch notes do not state how mass affects speed, fuel use or handling, so treat any specific mass-to-speed formula as `[Unconfirmed]`.

Power is the other documented constraint. Reactor placement is a store-page design decision, and the game ties machines and drone bays to available power. A ship bristling with weapons and mining lasers is a ship with a power budget, even if the exact numbers are not published.

Our recommendation is to design in this order:

1. **Decide the job.** Miner, hauler, combat ship or explorer.
2. **Size the reactor and drive for that job.** A short-range miner does not need the same drive as an explorer.
3. **Add cargo and tools.** Mining lasers, tractor beams, cargo space.
4. **Add defence last.** Weapons and shields compete for power and mass with the job the ship is meant to do.
5. **Test the blueprint in creative mode before committing materials.**

## Designing for a Role

These role sketches are editorial, built from the documented modules.

| Role | Prioritise | Avoid | Why |
|---|---|---|---|
| Miner | Mining laser, cargo, power | Heavy weapon load | Mining time is spent at asteroids, not in fights |
| Hauler | Cargo, drive range, reactor | Mining tools | A hauler that stops to mine is not hauling |
| Combat | Weapons, shield, reactor | Excess cargo | The Relic Destroyer is a documented gate |
| Explorer | Slipstream or warp drive, cargo, sensors | Static defences | Travel and return capacity matter more than a fixed gun line |

A fleet can cover several roles at once. The store page describes a fleet that keeps stations provisioned, and the patch notes reference a fleet view and fleet select, so mixed fleets are part of the intended design.

## Slipstream Drive and Interstellar Warp

The two drives do different jobs, and the difference matters for planning.

| Drive | Documented function | Unlock |
|---|---|---|
| Slipstream Drive | Travel to other sectors of the same solar system | Research after the first tier |
| Interstellar Warp Drive | Travel to other star systems | Defeat the Relic Destroyer, then research it |

The September 2026 patch notes clarify one rule that catches players out: only Warp Fuel can be added to the Slipstream Drive. If the drive will not accept a fuel, that is the first thing to check. A separate playtest fix addressed the Slipstream Drive displaying an incorrect available range on the machine configuration panel, so range information is worth re-checking after a patch.

The progression implication is straightforward. You cannot reach the resources behind Astronomic and Xenobiologic science until you can beat the Relic Destroyer and build the Interstellar Warp Drive. That makes combat ship design a research prerequisite, not a side hobby.

## Can You Repair a Ship?

The official material we reviewed does not describe a manual repair action, a repair cost, or a repair station. We are marking this `[Unconfirmed]` rather than inventing a mechanic.

What is documented is the death and recovery path. Patch 0.1.0.109 fixed a duplicate ship entry appearing in the fleet view after dying and respawning, and made players auto-respawn when loading a save or joining a server. That confirms ships can be lost and that the player returns to the session, but it does not confirm a repair system.

If you are damaged, check the in-game Codex and the Shipyard UI for any repair option before assuming one exists. If none appears, the practical recovery is to return to a station, switch to another fleet ship, or rebuild from a saved blueprint. Those are workarounds, not confirmed repair mechanics.

## Blueprint Workflow

Blueprints are the most underused feature for new players. The store page says designs can be saved, reused and shared with friends. A demo hotfix also fixed a case where loading a saved blueprint could build a module that had not been unlocked yet, which implies blueprints are validated against your unlocks.

A sensible workflow is:

- Prototype in the main-menu creative designer.
- Name the blueprint by role, not by version number.
- Test it in a real save before sharing it.
- Keep one blueprint per role rather than a dozen near-duplicates.
- Re-test after a patch that changes module mass or costs.

## Common Ship Building Mistakes

1. **Designing a do-everything ship.** Power and mass are finite; a ship that mines, hauls and fights does none of them well.
2. **Ignoring the reactor.** Weapons and tools need power, and reactor placement is a store-page design decision for a reason.
3. **Skipping the creative designer.** Prototyping in a real save wastes materials.
4. **Forgetting the fuel rule.** The Slipstream Drive takes Warp Fuel only.
5. **Assuming repair exists.** It is not documented; plan for replacement and blueprints instead.
6. **Treating mass as cosmetic.** The developer has already changed frame and window mass in a patch.

## Ship Building Checklist

- [ ] Decide the ship's job before placing the first module
- [ ] Size the reactor and drive for that job
- [ ] Prototype the hull in the main-menu creative designer
- [ ] Confirm the Slipstream Drive is fuelled with Warp Fuel
- [ ] Save the design as a named blueprint
- [ ] Test the ship in a real save before sharing it
- [ ] Build a combat-capable ship before challenging the Relic Destroyer
- [ ] Re-check mass and module costs after each patch

Ships and stations share the same Designer logic, so the [station building guide](/guides/station-building) is the natural next read. If you are still deciding what to unlock first, the [research guide](/guides/research-guide) explains where the drives and shields sit in the tech order. If this is your first hour, read the [beginner guide](/guides/beginner-guide) first; ship building is much easier once one station is running.
