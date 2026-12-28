---
title: "Sailwind Multiplayer Guide: Co-op Mod & BepInEx Setup"
description: "Sailwind multiplayer is not official — how to play co-op with the BepInEx SailwindCoop mod: host and guest setup, LAN and Steam P2P, version matching."
category: "Guides"
version: "1.0"
updated: "2026-12-29"
date: "2026-12-06"
keywords:
  - sailwind mods
  - sailwind co op mod
  - sailwind multiplayer mod
  - sailwind bepinex
  - sailwind coop
  - sailwind nexus mods
related:
  - beginner-guide
  - ships-guide
  - faq-guide
  - fishing-cooking-guide
sources:
  - tier: "Official"
    text: "Sailwind store page and Steam categories list the game as single-player; there is no official multiplayer or Steam Workshop support. https://store.steampowered.com/app/1764530/Sailwind/"
  - tier: "Community"
    text: "SailwindCoop by pander33 on Nexus Mods (v0.8.0) and Thunderstore: BepInEx-based co-op, host plus up to four guests, shared boat/items/weather. https://www.nexusmods.com/sailwind/mods/5"
  - tier: "Community"
    text: "DiamondMiner99/sailwind-coop GitHub fork and wiki: a separate 2–8 player fork with different version requirements. https://github-wiki-see.page/m/DiamondMiner99/sailwind-coop/wiki"
  - tier: "Editorial"
    text: "Compatibility warnings and the setup order are our synthesis. Mods are unofficial and can break on any game patch, including 1.0."
---

# Sailwind Mods and Co-op Guide: Multiplayer, BepInEx, Setup

Sailwind is a single-player game. There is no official multiplayer mode and no Steam Workshop support on the store page. Co-op exists entirely through community mods, and the main one is a BepInEx plugin called SailwindCoop. This guide explains what the mod does, how to install it, and the compatibility rules that decide whether it works at all.

## What Is and Is Not Official

The store page lists Sailwind as single-player, with Family Sharing as the only extra Steam feature. Categories do not include multiplayer or Steam Workshop. [Official]

That means:

- No official co-op, no official servers, no official matchmaking.
- No official mod browser or Workshop subscriptions.
- Every multiplayer session depends on a community mod and matching versions between players.

If a guide tells you to "invite a friend" without mentioning a mod, it is describing something the base game does not do.

## The Main Co-op Mod: SailwindCoop

SailwindCoop by **pander33** is distributed on Nexus Mods and mirrored on Thunderstore. Community documentation describes it as follows: [Community]

- **Players:** one host plus up to four guests, five total.
- **Shared world:** boat control (helm, sails, winches, anchor, mooring, hatches, pumps), items, cooking, fishing and foraging, weather, wind, waves and time.
- **Wallet:** shared or personal, with coins handed over using **H**.
- **Social features:** visible player avatars, a gesture wheel on **G**, group sleep, teleport-to-boat, and a deck dice mini-game.
- **Connection:** LAN over UDP 7777, Steam P2P or friend invites, or a VPN such as ZeroTier, Hamachi or Tailscale; port forwarding for direct internet play.

The mod menu is opened with **Esc**, and **F8** opens the extended co-op window for name, IP, port and settings.

## Installation Requirements

The mod is a BepInEx plugin, so BepInEx must be installed first. Community instructions specify **BepInEx 5.4.23.x (x64)**, with a bundle available from the mod's GitHub releases. [Community]

A typical install order:

1. Install BepInEx 5.4.23.x x64 into the Sailwind folder.
2. Launch the game once so BepInEx generates its folders, then close it.
3. Copy the SailwindCoop DLL into `BepInEx/plugins`.
4. Launch the game and open the co-op menu with Esc.
5. Every player must run the same mod version and the same protocol.

On Steam Deck or Linux, community instructions recommend the launch option:

```
WINEDLLOVERRIDES="winhttp=n,b" %command%
```

Without it, BepInEx may not load under Proton.

## Version Matching Is the Whole Game

The single most common reason co-op fails is a version mismatch. The mod's protocol number must match on every machine, and the mod must support the installed Sailwind build.

At the time of the mod's v0.8.0 release, community documentation listed protocol **106** and a requirement of **Sailwind 0.40**. Sailwind is now on **1.0**, released 2026-12-05, so the first thing to check is whether the mod page lists 1.0 support. If it does not, the mod may load but fail to connect, or it may crash. [Community]

Practical rules:

- Check the mod page's "requirements" and changelog before installing.
- Match the game version and the mod version across all players.
- Do not mix the Nexus/Thunderstore build with the GitHub fork; they are different projects with different protocols.
- Back up your save before the first session. Co-op may write to a separate slot, but a backup costs nothing.

