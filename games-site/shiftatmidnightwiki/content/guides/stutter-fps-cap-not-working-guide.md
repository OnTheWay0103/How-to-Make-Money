---
title: "Shift At Midnight Stutter: When a 60 FPS Cap Won't Fix It"
description: "Shift At Midnight stutter that survives a 60 FPS cap and V-Sync off? What Dec 2026 players reported, the fixes beyond the cap, and how to report it."
category: "Guides"
version: "1.0"
updated: "2026-12-24"
date: "2026-12-24"
keywords:
  - "shift at midnight stutter"
  - "shift at midnight stutter fix"
  - "shift at midnight stuttering not fixed"
  - "shift at midnight fps cap not working"
  - "shift at midnight constant stuttering"
  - "shift at midnight stutter high end pc"
  - "shift at midnight 60 fps cap"
  - "shift at midnight micro stutter"
related:
  - frame-drops-slow-items-fps-guide
  - pc-performance-guide
  - controller-support-steam-deck-guide
  - bug-fixes-stuck-items-softlocks
  - update-1-2-relaxed-hardcore-endless-guide
  - patch-notes-history
sources:
  - tier: "Official"
    title: "Steam announcement — 'MAJOR UPDATE 1.2' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1851729137134092"
    date: "2026-12-15 (published); 2026-12-24 (rechecked via Steam News API)"
    text: "Developer Bun Muen's Update 1.2 post is the newest gameplay changelog. Its only performance-related line is 'Many bug fixes and optimizations'. It names no stutter, frame-rate or FPS-cap fix. It closes: 'If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!' and links discord.com/invite/shiftatmidnight."
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330 (39 items)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-24 (read; 39 items)"
    text: "All 39 announcements were scanned on 24 December 2026. 'stutter' and 'frame rate' and 'fps' appear 0 times. 'optimizations' appears once, in Update 1.2 (15 December 2026). Earlier changelogs (1 September 2026 '30 NEW CUSTOMERS + MORE', 20 August 2026 '15 CUSTOMERS + BUG FIXES', 29 July 2026 'BALANCING + BUG FIXES') list only generic lines such as 'Lots of various bug fixes and crash fixes'. The newest item is 'STEAM AWARDS FINALIST' (17 December 2026)."
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-24 (accessed)"
    text: "Store page lists developer Bun Muen, publisher Kwalee, release date 22 July 2026, and 'An online co-op detective horror for up to 3 players'. Its official feature list includes 'Story Mode with 13 Randomly Generated Shifts', 'Gas Station Management', 'Character customisation' and 'Endless Mode (BETA)'. It does not mention stutter, micro-stutter, an FPS cap or any performance workaround."
  - tier: "Community"
    title: "Steam discussion — 'Constant Stuttering no matter what i do' (Bugs sub-forum)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743820933934976586/"
    date: "2026-12-22 (posted); 2026-12-24 (accessed)"
    text: "Bloody Bubba (22 December 2026, 1:08 pm): 'changing the FPS to 60, turning off VSynch, nothing fixes it. if refund the game if it wasn't for steam being crabby about refunding games often, but it seems like everything is junk lately.' The poster adds 'i had high hopes for this since i loved the Demo \"Which the demo had NO issues btw\"'. Zero replies; no developer response shown."
  - tier: "Community"
    title: "Steam discussion — 'game stutters like crazy on high end pc' (General Discussions)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743820496266684518/"
    date: "2026-12-17 (posted, up to 2026-12-22 posts); 2026-12-24 (accessed)"
    text: "ShatteredPumpkin (17 December 2026, 3:00 pm): 'game stutters like crazy on high end pc'. In the replies: Judge Bredd — 'its badly optimized, very poorly. I get frequent as 10 crashes a playsession and then just give up. Notice how bare bones the graphics settings are?' and Bloody Bubba — 'Same here. i guess i got what you call a \"High end PC\" and it sutters constantly. so much so i dont even wanna play it anymore.' Another reply (HURTN4ASQUIRTN) says the game 'Runs perfectly fine on my 2 year old PC on 1440p', so reports are not universal. Nine replies."
  - tier: "Community"
    title: "Steam discussion — 'Stutter/Physics Issues at FPS Higher than 60'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743820756921803275/"
    date: "2026-12-21 (posted; edited 1:47 pm); 2026-12-24 (accessed)"
    text: "cautr (21 December 2026, 11:38 am): 'At FPS higher than 60, the game will stutter every time I hover over an interactable object (so when you get the white outlining and E prompt) as well as items start to \"stutter\" to the ground when thrown or dumped by the truck. The issue disappears when FPS is capped to 60. VSync or Fullscreen/Borderless does not help fix this. Would be nice if this could be resolved in an update.' One reply (Bloody Bubba) says a 60 FPS cap down to 30 did not help them."
  - tier: "Community"
    title: "Steam discussion — 'FPS drops' (Bugs sub-forum, developer-badged reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394715310/"
    date: "2026-07-22 (posted, replies 23 July 2026 to 11 October 2026); 2026-12-24 (accessed)"
    text: "Starving11 (22 July 2026, 9:04 pm): 'I've encountered a weird bug where the FPS drops to 40-30 FPS or lower, when looking at objects you can interact with. e.g. customers, trash bags, mops, computers, etc.' A reply carrying Steam's [developer] badge (account sarahmkwalee) answers: 'Hi there, please may you let us know your PC specs? We can log this to be looked in to!' Later replies: 'I had this same issue and was only able to get around it by lowering the game resolution to 1080p. Seems like the outline shader doesn't perform well at higher resolutions.' and 'it's only items that I throw that suddenly drop to 12-15 fps.' Thread lists 4 replies; no fix from the developer is posted in it."
  - tier: "Community"
    title: "Steam discussion — 'Huge frame drops about 3/4ths of the time when hovering over anything interactable'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581680664978504939/"
    date: "2026-08-26 (posted, replies through 17 October 2026); 2026-12-24 (accessed)"
    text: "Posted 26 August 2026 by a player with an RTX 5070, 32 GB DDR5 and an i5-14600K: 'Tried various settings changes in order to fix but to no avail. That is, besides reducing my fps to 60, but I'd rather not do that.' A reply: 'I think the outline shader on items causes huge performance issues on higher resolutions. It made the game unplayable at 4k. Still had some issues with it at 1440p, but totally fine at 1080p.' Another: 'flamethrower causes lag spikes too. Drop to 15 for few seconds. 7800x3d and 4070 ti super'. 3 replies."
  - tier: "Community"
    title: "Steam discussion — 'Are items supposed to slow down and like stutter when you drop them?'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581678423012968861/"
    date: "2026-08-02 (posted, latest reply 18 December 2026); 2026-12-24 (accessed)"
    text: "cjgonyea2 asks about lag 'while theyre falling to the ground'. One reply says turning on VSync fixed it; another (6 September 2026) says VSync on and off and frame-rate changes 'didn't fix anything'; a 10 December 2026 reply says: 'This seems to happen whenever the game runs over 60fps... You can set the framerate by disabling Vsync and setting the target framerate to 60 in-game.' Five replies."
  - tier: "Community"
    title: "Steam discussion — 'Refund Request - Multiplayer crashes constantly + single-player stuttering, playtime exactly 2h'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/564796840407632325/"
    date: "2026-10-17 (posted); 2026-12-24 (accessed)"
    text: "A player reports multiplayer crashes and adds: 'Additionally, single-player mode also experiences noticeable stuttering and FPS drops.' The poster lists troubleshooting already tried, including verifying files and a network beta branch. Zero replies."
  - tier: "Editorial"
    title: "Triage table, settings order and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/stutter-fps-cap-not-working-guide"
    date: "2026-12-24"
    text: "The symptom table, the order of things to try, the caveats about conflicting player reports and the FAQ answers are our synthesis of the official sources and Steam Discussions threads above, plus this site's existing performance pages. They are player-reported workarounds, not developer statements; everything unconfirmed is labelled [Community] or [Unconfirmed]."
