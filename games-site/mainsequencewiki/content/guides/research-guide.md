---
title: "Main Sequence Research Guide: Science Labs and Tech"
description: "How research works in Main Sequence: feeding Science Labs, the documented science branches, the Slipstream and warp gates, and a practical unlock order."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "main sequence how to research"
  - "main sequence game how to research"
  - "main sequence research"
  - "main sequence technology"
  - "main sequence unlock"
related:
  - beginner-guide
  - conveyor-throughput-factory-ratios
  - station-building
  - ship-building
  - co-op-multiplayer
sources:
  - tier: "Official"
    text: "Steam announcement 'Introducing Main Sequence' (2025-08-12), fetched 2026-11-29: manufactured items are fed into Science Labs and converted into research that unlocks recipes, machines, and ship/station modules."
  - tier: "Official"
    text: "Steam announcement 'Playtest Week' (2026-09-09), fetched 2026-11-29: Slipstream Drive research, Cobalt and Graphite in other sectors, Electromagnetic and Quantum Science, the Trading Outpost, the Relic Destroyer, the Interstellar Warp Drive, and Astronomic and Xenobiologic science in other star systems."
  - tier: "Official"
    text: "Steam announcement 'Next Fest Demo Update' (2026-10-19), fetched 2026-11-29: the demo unlocks Electromagnetic Science and adds the Shield Generator Mk. 1."
  - tier: "Official"
    text: "Steam patch notes 0.1.0.109 (2026-11-17) and 0.1.0.112 (2026-11-24), fetched 2026-11-29: the 'Build Electromagnetic Science Labs' objective, alternate recipes in the Assembler and Advanced Assembler, and the 'Unlock All Research' button."
  - tier: "Editorial"
    text: "The recommended research order and the advice on feeding labs are our judgement from the documented systems, not developer instructions."
---

# Main Sequence Research Guide: Science Labs and Tech

Research in Main Sequence is not a menu you click through. You manufacture items, feed them into Science Labs, and convert them into research that unlocks recipes, machines and modules. The developer's introduction states this directly. This guide explains the documented branches, the travel gates between them, and a practical order for spending your first research.

## How Research Actually Works

The core rule comes from the August 2025 developer introduction: certain items you manufacture can be fed into Science Labs and converted into research. Each unlock opens new crafting recipes, new machines, and new modules for ships and stations. That makes research a production problem rather than a currency problem.

Two consequences follow. First, a Science Lab that is not fed is dead weight, so the lab belongs on a line with a steady input rather than in a corner. Second, the items you turn into research are also items you need for construction, which means research competes with building. The patch notes show real material costs for station modules, including Titanium Plates, Lightweight Frames and Capacitors, so the competition is not hypothetical.

Power applies here as it does everywhere. The developer's introduction ties machines and mining drone bays to available power, and the patch notes repeatedly fix machines that kept running or animating while a station was depowered. A brownout can silently starve a lab.

## The Documented Science Branches

The official announcements name several research branches without publishing a full tech tree. This table separates what is documented from what is not.

| Branch | Documented route | What it is tied to |
|---|---|---|
| Electromagnetic Science | Unlocked in the October 2026 demo update | New equipment and modules, including the Shield Generator Mk. 1 |
| Quantum Science | Requires Cobalt and Graphite gathered in other sectors, per the September 2026 playtest announcement | Mid-game research after Slipstream travel |
| Computation Science | Named in patch notes as a mission objective | Existence confirmed; full route not published |
| Astronomic Science | Researched in other star systems after interstellar travel | Late-game equipment and modules |
| Xenobiologic Science | Researched in other star systems after interstellar travel | Late-game equipment and modules |
| Slipstream Drive | The research step after the demo's first tier | Travel to other sectors of the same solar system |
| Interstellar Warp Drive | Unlocked after defeating the Relic Destroyer | Travel to other star systems |

The developer has not published research point costs, lab throughput, or the exact prerequisite graph. Treat any guide that lists precise numbers as either datamined or invented; ours marks those values as not published.

## The Travel Gates Are Research Gates

Main Sequence sequences its research with travel. The September 2026 playtest announcement describes the chain clearly: continue from where the demo ends with Slipstream Drive research, travel to other sectors to mine Cobalt and Graphite, use those to make Electromagnetic and Quantum Science, discover abandoned stations, and visit a Trading Outpost to unlock new blueprints and modules.

Then comes the combat gate. A Relic Destroyer lurks on the edge of the solar system. Defeating it lets you research the Interstellar Warp Drive, which opens other star systems and the resources behind Astronomic and Xenobiologic science. In other words, the tech tree is also a map, and a fleet that cannot fight is a research ceiling.

