---
title: 'Casualties Unknown Multiplayer: Co-op, Mods & How to Play'
description: 'Casualties Unknown has no built-in multiplayer; co-op comes from the Casualties: Together mod. How it works, how to install it, and what breaks in play.'
keywords: ['casualties unknown multiplayer', 'casualties unknown co op', 'casualties unknown multiplayer mod', 'casualties together', 'casualties unknown steam multiplayer', 'coop']
category: Multiplayer
version: 'pre-release'
updated: '2026-12-07'
related:
  - beginner-guide
  - console-commands-and-cheats
  - layers-and-endings-guide
  - medical-and-injury-guide
sources:
  - tier: "Official"
    text: "Steam store page (appid 4576490, checked 2026-11-01) — Single-player and Family Sharing categories only, no multiplayer or co-op category"
  - tier: "Community"
    text: "GitHub 'creaturefeaturelarry/casualties-together' (checked 2026-11-01) — BepInEx 5.4.23.5 online co-op mod, Steam lobbies, voice and text chat, CPR minigame, spectate and respawn"
  - tier: "Community"
    text: "Nexus Mods 'scavprototype/mods/67' (checked 2026-11-01) — author's own notes on missing client prediction, network ownership, deterministic RNG and anti-cheat"
  - tier: "Community"
    text: "scavprototype.wiki.gg (checked 2026-11-01) — community reference for base-game systems the mod builds on"
---

# Casualties Unknown Multiplayer: Co-op, Mods & How to Play

Casualties: Unknown has no official multiplayer. The Steam store page lists Single-player and Family Sharing, with no co-op, online PvP or multiplayer categories, and no official announcement mentions a networked mode. If you want to play with a friend, the only route is a community mod.

This guide covers both halves honestly: what the base game does and does not support, and how the Casualties: Together mod works — including the flaws its own author documents.

## Quick answers

### Is Casualties: Unknown multiplayer?
No. The Steam store page lists Single-player and Family Sharing only, with no co-op or multiplayer category, so there is no built-in way to play with a friend.

### Does Casualties: Unknown have multiplayer?
Not in the base game. Online co-op comes only from the community Casualties: Together mod, which is built against the demo rather than the full release.

### Is there a Casualties: Unknown multiplayer mod?
Yes. Casualties: Together is a BepInEx online co-op mod distributed on GitHub and Nexus Mods; it needs BepInEx 5.4.23.5, and its own author notes missing client prediction and desync.

### What is the Casualties: Unknown wiki?
This site is an unofficial fan-made Casualties: Unknown wiki. New players should start with the [beginner guide](/guides/beginner-guide), and the [console commands and cheats page](/guides/console-commands-and-cheats) covers debug tools if you are experimenting.

## Why the base game has no built-in multiplayer

No. The store page categories are the clearest evidence: Single-player and Family Sharing, nothing else. There is no lobby, no invite flow and no host option in the demo.

The launch announcement does not list multiplayer among the full release features either. Its four headline additions are layers 6–11, three endings, three characters and 40 achievements. A networked mode would be a large enough feature to appear there.

So treat every "Casualties: Unknown multiplayer" search result as being about the mod unless it explicitly says otherwise. The keyword cluster is large — co-op terms are the single biggest group in the game's search data — which is exactly why unofficial pages overstate it.

## Why does the game look like it has co-op?

Because a mod exists and it is good enough to be mistaken for a feature. Casualties: Together adds online co-op to the demo build and is distributed through GitHub and Nexus Mods.

The confusion is understandable. The game's injury system invites co-operation — one player stabilising another, sharing medical supplies, carrying a downed body — and the mod leans into that by adding CPR and spectator respawns. But it is a community project with one author, not a studio feature.

There is also a practical reason to care about the distinction: mod compatibility is not guaranteed with the 9 November release, and anything built against the demo may stop working on day one.

## How do you install Casualties: Together?

The mod requires BepInEx 5.4.23.5, the standard Unity mod loader. The general install shape is the same as any BepInEx mod:

1. Download BepInEx 5.4.23.5 for the correct architecture from its official release page.
2. Extract it into the game's root folder, next to the game executable.
3. Run the game once so BepInEx generates its folder structure.
4. Place the Casualties: Together DLL in the BepInEx plugins folder.
5. Launch the game and use the mod's lobby menu to host or join.

