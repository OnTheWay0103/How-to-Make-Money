---
title: "Shift At Midnight Frame Drops & Slow Items: High FPS Fix"
description: "Dropped items falling in slow motion or FPS drops when hovering? What players report about Shift At Midnight above 60 FPS and the settings that help."
category: "Guides"
version: "1.0"
updated: "2026-12-15"
date: "2026-12-15"
keywords: ["shift at midnight items slow when dropped", "shift at midnight frame drops", "shift at midnight high fps stutter", "shift at midnight 60 fps fix", "shift at midnight hover lag", "shift at midnight high gpu usage", "shift at midnight vsync fix", "shift at midnight stutter fix"]
related:
  - pc-performance-guide
  - bug-fixes-stuck-items-softlocks
  - coop-items-disappearing-guide
  - final-chase-too-hard-guide
  - controller-support-steam-deck-guide
sources:
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-15 (accessed)"
    text: "Store page lists developer Bun Muen, publisher Kwalee, release date 22 Jul 2026, and 'An online co-op detective horror for up to 3 players'. Minimum specs: Windows 10/11 64-bit, Intel Core i5-10400F or equivalent, 8 GB RAM, NVIDIA GeForce GTX 1050 Ti or equivalent, DirectX 11, 3 GB storage. Recommended: Windows 11 64-bit, i5-10400 / Ryzen 7 5800X, 16 GB RAM, GTX 1660 Ti (6GB), DirectX 12. English-language store view showed 'Overwhelmingly Positive' (95% of 6,463 all reviews; 96% of 2,967 recent). The page gives no frame-rate guidance, FPS cap advice, or performance notes."
  - tier: "Official"
    title: "Steam News API — announcements for app 3722330"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-15 (read)"
    text: "37 announcements returned. The newest gameplay changelog is 2026-09-01 ('30 NEW CUSTOMERS + MORE'), which says only 'Lots of various bug fixes and crash fixes'. The 2026-08-20 and 2026-07-29 changelogs use the same generic wording, and 2026-07-23 says 'Various other minor bug fixes'. No announcement in the feed names frame drops, an FPS cap, the interactable outline shader, or dropped-item physics."
  - tier: "Community"
    title: "Steam discussion — 'Are items supposed to slow down and like stutter when they drop them?'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581678423012968861/"
    date: "2026-08-02 to 2026-12-10 (posts); 2026-12-15 (accessed)"
    text: "Original poster cjgonyea2 (2 Aug) asks whether dropped items are meant to show 'a sort of lag or something while theyre falling to the ground'. MrWhitefolks (2 Aug) says 'turning on VSYNC' fixed it on 1.0; TheDoctorGoose (6 Sep) reports dropped boxes and toilet-paper rolls slow and stutter and that toggling Vsync and changing the frame rate from 240 down to 30 'didn't fix anything'; Lem0n_Bre4d (6 Sep) says 'me and my friend have this also and vsync doesn't fix it'; Meh (10 Dec) thinks it happens 'whenever the game runs over 60fps' and suggests disabling Vsync and setting an in-game limit of 60."
  - tier: "Community"
    title: "Steam discussion — 'Huge frame drops about 3/4ths of the time when hovering over anything interactable'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581680664978504939/"
    date: "2026-08-26 to 2026-10-17 (posts); 2026-12-15 (accessed)"
    text: "Original poster (26 Aug, RTX 5070 / 32 GB DDR5 / i5-14600K) reports severe frame drops roughly three-quarters of the time when hovering over interactable objects; changing settings did not help except capping the frame rate at 60, and says the developers were notified around July. JustBenne (2 Sep) reports the same. mucky (10 Oct) suspects the item 'outline shader' is responsible at higher resolutions: 'unplayable at 4k, some issues at 1440p, totally fine at 1080p'. HardLimiter (17 Oct) reports the flamethrower also causes lag spikes, dropping to 15 FPS for several seconds on a 7800X3D and RTX 4070 Ti Super."
  - tier: "Community"
    title: "Steam discussion — '80% GPU USAGE ON A 4090?!'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/582804934666254600/"
    date: "2026-08-08 to 2026-11-30 (posts); 2026-12-15 (accessed)"
    text: "Original poster (8 Aug) asks why the game draws 80% of an RTX 4090. Bonus Crook (8 Aug) suggests locking the framerate because uncapped performance can run hundreds of FPS. The original poster replies (14 Aug) that the frame rate is already capped at 240 yet fans are audible and temperatures rise above typical load. Zohran Mamdani (30 Nov) reports the same issue on an RTX 2060 and says switching from borderless to fullscreen helped somewhat, though usage still fluctuates."
  - tier: "Community"
    title: "Steam discussion — 'Game Suddenly Unplayable?'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581681298840677536/"
    date: "2026-09-04 (posts); 2026-12-15 (accessed)"
    text: "Kristrin (4 Sep) reports 'stuttering and sudden fps downs' after a recent update, saying the game was smooth before and 'It's impossible to play the chase sequence on the last night.' Perish (4 Sep) replies that friends stutter in multiplayer while 'I look fine to them'."
  - tier: "Community"
    title: "VaporLens — Shift At Midnight review sentiment aggregate (app 3722330)"
    url: "https://vaporlens.app/app/3722330/shift_at_midnight"
    date: "last updated 2026-07-23; 2026-12-15 (accessed)"
    text: "Aggregate review analysis (71% positive) counts performance/optimization among the top complaint clusters, including 20 frame-drop mentions reportedly triggered by 'throwing items, moving boxes, and even when simply being near a trash bin', 8 microstutter mentions said to make items vanish or gameplay choppy, and a hardware split where below 8GB VRAM is negative and 12GB+ is positive. The page gives paraphrased counts without individual quotes or dates, so it is used only as weak corroboration."
  - tier: "Editorial"
    title: "Symptom table, setting order and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/frame-drops-slow-items-fps-guide"
    date: "2026-12-15"
    text: "The grouped symptoms, the order of workarounds, the caveats about conflicting player reports, and the FAQ answers are our synthesis of the sources above plus this site's existing performance and item-disappearing pages. They are player-reported workarounds, not developer statements."
