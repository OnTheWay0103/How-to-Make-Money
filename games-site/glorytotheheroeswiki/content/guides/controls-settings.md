---
title: "Glory To The Heroes Controls & Best Settings Guide"
description: "Glory To The Heroes controls and best settings: keybinds, FPV drone controllers, Immersive camera, ADS sensitivity, graphics options and performance tips."
category: "Settings"
version: "Early Access 0.2.75"
updated: "2026-12-21"
keywords:
  - glory to the heroes controls
  - glory to the heroes settings
  - glory to the heroes best settings
  - glory to the heroes graphics settings
  - glory to the heroes drone controls
  - glory to the heroes controller support
  - glory to the heroes fps
related:
  - beginner-guide
  - weapons-gear
  - release-date-platforms
  - game-modes
  - maps-guide
sources:
  - tier: "Official"
    title: "Steam News - Complete FAQ & Roadmap (Oct 4, 2026)"
    url: "https://store.steampowered.com/news/app/2239670/view/1845383656391441"
    date: "2026-12-21"
    text: "The game does not have full controller support and we recommend playing with a mouse and keyboard; gamepads and remote controllers (FPV / drone RC) are supported only for controlling FPV drones; operating an FPV drone involves the drone, a transmitter and goggles."
  - tier: "Official"
    title: "Steam News - Patch 0.1.3 (Oct 14, 2026)"
    url: "https://store.steampowered.com/news/app/2239670/view/1846651706673401"
    date: "2026-12-21"
    text: "Rebinding onto an occupied key moves the key off the previous action; vehicle throttle, brake, steering and reload follow rebound controls; added rebindable vehicle parking-brake, magazine inspection and hip-pose switching; added Toggle / Hold ADS selection; added independent normal ADS mouse sensitivity for iron sights and non-magnified sights; Alt + Wheel scope magnification remains available."
  - tier: "Official"
    title: "Steam News - Patch 0.2.0 (Nov 16, 2026)"
    url: "https://store.steampowered.com/news/app/2239670/view/1849458702690944"
    date: "2026-12-21"
    text: "New Immersive camera mode (eye-based view) is on by default and existing saves are switched once; switch back to the standard camera in Settings > Gameplay; new Hide HUD switch in Settings > Gameplay."
  - tier: "Official"
    title: "Steam News - Patch 0.2.7 (Dec 17, 2026)"
    url: "https://store.steampowered.com/news/app/2239670/view/1852363463732844"
    date: "2026-12-21"
    text: "Engine upgrade to Unreal Engine 6; Low and Medium global illumination use Lumen Lite; new Displacement Shadows option under Tessellation is on from High preset up; foliage stability pass on DLSS, FSR, XeSS, NIS and TSR; controller and FPV radio transmitter input moved to a newer input library; sight zeroing in 50 m steps."
  - tier: "Official"
    title: "Steam News - Patch 0.2.75 (Dec 20, 2026)"
    url: "https://store.steampowered.com/news/app/2239670/view/1852363463744693"
    date: "2026-12-21"
    text: "Added Voxel Foliage Quality setting with XHIGH, Epic and Cinematic choices; Lumen Lite improved on Low and Medium; 2D tactical map and deployment view use new top-down views with a lettered grid and clearer labels."
  - tier: "Community"
    title: "Steam user review - Glory To The Heroes (Dec 21, 2026 snapshot)"
    url: "https://steamcommunity.com/app/2239670/reviews/?browsefilter=toprated&l=english"
    date: "2026-12-21"
    text: "One reviewer reports 380-500 FPS on a newer setup at 2560x1440 with DLSS, frame generation and ultra settings (single self-reported figure, not independently verified); other reviewers say the UI became easier to read after updates; discussion threads mention 4K map text being too small and missing a compass."
---

# Glory To The Heroes Controls & Best Settings Guide

Glory To The Heroes is built around mouse and keyboard; gamepads and RC transmitters are supported for FPV drones rather than full infantry control. Below are the keybinds and settings confirmed in official patch notes, followed by an editorial starting point for graphics and gameplay options on Early Access 0.2.75.

## Controls: Mouse and Keyboard First

The official FAQ is direct: the game does not have full controller support, the developers recommend a mouse and keyboard, and gamepads and remote controllers are supported only for controlling FPV drones (Official, Steam FAQ, Oct 4, 2026). Steam's feature list does not include a Full controller support category either.

