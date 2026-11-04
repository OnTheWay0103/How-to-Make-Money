---
title: "Silica Game 1.0 Patch Notes: Everything That Changed"
description: "Silica 1.0 patch notes by category: the Centauri campaign, 1v1 matchmaking, Workshop scenario sharing, army command changes, and fixes that came with launch."
keywords:
  - "silica patch notes"
  - "silica 1.0"
  - "silica game update"
  - "silica 1.0 changes"
  - "silica release"
category: "Patch Notes"
version: "1.0"
updated: "2026-11-04"
related:
  - campaign-guide
  - multiplayer-crossplay-faq
  - workshop-mods-guide
  - units-and-structures
  - beginner-guide
sources:
  - tier: "Official"
    text: "Steam announcement 'Silica 1.0 Is Out Now!', 2026-11-03."
  - tier: "Official"
    text: "Steam Devblog #07 'Full Release Date Announcement', 2026-10-16."
  - tier: "Official"
    text: "Official V0.9 'Unit split' patch page, silicagame.com/news/update_09, accessed 2026-11-04."
  - tier: "Official"
    text: "Steam news 'Cooperative Strategy Game Mode, Repairs & New RTS Tools Are Here!', 2026-09-10."
  - tier: "Official"
    text: "Steam news 'New Command Options & Troop Transports Are Here!', 2026-07-14."
---

# Silica Game 1.0 Patch Notes: Everything That Changed

Silica left early access on 2026-11-03 after more than three years, and 1.0 is a large update rather than a version bump. It adds the Centauri story campaign, 1v1 matchmaking, Steam Workshop scenario sharing, save-anywhere checkpoints, formations, and a set of command fixes. Here is what changed, grouped by category.

## What 1.0 is

Silica is an FPS/RTS hybrid from Martin "Dram" Melichárek, published by Bohemia Interactive. It spent over three years in early access before reaching 1.0 on 2026-11-03 at $24.99 on Steam, Windows only. The launch build is the first one the developers describe as a full release rather than an early access build, and the announcement frames the update around finishing the campaign and tightening the multiplayer plumbing.

This page organizes the official 1.0 changes by what they affect. It is not a numbered changelog — the developer did not publish a line-by-line list in the sources reviewed, and inventing entry numbers would be worse than leaving them out.

## Campaign: the Centauri story arrives

The headline addition is the Centauri story campaign. Before 1.0, Silica was a sandbox of modes with no narrative spine. The campaign gives the game a structured single-player path for the first time.

The official announcement describes these pieces:

- **Full voice briefings.** The campaign is voiced rather than text-only, which is a meaningful production step for a studio of this size.
- **A 3D planet war map.** Missions are framed on a three-dimensional map of the planet Baltarus rather than a flat mission list.
- **Save anywhere.** You can save mid-mission instead of being locked to checkpoint-to-checkpoint progression.
- **Automatic checkpoints.** If you forget to save, the game drops checkpoints as you go, so a failed push does not cost the whole mission.

Devblog #07 from 2026-10-16 went further into the save system, describing save slots with a picture preview so you can tell runs apart at a glance. That is a small quality-of-life detail, but it is the kind of thing that decides whether a campaign is pleasant to replay.

The campaign also brings the **Centauri Jet Bike**, a new unit tied to the Centauri side. The announcement presents it as part of the campaign content rather than a competitive balance change.

The [Silica campaign guide](/guides/campaign-guide) covers how the missions are structured and how to approach them. If you have not played Silica before, the [beginner guide](/guides/beginner-guide) is the better starting point, because the campaign assumes you already understand the commander-versus-infantry split.

## Matchmaking: 1v1 becomes a real mode

Competitive play gets its structure at 1.0. The update adds 1v1 matchmaking with three defining rules:

1. **You choose your faction** before queueing, rather than being assigned one.
2. **You can ban maps**, so the queue respects at least some map preferences.
3. **There is no server browser.** Matches come from the matchmaker, not from a list of community servers.

That last point is the one that changes how the game feels. Before 1.0, finding a competitive match meant working with whatever server infrastructure existed. Now there is a queue, and the trade-off is that you give up the ability to pick a specific server, region, or opponent.

The 1.0 notes also cover the infrastructure behind the queue: **improved dedicated server reliability** and **connection stability**. For a game that spent years in early access, backend reliability is not glamorous, but it is the difference between a queue that works and a queue that drops players mid-match.

**Team-killer detection** is the other multiplayer addition. Silica mixes orbital commanders and ground infantry in the same fight, so friendly fire is easy to cause by accident and easy to abuse on purpose. The detection system is the official answer, though the announcement does not publish thresholds or penalties.

The [Silica multiplayer and crossplay FAQ](/guides/multiplayer-crossplay-faq) covers how matchmaking, co-op, and dedicated servers fit together, including what the game does not publish about player caps and server regions.

## Steam Workshop: scenario sharing

1.0 adds official Steam Workshop support, described as scenario sharing. Players publish configured setups and other players subscribe to them through Steam, with no external mod manager involved.

