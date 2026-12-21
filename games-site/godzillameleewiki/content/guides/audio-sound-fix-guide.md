---
title: "Godzilla Melee Remastered No Sound Fix & Audio Guide"
description: "Godzilla Melee Remastered audio not working? Why sound cuts out after the intro, the official 11/4 hotfix, the fullscreen workaround, and loud SFX causes."
category: "Guides"
version: "1.0"
updated: "2026-12-21"
date: "2026-12-21"
keywords:
  - "godzilla destroy all monsters melee remastered no sound"
  - "godzilla melee remastered audio not working"
  - "godzilla melee remastered sound not working fix"
  - "godzilla melee remastered audio cutting out"
  - "godzilla melee remastered audio bug"
  - "godzilla melee remastered fullscreen sound fix"
  - "godzilla melee remastered loud sound effects"
related:
  - controller-rebinding-guide
  - beginner-guide
  - faq-content
  - achievements-guide
  - controls-guide
  - online-multiplayer-guide
sources:
  - tier: "Official"
    title: "Steam announcement — 'Hotfix - 11/4/2026'"
    url: "https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294"
    date: "2026-11-04 (published); 2026-12-21 (accessed via Steam News API and the announcement page)"
    text: "Official post-launch hotfix with two bullet points: 'Fixes an issue where the character roster can become fully locked out when save data is corrupted.' and 'Fixes an issue with Steam using the wrong Audio output device.' It mentions no other audio or sound-effect changes."
  - tier: "Official"
    title: "Steam announcement — 'Hotfix - 11/3/2026'"
    url: "https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879"
    date: "2026-11-03 (published); 2026-12-21 (accessed via Steam News API and the announcement page)"
    text: "Official day-one hotfix: 'VSync is now set to 'On' by default.' It contains no audio changes. The Steam News API feed for appid 4251460 checked on 2026-12-21 lists three Community Announcements in total (the October 15, 2026 demo availability post, the 11/3/2026 hotfix and the 11/4/2026 hotfix) and no later announcement after 11/4/2026."
  - tier: "Official"
    title: "Steam store — 'Godzilla: Destroy All Monsters Melee Remastered'"
    url: "https://store.steampowered.com/app/4251460/"
    date: "2026-12-21 (accessed via Steam appdetails API, cc=us, l=english)"
    text: "Official store listing: developed by Pipeworks Studios, published by Atari, released Nov 3, 2026, Windows. The supported languages line marks English with an asterisk for 'languages with full audio support'; French, Italian, German, Spanish - Spain, Japanese, Korean, Simplified Chinese and Traditional Chinese are listed without that asterisk. The store description does not mention audio settings, volume sliders or audio accessibility options."
  - tier: "Official"
    title: "Steam Community — pinned 'How to submit bug reports' (Bug Reporting forum)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563672356459130511/"
    date: "2026-11-02 (posted); 2026-12-21 (accessed)"
    text: "Official pinned guidance asking players to check for existing reports first and add to them, and to include PC specifications, game version/build, what happened, how to reproduce it, screenshots and how often it happens. It asks for one issue per report and for discussion to stay in the report thread."
  - tier: "Community"
    title: "Steam Community — 'Audio not working.' (Bug Reporting; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563676326119082157/"
    date: "2026-12-14 (posted); 2026-12-15 and 2026-12-16 (replies); 2026-12-21 (accessed)"
    text: "Bug-report thread with 2 replies. Poster: 'Game intro has sound but as soon as the main menu appears, it's gone.' Developer carfries (December 15) links a Steam review and replies: 'Playing the game in full screen may resolve the problem for now but we are working on resolving the issue causing this.' Poster replies on December 16: 'I have just tried this now and no. It does not fix the issue for me.'"
  - tier: "Community"
    title: "Steam Community — 'sound error' (Bug Reporting; includes developer replies)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563672611394964803/"
    date: "2026-11-03 (posted); 2026-11-04 to 2026-11-14 (replies); 2026-12-21 (accessed)"
    text: "Bug-report thread with 7 comments. Poster says the game runs fine then goes silent; tried checking files and setting different audio devices. Developer carfries (November 4) asks for device details and 'Are you playing in windowed full screen?' The poster reports playing in full screen mode, sound randomly stopping, and 'Edit: the Hotfix didn't fix it it is still having the issues.' Developer Aleksandar (November 8): 'Thank you for sharing all this info. I have logged it with the development team.' Another player (November 14) describes the same random cuts on an RTX 3060 / i7-10700K / 16 GB system."
  - tier: "Community"
    title: "Steam Community — 'No Sound' (Bug Reporting; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563673245657698859/"
    date: "2026-11-11 (posted); 2026-11-12 and 2026-12-14 (replies); 2026-12-21 (accessed)"
    text: "Bug-report thread: GTX 1060, Windows 10, headphones. Poster says 'The game's opening cinematic and sound effects play fine, but once the game itself starts, there is no sound at all.' Game integrity checked. Developer carfries (November 12): 'Thank you for sharing! We will look into this!' A December 14 reply asks: 'did we ever get a fix for this? i have the same issue'."
  - tier: "Community"
    title: "Steam Community — 'Sound not working' (General Discussions)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563671973816885310/"
    date: "2026-10-28 (posted); 2026-11-11 and 2026-11-26 (replies); 2026-12-21 (accessed)"
    text: "Demo-period thread: intro cutscene plays normally, then all audio disappears at the main menu and stays gone in fights (GTX 1060, Windows, headphones). Poster tried verifying files, Windows Volume Mixer, headphones and laptop speakers, and the -dx11 launch option. A November 11 reply reports the same on a 1060 laptop; a November 26 reply says sound works but music is quieter."
  - tier: "Community"
    title: "Steam Community — 'is anyone not getting sound?' (General Discussions; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/567048404945086022/"
    date: "2026-10-15 (posted); 2026-10-15 to 2026-12-03 (replies); 2026-12-21 (accessed)"
    text: "Thread with 7 replies. Poster: 'no sound or music is playing'. Developer ryanatari (October 15): 'We aren't aware of any audio bug issues but can try to investigate. Would you be able to drop system specs?' One reply says Godzilla's atomic breath and Ghidorah's flying sound are missing; others report the same issue or sound going silent again. A December 3 reply says lowering the resolution fixed it and suspects 4K + HDR + sound on an HDMI cable."
  - tier: "Community"
    title: "Steam Community — 'No audio when I insert a controller' (General Discussions)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/564797531878410282/"
    date: "2026-10-24 (posted); 2026-10-27 (replies); 2026-12-21 (accessed)"
    text: "Demo-period thread: connecting an Xbox 360 controller on PC cuts out audio; removing it restores audio; relaunching with it connected gives no sound. Poster edits that they '(seemingly) fixed it by attaching my controller to a port on the back of my PC, instead of the one on the front top.' A reply suggests Windows may be routing audio through the gamepad and says to press Ctrl+Win+V to check the output device."
  - tier: "Community"
    title: "Steam Community — 'audio bug' (General Discussions)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/567048404945110599/"
    date: "2026-10-15 (posted); 2026-10-15 (reply); 2026-12-21 (accessed)"
    text: "Thread: all game audio mutes when disconnecting and reconnecting an OEM PS4 controller in-game via microUSB. Poster edit: 'it routes to headphone jack and can't be fixed unless relaunched.' A reply says the game is routing audio to the controller and suggests changing the output device."
  - tier: "Community"
    title: "Steam Community — 'Please fix the audio' (Bug Reporting; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563674159937739542/"
    date: "2026-11-24 (posted); 2026-12-01 (reply); 2026-12-21 (accessed)"
    text: "Bug-report thread: 'The mothership has this reverberating warbler that increases in intensity and frequency as the match goes on.' Developer carfries (December 1): 'Hi there! Can you please share the details of the device you are playing on? And does this happen every time? Thank you.'"
  - tier: "Community"
    title: "Steam Community — 'Orga's sound effects are too loud compared to others' (Bug Reporting; includes developer replies)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563673525951771409/"
    date: "2026-11-16 (posted); 2026-11-16 and 2026-11-23 (replies); 2026-12-21 (accessed)"
    text: "Bug-report thread about Orga's roaring and grunting overwhelming other kaiju sound effects. Developer carfries asks for device details (November 16); the poster says they are on the Steam version and that the sound effects are noticeably louder than the others. Developer carfries (November 23): 'Thanks for letting us know, we'll take a look.'"
  - tier: "Community"
    title: "Steam Community — 'Mecha Godzilla Has Volume Spikes' (Bug Reporting; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563672718159381554/"
    date: "2026-11-08 (posted); 2026-11-08 and 2026-11-09 (replies); 2026-12-21 (accessed)"
    text: "Bug-report thread: 'Mecha Godzilla has incredibly loud spikes in volume during things like throws and especially during Rage start.' Developer Aleksandar (November 8) asks for a video to understand whether it is intentional. The poster posts clips on November 9 and says there is a sharp audio spike during Rage start-up; they could not replicate the throw sound spike."
  - tier: "Community"
    title: "Steam Community — 'Game forcing itself to alt-tab lose focus in fullscreen' (Bug Reporting; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563674514368544690/"
    date: "2026-11-24 (posted); 2026-12-01 (reply); 2026-12-21 (accessed)"
    text: "Bug-report thread: after a few seconds the game forces itself to alt-tab and loses focus, with 'all audio cutting out', in exclusive fullscreen. Developer carfries (December 1) asks for Windows version, GPU and driver, monitor setup, build and platform, running overlays, reproduction details and logs, and asks 'Does it still happen in borderless windowed mode?' while suggesting switching to borderless windowed mode, disabling overlays and updating the GPU driver."
  - tier: "Community"
    title: "Steam Community — 'Mechagodzilla Messed Up Animations and Sounds' (Bug Reporting; includes developer reply)"
    url: "https://steamcommunity.com/app/4251460/discussions/1/563673016381610398/"
    date: "2026-11-10 (posted); 2026-11-16 (reply); 2026-12-21 (accessed)"
    text: "Bug-report thread listing wrong sound effects on Showa Mechagodzilla: Jet Sweep uses Godzilla's growl instead of a thruster sound; Double Hammerslam uses Heisei Mechagodzilla's roar; when sent flying he uses Heisei Mechagodzilla's cry. Poster says the Black Mechagodzilla skin is affected too. Developer carfries (November 16): 'Thank you for sharing such a thorough report. I'll share this with the team and they will take a look.'"
  - tier: "Community"
    title: "Steam Community — 'Orga's sound' (General Discussions)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563673016381534788/"
    date: "2026-11-10 (posted); 2026-12-21 (accessed)"
    text: "Thread with 0 replies: whenever the poster wins as Orga, his long roar keeps playing in the outro and piles up into a drawn-out loop."
  - tier: "Community"
    title: "Steam Community — 'Audio Feedback' (General Discussions)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/564797531878762556/"
    date: "2026-10-26 (posted); 2026-12-21 (accessed)"
    text: "Thread with 0 replies: the poster says Gigan makes no sound and does not roar, and that Ghidorah's roar is wrong because the Heisei Ghidorah should have Heisei Ghidorah sounds."
  - tier: "Community"
    title: "Steam Community — 'Japanese Audio and English text' (General Discussions)"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563672718159298338/"
    date: "2026-11-07 (posted); 2026-12-21 (accessed)"
    text: "Thread with 0 replies asking whether Japanese audio with English text or subtitles is possible, praising the Japanese commentator/announcer, and asking if a mod exists."
  - tier: "Community"
    title: "Steam Community review linked by a developer as an audio workaround"
    url: "https://steamcommunity.com/profiles/76561198092493513/recommended/4251460/"
    date: "2026-11-03 (posted and updated); 2026-12-21 (accessed)"
    text: "Steam review posted and updated November 3, 2026: the reviewer reports no sound in the main menu or gameplay, only in the cutscene, and adds an edit: '{issue has been resolved } change the game to full screen mod and it helped'. Developer carfries linked this review in the December 15 reply in the 'Audio not working.' thread."
  - tier: "Editorial"
    text: "The step-by-step order, symptom table, timeline, diagram and guidance are ours, built from the sources above. Official statements are labelled [Official]; player reports and developer replies inside community threads are labelled [Community]; single-player reports and unconfirmed results are labelled [Unconfirmed] and are not presented as official fixes."
