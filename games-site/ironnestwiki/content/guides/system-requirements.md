---
title: "System Requirements & Performance — Iron Nest Wiki"
description: "IRON NEST: Heavy Turret Simulator PC system requirements — minimum and recommended specs, DirectX version, storage, install and map size, and performance notes from the demo."
category: "Reference"
version: "1.1"
updated: "2026-12-20"
keywords:
  - "iron nest system requirements"
  - "iron nest pc requirements"
  - "iron nest minimum specs"
  - "iron nest performance"
  - "iron nest fps"
  - "iron nest size"
  - "iron nest download size"
  - "iron nest install size"
  - "iron nest map size"
related:
  - "beginner-guide"
  - "controls-guide"
  - "map-terrain-guide"
  - "map-measurements-guide"
sources:
  - tier: "Official"
    title: "Steam store page — IRON NEST: Heavy Turret Simulator (app 2950790)"
    url: "https://store.steampowered.com/app/2950790/"
    date: "2026-12-20 (accessed via appdetails API)"
    text: "Minimum and recommended specs (64-bit OS, CPU, RAM, GPU, DirectX 10, 5 GB available space) are quoted per the official Steam store listing. Store description also lists '15x Regions', 'Interactive Tactical Map' and 'Manual Control of a 5,000 Ton Turret'."
  - tier: "Official"
    title: "GOG.com — IRON NEST: Heavy Turret Simulator"
    url: "https://www.gog.com/en/game/iron_nest_heavy_turret_simulator"
    date: "2026-12-20 (fetched)"
    text: "Lists 'Storage: 5 GB available space' for both minimum and recommended specs, '15x Regions', 'Manual Control of a 5,000 Ton Turret' and 'thousands of tons of machinery'. GOG FAQ: officially supported on Windows."
  - tier: "Community"
    title: "Iron Nest Wiki — Tactical Map & Measurements Guide"
    url: "https://ironnestwiki.vercel.app/guides/map-measurements-guide"
    date: "2026-12-20 (internal reference)"
    text: "The 20x10 grid with 10x10 sub-grids and the 1,000 m / 100 m cell sizes are community-documented from the demo and launch build; real-world performance observations from the demo are player-reported."
---

# System Requirements & Performance

> Launch Version / Updated: December 20, 2026

IRON NEST: Heavy Turret Simulator is a Windows PC game on Steam with modest requirements — most of the load is physics, audio and the hand-built machinery animations. The tables below are taken from the official Steam store listing.

---

## Official System Requirements (per the Steam Store Listing)

### Minimum

| Component | Requirement |
|---|---|
| **OS** | 64-bit processor and OS |
| **CPU** | Intel Core i5-4460 / AMD FX-8350 |
| **RAM** | 4 GB |
| **GPU** | Intel UHD Graphics / AMD Vega 8 (integrated) |
| **DirectX** | Version 10 |
| **Storage** | 5 GB |

> The store listing notes the minimum spec targets roughly **30 FPS at 720p low settings**, and recommends a dedicated GPU for a comfortable experience.

### Recommended

| Component | Requirement |
|---|---|
| **OS** | 64-bit processor and OS |
| **CPU** | Intel Core i5-8400 / AMD Ryzen 5 2600 |
| **RAM** | 8 GB |
| **GPU** | NVIDIA GTX 1060 6GB / AMD RX 580 8GB |
| **DirectX** | Version 10 |
| **Storage** | 5 GB |

---

## Performance Notes

Community reports from the demo suggest:

- **CPU-bound at load-in** — the turret's interior is fully simulated; frame drops are most likely right after station transitions.
- **Audio does heavy lifting** — the recoil and machinery sound design is a feature; don't silence it for a few FPS if you can help it.
- **Integrated GPUs run it, but at minimum settings.** The game's interiors are stylized dieselpunk; medium settings at 1080p look nearly identical to high for most players.
- Demo players on mid-range hardware (GTX 1060-class) at 1080p generally reported smooth frame pacing.

---

## Launch-Day Checklist

- **64-bit OS required** — 32-bit systems are not supported.
- **DirectX 10 minimum** — most modern systems exceed this.
- **5 GB free storage** for the install.
- **Cloud saves and Steam Family Sharing** are supported, so multi-PC households can share the campaign progress.

---

## How Big Is IRON NEST? Install, Download and Map Size

Searches for "IRON NEST size" can mean either the install/download size of the game or the size of the battlefield. Here is what the official listings actually state, and what they leave unanswered.

| Question | Figure | Basis |
|---|---|---|
| Storage required (install) | **5 GB available space** — listed for both the minimum and recommended specs | Official Steam store listing; official GOG store page |
| Download vs on-disk size | No separate download figure is published by the developer. The official number is the 5 GB "available space" requirement; the actual Steam client download and on-disk usage can differ from it | Steam and GOG listings do not publish a separate download size |
| Campaign size (map) | **15 regions** | Official Steam and GOG store descriptions ("15x Regions") |
| Tactical map grid | 20×10 main grid with 10×10 sub-grids; 1,000 m and 100 m cells | Community-documented from the demo and launch build; see the [Tactical Map & Measurements Guide](/guides/map-measurements-guide) |
| Turret scale | A **5,000-ton turret** ("thousands of tons of machinery") | Official store descriptions (Steam and GOG) |
| Platform | **Windows only** — no Mac or console version at launch | Official GOG FAQ (Windows supported); Steam store is Windows PC |
| Map dimensions in km | **Not published** — the official material gives the region count (15) but no kilometre or square-kilometre figures | Official Steam and GOG listings |

The 5 GB figure is a storage requirement, not a promise that the download is exactly 5 GB: keep at least 5 GB free before installing, and expect the Steam client to report its own download and on-disk sizes. The map is large by region count (15), not by a published area measurement; within a region, the tactical map's 20×10 grid and sub-grids are the scale you actually work in.

For what those 15 regions contain and how terrain changes your shots, read [Regions, Terrain & Map Strategy](/guides/map-terrain-guide). For the coordinate system and cell sizes, see [Tactical Map & Measurements Guide](/guides/map-measurements-guide).

---

## FAQ Cross-Reference

- Is it on Mac or console? **No** — Windows/Steam only (see the [FAQ](/faq)).
- Is there a demo to test performance before buying? **Yes** — the free demo on Steam runs the same engine; if the demo runs, the full game will.
