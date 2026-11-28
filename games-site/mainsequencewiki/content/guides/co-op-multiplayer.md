---
title: "Main Sequence Multiplayer and Co-op Guide"
description: "Main Sequence multiplayer and co-op guide: how online crews work, how to split roles, and how to fix desyncs and connection problems after a patch."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "main sequence multiplayer"
  - "how to play main sequence multiplayer"
  - "main sequence multiplayer not working"
  - "main sequence demo multiplayer"
  - "main sequence demo coop"
  - "main sequence playtest multiplayer"
related:
  - beginner-guide
  - research-guide
  - ship-building
  - station-building
  - conveyor-throughput-factory-ratios
  - faq-controls-performance
sources:
  - tier: "Official"
    text: "Steam store page (app 2487190), fetched 2026-11-29: Multi-player, Co-op and Online Co-op categories, and the description that in co-op each player is the captain of their own ship with roles split across logistics, defence and exploration."
  - tier: "Official"
    text: "Steam announcement 'Next Fest Demo Update' (2026-10-19), fetched 2026-11-29: co-op multiplayer became available in the demo."
  - tier: "Official"
    text: "Steam announcement 'Playtest Week' (2026-09-09), fetched 2026-11-29: multiplayer was experimental in the playtest and performance/stability were named as an ongoing focus."
  - tier: "Official"
    text: "Steam patch notes 0.1.0.112 (2026-11-24), 0.1.0.111 (2026-11-20), 0.1.0.109 (2026-11-17) and 0.1.0.107 (2026-11-13), fetched 2026-11-29: host auto-accept setting, desync checks and fixes, client map markers and HUD fixes, auto-respawn on join, and a Copy to Clipboard button for desync errors."
  - tier: "Community"
    text: "Steam store page review summary, fetched 2026-11-29: Very Positive, 82% of 546 user reviews positive. Used only as background, not as a mechanics source."
  - tier: "Editorial"
    text: "The role split advice, troubleshooting order and session checklist are our recommendations from the documented systems."
---

# Main Sequence Multiplayer and Co-op Guide

Main Sequence supports online co-op, and the official store page describes the shape of it: each player is the captain of their own ship, and the crew divides work across logistics, defence and exploration. The demo added co-op in October 2026. This guide covers how to plan a crew, what the patches have fixed, and what to try when a session desyncs.

## What Is Confirmed About Multiplayer

The Steam store page lists Multi-player, Co-op and Online Co-op among the game's categories. The description adds that each player captains their own ship, and that the crew can split responsibilities however it likes: one player on logistics, another on defence, another exploring, or everyone working on the same objective.

The store page does not list local co-op, split-screen or shared-screen play. It also does not publish a maximum player count. Treat both as `[Unconfirmed]` rather than assuming a number.

| Feature | Status | Source |
|---|---|---|
| Online co-op | Confirmed | Steam categories and store description |
| Each player captains their own ship | Confirmed | Steam store description |
| Role split across logistics, defence, exploration | Confirmed | Steam store description |
| Co-op in the free demo | Confirmed since 2026-10-19 | Next Fest Demo Update |
| Local co-op or split-screen | Not listed | Steam store page |
| Maximum crew size | Not published | `[Unconfirmed]` |
| Dedicated server support | Not documented | `[Unconfirmed]` |

## How a Session Works

The host runs the multiplayer session. Patch 0.1.0.112 added a host setting to auto-accept joining clients, which is the clearest documented control over who can join. Before that, joining was more manual.

The patch notes also show that clients are first-class participants rather than spectators. Fixes in 0.1.0.107 addressed map markers and HUD details for asteroids and machines not showing up for clients, and 0.1.0.109 made players auto-respawn when loading a save or joining a server. Those are the kinds of problems that make a co-op session feel broken even when the simulation is running.

Our recommendation for a first session is to keep it small. Two players on one station is enough to learn how shared production behaves. A large crew multiplies both output and the number of ways a line can be misdiagnosed.

## Splitting Roles Without Splitting the Factory

The official description suggests logistics, defence and exploration as roles. That mapping works because each role has a different bottleneck.