---

# Shift At Midnight Stutter: When a 60 FPS Cap Won't Fix It

If Shift At Midnight stutters after you cap it at 60 FPS and turn V-Sync off, you are not alone: players reported that exact combo on 22 December 2026. The cap still helps the hover and dropped-item stutter most people hit, but for general stutter on a strong PC it is not a fix.

![Triage flow for Shift At Midnight stutter: check whether it is tied to hovering, cap at 60 FPS, then drop resolution, test V-Sync and fullscreen, and report it](/images/stutter-fps-cap-guide-flow.svg)

*Figure 1. What to try in order when a 60 FPS cap did not stop the stutter. [Editorial] Built from Steam Discussions reports, December 2026.*

## What Players Are Reporting in Late December 2026

The most recent complaint is blunt. On 22 December 2026 a player posted "Constant Stuttering no matter what i do" and wrote: "changing the FPS to 60, turning off VSynch, nothing fixes it." [Community] The same poster says the demo had "NO issues btw" and asks whether it is an online problem even though they play solo. The thread has zero replies and no developer response.

Five days earlier, a 17 December thread titled "game stutters like crazy on high end pc" collected nine replies. [Community] Two posters describe constant stutter on hardware they call high-end: the author, and a reply saying "Same here. i guess i got what you call a \"High end PC\" and it sutters constantly." Another reply says "its badly optimized, very poorly" and mentions crashes; one more says the game "Runs perfectly fine on my 2 year old PC on 1440p", so it is not universal. [Community]

