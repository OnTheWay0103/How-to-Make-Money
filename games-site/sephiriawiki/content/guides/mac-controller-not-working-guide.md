---
title: "Sephiria Mac Controller Fix — Xbox Pad Not Working on macOS"
description: "Sephiria on macOS ignores your controller: the stick moves, buttons do nothing. Why, the official Steam Input and Game Controllers steps, and the patch history."
category: "Guides"
version: "1.1.5"
updated: "2026-12-24"
date: "2026-12-24"
keywords:
  - "sephiria mac controller not working"
  - "sephiria controller not working mac"
  - "sephiria xbox controller mac"
  - "sephiria steam input mac"
  - "sephiria macos controller fix"
  - "sephiria gamepad mac left stick only"
  - "sephiria mac support"
  - "sephiria 1.1.5 mac"
related:
  - "controller-casting-keybind-fix-guide"
  - "controls-settings-guide"
  - "crash-launch-black-screen-fix-guide"
  - "save-file-guide"
  - "mods-workshop-guide"
  - "faq-content"
sources:
  - tier: "Official"
    title: "Sephiria 1.1.0 Beta Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/694276363007295840"
    date: "2026-10-29"
    text: "Read verbatim from the Steam News API on 2026-12-24 (item gid 1847920302234739, timestamp 2026-10-29). Under Bug Fixes it lists: 'Fixed an issue where gamepads did not work properly on macOS when using Steam Input.' It also says 'macOS support is planned for a future update' for Discord Rich Presence only. This is the only official patch line we found that names macOS plus Steam Input plus gamepads together."
  - tier: "Official"
    title: "Sephiria 1.1.4 Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/687522235410285673"
    date: "2026-11-16"
    text: "Read verbatim from the Steam News API on 2026-12-24 (item gid 1849458702689615). The full patch note is three lines: 'Fixed a bug where controller vibration was automatically disabled in certain environments', 'Fixed a bug where the boss HP bar overlapped the skill bar when using a controller', and 'Revised some text'. It does not mention macOS, and it does not say the macOS controller problem was fixed."
  - tier: "Official"
    title: "Sephiria 1.1.5 Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/694279538276827980"
    date: "2026-12-04"
    text: "Read verbatim from the Steam News API on 2026-12-24 (item gid 1851095567577006). The 1.1.5 notes cover a boss (Kovess, the Guardian Demon of Qliphoth), four crossbow weapon changes, and bug fixes including a fountain tooltip, Golden Needle of the North damage, save-slot loading and a mid-run save load screen. Nothing in the 1.1.5 notes mentions controllers or macOS. 1.1.5 is the newest build as of 2026-12-24."
  - tier: "Official"
    title: "Sephiria Technical Support FAQ — pinned Steam thread by TEAM HORAY (MegurinE)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/"
    date: "2025-08-25 (pinned; accessed 2026-12-24)"
    text: "Read verbatim from the thread on 2026-12-24. Under 'When Controller Doesn't Work' the developer writes: 'Please try changing the Steam Input setting to the opposite (Use or Don't Use) and try the game again. (Steam -> Settings -> Controller -> Enable/Disable Steam Input for Controller) Sephiria does not use Steam Input by default.' The same FAQ gives the Mac save folder as 'Finder -> Go to [USERPROFILE]/Saved Games/Sephiria' and a backup restore method using backup_date.sav files."
  - tier: "Official"
    title: "Steam store page and appdetails (app 2436940) — platform and controller tags"
    url: "https://store.steampowered.com/api/appdetails?appids=2436940&l=english&cc=us"
    date: "accessed 2026-12-24"
    text: "The appdetails JSON lists platforms windows:true and mac:true (linux:false), and categories that include 'Full controller support', 'DualShock Controller Support' and 'DualSense Controller Support'. The macOS minimum requirement reads 'Mac OS X 11.0 (Big Sur)+' and 'Processor: Apple Silicon (M1)'. The store page is therefore advertising both a Mac build and controller support, which is why Mac players expect their pad to work."
  - tier: "Official"
    title: "1.0.26 Update (Steam announcement, app 2436940) — gamepad and quick-cast changes"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/687522235410285134"
    date: "2026-08-13"
    text: "Read from the Steam News API on 2026-12-24. Under 'Gamepad' the notes say: 'Improved usability when casting magic with a gamepad.' with bullets 'A gamepad skill UI is now displayed on screen.' and 'More quick cast keys can now be added in the Options - Gamepad menu.' Also 'Fixed an issue where the button icon disappeared when assigning a trigger button while changing key bindings with a DualSense controller.' None of these lines is macOS-specific."
  - tier: "Community"
    title: "Steam thread — 'Controller doesn't work on Mac' (General Discussions)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/588434705716648574/"
    date: "2026-08-11 to 2026-11-20 (accessed 2026-12-24)"
    text: "Fetched in full on 2026-12-24. Thread opened 11 Aug 2026 by gEO: 'Tried to play the game on my Mac and controllers don't work, no matter what I do.' Replies: Robotonic (11 Aug) 'Mac with Xbox Controller. Tried enabling and disabling Steam Input. Left stick works but none of the buttons does anything.'; gEO (11 Aug) 'it won't let my rebind controller inputs for a fix'; yngwi (16 Aug) 'Steam controller itself also doesn't work.'; Pingus (17 Aug) GameSir T4 Pro via USB dongle detected as Xbox, 'only the left stick works'; 千秋岁 (2 Oct) 'mac+xbox controller still doesn't work'; InuDial (18 Nov) 'The menu cursor is always going up unstoppable with mac + xbox controller'. TEAM HORAY's MegurinE replied on 19 Nov 2026: 'We tested version 1.1.4 on our Mac with an Xbox Series controller (USB and Bluetooth, Steam Input on and off), but could not reproduce the issue.' and asked for pad model, connection method, macOS version, Steam Input state, and Player.log. Robotonic (20 Nov) posted a Unity Input System layout-matcher fix for Bluetooth Xbox Series pads on macOS (vendor 0x045E, product 0x0B13) from another game."
  - tier: "Community"
    title: "Steam thread — '1.0.22 Update - Controller not working'"
    url: "https://steamcommunity.com/app/2436940/discussions/0/592937421547599156/"
    date: "2026-08-01 to 2026-09-21 (accessed 2026-12-24)"
    text: "Fetched in full on 2026-12-24. OP psychPurple (1 Aug 2026): 'Updated to 1.0.22 and suddenly controllers aren't working anymore.' and 'Playing on Mac with an Xbox controller, but have also tried to connect my 8Bitdo as well.' Replies: Hexion (2 Aug) 'Not working for my dualsense.'; highlife99 (30 Aug) 'Just purchased, same issue.'; captain46 (1 Sep) 'Just purchased as well, and, same issue'; gEO (2 Sep) 'Doesn't work on Mac either.'; greg0r0 (21 Sep) 'steam controller + macos, still nothing works for this game.'"
  - tier: "Community"
    title: "Steam thread — 'Controller' (wired Switch Pro, controller brand reports)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/592937127158948825/"
    date: "2026-07 (thread; accessed 2026-12-24)"
    text: "Fetched on 2026-12-24. One reply says a wired Switch Pro controller 'appears to map properly, but only the left stick works in the game. Works fine in other games and on steam otherwise. None of the usual workarounds helped.' Other replies report the Xbox Series controller working in the demo and a wired Xbox pad working, so the result is not universal."
  - tier: "Community"
    title: "GamePrimer — Sephiria Controls: Default Keys, Gamepad Support, and What Is Still Broken"
    url: "https://gameprimer.com/sephiria/controls/"
    date: "updated 2026-08-22 (accessed 2026-12-24)"
    text: "Third-party controls reference. It states for macOS: 'the same symptom is a different problem and this fix does not work', lists 'Controller does not work on macOS at all' under 'Still reported', and notes 'no TEAM HORAY reply and no patch note through 1.0.30 addresses it'. That page predates the 1.1.x builds, so the patch-history line should be read against the 1.1.0 and 1.1.4 notes cited above."
  - tier: "Community"
    title: "gameplay.tips — Sephiria Troubleshooting Guide (Mac controller steps)"
    url: "https://gameplay.tips/fixed-solved/sephiria-troubleshooting-guide.html"
    date: "2026-08-01 (accessed 2026-12-24)"
    text: "Third-party troubleshooting guide. Its Xbox-on-macOS sequence: turn off Steam Input ('Steam -> Settings -> Controller'); open 'System Settings -> Game Controllers' and check the pad appears as 'Xbox Wireless Controller', renaming it if it shows another name; then 'Remove all existing controller profiles', disconnect every controller and reconnect. It also gives the macOS log path Library/Logs/TEAMHORAY/Sephiria and says Sephiria 'does not use Steam Input'."
  - tier: "Editorial"
    title: "Fix order, what to send the developers, and the limits of each step"
    url: "https://sephiriawiki.vercel.app/guides/mac-controller-not-working-guide"
    date: "2026-12-24"
    text: "The order of the steps (update, flip Steam Input, restart both game and Steam, macOS Game Controllers check, then report), the decision diagram, the 'what we could not confirm' list and the cross-platform table are our synthesis of the sources above. They are operational advice, not a developer statement."