For planning, this means you should not expect to finish the tree inside the first system. The first system teaches production; the later systems are where the tree widens.

## A Practical Research Order

The official material does not prescribe an order, so the following is our editorial recommendation. It follows one principle: research whatever removes your current bottleneck, and do not open a new branch while the previous one is still unstable.

1. **Power and basic production.** If machines stall, every later research step inherits the stall.
2. **Electromagnetic Science.** This is the first documented tier and the demo's on-ramp. It introduces equipment that changes ship design.
3. **Logistics and storage.** Belts, splitters and containers do not look like progress, but they decide whether the lab stays fed.
4. **Slipstream Drive.** Travel to other sectors is the gate to Cobalt and Graphite, so it unlocks the next research tier more than any single recipe.
5. **Quantum Science.** Once Cobalt and Graphite flow, this is the next documented branch.
6. **Combat and defence.** The Relic Destroyer is a hard gate. Shields, turrets and weapons are research targets, not optional flavour.
7. **Interstellar Warp Drive.** Only after the Relic Destroyer.
8. **Astronomic and Xenobiologic Science.** Late-game systems in other star systems.

| Target | Prerequisite | Confidence |
|---|---|---|
| Electromagnetic Science | Demo first tier | Official |
| Slipstream Drive | Research after the first tier | Official |
| Quantum Science | Cobalt and Graphite from other sectors | Official |
| Trading Outpost blueprints | Reaching the outpost | Official |
| Interstellar Warp Drive | Defeat the Relic Destroyer | Official |
| Astronomic / Xenobiologic Science | Other star systems | Official |
| Exact research costs | Not published | `[Unconfirmed]` |
| Lab processing rate | Not published | `[Unconfirmed]` |

## Feeding the Lab Without Starving the Build

The most common research mistake is treating the lab as a priority consumer. In practice, a lab needs a small, constant feed, while construction needs large, bursty deliveries. Mixing the two in one hand-fed chest creates a line that alternates between starving and overflowing.

We recommend three habits:

- **Dedicate one input path to science.** Route a fixed share of production to the lab instead of manually topping it up.
- **Buffer before the lab, not after.** A small buffer smooths out belt gaps; a huge buffer just hides a supply problem.
- **Check alternate recipes.** Patch 0.1.0.109 fixed alternate recipes not appearing in the Assembler and Advanced Assembler. If a recipe seems missing, make sure the game is updated before assuming it does not exist.

The patch notes also confirm an "Unlock All Research" button exists and had a crash fixed in 0.1.0.112. That is a sandbox convenience, not a progression path; do not expect it in a normal save.

## Research and the Rest of the Factory

Research touches every other system. Ship modules come from research, so the [ship building guide](/guides/ship-building) depends on this page. Station modules come from research, which is why the [station building guide](/guides/station-building) treats power and module unlocks as one plan. And the lab itself is a machine on a belt, so the [factory layout guide](/guides/conveyor-throughput-factory-ratios) applies directly.

If you are still in the first hour, start with the [beginner guide](/guides/beginner-guide) and come back here once your first Science Lab exists. Research rewards a stable factory far more than a fast click.

## Common Research Mistakes

1. **Opening every branch at once.** Wide research with weak production means every branch is half-fed.
2. **Building labs before power headroom.** The lab runs, the machines stop, and research appears to work while production collapses.
3. **Forgetting that research items are also build items.** If you turn every plate into research, you cannot build the module the research unlocks.
4. **Ignoring the travel gate.** No amount of in-system optimisation replaces the Slipstream Drive step.
5. **Skipping defence research.** The Relic Destroyer is documented as the gate to interstellar travel, so combat research is progression.
6. **Assuming published ratios exist.** They do not. Measure your own line instead of importing numbers from another game.

## Research Checklist

- [ ] Confirm station power is positive before adding a lab
- [ ] Build a Science Lab and give it a dedicated input
- [ ] Complete the first Electromagnetic Science tier
- [ ] Research the Slipstream Drive
- [ ] Travel to another sector for Cobalt and Graphite
- [ ] Visit a Trading Outpost for blueprints and modules
- [ ] Build enough defence to challenge the Relic Destroyer
- [ ] Research the Interstellar Warp Drive after the kill
- [ ] Re-check alternate recipes after each patch

Research in Early Access moves. The game shipped on 12 November 2026 and has already received multiple patches, so re-read the patch notes after an update and treat any specific cost you see in a video as version-dependent.
