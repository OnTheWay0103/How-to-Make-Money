---
title: "Groundwork Simulator Controls, Controller & Settings"
description: "Groundwork Simulator controls and settings: keyboard, controller and wheel support, rebinding, the L3 grading panel, and fixes when a controller won't work."
category: "Guides"
version: "1.0"
updated: "2026-12-08"
date: "2026-12-08"
keywords:
  - groundwork simulator controls
  - groundwork simulator controller support
  - groundwork simulator controller not working
  - groundwork simulator ps5 controller
  - groundwork simulator settings
  - groundwork simulator keybinds
related:
  - machines-guide
  - beginner-guide
  - multiplayer-coop-guide
  - wash-plant-and-water-guide
  - gold-mining-guide
sources:
  - tier: "Official"
    text: "The Steam store lists Full controller support plus DualShock and DualSense controller support for Groundwork Simulator: https://store.steampowered.com/app/5306540/Groundwork_Simulator/ (fetched 2026-12-08)."
  - tier: "Official"
    text: "Steam announcement Update 0.1.3.5 (2026-11-14) expanded steering-wheel and joystick support (including Thrustmaster and Saitek heavy-equipment wheels) and added device presets, calibration, shared bindings and force feedback: https://store.steampowered.com/news/app/5306540 (fetched 2026-12-08)."
  - tier: "Official"
    text: "Steam announcements Update 0.1.4.9 (2026-12-03) made the camera/equipment toggle rebindable and added a controller grading panel on L3; Update 0.1.4.10 (2026-12-03) added a combined bucket attach/detach binding; 0.1.3.3 added the Ultra soil setting and 0.1.3.5 added FSR 1 upscaling at an 80% default render scale: https://store.steampowered.com/news/app/5306540 (fetched 2026-12-08)."
  - tier: "Editorial"
    text: "The rebind order, the troubleshooting steps and the performance notes are our synthesis of the official sources and the published system requirements."
---

# Groundwork Simulator Controls, Controller & Settings

Groundwork Simulator plays best when the controls stay out of your way, because the skill is in digging and grading, not the inputs. The game has full controller support, rebindable controls, expanded wheel and joystick support, and a settings menu deep enough for most hardware. This guide covers controls, controllers and wheels, graphics and soil settings, and controller troubleshooting. [Official]

## Control Options at a Glance

The game supports several input methods, and the right one depends on what you are doing. [Official]

- **Keyboard and mouse** — fine for walking, menus and general control.
- **Controllers** — full controller support, with DualShock (PlayStation 4) and DualSense (PlayStation 5) support listed.
- **Steering wheels and joysticks** — expanded support, including heavy-equipment wheels such as Thrustmaster and the Saitek heavy-equipment wheel, plus device presets, calibration and force feedback.

For precise excavator work, many players prefer a joystick or a controller with analogue triggers, because the digging is about feathering the bucket rather than pressing a key. For driving and hauling, a wheel can feel natural. There is no single "correct" setup — pick what makes the bucket controllable for you. [Official][Editorial]

## Rebinding and the Control Toggle

Two control features are worth knowing because they solve real friction. [Official]

- **Rebindable camera / equipment toggle.** You can rebind the key or button that switches between controlling the camera and controlling the machine. If switching feels clunky, rebind it to something your thumb can reach without looking.
- **Controller grading panel (L3).** On a controller, pressing L3 opens a persistent grading panel with updated grading and blade-switching shortcuts, which makes dozer and grader work much smoother on a pad.

There is also a **combined bucket attach/detach binding**, added in Update 0.1.4.10, for keyboard, controller and joystick. It supports two-button combinations and prevents a double press from operating the coupler twice. If you swap buckets often, bind this and you will save a lot of menu time. [Official]

## A Sensible Rebind Order

If you are setting up controls from scratch, do it in this order so you are not re-doing it later. [Editorial]

1. **Movement and look.** Walking and camera first; everything else builds on it.
2. **Camera / equipment toggle.** Bind it somewhere reachable; you will use it constantly.
3. **Machine controls.** Boom, stick, bucket, blade and steering, set per machine type.
4. **Bucket attach/detach.** Bind the combined coupler control if you swap attachments.
5. **Grading shortcuts.** On a controller, learn the L3 grading panel; on a wheel, set up blade controls.

Set device presets and calibrate the wheel or joystick before you fine-tune bindings — a miscalibrated axis makes every binding feel wrong. [Official]

## Walking vs. Machine Controls

The game has two control contexts — on foot and in a machine — and they do not share every binding. On foot you walk, look, jump and interact; in a machine you control the camera and the equipment. The rebindable camera/equipment toggle is what lets you decide which one your inputs drive, and it is the single most useful binding to set early. [Official][Editorial]

