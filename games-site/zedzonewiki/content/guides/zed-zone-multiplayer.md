---
title: "ZED ZONE Multiplayer Guide: 8-Player Co-op Setup"
description: "How ZED ZONE 1.0 co-op works: host a room, share a 6-digit code, set the player cap, keep progress, sync mods, and fix 'unable to enter room code'."
category: "Multiplayer"
version: "1.0"
updated: "2026-11-11"
date: "2026-11-11"
keywords:
  - "zed zone multiplayer"
  - "zed zone coop"
  - "zed zone co op"
  - "zed zone multiplayer mod"
  - "zed zone 8 player"
  - "zed zone room code"
related:
  - zed-zone-beginner-guide
  - zed-zone-base-building
  - zed-zone-best-build
  - zed-zone-console-commands
sources:
  - tier: "Official"
    title: "Steam store page — ZED ZONE"
    url: "https://store.steampowered.com/app/1211600/ZED_ZONE/"
    date: "2026-11-11 (accessed)"
    text: "Steam store page (https://store.steampowered.com/app/1211600/ZED_ZONE/, accessed 2026-11-11): categories list Single-player, Multi-player, Co-op, Online Co-op and LAN Co-op, plus Steam Cloud, Steam Workshop and Family Sharing."
  - tier: "Official"
    title: "Steam announcement — Zed Zone 1.0 Is Out Now"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-06 (published); 2026-11-11 (accessed)"
    text: "Official 1.0 announcement (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): co-op supports up to 8 players with 4 as the default and the host able to raise it; Horde Mode caps at 4; joining uses a 6-digit room code, a public room list, Steam friend invites or LAN, with an optional password; if direct connection fails the game falls back to official relay servers; the host can open a room from their single-player save; joiners can create a new character or bring their own; downed players wait to be rescued; the host can enable friendly fire; the host's mods sync automatically to joiners."
  - tier: "Official"
    title: "Steam announcement — 1.0.14 Co-op Progress Kept"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-10 (published); 2026-11-11 (accessed)"
    text: "Official 1.0.14 patch notes (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): levels and skills earned in co-op and Horde no longer roll back, even when loading an old save; items are restored according to the save; guests far from the host still receive materials when breaking objects; driving stutter was improved."
  - tier: "Official"
    title: "Steam announcement — 1.0.10 Co-op Fixes and Room List"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-07 (published); 2026-11-11 (accessed)"
    text: "Official 1.0.10 patch notes (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): co-op item duplication and loss fixes; the room list filters by game version so players on different builds can see why they cannot join."
  - tier: "Official"
    title: "Steam announcement — Solution for 'Unable to Enter Room Code'"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-07 (published); 2026-11-11 (accessed)"
    text: "Official support post (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): a dedicated solution for the 'Unable to Enter Room Code' problem, linked from the 1.0.x patch cycle."
  - tier: "Official"
    title: "Steam announcement — 1.0.13 Better Co-op Connections"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-10 (published); 2026-11-11 (accessed)"
    text: "Official 1.0.13 patch notes (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): better co-op connections, a long-session lag fix, and Horde cleanup, alongside the water recipe change."
  - tier: "Editorial"
    text: "The troubleshooting order and the hosting checklist are our recommendations based on the official patch notes. We have not tested every network configuration, and we do not claim a dedicated-server option exists."
---

ZED ZONE's 1.0 co-op supports **up to 8 players**, with **4 as the default** and the host able to raise the cap. Joining uses a **6-digit room code**, a public room list, Steam friend invites or LAN, and the game falls back to official relay servers when a direct connection fails. This guide covers hosting, joining, progression and the known fixes through 1.0.14.

## What 1.0 actually supports

The pre-release announcement said "up to four players". The 1.0 announcement changed that to **up to 8, with 4 by default and the host able to adjust**. That is the number to trust; the earlier figure is outdated.

There is one exception: **Horde Mode caps at 4 players**, even though the sandbox supports 8. Horde is a separate mode with its own leaderboard and progression, so the lower cap is a design choice rather than a connection limit.

The store page also lists **LAN Co-op**, so a local network session is supported alongside online play. We have not found an official statement about dedicated servers, so treat "dedicated server" as **[Unconfirmed]**.

## Hosting a room

The host opens a room from their own save. That is the key detail: **the host can use their single-player save to start a co-op session**, and joiners can either create a new character or bring their own. Because character saves are separate from world saves, a joiner is not locked to the host's world.

A hosting checklist:

1. **Update the game first.** The 1.0.10 room list filters by version, so a mixed-version group will not see each other correctly.
2. **Choose the player cap.** Default is 4; raise it if you have a larger group. Keep Horde at 4 or below.
3. **Set a password if the room is public.** A 6-digit code is convenient but not secret; a password is the extra layer.
4. **Decide on friendly fire.** The host can enable it. Leave it off unless the group has agreed otherwise.
5. **Check your mods.** The host's mods sync automatically to joiners. If you are running a heavily modded setup, tell people before they join.

The 1.0.11 patch added **pinned rooms that remember the last password**, which removes the most annoying part of re-hosting a private session.

## Joining a room

There are four routes: **6-digit room code**, **public room list**, **Steam friend invite**, and **LAN**. The relay fallback is automatic when a direct connection fails, so a failed direct connect is not necessarily a failed join.

If you are joining someone else's world, remember that your character is yours. You can bring your own character with their backpack, equipment and skills, or create a new one for that world. That is a 1.0 feature, not a mod.

## Progression and saves

Co-op progression had a rocky launch, and the patch notes tell the story:

