---
title: "Sephiria Save File Loading Error: Pick No, Then Email Saves"
description: "What to do when Sephiria says your save file could not be loaded: choose No instead of Yes, zip the two folders the developers name, and email them for repair."
category: "Guides"
version: "1.1.5"
updated: "2026-12-30"
date: "2026-12-30"
keywords:
  - "sephiria save file loading error"
  - "sephiria save file error"
  - "sephiria save could not be loaded"
  - "sephiria save file will be deleted"
  - "sephiria corrupted save"
  - "sephiria save error prompt"
  - "sephiria recover save"
related:
  - save-file-guide
  - mid-run-save-guide
  - crash-launch-black-screen-fix-guide
  - stuck-soft-lock-recovery-guide
  - coop-freeze-recovery-guide
sources:
  - tier: "Official"
    title: "Steam Discussion — 'Save file loading error' (Bug Reports, app 2436940), reply by [developer] MegurinE"
    url: "https://steamcommunity.com/app/2436940/discussions/1/562546818251117078/"
    date: "OP 2026-11-06; developer reply 2026-11-10 (accessed 2026-12-30)"
    text: "Read in full on 2026-12-30. OP (6 Nov 2026, 11:02 am): 'It says that there was an error in my save file and could not be loaded. Says the existing save file will be deleted and a new one will be created. Is there any way to fix this or am i screwed.' Reply #1 is marked [developer] and posted 10 Nov 2026, 8:11 pm: 'Sorry for the late reply. When that message appears, please choose No. Your save is only replaced if you choose Yes, so the original files are still there. Please zip the two folders below and email them to team.horay.game@gmail.com. You can paste each path into the File Explorer address bar. 1. %USERPROFILE%\\AppData\\LocalLow\\TEAMHORAY\\Sephiria 2. %USERPROFILE%\\Documents\\Saved Games\\Sephiria We'll try to repair your save with those files. If we can't, we can make a save that matches your progress and send it to you.'"
  - tier: "Official"
    title: "Sephiria Technical Support FAQ (pinned Steam thread by TEAM HORAY) — 'When Progress Disappears' and save folder guidance"
    url: "https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/"
    date: "pinned 2025-08-25 (accessed 2026-12-30)"
    text: "Read 2026-12-30. Under 'When Progress Disappears', Windows OS: 'Go to %USERPROFILE%\\Saved Games\\Sephiria\\ folder'; Mac OS: 'Finder → Go to [USERPROFILE]/Saved Games/Sephiria folder'; 'Sort by modified date, then find the backup_date.sav file corresponding to the save slot you're using (Slot1, Slot2, Slot3). (Example: SLOT1backup_20250822_184201.sav) Change the file name to SLOT1.sav.' Under 'When Game Doesn't Run Smoothly on First Launch': 'This may be a problem caused by the inability to create save files.' and 'OneDrive synchronization may prevent proper permission settings.' with 'Save file location \\%USERPROFILE%\\Saved Games\\Sephiria\\'. Under 'For Other Issues': 'Please report to team.horay.game@gmail.com and we will try to resolve it as quickly as possible. When sending an email, please be sure to attach the log file.'"
  - tier: "Official"
    title: "Steam Discussion — 'Read this before posting a bug report' (pinned Bug Reports template by TEAM HORAY)"
    url: "https://steamcommunity.com/app/2436940/discussions/1/592938395265684537/"
    date: "pinned 2026-08-11 (accessed 2026-12-30)"
    text: "Read 2026-12-30. 'Send crashes and blocked progress by email': 'If the game crashed or froze, or a run or quest is stuck and cannot be continued, please email team.horay.game@gmail.com. Logs and save files are awkward to share as links, so email is easier.' 'File locations: Please zip the whole Sephiria folder and send it.' Windows: 'Log and crash reports: C:\\Users\\<YourName>\\AppData\\LocalLow\\TEAMHORAY\\Sephiria', 'Save files: Documents\\Saved Games\\Sephiria'. macOS: 'Log: ~/Library/Logs/TEAMHORAY/Sephiria/Player.log', 'Save files: ~/Saved Games/Sephiria', and 'If it is not there, please also check this path. ~/Documents/Saved Games/Sephiria'. 'About the log: The log is overwritten every time you launch the game. Please copy it before starting Sephiria again. Player-prev.log is the log from the previous session. Sending both is safest.'"
  - tier: "Official"
    title: "Sephiria 1.1.5 Update (Steam announcement, app 2436940) — corrupted save slot load fix, save path fix, mid-run load notice"
    url: "https://store.steampowered.com/news/app/2436940/view/694279538276827979"
    date: "2026-12-04 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30 (gid 1851095567577006, 2026-12-04) and matched to the announcement. Bug Fixes includes: 'Improved an issue where the entire save slot could not be loaded if part of the save data was corrupted.', 'Fixed an issue where the save file path could be set incorrectly in certain environments.' and 'Fixed an issue where you could get stuck on a blank screen if a mid-run save failed to load.' followed by: 'In this case, a notice is now displayed and you are returned to the village.' The same post lists the log location: 'C: / Users / {Your_PC_Name} / AppData / LocalLow / TEAMHORAY / Sephiria' — 'Player.log contains the logs for the current session.', 'Player-prev.log contains the logs for the previous session.' and 'team.horay.game@gmail.com'."
  - tier: "Official"
    title: "Sephiria 1.0.24 Update (Steam announcement, app 2436940) — backup saves could fail to load when save data was corrupted"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314344750"
    date: "2026-08-07 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30 (gid 1840310314344750, 2026-08-07). Fix list includes: 'Fixed a bug where backup saves could occasionally fail to load properly when save data was corrupted'. The URL is the feed URL returned by ISteamNews GetNewsForApp."
  - tier: "Official"
    title: "Sephiria 1.1.0 Beta Update (Steam announcement, app 2436940) — back up save data before joining a beta"
    url: "https://store.steampowered.com/news/app/2436940/view/694276363007295839"
    date: "2026-10-29 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30 (gid 1847920302234739, 2026-10-29). The beta notice says: 'Please back up your existing save data before joining the beta test.' and links a 'Save data location guide'."
  - tier: "Community"
    title: "Steam Discussion — 'Slot says \"LOAD ERROR\"' (Bug Reports, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/1/588434161796201795/"
    date: "2026-08-05 (accessed 2026-12-30); no replies"
    text: "Fetched 2026-12-30. Single post with no replies: 'I switched to my laptop to hangout with friends and now i can't play my save. What do I do?' One of 6 threads returned by a Steam discussions search for 'save error' on 2026-12-30."
  - tier: "Community"
    title: "Steam Discussion — '옛날에 다 깬 세피리아 세이브가 게임을 다시 깔았더니 갑자기 사라졌습니다' (General, app 2436940) — completed save showed a load error after reinstall"
    url: "https://steamcommunity.com/app/2436940/discussions/0/562548881469094265/"
    date: "2026-11-29 (accessed 2026-12-30); no replies"
    text: "Fetched 2026-12-30. Korean OP (29 Nov 2026): a player reinstalled the game, tried again after a long time, and the old completed save showed a load error ('로드 에러') and suddenly reset; they searched the files for two hours and asked whether there is any way to recover it. No replies. The guide does not treat this wording as the exact dialog text."
  - tier: "Community"
    title: "Steam Discussion — 'Does anyone know how to fix the Steam lnitialize failure?' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/562548881469086065/"
    date: "2026-11-29 (accessed 2026-12-30); no replies"
    text: "Fetched 2026-12-30. Posted 29 Nov 2026 by a player whose post body is only '.'; the title asks how to fix a Steam initialize failure. No replies. Listed here only to record the nearby thread date; the guide does not rely on it for any claim."
  - tier: "Editorial"
    title: "Order of steps: answer No, preserve the files, email the two folders — synthesis of the developer reply, FAQ and patch notes"
    url: "https://sephiriawiki.vercel.app/guides/save-file-loading-error-recovery-guide"
    date: "2026-12-30"
    text: "The recovery order, the table of what happens after each choice, and the checklist of email contents are this guide's editorial synthesis of the developer reply on the 'Save file loading error' thread, the pinned Technical Support FAQ, the pinned bug-report template and the 1.0.24 / 1.1.0 Beta / 1.1.5 announcements above. It is not an official TEAM HORAY document. Where the sources do not say what the game does after a given choice, the page marks it as unstated."