The full default keyboard layout is not published as a single official document, so treat any complete keybind table you see elsewhere as [Unconfirmed] unless it matches your in-game Settings menu. Several defaults are confirmed in patch notes, however:

| Action | Default or official note | Source |
|---|---|---|
| Treat / inspect another player | Press F on any living character, hold to inspect injuries, pick an injury, then use one of your own medical items | Steam patch 0.1.8 |
| Squad / team text chat | Quick commands on the / and ' keys | Steam patch 0.2.3 |
| Loot / move items | Ctrl+Click looting is referenced in inventory fixes | Steam patches 0.1.5, 0.1.55 |
| Scope magnification | Alt + Wheel scope magnification | Steam patch 0.1.3 |
| Aim down sights / focus zoom | Aim button; with Toggle/Hold ADS setting, tapping toggles focus zoom | Steam patch 0.1.3 |
| Quickslots | Quick slots 4/5/6 exist and are rebindable | Steam patch 0.1.25 |
| Vehicle controls | Throttle, brake, steering, reload and parking brake are rebindable | Steam patch 0.1.3 |

Patch 0.1.3 improved rebinding: assigning an occupied key now moves the previous action to another key instead of leaving a conflict. It also added rebindable actions for the vehicle parking brake, magazine inspection and hip-pose switching, plus separate ADS sensitivity for iron sights and non-magnified optics. Patch 0.2.3 made scope magnification and reticle brightness rebindable, and patch 0.2.75 reworked the tactical map as a top-down view built from the 3D maps with a lettered grid and clearer labels.

## Drone Controls and FPV Transmitters

FPV drones use their own control path. Operating one involves the drone, a transmitter and goggles, and the control link and battery life limit flight time (Official, Steam FAQ). Patch 0.1.8 fixed inverted gamepad drone pitch and added automatic detection of unbranded radios and DJI FPV remotes. Patch 0.2.3 fixed FPV stick input when gamepads were connected, and patch 0.2.7 moved controller and FPV radio transmitter input to a newer input library.

Remember the trade-off: while you pilot, your soldier remains physically present on the battlefield and vulnerable. Find cover and coordinate with your squad before launching a sortie (Official, Steam FAQ). Our [beginner guide](/guides/beginner-guide) covers how to spot and counter drones.

![Diagram grouping Glory To The Heroes settings into Gameplay, Controls, Graphics, and Audio/Interface](/images/settings-panel.svg)

*Figure: map of settings and values confirmed in official patch notes through 0.2.75. Settings labels in your build may be worded slightly differently.*

## Gameplay Settings Worth Checking First

The most consequential change in patch 0.2.0 was the Immersive camera. It is an eye-based view enabled by default, and existing saves were switched once. You can switch back to the standard camera in Settings > Gameplay if it does not suit you. The same patch added a Hide HUD switch in Settings > Gameplay for players who want a cleaner screen.

| Setting | Options / values confirmed | Patch | Source |
|---|---|---|---|
| Camera mode | Immersive camera (eye-based, default on) or standard camera | 0.2.0 | Steam patch 0.2.0 |
| Hide HUD | On / off toggle | 0.2.0 | Steam patch 0.2.0 |
| Camera motion | 0-100%, default 100%; scales run/sprint shake and immersive head rotation | 0.2.5 | Steam patch 0.2.5 |
| ADS behavior | Toggle / Hold ADS | 0.1.3 | Steam patch 0.1.3 |
| Normal ADS sensitivity | Independent sensitivity for iron sights and non-magnified sights | 0.1.3 | Steam patch 0.1.3 |
| Field of view | Default FOV is 100 | 0.1.2 | Steam patch 0.1.2 |
| HUD scale | Setting made functional | 0.1.2 | Steam patch 0.1.2 |
| Mouse look | Invert X and invert Y options | 0.1.25 | Steam patch 0.1.25 |
| Frame rate | Custom FPS limit setting | 0.2.3 | Steam patch 0.2.3 |

If the eye-based camera makes you feel motion sick, switch to the standard camera and lower Camera motion first. If you are learning the maps, keep the HUD on; the hidden-HUD mode is more useful once you know the layout. For aiming, many players prefer Hold ADS with focus zoom on a separate tap, but that is personal preference rather than an official recommendation. The important official fact is that the separate sensitivity slider only applies to iron sights and non-magnified sights, while magnified optics follow their own scope behavior; patch 0.2.3 also notes that LPVO scopes with lowest power 1.5x or less zoom smoothly and their FFP reticle and ADS sensitivity follow the zoom.

