---
title: "The Mound Interactive Map: Third-Party Map, Mods & Caveats"
description: "No official interactive map exists for The Mound: Omen of Cthulhu. What the third-party Gamer Guides map covers, how the MiniMap Mod works, and what to avoid."
category: "Guides"
version: "1.0"
updated: "2026-12-16"
date: "2026-12-16"
keywords:
  - "the mound interactive map"
  - "the mound omen of cthulhu interactive map"
  - "the mound map"
  - "the mound minimap mod"
  - "the mound fort logbook map"
  - "the mound map markers"
  - "the mound omen of cthulhu map guide"
related:
  - maps-locations-guide
  - controls-settings-guide
  - extraction-guide
  - ox-cart-guide
  - walkthrough-guide
  - beginner-guide
  - updates-patch-notes
sources:
  - tier: "Official"
    title: "The Mound: Omen of Cthulhu — Steam store page"
    url: "https://store.steampowered.com/app/2569760/The_Mound_Omen_of_Cthulhu/"
    date: "accessed 2026-12-16"
    text: "Store page: 'Discover abandoned forts during your expedition and recover their logbooks to unlock them as new starting point for future expeditions.' Also describes the galleon hub for up to 4 players and selecting a destination before rowboating in. No link to an official web-based interactive map appears on the store page."
  - tier: "Official"
    title: "The Mound: Omen of Cthulhu — Steam news hub (patch notes 1.01 to 1.06)"
    url: "https://store.steampowered.com/news/app/2569760"
    date: "accessed 2026-12-16"
    text: "Official patch notes reviewed for map-related lines: patch 1.01 says 'players can now remain on the mainland as long as they can survive' and 'The Map item no longer behaves like the Medallion item'; launch notes say 'Hand-drawn art pieces now accompany logbook narrations on the rowboat map'; patch 1.05 says 'Fixed the orb from the Mound level not handling damage properly'. The notes describe the mainland, the rowboat map and logbook unlocks, not a published interactive map."
  - tier: "Community"
    title: "Gamer Guides — The Mound: Omen of Cthulhu Maps"
    url: "https://www.gamerguides.com/the-mound-omen-of-cthulhu/maps"
    date: "accessed 2026-12-16"
    text: "Third-party interactive map hub with one map and hundreds of markers (the counter showed roughly 680 to 809 markers across checks, plus a handful of community markers). Its database entries list coordinates (for example, a Fort logbook entry with 13 locations in The Jungle, White Beach, Rio Verde, Cliffs of Ibara, Shambler's Hunting Grounds, Abandoned Mapuche Settlement and The Watching Trees). Some features such as unlimited markers and personal notes sit behind a login. The region labels are third-party, not developer-published names."
  - tier: "Community"
    title: "Nexus Mods — MiniMap Mod for The Mound: Omen of Cthulhu"
    url: "https://www.nexusmods.com/themoundomenofcthulhu/mods/12"
    date: "accessed 2026-12-16 (mod version 1.1.3)"
    text: "Mod by DogSay, version 1.1.3, about 30 KB. Adds a configurable HUD minimap built from the game's own hand-drawn area maps, plus player-position and extraction-point markers. Options include square or circular layout, north-up or rotate-with-camera, zoom/size/position/opacity, independent player and extraction marker sizes, and an expanded map key (default M). Requires UE4SS for The Mound, with optional Mod Settings. Install path is the game's Binaries/Win64 folder with ue4ss/Mods/MiniMapMod/Scripts/main.lua and config.ini. Posts report a multiplayer bug where the host's own arrow does not move while a client's does; the mod does not add POI dots for altars or tablets."
  - tier: "Editorial"
    title: "How to weigh the map options and what to distrust"
    url: "https://themoundwiki.vercel.app/guides/interactive-map-guide"
    date: "2026-12-16"
    text: "The recommendation to use third-party maps only as collectible locators, not as an official region atlas, and the order of options in the comparison table are our synthesis of the sources above alongside our existing maps and navigation research."
---

# The Mound Interactive Map: What Exists and What to Watch For

