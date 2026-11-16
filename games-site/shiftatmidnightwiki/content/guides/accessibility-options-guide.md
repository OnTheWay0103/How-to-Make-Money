---
title: "Shift At Midnight Accessibility Options and Controls"
description: "Shift At Midnight has no dedicated accessibility menu. See which keys you can rebind, what is hard-locked, and which control options players still want."
category: "Guides"
version: "1.0"
updated: "2026-11-17"
date: "2026-11-17"
keywords:
  - "shift at midnight accessibility options"
  - "shift at midnight accessibility"
  - "shift at midnight rebind keys"
  - "shift at midnight toggle sprint"
  - "shift at midnight skip run section"
  - "shift at midnight keybinds"
  - "shift at midnight difficulty options"
  - "shift at midnight controls"
related:
  - controller-support-steam-deck-guide
  - pc-performance-guide
  - beginner-guide
  - solo-guide
  - faq-content
sources:
  - tier: "Official"
    title: "Steam announcement - '15 CUSTOMERS + BUG FIXES' (app 3722330)"
    url: "https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914"
    date: "2026-08-20"
    text: "Read verbatim from the Steam News feed. The changelog includes 'Added individual volume sliders for each player'. It is the only accessibility-adjacent setting named in the 36 official announcements returned by the Steam News API for app 3722330 when reviewed on 2026-11-17."
  - tier: "Official"
    title: "Steam store page - Shift At Midnight (app 3722330), input and Steam Deck declarations"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-10-31 (payload read); 2026-11-17 (re-check attempted, store page unreachable from this network)"
    text: "The store page's controller-support payload marks native Xbox, PlayStation and Steam Input support as unavailable for the Steam version, with keyboard and mouse listed as the supported input. The Steam Deck payload resolves to Playable, not Verified: the default configuration performs well and text is legible, but controller glyphs do not match the device and text input does not automatically open the on-screen keyboard. This describes the Steam version only; the Xbox version is a console release played with a controller. This is the same declaration cited in the site's Controller and Steam Deck Guide, which captured it on 2026-10-31."
  - tier: "Community"
    title: "Steam discussion - 'Needs better accessibility options, is this game still worked on actively?'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/567050311117612743/"
    date: "2026-11-04"
    text: "The original poster asks for toggle-or-hold options for crouch and sprint and for a way to skip 'the run part', saying the controls work for in-shop combat but not for platform running. Four replies follow; none reports a setting that solves it."
  - tier: "Community"
    title: "Steam discussion - 'Cannot rebind \"T\" key'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581684930426177128/"
    date: "2026-10-11"
    text: "A player on an alternate keyboard layout writes that T falls where they want their movement keys, but cannot be rebound because it is permanently bound to 'Show dialogue history'."
  - tier: "Community"
    title: "Steam discussion - 'Mouse Bind changes'"
    url: "https://steamcommunity.com/app/3722330/discussions/2/582804662258970245/"
    date: "2026-08-07"
    text: "A player asks whether the shoot button can become customizable, because they prefer picking items up with the left mouse button. No developer reply is visible in the thread."
  - tier: "Community"
    title: "Steam discussion - 'Possibility to lower troll encounters for SOLO'"
    url: "https://steamcommunity.com/app/3722330/discussions/2/418424007826765700/"
    date: "2026-08-14"
    text: "A solo player asks for a way to lower troll encounters, calling them annoying when playing alone. No setting is reported in the thread."
  - tier: "Community"
    title: "Steam discussion - '4:3 aspect ratio issues'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581684201211007429/"
    date: "2026-10-06"
    text: "A player running the game on a CRT monitor at 4:3 reports that the restock box is mostly off-screen, NPC dialogue and mode-menu text run out of bounds, and the personal-funds display is slightly clipped. The HUD and overall playability are unaffected."
  - tier: "Community"
    title: "Steam discussion - 'Love this game. Only missing two things.'"
    url: "https://steamcommunity.com/app/3722330/discussions/2/581679396200438306/"
    date: "2026-08-12"
    text: "The poster asks for difficulty scalers, saying the easy start in Endless is useful for teaching but tedious after finishing the story. This is a request, not a report that a difficulty menu exists."
  - tier: "Editorial"
    title: "Synthesis of confirmed settings and player reports"
    url: "https://shiftatmidnightwiki.vercel.app/guides/accessibility-options-guide"
    date: "2026-11-17"
    text: "The split between confirmed settings, reported limitations and workarounds is our synthesis. Absence of a setting from official changelogs is not proof that it does not exist; each 'not available' row therefore rests on a player report plus the absence of any official description."
