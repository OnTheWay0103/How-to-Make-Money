---
title: "Aviassembly Controls and Settings: HOTAS, Camera, UI"
description: "Aviassembly controls and settings guide: HOTAS and joystick setup, per-part rebinding, three camera modes, the redesigned flight UI, saves and language."
category: "Settings"
version: "1.0"
updated: "2026-11-13"
date: "2026-11-13"
keywords:
  - "aviassembly steam deck controls"
  - "aviassembly xbox controller"
  - "aviassembly steam cloud"
  - "aviassembly guide"
  - "aviassembly tips and tricks"
related:
  - aviassembly-beginner-guide
  - aviassembly-aircraft-design
  - aviassembly-release-faq
sources:
  - tier: "Official"
    title: "Steam announcement — Update 11"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-10-23 (published); 2026-11-13 (accessed)"
    text: "Update 11 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): “Added HOTAS / Joystick support... When you connect your joystick, you might need to do some setup first in the keybindings screen, as all joysticks are a bit different.” Per-part rebinding: “Per-part rebinding (engine, rotator and decoupler) didn’t really work well with controllers... It now has separate bindings for each device.” Testing caveat: “I only own a single controller type and a single HOTAS type, so I’m not fully sure how it works for other devices.”"
  - tier: "Official"
    title: "Steam announcement — Update 4"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2025-12-23 (published); 2026-11-13 (accessed)"
    text: "Update 4 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): full flight UI redesign; “The speed meter now shows both knots and mach, and neither meter maxes out at 9999 anymore”; vertical throttle; “A highly requested feature was the ability to access settings while ingame”; return-to-base reworked so “it is now always possible to return to the latest base”; “A compass has been added to the flight instruments... Quest markers now also appear on the compass.”"
  - tier: "Official"
    title: "Steam announcement — Update 7"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-05-31 (published); 2026-11-13 (accessed)"
    text: "Update 7 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): “You can now switch between three camera modes: normal, freedom and first person.” On the first-person view: “I did not have time to model full cockpits though, so the first person view is quite bare for now.”"
  - tier: "Official"
    title: "Steam announcement — Update 10"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-09-12 (published); 2026-11-13 (accessed)"
    text: "Update 10 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): “I added Steam cloud saves to the game... save files should now be automatically synced between multiple devices.” Cameras: “There is now a camera part. You can attach cameras anywhere on your plane and switch between them while flying, so you are no longer limited to the default views.”"
  - tier: "Official"
    title: "Steam store page — Aviassembly"
    url: "https://store.steampowered.com/app/2660460/Aviassembly/"
    date: "2026-11-12 (published); 2026-11-13 (accessed)"
    text: "Store page (https://store.steampowered.com/app/2660460/Aviassembly/, accessed 2026-11-13): Windows only; single-player; localized into French, Spanish, German, Portuguese and Dutch. The launch announcement adds that the language “can be set in the settings menu” and that “more languages might come later.”"
  - tier: "Community"
    title: "Steam community discussions — Aviassembly"
    url: "https://steamcommunity.com/app/2660460/discussions/"
    date: "2026-11-13 (accessed)"
    text: "Community discussion index (https://steamcommunity.com/app/2660460/discussions/, accessed 2026-11-13): thread titles include brake-key and controller questions and “aviassembly steam deck controls” style queries. Recorded as signals of what players ask about; no default brake binding is documented in the official notes."
---

# Aviassembly Controls and Settings: HOTAS, Camera, UI

Aviassembly supports keyboard, controller, joystick and HOTAS, and 1.0 shipped with the most complete input and camera options the game has had. This guide covers how to set each device up, what the three camera modes actually do, how the redesigned flight UI reads, and which settings are worth changing before your first flight.

## Input devices: what is actually supported

The game supports four broad categories of input, and the official notes treat them differently.

**Keyboard and mouse** are the baseline. Nothing in the sources documents default bindings, so the honest answer is that you should open the keybindings screen and read them rather than trust a list from a guide — including this one.

**Controllers** have been supported for a long time, but Update 11 (23 October 2026) was dedicated entirely to fixing them: the developer wrote that "a lot of people experienced issues with it, so I felt it was necessary to address it." That update is the reason controller play is worth revisiting in 1.0 if you bounced off it earlier.