---

## Why Is There No Sound in Godzilla Melee Remastered?

Godzilla Melee Remastered "no sound" reports usually describe an audio-routing problem in the PC version. The official November 4, 2026 hotfix fixes Steam using the wrong audio output device, and on December 15 a developer suggested playing in full screen as a temporary workaround while the team investigates. [Official] [Community]

## What Does the Official Fix Cover?

Official notes are short. The Steam News API for appid 4251460, checked December 21, 2026, lists three announcements: the October 15 demo post, "Hotfix - 11/3/2026" ("VSync is now set to 'On' by default.") and "Hotfix - 11/4/2026". The November 4 note lists two fixes: a corrupted-save roster lockout, and "Fixes an issue with Steam using the wrong Audio output device." No later announcement mentions audio or sound. [Official]

Developers say the audio drop is still under investigation. On November 4 a developer asked a "sound error" reporter for device details and whether they played in windowed full screen; on November 8 another wrote: "I have logged it with the development team." On November 12, in "No Sound": "We will look into this!" On December 15, in "Audio not working.", a developer linked a November 3 Steam review ("change the game to full screen mod and it helped") and wrote: "Playing the game in full screen may resolve the problem for now but we are working on resolving the issue causing this." The poster tried full screen on December 16: "It does not fix the issue for me." [Community]

