---
title: "Shift At Midnight Mods Guide: BepInEx & More Players"
description: "Shift At Midnight has no Steam Workshop, but Thunderstore and Nexus mods add text chat, pings, and lobbies above 3 players. BepInEx setup, limits, and risks."
category: "Guides"
version: "1.0"
updated: "2026-11-07"
date: "2026-11-07"
keywords:
  - "shift at midnight mods"
  - "shift at midnight mod"
  - "shift at midnight bepinex"
  - "shift at midnight more players mod"
  - "shift at midnight nexus mods"
  - "shift at midnight thunderstore"
  - "shift at midnight mod 4 player"
  - "shift at midnight steam workshop"
related:
  - multiplayer-faq-guide
  - coop-strategy-guide
  - pc-performance-guide
  - save-system-and-cloud-guide
  - beginner-guide
  - faq-content
sources:
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-23 (published); 2026-11-07 (accessed)"
    text: "Official changelog read verbatim from the Steam News API. It states: 'When creating a lobby, you can now select a max player count of 6 players.' It also warns: 'The game is designed and has always been marketed around a maximum of 3 players. If you select a max player lobby above that, you must understand that you are playing outside of the way the game is designed. The game will likely become too chaotic, and is not recommended for your first playthrough.'"
  - tier: "Official"
    title: "Steam announcement — 'Introducing the CRACK at Midnight Bundle' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-10-26 (published); 2026-11-07 (accessed)"
    text: "Official announcement text describes the game as 'An online co-op detective horror for up to 3 players' with 'randomly generated shifts' in which 'some are only pretending to be human', and where a mistake forces players to 'board up, set traps, and hide.' Reviewed with the other 35 announcements returned by the Steam News API; none announces mod support, Steam Workshop integration, or official modding tools."
  - tier: "Community"
    title: "The Shift At Midnight Mod Database (Thunderstore)"
    url: "https://thunderstore.io/c/shift-at-midnight/"
    date: "2026-11-07 (accessed)"
    text: "Community mod index. On 2026-11-07 it listed 22 packages, including BepInExPack IL2CPP, ShiftMorePlayers ('Raises the 3-player cap to 250; host-only on Steam, all players on Xbox'), MoreShiftAtMidnightPlayers ('Raises lobby size up to 99, default 32; host-only installation'), Overtime ('Late joining, up to 7 players...'), Chatter (text chat), Beacon (ping markers), PerPlayerVoiceVolume, LODSettings, ModSettingsMenu, NIGHTMARE Mode and CheatsForever. The page presents these as community mods, not an official database."
  - tier: "Community"
    title: "How to Add More Players in Shift At Midnight With the ShiftMorePlayers Mod (AllThingsHow)"
    url: "https://allthings.how/how-to-add-more-players-in-shift-at-midnight-with-the-shiftmoreplayers-mod/"
    date: "2026-11-07 (accessed)"
    text: "Fetched in full. Reports that ShiftMorePlayers removes the hard cap, defaults to 8 players and accepts 2–250 in its config, and that only the host needs it while vanilla friends can still join. Gives the install order: BepInEx 6 IL2CPP bleeding-edge extracted next to ShiftAtMidnight.exe, launch once, place ShiftMorePlayers.dll in BepInEx\\plugins, then relaunch. Config path: BepInEx\\config\\com.tntcrafthim.shiftmoreplayers.cfg. Warns the mod does not scale difficulty and that spawn points, story scripts and performance can break past roughly ten players."
  - tier: "Community"
    title: "Shift At Midnight Mods — Workshop, BepInEx & ShiftMorePlayers (shiftatmidnightwiki.site)"
    url: "https://shiftatmidnightwiki.site/mods/"
    date: "2026-11-07 (accessed)"
    text: "Fetched in full. States 'There is no Steam Workshop and there are no official modding tools', that the game is Unity IL2CPP 64-bit so 'BepInExPack IL2CPP is the prerequisite — not the Mono build', and that some mods need BepInEx 6 IL2CPP bleeding-edge. Reports ShiftMorePlayers defaults to 8, recommends 8 with a safe ceiling around 10, says only the host needs it, and warns that patches break plugins, achievements compatibility is unknown, nothing is vetted, and PC-only modding means console players cannot join modded lobbies."
  - tier: "Editorial"
    title: "Install order, mod shortlist and risk checklist"
    url: "https://shiftatmidnightwiki.vercel.app/guides/mods-guide"
    date: "2026-11-07"
    text: "The recommended install order, the shortlist of mods worth installing, the practical player-count guidance and the risk checklist are our synthesis of the sources above. They are operational advice, not developer statements. Claims the game does not confirm are marked [Community] or [Unconfirmed]."
