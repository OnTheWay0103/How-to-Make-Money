---
title: "Beatblock Workshop and Custom Levels Guide"
description: "Beatblock Steam Workshop and custom levels explained: how to find and play user-made charts and costumes, official fixes, picking good maps and UGC rules."
category: "Guides"
version: "1.0"
updated: "2026-12-16"
date: "2026-12-16"
keywords:
  - beatblock steam workshop
  - beatblock custom levels
  - beatblock custom maps
  - beatblock custom level browser
  - beatblock level browser
  - beatblock custom levels list
  - beatblock custom levels download
  - beatblock custom levels download free
  - beatblock custom levels website
  - beatblock custom levels folder
  - beatblock custom levels discord
  - beatblock custom songs
  - beatblock custom skins
  - beatblock best custom levels
  - best beatblock custom levels
  - best beatblock levels
  - best beatblock maps
  - beatblock your best nightmare
  - beatblock mods
related:
  - level-editor-guide
  - beginner-guide
  - atoms-songs-marathon
  - release-date-platforms
sources:
  - tier: "Official"
    text: "Steam Workshop page for Beatblock: share and download user-made levels and costumes, UGC Standards, visible workshop items. https://steamcommunity.com/app/3045200/workshop/ (checked 2026-12-16)"
  - tier: "Official"
    text: "Steam appdetails API lists Steam Workshop (30) and Includes level editor (17) categories and Single-player only. https://store.steampowered.com/api/appdetails?appids=3045200&l=english (checked 2026-12-16)"
  - tier: "Official"
    text: "Steam News patch notes: 1.9.0 performance improvements in Custom Levels and Workshop menus; 1.9.1 fixed Steam Workshop not working consistently when launched outside Steam and costume/font fixes; 2.0 custom level and custom costume changes, including bbzip import and Linux/Mac case-sensitivity fixes. https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200 (checked 2026-12-16)"
  - tier: "Official"
    text: "Official BubbleTabby website credits level design and programming staff and links the official Discord community. https://bubbletabby.com/ (checked 2026-12-16)"
---

# Beatblock Workshop and Custom Levels Guide

Beatblock supports Steam Workshop for user-made levels and costumes, alongside a built-in level editor. You can browse community charts, subscribe to levels, play them through the game's menus, and share your own creations. This guide explains what Workshop covers, how to use it and how to judge custom levels.

## What Steam Workshop Covers in Beatblock

The official Steam Workshop page for Beatblock states: "Share and download **user-made levels and costumes** here! Content that goes against our UGC Standards is subject to removal." That sentence defines the two main Workshop content types: playable custom levels (charts) and custom costumes (skins for Cranky).

| Item | Official support | Source |
|---|---|---|
| Custom levels / charts | Yes — Workshop page says user-made levels; game has Includes level editor category | Steam Workshop page, Steam appdetails |
| Custom songs | Levels are charted to songs; the editor lets you chart to your favourite songs | Steam store page, official site |
| Custom costumes / skins | Yes — Workshop page says costumes; 2.0 adds custom costume shader support | Steam Workshop page, 2.0 announcement |
| Custom maps | "Maps" in search queries usually means custom levels; Beatblock has no separate map maker beyond the level editor | Steam appdetails (editor), editorial interpretation |
| Mods | No official mod API is listed; Workshop content is the official UGC route | Steam appdetails, Workshop page |
| Paid items | No paid Workshop items are listed in the Workshop page data | Workshop page, 2026-12-16 |

The game's Steam categories include **Steam Workshop** and **Includes level editor**, and the store page is explicit that Custom Levels and Workshop menus exist as in-game menus (1.9.0 patch notes mention performance improvements in "Freeplay, Custom Levels, and Workshop menus").

## How to Find and Play Custom Levels

The general flow uses Steam Workshop and the in-game menus. Specific menu labels and the exact subscription button location are standard Steam Workshop UI and not fully documented in Beatblock's API, so this workflow combines official statements with standard Steam behaviour. [Unconfirmed exact UI steps]

1. **Open the Beatblock Workshop.** In the Steam client, open Beatblock's community hub and go to Workshop, or use the Workshop link from the store page. The Workshop has tabs for Home, Browse, Your Items, Discussions and About Items.
2. **Browse and subscribe.** The Workshop page currently shows popular or recent items such as charts named after songs (for example, the page listed "DM DOKURO - The Devourer Of Gods" by Kakadu and "The Larping Tombstone - Looping the Rooms (Larping the Rooms) (Remix)" by noobington when checked on December 16, 2026). These are page examples, not a ranking or endorsement.
3. **Launch the game through Steam.** Version 1.9.1 fixed Steam Workshop not working consistently when the game was launched from outside Steam. If subscribed levels do not appear, launch Beatblock from the Steam client first.
4. **Find subscribed content in game.** The game's "Custom Levels" and "Workshop" menus are referenced in official patch notes. The 2.0 announcement also mentions subfolder import/open options and an icon to distinguish subfolders from levels.
5. **Play and rate.** Custom levels have their own leaderboards or score handling: 1.9.1 patch notes say level scores can now be deleted in Freeplay as well as Custom Levels by pressing Ctrl+S. That confirms Custom Levels track scores separately from the main game.

