---
title: 'Casualties Unknown Multiplayer: Co-op, Mods & How to Play'
description: 'Casualties Unknown has no built-in multiplayer; co-op comes from the Casualties: Together mod. How it works on 1.0 and 1.1, how to install it, and what breaks in play.'
keywords: ['casualties unknown multiplayer', 'casualty unknown multiplayer', 'casualties unkown multiplayer', 'casulties unknown multiplayer', 'casualities unknown multiplayer', 'casualties unknown co op', 'casualties unknown multiplayer mod', 'casualties together', 'casualties together 1.1.0', 'casualties unknown steam multiplayer', 'coop']
category: Multiplayer
version: 'pre-release'
updated: '2026-12-16'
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
  - tier: "Official"
    title: "Steam announcement — Official Russian localization is coming to Casualties: Unknown (2026-12-03)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567573416"
    text: "Under a 'Multiplayer Mod' heading, the publisher highlights Casualties Together, says the people behind it have been hard at work on it, and notes it is recommended to finish the game first before trying the co-op mod; the mod is available on Nexus."
  - tier: "Official"
    title: "Steam announcement — Casualties: Unknown 1.1.0 Update Changelog (2026-12-14)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851729137130638"
    text: "1.1.0 patch notes begin with a warning that any installed mods, active or disabled, can cause issues after game updates; previous saves should be compatible. Additions include multiple save slots, a flare, cooked animal flesh and run settings, with no multiplayer feature listed."
  - tier: "Official"
    title: "Steam announcement — Casualties: Unknown is out now! (2026-11-09)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848664643355534"
    text: "Full release announcement: twice as many layers as the demo, 40 achievements, multiple characters, endings and QoL/bugfix content; no multiplayer mode is announced."
  - tier: "Community"
    title: "GitHub — creaturefeaturelarry/casualties-together README and releases"
    url: "https://github.com/creaturefeaturelarry/casualties-together"
    text: "README and release API checked 2026-12-16: requires BepInEx 5.4.23.5; install by unzipping BepInEx and the mod archive's 'mod' folder into the game root; Linux launch option WINEDLLOVERRIDES=\"winhttp=n,b\" %command%; a 'Deactivate MP Mod' button under Settings > General returns to single-player; features include Steam lobbies, voice/text chat affected by speech ability, pointing, shared body temperature, spectator respawn, dedicated server and console gamerules. Releases: v5.5.0 'Fullgame Update' (2026-11-10) targets v1.0; v5.5.4–v5.5.6 target v1.0.2; v5.5.9 (2026-12-15) adds v1.1.0 compatibility, temporarily disables host transfer, and notes the update is rushed while netcode is rewritten."
---

# Casualties Unknown Multiplayer: Co-op, Mods & How to Play

Casualties: Unknown has no official multiplayer. The Steam store page lists Single-player and Family Sharing, with no co-op, online PvP or multiplayer categories, and no official announcement mentions a networked mode. If you want to play with a friend, the only route is a community mod.

This guide covers both halves honestly: what the base game does and does not support, and how the Casualties: Together mod works — including the flaws its own author documents.

## Quick answers

### Is Casualties: Unknown multiplayer?
No. The Steam store page lists Single-player and Family Sharing only, with no co-op or multiplayer category, so there is no built-in way to play with a friend.

### Does Casualties: Unknown have multiplayer?
Not in the base game. Online co-op comes only from the community Casualties: Together mod, which now targets the full release (game v1.0.2) and added v1.1.0 compatibility in mod build 5.5.9 on 15 December 2026.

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

There is also a practical reason to care about the distinction: mod compatibility is not guaranteed across game updates. The mod followed the 9 November full release within a day, but each game patch — including 1.1.0 on 14 December 2026 — still needs a matching mod build.

## How do you install Casualties: Together?

The mod requires BepInEx 5.4.23.5, the standard Unity mod loader. The README's current install steps are:

1. Download BepInEx 5.4.23.5 (win_x64) from its official release page and the mod archive from Nexus Mods, Thunderstore or GitHub Releases.
2. In Steam, right-click Casualties: Unknown → **Manage → Browse local files** to open the game root folder.
3. Unzip the BepInEx archive into the game root folder.
4. Unzip the mod archive, open its `mod` folder, and move the contents into the game root folder.
5. Launch the game through Steam. Multiplayer buttons should appear in the main menu.
6. To go back to single-player, press **Deactivate MP Mod** in **Settings → General**.

