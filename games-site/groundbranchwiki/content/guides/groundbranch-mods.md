---
title: "GROUND BRANCH Mods Guide: Quick Create and Mod Kit"
description: "How GROUND BRANCH modding works in 1.0: Quick Create non-asset mods, the Epic-only Mod Kit, supported file types, uploads, and troubleshooting limits."
category: "Mods"
version: "1.0"
updated: "2026-11-12"
date: "2026-11-12"
keywords:
  - "ground branch mods"
  - "ground branch mod kit"
  - "ground branch quick create"
  - "ground branch modding"
  - "ground branch mods not working"
  - "ground branch steam workshop"
related:
  - groundbranch-weapons
  - groundbranch-game-modes
  - groundbranch-multiplayer-coop
  - groundbranch-beginner-guide
sources:
  - tier: "Official"
    title: "GROUND BRANCH on Steam"
    url: "https://store.steampowered.com/app/16900/"
    date: "2026-07-16 (published); 2026-11-12 (accessed)"
    text: "Steam store page (https://store.steampowered.com/app/16900/, accessed 2026-11-12): GROUND BRANCH by BlackFoot Studios and MicroProse Software, released 2026-07-16, listed for Windows only with no console platform, tagged Action / Indie / Simulation, priced at ¥90 on the China store page, appid 16900; the description emphasises in-depth character and weapon customization and the tagline 'Take your time. Think ahead. Get the job done.'"
  - tier: "Official"
    title: "GROUND BRANCH Wiki — Modding overview"
    url: "https://wiki.groundbranch.com/modding"
    date: "2026-11-12 (accessed)"
    text: "Official modding overview (https://wiki.groundbranch.com/modding, accessed 2026-11-12): modding splits into non-asset mods assembled inside the game through the Modding > Quick Create menu and asset mods built with Unreal Engine 4 assets in the Mod Kit; the site's columns cover the Quick Create menu, non-asset file types and condensed file names, game mode mods, patch mods, Mod Kit installation and content types, new item creation, Wwise custom audio, packaging and uploading, and weapon mods."
  - tier: "Official"
    title: "GROUND BRANCH Wiki — Quick Create"
    url: "https://wiki.groundbranch.com/modding/quick-create"
    date: "2026-11-12 (accessed)"
    text: "Official Quick Create page (https://wiki.groundbranch.com/modding/quick-create, accessed 2026-11-12): the default Staged Mod location is recommended because a username containing non-standard Unicode characters breaks the Steam uploader; a new Staged Mod folder creates its subfolders automatically; an unfinished mod appears in game as Mod ID #0 and can be tested at any time; the final screen creates and uploads the mod to the Steam Workshop; Replace Existing Mod overwrites the previously published mod with whatever the Staged Mod folder currently holds; title, description and screenshots are edited on the Workshop web page; visibility must be Public or Unlisted to share a mod or use it on a server."
  - tier: "Official"
    title: "GROUND BRANCH Wiki — Non-asset file types"
    url: "https://wiki.groundbranch.com/modding/non-asset-file-types"
    date: "2026-11-12 (accessed)"
    text: "Official non-asset file type reference (https://wiki.groundbranch.com/modding/non-asset-file-types, accessed 2026-11-12): Mission files use .mis under GroundBranch/Mission/<Map>/; game modes, LuaScript libraries and Mutators all use .lua under GroundBranch/GameMode/, GroundBranch/Lua/ and GroundBranch/Mutator/ respectively; localization uses .csv under GroundBranch/Localization/<lang>/; patches use .png under GroundBranch/Patches/<Category>; Custom Kit and AI Loadout both use .kit under GroundBranch/CustomKit/ and GroundBranch/AILoadouts/<Type>."
  - tier: "Official"
    title: "GROUND BRANCH Wiki — Installing the Mod Kit"
    url: "https://wiki.groundbranch.com/modding/sdk/installing-modkit"
    date: "2026-11-12 (accessed)"
    text: "Official Mod Kit installation page (https://wiki.groundbranch.com/modding/sdk/installing-modkit, accessed 2026-11-12): the Mod Kit is obtained free through the Epic Games Store because of Unreal Engine licensing and is found by searching GROUND BRANCH in the Epic library; the SDK shipped first with build 1034 and contains base systems but not maps or assets, supplying placeholder meshes such as weapons so standard animations and sounds can be called; only weapon mods are supported at present, with other types to follow."
  - tier: "Official"
    title: "GROUND BRANCH — Steam news hub"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-11-12 (accessed)"
    text: "Official Steam news hub for appid 16900 (https://store.steampowered.com/news/app/16900, accessed 2026-11-12): carries the V1.0 Build Update #064 of 2026-07-16 and the Hotfix 1 to Hotfix 3 posts (#065 2026-07-23, #066 2026-07-30, #068 2026-08-25), plus Intel Report #034 of 2026-10-29 stating that V1.1.0 with Chapter 1 is scheduled for November 12 and remains on Unreal Engine 4."