---

# Shift At Midnight Mods Guide: BepInEx & More Players

Shift At Midnight has no Steam Workshop and no official mod tools. Community mods still exist on Thunderstore and Nexus, and the most popular one raises the lobby above the designed three-player limit. This guide covers the loader, installation, the best mods, safe player counts, and the risks.

## Quick answer

| Question | Answer | Status |
|---|---|---|
| Is there a Steam Workshop? | No. Mods are hosted on Thunderstore and Nexus. | [Community] |
| Are there official mod tools? | No. None has been announced in the Steam news feed. | [Official] |
| What loader do mods need? | BepInEx (IL2CPP build, not Mono). | [Community] |
| Can I play with more than 3 players? | Yes: an official 6-player lobby option, or mods that raise the cap further. | [Official] / [Community] |
| Does everyone need the mod? | Usually only the host on Steam. Vanilla friends can join a modded host. | [Community] |
| Is modding supported on Xbox? | No. Mods are a PC-only route. | [Community] |
| Will mods break achievements? | Not documented. Treat it as unknown. | [Unconfirmed] |

## What the game officially supports

The official description still frames Shift At Midnight as "An online co-op detective horror for up to 3 players," built around randomly generated shifts where "some are only pretending to be human." [Official] That three-player figure is the designed experience, not a technical ceiling.

The technical ceiling moved on **23 July 2026**, when the developer shipped a day-one patch titled "6 PLAYER LOBBIES + FIXES." The changelog says:

> "When creating a lobby, you can now select a max player count of 6 players." [Official]

The same post adds a warning worth repeating before you touch any mod:

> "The game is designed and has always been marketed around a maximum of 3 players. If you select a max player lobby above that, you must understand that you are playing outside of the way the game is designed. The game will likely become too chaotic, and is not recommended for your first playthrough." [Official]

So there are two separate routes to a bigger lobby: the built-in 6-player selector, and community mods that go beyond it. The [Multiplayer FAQ](/guides/multiplayer-faq-guide) covers invites, crossplay pools and the official lobby options; this page covers the mod route.

## Where Shift At Midnight mods live

There is no Steam Workshop page for the game, and none of the 36 announcements returned by the Steam News API on 2026-11-07 mentions mod support, Workshop integration, or official modding tools. [Official] The community filled the gap.

On 2026-11-07 the Thunderstore "Shift At Midnight" section listed **22 packages**, including the BepInEx loader pack and several gameplay mods. [Community] Nexus Mods hosts a separate set, and it is where the most-cited more-players mod is distributed. Neither site is official, and neither is curated by the developer.

The game is a **Unity IL2CPP, 64-bit** build, which matters for the loader choice. You need the IL2CPP build of BepInEx, not the Mono build. Some mods specifically require a BepInEx 6 IL2CPP bleeding-edge release. [Community]

Two mod managers are commonly used: **r2modman** and **GaleModManager**, both listed on Thunderstore. [Community] A manager is optional but makes removing a broken plugin much easier after a game patch.

## Install BepInEx and a mod manually

This is the manual route. A mod manager can handle the loader for you.

