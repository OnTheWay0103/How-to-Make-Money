---
title: "Shift At Midnight Stuck in Escape Menu: Mouse Cursor Fixes"
description: "Shift At Midnight's escape menu can lock open or lose the mouse cursor. Here are the dated reports, the developer replies, and the fixes players report."
category: "Guides"
version: "1.0"
updated: "2026-12-07"
date: "2026-12-07"
keywords:
  - "shift at midnight stuck in menu"
  - "shift at midnight escape menu bug"
  - "shift at midnight can't close menu"
  - "shift at midnight mouse not working"
  - "shift at midnight cursor missing"
  - "shift at midnight can't click"
  - "shift at midnight stuck in pause menu"
  - "shift at midnight no cursor"
related:
  - camera-view-stuck-guide
  - restocking-stuck-guide
  - black-screen-stuck-kwalee-logo-guide
  - mid-game-crash-black-screen-guide
  - bug-fixes-stuck-items-softlocks
  - save-system-and-cloud-guide
  - stuck-in-dialogue-guide
sources:
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (day-one patch)"
    url: "https://steamcommunity.com/games/3722330/announcements/detail/1839041357027013"
    date: "2026-07-23 (posted); 2026-12-07 (read)"
    text: "The day-one changelog states, verbatim: 'Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.' This is the only official text we found that acknowledges a cursor-and-buttons failure. It ties that failure to a prior crash and does not name the escape menu, the main menu, or a fix date."
  - tier: "Official"
    title: "Steam discussion — 'Menu Bug' — developer reply (hermionekw, [developer])"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678128090547431/"
    date: "2026-08-03 (reply); 2026-12-07 (read)"
    text: "A developer-badged reply writes: 'I have logged it to be investigated!' and asks, 'Do you have a screenshot or recording you could provide?' The original report (31 July 2026) says pressing Escape while interacting with the computer or NPCs leaves the menu stuck and 'I can't close the escape menu.' A second player confirms on 1 August: 'stuck on screed, cant close it, cant interact with anything.' No fix is posted in the thread."
  - tier: "Official"
    title: "Steam discussion — 'cant see my mouse in menu' — publisher reply (Jake Kwalee)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394804213/"
    date: "2026-07-24 (reply); 2026-12-07 (read)"
    text: "A Kwalee-badged reply writes: 'Tryign to figure this one out rn sorry you ran into it! ty for the report'. The original post (23 July 2026) says the cursor is missing in the menus, so the player cannot open a save or settings: 'game doesnt use my mouse' and 'all i can do is alt+f4', although the pointer works with the Steam overlay open. No cause or fix is stated officially."
  - tier: "Official"
    title: "Steam discussion — 'Stuck in dialog' — developer reply (hermionekw, [developer])"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229956897/"
    date: "2026-07-28 (reply); 2026-12-07 (read)"
    text: "A developer-badged reply writes: 'Thanks for reporting! I have logged this'. The original post (27 July 2026) says pressing Escape during NPC dialogue traps the player in 'dialog mode' with no options and no way out, and that they have 'had to restart my game a few times'. A second player confirms the same day. No fix is posted."
  - tier: "Official"
    title: "Steam News feed — changelog scan for menu, cursor, mouse, escape"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-07 (fetched)"
    text: "The newest gameplay changelog in the feed is the 2026-09-01 '30 NEW CUSTOMERS + MORE' post, whose bug section says only 'Lots of various bug fixes and crash fixes'. Every item after it is a sale, bundle or awards post. None of the changelog entries we read names the escape menu, a menu lock, or a missing mouse cursor."
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-07 (read)"
    text: "Describes an online co-op detective horror for up to 3 players, with story and Endless Mode. Used only for product context; the store page does not describe menu input or a cursor bug."
  - tier: "Community"
    title: "Steam discussion — 'Esc Menu Causes Freezing'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582804934666237930/"
    date: "2026-08-07 (posted); 2026-12-07 (read)"
    text: "The player pressed Escape by accident while a customer's ID was being scanned. The report says 'the menu bar is stuck and you cannot close out of it', that they can still move but 'it will not allow you to look around with your mouse, close out of the tab or interact with the game'. It happened twice and each time 'had to close the game completely and restart.' No replies."
  - tier: "Community"
    title: "Steam discussion — 'Get stuck in the mene bug'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581680955258899829/"
    date: "2026-08-29 (posted); 2026-12-07 (read)"
    text: "After interacting with a PC or NPC, pressing Escape traps the player in the menu: 'I can't close the escape menu or move my mouse.' They could still move and interact in the game, and restarting the game twice still meant restarting the in-game day. The issue was not present in the demo. On 1 September a reply says: 'Tab and escape (together) for some reason fixed it for me.'"
  - tier: "Community"
    title: "Steam discussion — 'computer/pause menu bug'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/564797030489204461/"
    date: "2026-10-19 (posted); 2026-12-07 (read)"
    text: "Pressing Escape to leave the computer can also open the pause menu. The report says 'the game doesn't act like the pause menu is open so you can't get out of the pause menu and are just stuck', that with a gun in hand 'you still shoot when you click', and that it 'does require force quitting because nothing in the pause menu can actually be clicked on.' No replies."
  - tier: "Community"
    title: "Steam discussion — 'cant see my mouse in menu' (reporter follow-up)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394804213/"
    date: "2026-07-24 (follow-up); 2026-12-07 (read)"
    text: "The original poster says they found NullReferenceExceptions in MainMenu.Awake(), LanguageManager.Start(), KeybindsManager.Start() and PlayerPrefsManager.AddOrReplace(...). Their reported fix: open Registry Editor, remove HKEY_CURRENT_USER\\Software\\kwalee, delete %USERPROFILE%\\AppData\\LocalLow\\kwalee, then relaunch. They add that it also fixed audio settings stuck at 1.0. This is a single player's account, not a developer procedure."
  - tier: "Community"
    title: "Steam discussion — 'Stuck on menu \"Demo\" bug'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394710680/"
    date: "2026-07-22 (posted); 2026-12-07 (read)"
    text: "After a crash, the menu shows 'demo' in the top-left, the mouse cursor is invisible, and nothing can be interacted with. A controller can navigate to credits and settings, but 'the play button never worked.' Four replies confirm the same state. One reply suggests deleting the Shift At Midnight folder from LocalLow; no one confirms that it worked."
  - tier: "Community"
    title: "Steam discussion — 'cursor and porfomance issuse'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394703784/"
    date: "2026-07-22 (posted); 2026-12-07 (read)"
    text: "After a crash the cursor is not visible. In a friend-hosted lobby the cursor appeared but the player 'could not interact with anything.' One report; no cause or fix confirmed."
  - tier: "Community"
    title: "Steam discussion — 'I bought the game, but it's showing up as a demo.'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394782549/"
    date: "2026-07-23 (posted); 2026-12-07 (read)"
    text: "On the publisher screen 'the cursor turns blue and then vanishes', and the game 'shows the demo version even though I paid.' Same launch-state cursor-and-label symptom as the other July reports; no fix confirmed in the thread."
  - tier: "Editorial"
    title: "Symptom split, fix ordering, warnings and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/stuck-escape-menu-mouse-cursor-guide"
    date: "2026-12-07"
    text: "The split between the in-run menu lock and the launch-state cursor loss, the order of the fixes, the save-file warnings and the FAQ are our synthesis. Every fix on this page is labelled Community because no changelog announces a repair; the only official statements are acknowledgements that the reports were logged."
