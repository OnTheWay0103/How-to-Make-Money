---
title: "Shift At Midnight GPU Crash: PC Restarts or Blue Screen"
description: "Shift At Midnight GPU crashes: players report the PC powers down, restarts or blue-screens. What the threads say, what to try, and what is confirmed."
category: "Guides"
version: "1.0"
updated: "2026-12-25"
date: "2026-12-25"
keywords:
  - "shift at midnight gpu crash"
  - "shift at midnight pc crash"
  - "shift at midnight pc restarts"
  - "shift at midnight blue screen"
  - "shift at midnight pc powers down"
  - "shift at midnight crashes my computer"
  - "shift at midnight gpu unresponsive"
  - "shift at midnight bsod"
related:
  - black-screen-stuck-kwalee-logo-guide
  - mid-game-crash-black-screen-guide
  - pc-performance-guide
  - frame-drops-slow-items-fps-guide
  - stutter-fps-cap-not-working-guide
  - patch-notes-history
sources:
  - tier: "Official"
    title: "Steam announcement — 'MAJOR UPDATE 1.2' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1851729137134092"
    date: "2026-12-15 (published); 2026-12-25 (rechecked via Steam News API)"
    text: "Developer Bun Muen's Q4 update. The only crash-related lines are 'Many bug fixes and optimizations' and the closing 'If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!'. It names no GPU crash, blue screen, driver fault or whole-PC restart. It links discord.com/invite/shiftatmidnight."
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330 (39 items)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=40&maxlength=0&format=json"
    date: "2026-12-25 (read; 39 items)"
    text: "All 39 announcements were scanned on 25 December 2026 for 'gpu', 'crash', 'bluescreen', 'restart', 'driver' and 'power'. No announcement names a GPU crash, a blue screen, a driver fault or a whole-PC restart. 'crash' appears only in generic lines: 'Lots of various bug fixes and crash fixes' (1 September 2026 and 20 August 2026), 'Various bug fixes and crash fixes' (29 July 2026), and the 23 July 2026 '6 PLAYER LOBBIES + FIXES' line about players who crash and then cannot interact with the cursor. The newest item is 'STEAM AWARDS FINALIST' (17 December 2026)."
  - tier: "Official"
    title: "Steam discussion — 'Guide' pinned in the Bugs sub-forum (hermionekw, developer badge)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/"
    date: "2026-07-16 (posted); 2026-12-25 (accessed)"
    text: "The pinned developer post asks reporters to include: 'What platform you are playing on', 'If the issue is a crash or bug', and 'Any images or videos to support'. It is the official reporting template for crashes."
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-25 (accessed via appdetails API)"
    text: "Store page lists developer Bun Muen, publisher Kwalee, release date 22 July 2026, and 'An online co-op detective horror for up to 3 players'. Minimum specs list 'NVIDIA GeForce GTX 1050 Ti or Equivalent' and 'DirectX: Version 11'; recommended specs list 'NVIDIA GeForce GTX 1660 Ti (6GB) or Equivalent' and 'DirectX: Version 12'. The page does not mention GPU crashes or restarts."
  - tier: "Community"
    title: "Steam discussion — 'Anyone experiencing GPU crashes?' (General Discussions)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743820756921635419/"
    date: "2026-12-19 (posted; replies 21-24 December 2026); 2026-12-25 (accessed)"
    text: "Kain (19 December 2026, 6:23:17 pm PST): 'I have a notebook with an RTX 4090 and the game just randomly crashes requiring a restarts due to the GPU becoming unresponsive. It's the absolutely only game it happens and it's driving me nuts because the game is awesome but it just keeps happening.' Six replies. GoldenSmack (21 December): 'I don't know if its a GPU crash, but my PC will power down without warning. Only happens when this game is running.' Kain (21 December): 'Similar to that but I get a bluescreen message about my gpu before it restarts.' SirensV (22 December): 'This just happened to me'. One reply (22 December) describes 'maaaaaaaassive fps issues'; a later one (24 December) reports 20 FPS on a 5060 at 2K. No developer reply appears in the thread."
  - tier: "Community"
    title: "Steam discussion — 'craash pc' (General Discussions)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/564793434686361129/"
    date: "2026-09-11 (posted; 1 reply 12 September 2026); 2026-12-25 (accessed)"
    text: "Original poster (11 September 2026): 'whole pc craashes have 7800x3d aand 9070xt other reports of this too'. One reply (12 September): 'Known issue and yet they have not fixed it, Which is a shame :('. The thread holds this one post and one reply; the AMD 9070 XT detail is the poster's own setup."
  - tier: "Community"
    title: "Microsoft Q&A — 'Video DXGNRL Fatal Error when playing games.'"
    url: "https://learn.microsoft.com/en-us/answers/questions/6003000/video-dxgnrl-fatal-error-when-playing-games"
    date: "2026-09-14 (posted; answers and comments same day); 2026-12-25 (accessed)"
    text: "mecwithadot (14 September 2026): 'My screen blinks and the audio buzzes for a few seconds, then the game just crashes. After a few seconds the laptop itself gets the fatal error and crashes. This happens more frequently in certain games like Assasin's Creed Valhalla or Shift At Midnight, making it impossible to play the game.' Laptop is an MSI Stealth 14 Studio A13VF with a GeForce RTX 4060 laptop GPU. An independent advisor reads the minidumps and answers: 'The minidumps indicate the driver \"nvlddmkm.sys\" as the cause of the crashes.' The original poster says they already used DDU in safe mode and reinstalled the NVIDIA driver, and that it did not work. The thread title names the error Video DXGNRL Fatal Error; the answer links bug check 0x113 VIDEO_DXGKRNL_FATAL_ERROR."
  - tier: "Community"
    title: "Steam discussion — '[CRITICAL] Game-Breaking Black Screen & Hard Crash on Launch / In-Game (Widespread Issue)' (General Discussions)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/582804662258785174/"
    date: "2026-08-04 (posted; replies through 21 September 2026); 2026-12-25 (accessed)"
    text: "The original poster (RTX 4060, Windows 10 64-bit) reports: 'Whenever I launch the game, it displays the splash screen and then immediately drops to a black screen (monitor loses signal). The PC remains powered on, but the game is completely unresponsive... I am forced to hard reset my PC every time.' Replies report 'the same black screen' on an RTX 4070 (15 August), and GPU cap workarounds: starry dark (16 August, RTX 5060 Ti 16GB): 'I had the same issue and I fixed it by capping the clockspeed of my GPU... I capped it to 2400Mhz made the game run stably.' UnL1k3 (7 September, RTX 5080): 'The only fix that worked for me was limiting the power usage of my GPU to 80%.' Another reply (29 August) says the PC crashed after a few minutes and reported CPU overheating on restart (i7-10700F, RTX 4070). Eight replies; no developer reply in the thread."
  - tier: "Editorial"
    title: "Triage diagram, symptom table, step order and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/gpu-crash-pc-restart-guide"
    date: "2026-12-25"
    text: "The symptom split, the comparison table, the order of steps and the FAQ answers are our synthesis of the official sources and community threads above, plus this site's existing black-screen, mid-game crash, PC performance and stutter guides. They are player-reported workarounds, not developer statements; everything unconfirmed is labelled [Community] or [Unconfirmed]."