This is the same symptom cluster reported since launch, just louder after Update 1.2 (15 December 2026). [Community]

## Is a 60 FPS Cap Still the First Thing to Try?

Yes — but only for two specific symptoms, and only as a workaround. The 60 FPS limit is the single workaround that different players independently say removed the stutter when the game was running above 60. [Community]

- **Hovering an interactable.** A 21 December 2026 poster wrote that "At FPS higher than 60, the game will stutter every time I hover over an interactable object" and that "The issue disappears when FPS is capped to 60." [Community] An August thread describes the same drops while hovering (customers, trash bags, mops, computers) and says only capping at 60 fixed it for that player. [Community]
- **Dropped items falling in slow motion.** A reply in the 2 August dropped-item thread says: "This seems to happen whenever the game runs over 60fps" and suggests disabling V-Sync and setting the in-game target framerate to 60. [Community]

So if the game stutters only when your crosshair lands on something you can interact with, or only when items fall, capping at 60 is still the first move. The [Frame Drops & Slow Items guide](/guides/frame-drops-slow-items-fps-guide) covers those two symptoms in detail.

## When the 60 FPS Cap Does Not Work

Two situations show up in the December threads where the cap and V-Sync changes failed.

First, **constant general stutter** rather than hover-tied drops. The 22 December poster turned V-Sync off and set the game to 60 and it made no difference; a reply to the 21 December thread says they tried a 60 FPS cap and even went "down to 30 and it hasn't done anything." [Community] That points away from a simple frame-rate cap and toward something else on those machines.

Second, **hardware that should not be struggling**. The 17 December thread is from a "high end pc" owner; the August hover thread was opened by someone with an RTX 5070, 32 GB of DDR5 and a Core i5-14600K who said they did not think it was a hardware bottleneck. [Community] When strong hardware stutters anyway, a cap is the wrong lever to pull first.

## What Else to Try, in Order

The community reports suggest a small set of things that helped some players beyond the cap. None is an official fix, and results vary by machine. [Community]

| Step | What to do | Who reported it helping | Caveat |
|---|---|---|---|
| 1 | Cap at 60 FPS in the in-game menu, V-Sync off while testing | Hover and dropped-item stutter (multiple threads, Aug–Dec 2026) | Did not fix general stutter on two Dec 2026 threads [Community] |
| 2 | Drop resolution: 4K or 1440p → 1080p | A player in the Bugs "FPS drops" thread; a reply in the Aug hover thread | Blamed on the item outline shader; one player's diagnosis [Community] |
| 3 | Try Fullscreen instead of Borderless | Suggested in the 21 Dec thread; one RTX 2060 player said fullscreen helped somewhat | Not a fix for the above-60 hover stutter per the 21 Dec poster [Community] |
| 4 | Test V-Sync both on and off | One Aug reply said turning V-Sync on fixed dropped-item stutter | Two Sep replies and the Dec posters say it did nothing [Community] |
| 5 | Watch heavy effects (flamethrower, thrown items) | A reply: flamethrower spikes "Drop to 15 for few seconds"; another: thrown items drop to 12–15 fps | No workaround reported beyond avoiding/expecting the spike [Community] |

The resolution step is the one with the most specific explanation attached: "the outline shader on items causes huge performance issues on higher resolutions. It made the game unplayable at 4k. Still had some issues with it at 1440p, but totally fine at 1080p." [Community] Another reply in the Bugs thread independently landed on the same 1080p workaround. Treat the outline-shader cause as a community theory, not a confirmed one — it also predates Update 1.2.