## What the No Sound Bug Looks Like

Players describe several variations, not one failure. The table separates what each thread reports from the official or developer status.

| Symptom | What players report | Official / developer status | Source |
|---|---|---|---|
| Intro cutscene has sound; menu and matches are silent | Oct 28 demo report (GTX 1060) tried file verification, volume mixer, both outputs and -dx11; Nov 11 report repeats it | Developer (Nov 12): "We will look into this!"; developer (Dec 15): try full screen; Dec 16 poster says it did not help | Threads: Oct 28; Nov 11–Dec 14; Dec 14–16 |
| Sound cuts out mid-match, at character select, or when a monster sounds | Nov 3 report (RTX 2060 Super, full screen): intro crackles, menus play briefly, then audio drops | Developer asked details (Nov 4), logged it (Nov 8); poster says the Nov 4 hotfix did not fix it | Thread: "sound error" (Nov 3–14) |
| Atomic breath or Ghidorah's flying sound missing | Reply in the Oct 15 "is anyone not getting sound?" thread | Developer (Oct 15): "We aren't aware of any audio bug issues but can try to investigate." | Thread: Oct 15–Dec 3 |
| Audio mutes or jumps to a headphone jack on controller connect/reconnect | Oct 24 demo thread (Xbox 360 pad); Oct 15 thread (PS4 pad over microUSB) | Check the Windows output device; one moved the pad to a rear USB port; one says only a relaunch restored audio | Threads: Oct 24; Oct 15 |
| Exclusive fullscreen alt-tabs the game and audio cuts out | Nov 24 bug report says it starts after a few seconds | Developer (Dec 1) asked for system info and whether borderless windowed mode changes it | Thread: Nov 24–Dec 1 |
| 4K HDR setup loses sound | Dec 3 reply in the Oct 15 thread | Player says lowering the resolution fixed it | Reply: Dec 3 |