---

![Sephiria save file loading error: choose No, then email the two folders to the developers](/images/save-file-loading-error-recovery-guide-flow.svg)

# Sephiria Save File Loading Error: Pick No, Then Email Saves

If Sephiria says your save file could not be loaded and that the existing file will be deleted, choose No. TEAM HORAY says the save is only replaced if you choose Yes, so the original files remain. Then zip the two folders the developer names and email them for a repair.

## The short answer first

The dialog is not the end of your progress. A developer reply on the Steam Bug Reports thread "Save file loading error" gives the order: choose No, keep the files, zip the two save and log folders, and email them to the support address. This page covers that reply, what the Technical Support FAQ adds, and what the patch notes changed.

For the plain backup and restore walkthrough — where the save folder is, how to make a copy, how Steam Cloud behaves — see the [Save File Guide](/guides/save-file-guide). If the game never gets as far as loading a save, start with the [Crash on Startup Fix](/guides/crash-launch-black-screen-fix-guide).

## What the error message says and who reported it

On 6 November 2026 a player opened a Bug Reports thread titled "Save file loading error" describing the same message: "It says that there was an error in my save file and could not be loaded. Says the existing save file will be deleted and a new one will be created. Is there any way to fix this or am i screwed." [Community, Steam thread]

Four days later, on 10 November 2026, a reply marked `[developer]` (the Steam post shows `[developer] MegurinE`) answered it. That post is the most specific recovery instruction the developers have posted for this dialog. [Official, Steam thread]

