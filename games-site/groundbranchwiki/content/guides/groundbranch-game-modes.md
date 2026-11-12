---
title: "GROUND BRANCH Game Modes: Operations and Extraction"
description: "GROUND BRANCH game modes for 1.0: how the Operations campaign and its hotspots work, what Chapter 1 adds, and the complete Extraction PvE rules."
category: "Game Modes"
version: "1.0"
updated: "2026-11-12"
date: "2026-11-12"
keywords:
  - "ground branch game modes"
  - "ground branch operations mode"
  - "ground branch extraction mode"
  - "ground branch prologue"
  - "ground branch chapter 1"
  - "ground branch co-op"
  - "ground branch pvp"
related:
  - groundbranch-maps
  - groundbranch-weapons
  - groundbranch-multiplayer-coop
  - groundbranch-beginner-guide
sources:
  - tier: "Official"
    title: "Steam store page — GROUND BRANCH"
    url: "https://store.steampowered.com/app/16900/"
    date: "2026-07-16 (published); 2026-11-12 (accessed)"
    text: "Steam store page (https://store.steampowered.com/app/16900/, accessed 2026-11-12): GROUND BRANCH from BlackFoot Studios and MicroProse, tagged Action / Indie / Simulation, released 16 July 2026, Windows only with no console version announced, appid 16900; the store description frames it as a thinking-man's first-person shooter with in-depth character and weapon customization."
  - tier: "Official"
    title: "Steam announcement — Build Update #064, version 1.0"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-07-16 (published); 2026-11-12 (accessed)"
    text: "Official V1.0 release notes (https://store.steampowered.com/news/app/16900, accessed 2026-11-12): the Operations Menu and hotspot selection, the Northwest Pakistan hotspot with missions Onyx Flame and Gilded Arrow, fully voiced briefings by Hawk and Forge, the statement that friendly AI is absent from V1.0, the Ready Room at The Farm, the Moon Phase mission parameter, and the complete Extraction ruleset including its five-map list."
  - tier: "Official"
    title: "Steam announcement — Intel Report #034, V1.1.0 and Chapter 1"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-10-29 (published); 2026-11-12 (accessed)"
    text: "Intel Report #034 dated 29 October 2026 (https://store.steampowered.com/news/app/16900, accessed 2026-11-12): V1.1.0 with Chapter 1 scheduled for 12 November and still on Unreal Engine 4; the Persian Gulf hotspot with three missions on Tanker, Rig and Docks; per-hotspot Ready Rooms; civilian AI that runs to alarm panels; the unarmed-HVT capture mechanic; and the confirmation that friendly AI remains unavailable at Chapter 1."
---

# GROUND BRANCH Game Modes Explained: Operations, Extraction and PvP

GROUND BRANCH ships with four ways to play: the Operations campaign, the Extraction PvE rescue mode, Quick Missions, and PvP. Operations is the solo-friendly core, Extraction works solo or in co-op, and PvP needs other players. This guide covers what each mode actually asks of you in version 1.0.

## The modes at a glance

| Mode | What it is | Players | Solo viable |
|---|---|---|---|
| Operations | Story campaign launched from hotspots on an operations map | One player offline or online, or online co-op | Yes |
| Extraction | PvE rescue: free one hostage held by two AI captors | Solo or co-op | Yes |
| Quick Missions | Standalone missions launched from a Ready Room | Not stated officially | Not stated officially |
| PvP | Player versus player matches | Other players required | No |
| Defuse | Objective mode with per-map variants | Not stated officially | Not stated officially |

Two caveats before the table gets over-read. First, "Quick Missions" and "PvP" are described by the developer at the level of where you launch them and who talks on the radio, not as rule sets; the official notes do not spell out round structure, team sizes or win conditions for either. Second, Defuse appears in the official notes only as something that exists per map — one hotfix removed the plane-only Defuse variant from Airbase and adjusted a Defuse insertion point on another map — so there is no official description of its rules to summarize here.

## What Operations actually is