**Linux / Steam Deck:** add `WINEDLLOVERRIDES="winhttp=n,b" %command%` to the game's launch options so Proton loads BepInEx. [Community]

Everyone in the lobby needs the same game version and mod build; mismatched versions are the usual cause of failed joins. [Community] The folder layout and current file names live in the GitHub repository and on the Nexus page — follow those rather than a copied tutorial, because mod loaders change.

Back up your save before installing anything. The base game warns that editing saves can corrupt later layers, and the developer's 1.1.0 patch notes add that installed mods — active or disabled — can cause issues after game updates. [Official]

## What does the mod actually add?

| Feature | What it does | Practical effect |
|---|---|---|
| Steam lobbies | Host and join through Steam | No port forwarding or external server |
| Voice and text chat | In-game communication, distorted by your character's speech ability | You can coordinate treatment |
| CPR and healing | Revive a downed partner or right-click another player to inspect and treat them | Adds a way back from cardiac arrest |
| Spectate and respawn | Dead players watch, then respawn when living players reach the next layer | Death is a delay, not a run end |
| Shared body temperature | Huddle near teammates to share warmth | Cold management becomes a group task |
| Carrying and pointing | Carry incapacitated friends; middle mouse marks a spot for everyone | Rescue and coordination tools |
| Shared world | Both players descend the same cave | Loot and hazards are shared, not instanced |
| Dedicated server | The mod can run as a dedicated server | Persistent host option for groups |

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

## Does the mod work with the full release and 1.1.0?

Yes — the mod followed the full release within a day and has tracked each patch, but the version pairing matters. Every player in the lobby needs the same game build and matching mod build. [Community]

| Game build | Mod build | Status |
|---|---|---|
| Demo v7.0.1 | 5.4.1 LTS branch | Kept for the old demo [Community] |
| 1.0 full release (9 November 2026) | 5.5.0 "Fullgame Update" (10 November 2026) | First full-release build; release notes warn it "isn't thoroughly tested but it works from start to end" [Community] |
| 1.0.1 / 1.0.2 | 5.5.1–5.5.6 (15–30 November 2026) | Fixes for traders, UI, durability, crashes and sync [Community] |
| 1.1.0 (14 December 2026) | 5.5.9 (15 December 2026) | Adds 1.1.0 compatibility; temporarily disables host transfer; notes the update is rushed while netcode is rewritten [Community] |

The developer's 1.1.0 patch notes open with a warning that any installed mods — active or disabled — can cause issues after game updates. Previous saves should be compatible, but backing up a save before a big update is still the sensible move. [Official]

On 3 December 2026 the publisher's Steam announcement added a **Multiplayer Mod** section highlighting Casualties Together, noting the team behind it has been working hard on it and recommending players finish the game before trying co-op. That is official recognition of the mod, not an official feature: the base game still ships single-player only, and neither the 1.0 nor the 1.1.0 patch notes list a multiplayer mode. [Official]

If co-op matters more than the newest content, the mod's older builds exist for older game versions, but you cannot mix builds across players — check the release page for the exact game version each mod release targets. [Community]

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

## How do I turn multiplayer off?

Open **Settings → General** and press **Deactivate MP Mod**. That returns the game to its normal single-player state without uninstalling BepInEx. If you want it gone entirely, remove the mod's files from the game root and delete the BepInEx folder; back up your save first. [Community]

## What are the alternatives to modded co-op?

Two informal options work without touching the game files.

The first is screen sharing. One player drives, the other reads the health panel and calls treatments. It preserves the single-player balance and needs no install, which makes it the safest way to introduce someone to the game.

The second is parallel play. Two people run the same layer at the same time and compare outcomes. It is not co-op, but it turns the game into a shared puzzle, and it works on any platform the game supports.

Both are honest workarounds for a game that, officially, is meant to be played alone. If the studio adds multiplayer later, this page will say so; until then, the [FAQ page](/faq) is the place to check the confirmed feature list.