**There is no official interactive map for The Mound: Omen of Cthulhu.** The map most players find is the third-party **Gamer Guides** interactive map, which tracks collectibles, logbooks and other markers. On PC, the **MiniMap Mod** on Nexus Mods adds a configurable in-game minimap. Everything else — the in-game map, fort logbooks and the rowboat map — is the game's own navigation layer.

## Is there an official interactive map?

No. The official Steam store page and the patch notes describe how navigation works in-game — the mainland expedition area, the galleon hub, fort logbooks that unlock new starting points, and the hand-drawn art that accompanies logbook narrations on the rowboat map — but they do not link to a browser-based interactive map.

That matters because several sites publish region lists and point-of-interest tables as if they were official. Our [maps and navigation guide](/guides/maps-locations-guide) re-tested the common third-party region names against all 40 official Steam announcements and 576 Steam reviews: **every one of the fourteen names returned 0 hits in both corpora**. The developer has never named an island-select map or a "Shallow Graves" style zone list. Treat map markers as community data, not as an official atlas.

## Map options at a glance

| Option | What it gives you | Cost and requirements | Status |
|---|---|---|---|
| **In-game map** | Map screen with markers and logbook-related points; opens with **M** on keyboard (D-Pad Up on controller per our controls guide) | Included in the game | Official |
| **Fort logbooks** | Recover them during expeditions to unlock new starting points for future runs | Found in the world; progress is on the store page | Official |
| **Rowboat map** | The hub map where logbook narrations play back with hand-drawn art | Included; tied to the logbook loop | Official |
| **Gamer Guides interactive map** | One third-party map with hundreds of collectible and logbook markers, coordinates and community markers | Free to browse; unlimited markers and personal notes behind login | Third-party |
| **Nexus MiniMap Mod** | Configurable HUD minimap built from the game's own hand-drawn maps, with player and extraction markers | PC only; requires UE4SS; third-party mod | Third-party |
| **Official web interactive map** | — | — | **Does not exist** as of 2026-12-16 |

## The third-party interactive map: Gamer Guides

The Gamer Guides map hub is the main browser-based interactive map for the game. It presents a single map with hundreds of markers — the counter on the page showed roughly 680 to 809 markers across checks, plus community markers — and its database entries carry X/Y coordinates and short location notes. Its collectible coverage includes things like fort logbooks, treasures and creature-codex entries.

Two practical warnings before you rely on it:

- **The region labels are third-party.** Entries use names such as The Jungle, White Beach, Rio Verde, Cliffs of Ibara, Shambler's Hunting Grounds, Abandoned Mapuche Settlement and The Watching Trees. Those names are how the third-party guides organize the map; they are not how the developer names places, and our corpus check found no official use of them. Use the coordinates and screenshots to locate a collectible; do not build route plans around a named zone as if it were an official region.
- **Marker counts change.** The hub counter varies as markers are added or edited, so a count you read on one day may not match the next. Treat the map as a living community resource rather than a fixed reference.

## The MiniMap Mod (Nexus Mods)

If you want a minimap inside the game rather than a browser tab, the **MiniMap Mod** by DogSay on Nexus Mods is the option players use. The current file is **MiniMap Mod 1.1.3** (about 30 KB). It builds the HUD minimap from the game's own hand-drawn area maps rather than drawing a new map from scratch.

| Feature | What the mod adds | Notes |
|---|---|---|
| HUD minimap | A minimap loaded from the game's hand-drawn area maps | Does not add new map content |
| Player and extraction markers | Separate player-position and extraction-point markers | Marker sizes are configurable |
| Layout and zoom | Square or circular layout; north-up or rotate with camera; zoom, size, position and opacity | Adjustable in config |
| Expanded map view | Opens an expanded map view (default **M**) | Auto-hides when no valid map exists |
| Requirements | UE4SS for The Mound; optional Mod Settings for in-game config | Install under `The Mound\TheMound\Binaries\Win64`, then confirm `Win64\ue4ss\Mods\MiniMapMod\Scripts\main.lua` and `config.ini` exist |
| Multiplayer bug | Mod posts report the host's own arrow does not move while a client's does | Community-reported; no fix stated in the listing |
| POI dots | Does not provide toggles for altars, saints, music tablets or wine bottles | Posts request this feature |