Operations is the campaign, and it is not a linear mission list. You open the **Operations Menu** from the main menu and browse **hotspots** — the developer describes these as CIA areas of interest — either directly on the map or from a list in the bottom-left corner of the screen. A hotspot is a place, not a mission; missions hang off it.

Version 1.0 shipped with one hotspot and a two-mission prologue. The hotspot is **Northwest Pakistan**, tagged **Kill or Capture**. The two missions are **01. Onyx Flame** and **02. Gilded Arrow**, and they unlock in that order, so a fresh save starts with Onyx Flame and nothing else.

Briefings are fully voiced. **John Hawk** and the team handler **Forge** carry the dialogue, and the briefing text box has play, pause and replay controls along its top edge, so you can re-listen to a paragraph instead of restarting it.

The critical structural fact for anyone planning a session: **Operations has no friendly AI in version 1.0.** The developer states this plainly, says friendly AI will return with new missions in Chapter 1, and later confirms it needs longer than that — it is still officially unavailable at Chapter 1. Until it lands, Operations is a one-player experience: offline alone, online alone, or online in co-op with other people. There is no squad of AI teammates to order around, and no official date for when there will be.

The Ready Room at **The Farm** (Camp Peary, the training map) is the hub: it is where you start quick missions, online matches and the Prologue. From version 1.1.0, each hotspot gets its own Ready Room instead of sharing one.

That Ready Room detail matters more than it sounds. Because The Farm is a training map with a shooting range, the Prologue is the campaign content you can rehearse, and the shooting range is where you test the loadout you will take into it. The [maps reference](/guides/groundbranch-maps) covers what The Farm gained in 1.0.

## Chapter 1 and the Persian Gulf hotspot

Chapter 1 arrives with version 1.1.0, scheduled for November 12 per the October 29 Intel Report — not shipped at the time of writing, and still on Unreal Engine 4 rather than the announced Unreal Engine 5.8 migration.

What it adds to Operations:

- A second hotspot, **Persian Gulf**, with **three missions** played on **Tanker**, **Rig** and **Docks**. Docks received a small modification specifically for its mission.
- The first **campaign-exclusive Ready Room**, and per-hotspot Ready Rooms generally. Northwest Pakistan gets the same treatment: briefings and kit-up happen in a makeshift operations centre inside local housing rather than at The Farm.
- Civilian AI, which changes how a mission plays. Civilians wander the level, and on spotting a threat they run to the nearest **alarm panel**, press it, then head for a predetermined hiding place. Alarm panels are a new interactive actor that both players and AI can trigger, and raising the alarm fires a formal game event rather than being background noise.
- A new **HVT prototype** for capture work. The high-value target is unarmed and guarded by its own AI squad; once every guard is down, the HVT surrenders and kneels, and a player can walk up and take it into custody, at which point it joins that player's squad.

Friendly AI is explicitly not part of that list. Chapter 1 widens the campaign and does not solve the squad problem.

## Extraction: the full ruleset

Extraction is the new PvE mode in 1.0 and the one with rules specific enough to plan around. You are a rescue element — a team, or a single player — against enemy AI guarding one friendly hostage.

The guard detail is exactly **two captor AI**, and their only job is watching the prisoner. That narrow job is also the mode's pressure valve: captors react to what they see and hear, and the moment they register fighting, their **morale** bar starts dropping. Morale **does not refill**. When it empties, the captors execute the hostage and the run is over. You cannot reset the clock by breaking contact and waiting.

Interacting with the hostage runs through the **Command Menu**, bound to **K** by default.

| Command | What it does |
|---|---|
| Follow Me | Free to issue, and the hostage follows you. It mirrors your movement speed and stance while following. |
| Move To | Sends the hostage running to a position you designate. |
| Take Cover | Sends the hostage to the nearest available cover, where it crouches. |

In co-op, the hostage obeys **the last player who interacted with it**. That is deliberate — it lets one player hand the hostage to another mid-move instead of the AI splitting attention between two commanders. It also means a stray command from a teammate overrides yours, so agree on who is walking the hostage before you move.