## Choose No: what the developer reply says

The developer reply opens with the single most important instruction: "When that message appears, please choose No. Your save is only replaced if you choose Yes, so the original files are still there." [Official, Steam thread, 10 Nov 2026]

| What you pick | What the developer reply says happens | Source |
|---|---|---|
| No | The existing save file is not replaced; the original files are still there | Official — developer reply, 10 Nov 2026 |
| Yes | "Your save is only replaced if you choose Yes" | Official — developer reply, 10 Nov 2026 |
| Neither choice | No source read for this page says whether the game loads anything after you pick No | Unstated in the sources |

If you already picked Yes, the reply does not describe a next step. The Technical Support FAQ's "When Progress Disappears" section, covered below, is the recovery path it offers for lost progress. [Official — Technical Support FAQ]

## The two folders to zip and where to send them

After you choose No, the developer reply says: "Please zip the two folders below and email them to team.horay.game@gmail.com. You can paste each path into the File Explorer address bar." [Official, Steam thread, 10 Nov 2026]

| # | Folder the developer names (Windows path) | What it holds |
|---|---|---|
| 1 | `%USERPROFILE%\AppData\LocalLow\TEAMHORAY\Sephiria` | Log and crash files (`Player.log`, `Player-prev.log`); the official bug-report template puts log and crash reports here |
| 2 | `%USERPROFILE%\Documents\Saved Games\Sephiria` | Save files; the official bug-report template lists `Documents\Saved Games\Sephiria` under "Save files" |

Both folder paths come from the developer reply. The "what it holds" column follows the pinned "Read this before posting a bug report" template, which calls the first path "Log and crash reports" and the second "Save files". [Official — bug-report template]

The reply then states what happens next: "We'll try to repair your save with those files. If we can't, we can make a save that matches your progress and send it to you." [Official, Steam thread, 10 Nov 2026]

## The FAQ route: rename the backup file

Separately from the developer reply, the pinned Technical Support FAQ has a "When Progress Disappears" section that fixes a lost or reset slot from the backup copy the game keeps. [Official — Technical Support FAQ]