---

# Sephiria Mac Controller Fix — Xbox Pad Not Working on macOS

Sephiria on macOS lists "Full controller support" on Steam, yet Mac players report the left stick moves the bunny while the buttons do nothing. A developer reply on 19 November 2026 says TEAM HORAY tested 1.1.4 on a Mac with an Xbox Series controller and could not reproduce it — the issue is still open. [Official] [Community]

**The short answer:** first make sure you're on the newest build — the 1.1.0 beta notes list a fix for gamepads not working on macOS when Steam Input is on. Then flip the **Steam Input** override to the opposite of its current state: the official Technical Support FAQ says Sephiria does not use Steam Input by default. If the pad is still dead, rename it to "Xbox Wireless Controller" in macOS **System Settings → Game Controllers**, and if nothing helps, send TEAM HORAY your pad model, macOS version, Steam Input state and `Player.log`.

## What the Problem Looks Like

The Steam threads describe a consistent failure pattern on Mac:

- **Left stick works, buttons do nothing.** "Left stick works but none of the buttons does anything." [Community — Robotonic, 11 Aug 2026]
- **The pad is invisible to the game**, even though it passes Steam's own controller test. [Community — Bocchilla, 11 Aug 2026]
- **Rebinding can't save you** — one player says the game "won't let my rebind controller inputs for a fix". [Community — gEO, 11 Aug 2026]
- **It's not one pad brand:** Xbox, DualSense, Switch Pro, 8BitDo, GameSir and even the Steam Controller appear. [Community]
- **The cursor can run away** — "the menu cursor is always going up unstoppable". [Community — InuDial, 18 Nov 2026]