---

# GROUND BRANCH Mods: Quick Create, the Mod Kit, and What Actually Works

GROUND BRANCH modding in V1.0 runs on two routes. Quick Create assembles non-asset mods inside the game and uploads them to the Steam Workshop. The Mod Kit is an Unreal Engine 4 SDK distributed free through the Epic Games Store. Quick Create is the documented, testable route today; the Mod Kit currently supports weapon mods only.

## Two routes with very different skill floors

The official modding documentation separates mods by what they contain, not by how ambitious they are.

**Non-asset mods** are files the game already knows how to read: mission files, Lua scripts, localization tables, patch images, custom kits and AI loadouts. You assemble them into a folder the game calls a "staged mod" and the Quick Create menu turns that folder into a Workshop item. No Unreal Engine installation is involved. If you can edit a text file and follow a folder layout, you can ship one of these.

**Asset mods** introduce new content the base game does not ship — textures, materials, static and skeletal meshes, sounds — authored in Unreal Engine 4. These require the Mod Kit, which is a separate download with its own installation and packaging steps. The skill floor is much higher because you are working inside the engine's editor rather than inside a folder tree.

That split matters when you read advice elsewhere. A "mod" that adds a mission, a game mode, a mutator or a patch is a completely different artifact from a mod that adds a weapon model, and the two are documented in different sections of the official wiki.

## Route 1: Quick Create and non-asset mods

Quick Create lives under **Modding > Quick Create** in the game. The flow is deliberately narrow: you create a staged mod folder, put correctly named files into the subfolders the game generates for you, test the result in game, then upload.

Two details decide whether the upload succeeds at all.

- **Keep the default Staged Mod location.** The official page recommends that location and warns that a Windows username containing non-standard Unicode characters breaks the Steam uploader. The page does not itself document relocating the folder; staging somewhere on a plain ASCII path is the practical response to the warning, not a procedure it spells out.
- **Let the game build the folder structure.** A new Staged Mod folder creates its subfolders automatically. Hand-building the tree means guessing at folder names the documentation already supplies.

An unfinished mod is not invisible while you work on it. It appears in game as **Mod ID #0** and can be tested at any point, which makes iteration cheap: change a file, reload, check the result, keep going. Only when the mod behaves correctly do you use the final screen to create it and push it to the Steam Workshop.

## Route 2: the Mod Kit (SDK) for asset mods

The Mod Kit is not on Steam. It is distributed through the **Epic Games Store**, free, because of Unreal Engine licensing terms. You search "GROUND BRANCH" in your Epic library and install the Mod Kit from there. That single fact explains most of the "where do I download the SDK" confusion: players look for a Steam tool entry that does not exist.

What the SDK contains is equally important to understand before you start:

- It ships the **base systems** needed to build content against the game.
- It does **not** ship the game's maps or its art assets.
- It provides **placeholder meshes**, weapons among them, so that standard animations and sounds can be called during development.

The SDK first shipped with build **1034**. At the time of writing, **only weapon mods are supported**; the documentation states that other mod types will be added later. A weapon mod project is therefore the only asset-mod project the current toolchain is documented to complete end to end.

## The non-asset file types, in full

This table is the practical core of the Quick Create route. If a file is not one of these types, in this location, with this extension, the game will not load it.

| Type | Typical location | Extension | Notes |
|---|---|---|---|
| Mission | `GroundBranch/Mission/<Map>/` | `.mis` | Created with the in-game mission editor |
| Game mode | `GroundBranch/GameMode/` | `.lua` | Game mode Lua script |
| LuaScript | `GroundBranch/Lua/` | `.lua` | General purpose and library Lua scripts |
| Mutator | `GroundBranch/Mutator/` | `.lua` | Mutator Lua script |
| Localization | `GroundBranch/Localization/<lang>/` | `.csv` | Localization text lookup tables |
| Patch | `GroundBranch/Patches/<Category>` | `.png` | Insignia and patch images |
| Custom Kit | `GroundBranch/CustomKit/` | `.kit` | Custom loadout JSON |
| AI Loadout | `GroundBranch/AILoadouts/<Type>` | `.kit` | AI loadouts |

Two patterns are worth noticing. First, Lua carries three different roles — game modes, shared scripts and mutators — and they are separated only by folder, so a script placed in the wrong one is not where the documentation says it should be. Second, `.kit` files appear twice with different meanings: player custom kits and AI loadouts share an extension but not a location.