**Joysticks and HOTAS** were added in Update 11. The developer had not owned a joystick before, bought one, and implemented support — which makes 1.0 the first version where HOTAS is a first-class option rather than an experiment.

**Steam Deck** is a separate question, covered below, and the answer is not a clean yes.

## Setting up a HOTAS or joystick

The official guidance is short and worth quoting: when you connect your joystick, "you might need to do some setup first in the keybindings screen, as all joysticks are a bit different."

That is not boilerplate. Unlike a gamepad, which presents a standardised set of axes and buttons, a HOTAS exposes whatever axes its manufacturer chose. The game cannot guess which physical axis you want mapped to pitch, roll, yaw or throttle, so the first launch with a new stick is a configuration session, not a flight.

A workable order:

1. **Connect the stick before launching**, so the game sees it during startup.
2. **Open the keybindings screen** and check that each axis registers when you move it.
3. **Map the primary flight axes first** — pitch, roll, yaw, throttle — before touching anything else.
4. **Map the per-part controls second** (engine, rotator, decoupler), because those have their own binding layer.
5. **Fly a short circuit** and only then add secondary bindings such as camera switching and cargo controls.

The reason to do it in that order is that a half-mapped HOTAS is harder to diagnose than an unmapped one: if pitch works but roll is on the wrong axis, you will spend the first flight fighting the plane instead of learning it.

## Per-part rebinding is its own layer

Aviassembly lets you bind controls to individual parts — engines, rotators and decouplers — and Update 11 fully reworked how that works. The developer's description of the problem is precise: per-part rebinding "didn't really work well with controllers," and the fix was to give it "separate bindings for each device."

That phrase is the important one. Per-part bindings are no longer a single global mapping; each device can have its own. Practically:

- **Your keyboard per-part bindings and your HOTAS per-part bindings are separate.** Changing one does not overwrite the other.
- **Switching devices mid-session should not require remapping everything.** The bindings travel with the device.
- **Rotators and decouplers are the parts most likely to need per-part bindings**, because they are mechanism controls rather than flight controls.

If you build planes with rotation joints — steering gear, folding wings, cargo doors — this is the layer that makes them usable from a stick. The [aircraft design guide](/guides/aviassembly-aircraft-design) covers what those joints can be configured to do.

## The controller caveat you should know

The developer is candid about the limits of testing: "I only own a single controller type and a single HOTAS type, so I'm not fully sure how it works for other devices." Feedback was explicitly requested in the announcement comments.

That means support exists but is unevenly verified. If you are on an unusual controller or a specialised HOTAS, expect to do more mapping work, and expect that some features may behave differently than the notes suggest.

One specific gap: community threads ask about the brake key on a controller, and the sources used here do not document a default brake binding for any device. If braking is not where you expect it, open the keybindings screen rather than assuming the binding is broken. Its exact default is not confirmed as of 2026-11-13.

## Three camera modes, plus the camera part

Update 7 added three switchable camera modes:

| Mode | What it is for | Trade-off |
|---|---|---|
| Normal | The default chase view | Familiar, but the plane blocks part of the view |
| Freedom | A detached view you can move around the aircraft | Best for judging landings and clearance |
| First person | A view from the cockpit position | Most immersive, but the cockpit interior is bare |

The first-person mode comes with an honest caveat from the developer: "I did not have time to model full cockpits though, so the first person view is quite bare for now." Do not expect an instrument panel to read; expect a viewpoint.

Update 10 then added a **camera part**. You can attach cameras anywhere on the plane and switch between them while flying, "so you are no longer limited to the default views." This is a build decision as much as a settings one: a camera mounted at the tail gives you a landing view that no preset can, and a camera under the nose makes low passes over water far easier to judge.

For firefighting and seaplane work, where you are hovering low over water, a purpose-placed camera part is the single biggest quality-of-life upgrade available.

## The redesigned flight UI

Update 4 (23 December 2025) rebuilt flight mode's interface from scratch. The original was described as "a bit improvised and rushed," inconsistent with build mode, and cluttered; the redesign hides unnecessary elements dynamically and adds smoother animations.

What changed in the instruments matters more than the styling:

- **The speed meter shows both knots and mach.** You get a slow-speed reference and a high-speed one on the same instrument.
- **Neither the speed nor the altitude meter maxes out at 9999 anymore**, so extreme builds do not pin the gauge.
- **The throttle is now vertical**, modelled on a real aircraft throttle rather than a horizontal slider.
- **A compass was added**, and quest markers appear on it — including markers that are behind you, which is exactly when a compass earns its place.

