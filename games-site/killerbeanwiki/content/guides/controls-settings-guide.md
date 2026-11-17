---
title: "Killer Bean Controls and Settings Guide: PC and Controller"
description: "Killer Bean controls, rebinding, first- and third-person camera, controller and DualSense support, graphics settings, and Steam Deck notes, checked on v0076."
category: "Setup"
version: "v0076"
updated: "2026-11-18"
keywords: ["killer bean controls", "killer bean controller support", "killer bean settings", "killer bean setup for pc", "killer bean steam deck"]
related:
  - beginner-guide
  - weapons-combat-guide
  - faq-platforms-guide
sources:
  - tier: "Official"
    text: "Developer-posted approximate controller layout, camera toggle and confirmation that key bindings exist - Steam Community discussion, posts dated 2024-07-14, 2024-07-17 and 2024-07-26, https://steamcommunity.com/app/1597080/discussions/0/7048779603512064477/, checked 2026-11-18"
  - tier: "Official"
    text: "Partial Controller Support, DualSense Controller Support, Steam Cloud, Adjustable Difficulty, Windows-only platform - Steam store page, https://store.steampowered.com/app/1597080/Killer_Bean/, checked 2026-11-18"
  - tier: "Official"
    text: "Steam Deck settings menu fix, first-person dive and finisher fixes, texture memory reduction, heavy melee and jump attack added in first person - Steam news v0076 (2026-10-29) and v0072 (2026-09-09), checked 2026-11-18"
  - tier: "Editorial"
    text: "Janky default bindings, performance variance and the silent-audio launch issue - Game Atlas review, https://game-atlas.de/en/reviews/killer-bean/, 2026-06-27, checked 2026-11-18"
---

# Killer Bean Controls and Settings Guide: PC and Controller

Killer Bean supports keyboard and mouse, partial controller support, and DualSense features on Windows. The developer has confirmed rebinding, and the camera can switch between first and third person. This guide collects the only publicly posted control map, explains what the settings do, and separates confirmed options from community workarounds.

## What Controller Support Actually Means Here

The Steam store lists three relevant features: Partial Controller Support, DualSense Controller Support, and Steam Cloud. "Partial" is the important word. It means a controller works, but you should not assume every menu or prompt has a button icon, and some actions may still expect a mouse.

DualSense support is listed separately, so PlayStation-style controllers get their own feature flag rather than being treated as a generic gamepad. The store does not promise adaptive triggers or haptics, and we have not seen the developer document either. Treat DualSense support as "the controller is recognised", not as a guarantee of every platform-specific effect.

The game is Windows-only on Steam. The store's platform flags show Windows true, macOS false, and Linux false. Steam Deck is therefore a Proton/SteamOS case rather than a native Linux build. More on that below.

## The Developer-Posted Controller Layout

In July 2024 the developer posted an approximate gamepad map in a Steam Community thread and stressed that it was from memory. It is still the most authoritative public layout, but it is not a promise that the current build ships these exact defaults. Verify in-game and rebind what feels wrong.

| Action | Developer-posted button | Notes |
|---|---|---|
| Move / look | Left stick / right stick | Standard twin-stick layout |
| Sprint / crouch | Left stick click / right stick click | Click-to-sprint is unusual; many players rebind it |
| Jump | Bottom face button | Standard south button |
| Melee | Left face button | The developer describes a separate melee attack |
| Reload | Top face button | Also used for context actions in some encounters |
| Interact / finisher | Right face button | Context-sensitive |
| Aim / fire | Left trigger / right trigger | Aim down sights, then fire |
| Dodge / slow motion | Left bumper / right bumper | Dive and slow motion share the right bumper in this map |
| Heal | D-pad down | Keep this reachable during boss fights |
| Sonar / camera | D-pad up | Single click sonar, double click camera, hold for other angles |
| Special move | D-pad left | Hold to open the selection wheel, then 1-4 |
| Explosive or device | D-pad right | Hold to select, then 1-4 |
| Map / menus | Select / pause | Pause opens menus, skills and inventory in the posted map |

The developer later clarified the camera binding: a single click of D-pad up uses sonar, a double click switches between first and third person, and holding the same direction opens the other camera angles. If your build behaves differently, check the in-game bindings before assuming the guide is wrong.

## Rebinding, Sensitivity, and Camera Choice

The developer confirmed that key bindings would exist, and players in the same thread reported that controls can be changed. That matters because the default layout has two common complaints: click-to-sprint on the stick, and dive sharing a bumper with slow motion.

There is no official published sensitivity table, deadzone value, or aim-assist toggle list. Any guide that gives you exact numbers is either reading a menu version we have not seen or inventing precision. Start with a sensitivity that lets you track a moving enemy at mid-range without overshooting, then adjust per weapon type. If you use a controller, test the dive binding separately from dodge; accidentally triggering slow motion when you wanted a short evade is the most common control error.

