---
title: "Shift At Midnight Mid-Game Crash: Dated Reports and Fixes"
description: "Shift At Midnight mid-game crashes are a dated, acknowledged fault. What solo and co-op players report, what they already tried, and how to protect your save."
category: "Guides"
version: "1.0"
updated: "2026-11-26"
date: "2026-11-26"
keywords:
  - "shift at midnight crashing mid game"
  - "shift at midnight keeps crashing"
  - "shift at midnight black screen mid game"
  - "shift at midnight crash after tutorial"
  - "shift at midnight co op crash"
  - "shift at midnight game crashes randomly"
  - "shift at midnight crash fix"
  - "shift at midnight black screen during game"
related:
  - black-screen-stuck-kwalee-logo-guide
  - pc-performance-guide
  - save-system-and-cloud-guide
  - bug-fixes-stuck-items-softlocks
  - multiplayer-faq-guide
  - patch-notes-history
sources:
  - tier: "Official"
    title: "Steam announcement - '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://steamcommunity.com/games/3722330/announcements/detail/1839041357027013"
    date: "2026-07-23 (published); 2026-11-26 (accessed)"
    text: "Day-one patch. Verbatim: 'This is a quick day 1 patch to the game that mostly addresses bug fixes and minor balancing changes.' It also says: 'Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.' That is an acknowledgement of a post-crash input lock, not of a mid-shift black screen, and it does not name a cause."
  - tier: "Official"
    title: "Steam announcement - '15 CUSTOMERS + BUG FIXES' (app 3722330)"
    url: "https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914"
    date: "2026-08-20 (published); 2026-11-26 (accessed)"
    text: "Verbatim crash lines: 'Lots of various bug fixes and crash fixes' and 'If you come across any bugs or crashes, please join the discord and let me know!' The post does not name a mid-game black screen, a crash trigger, or a specific stability fix."
  - tier: "Official"
    title: "Steam announcement - '30 NEW CUSTOMERS + MORE' (app 3722330)"
    url: "https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679"
    date: "2026-09-01 (published); 2026-11-26 (accessed)"
    text: "Verbatim crash lines: 'Lots of various bug fixes and crash fixes' and 'If you come across any bugs or crashes, please join the discord and let me know!' This is the newest changelog in the Steam News feed as of 26 November 2026; later posts are sales, bundle and award announcements. No changelog names a mid-shift crash."
  - tier: "Community"
    title: "Steam discussion - 'Game Crashes with permanent black screen midway through game randomly'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678128090577515/"
    date: "2026-07-31 (opened); 2026-08-03 (developer reply); 2026-10-29 (latest report read); 2026-11-26 (accessed)"
    text: "Original poster (31 July): 'Black screen comes up during random parts I've only played co-op.' Replies include 'Same here, needs fixing ASAP. Game breaking bug.' (Dhesi, 31 July); 'my screen went black an I couldn't press anything (ESC or Wndows), to get out of it.' (Blackmuffin, 1 August, who also reports that partner and game audio continued); 'Around 1-2 minutes into gameplay it will crash, every time.' (PewPewMatt, 31 August); 'Same issue here' (Melissa, 22 October); 'Mine happens after the tutorial ends.' (Mr. Thompson, 29 October, who says it happened twice in a row). Developer account hermionekw replied on 3 August: 'Thanks for reporting this, we are looking into this issue!' No working fix is reported in the thread."
  - tier: "Community"
    title: "Steam discussion - 'Game Crashes in Multiplayer'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581684470096077110/"
    date: "2026-10-06 (opened); 2026-10-10 and 2026-10-20 (replies); 2026-11-26 (accessed)"
    text: "Original poster (6 October) says the game 'keeps bugging out when we try to play', that both players tried hosting, and that attempts would 'either glitch out or crash on us both'. A reply on 10 October says 'The same thing keeps happening to me and my husband.' A reply on 20 October says 'At first it was happening in game now it's happening in the start up lobby.' No workaround is given."
  - tier: "Community"
    title: "Steam discussion - 'game crashes repeatedly'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/562547345756076522/"
    date: "2026-11-11 (posted); 2026-11-26 (accessed)"
    text: "Solo Story Mode report on Windows 11 with an Intel i9-14900HX, 64 GB RAM, an RTX 4080 Laptop GPU and DirectX 12. The poster says 'I killed my first doppleganger and the game crashed', that later attempts crashed 'sometimes before any customers and sometimes it lasts longer', and that no shift had been completed. They had already updated the NVIDIA driver, run a Steam file check, disabled the Steam overlay and closed Discord. No replies."
  - tier: "Editorial"
    title: "Synthesis of official statements and dated player reports"
    url: "https://shiftatmidnightwiki.vercel.app/guides/mid-game-crash-black-screen-guide"
    date: "2026-11-26"
    text: "The symptom split, the troubleshooting order, the save-protection warning and the limits section are our synthesis. No source on this page confirms a cause or a repair; the page labels every unconfirmed step as Community or Editorial and does not present it as an official fix."