Enemy counts per map run from **10 to 30**. Extraction is playable on **Airbase, Compound, Hospital, Small Town and Tanker**.

Two known issues are worth planning around, both officially listed. The hostage may fail to path through a few specific spots on **Tanker**; when it gets stuck, reroute it. And the hostage can slow down, with the effect more pronounced after multiple players have interacted with it — another argument for one handler. Both are in the notes as known issues, not as fixed behaviour.

## What Extraction demands tactically

The morale rule inverts normal shooter instincts. In most modes a botched entry costs you health; in Extraction it costs you the objective, permanently, because captor morale never recovers. A firefight the captors can hear is a losing trade even when you win it.

That makes the mode a stealth problem with a noisy floor, and the 1.0 AI rewrite is what enforces it. Impacts generate suppression and location information even when the AI has not seen you, and can trigger flight without line of sight. Guards are leashed to guard points and cannot leave their assigned radius, but they turn toward sound — so noise pulls attention in a direction without pulling the guard out of position. In practice you can move a captor's attention without moving the captor, which is the whole game.

Two consequences. Control when the first shot happens, and prefer one clean shot over an exchange. The suppressed MK3 pistol is the tool the developer flags for quiet sentry removal in controlled situations; the [weapons guide](/guides/groundbranch-weapons) covers what it is and is not good for. And plan the hostage's exit before you trigger anything: Follow Me mirrors your stance, so a long prone crawl moves the hostage at crawl speed too.

## Quick Missions and PvP

Quick Missions and PvP share a launch point — the Ready Room — and share a piece of design: **Forge** cuts in on comms at key events, such as restating the objective when a mission starts.

Version 1.0 added a **Moon Phase** mission parameter. It sets night brightness anywhere between new moon and full moon, chosen before deployment or from the Ops Board. Moonlight casts shadows, and the developer's framing is that shadow becomes near-perfect concealment — so the parameter is a difficulty dial for night work, not just a look.

What the official notes do not give you is round structure for PvP: no team sizes, no round count, no win conditions, and no description of a server browser. If you are coming from another tactical shooter expecting a documented competitive ruleset, this is the gap. Treat PvP as "exists, launches from the Ready Room, has maps built for it" — Creek, for example, was overhauled into a PvP and quick-PvE-only map — and read the hosting screens in your own build rather than a guide.

## Which mode to play first

If you are alone, start with the Operations Prologue. It is the only content with authored briefings, it teaches the movement and AI behaviour the rest of the game assumes, and it runs offline. Then play Extraction on **Compound** or **Small Town** to learn the loop before **Tanker**, whose hostage pathing has known trouble spots.

If you have people, co-op the Prologue and then Extraction. The hostage hand-off mechanic is the one place where a second player genuinely changes the problem rather than just adding a gun. PvP is the third step, not the first: it assumes you already know the maps, and there is no official material that teaches them for you.

New to the game entirely? Start with the [beginner guide](/guides/groundbranch-beginner-guide), then read the [multiplayer and co-op guide](/guides/groundbranch-multiplayer-coop) before your first session with other people. If the Command Menu key does not suit you, the [settings and controls guide](/guides/groundbranch-settings-controls) covers rebinding, and rebinding K to something reachable without leaving the mouse is the single most useful change for Extraction.

## What is still undocumented

Three gaps are worth stating rather than papering over.

**Defuse rules.** The mode is referenced in the official notes only through map fixes — removing Airbase's plane-only Defuse variant, adjusting a Defuse insertion point elsewhere. There is no official description of how a round is won, how many sites exist, or what the map variants change.

**Quick Mission rules.** The notes say where you launch them and that Forge may narrate objectives; they do not list mission types or parameters beyond Moon Phase.

**Extraction on other maps.** The mode's official map list is five maps. Whether later maps join it has not been announced, and Chapter 1's three Persian Gulf maps are not on the list.