---

# Shift At Midnight Frame Drops & Slow Items: High FPS Fix

If dropped items fall in slow motion, hovering an interactable object tanks your frame rate, or your GPU runs hot at high FPS, you are hitting a high-frame-rate performance quirk that players have reported from launch through December 2026. The most common workaround is capping the game at 60 FPS, with a lower resolution as the fallback. [Community]

## What the High-FPS Stutter Looks Like

Players describe several symptoms that seem linked to running fast or drawing outlines at high resolution. No developer announcement confirms a cause, so treat these links as community observation.

| Symptom | Where players report it | Suspected trigger | What helped |
|---|---|---|---|
| Dropped items / boxes / paper rolls slow down and stutter while falling | Thread opened 2 Aug, still active 10 Dec 2026 | Running above 60 FPS; one player says it happens 'whenever the game runs over 60fps' | V-Sync fixed it for one player; both V-Sync and a 60 FPS cap are recommended in the thread |
| Huge frame drops while hovering over anything interactable | Thread opened 26 Aug 2026; replies in Sep and Oct | Item outline shader at 1440p/4K, per one reply | Capping FPS at 60; dropping to 1080p |
| Flamethrower causes lag spikes for a few seconds | Reply 17 Oct 2026 | Heavy effect while firing | None reported |
| High GPU usage, fans and heat on strong cards | Thread opened 8 Aug 2026; replies through 30 Nov | Uncapped or very high frame cap | Locking the frame rate; fullscreen instead of borderless helped one player somewhat |
| Stuttering and sudden FPS drops after a recent update, worst in the last-night chase | Thread 4 Sep 2026 | Update regression suspected | None confirmed |
| Microstutters where items appear to vanish | Review aggregate, last updated 23 Jul 2026 | Low VRAM or heavy item motion | Not specified beyond VRAM observations |

## First Fix: Cap the Game at 60 FPS

The single workaround repeated most often is an in-game 60 FPS limit. The player who opened the hovering thread tested other settings without success, and wrote that capping the frame rate at 60 was the only thing that fixed the drops. [Community] A December reply in the dropped-item thread makes the same point, specifically tying the slow-fall animation to running over 60 FPS.

Do not rely on V-Sync alone as the cap. Reports conflict: one player said turning V-Sync on fixed dropped-item stutter, while two others said V-Sync did not fix it at all, and another said changing the cap from 240 down to 30 still did not resolve it. [Community] Try the in-game frame limiter at 60 first, then test V-Sync on and off, because the result clearly varies by machine.

## Second Fix: Lower Resolution If Hovering Still Stutters

If the drops happen specifically when your crosshair touches an interactable object, resolution matters more than quality presets. One reply blames the item outline shader and reports the game was unplayable at 4K, still problematic at 1440p, and fine at 1080p. [Community] That is one player's diagnosis, not a confirmed cause, but it is consistent with the earlier thread where changing graphics settings did not help until the frame rate was capped.

For most players the practical order is:

1. **Cap at 60 FPS in the game menu.** Keep V-Sync off while testing, then test it on separately.
2. **Drop from 4K or 1440p to 1080p** if hovering over interactables still causes drops.
3. **Switch between fullscreen and borderless.** One RTX 2060 player said fullscreen helped somewhat, though GPU usage still fluctuated.
4. **Watch the flamethrower and other heavy effects.** A separate report saw spikes down to 15 FPS for several seconds while firing on a high-end CPU and GPU pair.
5. **Keep VRAM headroom in mind.** The official recommended GPU is a GTX 1660 Ti with 6 GB of VRAM, while a review aggregate links below 8 GB VRAM with stutter and vanishes and 12 GB+ with smoother play. [Official][Community]

## Why Your GPU Spikes Even on a Strong Card

A player with an RTX 4090 reported 80% GPU usage and audible fans even with the frame rate capped at 240 FPS. Replies suggested locking the frame rate lower, since uncapped performance can reach hundreds of FPS and draw needless power; one reply also noted that high-end 4-series cards may report misleading usage at low clocks. [Community] If your aim is only to stop the stutter and heat, a 60 FPS cap solves both the high-FPS item-slowdown reports and the power draw at the same time.

No source here shows that overclocking helps. If you are chasing crashes, black screens or lobby errors instead of frame drops, use the broader [PC Issues Fix guide](/guides/pc-performance-guide). That guide recommends V-Sync off with a cap just below your refresh rate; for the high-FPS and hovering symptoms here, player reports point to a flat 60 FPS cap instead. [Community]

## Does the Latest Patch Fix It?

No official changelog mentions this issue. The most recent gameplay update in the Steam news feed is 1 September 2026 ("30 NEW CUSTOMERS + MORE"), whose performance line is only "Lots of various bug fixes and crash fixes." The August and July changelogs use similar generic wording. [Official] Players in early September still reported stuttering and sudden FPS drops after the recent update, and a new thread about dropped-item stutter was still active in December.

There is also no developer reply in any of the threads cited here. Whether the outline shader is truly the trigger, or whether one of the generic "bug fixes" changed anything silently, is **[Unconfirmed]**. If the 60 FPS cap works for you, keep it until an official note says otherwise.

## Does This Fix the Last-Night Chase?

Partly. Players have linked stuttering to the final chase sequence, and one wrote that the chase was impossible because of sudden FPS drops after an update. Lowering the resolution and capping at 60 before starting Shift 13 is the safest setup. If your problem is the sequence design rather than frame rate, the [Final Chase guide](/guides/final-chase-too-hard-guide) covers the encounter itself.

## Is It a Bug or a Feature?

It is not documented as a feature. The official store page and changelogs say nothing about items falling in slow motion or about an FPS-dependent physics effect. The falling-item slow motion looks like an engine side effect above 60 FPS, which is why capping the frame rate is the most consistent workaround in player reports. [Community]

Separately, the game has documented issues with items disappearing in co-op or during entity phases. Those are a different bug from the visual slow-motion stutter; see the [Co-op Items Disappearing guide](/guides/coop-items-disappearing-guide) and the [Bug Fixes & Softlocks guide](/guides/bug-fixes-stuck-items-softlocks) before assuming a stutter ate your key item.

## FAQ

### Why do dropped items move in slow motion in Shift At Midnight?

Players report it happens when the game runs above 60 FPS, with dropped boxes and paper rolls stuttering as they fall. A 60 FPS cap or V-Sync fixed it for some players but not all. [Community]

### Why do my FPS drop when I look at an interactable?

One player attributes the drops to the object highlight or outline shader at high resolution, reporting it is fine at 1080p and worse at 1440p and 4K. Capping at 60 FPS also helped. [Community]

### Does V-Sync fix the stutter?

Reports conflict. One player says turning V-Sync on fixed dropped-item stutter; others say it did not, and one says changing the cap from 240 to 30 still did not help. Test the 60 FPS limiter first. [Community]

### Is 80% GPU usage on a high-end card normal?

It is not explained by the developer. Players see high usage and fans at a 240 FPS cap; replies suggest locking the frame rate. The game is listed as an indie sim with modest recommended specs, so a 60 FPS cap is the simple test. [Official][Community]

### Will a future patch fix the high-FPS stutter?

No official post mentions it as of 15 December 2026. The latest changelogs only say "various bug fixes and crash fixes". Until a developer note addresses it, treat 60 FPS as the stable setting. [Official]

## Bottom Line

The high-FPS problems in Shift At Midnight all respond to the same first step: cap the game at 60 FPS. If hovering over objects still stutters, lower the resolution from 4K or 1440p to 1080p, then try fullscreen. V-Sync results vary by system, and the outline shader cause remains a community theory rather than a confirmed developer statement. For crashes and connection problems, see the [PC Issues Fix guide](/guides/pc-performance-guide); for the ending run itself, see the [Final Chase guide](/guides/final-chase-too-hard-guide).