---

# Shift At Midnight Mid-Game Crash: Dated Reports and Fixes

Shift At Midnight has a documented mid-game crash: players report a permanent black screen or a hard crash during a shift, sometimes one to two minutes in, sometimes after the tutorial or the first doppelganger. The developer acknowledged the reports on 3 August 2026, but no changelog since has named a fix.

This page is deliberately narrow. It covers the crash that happens **during play**, not the launch hang on the Kwalee logo, and not the item and soft-lock bugs that have their own guide. It collects the dated reports, separates what is official from what is player guesswork, and gives an order that protects your save before you start changing settings.

## Quick answer: is this a known problem?

Yes, as a reported fault. The Steam bug forum contains a thread opened on 31 July 2026 that runs through 29 October, a separate co-op thread from October, and a solo report from 11 November. A developer account replied once, on 3 August, saying the issue was being looked into. No announcement names the fault, and no player in those threads reports a confirmed fix.

That combination matters. It means you are not imagining a one-off, but it also means there is no official repair to follow. Anyone presenting a single guaranteed fix for this crash is going beyond what the sources show.

## What the crash looks like

The reports are not all the same event. Match your symptom before you try anything, because a display-level hang and a normal crash-to-desktop need different first steps.

| What players report | Where it was reported | What it suggests |
|---|---|---|
| Screen goes black mid-shift; ESC and the Windows key do nothing; game and voice audio continue | Blackmuffin, 1 August 2026 | A display- or GPU-level hang rather than a clean application exit |
| Crash to desktop during a shift | PewPewMatt, 31 August 2026 | An application crash; timing is the useful clue |
| Crash around one to two minutes into gameplay, every attempt | PewPewMatt, 31 August 2026 | A repeatable early-session fault on that setup |
| Crash right after the tutorial ends, twice in a row | Mr. Thompson, 29 October 2026 | A trigger near the start of the first real shift |
| Crash immediately after killing the first doppelganger, solo | 11 November 2026 report | The fault is not limited to co-op |
| Both host and guest crash; switching who hosts does not help | 6 October 2026 thread | Not a single-player's local save or one bad host |
| Crash later moves from in-game to the startup lobby | 20 October 2026 reply | The failure point can change between sessions |

The black-screen version is the most alarming because the machine still runs. The poster described audio from their partner and the game continuing while the display stayed black and the usual escape keys did nothing. The original poster in that thread describes hard resetting the PC, because the game would not relinquish the display.

The crash-to-desktop version is quieter: the game closes and may leave no message. That version is easier to confuse with a driver problem, which is why the timing and the shift number are worth writing down.

## What the developer has actually said

There is one direct acknowledgement. On 3 August 2026, a developer account posting as hermionekw replied in the black-screen thread: "Thanks for reporting this, we are looking into this issue!" [Official] That is the whole official statement on this specific fault. It does not name a cause, a platform, or a patch.

The day-one announcement from 23 July 2026 shows the team was already tracking a crash-adjacent problem, but a different one. It says: "Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game." That is a post-crash input lock, not a mid-shift black screen. It is useful context because it confirms crashes were on the fix list, but it is not a promise to fix this symptom.

The two later changelogs are generic. The 20 August 2026 "15 CUSTOMERS + BUG FIXES" update and the 1 September 2026 "30 NEW CUSTOMERS + MORE" update both say "Lots of various bug fixes and crash fixes". [Official] Neither names a mid-game crash, a trigger, or a stability change you can point to. The newest changelog in the Steam News feed as of 26 November 2026 is the 1 September post; everything after it is a sale, bundle or award announcement.

Both of those changelogs also repeat the developer's reporting instruction: "If you come across any bugs or crashes, please join the discord and let me know!" That is the channel the developer points players to, alongside the Steam bug subforum.

## Why this is not the launch black screen

The site already has a guide for the [launch black screen and Kwalee-logo hang](/guides/black-screen-stuck-kwalee-logo-guide), and the two faults should not be merged. The launch fault happens before the title screen or immediately after the splash. The fault on this page happens after you are already playing, often minutes into a shift.

The distinction is practical, not academic. The launch guide's strongest community lead is a GPU clock or power limit applied to an overclocked card, and its official advice is to wait ten minutes before assuming a freeze. Neither step fits a crash that interrupts a shift you were already playing. Waiting ten minutes does nothing for a black screen that appears mid-game, and underclocking is not the first thing to try when the game ran fine for several minutes.

This is also not the "can't pick up items" soft-lock, the final-entity damage bug, or the duplicate-customer jam. Those are covered in the [bug fixes and soft-locks guide](/guides/bug-fixes-stuck-items-softlocks). If your game is still running and the problem is an interaction, start there instead.