Camera choice is not cosmetic. First person gives you a tighter aim picture and is the only mode available in multiplayer at the time of writing. Third person makes it easier to read nearby enemies and melee spacing. The campaign supports both, and the D-pad camera shortcut is the fastest way to compare them in the same encounter.

## Graphics Settings: What Is Confirmed

The store does not publish a full graphics menu, so this section sticks to settings the developer has mentioned in patch notes and to the system requirements. The v0072 update says it "greatly reduced texture memory usage by deleting a lot of unneeded textures", which tells you texture quality is a real performance lever. The same update added car traffic, more pedestrians, and a new terrain material for City Island. The v0071 update added a volumetric sky.

Those changes explain why performance can shift after an update. If the game runs worse after a patch, start with texture quality, shadow quality, and any volumetric or sky-quality option before lowering resolution. The recommended specification asks for a GPU with at least 10 GB of video RAM and an SSD with 19 GB free, which is a high bar for an Early Access indie game. The minimum is a GTX 950, 8 GB RAM, and the same 19 GB SSD requirement.

A practical settings pass looks like this:

1. Set the resolution to your monitor's native value.
2. Lower texture quality one step and test a city district, not just the tutorial.
3. Reduce shadows or any volumetric option if frame pacing is uneven.
4. Cap the frame rate if you see large swings rather than a stable lower number.
5. Re-test after each patch, because the developer has changed texture memory and traffic density more than once.

These steps are editorial recommendations. The exact menu labels depend on the build.

## Performance, Stutter, and Known Launch Issues

Launch coverage was not kind. Game Atlas reported frame rate varying sharply by machine, severe stutter, long load times, and audio defaulting to silent. Those are launch-window observations, not permanent verdicts, but they are useful when you are troubleshooting your own install.

If the game is silent, check the Windows volume mixer and the in-game audio sliders before reinstalling. If you see stutter in the city but not in missions, the difference is likely traffic and pedestrian density, which the developer has been increasing. If load times are long, confirm the game is on an SSD; the store lists an SSD as required in both minimum and recommended notes.

Patch notes also list several fixes that are worth knowing when a bug looks like a control problem. v0072 fixed weapon pickups failing sometimes and breakdance not resetting after death. v0076 fixed dive mode getting stuck in first person and finishers on pedestrians in first person. If one of those still happens, check your version number before reporting it as a new bug.

## Steam Deck: Playable, Not Verified

As of 18 November 2026, the store page does not carry a Steam Deck Verified badge in the data we checked. That does not mean the game is unplayable. The v0076 patch explicitly fixes the Steam Deck settings menu, which confirms the developer is testing the device.

The practical expectation is a Proton run with controller layout compromises. Partial Controller Support means some menus may still need touch or trackpad input, and the small screen makes the D-pad special-move and device menus harder to read. If you play on Deck, bind the special-move and heal actions somewhere you can reach without looking, and test the settings menu first because that is the exact area the developer patched.

Do not expect a native Linux build. The store's Linux flag is false. Steam Deck support here means running the Windows build through Steam's compatibility layer.

## A Setup Checklist Before Your First Mission

- Confirm the game recognises your controller and that the face buttons match the layout above.
- Rebind sprint, dodge, and dive so they do not conflict.
- Set the camera to the view you will use in the first firefight, and learn the double-click toggle.
- Lower texture quality if you have less than the recommended 10 GB of VRAM.
- Check audio output before the tutorial, because a silent launch has been reported.
- Verify the version number in the corner of the menu so patch notes make sense.

Once the controls feel predictable, move to the [beginner guide](/guides/beginner-guide) for the first-hours plan, or the [weapons and combat guide](/guides/weapons-combat-guide) for how dive, melee, and special moves fit together. If you plan to play online, the [multiplayer guide](/guides/multiplayer-coop-guide) covers the PvP-only control differences.

## Sources

- Steam Community developer thread (approximate controller layout, camera toggle, rebinding): https://steamcommunity.com/app/1597080/discussions/0/7048779603512064477/ — posts 2024-07-14 to 2024-07-26, checked 2026-11-18
- Steam store page (controller features, platform flags, system requirements): https://store.steampowered.com/app/1597080/Killer_Bean/ — checked 2026-11-18
- Steam news v0076 (Steam Deck settings, first-person fixes): https://store.steampowered.com/news/app/1597080/view/668380665149915839 — 2026-10-29, checked 2026-11-18
- Steam news v0072 (texture memory, heavy melee, pickups): https://store.steampowered.com/news/app/1597080/view/688642424435638287 — 2026-09-09, checked 2026-11-18
- Steam news v0071 (volumetric sky): https://store.steampowered.com/news/app/1597080/view/696521821769434208 — 2026-08-21, checked 2026-11-18
- Game Atlas review (performance, controls, audio): https://game-atlas.de/en/reviews/killer-bean/ — 2026-06-27, checked 2026-11-18