---

# Shift At Midnight Stuck in Escape Menu: Mouse Cursor Fixes

If Shift At Midnight's escape menu locks open, or the mouse cursor vanishes in the main menu, the game is still running but its menu input has failed. The only reliable in-game recovery players report is a full restart; for the launch-state cursor loss, one player's registry-and-LocalLow reset is the only documented fix.

This is not a black screen or a crash. The game is alive behind a menu you cannot operate, so the question is regaining input and saving progress.

## Quick answer: match the symptom first

| What you see | What it suggests | First step |
|---|---|---|
| Escape menu will not close after the computer, an NPC or an ID scan | In-run menu lock; game still running | Force-quit and relaunch [Community] |
| Menu visible but the mouse cannot look or click | Same lock, pointer captured | Try Tab + Escape, then force-quit [Community] |
| No cursor in the main menu; nothing clickable | Launch-state cursor failure; may say "demo" | Force-quit, then try the registry reset [Community] |

The two families may not share a cause. The in-run lock follows an interaction and leaves the game playable behind the menu; the launch-state version appears before you load a save.

## What the developer has actually said

There is no official fix. The day-one patch on 23 July 2026 says: "Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game." [Official] That ties the failure to a prior crash, so it does not confirm the escape-menu variant.

In the "Menu Bug" thread, a developer-badged account replied on 3 August: "I have logged it to be investigated!" and asked for a screenshot or recording. [Official] The same account logged the dialogue variant on 28 July: "Thanks for reporting! I have logged this". [Official] On the launch-state cursor loss, a Kwalee-badged reply on 24 July said: "Tryign to figure this one out rn sorry you ran into it!" [Official]

No changelog names a repair. The newest gameplay changelog is 1 September 2026 and says only "Lots of various bug fixes and crash fixes"; everything after it is a sale, bundle or awards post. [Official] That is not proof every build still has the bug, but no one has published a fix.

## The in-run lock: escape menu stuck open

On 31 July, pressing Escape while interacting with the computer or NPCs left the menu stuck: "I can't close the escape menu." [Community] The player could still move and interact in the world, the tell that the game had not frozen. A second player confirmed: "stuck on screed, cant close it." [Community]

On 7 August, a player hit Escape while a customer's ID was being scanned. The menu bar stuck on screen; they could move but could not look around or interact, and had to restart the game completely. [Community] On 29 August the same pattern: "I can't close the escape menu or move my mouse", and restarting twice still forced a day restart. [Community]

On 19 October, pressing Escape to leave the computer also opened a pause menu that could not be exited or clicked, requiring a force quit. [Community]

The pattern is a lead, not a cause: the lock clusters around pressing Escape during an interaction with the computer, an NPC or an ID scan.

## The launch-state version: no cursor and a "demo" label

