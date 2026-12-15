---
title: "Beatblock Level Editor Guide: Charting and Editor Tools"
description: "How the Beatblock level editor works: official 2.0 features, a charting workflow, events, deco tools, custom costumes, testing and publishing to Workshop."
category: "Guides"
version: "1.0"
updated: "2026-12-16"
date: "2026-12-16"
keywords:
  - beatblock level editor
  - beatblock level editor guide
  - beatblock level editor tutorial
  - beatblock editor guide
  - beatblock editor tutorial
  - beatblock custom level tutorial
  - beatblock editor
  - beatblock level creator
  - beatblock custom editor
  - beatblock custom charts
related:
  - workshop-custom-levels
  - beginner-guide
  - atoms-songs-marathon
  - achievements-guide
sources:
  - tier: "Official"
    text: "Steam store page for Beatblock: built-in level editor is the same tool the development team uses, chart to your favourite songs, robust effects and functions, and the Includes level editor category. https://store.steampowered.com/app/3045200/Beatblock/ (checked 2026-12-16)"
  - tier: "Official"
    text: "Steam News patch notes: 1.4.0 adds editor undo/redo and action logging, 1.4.1 fixes string fields and RTF, 1.9.1 adds OutIn eases and vertical text justification, 2.0 adds reactive events, shape decos, threaded deco loading, event copy/paste, metronome, bbzip import, custom costume shaders, non-Latin character support and more. https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200 (checked 2026-12-16)"
  - tier: "Official"
    text: "Official BubbleTabby website describes charting your own music with the same level editor the dev team uses. https://bubbletabby.com/ (checked 2026-12-16)"
  - tier: "Official"
    text: "Steam Workshop page for Beatblock: share and download user-made levels and costumes, with UGC Standards. https://steamcommunity.com/app/3045200/workshop/ (checked 2026-12-16)"
---

# Beatblock Level Editor Guide: Charting and Editor Tools

Beatblock ships with a built-in level editor — the same tool the development team uses for the main game. You can chart levels to your own music, add visual effects and decos, build variants and costumes, and share levels through Steam Workshop. This guide collects the officially documented editor features into a practical charting workflow.

## Why the Editor Matters

The official Steam store page describes the editor as "the same tool our development team uses for the main game's levels". It lets you "Chart to your favorite songs" and take advantage of "the editor's robust effects & functions to let the music shine". Steam also lists **Includes level editor** and **Steam Workshop** as game categories, so custom levels are a supported first-class feature rather than a mod.

The editor is not a stripped-down toy version. Official patch notes over 2026 show active development: undo/redo, action logging, text decoration tools, easing updates, variant support, custom costume shaders, reactive events, shape decos and better import options all landed before or with version 2.0.

## Editor Feature Timeline (Official Patch Notes)

| Version and date | Editor features documented in the official announcement |
|---|---|
| 1.4.0 — March 29, 2026 | Undo/Redo and action logging |
| 1.4.1 — April 14, 2026 | Fixed string fields reverting changes; rare multiselect crash; RTF newline handling |
| 1.6.1 — June 7, 2026 | 3D Camera FOV setting, mesh cull mode for 3D decos, "Add" mode and related fixes |
| 1.7.1 — July 9, 2026 | Fixed left/right arrow keys not moving hold ends properly; scaleinfluence and rotationinfluence fix |
| 1.9.1 — September 9, 2026 | OutIn variant for ease types; vertical text justification for text decos; updated restricted RTF font list; variant creation validation for levels without manifest |
| 2.0 — December 15, 2026 | Reactive events; shape decos; threaded deco loading; single-event copy; custom costume shaders (`shader.glsl`); hits calculated after tags unrolled; bbzip import; event copy/paste between levels; ease/boolean errors show beat and angle; metronome and event to modify its properties; non-Latin character support; font size changing; dropshadow RTF; many bug fixes |

This timeline is useful when you read older community tutorials: if a guide mentions editor behaviour from 2024 or early 2025, check whether the feature still exists in the 2.0 build.

## A Practical Charting Workflow

The editor's exact menu layout and default shortcuts are not published in the Steam API, so the steps below describe a workflow based on the official feature set rather than specific button positions. [Unconfirmed UI details]