## How to Fix Godzilla Melee Remastered No Sound

Work through these in order.

1. **Install the November 4 hotfix.** It fixes Steam using the wrong audio output device. If sound is still broken, the developers say they are still investigating. [Official]
2. **Check the Windows output device.** Press Ctrl+Win+V or open the taskbar speaker icon and make sure audio is not routed to a controller or headphone jack. [Community]
3. **Try full screen.** The December 15 developer reply says it "may resolve the problem for now" and points to a review where switching helped. One player said on December 16 it did not fix theirs, so treat it as a workaround. [Community] [Unconfirmed]
4. **If the game alt-tabs in exclusive fullscreen, test borderless windowed mode.** The developer asked about it on December 1; no reply confirmed the result. [Unconfirmed]
5. **Change how a controller connects.** The Oct 24 poster "seemingly fixed" the mute by moving the controller to a rear USB port; the Oct 15 reporter said only a relaunch restored audio. [Community]
6. **Do not expect file verification to fix it.** The Oct 28 reporter tried Verify integrity, the volume mixer, both outputs and -dx11 with no luck. [Community]
7. **On a 4K HDR display, test a lower resolution.** One December 3 reply says it restored sound and blamed the HDMI link. [Community] [Unconfirmed]
8. **Report it if nothing works.** Details are below.

