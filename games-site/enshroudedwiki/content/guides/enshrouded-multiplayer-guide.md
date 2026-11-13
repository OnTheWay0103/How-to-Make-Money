---
title: "Enshrouded Multiplayer and Dedicated Server Guide"
description: "Enshrouded co-op in 1.0: player caps per platform, peer-to-peer versus dedicated hosting, the host permission model, enemy scaling and crossplay status."
category: "Multiplayer"
version: "1.0.1.2"
updated: "2026-11-14"
date: "2026-11-14"
keywords:
  - "enshrouded multiplayer how many players"
  - "enshrouded multiplayer dedicated server"
  - "enshrouded co op crossplay"
  - "enshrouded multiplayer progression"
  - "enshrouded multiplayer scaling"
  - "enshrouded multiplayer lag"
related:
  - enshrouded-beginner-guide
  - enshrouded-base-building-flame-altar
  - enshrouded-resources-crafting
  - enshrouded-shroud-survival
  - enshrouded-skill-tree-builds
sources:
  - tier: "Official"
    title: "Official site FAQ — Enshrouded"
    url: "https://enshrouded.com/en-US/faq"
    date: "2026-11-14 (accessed)"
    text: "Official FAQ (accessed 2026-11-14): online co-op multiplayer, with solo and offline play also supported. Up to 16 players on PC, 8 on PS5, and 16 on PS5 dedicated servers. Hosting options are peer-to-peer plus self-hosted or rented dedicated servers. There is no PvP mode and none is planned. Enemies attack players, not their bases."
  - tier: "Official"
    title: "Steam announcement — Enshrouded Launch FAQ"
    url: "https://store.steampowered.com/news/app/1203620"
    date: "2026-10-13 (published); 2026-11-14 (accessed)"
    text: "Launch FAQ (accessed 2026-11-14): there is no cross-platform play at launch; crossplay is being worked on with no estimate given. Early Access saves carry over and are converted for 1.0, though starting over is encouraged. Early Access owners receive three exclusive decorative props."
  - tier: "Official"
    title: "Steam announcement — full 1.0 changelog"
    url: "https://store.steampowered.com/news/app/1203620"
    date: "2026-10-14 (published); 2026-11-14 (accessed)"
    text: "1.0 changelog (accessed 2026-11-14): the host sets a default permission level for joining players with a single password; individual players can be promoted or demoted and keep that level when they rejoin. Dedicated servers continue to use user groups and passwords, with no promote or demote while playing. An optional Automatic enemy-amount setting scales spawns with the size of the nearby party."
  - tier: "Community"
    title: "Enshrouded Wiki — Skill Points (multiplayer note)"
    url: "https://enshrouded.wiki.gg/wiki/Skill_Points"
    date: "2026-11-14 (accessed)"
    text: "Community wiki (accessed 2026-11-14): destroying a Shroud Root grants 1 skill point, and in multiplayer the player must be online and nearby to receive it. Each root pays only once per world."
---

# Enshrouded Multiplayer and Dedicated Server Guide

Enshrouded is designed for co-op, and 1.0 is the first version where the hosting and permission systems are finished. This guide covers the player caps, the two hosting models, how permissions work, what scales with party size, and the one thing that does not work yet: crossplay.

## Player caps by platform

The official FAQ is explicit, and the numbers differ by platform:

| Platform | Player cap |
|---|---|
| PC (peer-to-peer or self-hosted) | 16 |
| PS5 (standard hosting) | 8 |
| PS5 dedicated server | 16 |

The PC figure is the one most guides quote. The PS5 split matters if you are planning a console group: a standard PS5 session caps at 8, and you need a dedicated server to reach 16.

Solo and offline play are supported. Multiplayer is an option, not a requirement, and the world does not change shape depending on whether you play alone.

## Two hosting models

**Peer-to-peer** means one player hosts and the others join that player's session. It requires no extra setup beyond inviting friends, and it is the right choice for a first co-op run. The cost is that the host's connection and machine are the session's connection and machine.

**Dedicated servers** can be self-hosted or rented. A dedicated server persists independently of any player being online, which is what you want for a group that plays on different schedules. The official FAQ lists both options without recommending one.

Choose based on schedule, not size:

- If everyone plays at the same time, peer-to-peer is simpler.
- If people drop in and out across a week, a dedicated server is the only way to keep the world available.
- If the host has a poor uplink, a rented server fixes problems that no amount of in-game settings will fix.

## Permissions: the host decides

The 1.0 changelog replaced the earlier permission handling with a clearer model:

1. **The host sets a default permission level** for joining players, protected by a single password.
2. **Individual players can be promoted or demoted** during play.
3. **That individual level is remembered** when the player rejoins.
4. **Dedicated servers keep using user groups and passwords**, and do not support promote or demote while playing.