The wiki also documents a "condensed" filename convention alongside the file types. Follow the documented names rather than inventing your own.

## Create, test, upload: the full Quick Create sequence

The documented sequence, in order:

1. Open **Modding > Quick Create** and create a new Staged Mod. The game generates the subfolders.
2. Place your files using the table above. Keep the default staged location unless your Windows username forces a move.
3. Launch the mod in game. It shows as **Mod ID #0** while unfinished, and you can test it repeatedly at this stage.
4. When the mod behaves as intended, use the final screen to create it and upload it to the Steam Workshop.
5. Edit the **title, description and screenshots** on the Workshop web page after upload — these are not authored inside the game.
6. Set visibility to **Public** or **Unlisted**. Only these two states let other players find the mod or a server load it.

Step 6 is where server admins get stuck. A mod left in a private state is not broken; it is simply not visible to anyone else. If your community server cannot see a mod you published, check visibility before you check anything else.

## Updating a published mod, and the overwrite warning

Editing a mod that is already live uses **Replace Existing Mod** rather than creating a second Workshop item. You select the existing mod, and the upload replaces it.

The warning attached to that step is blunt: **the current contents of the Staged Mod folder overwrite the published mod in full**. It is not a diff and not a merge. If you deleted a file locally while experimenting and then upload, that file is gone from the published version too.

The safe habit is to keep a copy of the staged folder that matches what is currently published, and to edit that copy rather than a scratch folder. Because metadata lives on the Workshop web page, replacing the mod does not require re-entering the title or description.

## What the official docs say about mods not working

Searches for "GROUND BRANCH mods not working" or "mods not showing up" tend to return confident fixes. The official documentation does not contain one. It documents the two routes, the file types, the Quick Create flow, the overwrite behaviour and the visibility requirement — and it does not publish a generic troubleshooting procedure for a mod that fails to load.

That absence is the honest answer, and inventing a checklist to fill it would be worse than saying so. What the documentation does let you verify, in order:

- **Staged Mod contents.** Confirm every file matches a documented type, sits in the documented folder, and uses the documented extension. The file-type reference is the only official list of what those are.
- **Test state.** An in-progress mod appears as Mod ID #0. If you cannot see your own work in game at all, the staged folder is the place to look, not the Workshop.
- **Workshop subscription and visibility.** For anyone other than the author, a mod must be subscribed and set to Public or Unlisted. Private means invisible to them.
- **Server use.** A server needs the mod visible, which is the same Public/Unlisted requirement stated on the Quick Create page.

Beyond those four checks, the official wiki is the only documented troubleshooting source, and it does not list a general fix. If the four checks pass and the mod still does not load, that is a case the documentation does not cover — reporting it to the developers is more useful than applying a guess found in a comment thread.

## The Mod Kit's current boundary

Because the SDK ships base systems without maps or art, and because only weapon mods are supported today, the realistic asset-mod project is a weapon. Everything else — new maps, new game modes as assets, new character art — sits outside what the current toolchain documents.

Non-asset mods cover more ground than players expect, though. Missions, game modes, mutators, localization, patches, custom kits and AI loadouts are all reachable through Quick Create, and all of them are Workshop-distributable. A group that wants to run a modified co-op session is usually better served by a mission file plus a mutator than by an engine project.

## Where modding meets the rest of the game

Mods do not exist in a vacuum. A weapon mod changes what a player carries, so the [weapons guide](/guides/groundbranch-weapons) explains what the base V1.0 arsenal contains and why the developers publish no stat numbers to balance against. Game mode scripts change how a session is scored and paced, which is covered in the [game modes guide](/guides/groundbranch-game-modes). Server-side use depends on visibility and subscription, both of which are part of the [multiplayer and co-op guide](/guides/groundbranch-multiplayer-coop). If this is your first session and you have not yet installed the game, start with the [beginner guide](/guides/groundbranch-beginner-guide) instead.

## Frequently asked questions

**Is the Mod Kit on Steam?** No. It is distributed free through the Epic Games Store because of Unreal Engine licensing. Search GROUND BRANCH in your Epic library.

**Can I make a map mod?** The current SDK does not ship the game's maps or assets, and only weapon mods are documented as supported. Mission files (`.mis`) are a non-asset mod type and are created with the in-game mission editor, which is a different thing from authoring a new map.

**Why does my mod show as Mod ID #0?** That is the placeholder identity of an unfinished staged mod. It is testable in that state and receives its real Workshop identity when you upload.

**Do I need to re-enter the title after updating?** No. Title, description and screenshots are edited on the Workshop web page and persist across a Replace Existing Mod upload, but the staged folder's contents are overwritten wholesale.

**Does modding work on console?** GROUND BRANCH is listed for Windows only; no console version is announced.