---

# Shift At Midnight GPU Crash: PC Restarts or Blue Screen

Shift At Midnight players reported GPU crashes in late December 2026: the PC powers down, restarts, or shows a blue screen. These are whole-PC events, not the game's black screen. No Steam announcement names a GPU crash or PC-restart fix, so treat every step here as a community workaround.

![Triage flow for Shift At Midnight GPU crashes: separate PC power-down from a blue screen from a game-only black screen, then capture evidence, test the PC, and report it](/images/gpu-crash-pc-restart-guide-flow.svg)

*Figure 1. Three whole-PC symptoms players report, and what to try in order. [Editorial] Built from Steam Discussions threads (August–December 2026), a Microsoft Q&A report, and Steam announcements.*

## Is There a Known "GPU Crash" Bug in Shift At Midnight?

No official source names one. The 39 Steam announcements never mention a GPU crash, a blue screen, a driver fault or a whole-PC restart. [Official] The developer's changelog wording is generic — Update 1.2 (15 December 2026) says only "Many bug fixes and optimizations" and asks players to report crashes in the official Discord. [Official]

Players, however, do report whole-PC crashes. A thread opened on 19 December 2026 is titled "Anyone experiencing GPU crashes?" and collected six replies in five days. [Community] The original poster has a laptop with an RTX 4090 and writes: "the game just randomly crashes requiring a restarts due to the GPU becoming unresponsive." [Community]

