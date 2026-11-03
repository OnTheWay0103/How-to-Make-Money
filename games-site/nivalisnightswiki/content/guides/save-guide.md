---
title: "Nivalis Nights Save Guide: Autosave, Manual Save & Backup"
description: "Nivalis Nights autosaves only when you sleep. Here is how manual saves work, where save files live, how to back them up, and how to recover progress."
category: "Guides"
version: "1.0"
updated: "2026-11-04"
date: "2026-11-04"
keywords:
  - "nivalis nights save"
  - "nivalis nights how to save"
  - "nivalis nights autosave"
  - "nivalis nights manual save"
  - "nivalis nights save file location"
  - "nivalis nights save backup"
  - "nivalis nights lost progress"
  - "nivalis nights steam cloud"
related:
  - beginner-guide
  - quest-marker-not-showing-guide
  - performance-fps-guide
  - faq
  - transportation-guide
  - how-long-to-beat-guide
sources:
  - tier: "Official"
    title: "Nivalis Nights - Update #4"
    url: "https://store.steampowered.com/news/app/1488490/view/699903960312449639"
    date: "2026-10-09"
    text: "Steam announcement 'Nivalis Nights - Update #4' (2026-10-09). It states: 'The game now keeps up to 7 autosaves. Once there are 7, each new autosave replaces the oldest.' It also fixes 'the player sometimes falling under the map after loading a save' and frees the previous area before loading the next so 'the game should be less likely to crash when you travel to a new area'."
  - tier: "Official"
    title: "Nivalis Nights - Update #5"
    url: "https://store.steampowered.com/news/app/1488490/view/705534184444133620"
    date: "2026-10-15"
    text: "Steam announcement 'Nivalis Nights - Update #5' (2026-10-15). It states that 'late-game saves are up to 50% smaller' and that 'a warning pop-up now appears if saving the game fails for any reason', including 'when you try to overwrite a save file that another process is reading'. It also fixes 'autosaves not happening after a sleep sequence triggered by the story' and says 'existing saves convert automatically'."
  - tier: "Official"
    title: "Nivalis Nights - Update #2"
    url: "https://steamcommunity.com/games/1488490/announcements/detail/699903325897753686"
    date: "2026-10-02"
    text: "Steam announcement 'Nivalis Nights - Update #2' (2026-10-02). It states: 'When you overwrite an existing save, that save is no longer lost if the game crashes unexpectedly.' It also gives a performance workaround: 'save once you arrive and reload that save, which should reset performance'."
  - tier: "Official"
    title: "Nivalis Nights on Steam - store page"
    url: "https://store.steampowered.com/app/1488490/Nivalis_Nights/"
    date: "2026-11-04 (accessed)"
    text: "Official store page: developer ION LANDS, publisher 505 Games, release date 29 September 2026. The feature list includes 'Single-player', 'Steam Achievements', 'Steam Cloud' and 'Family Sharing'. The page confirms Steam Cloud support but does not describe autosave timing, manual saving or save file locations."
  - tier: "Community"
    title: "Frequently Asked Questions & Gameplay FAQ (Nivalis Nights Wiki)"
    url: "https://nivalis.wiki/troubleshooting/faqs/"
    date: "2026-10-02 (page updated; accessed 2026-11-04)"
    text: "Community FAQ. It says the game 'automatically saves your progress whenever you retire to bed and end an in-game day'; that players 'can pause at any time and perform a manual save from the Pause Menu'; that 'developers strongly recommend saving manually before closing your session'; and that 'Steam Cloud syncs save files across desktop PCs and handhelds'. Offline play is supported and 'files will synchronize next time you go online'. It does not state a save-slot limit."
  - tier: "Community"
    title: "Save method, pre-exit checks and bug reporting (Nivalis Nights Guide, Japanese)"
    url: "https://nivalis-guide.com/guides/save-and-support/"
    date: "2026-10-10 (page updated; accessed 2026-11-04)"
    text: "Unofficial Japanese wiki that separates official statements from hands-on testing. It reports that autosaving happens 'at the end of each in-game day', that up to seven autosaves are retained and the oldest is replaced, that manual saving is available from the pause menu, and that the official guidance recommends saving manually before quitting. It marks slot count, file paths and corrupted-save recovery as unverified on that wiki."
  - tier: "Community"
    title: "Nivalis Nights Save File Location and Backup"
    url: "https://nivalisnightsgame.wiki/guides/nivalis-nights-save-file-location"
    date: "2026-10-03 (page updated; accessed 2026-11-04)"
    text: "Community guide. It documents the Windows folder '%USERPROFILE%\\AppData\\LocalLow\\ION LANDS\\Nivalis Nights', says the .sav files sit in the same folder as Player.log and Player-prev.log, and warns that 'a log file is diagnostic material, not the saved game itself'. It advises using the pause-menu manual save before exiting, waiting for the save to finish, quitting before copying the folder, and keeping a separate dated copy."
  - tier: "Community"
    title: "Auto Save mod (Nexus Mods, mod 22)"
    url: "https://www.nexusmods.com/nivalisnights/mods/22"
    date: "2026-11-04 (accessed)"
    text: "Community mod description. It explains the mod exists because the game's own autosave only triggers on sleep and crashes can happen 'during a taxi ride or an area change', costing 'a whole night of progress'. The mod saves every 10 minutes and before taxi rides or area changes, keeps 3 rotating slots, and defers during conversations and vending machines where the game's Save option is greyed out."
  - tier: "Media"
    title: "Nivalis Nights Review (Game8)"
    url: "https://game8.co/reviews/nivalis/nivalis-nights-review"
    date: "2026 (accessed 2026-11-04)"
    text: "Review. The reviewer reports losing roughly three hours of progress when the game crashed during fast travel to their restaurant, with no way to recover it. The same review criticises frame drops in crowded districts and notes that recent patches have reduced crashes and performance dips somewhat."
  - tier: "Editorial"
    title: "Backup routine, recovery order and pre-quit checklist"
    url: "https://nivalisnightswiki.vercel.app/guides/save-guide"
    date: "2026-11-04"
    text: "The backup routine, recovery order, pre-quit checklist and FAQ answers are our editorial synthesis of the official patch notes and community documentation above. They are recommendations, not developer statements, and full recovery from a corrupted save is not guaranteed."