- **1.0.5:** co-op progress kept.
- **1.0.10–1.0.12:** item duplication, item loss and room-list fixes; 1.0.10 filters the room list by game version.
- **1.0.14:** levels and skills earned in co-op and Horde **no longer roll back**, even when loading an old save; items are restored according to the save.

The practical rule is to play on the latest build. If you are on an older patch, assume progress and items can be lost, because that is exactly what the later patches fixed.

The 1.0.14 notes also say **guests far from the host still receive materials when breaking objects**. In a large map, that matters: a joiner looting a distant building should still get the resources, rather than the host silently absorbing them.

## Combat and rescue

Two co-op combat rules are worth knowing before a fight:

- **Downed players wait to be rescued.** Going down is not an immediate death; a teammate can pick you up.
- **Friendly fire is a host toggle.** If it is on, area weapons and turrets can hurt your group. If it is off, you can fight close together without worrying about a stray shell.

The 1.0.14 patch also makes **Horde elites and special infected target the weakest wall**. In co-op Horde, that means the group has to watch the whole perimeter, not just the side the host built first.

## Mod syncing

The host's mods sync automatically to joiners. That is convenient, but it has two consequences:

1. **Joiners may download a large mod set** before they can play. Ask first.
2. **A modded room is not the base game.** Weapon stats, items and balance can differ. If you are comparing runs, compare like with like.

The official MOD system supports a main-menu MOD Manager, `.zedmod` files or folders in `Mods/`, and one-click Steam Workshop uploads. Item ID conflicts are reassigned automatically, which reduces the classic mod-conflict failure.

## What the host's save means for a shared world

The host opens the room from their own save, which makes the host the owner of the world's progress. Joiners keep their own characters, but the buildings, containers and world state belong to the host's save.

Three practical consequences follow. First, **the host should back up the save before a long session**, especially before a patch lands; the 1.0.14 notes explicitly mention loading an old save and restoring items according to that save. Second, **the host should not delete a world casually**: the joiners' characters survive, but the shared base does not. Third, **the host's mod list is the session's mod list**, because mods sync automatically to joiners.

This is also why the 1.0.14 progression fix matters. Before that patch, levels and skills earned in co-op or Horde could roll back; now they do not, even when an old save is loaded. The world is still the host's, but the character progression is yours.

## Co-op roles and shared-base etiquette

The game supports a shared base, but it does not assign roles. A group that splits work explicitly will get further than a group that all loots the same building.

A simple division that matches the official systems:

- **Builder:** owns the voxel shell, the second exit and the repair materials. In Horde, this player watches the weakest wall, because 1.0.14 makes elites target it.
- **Scout:** runs the waypoint routes and brings back water, food and containers. Dormant Hordes are marked on the PDA, so the scout can route around them.
- **Combat specialist:** invests in the weapon and skill line that can kill a hard target. This is the player who handles Heavy Strike or the heavy weapons.
- **Support:** handles power, farming and the camp doctor runs. A base with refrigeration and a farm needs less looting, which reduces the number of risky trips.

Shared storage needs a convention. Put communal building materials in one container and medical supplies in another, and keep personal kits on your character. The host's save is the world; a joiner who stores a unique item in a container is trusting the host not to overwrite it. The 1.0.12 and 1.0.14 item fixes reduce that risk, but they do not remove the need for a convention.

## Troubleshooting: "unable to enter room code"

The developer published a dedicated support post for this exact error on 2026-11-07. The general order that matches the patch notes is:

| Symptom | First thing to check | Why |
|---|---|---|
| "Unable to enter room code" | Follow the official support post; then retry, because relay fallback is automatic | The error has an official solution; a direct-connect failure is not necessarily final |
| Room list is empty or missing friends | Both players on the same game version | 1.0.10 filters the room list by version |
| Joined but items disappeared | Update to 1.0.12 or later | 1.0.10 and 1.0.12 fixed item duplication/loss |
| Levels or skills rolled back | Update to 1.0.14 or later | 1.0.14 stops co-op and Horde progression rollback |
| Long session becomes laggy | Update to 1.0.13 or later | 1.0.13 includes a long-session lag fix and better co-op connections |
| Guest cannot pick up materials far from host | Update to 1.0.14 or later | 1.0.14 fixes distant-guest material collection |

If none of those apply, check the basics: the host is actually in a room, the password is correct, the game is not blocked by a firewall, and both players are on the same branch. We have not verified a fix for every network topology, so treat this as a triage order rather than a guarantee.

## Horde Mode in co-op

Horde supports solo or up to four players. The official rules describe defending a merchant RV camp, waves arriving at dusk, an airdrop after each cleared wave, a rest every five waves, and a default win condition of 20 waves. Experience, attribute points and skills carry between runs, and solo and team runs have separate leaderboards.

Because progression carries, a failed Horde run is not wasted. That is also why the ranked rules are strict about console commands and trainers: the leaderboard is meant to reflect earned progression.

## What is not confirmed

- **Dedicated servers.** Not mentioned in the official material we checked.
- **Cross-platform play.** The game is Windows-only, and no cross-play statement was found.
- **Maximum stable player count under heavy mods.** The official cap is 8, but mod load and host hardware can lower the practical number.
- **A full list of every 1.0.x co-op fix.** The patch notes we used are the official announcement stream; individual hotfixes may not all be mirrored there.

For the base you are defending with friends, read the [base building guide](/guides/zed-zone-base-building). For the skills that make a Horde team work, read the [best build guide](/guides/zed-zone-best-build). For the official console and its ranked-event prohibition, read the [console commands guide](/guides/zed-zone-console-commands).