---

# Shift At Midnight Accessibility Options and Controls

Shift At Midnight has no dedicated accessibility menu. As of November 2026, the only officially documented accessibility-adjacent setting is a per-player volume slider added in the 20 August update. Key rebinding exists for most actions, but players report hard-locked keys, no sprint or crouch toggle, no skip for the chase sequence, and no difficulty sliders.

This page separates confirmed settings from player requests, then lists workarounds that do not need a patch. Where a feature is missing, the evidence is a dated player report plus the absence of any official description.

## Quick answer: what you can and cannot change

| Setting | Status | Detail |
|---|---|---|
| Per-player volume | Available | Individual volume sliders for each player, added 20 August 2026 [Official] |
| Keyboard rebinding | Partial | Most actions can be rebound, but T is hard-bound to dialogue history [Community] |
| Crouch and sprint hold/toggle | Not available | Players ask for a toggle-or-hold choice; no setting is reported [Community] |
| Skip the run or chase section | Not available | Requested in the same thread; no official skip option is announced [Community] |
| Shoot-button rebinding | Not available | A player asks for it; no developer reply or setting is visible [Community] |
| Difficulty sliders | Not available | Requested for solo and Endless; no difficulty menu is documented [Community] |
| Native controller support on Steam | No | The Steam store declaration lists keyboard and mouse only [Official] |
| Steam Deck rating | Playable, not Verified | Default config performs, but glyphs and text input have caveats [Official] |
| 4:3 and CRT scaling | Clipped UI | Restock box, dialogue and some menu text run off-screen [Community] |

## The one officially confirmed accessibility setting

The 20 August 2026 changelog, titled "15 CUSTOMERS + BUG FIXES", includes the line "Added individual volume sliders for each player". That is the only accessibility-adjacent change named across the 36 official announcements returned by the Steam News API for app 3722330 when we reviewed them on 17 November 2026.

It sounds minor, but in co-op it matters: proximity voice chat, entity cues and shop noise compete on one mix. Set dialogue and effects separately before your first shift, not after a failed one.

No official announcement describes subtitles, colour-blind modes, field-of-view sliders, aim assist, motion reduction or text-size controls. That does not prove those options are absent, but it does mean any list claiming they exist needs a screenshot or a developer statement behind it. Treat unsourced lists as unreliable.

## Key rebinding: most actions work, with hard locks

Players describe an in-game rebinding menu that covers most actions. The limitation shows up when a key is reserved by the interface. On 11 October 2026, a player using an alternate keyboard layout reported that T falls exactly where they want their movement keys, but cannot be rebound because it is permanently bound to "Show dialogue history".

The practical workaround is to move your movement cluster rather than fight the reserved key. If you use an alternate layout, check every key you plan to use before starting a run, and avoid building a layout that depends on T. For mouse buttons, a separate feedback thread asks whether the shoot action can be moved off its default button; the poster prefers left-click for pick-ups. No developer reply or setting is visible in that thread, so do not expect mouse-button rebinding in the current build.

If you need a controller, Steam Input can translate a gamepad into keyboard and mouse inputs; expect keyboard prompts and manual text entry. The [Controller and Steam Deck Guide](/guides/controller-support-steam-deck-guide) covers setup.

## Crouch and sprint cannot be set to toggle

A 4 November 2026 thread asks the developer to "add customizable keymode options for crouch and sprint", specifically a choice between toggle and hold. The request implies the choice is not currently in the menu, and none of the four replies reports a hidden setting that provides it.

This is an accessibility issue, not just a preference. Hold-to-sprint and hold-to-crouch require sustained finger pressure, which is difficult for players with arthritis, tendon injuries or limited hand strength. A toggle option is the standard fix in first-person games. Until it exists, the workaround is to bind sprint and crouch to keys your hand can hold comfortably, and to avoid remapping them onto keys you also need for movement or interaction.

The poster adds that the controls work for in-shop combat but "not platform running though" — a distinction that matters below.

## The run sequence cannot be skipped

The same 4 November thread asks for a way to skip "the run part", calling the stage out of place and saying the controls are not properly adapted for platforming. No official announcement lists a skip option, a difficulty toggle for that sequence, or an accessibility preset that bypasses it.

If the sequence is blocking you, treat it as a route-learning problem rather than a settings problem. Keep the camera steady, use short inputs instead of holding a direction, and practise the first section until the layout is familiar. Do not rebind crouch or sprint onto keys you need for the same hand's movement. If you are playing co-op, let the player who is most comfortable with platforming take the lead and follow their route.