Windows players report the controller working, and one reply says an Xbox Series pad "worked perfectly fine connected via Bluetooth" in the demo. [Community]

## Why This Happens (What Is Confirmed vs. Not)

Two official facts shape the diagnosis:

1. **Sephiria does not use Steam Input by default.** The pinned Technical Support FAQ says so explicitly and tells players to try the opposite Steam Input setting when a controller misbehaves. [Official]
2. **macOS + Steam Input was a known gamepad problem.** The 1.1.0 beta notes (29 October 2026) list "Fixed an issue where gamepads did not work properly on macOS when using Steam Input." [Official]

What is **not** confirmed is the exact root cause of the remaining reports. TEAM HORAY tested 1.1.4 on its own Mac with an Xbox Series controller "USB and Bluetooth, Steam Input on and off" and could not reproduce it, then asked affected players for their details. [Official — developer reply, 19 Nov 2026]

A player (Robotonic, 20 Nov 2026) suggests Unity's Input System needs a layout matcher for Bluetooth Xbox Series controllers on macOS (vendor `0x045E`, product `0x0B13`). That is a **community suggestion**, not a confirmed cause for Sephiria. [Community — Unconfirmed]

## Fix Order: Try These in This Order

![Sephiria Mac controller not working — step-by-step fix order diagram](/images/mac-controller-not-working-guide-flow.svg)