The exact folder layout and current file names are in the GitHub repository and on the Nexus page, and those are the sources to follow rather than a copied tutorial. Mod loaders change, and a stale path in a guide is the most common reason an install fails.

Back up your save before installing anything. The base game already warns that editing saves can corrupt later layers, and adding a network layer to a game with no client prediction increases the odds of state divergence.

## What does the mod actually add?

| Feature | What it does | Practical effect |
|---|---|---|
| Steam lobbies | Host and join through Steam | No port forwarding or external server |
| Voice and text chat | In-game communication | You can coordinate treatment |
| CPR minigame | Revive a downed partner at roughly 100 BPM | Adds a way back from cardiac arrest |
| Spectate and respawn | Dead players watch, then rejoin on the next layer | Death is a delay, not a run end |
| Shared world | Both players descend the same cave | Loot and hazards are shared, not instanced |

The CPR minigame is the feature that fits the game best. Cardiac arrest is a real failure state in single-player, and having a second person perform compressions is a natural extension of the medical simulation rather than a bolt-on.

Spectate-and-respawn is the bigger design change. It softens the game's core tension, because dying no longer ends the run. That is a legitimate way to play, but it is a different game from the one the developer balanced.

## What are the known problems?

The author is unusually candid, and their own notes are the best warning available.

| Limitation | What it means in practice |
|---|---|
| No client prediction | Your movement can feel delayed or rubber-band |
| No network ownership | Physics objects may desync between players |
| No deterministic RNG | The same layer can look different to each player |
| No anti-cheat | Anyone can edit their own state |

The deterministic RNG point is the important one. If the world generation is not synced, two players can disagree about where a ladder is or whether a crate has been opened. Most co-op sessions will not notice; a long session will.

There is also no official support. The developer has not endorsed the mod, and a bug caused by it is not something the studio can fix.

## Will the mod work with the 9 November release?

`[Unconfirmed]`. The mod is built against the demo and itch versions. The full release adds layers 6–11, characters, endings and achievements, and any of those changes could break a mod that hooks the same systems.

Two outcomes are plausible. Either the author updates the mod for the release build, or the mod stays pinned to the demo and co-op remains a five-layer experience. Watch the GitHub repository for a release-build branch rather than assuming compatibility.

If co-op matters more to you than new content, the demo is free and the mod is known to work there. That is a legitimate reason to play the demo with a friend before buying.

## Is playing with a mod risky?

Three risks, in order of likelihood.

The first is instability. A mod that changes networking in a game with no network code can crash, and a crash mid-run can cost a save. Keep a backup.

The second is desync. Two players seeing different loot or terrain is annoying rather than dangerous, but it can waste a session.

The third is account risk. The game has no anti-cheat and no VAC integration that has been announced, so the direct risk is low. Steam's general terms still apply to modded multiplayer, and the safe assumption is that anything unofficial is at your own discretion.

None of these are reasons not to try it. They are reasons to try it in the demo first.

## Is co-op actually worth it?

For the right pair, yes. Casualties: Unknown is a game about managing a body that fails in specific ways, and sharing that management with another person is genuinely interesting: one player treats the bleeding while the other finds the chest drain.

It also removes the game's main source of tension, which is that death is permanent for the run. If that tension is why you play, co-op will feel like a different, easier game. The [layers and endings guide](/guides/layers-and-endings-guide) explains how much of the descent's pressure is designed rather than incidental.

If you are still learning the systems, play single-player first. The [beginner guide](/guides/beginner-guide) covers the opening loop, and the [medical and injury guide](/guides/medical-and-injury-guide) covers the treatments you would be coordinating. Co-op is a multiplier on knowledge you already have, not a substitute for it.

## What are the alternatives to modded co-op?

Two informal options work without touching the game files.

The first is screen sharing. One player drives, the other reads the health panel and calls treatments. It preserves the single-player balance and needs no install, which makes it the safest way to introduce someone to the game.

The second is parallel play. Two people run the same layer at the same time and compare outcomes. It is not co-op, but it turns the game into a shared puzzle, and it works on any platform the game supports.

Both are honest workarounds for a game that, officially, is meant to be played alone. If the studio adds multiplayer later, this page will say so; until then, the [FAQ page](/faq) is the place to check the confirmed feature list.