This pairs with sandbox improvements that Devblog #07 discussed in the run-up to launch. The combination matters because a scenario is only worth sharing if the person receiving it can load it cleanly, and the save-anywhere work means a creator can build and test a setup across multiple sessions instead of trying to finish it in one sitting.

The store page lists Steam Workshop among the game's categories, so the integration is live rather than merely announced. What the Workshop is not, at least according to the official material, is a general modding framework: the announcement talks about scenarios, not new factions, units, or assets.

The [Silica Workshop and mods guide](/guides/workshop-mods-guide) covers subscribing, unsubscribing, and the difference between official Workshop content and third-party download sites.

## Army command and controls

A large share of the 1.0 changes are about giving players better control over armies they are not personally driving. These are the changes returning players will notice immediately.

**Formations.** Units can be arranged into formations instead of clumping into a blob. For a game where a commander is managing a front while an infantry player fights inside it, formation control is the difference between an army and a crowd.

**Double-click to select.** Double-clicking a unit selects all units of the same type on screen. This is a standard RTS convention that Silica did not have before, and its absence was one of the most common complaints from strategy players.

**Fire at ground and reverse.** Units can be ordered to fire at a position rather than a target, and vehicles can reverse instead of turning around. Both are small on paper and enormous in practice: reversing a tank out of an ambush without exposing its rear is the kind of move that decides fights.

**Multi-select production.** Production buildings can be selected together, so you are not clicking each factory individually to queue units.

**Unit order panel.** A panel shows and manages what your units have been told to do, which makes it possible to audit an army without hunting for individual squads on the map.

**Selling structures.** Structures can be sold back rather than abandoned. In a game where buildings decay when unlinked from the headquarters, being able to recover some value from a bad placement is a real economic tool.

These build on the September and July updates rather than appearing from nowhere. The 2026-09-10 announcement added **commandable turrets** — fixed defences you can give orders to rather than static emplacements — along with the **Repair Rig and Repair Truck**, which gave armies a way to restore damaged units in the field instead of retreating them. That same update added **infantry cover behaviour**, so ground units seek cover when under fire, and made the **Dreadnought circle its target** instead of standing still.

The 2026-07-14 update had already added **Attack and Defend commands**, **troop transports** for moving infantry across the map, and a **deploy infantry button** for getting soldiers out of a transport quickly. Put together, the July, September, and November updates are a steady campaign to make the RTS layer feel like a modern strategy game rather than an early access experiment.

The [units and structures reference](/guides/units-and-structures) covers what those commands apply to.

## Context: what V0.9 changed before this

If you last played Silica well before launch, the gap is bigger than 1.0 alone. The V0.9 "Unit split" update was the other major structural change, and it reshaped the army building side of the game.

V0.9 added **21 new units and 13 new structures** in one update and split the roster between Sol and Centauri. It also changed how technology works: the tech tier became **team-based**, tied to the Research Facility and Quantum Cortex. Destroy those and the team drops back to tier zero; rebuild them and the tier returns. That change made tech buildings legitimate military targets rather than background infrastructure.

The same update introduced **structural decay**: buildings that lose their link to the headquarters or nest stop working and deteriorate, which is why the 1.0 addition of selling structures matters. Headquarters build range was set at 600 metres, and FPS players gained the ability to command up to eight AI units directly. Two maps arrived with it, Crystal Chasm and Whispering Plains.

That is the context for 1.0's command changes: V0.9 made armies bigger and more dependent on links and tech, and 1.0 gave players the tools to actually manage them.

## Fixes and quality of life

The launch notes are lighter on individual bug fixes than on features, and the sources reviewed do not include a numbered fix list. What is confirmed:

- **Save anywhere plus automatic checkpoints**, which applies to the campaign and removes the fear of losing progress to a single mistake.
- **Improved connection stability**, which is the fix most returning multiplayer players will feel first.
- **Team-killer detection**, which addresses a behaviour problem rather than a crash.
- **Double-click selection and formations**, which remove two of the most persistent friction points in army control.

Smaller fixes from the 0.9.27 and earlier patch pages — collision avoidance, harvesters getting stuck at refineries — were addressed in prior versions rather than at 1.0. If you are troubleshooting a specific bug, check whether it was already fixed before 1.0 rather than assuming the launch build introduced it.

## Is 1.0 worth returning for?

If you bounced off Silica in early access because the strategy layer felt clumsy, 1.0 is aimed directly at you: formations, double-click selection, a unit order panel, multi-select production, and sellable structures are all answers to that complaint. If you bounced off because there was no single-player content, the Centauri campaign is the answer to that one.

If you never played it, the honest framing is that $24.99 buys a hybrid that asks you to care about both a base and a rifle. The campaign is the gentlest introduction; co-op against AI is the best way to learn with a friend; 1v1 is where the game gets serious.

Two things to keep in mind before you buy based on these notes. First, the official sources do not publish a complete numbered changelog, so any list claiming to be the exhaustive 1.0 patch notes is at best a summary. Second, the requirements did not get lighter at launch — check the [Silica system requirements page](/guides/system-requirements) before assuming your machine is fine, especially the 16 GB RAM minimum and the 48 GB install.