*Figure 1. Fix order for the Sephiria Mac controller problem: update → flip Steam Input → restart both → Game Controllers check → report with Player.log.*

### Step 1 — Update to the Newest Build

The 1.1.0 beta (29 Oct 2026) is the build that lists the official "gamepads did not work properly on macOS when using Steam Input" fix. The 1.1.4 notes (16 Nov 2026) add two controller bug fixes (vibration, boss HP bar overlapping the skill bar), and **1.1.5 (4 Dec 2026)** is the newest build as of 24 December 2026. [Official]

- How to check: Steam Library → right-click Sephiria → **Properties → Game Versions & Betas**. The default branch carries the newest public build; the old `workshop-beta` branch was disabled when 1.1.2/1.1.3 shipped. [Official]
- The 1.1.5 notes mention **nothing** about controllers or macOS — don't assume a newer build fixed the Mac problem. [Official]

### Step 2 — Flip the Steam Input Setting

This is the official first step, straight from the pinned FAQ: "Please try changing the Steam Input setting to the opposite (Use or Don't Use) and try the game again." [Official]

- In Steam: **Settings → Controller → Enable/Disable Steam Input for Controller**, or per-game: Library → right-click Sephiria → **Properties → Controller** and set the override to the opposite of what it is now.
- The FAQ adds: "Sephiria does not use Steam Input by default." If you've never touched this, the game is probably running with Steam Input off — try turning it **on**. If a guide told you to turn it on (like our [Controls & Settings Guide](/guides/controls-settings-guide)), try turning it **off**. [Official]

### Step 3 — Restart Game and Steam, Then Reconnect the Pad

Steam Input changes don't always take effect until relaunched. Quit Sephiria and Steam completely, reconnect the pad (try USB and Bluetooth — results differ between players), then relaunch and check **Options → Gamepad**. [Editorial]

### Step 4 — macOS System Settings → Game Controllers

This is a community-derived sequence from gameplay.tips (1 August 2026). It is not in the official FAQ, but it costs a minute to try: [Community]

1. Open **System Settings → Game Controllers** on your Mac.
2. Check the pad is listed as **"Xbox Wireless Controller"** — if it appears under a different name, rename it to exactly that.
3. If that fails, **remove all existing controller profiles**, disconnect all controllers, reconnect just the one you want, and rename it again if needed.
4. Relaunch Sephiria and test.

### Step 5 — Report It to TEAM HORAY With Your Logs

The developer asked Mac players whose pad still fails on 1.1.4 to reply with four things — this is the fastest route to an actual fix: [Official — 19 Nov 2026]

| What the developer asked for | How to get it |
|---|---|
| Controller model and connection method (USB, Bluetooth, or dongle) | Note the model and how it's plugged in / paired |
| Your macOS version, and whether Steam Input was on or off | Apple menu → About This Mac; Steam settings state |
| Player.log from right after the issue | Finder → Go → Go to Folder → `~/Library/Logs/TEAMHORAY/Sephiria/Player.log` |
| Reply in the Steam thread or email it | Post in the Mac thread or email team.horay.game@gmail.com |

## Patch History: What Official Notes Say About Controllers

| Date | Build | Official line | Mac-specific? |
|---|---|---|---|
| 13 Aug 2026 | 1.0.26 | "Improved usability when casting magic with a gamepad", gamepad skill UI, more quick-cast keys, DualSense trigger-icon fix | No |
| 16 Aug 2026 | 1.1.0 (beta, 29 Oct) | "Fixed an issue where gamepads did not work properly on macOS when using Steam Input." | **Yes** |
| 16 Nov 2026 | 1.1.4 | Controller vibration fix; boss HP bar overlapping the skill bar on controller | No |
| 4 Dec 2026 | 1.1.5 | Boss, crossbow and save-load fixes — no controller or macOS lines | No |

This is why the advice is "update, then flip Steam Input": one official macOS gamepad fix exists (1.1.0), and it names the Steam Input combination. Anything newer is not documented as a Mac controller fix. [Official]