| Role | Owns | Good first task | Watch out for |
|---|---|---|---|
| Logistics | Belts, splitters, storage, station supply routes | Make one production line measurable end to end | Building capacity before the input exists |
| Defence | Turrets, shields, fleet readiness | Establish a defence ring before the first attack wave | Ignoring power draw of defences |
| Exploration | Scanners, new sectors, wrecks, Trading Outposts | Find the next resource before the factory needs it | Returning with ore the station cannot refine yet |
| Research | Science Lab inputs and tech choices | Keep one lab fed continuously | Consuming items the builders need |

Roles are not locks. The value is that each player knows which failure they are responsible for when something stops. A crew where everyone builds belts will have four opinions about a jam and nobody watching power.

## Blueprints and Shared Designs

The store page says ship and station designs can be saved, reused, and shared with friends. In co-op, that turns blueprint sharing into a coordination tool rather than a convenience. A player who designs a good mining ship can hand the design to the crew instead of explaining it module by module.

Agree on a naming convention early. A shared folder of designs called "ship1", "ship2" and "ship3" is worse than no sharing at all once three people are contributing.

## Desyncs: What They Are and What Has Been Fixed

A desync means the host and a client disagree about the state of the simulation. In a factory game that can show up as belts that look different on two screens, enemies that exist for one player and not another, or a machine that runs on one client and idles on the host.

The developer has treated this as a launch priority. Patch 0.1.0.111 fixed conveyor belts updating in a non-deterministic order, which caused desyncs, and fixed attack waves not saving their attack stage in Aggressive mode. Patch 0.1.0.112 added more desync checks for mining drones, enemies and conveyor belts, and added new error messages for ship movement and enemy spawning. Patch 0.1.0.109 added a Copy to Clipboard button for desync error messages.

That last change is the most useful troubleshooting feature in the game. If a desync message appears, copy it before dismissing it. It is the only reliable way to report what actually happened.

## Troubleshooting: Multiplayer Not Working

| Symptom | What to check | Why |
|---|---|---|
| Cannot join the host | Host auto-accept setting, invite path, host still in session | 0.1.0.112 added host auto-accept |
| Both players see different belts or enemies | Copy the desync message, then restart the session | Desyncs are state disagreement, not lag |
| Client cannot see map markers or machine HUD | Update both copies to the same patch | 0.1.0.107 fixed client HUD and marker issues |
| Player is stuck dead after joining | Reload or rejoin | 0.1.0.109 made players auto-respawn on join |
| Session degrades as the factory grows | Reduce simultaneous large builds, lower settings, report the case | Performance and stability are an ongoing focus |
| Attack waves behave differently after loading | Check the patch and the mode | Aggressive-mode attack waves had desync fixes |

Two rules cover most cases. First, both players should be on the same game version; an Early Access game patches frequently, and mixed versions are a predictable source of disagreement. Second, if the session desyncs, restart it rather than trying to repair the state by hand. The simulation has already diverged.

## Performance Expectations in Co-op

The September 2026 playtest announcement described multiplayer as experimental and said performance and stability would be an ongoing focus ahead of Early Access. The launch patches show that work continuing. A large factory with several players is still the heaviest case, so expect co-op to be less forgiving than solo play on the same hardware.

Practical mitigations are the same ones that help solo: reduce the number of active machines and belts you are simulating at once, avoid rebuilding huge sections while another player is in the middle of a build, and keep an eye on power so a brownout is not mistaken for a network problem.

## A Co-op Session Checklist

- [ ] Confirm both players are on the same patch
- [ ] Decide who hosts and whether auto-accept is on
- [ ] Agree the role split before the first station
- [ ] Share one blueprint as a test before relying on design sharing
- [ ] Build one measurable production line together
- [ ] Copy any desync message before restarting
- [ ] Keep the first session small; scale the crew after the factory is stable

If you are still learning the game, read the [beginner guide](/guides/beginner-guide) before inviting a friend, and keep the [factory layout guide](/guides/conveyor-throughput-factory-ratios) open when you build the first shared line. Co-op is also where ship design becomes a group project: a miner, a hauler and a combat ship cover different jobs, and the [ship building guide](/guides/ship-building) explains the module choices behind each role. Crews that agree on roles and blueprints spend far less time rebuilding the same generalist ship three times. A short voice check before each session catches more problems than any in-game menu, and it costs only seconds to arrange.