On 22 July, after a crash, the menu said "demo" in the top-left, the cursor was invisible, and nothing could be interacted with. A controller reached credits and settings, but "the play button never worked." Four replies confirmed the same state. [Community]

On 23 July, a player reported the cursor missing in the menus, so they could not open a save or settings: "game doesnt use my mouse" and "all i can do is alt+f4", though the pointer worked with the Steam overlay open. [Community] Two more threads on 24 July described no cursor plus a "DEMO" label after a freeze and restart. [Community]

Do not assume the label means your purchase failed; these players say they paid.

## Fix 1: Force-quit cleanly, then relaunch

When the menu will not close and the mouse is dead, quit through the operating system: press Ctrl + Shift + Esc, select Shift At Midnight in Task Manager, choose End task, then relaunch. If clicking still fires your weapon, stop clicking and end the process. [Community] On Steam Deck, use the Steam button and choose Exit Game.

The cost is progress. The game autosaves at shift boundaries and major objectives, so a force quit can roll you back to the start of the shift. The [save system and cloud guide](/guides/save-system-and-cloud-guide) covers the autosave rules and the file path.

## Fix 2: Try Tab + Escape before you quit

One reply in the 29 August thread said pressing Tab and Escape together cleared the lock: "Tab and escape (together) for some reason fixed it for me." [Community] The same player did not know the cause or whether it would work for anyone else. It costs a second, so try it before a force quit, but treat it as a lucky workaround.

## Fix 3: The registry and LocalLow reset (launch-state cursor only)

This is the only detailed fix on record for the no-cursor main menu. It comes from one player in the 23 July thread, not from the developer. [Community] They reported NullReferenceExceptions in `MainMenu.Awake()`, `LanguageManager.Start()`, `KeybindsManager.Start()` and `PlayerPrefsManager.AddOrReplace(...)`, then said this sequence restored the cursor and also fixed audio stuck at 1.0:

1. Close the game.
2. Open Registry Editor (Win + R, type `regedit`, press Enter).
3. Go to `HKEY_CURRENT_USER\Software` and remove the `kwalee` key.
4. Open `%USERPROFILE%\AppData\LocalLow` and delete the `kwalee` folder.
5. Relaunch the game.

Two warnings. Deleting LocalLow can remove local settings and possibly save data; back it up first. Our [save guide](/guides/save-system-and-cloud-guide) documents the Windows save path as `%USERPROFILE%\AppData\LocalLow\Kwalee\ShiftAtMidnight`. Second, this is one report; another July thread suggested deleting the LocalLow game folder for the "demo" variant, but no one confirmed it worked. [Community] Do not edit the registry if you are not comfortable doing so.

## Fix 4: Verify files and restart Steam (unconfirmed here)

No report in these threads confirms that verifying game files, restarting Steam or using `-dx11` fixes the menu lock. The standard steps are cheap to try once: verify the files in Steam, exit Steam completely and reopen it, and disable overlays for one launch.

If the game will not get past the logos, use the [black screen guide](/guides/black-screen-stuck-kwalee-logo-guide); if it crashes mid-shift, the [mid-game crash guide](/guides/mid-game-crash-black-screen-guide) covers that.

## How to reduce the chance of triggering it

The reports point at one habit: pressing Escape while an interaction is still active. Until a fix ships, finish or back out of the computer interaction before opening the menu, avoid Escape during an ID scan or NPC dialogue, and tell your co-op group if your menu locks, since your character may still move from the game's point of view. These are preventive habits based on where reports cluster, not a confirmed workaround.

## What to send when you report it

The developer asked for a screenshot or recording in the "Menu Bug" thread. [Official] Include whether the menu locked during play or you never got a cursor, the interaction before the lock, whether "demo" appeared, and your platform and host/client role. Post it in the Steam Bugs sub-forum.

## FAQ

**Is there an official fix for the stuck escape menu?**
No. The developer logged the report, and the day-one patch acknowledged a related post-crash cursor failure. No changelog names a menu fix. [Official]

**Will force-quitting lose my progress?**
Possibly. The game autosaves at shift boundaries and major objectives, so you can lose the current shift. Back it up mid-campaign.

**Is the registry fix safe?**
It is a community report, not a supported procedure. Back up LocalLow first and create a restore point. If you are unsure, skip it and report the bug.

**Is this the same as the black screen or the camera lock?**
No. A black screen means the game is not rendering, and the camera lock is a separate view fault; see the [stuck camera view guide](/guides/camera-view-stuck-guide).

## What we could not confirm

- Whether the in-run menu lock and the launch-state cursor loss share a cause.
- Whether the 1 September 2026 patch fixed either symptom; its notes are generic.
- Whether the registry-and-LocalLow reset works beyond the one player who reported it.
- Whether the Xbox or Game Pass version has the same fault; all reports here are Steam/PC.

## Related guides

If the lock cost you a shift, the [save system and cloud guide](/guides/save-system-and-cloud-guide) explains what the autosave kept. For other input and view locks, see the [stuck camera view guide](/guides/camera-view-stuck-guide) and the [stuck restocking screen guide](/guides/restocking-stuck-guide).