1. **Close the game completely.** Do not install into a running session.
2. **Download a BepInEx 6 IL2CPP bleeding-edge build** (the `BepInEx-Unity.IL2CPP-win-x64` package) and extract it into the game root, next to `ShiftAtMidnight.exe` — not into a subfolder. [Community]
3. **Launch the game once through Steam**, reach the main menu, then quit. BepInEx creates its folder structure on that first run. [Community]
4. **Drop the mod DLL into `BepInEx\plugins\`.** For ShiftMorePlayers that is `ShiftMorePlayers.dll`. [Community]
5. **Relaunch and open CREATE LOBBY.** The player-count dropdown should now show values above the vanilla range. [Community]

If the dropdown does not change, the usual causes are the wrong BepInEx build (Mono instead of IL2CPP), the loader extracted one folder too deep, or a plugin built for a different game version. Check the mod page's own prerequisites before assuming the game is broken.

## The mods worth knowing

| Mod | What it does | Host-only? |
|---|---|---|
| **ShiftMorePlayers** | Raises the lobby cap, defaults to 8, accepts 2–250 in its config | Yes on Steam; all players on Xbox [Community] |
| **MoreShiftAtMidnightPlayers** | Raises lobby size up to 99, default 32 | Yes [Community] |
| **Overtime** | Late joining up to 7 players, plus bug fixes and extra content | Host-controlled [Community] |
| **Chatter** | Adds simple text chat | No [Community] |
| **Beacon** | Middle-click ping markers visible through walls | No [Community] |
| **PerPlayerVoiceVolume** | Per-player voice sliders from 0% to 200% | Client-side [Community] |
| **LODSettings** | LOD bias setting to reduce object pop-in | No [Community] |
| **ModSettingsMenu** | One configuration screen for installed mods | No [Community] |
| **NIGHTMARE Mode** | Harder enemies, higher quotas, impatient customers | Host [Community] |
| **CheatsForever** | Cheat menu | No [Community] |

The more-players mods are the reason most people search for this game's mods at all. [Community] The rest are quality-of-life: text chat and pings help when proximity voice is not enough, per-player volume fixes one loud friend, and the LOD setting targets the pop-in some players notice outdoors.

The cheat menu is third-party; using it in a public lobby is a good way to get removed. Nothing on these sites is vetted by the developer. [Community]

## How many players can you actually run?

The config may accept 250, but the game will not. Community reporting converges on a practical ceiling of about **10 players**. Past that, spawn points, story scripts and performance start to break. [Community]

Two more limits matter:

- **The mods do not scale difficulty.** ShiftMorePlayers is described as removing a cap, not rebalancing the game. With more people, stocking, cleaning and ID checks get easier, so the horror loop gets weaker. [Community]
- **Modded lobbies are PC-only.** There is no Xbox or Microsoft Store equivalent, so console players cannot join a modded session. [Community]

If your goal is simply four to six players, try the official lobby selector first. It is supported, it does not need a loader, and it will not break after a patch. Use mods only when you specifically want to go beyond six.

## Risks and housekeeping

Modding an actively patched game has a maintenance cost. The developer shipped multiple updates in the first months, and the community mod page warns plainly that "patches break plugins." [Community] Practical rules:

1. **Back up your save before adding mods.** The save lives in `%USERPROFILE%\AppData\LocalLow\Kwalee\ShiftAtMidnight`; the [Save System Guide](/guides/save-system-and-cloud-guide) covers backups and cloud conflicts.
2. **Remove mods before reporting a bug.** A crash with plugins installed is not a useful bug report.
3. **Re-check mod pages after every game update.** A plugin that worked last week may fail silently after a patch.
4. **Do not install from reuploads.** Use the Thunderstore or Nexus listing, not a mirror or a video description link. [Community]
5. **Expect achievement weirdness.** Whether mods disable achievements is not documented; treat it as unknown. [Unconfirmed]

Performance is a separate issue. More players and more plugins both add load, and the [PC Performance Guide](/guides/pc-performance-guide) covers stutters, crashes and the settings that help most.

## FAQ

### Does Shift At Midnight have Steam Workshop?

No. There is no Workshop page and no official modding API. Community mods are distributed through Thunderstore and Nexus. [Community]

### Can I play Shift At Midnight with 4 players without mods?

Yes. The 23 July 2026 patch added a lobby selector that goes up to 6 players, though the developer states the game is designed for 3 and warns that larger lobbies are chaotic. [Official]

### Do all players need ShiftMorePlayers?

On Steam, only the host needs it, and friends running the vanilla game can still join. The Thunderstore listing notes that on Xbox all players need it. [Community]

### Will mods get me banned or break my save?

There is no documented ban system for modded private lobbies, and the more-players mod is described as a single DLL that does not modify game files and can be removed cleanly. [Community] That is not a guarantee. Back up your save first, and treat any mod as unsupported software.

### Can Xbox players join a modded lobby?

No. Mods are PC-only, so a modded Steam lobby cannot include console players. [Community]

### Is there a mod that adds new customers or nights?

Thunderstore lists content mods such as Overtime, which adds late joining, extra customers and special nights, and NIGHTMARE Mode, which raises difficulty. [Community] These are community projects and can lag behind official patches.

## Bottom line

Shift At Midnight is moddable, but not officially: no Workshop, no mod tools, and no developer vetting. The safe play is to use the built-in 6-player selector for a slightly bigger group, and only reach for BepInEx and a more-players mod when you accept the maintenance cost. Keep the group near ten, back up the save, and re-check your plugins after every patch.