## What the reports have in common, and what they do not

The common ground is narrow but real. Every detailed report we read is on PC through Steam. The crash happens during a session that had already started, not at launch. Most reports describe no error message, which is why the thread titles focus on the black screen or on "crashing" rather than on a named exception. The hardware ranges from a higher-end desktop to a laptop RTX 4080 with 64 GB of RAM, so a single weak component is not an adequate explanation.

The differences are more important than the similarities:

- The trigger varies. One player crashes one to two minutes in, every time; another crashes after the tutorial; another after the first doppelganger kill; the July thread calls the timing random.
- Co-op is over-represented, but not exclusive. The July original poster says they had "only played co-op", and the October thread is entirely co-op, yet the 11 November report is solo Story Mode.
- Whether both players crash varies. The October thread says the attempt would "crash on us both". The July original poster says their partner did not experience it, which points at the client rather than the session.
- Host swapping did not help the October group. They tried hosting on both sides and still crashed.

The honest conclusion is that these reports may describe more than one fault, and no source proves a shared cause. Treat the label "mid-game crash" as a cluster of symptoms, not a diagnosis.

## Step 0: protect your save before you troubleshoot

Do this first. Shift At Midnight has no manual save. It writes progress at the end of a shift or a major story objective, and the results screen can appear before the file write finishes. Community documentation warns that force-killing the process during a night transition is the documented way to risk a corrupted Story Mode save.

Before you change drivers, delete configuration, or start hard resetting during crashes:

1. Close the game through **Quit to Menu**, not Alt-F4, if the game still responds.
2. Copy the folder `%USERPROFILE%\AppData\LocalLow\Kwalee\ShiftAtMidnight` somewhere safe.
3. If you use Steam Cloud, confirm it is enabled before your next clean exit, so the cloud copy is current.

The path and the autosave behaviour are documented in the [save system and cloud guide](/guides/save-system-and-cloud-guide). Do not delete that folder to "reset" the game while you are troubleshooting a crash. You would be trading a recoverable configuration problem for a lost 13-night run.

## Step 1: write down the pattern

The most useful thing you can do is also the cheapest. Before changing anything, record:

- The shift number and what you were doing when it happened.
- Whether you were solo, host, or guest.
- Whether the screen went black with audio still playing, or the game closed to the desktop.
- Whether ESC, the Windows key, or Task Manager could recover it.
- Your GPU, driver version, and whether anything was overclocked.
- Whether it happens at the same point every time or at random.

This is the information the developer asked for in the July thread, and it is what separates a report someone can act on from "it keeps crashing". A repeatable crash at a fixed story beat is more valuable than ten random ones.

## Step 2: rule out the standard PC causes

The general checklist is worth one pass because it is cheap and because it removes variables. The full sequence is in the [PC performance guide](/guides/pc-performance-guide):

1. Verify the game files in Steam.
2. Install a clean GPU driver. Use the clean-install option, or a driver removal tool if the normal install changes nothing.
3. Disable overlays: Steam, Discord, GeForce Experience, MSI Afterburner and RivaTuner.
4. Try the `-dx11` launch option.
5. Try windowed or borderless mode, and cap the frame rate below your monitor's maximum.
6. Close background tools that hook into the game, including capture and monitoring software.

Two cautions. First, none of these is confirmed to fix this specific crash; they are general stability steps. Second, the 11 November solo reporter had already updated the NVIDIA driver, verified files, disabled the Steam overlay and closed Discord, and still crashed after the first doppelganger. If you match that report, do not keep reinstalling in a loop expecting a different result. Move to the reporting step with your evidence.

## Step 3: test solo versus co-op, and swap the host

This test tells you where the fault lives, even if it does not fix it.

- If the crash follows you into a solo session, it is not caused by the lobby or by another player's connection.
- If only the guest crashes, the problem is client-side for that player; the host's save and session may be fine.
- If both players crash at the same moment, the session itself is failing. The October group tried hosting on both sides and still crashed, so a simple host swap is not a guaranteed workaround.

Run the test with the same shift and the same general activity if you can. A crash that reproduces in both modes is a stronger report than one that only happens in a three-player lobby. If you are on different game versions or beta branches, align them first; mixed builds cause their own join and stability problems, as covered in the [multiplayer FAQ](/guides/multiplayer-faq-guide).

## Step 4: GPU stability and heat, with realistic expectations

The launch black-screen thread contains a community lead about capping the GPU clock or limiting GPU power. That lead belongs to a different symptom, and we did not find a report where it fixed the mid-game crash. If you want to test it anyway, change one setting at a time in the NVIDIA app, AMD Adrenalin, or MSI Afterburner, write down the original values, and restore them afterwards.