## What Players Are Reporting in December 2026

The 19 December thread gives three separate symptoms — do not treat them as one bug. [Community]

- **PC powers down without warning.** GoldenSmack (21 December): "I don't know if its a GPU crash, but my PC will power down without warning. Only happens when this game is running." [Community]
- **Blue screen, then restart.** Kain (21 December): "Similar to that but I get a bluescreen message about my gpu before it restarts." [Community]
- **GPU becomes unresponsive, the game needs a restart.** The original poster's RTX 4090 laptop: "It's the absolutely only game it happens". [Community]

A third reply says simply "This just happened to me", so at least three players in one thread describe a whole-PC event. [Community] Two later replies in the same thread are about FPS, not crashes: "maaaaaaaassive fps issues" (22 December) and 20 FPS on a 5060 (24 December). [Community] No developer replied to the thread. [Community]

The wider record is older but consistent. On 11 September 2026 a thread titled "craash pc" said "whole pc craashes have 7800x3d aand 9070xt other reports of this too", with a reply calling it a "Known issue". [Community] On 14 September 2026 a Microsoft Q&A post reported a blue screen "more frequently in certain games like Assasin's Creed Valhalla or Shift At Midnight", on an RTX 4060 laptop; an independent advisor read the minidumps and blamed the NVIDIA driver `nvlddmkm.sys`. [Community]

## How Is This Different From the Game's Black Screen?

The site already covers two crash guides, and the December reports are not the same thing.

- The [black-screen guide](/guides/black-screen-stuck-kwalee-logo-guide) covers a black screen on launch or a screen that loses signal while "The PC remains powered on". [Community]
- The [mid-game crash guide](/guides/mid-game-crash-black-screen-guide) covers the game going black mid-shift with the PC still running. [Community]
- The 19 December reports are the **computer itself** going down: power off, blue screen or GPU unresponsive. [Community]

The distinction matters because the fixes differ. A game-level crash is addressed with `-dx11`, overlays, verification and a frame cap. A whole-PC event points to power, heat or the GPU driver. [Editorial]

| Symptom | What it looks like | First thing to check | Where the guide is |
|---|---|---|---|
| PC powers down | Computer shuts off with no warning; only in this game | PSU headroom, GPU power spikes, temperatures | This page [Community] |
| Blue screen, then restart | Windows shows a bug check and restarts | Windows minidump, GPU driver clean install | This page [Community] |
| GPU "becoming unresponsive" | Game crashes; the PC needs a restart | Driver version, GPU load, temperatures | This page [Community] |
| Black screen, PC stays on | Monitor loses signal; ESC/Task Manager dead | Wait 10 min, restart Steam, GPU clock/power cap | [Black screen guide](/guides/black-screen-stuck-kwalee-logo-guide) [Community] |
| Black screen mid-shift | Screen goes black during a shift; audio may continue | Protection of the save, GPU heat, solo vs co-op | [Mid-game crash guide](/guides/mid-game-crash-black-screen-guide) [Community] |
| Stutter or frame drops only | Game runs but frames drop; no reboot | 60 FPS cap, resolution, V-Sync | [Stutter guide](/guides/stutter-fps-cap-not-working-guide) [Community] |

## What the Developer Has Said

Only generic lines. The 23 July 2026 day-one patch promised a later fix for "people who crash, and are then unable to interact with the cursor or any buttons in the game". [Official] The 29 July, 20 August and 1 September 2026 changelogs each say "bug fixes and crash fixes". [Official]

Update 1.2 (15 December 2026) says "Many bug fixes and optimizations" and closes: "If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!" [Official] Nothing in the changelog says the GPU crash or restarts were fixed. Whether 1.2 changed anything here is **[Unconfirmed]**.