## The Alternative Fork

There is a second, separate co-op project: **DiamondMiner99/sailwind-coop**, a fork built on Pillumz/sailwind-coop. Community documentation describes it as supporting **2–8 players** (host plus up to seven), fully Steam-P2P and menu-driven with no port forwarding, a shared host-authoritative wallet, and co-op saves in a separate slot (slot 5). At the time of writing it required **Sailwind 0.38**, which makes it older than the current 1.0 build. [Community]

Do not follow the two projects' install instructions interchangeably. Pick one, read its own wiki, and match its stated game version.

## Other Mods Worth Knowing

The mod scene is small but active. Community sources mention:

- **EconomyOverhaul** by DogEggz, which adds cargo loans, water damage, bankruptcy resets and changed exchange-rate mechanics. It is a gameplay overhaul, not a vanilla feature; do not assume its rules apply to an unmodded game. [Community]
- **Sailwind Rig Balance**, a shipyard tool for visualising sail-plan balance. [Community]
- Assorted ship and map mods distributed through Nexus and Thunderstore.

Because Sailwind just left Early Access, expect mod authors to need time to update. A mod that worked on 0.41 may not work on 1.0.

## Is Co-op Worth It?

Co-op changes the game substantially. Sailwind's core loop is about managing a boat alone: trimming sails, navigating, cooking, sleeping. With a crew, those tasks can be split, which makes larger ships and longer crossings more practical. It also adds coordination overhead: someone has to steer, someone has to trim, and everyone has to agree on the route.

If you want the vanilla experience first, play solo until you can handle a Sanbuq. If you specifically want multiplayer, treat the mod as an unofficial project with a compatibility window, not as a permanent feature. The [beginner guide](/guides/beginner-guide) and [ships guide](/guides/ships-guide) apply to co-op too; the [FAQ](/guides/faq-guide) covers the platform questions that come up before buying.

## Troubleshooting a Failed Connection

If the host and guests cannot see each other, work through these checks in order:

1. **Version mismatch.** Confirm every player has the same Sailwind build and the same mod version, and that the protocol number matches. This is the most common cause.
2. **BepInEx loaded.** Open the BepInEx console or log and confirm the plugin loaded. If it did not, re-check the install path and, on Steam Deck, the launch option.
3. **Network path.** LAN requires both machines on the same network and UDP 7777 open. Steam P2P requires both players to be Steam friends. Direct internet play needs port forwarding or a VPN such as ZeroTier, Hamachi or Tailscale.
4. **Competing mods.** Temporarily disable other plugins to rule out a conflict.
5. **Save compatibility.** Start a fresh co-op save for the first test rather than loading a heavily modded solo save.

If it still fails, check the mod's GitHub issues and changelog. Because the game just left Early Access, a fix may not exist yet.

## Performance and Stability

Co-op adds network state and extra avatars on top of an already detailed sailing simulation. Community reports describe it as early-development software, with bugs expected. Expect occasional desyncs, especially around shared physics such as sails, anchors and mooring ropes. Save before a long shared voyage, and treat the session as something to restart if it degrades.

Running the game on lower settings can help on older hardware, particularly when several players share a busy port. The base game's own performance options still apply; the mod does not replace them.

## Can You Combine Co-op With Other Mods?

Sometimes, but not reliably. Gameplay overhauls that change the economy, ship stats or save format can conflict with co-op, and every player must run a compatible set. The safest approach is to get vanilla co-op working first, then add one mod at a time and test a short session. Mods that only change visuals are lower risk than mods that change simulation state.

## Solo and Co-op Saves

The two co-op projects differ here, which is another reason not to mix their instructions. The DiamondMiner99 fork is documented as saving co-op games to a separate slot (slot 5), while the Nexus/Thunderstore build shares the host's world and save. Back up the save folder before the first session regardless of which build you use. If you later return to solo play, keep a known-good solo save so a co-op experiment cannot overwrite it.

## Sources and Verification

Official: [Sailwind store page](https://store.steampowered.com/app/1764530/Sailwind/) and the [1.0 release announcement](https://steamcommunity.com/games/1764530/announcements/detail/1851095567583603), checked 2026-12-06.

Community-reported: [SailwindCoop on Nexus Mods](https://www.nexusmods.com/sailwind/mods/5), [SailwindCoop on Thunderstore](https://thunderstore.io/c/sailwind/p/pander33/SailwindCoop/), the [DiamondMiner99/sailwind-coop wiki](https://github-wiki-see.page/m/DiamondMiner99/sailwind-coop/wiki), and Steam Community discussions, checked 2026-12-06. Mod versions, player counts and game-version requirements are community-maintained and may be out of date.