The practical difference is between a friend group and a public server. A friend group can run a permissive default and demote the one person who keeps dismantling the base. A dedicated server needs its user groups configured before anyone joins, because you cannot fix permissions live.

Decide the default permission level before you invite anyone. The most common co-op failure is not a boss; it is a guest with building rights and a strong opinion about the base layout.

## Enemy scaling with party size

1.0 adds an optional **Automatic** enemy-amount setting that scales spawns with the size of the nearby party. The key word is nearby: the setting responds to the group in the area, not to the total number of players connected.

That detail matters for base-heavy groups. If three players are building at base and one is fighting in a Hollow Hall, the fighter is scaled for a solo fight, not a four-player one.

The world settings also expose enemy amount as discrete options — Few, Normal, More and Many — for groups that want a fixed difficulty instead of automatic scaling. The [performance and settings guide](/guides/enshrouded-performance-settings) covers the rest of the world settings sliders.

## Progression in co-op

This is the area where official documentation is thinnest, so treat it carefully.

What is confirmed: skill points from Shroud Roots require the player to be online and nearby when the root is destroyed, according to the community wiki. A player who joins after the root is gone does not get that point.

What is **not** confirmed in the sources we checked: whether quest progress, boss drops and Flame upgrades are shared, per-player or host-owned in 1.0. Community answers on this topic disagree, and we did not find an official statement. Treat quest progression specifics as **community-reported and unconfirmed for 1.0**.

The safe operating assumption for a group:

- Do the main quest together, at the same time.
- Do not split up for boss kills and expect everyone to receive the drop.
- Have one person own the Flame upgrades and tell the group what is being spent.
- Keep everyone nearby when a root is destroyed.

If you are joining an established world, expect some progression to be behind you and some to still be available. Do not assume the journal will match the host's.

## Crossplay is not available

The Launch FAQ states there is no cross-platform play at launch, that crossplay is being worked on, and that no estimate has been given. Since Enshrouded launched on PC and PS5 on the same day, this is a notable gap: a PC player and a PS5 player cannot share a world yet.

If crossplay ships, it will be announced officially. Until then, plan groups by platform.

## Lag and connection quality

There are no official latency figures to quote, so this section is about causes rather than numbers. In a peer-to-peer session, the host's connection is the ceiling for everyone. Symptoms that look like "bad netcode" are usually one of these:

- The host is on Wi-Fi with a weak signal.
- The host is uploading while playing.
- The host's machine is below the frame rate the rest of the group expects.
- The session is far from the joining players geographically.

The fixes are unglamorous: host on a wired connection, close background uploads, and if the group spans regions, use a dedicated server in a central location. In-game graphics settings do not fix network latency, but a low frame rate on the host does make everything feel worse.

## Mods and PvP

The official FAQ states there is no mod support in 1.0, and no PvP mode with none planned. Enemies attack players, not bases, which means a co-op base does not need defensive walls against other players or against raiding parties.

That has a design consequence worth stating: build for function, not for defense. Walls are for comfort and for keeping wildlife out of the farm, not for stopping a siege that will never come.

## What a guest should do on joining

Joining an established world is not the same as starting one. Four habits prevent most friction:

- **Ask before you build.** The host's default permission may allow it, but the base layout is someone's project.
- **Check the Flame level.** A level-3 Flame means the group has already cleared the first two progression bosses, so do not ask for a carry through content they have finished.
- **Bring your own food and arrows.** Consumables are the most common source of quiet resentment in co-op sessions.
- **Do not sell or dismantle storage.** Even with permissions, sorting someone else's chests is a hostile act.

The same list applies in reverse to hosts: tell guests what the permission level is, where the spare-gear chest is, and which bosses are already dead. Most multiplayer problems are information problems wearing a game-mechanics costume.

## A co-op setup checklist

| Step | Decision | Why |
|---|---|---|
| 1 | Choose peer-to-peer or dedicated | Schedule decides this, not player count |
| 2 | Set the default permission level | Fixing it later is harder than setting it once |
| 3 | Assign one Flame-upgrade owner | Prevents double-spending Shroud Cores |
| 4 | Agree on a base location before building | Moving a base is a day of work |
| 5 | Decide whether Automatic scaling is on | It changes fight pacing for the whole group |
| 6 | Plan root runs as a group | Points only go to nearby players |
| 7 | Check platform mix | No crossplay at launch |
| 8 | Keep the host's connection wired | The cheapest latency fix available |

## Where to read next

If you are starting a group world, the [beginner guide](/guides/enshrouded-beginner-guide) covers the opening quest order, and the [base building guide](/guides/enshrouded-base-building-flame-altar) covers the altar rules every co-op group argues about. For the fights you will do together, the [boss and Hollow Halls guide](/guides/enshrouded-bosses-hollow-halls) is the one to read aloud before the attempt.