## Does Update 1.2 Fix the Stutter?

No official source says so. The 15 December 2026 "MAJOR UPDATE 1.2" post lists its content changes and then one generic line: "Many bug fixes and optimizations." [Official] It does not name stutter, a frame-rate cap, the outline shader or dropped-item physics.

The whole Steam announcement feed (39 posts) contains no mention of "stutter", "frame rate" or "fps". [Official] Earlier changelogs (1 September, 20 August, 29 July 2026) use similar "Lots of various bug fixes and crash fixes" wording. [Official] There is no patch note promising a fix and no confirmed date for one. [Unconfirmed]

## Has the Developer Acknowledged the Hover Stutter?

Partly. In the Bugs sub-forum thread "FPS drops" (opened 22 July 2026), a reply carrying Steam's developer badge asks the poster for their PC specs and says: "We can log this to be looked in to!" [Community note: developer-badged reply, quoted from the thread.] No fix is posted there, and the newer December threads have no developer reply yet.

To help a report land, include your system details — the same developer reply asked for exactly that, and a later poster answered with a full OS and GPU list. [Community]

## How to Report the Stutter

1. **Check your cap setting first.** Open the in-game menu and confirm the frame-rate limit is actually at 60; the 2 August thread describes the exact toggle (V-Sync off, target framerate set in-game). [Community]
2. **Post in the Steam Bugs sub-forum.** The developer's pinned guidance asks for bugs and crashes there. [Community]
3. **Include specs and what you tried.** OS, CPU, GPU, RAM, resolution, and whether you tested 60 FPS, 1080p, V-Sync on/off and Fullscreen/Borderless. [Editorial]
4. **Join the official Discord.** The 1.2 post asks players to report bugs and crashes there. [Official]
5. **Attach a clip if you can.** The pinned bug-report template asks for "Any images or videos to support". [Community]

## Is It a Bug or Just the Game?

It is not documented as a feature. The store page and all 39 announcements say nothing about micro-stutter, the interactable outline or dropped-item physics at certain frame rates, so the general reading is that it is a problem players are working around, not an intended mechanic. [Official] [Editorial] Because the developer has said only "We can log this to be looked in to!" and "Many bug fixes and optimizations", treat the stutter as open and unresolved as of 24 December 2026. [Unconfirmed]

For crashes, black screens or lobby failures instead of frame-rate stutter, use the broader [PC Issues Fix guide](/guides/pc-performance-guide). For the co-op side, the [Multiplayer FAQ](/guides/multiplayer-faq-guide) covers player counts and joins, and the [Steam Deck guide](/guides/controller-support-steam-deck-guide) covers controller and Deck setup.

## FAQ

### Why is my FPS capped at 60 in Shift At Midnight?

Check the in-game frame-rate limit. Players describe a 60 FPS limit as the setting that removes hover and dropped-item stutter. The 60 figure comes from community reports, not a developer note. [Community]

### I capped it at 60 and it still stutters — why?

Two December 2026 posters said a 60 FPS cap and V-Sync changes did nothing. Their threads point to general stutter on strong PCs rather than the hover-tied kind. [Community] There is no official explanation. [Unconfirmed]

### Does V-Sync fix the stutter?

Reports conflict. One August reply said turning V-Sync on fixed dropped-item stutter; two September replies and the 21–22 December posters said it did not help. [Community] Test the in-game 60 FPS limiter separately from V-Sync.

### Will lowering resolution help?

Two players said dropping to 1080p fixed hover drops that were "unplayable at 4k" and "still had some issues with it at 1440p". [Community] It is a workaround, not a confirmed fix.

### Did Update 1.2 fix the stutter?

It does not say so. Update 1.2 (15 December 2026) lists only "Many bug fixes and optimizations" and names no stutter fix; no announcement mentions stutter or FPS. [Official]

### How do I report the stutter to the developer?

Post in the Steam Bugs sub-forum with your specs and what you tested, or use the official Discord as the 1.2 post asks. [Official] [Community]

## Bottom Line

Capping at 60 FPS still fixes the hover and dropped-item stutter most people report. [Community] But if the game stutters constantly on a strong PC and a 60 cap plus V-Sync off has not helped, you are in the group reported on 22 December 2026, and no official patch or note addresses it yet. [Community] [Official] Try 1080p and Fullscreen, test V-Sync both ways, and report it with your specs so it can be logged. [Editorial]