The same rule applies to temperature. A laptop that crashes after a few minutes of play may be hitting a thermal or power limit, and the 11 November report used a laptop RTX 4080. That is a reasonable hypothesis, not a confirmed cause. Check your temperatures while playing, clean the vents, and test with the laptop on a hard surface before you conclude that the game is at fault.

Do not apply a permanent underclock and forget it. If the change does not fix the crash, restore the original setting so other games are unaffected.

## Step 5: if the crash repeats at the same point

A crash that happens at the same story beat every time is the most useful kind of report, and it may also be the most avoidable. Try a different order of actions on that shift, avoid the interaction you suspect, and see whether the crash moves. If it does, you have found a trigger worth reporting.

If the crash corrupts or blocks progress, restore the backup you made in Step 0 rather than replaying from a damaged save. The save guide covers which folder to restore and how Steam Cloud interacts with a local restore.

## What not to do

- **Do not delete the save folder** to see whether the crash stops. Back it up first, and only remove files you can identify as configuration.
- **Do not assume a patch fixed it.** No changelog names this fault. If your crashes stop after an update, that is useful to report, but it is not proof that the update targeted it.
- **Do not mix beta branches in a co-op group.** Everyone should be on the same build; the network-issues branch and the default branch are not interchangeable.
- **Do not run registry cleaners or reinstall Windows** on the strength of a forum guess. Nothing in the reports supports that scale of intervention.

## Does the Xbox or Game Pass version have the same crash?

We did not find a verified console report for this specific mid-game crash. Every detailed report on this page is from the Steam/PC build. The game is also on Xbox and PC Game Pass, and the two platforms have separate matchmaking pools, so a PC crash report does not automatically describe the console build.

If you are on Xbox and hit a black screen or a crash during a shift, the honest answer is that we cannot confirm whether it is the same fault. Report it with the same pattern details: shift number, mode, what was on screen, and whether the console stayed on.

## How to report it so it counts

Post in the Steam bug subforum and, if you use it, the official Discord. The developer's own changelog wording points players to Discord for crashes. A report that can be acted on includes:

- **dxdiag**: Windows + R, type `dxdiag`, save all information, attach the text file.
- **The game's player log** from the same launch, if one was generated.
- **The shift and timing**: which night, how long into the shift, and what you were doing.
- **Mode and role**: solo, host, or guest; Story or Endless.
- **The symptom**: black screen with audio, black screen with no signal, or crash to desktop; whether ESC or the Windows key responded.
- **Your setup**: GPU, driver version, overclock status, and whether you played the demo.
- **What you already tried**, so the next person does not repeat it.

Do not only post "same issue" without details. A dated, specific report is what moves a bug from "looking into this" to a fix.

## FAQ

**Is there an official fix for the mid-game crash?**
No. The developer acknowledged the reports on 3 August 2026 and said the issue was being looked into. The August and September changelogs mention generic "crash fixes" but do not name this fault.

**Is the crash caused by co-op?**
Not exclusively. Co-op reports are more common, but the 11 November 2026 report is solo Story Mode. The fault can appear in either mode.

**Will verifying game files fix it?**
Unknown. One solo reporter had already verified files and updated the driver before crashing again. Verification is still worth one pass because it is cheap and rules out a corrupted install.

**Does `-dx11` fix the mid-game black screen?**
No source confirms that it does. `-dx11` is a general workaround for DirectX-related instability, not a documented repair for this crash. It is reasonable to test, but do not treat it as the answer.

**Can I keep playing after a crash?**
Back up the save folder first. The game autosaves at shift boundaries, and force-killing during a transition is the documented risk to the save file. If crashes repeat, stop and report rather than replaying the same corrupted state.

**Is this the same as the Kwalee-logo hang?**
No. The launch hang happens before the title screen; this fault happens during a shift. The [launch black screen guide](/guides/black-screen-stuck-kwalee-logo-guide) covers the earlier symptom.

## What we could not confirm

- The cause of the crash, or whether the black-screen and crash-to-desktop reports share one.
- Whether GPU clocks, power limits, or laptop thermals are involved.
- Whether any patch before or after 1 September 2026 reduced the frequency; no changelog names the fault.
- Whether the Xbox or Game Pass build has the same problem.
- How many players are affected. The forum threads are a visible sample, not a count.

We would rather list those gaps than present a guess as a fix. If you have a repeatable case with a log, the Steam bug subforum and the official Discord are the places to put it.

## Related guides

If the game does not reach the title screen, use the [launch black screen and Kwalee-logo guide](/guides/black-screen-stuck-kwalee-logo-guide). For general stability settings and the crash checklist, see the [PC performance guide](/guides/pc-performance-guide). For save backups and co-op save ownership, the [save system guide](/guides/save-system-and-cloud-guide) is the reference. For stuck interactions rather than crashes, start with [bug fixes and soft-locks](/guides/bug-fixes-stuck-items-softlocks).