## Do Volume Spikes and Loud Sound Effects Have a Fix?

No official patch note mentions volume changes or sound-effect rebalancing as of December 21, 2026; the two hotfixes cover only VSync, saves and the audio output device. Developers replied to several player reports without posting fixes:

- **Orga too loud.** A November 16 bug report says Orga's roaring and grunting "overwhelms the other kaiju's sound effects"; the developer replied (November 23): "Thanks for letting us know, we'll take a look." [Community]
- **Orga's outro loop.** A November 10 thread says his long roar keeps playing after a win and piles into a drawn-out loop; no replies. [Community]
- **Mecha Godzilla volume spikes.** A November 8 bug report describes "incredibly loud spikes in volume during things like throws and especially during Rage start"; the poster later shared clips of a sharp Rage start-up spike but could not replicate the throw spike. [Community]
- **Mothership warbler.** A November 24 bug report calls it "this reverberating warbler that increases in intensity and frequency as the match goes on"; the developer asked for device details (December 1). [Community]
- **Mechagodzilla wrong sound effects.** A November 10 report says Jet Sweep uses Godzilla's growl, Double Hammerslam uses Heisei Mechagodzilla's roar, and his launched cry is Heisei's; the Black skin is affected too. [Community]
- **Ghidorah's roar and Gigan's silence.** An October 26 thread says Gigan makes no sound and Ghidorah's roar sounds wrong; no replies. [Community]

## Is Japanese Audio Available With English Text?

The Steam store language table (December 21, 2026) marks English with an asterisk for "languages with full audio support". French, Italian, German, Spanish - Spain, Japanese, Korean, Simplified Chinese and Traditional Chinese appear without the asterisk, which the store uses to mark full audio support. [Official]

A November 7 post asked for Japanese audio with English text or subtitles, praising the Japanese announcer, and got no replies. No official option or verified mod was found. [Community] [Unconfirmed]

## How to Submit an Audio Bug Report That Helps

The official pinned thread "How to submit bug reports" (November 2, 2026) asks for PC specifications, game version or build, what happened, reproduction steps, screenshots, how often it happens, one issue per report, and adding details to an existing report instead of a duplicate. [Official]

Developers asked for device details and whether you play in windowed full screen (November 4); a video for volume spikes (November 8); whether it happens every time (December 1); and for alt-tab cases, Windows version, GPU and driver, monitor setup, build and platform, overlays, reproduction details, logs, and whether borderless windowed mode reproduces it (December 1). [Community]

Post in the game's Bug Reporting forum.

## Audio Troubleshooting Timeline

- **October 15–28, 2026:** demo launch, first no-sound threads and controller-mute reports; developer says no known audio bug (Oct 15). [Official] [Community]
- **November 3–24:** launch and VSync hotfix; "sound error" report; official hotfix for Steam using the wrong audio output device (reporter says it did not fix the cut-outs); developers log the issue; loud-SFX reports for Orga, Mecha Godzilla, the Mothership and Mechagodzilla. [Official] [Community]
- **December 14–21:** new "Audio not working." report and a fresh "No Sound" reply; developer suggests full screen "for now" and says a fix is in progress; poster says it did not help. Steam News still lists only the October 15, November 3 and November 4 announcements. [Official] [Community]

![Godzilla Melee Remastered no sound troubleshooting flow: update with the November 4 hotfix, check the Windows output device, try full screen as a developer-suggested workaround, then test borderless mode or lower resolution and report the bug with specs and reproduction steps](/images/godzilla-audio-sound-fix-flow.svg)

*Figure: a four-step troubleshooting flow for Godzilla Melee Remastered sound problems, built from official Steam notes and player reports checked December 21, 2026. Original diagram, not game footage.*

## Where to Go Next

For controller setup, see the [controller rebinding guide](/guides/controller-rebinding-guide) and [controls guide](/guides/controls-guide). The [beginner guide](/guides/beginner-guide) covers basics, the [achievements guide](/guides/achievements-guide) covers trophies, the [online multiplayer guide](/guides/online-multiplayer-guide) covers online play, and the [FAQ](/guides/faq-content) covers platforms.