If the sequence causes pain or is impossible with your setup, report it specifically; feedback about a required platforming section carries more weight than "make the game easier".

## Difficulty options: requests, not settings

Two separate threads ask for difficulty controls. On 14 August 2026, a solo player asked for a way to lower troll encounters because they are "kinda annoying when you play alone". In a separate feedback thread, another player asked for difficulty scalers, saying the easy start in Endless is useful for teaching but tedious after finishing the story. Neither thread reports a difficulty menu, and no official changelog describes one.

What the official record does show is a mechanic change that affects solo difficulty. The 29 July 2026 changelog removed patience in Endless and Post-Story Mode; the 1 September 2026 changelog re-enabled it. Patience is the timer that ends an entity's hunt, so its return changed how long solo players must survive. That is a balance decision, not an accessibility setting. The [After Night 13 Guide](/guides/after-night-13-guide) tracks the official changes, and the [Solo Guide](/guides/solo-guide) covers tactics that work without a difficulty slider.

For solo play, the realistic adjustments are preparation and routing, not menus: barricade all three doors, spread traps across routes, and keep a weapon stocked. The [Entity Survival Guide](/guides/entity-survival-guide) covers those steps.

## Display scaling: 4:3 and CRT setups

A 6 October 2026 report describes running the game on a CRT monitor at 4:3. The restock box is mostly off-screen, NPC dialogue and mode-menu text run out of bounds, and the personal-funds display is slightly clipped. The HUD and overall playability are unaffected.

There is no official 4:3 support statement, so treat this as an unsupported aspect ratio. Try 16:9 or 16:10, or windowed mode, and check the restock prompt before a long run.

## What to ask for, and where

Post feature requests in the [Steam feedback subforum](https://steamcommunity.com/app/3722330/discussions/2/). The developer also links an official Discord in recent changelogs. Keep requests specific and separate:

- Toggle-or-hold options for crouch and sprint.
- A skip or accessibility bypass for the run sequence.
- Rebinding for the T key and the shoot mouse button.
- A difficulty or encounter-frequency option for solo play.
- UI scaling for 4:3 and other non-16:9 displays.

## FAQ

### Does Shift At Midnight have an accessibility menu?

No dedicated menu is documented. The only officially confirmed accessibility-adjacent setting is per-player volume, added on 20 August 2026.

### Can you rebind every key?

No. Players report that T is permanently bound to dialogue history. Most other actions appear rebindable; mouse-button rebinding is not available.

### Can you make sprint or crouch a toggle?

No toggle-or-hold setting is reported. A November 2026 thread asks for one, and no reply identifies an existing option.

### Can you skip the run or chase section?

No skip option is announced. The same thread also asks for a way to skip the sequence.

### Is there a difficulty setting?

No difficulty menu is documented. Difficulty scalers and lower solo encounter rates are player requests, not confirmed features.

### Is there controller support on Steam?

The Steam store declaration lists keyboard and mouse only. Steam Input can bridge a gamepad, and the Steam Deck rating is Playable, not Verified. The Xbox version is a separate console release.

### Does the game work at 4:3?

It runs, but a CRT player reports clipped restock and dialogue UI at 4:3. Use 16:9 or windowed mode if the clipping interferes.

## Sources

- Steam announcement, "15 CUSTOMERS + BUG FIXES", 20 August 2026: https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914
- Steam store page for Shift At Midnight (app 3722330), input and Steam Deck declarations, payload read 31 October 2026; page unreachable on 17 November 2026: https://store.steampowered.com/app/3722330/Shift_At_Midnight/
- Steam discussion, "Needs better accessibility options, is this game still worked on actively?", 4 November 2026: https://steamcommunity.com/app/3722330/discussions/0/567050311117612743/
- Steam discussion, "Cannot rebind \"T\" key", 11 October 2026: https://steamcommunity.com/app/3722330/discussions/1/581684930426177128/
- Steam discussion, "Mouse Bind changes", 7 August 2026: https://steamcommunity.com/app/3722330/discussions/2/582804662258970245/
- Steam discussion, "Possibility to lower troll encounters for SOLO", 14 August 2026: https://steamcommunity.com/app/3722330/discussions/2/418424007826765700/
- Steam discussion, "4:3 aspect ratio issues", 6 October 2026: https://steamcommunity.com/app/3722330/discussions/1/581684201211007429/
- Steam discussion, "Love this game. Only missing two things.", 12 August 2026: https://steamcommunity.com/app/3722330/discussions/2/581679396200438306/