## Graphics Settings and Performance Options

Patch 0.2.7 moved the game onto a fork of Unreal Engine 6, from an earlier fork of Unreal Engine 5.5, and reworked global illumination, foliage and upscalers. The confirmed graphics controls are:

| Setting | What is confirmed | Patch | Source |
|---|---|---|---|
| Quality presets | Low and Medium use Lumen Lite; Medium no longer uses the old light-volume method | 0.2.7 | Steam patch 0.2.7 |
| Voxel Foliage Quality | XHIGH, Epic, Cinematic choices for voxelized vegetation | 0.2.75 | Steam patch 0.2.75 |
| Displacement Shadows | Under Tessellation; on from High preset up and off below | 0.2.7 | Steam patch 0.2.7 |
| Upscalers | DLSS, FSR, XeSS, NIS, TSR plugins updated for the new engine | 0.2.7 | Steam patch 0.2.7 |
| Frame generation | Fixes for FSR HUD rendering, DLSS startup and Intel XeSS Frame Generation | 0.2.75 | Steam patch 0.2.75 |
| Reflections and textures | Reflection settings support Auto and follow quality tier; texture streaming budgets follow quality tier and VRAM | 0.1.1 | Steam patch 0.1.1 |
| Shader preparation | Shader preparation starts after the first rendered frame and waits for work to finish before reporting completion | 0.2.75 | Steam patch 0.2.75 |

One community reviewer reports 380-500 FPS at 2560×1440 on a newer PC using DLSS, frame generation and ultra settings (Community, Steam review, Dec 21, 2026). That is a single self-reported result, not a benchmark, and the same reviewer says maps, squad play and objectives still need work. Use it as a vague upper-range anecdote only, not a hardware target.

## An Editorial Starting Point for Best Settings

The table below is editorial advice built from the options above, not an official preset list. Exact frame-rate impact depends on your GPU, CPU and resolution.

| Goal | Suggested starting point | Why | Basis |
|---|---|---|---|
| Cleaner aiming | Hold ADS, tune normal ADS sensitivity for iron sights | Keeps focus zoom on a tap if you use it | Editorial, based on patch 0.1.3 options |
| Reduce motion sickness | Standard camera, Camera motion 50% or lower | Scales run/sprint shake and immersive head rotation | Editorial, based on patch 0.2.5 |
| Stable frame times | Set Custom FPS limit to your monitor or a little below | Limits spikes from shader work and dense scenes | Editorial, based on patch 0.2.3 |
| Heavy vegetation maps | Lower Voxel Foliage Quality to Epic or XHIGH | Foliage is the top voxelized cost in 0.2.75 | Editorial, based on patch 0.2.75 |
| Weak GPU | Use a lower preset, keep Displacement Shadows off | Displacement Shadows are enabled from High up | Editorial, based on patch 0.2.7 |
| Pick an upscaler | Choose DLSS, FSR or XeSS depending on your GPU | All three received engine updates in 0.2.7 | Editorial, based on patch 0.2.7 |
| Learning maps | Keep HUD visible, use 2D tactical map with lettered grid | 0.2.75 reworked map readability | Editorial, based on patch 0.2.75 |

## Known Community Complaints About UI and Readability

Player threads on Steam Discussions regularly mention readability and navigation issues: map text elements being too small on 4K displays, no compass on the HUD, and difficulty telling friend from foe at a distance (Community, Steam Discussions, Dec 21, 2026). These are not official feature announcements, but they are useful expectations. If your HUD text is hard to read, check the HUD scale setting and the tactical map; if navigation is awkward, pace your movement and rely on landmarks, the 2D map grid and squad leaders' markers. The official Steam page lists accessibility tags such as adjustable text size, camera comfort, color alternatives, custom volume controls, playable without timed input, subtitle options and surround sound.

## Related Guides

- First time playing? Start with the [beginner guide](/guides/beginner-guide).
- Understanding weapon attachments and optics? Read the [weapons and gear guide](/guides/weapons-gear).
- Checking PC requirements? See the [release date, price and platforms page](/guides/release-date-platforms).
- Want mode rules? Read the [game modes guide](/guides/game-modes).
- Need map knowledge? Read the [maps guide](/guides/maps-guide).