For a new player the compass is the most useful addition: it turns navigation from a matter of recognising terrain into a matter of following a bearing.

## In-game settings, without leaving the flight

Update 4 also added the ability to open settings while flying, described as "a highly requested feature." Before that, adjusting anything meant leaving the flight.

This changes how you should learn the game. If the camera feels wrong, or the sensitivity is off, you can change it mid-flight and feel the difference immediately rather than guessing from a menu. Use that: a two-minute test flight with the settings menu open is worth more than an hour of reading recommended values.

Update 11 added smaller settings-adjacent changes worth knowing:

- **Volume settings for the timed cargo clock** — useful, because a timer you cannot hear is a timer you will miss.
- **Rotation for fuel tanks** in build mode.
- **A fix for the virtual cursor not working**, which matters for anyone navigating menus with a stick.

## Return to base now works consistently

One fix deserves its own section because it changes how you play. Before Update 4, returning to the last base "used to work inconsistently, sometimes making crashing the fastest way to get back." That is a remarkable sentence — the game's own recovery system was slower than dying.

The fix makes it "always possible to return to the latest base." In practice this means a bad approach no longer has to be flown to its conclusion. If you are badly positioned on final, resetting is a legitimate, fast option, and it costs you nothing because there is no repair bill and no death.

## Saves: Steam Cloud

Update 10 added Steam cloud saves, described as highly requested, and save files now sync automatically between devices. For a game built around designing and iterating on aircraft, this is more valuable than it sounds: your plane library follows you rather than living on one machine.

There is no documented conflict-resolution behaviour in the sources, so if you play on two machines, let a sync finish before launching on the second one. Beyond that, the feature is automatic and has no settings to manage.

## Language options

The game is localized into **French, Spanish, German, Portuguese and Dutch**, and the language "can be set in the settings menu." The developer added that "more languages might come later," which as of 2026-11-13 is a possibility rather than a plan.

Note the mismatch worth checking before you buy for someone else: the store page's supported-language list and the launch announcement's list should agree, but the store page is the authoritative place to confirm what your copy will actually ship with.

## Steam Deck: not confirmed

Steam Deck support appeared on the developer's April 2026 roadmap under the August release features. That roadmap was later described as too ambitious, and the release slipped from August to November. The store page lists Windows as the platform, and the sources used here do not state that Steam Deck verification was completed.

So the accurate answer is: **Steam Deck status is not confirmed as of 2026-11-13.** Community discussion titles suggest people are asking about it, which is not the same as it working. If Deck play matters to you, check the store page's current compatibility badge rather than relying on the roadmap.

## There is no multiplayer to configure

The store page carries a "Multiplayer" user tag, but the official feature list says single-player, and no 1.0 feature adds co-op. There are no lobbies, no host settings and no network options in the settings menu — because there is nothing to configure.

## Quick reference

| Setting or feature | Where it is | Status |
|---|---|---|
| HOTAS / joystick | Keybindings screen, per device | Added in Update 11 |
| Per-part bindings | Keybindings screen, separate per device | Reworked in Update 11 |
| Camera modes | In flight | Normal, freedom, first person (Update 7) |
| Camera part | Build mode, then switch in flight | Added in Update 10 |
| Flight UI | Always visible in flight | Redesigned in Update 4 |
| In-game settings | Opened during flight | Added in Update 4 |
| Return to base | Flight menu | Fixed in Update 4 |
| Cloud saves | Automatic via Steam | Added in Update 10 |
| Language | Settings menu | FR / ES / DE / PT / NL |
| Steam Deck | Platform-level | Not confirmed as of 2026-11-13 |
| Multiplayer | — | No official co-op |

## Where to go next

If you are still working out what to build, the [aircraft design guide](/guides/aviassembly-aircraft-design) explains the stats these controls are steering. If you have just started, the [beginner guide](/guides/aviassembly-beginner-guide) covers the first session in order. And if you want to know which of these features arrived in which version, the [release FAQ](/guides/aviassembly-release-faq) is the timeline.

The short version: map the axes before you map anything else, put a camera where you need to look, and use the in-flight settings menu to tune feel rather than copying someone else's numbers.