The pinned Bugs sub-forum post asks crash reporters to include "What platform you are playing on", "If the issue is a crash or bug" and "Any images or videos to support". [Official]

## What to Try, in Order

None of these is an official fix. The community order is: capture evidence first, then test the computer, one change at a time. [Editorial]

1. **Write down the pattern.** Note GPU model, driver version, night, mode and whether you play solo or co-op. The 19 December original poster said the GPU crash needed a restart; the reply said the PC powered down. [Community]
2. **Check temperatures and power.** A reply in the 4 August thread said the PC reported CPU overheating on restart after a few minutes of play. [Community] Watch GPU and CPU temperatures during a crash, clean the vents, and test a laptop on a hard surface. [Editorial]
3. **Read the Windows crash dump.** If you saw a blue screen, open the minidump — the September Microsoft Q&A advisor read them and identified the NVIDIA driver `nvlddmkm.sys`. [Community]
4. **Clean-install the GPU driver.** Use DDU in safe mode and install the current NVIDIA or AMD driver. One Microsoft Q&A poster said this did not fix their blue screen, so lower expectations. [Community]
5. **Try a GPU power or clock limit.** From the 4 August thread: a 5060 Ti owner "capped it to 2400Mhz"; a 5080 owner said "limiting the power usage of my GPU to 80%" was the "only fix that worked for me". [Community] Change one setting at a time and write down the original value. [Editorial]
6. **Run the standard crash checklist.** Verify game files, disable overlays, try `-dx11`, and test another heavy game. The [PC performance guide](/guides/pc-performance-guide) lists these. [Editorial]
7. **If the game only stutters, this is not your problem.** See the [frame-drops guide](/guides/frame-drops-slow-items-fps-guide) and the [stutter-fps-cap guide](/guides/stutter-fps-cap-not-working-guide). [Editorial]

## How to Report the GPU Crash

The developer reads the Bugs sub-forum and the Discord, not General Discussions. [Official]

1. Post in the Steam **Bugs** sub-forum with your platform, whether it was a crash or a bug, and any video. [Official]
2. Include your GPU model, driver version, whether it is a laptop, and the minidump path if there is one. [Editorial]
3. Say which symptom you got: power down, blue screen, or GPU unresponsive. The 19 December thread shows these are three different reports. [Community]
4. Join the official Discord — the 1.2 post asks for bug and crash reports there. [Official]

## FAQ

### Is there a confirmed Shift At Midnight GPU crash fix?

No. No Steam announcement names a GPU crash, a blue screen or a PC restart, and Update 1.2 says only "Many bug fixes and optimizations". [Official] As of 25 December 2026 the status is **[Unconfirmed]**.

### Why did my PC restart or power down while playing?

Players in the 19 December 2026 thread reported both a PC power-down and a blue screen before a restart. [Community] Do not assume the game is the only factor: check temperatures, PSU headroom and the GPU driver first. [Editorial]

### Does the 4 August black-screen fix apply to my PC crashing?

The GPU clock cap (2400 MHz) and power limit (80%) come from the black-screen thread, where the PC stayed powered on. [Community] Players in the December thread have not reported whether those help a whole-PC crash. [Unconfirmed]

### Could it be the driver?

Possibly. A September 2026 Microsoft Q&A post that names Shift At Midnight was diagnosed as an NVIDIA driver fault (`nvlddmkm.sys`). [Community] The poster said DDU did not fix it. [Community]

### Is it only on NVIDIA cards?

No report we read is NVIDIA-only. The "craash pc" thread lists a Ryzen 7 7800X3D and an AMD RX 9070 XT, though that is the poster's own setup. [Community]

## Bottom Line

Players reported whole-PC crashes — power down, blue screen, GPU unresponsive — in a December 2026 Shift At Midnight thread, and the developer has published no fix. [Community] [Official] Separate that symptom from the game's black screen, capture the dump and temperatures, then clean-install the GPU driver and test a GPU power or clock cap one setting at a time. [Editorial] Report it in the Bugs sub-forum or the official Discord with your GPU and minidump details. [Official]