## What Is Not Confirmed

- **Whether every Mac controller problem is fixed.** The developer couldn't reproduce it on 1.1.4 with an Xbox Series pad, and players reported failures after that on 18–20 November. [Official + Community]
- **Whether the Unity Input System layout-matcher theory is the real cause.** It is one player's suggestion from another game. [Community — Unconfirmed]
- **Whether it affects all Macs.** One player says it works under CrossOver (not native). [Community — Unconfirmed]
- **Whether the "Full controller support" tag holds on macOS.** It's on the store page and the Mac build is listed — but reports say it doesn't hold on Mac for some pads. [Official + Community]

## macOS vs. Other Platforms: What to Expect

| Platform | Store tag | Reported controller state | Source |
|---|---|---|---|
| Windows | Full controller support | Works for many players; some report left-stick-only with Switch Pro / DualSense | Steam threads [Official] |
| macOS | Full controller support listed, Mac build exists | Xbox, DualSense, Switch Pro, 8BitDo, GameSir and Steam Controller reported failing or stick-only | [Community] |
| Steam Deck | Full controller support | Not covered here — Deck controls are separate from the Mac case | [Editorial] |

## FAQ

**Q: My Xbox controller works in Steam's test but not in Sephiria on Mac. Why?**
A: Steam noticing the pad doesn't mean Sephiria sees it — the pad passes Steam's test, then only the left stick works in-game. Flip the Steam Input override first, then check the pad's name in System Settings → Game Controllers. [Community]

**Q: Does Sephiria use Steam Input on Mac?**
A: No — the official FAQ says Sephiria does not use Steam Input by default and suggests trying the opposite setting. The 1.1.0 notes say macOS + Steam Input was broken and list a fix. [Official]

**Q: Which build has the macOS controller fix?**
A: 1.1.0 (beta, 29 October 2026) carries the official macOS gamepad + Steam Input fix. 1.1.5 (4 December 2026) is the newest build to be on. [Official]

**Q: Is there an official fix yet?**
A: Not a complete one. TEAM HORAY tested 1.1.4 on a Mac and could not reproduce it, and asked for pad model, connection method, macOS version, Steam Input state and `Player.log`. [Official]

**Q: Where is the log file on Mac?**
A: `~/Library/Logs/TEAMHORAY/Sephiria/Player.log` (current session) and `Player-prev.log` (previous). In Finder use Go → Go to Folder. [Official]

**Q: Can I still play on Mac with keyboard and mouse?**
A: Yes — the reports are about controllers. For gamepad setup elsewhere, see the [Controller Casting & Keybind Fix guide](/guides/controller-casting-keybind-fix-guide). [Editorial]

## Sources and Attribution

- **Official**: Steam appdetails (app 2436940), the pinned Technical Support FAQ, and the 1.1.0 (29 Oct 2026), 1.1.4 (16 Nov 2026), 1.1.5 (4 Dec 2026) and 1.0.26 (13 Aug 2026) patch notes — read 24 Dec 2026.
- **Community**: Steam threads "Controller doesn't work on Mac" (including the developer's 19 Nov reply), "1.0.22 Update - Controller not working" and "Controller"; GamePrimer (22 Aug 2026); gameplay.tips (1 Aug 2026).
- **Editorial**: fix order, diagram and "what to send" table are our synthesis. Claims not backed by an official line are marked **[Unconfirmed]** or **[Community]** inline.

## Related Guides

- [Controller Casting & Keybind Fix](/guides/controller-casting-keybind-fix-guide) — gamepad casting, quick-cast slots and rebinding
- [Controls & Settings Guide](/guides/controls-settings-guide) — core keybinds and controller setup
- [Crash on Startup / Black Screen Fix](/guides/crash-launch-black-screen-fix-guide) — launch fixes in priority order, including macOS
- [Save File Guide](/guides/save-file-guide) — backups, restore and the save-log path
- [Mods & Steam Workshop Guide](/guides/mods-workshop-guide) — 1.1.0+ Workshop mod support
- [Sephiria FAQ](/guides/faq-content) — platforms, co-op and the most common questions