If your custom level throws an error, check the 2.0 fixes first: non-Latin character issues in bbzip importing, case sensitivity on Linux and Mac, and a crash when loading levels with all variants hidden were all fixed in version 2.0.

## Where Are Custom Levels Stored?

Searches for "beatblock custom levels folder" expect a Windows folder path. The official Steam page and news posts do not publish a documented folder structure, and Steam Workshop items are managed by the Steam client. Therefore a precise local folder path is [Unconfirmed] from official sources. Do not rely on third-party path lists; use the in-game browser and Steam Workshop subscription system. For sharing a level with someone who cannot use Workshop, the 2.0 build added **bbzip** import, which appears to be Beatblock's packaged level format, but official documentation for manually installing bbzip files is not available as of December 16, 2026. [Unconfirmed]

## Are There Custom Level Websites or Discord Lists?

The official distribution route is Steam Workshop. BubbleTabby's official website and Steam announcements link to the official Discord (the December 15, 2026 announcement lists the invitation link), and the November 2026 "BLOCK PARTY: RELEASE RUSH 2.0" post says community events and future previews are largely based in the Beatblock Discord server. Players also share charts and event info there, but specific Discord channels or third-party websites for downloading custom levels are not officially documented in the sources checked. [Unconfirmed]

Avoid websites that promise "Beatblock custom levels download free" outside Steam Workshop unless the creator is verified: custom content can contain executable-looking files or packaged archives. The official route is Steam Workshop's UGC system and its UGC Standards.

## How to Pick Good Custom Levels (No Official Ranking)

There is **no official "best custom levels" tier list** for Beatblock. Search terms like "beatblock best custom levels", "best beatblock levels", "best beatblock maps" and "beatblock your best nightmare" do not have an official ranking behind them. Rather than invent a top 10, use these criteria when browsing Workshop:

| Criterion | What to look for | Why it matters |
|---|---|---|
| Chart readability | Notes are visible, patterns are learnable | Beatblock has unique visuals that can be busy; readable charts are fairer |
| Timing/sync quality | The chart matches the song's beat and pauses | Official patches show sync and chart tweaks happen often |
| Mechanic level | Intro/basic blocks for warm-ups; Fusion/mixed mechanics for challenge | The main game teaches block types gradually |
| Difficulty label | Clear title/description; variants if available | You can pick a chart at your skill level |
| Song rights | Creator credits the track and follows UGC Standards | Supports creators and complies with Workshop rules |
| Community feedback | Workshop comments and update history | Shows whether the creator fixes desync or bugs |

If you specifically want beginner-friendly custom content, start with charts that use only basic block types and avoid heavy decos; then move to Fusion-style mixed charts after you are comfortable with S ranks in the main game. The [beginner guide](/guides/beginner-guide) explains the core mechanics.

## Custom Costumes and Skins

Custom costumes are the "skins" of Beatblock. The Workshop page explicitly invites you to "share and download user-made levels and costumes", and the game has a Costumes menu referenced in patch notes. Version 2.0 added **20 new costumes** to the base game and an option to auto-select a costume matching the level. For creators, 2.0 adds a big feature: **custom costumes can support shaders loaded from a `shader.glsl` file** in the costume folder, working similarly to deco shaders. Exact folder structure and permitted shader features are not documented in English patch notes beyond that sentence. [Unconfirmed]

## Official Fix History for Custom Levels and Workshop

Official patch notes reveal common issues and their status:

| Version | Custom level / Workshop change |
|---|---|
| 1.4.1 | Fixed a crash for some users when subscribed Workshop items no longer existed; editor string-field and RTF fixes |
| 1.9.0 | Improved performance in Freeplay, Custom Levels and Workshop menus |
| 1.9.1 | Fixed Steam Workshop not working consistently when launched outside Steam; fixed custom costumes with `useFaceStencil`; variant creation validation |
| 2.0 | Custom costume shaders (`shader.glsl`); bbzip import; case sensitivity fixes on Linux/Mac; non-Latin character fixes; reactive events and shape decos available in editor; subfolder import/open options; event copy/paste |

If Workshop content is not showing up, updating to 2.0 and launching through Steam covers the documented failure modes as of December 16, 2026.

## Making Your Own

To create a chart, open Beatblock's built-in level editor and follow the workflow in the [level editor guide](/guides/level-editor-guide). It covers the official editor features added from 1.4.0 through 2.0, including undo/redo, the metronome, events, decos, variants, custom costumes and bbzip import.

For song context — which artists and tracks appear in the official announcements, which atoms they belong to, and how marathon mode works — read the [songs and atoms guide](/guides/atoms-songs-marathon). For a full list of the 41 base-game achievements, see the [achievements guide](/guides/achievements-guide).
