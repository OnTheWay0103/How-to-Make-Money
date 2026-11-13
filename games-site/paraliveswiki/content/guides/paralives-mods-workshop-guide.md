---
title: "Paralives Mods Guide: Steam Workshop, Folders and Fixes"
description: "Paralives mods guide for 0.1.9b: installing from Steam Workshop, the in-game Modding Tools, supported file types, folder paths and update breakage."
category: "Mods"
version: "0.1.9b"
updated: "2026-11-14"
date: "2026-11-14"
keywords:
  - "paralives mods"
  - "paralives steam workshop"
  - "paralives modding guide"
  - "paralives mods folder"
  - "paralives mods not showing up"
  - "paralives mods not working after update"
related:
  - paralives-paramaker-guide
  - paralives-build-mode-guide
  - paralives-live-mode-guide
  - paralives-early-access-roadmap
  - paralives-performance-faq
sources:
  - tier: "Official"
    title: "Paralives official FAQ"
    url: "https://www.paralives.com/faq"
    date: "2026-11-14 (accessed)"
    text: "Players can share their creations, custom content and mods through the Steam Workshop. Script mods are not planned at the moment. The game is single-player and does not require an internet connection to play."
  - tier: "Official"
    title: "Steam store page — Paralives"
    url: "https://store.steampowered.com/app/1118520/Paralives/"
    date: "2026-05-25 (released); 2026-11-14 (accessed)"
    text: "The store page lists “Experiment with our in-game modding interface to edit or add content to the game” and “Find community-made mods, houses and Parafolks through the Steam Workshop.” Steam Workshop is also listed as a store category."
  - tier: "Community"
    title: "Paralives Wiki — Creating a Mod and Uploading to the Steam Workshop"
    url: "https://paralives.wiki.gg/wiki/Creating_a_Mod_and_Uploading_to_the_Steam_Workshop"
    date: "2026-11-14 (accessed)"
    text: "Community documentation describes the entry points Main Menu → Modding Tools and My Mods → Create New Mod. Supported files are png and jpg textures, fbx and obj meshes, obj mesh deformations, fbx character rigs, .catalog animations, ogg/mp3/wav audio, txt text and ttf fonts. The thumbnail should be square and less than 15MB or the Workshop upload fails. Uploading uses the cloud icon in My Mods; updates prompt for Change Notes. The documented Windows folder is C:\\Users\\YOUR_USER\\AppData\\LocalLow\\Paralives, and Workshop downloads sit under steamapps/workshop/content/1118520."
  - tier: "Official"
    title: "Steam announcement — Patch Notes 0.1.9"
    url: "https://store.steampowered.com/news/app/1118520"
    date: "2026-10-08 (published); 2026-11-14 (accessed)"
    text: "Patch 0.1.9 added mod filtering by tags and a search bar, fixed an error that made mod lists go empty (one of several causes), fixed a freeze when opening the Mods menu, and fixed the in-game Browse Steam Workshop button so it uses the proper labels. The Known Issues section still lists mods going missing and save files getting corrupted as unresolved."
---

# Paralives Mods Guide: Steam Workshop, Folders and Fixes

Paralives supports mods through an in-game modding interface and the Steam Workshop. You can browse and subscribe to community mods, houses and Parafolks, or build your own mod from images, meshes, audio, fonts and text files. Script mods are not planned, and mods can break after patches — both facts are official.

## What mod support looks like in 0.1.9b

Mod support is a first-class feature, not an afterthought. The official store page lists an in-game modding interface and Steam Workshop integration as key features, and the official FAQ confirms that players can share creations, custom content and mods through the Workshop.

The Workshop is live and populated. On 14 November 2026 the Paralives Workshop page displayed 29 items. That is a small catalog by life-sim standards, which is expected for a game that launched in May 2026 and is still in Early Access.

Two official limits frame everything else:

- **Script mods are not planned at the moment.** The FAQ is explicit. Mods are asset and data mods, not code injection.
- **Mods can stop working after updates.** Patch 0.1.7’s known-issues section says it is “an expected result that some mods may eventually stop working as we update Paralives all throughout Early Access.”

If you install mods, install them with the expectation that a patch may break them and that the fix is usually an update from the mod author.

## What can be modded

The in-game interface is built to add or edit content across the three main systems. Community documentation points to guides for Live Mode, Build Mode and the Paramaker, covering:

- Furniture and build objects
- Clothing and Paramaker assets
- Interactions and animations
- Personality traits
- Skills
- Together Cards
- Sounds and music tracks
- Jobs and career data

That list is community-documented, but it is consistent with the official promise to “edit or add content to the game.” The practical categories most players care about are:

| Mod category | What it changes | Where it appears |
|---|---|---|
| Build assets | Furniture, decor, clutter | Build Mode catalog |
| Paramaker assets | Clothing, hair, accessories | Paramaker and dresser |
| Gameplay data | Traits, skills, jobs, cards | Live Mode systems |
| Audio | Sounds and music | In-game audio |
| Lots and households | Shared builds and families | Workshop, then in-game |

Workshop items are not all “mods” in the technical sense. Houses and households are shared creations, while a modpack changes content or data. The official store page distinguishes “mods, houses and Parafolks,” which is a useful reminder that the Workshop is also a sharing platform for builds and families.

## Installing from the Workshop

The Workshop flow is deliberately simple, but there is one step players miss: subscribing is not the same as enabling.

A reliable install order, based on the documented menu structure:

1. Launch the game and open the **Mods** menu from the title screen, before loading a save.
2. Open the **Browse Steam Workshop** tab.
3. Subscribe to the item. Steam downloads it in the background.
4. Return to **My Mods** and make sure the item is enabled.
5. Restart the game if the mod adds content that is loaded at startup.
6. Load the save and check the relevant catalog or menu.

The distinction between subscribed and enabled is community-reported, not printed in an official manual, but it matches how the documented My Mods page works. If an item is subscribed and enabled and still does not appear, the troubleshooting section below is the next step.

A second rule: do not install a large mod pack before you understand the base game. Every bug becomes ambiguous when ten mods are loaded. Install one category at a time, test in a throwaway save, then commit.

## Creating a mod

The creation flow is built into the game. Community documentation describes two entry points: **Modding Tools** on the main menu, and **My Mods → Create New Mod**.

The workflow:

1. Open **My Mods** and choose **Create New Mod**.
2. Name the mod in the pop-up window.
3. Use the folder icon to open the mod’s location on disk.
4. Drop supported files into the folder.
5. Build the content in-game, assigning textures, meshes, audio or data.
6. Set a thumbnail. It should be square, and it must be less than 15MB or the Workshop upload fails.
7. Return to **My Mods**, click the cloud icon, and add a description.
8. The game opens the Steam Workshop page; use **Edit title and description** and **Add/edit images & videos** to finish the listing.

Updating a mod uses the same cloud icon. The game prompts for **Change Notes**, which are public by default.

The exact labels are community-documented and may change. The important constraints are official-adjacent and stable: the interface exists, the Workshop upload exists, and the file types are documented.

## Supported file types

| Asset | Formats | Notes |
|---|---|---|
| Textures | png, jpg | Base colour and pattern images |
| 3D meshes | fbx, obj | Furniture and objects |
| Mesh deformations | obj | Shape variants |
| Character rig | fbx | Paramaker and animation rigs |
| Animations | .catalog | FBX animations must be packaged in Unity |
| Audio | ogg, mp3, wav | Sounds and music |
| Text | txt | Data and localisation strings |
| Fonts | ttf | UI and custom text |

The `.catalog` animation format and the Unity packaging requirement are the two technical details most likely to trip up a first-time modder. If an animation does not appear, check that it was packaged correctly before assuming the mod is broken.

## Where mods live

The documented Windows path for local mods is:

`C:\Users\YOUR_USER\AppData\LocalLow\Paralives`

Workshop downloads sit under the Steam library:

`steamapps\workshop\content\1118520`

The `1118520` is the Paralives Steam app ID, which is also the number in the store URL. If you are looking for a downloaded item, search for that folder rather than for the mod’s name.

The community documentation’s Mac path is unreliable, so this guide does not reproduce it. On macOS, use the folder icon in **My Mods** to open the correct location instead of typing a path from a guide.

Two cautions:

- **Do not move or rename Workshop folders manually.** Steam manages them, and manual changes can cause the item to re-download or disappear.
- **Back up local mods before a patch.** A patch can change the folder structure or invalidate an asset, and a backup is cheaper than rebuilding.

## When mods break after an update

Mod breakage is expected during Early Access. The official 0.1.7 notes say some mods may stop working as the game updates, and the 0.1.9 known-issues list still includes mods going missing.

Patch 0.1.9 addressed several causes:

- Fixed an error that made mod lists go empty.
- Fixed a freeze when opening the Mods menu.
- Fixed the in-game **Browse Steam Workshop** button so it uses the correct labels.
- Added tag filtering and a search bar to the Mods menu.

Patch 0.1.9b fixed incorrect Parafolk textures, which could affect texture-heavy mods. Patch 0.1.8b fixed a bug where players could not create new mods with FBX mesh files.

If a mod breaks after a patch, the order of likelihood is:

1. The mod author has not updated it for the new version.
2. The mod list is not refreshing; restart the game.
3. The item is subscribed but not enabled.
4. The mod conflicts with another mod that changes the same asset.
5. The save itself was corrupted, which is a separate known issue.

## Script mods and what is not supported

The official FAQ says script mods are not planned at the moment. That is a stronger statement than “not yet supported”: it is not on the current roadmap.

What that means in practice:

- No code-injection mods.
- No mods that add entirely new programmatic systems.
- No third-party framework that requires a script loader.
- Mods are limited to assets, data and content that the in-game interface can express.

If a mod page asks you to install a script loader, a DLL or an external patcher, it is outside the officially supported model. Treat it as unsupported and expect it to break.

## A troubleshooting order

When a mod does not show up, work from cheapest to most expensive:

| Step | Action | What it rules out |
|---|---|---|
| 1 | Check **My Mods** and enable the item | Subscribed but disabled |
| 2 | Restart the game | Menu and asset cache |
| 3 | Check the Workshop page for an update or a compatibility note | Outdated mod |
| 4 | Disable half the mods and retest | Conflict |
| 5 | Test in a new save | Save corruption |
| 6 | Verify the game files in Steam | Corrupted install |
| 7 | Remove the mod and check the known-issues list | Game bug, not mod bug |

Step 4 is the one people skip. Binary-search the mod list: disable half, test, then disable half of the remaining half. It finds a conflict in a handful of launches instead of dozens.

## Workshop etiquette and credits

The Workshop is a sharing platform, and the official sources do not publish a moderation policy in the pages reviewed for this guide. Two norms are safe and widely observed:

- **Credit asset creators.** If a mod uses someone else’s mesh or texture, link the source.
- **Do not re-upload someone else’s mod.** Use the Workshop’s own sharing and collection tools instead.

The official FAQ says players can share creations through the Workshop; it does not grant permission to redistribute another creator’s work.

## Where to go next

If you want to make custom clothing or hair, read the [Paramaker guide](/guides/paralives-paramaker-guide) first so you understand the asset categories. If you want to share a house, read the [Build Mode guide](/guides/paralives-build-mode-guide); buildings can be exported, but an entire lot cannot currently be exported. If the game is crashing rather than a mod failing, read the [performance FAQ](/guides/paralives-performance-faq).

Mods are one of the healthiest parts of the Early Access build, but they are also the fastest way to make a bug unreproducible. Install slowly, keep a clean save, and assume every patch may require a mod update.