Two caveats come with any mod: it is third-party and not supported by the developers, and a game patch can break a mod that hooks into the UI. Check the mod's version and posts after a patch before blaming the game. Nexus lists the file as virus-scan safe; that is a platform scan, not a guarantee, so back up your saves before installing anything.

## What the in-game map actually does

The in-game map opens with **M** on keyboard (D-Pad Up on controller per the [controls and settings guide](/guides/controls-settings-guide), though control mappings can change with updates). It is not an interactive web map; it is a map screen you check during a run.

The pieces that matter:

- **Fort logbooks unlock new starting points.** The store page states: *"Discover abandoned forts during your expedition and recover their logbooks to unlock them as new starting point for future expeditions."* The [walkthrough guide](/guides/walkthrough-guide) treats logbook recovery as the main progression loop.
- **The rowboat map carries the story.** Launch notes say *"Hand-drawn art pieces now accompany logbook narrations on the rowboat map."* That is where logbook narration plays back.
- **The "Map item" is a consumable, not a menu.** Patch 1.01 fixed a bug where *"The Map item no longer behaves like the Medallion item"*, confirming there is an item called the Map that is distinct from the treasure-locating Medallion.
- **The mainland is contract-scoped and varies.** You pick a destination from the galleon hub before rowboating in, and patch 1.01 let players *"remain on the mainland as long as they can survive"*. A static coordinate map cannot promise the same layout every run.

## How to use third-party maps without getting burned

1. **Use the map to find a collectible type, not to learn official geography.** If a marker shows a logbook in a location, verify it in your run; if a site says "northeast corner of Shallow Graves", remember that region name is not from the developer.
2. **Recover every fort logbook you find.** It is the only documented way to open new starting points (store page).
3. **Fix your landing point before moving inward.** Every run is an out-and-back; extraction is the walk you already made once. The [extraction guide](/guides/extraction-guide) covers the return trip.
4. **Check the patch date on any map claim.** The game has had patches 1.01 through 1.06; map item behaviour, rowboat art and the Mound level have all been touched.
5. **In co-op, confirm routes verbally.** Sanity effects can distort navigation for individual players near Mound-adjacent areas; the [sanity guide](/guides/sanity-guide) covers that, and the minimap mod's host-arrow bug is another reason not to rely on a single player's HUD.

## FAQ

**Is there an official interactive map for The Mound?**
No. The developers publish patch notes and the store page, not a browser interactive map. Gamer Guides is third-party; the MiniMap Mod is community-made.

**Does the Gamer Guides map show fort logbooks?**
Yes. Its database includes a Fort logbook entry with 13 listed locations and coordinates, alongside collectibles and other categories. Remember that its region labels are third-party names.

**Is the MiniMap Mod safe to install?**
It is a third-party UE4SS mod listed on Nexus Mods with a virus-scan badge. It requires UE4SS and optional Mod Settings, and you install it into the game's `Binaries/Win64` directory. Back up saves and re-check the mod page after game patches.

**Can I use the interactive map on console?**
There is no official web map to use on console; the third-party Gamer Guides map is a website you can open on any device, and the MiniMap Mod is a PC mod.

**Why do map guides name places the game never mentions?**
Because third-party guides coined them to organize markers. Our corpus check of the 40 official announcements and 576 reviews found 0 hits for those names; use them as labels, not as official locations.

## Related guides

- [Maps & Navigation Guide](/guides/maps-locations-guide) — what the game actually calls its places and what was rewritten
- [Controls & Settings](/guides/controls-settings-guide) — key bindings including the map key
- [Extraction Guide](/guides/extraction-guide) — the route back to the landing point
- [Ox Cart Guide](/guides/ox-cart-guide) — the mobile base that anchors your route
- [Walkthrough Guide](/guides/walkthrough-guide) — the logbook progression loop
- [Updates & Patch Notes](/guides/updates-patch-notes) — patch-by-patch changes