1. **Choose a song and set up the level file.** Start with a short, simple track you know well. Create a new level in the editor and import your audio. The 2.0 build supports bbzip importing, and patch notes mention import and open-folder options for subfolders.
2. **Set the beat and use the metronome.** Version 2.0 added a metronome to the editor and an event to modify its properties. Use it to verify timing before placing notes. Also check the audio offset if hits feel early or late.
3. **Lay down basic block types first.** Build a readable chart using the core block types before adding effects. Beatblock has four block types introduced in the Intro plus advanced types such as mines, holds, bounces and inverses. Keep patterns readable on first pass.
4. **Add holds and variants carefully.** Patch notes mention hold ends moved with arrow keys, hold eases outside normal ranges no longer reducing angle leniency, and a manifest system required for variants. Save variants after the base level works.
5. **Add events and decos after the chart is playable.** Use reactive events, shape decos and text decos to style the level. Remember that sorting, threaded loading and hit-count calculations work with tags; the 2.0 notes say total hits are calculated after all tags are unrolled.
6. **Test in the editor, then in gameplay.** The editor has an in-editor playtest workflow (patch notes reference "playing and in-editor testing"). Check whether notes register on overlapping paddles and whether effects make notes hard to read.
7. **Use undo/redo and action logging.** Added in 1.4.0, these are the safety net for large edits. There may still be rare crash cases; patch notes warned about crashes when the undo/redo feature launched, so save often.
8. **Publish to Steam Workshop.** The Workshop page says you can share user-made levels and costumes. Exact upload steps and required fields are not listed in the Steam API; use the in-editor upload option and the Workshop's UGC Standards as the binding rules. [Unconfirmed upload UI]

## Editor Features Explained

| Feature | What the official notes say | Practical use |
|---|---|---|
| Undo/Redo + action logging | Added 1.4.0 | Recover from misclicks while charting |
| Metronome | Added 2.0; also an event to modify its properties | Verify tempo and placement |
| Reactive events | Added 2.0 | Make visuals respond during gameplay |
| Shape decos | Added 2.0 | Add geometric visual elements |
| Text decos | Vertical justification added 1.9.1; dropshadow RTF in 2.0 | Style titles and labels |
| Custom costumes | Support `shader.glsl` in costume folder (2.0) | Add shader effects to custom characters |
| BBZip import | Added 2.0 | Import packaged levels or assets |
| Event copy/paste | Copy single events and paste between levels (2.0) | Reuse patterns across charts |
| Easing controls | OutIn variant for ease types (1.9.1); errors show beat and angle (2.0) | Debug movement and timing issues |
| Non-Latin support | Editor UI and RTF support non-Latin characters (2.0) | Chart with non-English text safely |
| Manifests and variants | Variant creation validated against manifest system (1.9.1) | Keep level variants organised |
| Restricted RTF fonts | Font list updated 1.9.1 | Avoid unsupported font tags |

The editor is a full event system, not a paint-only tool. If you know another rhythm game's chart editor, expect a similarly detailed event list: eases, booleans, rotation and scale influences, text decorations and camera settings all appear in official patch notes.

## Common Pitfalls from Official Fix Lists

The patch notes also double as a list of bugs you might hit or avoid:

- **Arrow keys and hold ends.** Fixed in 1.7.1; if hold ends do not move with arrow keys, update to the current build.
- **Scale and rotation influence together.** A 1.7.1 fix addressed using scaleinfluence and rotationinfluence at the same time.
- **Hold eases outside normal ranges.** 1.9.1 notes that certain hold eases outside normal ranges no longer reduce angle leniency.
- **Case sensitivity on Linux and Mac.** 2.0 fixed case sensitivity issues playing certain custom levels on Linux and Mac; use consistent file casing in your level folders.
- **Non-Latin characters in bbzip.** Fixed in 2.0; avoid mixing non-Latin file names in archives if you are on an older build.
- **String fields reverting.** Fixed in 1.4.1; keep backups if you use an old version.
- **RTF newline tags.** 1.4.1 fixed `\n` handling in RTF.
- **Overlapping paddles and barelies.** 2.0 fixed a note hit bug where overlapping paddles could register barelies.
- **Hidden variants.** 2.0 fixed a crash when loading a level with all variants marked hidden.

## Charting Design Principles

These are editorial recommendations based on Beatblock's official design: the main game teaches block types one at a time, has unique visuals per song, and uses combined mechanics in Fusion levels.

- **Teach before you test.** Mirror the main game: give the player one mechanic alone for a few bars, then combine it with another.
- **Keep visual effects readable.** The store description jokes that visuals can "mess with you", but for user-made charts avoid hiding notes behind dense decos. The official Focus Mode exists because visual clutter matters.
- **Use difficulty labels or variants.** The game supports variants and manifests. Use them for easier or harder versions instead of forcing one chart to serve everyone.
- **Test on both keyboard/mouse and controller.** Steam lists Full controller support and Mouse Only Option; your chart should feel fair on both.
- **Credit the music.** Steam Workshop has UGC Standards; only upload tracks you have the right to use, and follow the official rules.

## Sharing and Using Custom Levels

To play other players' charts, use Steam Workshop; the Workshop page says it hosts user-made levels and costumes, and the 1.9.1 patch fixed inconsistent Workshop behaviour when the game was launched outside Steam. For how Workshop subscriptions, custom levels menus and hand-installed folders work in practice, continue to the [Workshop and custom levels guide](/guides/workshop-custom-levels).

If you want to understand the mechanics you are charting, read the [songs and atoms guide](/guides/atoms-songs-marathon) and the [beginner guide](/guides/beginner-guide). For the full achievement list that includes custom-chart-relevant goals like S and P ranks, see the [achievements guide](/guides/achievements-guide).