1. Open the save folder. Windows: `%USERPROFILE%\Saved Games\Sephiria\`; macOS: Finder → Go to `[USERPROFILE]/Saved Games/Sephiria`.
2. Sort by modified date.
3. Find the `backup_date.sav` file for the slot you are using (Slot1, Slot2 or Slot3). The FAQ's example name is `SLOT1backup_20250822_184201.sav`.
4. Change the file name to `SLOT1.sav` (the slot's own name).

The FAQ uses a backup file per slot and a rename, not a copy-and-paste of a whole folder.

The FAQ also names this folder for a related symptom. Under "When Game Doesn't Run Smoothly on First Launch" it says: "This may be a problem caused by the inability to create save files." On Windows, check the save folder's security permissions, because "OneDrive synchronization may prevent proper permission settings." [Official — Technical Support FAQ] If your save will not appear at all on first launch, check that before assuming the file is gone.

## What the patch notes changed in 1.0.24 and 1.1.5

Two official patch notes bear directly on this error. Both are Steam announcements on app 2436940.

| Date | Build | Official line (Steam announcement) |
|---|---|---|
| 7 Aug 2026 | 1.0.24 | "Fixed a bug where backup saves could occasionally fail to load properly when save data was corrupted" |
| 4 Dec 2026 | 1.1.5 | "Improved an issue where the entire save slot could not be loaded if part of the save data was corrupted." |
| 4 Dec 2026 | 1.1.5 | "Fixed an issue where the save file path could be set incorrectly in certain environments." |
| 4 Dec 2026 | 1.1.5 | "Fixed an issue where you could get stuck on a blank screen if a mid-run save failed to load." — "In this case, a notice is now displayed and you are returned to the village." |

Read the 1.1.5 wording carefully: it is an "improved" issue, not "fixed entirely". If you are on an older build, update to 1.1.5 first — the same announcement says the save path itself could be set wrongly "in certain environments". [Official — 1.1.5 Update]

The 1.1.5 line about a mid-run save that "failed to load" is a different case from the "existing save file will be deleted" dialog. It is the notice-and-return-to-village path covered on the [Mid-Run Save Guide](/guides/mid-run-save-guide).

The 1.1.0 Beta Update post (29 Oct 2026) says: "Please back up your existing save data before joining the beta test." [Official — 1.1.0 Beta Update] A copy of the folder is the cheapest insurance before a beta branch or a big update.

## Where the files live across versions

Official posts have not always given the same path. The rows below are the lines from the announcements and FAQ read for this page.

| Source | Path given |
|---|---|
| Technical Support FAQ (pinned) | `%USERPROFILE%\Saved Games\Sephiria\` (Windows); Finder → `[USERPROFILE]/Saved Games/Sephiria` (macOS) |
| Bug-report template (pinned) | Save files: `Documents\Saved Games\Sephiria`; logs: `C:\Users\<YourName>\AppData\LocalLow\TEAMHORAY\Sephiria` |
| 1.1.5 Update (4 Dec 2026) | Logs: `C: / Users / {Your_PC_Name} / AppData / LocalLow / TEAMHORAY / Sephiria` |
| Developer reply, "Save file loading error" (10 Nov 2026) | Folder 1: `%USERPROFILE%\AppData\LocalLow\TEAMHORAY\Sephiria`; Folder 2: `%USERPROFILE%\Documents\Saved Games\Sephiria` |

If one of these paths is empty on your machine, check the other one. The bug-report template tells macOS users: "If it is not there, please also check this path" — `~/Documents/Saved Games/Sephiria`. [Official — bug-report template]

## Before you email: the log is overwritten each launch

The pinned bug-report template says: "The log is overwritten every time you launch the game. Please copy it before starting Sephiria again." and "Player-prev.log is the log from the previous session. Sending both is safest." [Official — bug-report template]

So copy the log folder before you restart Sephiria, or `Player.log` from the session that showed the error is gone.

What to include in the email:

- **Both zipped folders** from the developer reply — the `AppData\LocalLow\TEAMHORAY\Sephiria` folder and the `Documents\Saved Games\Sephiria` folder.
- **Both logs** (`Player.log` and `Player-prev.log`) if only the log folder is being sent.
- **Which slot** showed the error (Slot1, Slot2 or Slot3), so the developers look at the right `SLOTn.sav` and its backup.
- **What you did just before it** — the bug-report template asks for "Single player / online (host / client, number of players)", "Game version (top right of the title screen)" and "Mods (using / not using, which ones)".

The bug-report template gives the same address for crashes and blocked progress: "If the game crashed or froze, or a run or quest is stuck and cannot be continued, please email team.horay.game@gmail.com." [Official — bug-report template]

## Common questions

**Should I press Yes or No on the save error?** No. The developer reply says: "When that message appears, please choose No. Your save is only replaced if you choose Yes, so the original files are still there." [Official]

**Which folders do I send?** Both: `%USERPROFILE%\AppData\LocalLow\TEAMHORAY\Sephiria` and `%USERPROFILE%\Documents\Saved Games\Sephiria`, zipped and emailed to `team.horay.game@gmail.com`. [Official]

**Will the developers fix my save?** They say: "We'll try to repair your save with those files. If we can't, we can make a save that matches your progress and send it to you." [Official]

**Can I fix a lost slot myself?** The Technical Support FAQ's "When Progress Disappears" section says to find the slot's `backup_date.sav` file and rename it to `SLOT1.sav`. [Official]

**Is this fixed in the current build?** 1.1.5 (4 Dec 2026) improved a corrupted-data load issue and fixed the save path "in certain environments". The notes do not say the dialog is gone. [Official — 1.1.5 Update]

**Where is the log after a restart?** Check `AppData\LocalLow\TEAMHORAY\Sephiria` for `Player.log` (current session) and `Player-prev.log` (previous session). [Official — bug-report template]