A common beginner frustration is pressing a machine control while still in "camera" mode, or trying to look around while the bucket is bound to the same input. If the machine ignores you, check the toggle before you assume a bug. Once you internalise the toggle, switching between scouting on foot and working a machine becomes second nature, and you stop losing seconds on every transition. [Editorial]

## Graphics, Soil and Performance Settings

Groundwork Simulator is a CPU-heavy sim, and the settings reflect that. The store page warns that the detailed soil and water physics place a heavy load on the CPU, so the game can be demanding even when the visuals look modest. A few settings matter most. [Official]

- **Soil detail / Ultra.** An experimental Ultra setting gives more realistic soil movement and interactions but costs performance. Drop it if you are frame-limited.
- **FSR 1 upscaling.** Added at an 80% default render scale, it can recover frames on weaker GPUs.
- **Graphics options and camera sensitivity.** Adjust shadows, camera sensitivity and control hints to taste; these were expanded in patches.
- **Render scale.** Lowering it is the fastest way to gain frames on a struggling machine.

A practical tuning order: start at the default, measure your frame rate while digging (the heaviest case), then lower soil detail and render scale until it is smooth. Digging performance matters more than menu performance, because digging is where you spend your time. [Official][Editorial]

## System Requirements and the CPU Warning

The published requirements are a useful reality check before you blame the controls. [Official]

| | Minimum | Recommended |
|---|---|---|
| OS | Windows 10 (64-bit) | Windows 11 (64-bit) |
| CPU | Intel Core i5-8400 / AMD Ryzen 5 2600 | Intel Core i5-12400 / AMD Ryzen 5 5600 |
| RAM | 16 GB | 16 GB+ |
| GPU | NVIDIA GTX 1070 (8 GB VRAM) | Higher |
| DirectX | 12 | 12 |
| Storage | 10 GB | 10 GB |

On Mac, the minimum is an Apple M4 with 16 GB and macOS Tahoe or later, with an M5 Pro recommended. Because the sim is CPU-bound, a machine that meets the GPU bar but has a weak CPU can still stutter while digging — that is the simulation, not the controller. [Official]

## Controller Not Working? Try This

"Controller not working" is one of the most common searches, so here is an ordered checklist. [Official][Editorial]

1. **Confirm the controller is supported.** The game lists DualShock and DualSense support and full controller support; most modern pads should register.
2. **Use a wired connection or a known-good cable.** Flaky Bluetooth is the usual culprit for a pad that "sometimes" works.
3. **Check the device preset and calibrate.** If axes feel wrong or inputs are missing, recalibrate in the controls menu.
4. **Rebind the camera/equipment toggle.** If the machine responds but the camera does not, it may be a binding issue, not a dead pad.
5. **Update the game.** Patches have repeatedly improved controller detection and added device support; an older build may not see your hardware.
6. **Try keyboard/mouse to isolate it.** If the game plays fine on keyboard, the problem is the controller path, not the game.

If none of that works, report it on the developer's Discord with your controller model, connection type and game version — that is where controller issues get tracked. [Official]

## Common Controls and Settings Mistakes

- **Never rebinding the camera toggle.** The default may not suit your hands. [Editorial]
- **Ignoring the L3 grading panel on a controller.** It makes dozer and grader work far easier. [Official]
- **Using a wheel without calibrating.** A miscalibrated axis ruins every binding. [Official]
- **Maxing Ultra soil on a weak CPU.** It is the first thing to lower for frames. [Official]
- **Blaming the controller for a CPU stutter.** Check the requirements and soil setting first. [Official]
- **Not updating before troubleshooting.** Controller and device support improved across patches. [Official]

## FAQ

**Does Groundwork Simulator support controllers?** Yes — full controller support, with DualShock and DualSense listed. [Official]

**Does it support steering wheels and joysticks?** Yes, with expanded wheel and joystick support, presets, calibration and force feedback. [Official]

**Why is my PS5 controller not working?** Try a wired connection, check the device preset and calibration, rebind the camera toggle, and update the game. If it persists, report it with your model and version. [Editorial]

**How do I improve performance while digging?** Lower the Ultra soil setting and the render scale first — the sim is CPU-bound, so soil detail is the biggest lever. [Official]

## Where to Go Next

Put the controls to work in the [machines guide](/guides/machines-guide), learn the loop in the [beginner guide](/guides/beginner-guide), and if you are playing with friends, read the [multiplayer and co-op guide](/guides/multiplayer-coop-guide). Groundwork Simulator is in active Early Access, so control schemes and settings continue to change between patches. [Editorial]