---

# Nivalis Nights Save Guide: Autosave, Manual Save and Backup

Nivalis Nights autosaves when you sleep at the end of an in-game day, keeps up to seven autosaves, and lets you save manually from the pause menu. Crashes during travel can still cost you progress, so here is how the system works and how to protect a run.

## Quick answer

| Question | Answer |
|---|---|
| When does the game autosave? | At the end of each in-game day, when you retire to bed [Community] |
| Can I save manually? | Yes, from the pause menu during normal play [Community] |
| How many autosaves are kept? | Up to 7; the oldest is replaced [Official] |
| Does Steam Cloud work? | Yes, the store page lists Steam Cloud [Official] |
| Where are the files? | `%USERPROFILE%\AppData\LocalLow\ION LANDS\Nivalis Nights` on Windows [Community] |

## How autosave works

The game autosaves at the end of an in-game day, when you sleep. [Community] That is the only automatic checkpoint the game documents, and it is why a crash during the day can roll you back to the previous morning.

Update #5 fixed one gap in that system: "autosaves not happening after a sleep sequence triggered by the story." [Official] If you stopped playing before that patch, a story-triggered sleep may not have produced the autosave you expected.

Update #4 expanded retention. Before it, the game kept a much smaller autosave history; after it, "the game now keeps up to 7 autosaves. Once there are 7, each new autosave replaces the oldest." [Official] Seven is the current cap, so a problem that appears on day 8 can already have pushed day 1 out of the rotation.

## How to save manually

Open the pause menu and choose Save. [Community] Manual saving is available during normal play, not during conversations or story scenes, when the option is greyed out. [Community]

The official guidance, as summarised by the community FAQ, is to save manually before closing the session. [Community] Treat that as a rule, not a suggestion: the autosave only covers the last time you slept, and a crash between sleeps can erase several hours.

Good moments to manual save:

- Before quitting the game.
- Before a taxi ride or a district change, which is when travel crashes are reported. [Community]
- Before a major story decision or a point-of-no-return conversation. [Editorial]
- Before testing a mod or changing graphics settings. [Editorial]

Named manual saves are separate from autosaves, so a manual save is also a rollback point that the seven-autosave rotation will not overwrite. [Community]

## Save file location and backup

On Windows, the documented folder is:

`%USERPROFILE%\AppData\LocalLow\ION LANDS\Nivalis Nights`

The `.sav` files sit in that folder alongside `Player.log` and `Player-prev.log`. [Community] The logs are diagnostic files, not saves; copying them preserves evidence but does not restore progress.

To make a backup:

1. Save manually from the pause menu and wait for the save to finish. [Community]
2. Quit the game completely before copying the folder. [Community]
3. Copy the whole folder to a separate location and date the copy. [Community]
4. Keep the original folder in place; do not move it. [Community]

The exact save filename list is not officially documented. [Community] Copy the folder rather than guessing which file to keep.

## Steam Cloud and offline play

The Steam store page lists Steam Cloud as a feature. [Official] The community FAQ adds that Cloud syncs saves across desktop PCs and handhelds, and that offline play works with files syncing on the next online session. [Community]

Cloud is not a version history. It syncs the current file; it does not guarantee that every overwritten autosave is preserved. [Community] Keep your own dated folder copy if a run matters.

## Why players lose progress

The common pattern is a crash between sleeps. The community Auto Save mod exists for exactly that case: it says crashes can happen "during a taxi ride or an area change" and cost "a whole night of progress". [Community] One reviewer reports losing roughly three hours when the game crashed during fast travel to their restaurant. [Media]

The official patch history shows the developers treating this as a real problem:

- Update #2 made an existing save survive an unexpected crash during overwrite. [Official]
- Update #4 frees the previous area before loading the next, so "the game should be less likely to crash when you travel to a new area". [Official]
- Update #5 added a warning pop-up when saving fails, including when another process is reading the file. [Official]
- Update #5 also cut late-game save size by up to 50%, partly by not saving reviews older than one month. [Official]

Mods can create a separate save problem. Users of at least one gameplay mod report that it blocked both manual and sleep saving, costing hours of progress; that is a mod conflict, not the base game. [Community]

## How to recover a lost save

There is no official recovery tool. The community procedure is a careful restore, and it can fail.

1. Quit the game and do not launch it again yet.
2. Make a copy of the current save folder before changing anything. [Community]
3. If you are restoring an older local save, disable Steam Cloud first so it does not overwrite your local copy on launch. [Community]
4. Put the older `.sav` file or folder back in place. [Community]
5. Launch the game, confirm the save loads, then re-enable Steam Cloud. [Community]

If the save loads but the world looks wrong, Update #4 fixed one specific case: the player sometimes fell under the map after loading a save. [Official] Make sure you are on that build or newer before treating it as corruption.

Recovery is not guaranteed. The community guide that documents the folder path explicitly separates "backup" from "proof that a different game version will load the save". [Community]

## What is confirmed and what is not

| Claim | Status |
|---|---|
| Autosave at the end of each in-game day | Community, consistent across sources |
| Manual save from the pause menu | Community |
| Up to 7 autosaves, oldest replaced | Official, Update #4 |
| Steam Cloud support | Official, store page |
| Save folder path on Windows | Community |
| Exact `.sav` filenames and slot labels | Not officially documented |
| Seven autosaves equals seven manual slots | No; manual saves are separate |
| Recovery from a corrupted save always works | No; no official recovery tool |

## Pre-quit checklist

- [ ] Save manually from the pause menu.
- [ ] Wait for the save to finish before quitting.
- [ ] Note the in-game day on the save you intend to keep.
- [ ] Copy the save folder to a dated backup if the run matters.
- [ ] Quit before copying or moving files.

## FAQ

**Does Nivalis Nights autosave?**
Yes, at the end of each in-game day when you sleep. It does not autosave every few minutes during the day. [Community]

**Can I save anywhere?**
You can save manually from the pause menu during normal play, but the option is unavailable during conversations and story scenes. [Community]

**How many save slots does the game have?**
It keeps up to seven autosaves and replaces the oldest when full. Manual saves are separate from that rotation. [Official]

**Where is the save file?**
On Windows: `%USERPROFILE%\AppData\LocalLow\ION LANDS\Nivalis Nights`. The `.sav` files are in that folder; `Player.log` is not a save. [Community]

**Does Steam Cloud back up every autosave?**
No. Cloud syncs the current save, not a full version history. Keep your own backup if you need an older checkpoint. [Community]

**Can I recover a crashed save?**
Sometimes. Restore an older local copy with Steam Cloud disabled, then re-enable Cloud after confirming it loads. There is no official recovery tool and no guarantee. [Community]

## Related guides

The [Beginner Guide](/guides/beginner-guide) covers the first in-game day and when sleeping matters. The [Performance and FPS Guide](/guides/performance-fps-guide) covers crashes and stutter, the [Quest Marker Guide](/guides/quest-marker-not-showing-guide) covers reload-based quest workarounds, and the [Transportation Guide](/guides/transportation-guide) explains taxi and fast-travel routes where travel crashes are reported.
