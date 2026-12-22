---
title: "VOID/BREAKER Beginner Guide: Movement, Mods and First Runs"
description: "How VOID/BREAKER actually works in your first two hours: the run loop, dash and grapple movement, destruction, gun modding, hacks and what to buy first."
category: "Beginner"
version: "1.0"
updated: "2026-12-23"
date: "2026-11-06"
keywords:
  - "void breaker guide"
  - "void breaker beginner guide"
  - "void breaker walkthrough"
  - "void breaker tips"
  - "voidbreaker tips"
  - "void breaker tips and tricks"
  - "void breaker scream trigger"
  - "voidbreaker scream trigger"
  - "scream trigger void breaker"
  - "scream trigger"
  - "void breaker movement"
  - "void breaker gun modding"
  - "void breaker how to play"
  - "void breaker first run"
  - "voidbreaker mods"
  - "void breaker mods"
  - "void breaker nexus mods"
  - "void breaker steam workshop"
  - "void breaker vr mod"
  - "void breaker corrupted mods"
  - "void/breaker corrupted mods"
  - "voidbreaker corrupted mods"
  - "corrupted mods void breaker"
related:
  - weapons-and-unlocks
  - bosses-guide
  - tier-list
sources:
  - tier: "Official"
    title: "Steam store page - VOID/BREAKER (app 2615540)"
    url: "https://store.steampowered.com/app/2615540/VOIDBREAKER/"
    date: "2026-11-06 (accessed)"
    text: "The store page defines the game as a fast-paced bullet-hell roguelite FPS and names four pillars: lightning-fast gunplay and flawless movement, infinite weapons through gun modding, environmental destruction as a core gameplay mechanic, and route choices within a run. It also states that VOID/BREAKER is a solo project by Daniel Stubbington of Stubby Games."
  - tier: "Official"
    title: "Steam announcement - ASCENSION major update (June 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721196787"
    date: "2026-06-07"
    text: "The update notes explain that a tutorial section now requires players to dash through a wall of projectiles to demonstrate the dash's i-frame capability, that boss attacks themselves now release tetherable debris instead of relying on boss pillars, and that the 'body mod' category was renamed 'passive mod'."
  - tier: "Official"
    title: "Steam announcement - HARD RESET major update (February 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1824644522848327"
    date: "2026-02-17"
    text: "HARD RESET added wallrunning from the start of Zone 4, the SMG, five new enemies, the SHIELDED variant that must be hit in melee before it can take damage, six new modules with their exact effects, and economy changes including shop rerolls with Voidium and automatic first-tier unlocks when a hack is decrypted."
  - tier: "Official"
    title: "Steam announcement - RECALIBRATION update (April 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1829528821307253"
    date: "2026-04-09"
    text: "This update lists 19 modules with their effects, changes melee damage to scale with enemy health, adds the Laceration status (stacked Laceration increases melee damage), and adds the Recycler, which lets players recycle unwanted mods for credits once the Recycler hack is bought."
  - tier: "Official"
    title: "Steam announcement - 1.0 launch and patch notes (November 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848557880480269"
    date: "2026-11-04"
    text: "The 1.0 notes confirm Zone 6 and the finale boss, runs that can be completed linearly across zones 01-06 after the narrative, a museum endgame hub, the chassis terminal being accessible immediately, and 80 Steam achievements in total."
  - tier: "Official"
    title: "Steam appdetails API - app 2615540 (categories)"
    url: "https://store.steampowered.com/api/appdetails?appids=2615540&l=english&cc=us"
    date: "2026-12-16 (accessed)"
    text: "appdetails lists Single-player, Steam Achievements, Full controller support, Steam Cloud and Family Sharing categories, with no Workshop field. The Steam Community workshop URL for app 2615540 redirects to the general Workshop hub, so there is no Steam Workshop listing for the game."
  - tier: "Community"
    title: "Nexus Mods - 999reroll (VOID/BREAKER mod 10)"
    url: "https://www.nexusmods.com/voidbreaker/mods/10"
    date: "2026-12-16 (search index; direct fetch blocked)"
    text: "By lz5606, version 1.0.0 dated 29 November 2026. Raises the chest reroll cap to 999 via UE4SS installed into VOIDBREAKER/Binaries/Win64; config.lua sets MaxRerolls and ResetUsedFlag; writes nothing to save files; single-player/offline only."
  - tier: "Community"
    title: "Nexus Mods - Ragdolls Persist for Longer (VOID/BREAKER mod 8)"
    url: "https://www.nexusmods.com/voidbreaker/mods/8"
    date: "2026-12-16 (search index; direct fetch blocked)"
    text: "By Beakless. Keeps normal enemy corpses for 120 game seconds before the vanilla disintegration so ragdolls stay live physics objects; requires a compatible UE4SS build in VOIDBREAKER/Binaries/Win64; LifetimeSeconds configurable in config.lua; no save-file changes."
  - tier: "Community"
    title: "GitHub - helpimaghost/VOIDBREAKER-VR (UEVR profile) + PCVR Central listing"
    url: "https://github.com/helpimaghost/VOIDBREAKER-VR"
    date: "2026-12-16 (search index)"
    text: "Community UEVR profile for VOID/BREAKER installed through UEVR from uevr.io with SteamVR/OpenXR. Reports note the April 2026 recalibration update moved the game to UE 5.7 and broke UEVR until the profile caught up."
  - tier: "Official"
    title: "Steam discussion - scream_trigger.mic corrupted firemode (developer reply)"
    url: "https://steamcommunity.com/app/2615540/discussions/3/568176624311321436/"
    date: "2026-11-09 (posted); 2026-11-10 (developer reply)"
    text: "Developer liv replies: 'we are aware of some issues with the SCREAM_TRIGGER.MIC not working. It will go off of your System Default Mic, so ensure that is the correct one!' The thread is marked as answered by that reply."
  - tier: "Official"
    title: "Steam discussion - Use of (spoiler) limited on systems with many devices (developer reply)"
    url: "https://steamcommunity.com/app/2615540/discussions/3/571554831822713934/"
    date: "2026-11-14 to 2026-11-16"
    text: "Player reports Scream_trigger.mic fails to find the correct audio device on nonstandard audio setups; another player with two mics and a virtual device says the game picks the wrong mic. Developer liv on 16 November 2026: 'we're aware of some issues with the SCREAM_TRIGGER.MIC and are looking for a solution!'"
  - tier: "Community"
    title: "Steam discussions - Scream Trigger bug reports (four threads)"
    url: "https://steamcommunity.com/app/2615540/discussions/3/568176624311311383/"
    date: "2026-11-04 to 2026-11-12 (accessed 2026-12-17)"
    text: "Four threads: 'Scream Trigger Issue' (9 Nov, works normally unless a Discord call holds the mic), 'scream_trigger item not working' (11 Nov, must enable the fire mode on the weapon wheel; stops after pause or opening inventory/map, developer liv flagged it), 'Scream Trigger permanently stops working after corruptor' (4 Nov, v1.0.7_4488, developer liv logged it; save/quit/resume workaround confirmed 12 Nov), and the v1.0.8_4488 'scream_trigger.mic corrupted firemode isn't working' thread."
  - tier: "Official"
    title: "Steam announcement - Version 1.0.11 Patch Notes (27 November 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852990205"
    date: "2026-11-27"
    text: "Latest VOID/BREAKER patch note checked for a SCREAM_TRIGGER.MIC or microphone fix; none is listed."
  - tier: "Third-party"
    title: "VOID/BREAKER Guide — What Is VOID/BREAKER?"
    url: "https://voidbreakerguide.wiki/guides/what-is-void-breaker/"
    date: "checked 2026-11-26 (game version 1.0); 2026-12-18 (accessed)"
    text: "Advises treating bullets as terrain — 'read and slide through, not tank' — and stacking three modules around synergies rather than raw upgrades (examples: freezing projectile, ricochet that seeks the nearest target, infinite ammo for six seconds). Hacks persist across runs and decrypting a hack now grants its first tier; modules reset at the end of a run. Fragmented zones hide schematics that permanently add modules to the loot pool. Revised for 1.0, hotfix 1.0.8."
  - tier: "Official"
    title: "Steam Community - VOID/BREAKER achievements list (app 2615540)"
    url: "https://steamcommunity.com/app/2615540/achievements/"
    date: "2026-12-23 (accessed)"
    text: "Steam lists the achievement descriptions verbatim: [ACHIEVEMENT[]CORRUPT] — 'Have at least 3 corrupted modules equipped at once.'; GAME/BREAKER — 'Equip a corrupted module'; Dark Influence — 'Use 50 corruptors'. Steam global stats give ACH_Corrupt a 5.1% unlock rate and ACH_GameBreaker 7.4%."
  - tier: "Official"
    title: "Steam announcement - HARD RESET major update (17 February 2026) modules list"
    url: "https://steamcommunity.com/games/2615540/announcements/detail/505101901342179586"
    date: "2026-02-17 (published); 2026-12-23 (accessed)"
    text: "Under the six new modules the HARD RESET notes read: 'TheFloorIsLava - Corrupted module: damages you while touching the floor but increases overall weapon damage'."
  - tier: "Official"
    title: "Steam announcement - Chaos Terminal update (6 November 2025) new modules list"
    url: "https://steamdb.info/patchnotes/20578517/"
    date: "2025-11-06 (published); 2026-12-23 (read via Steam news feed and mirror)"
    text: "The new modules list includes 'Invoker Nuke (Corrupted)' and '360 No Scope (Corrupted)'. The notes deliberately withhold what they do: 'Wouldn't be a VOID/BREAKER update without a few new mods to mess around with. I'll let you find out what they do in-game - make sure to compare notes on Discord.'"
  - tier: "Community"
    title: "VOID/BREAKER Guide — Gun Modding: Slots, Rarity and Stacking"
    url: "https://voidbreakerguide.wiki/guides/gun-modding-system/"
    date: "2026-12-23 (accessed)"
    text: "Lists the rarity labels as Common, Uncommon, Epic and Corrupted, and says: 'Corrupted modules are the strange ones. They are powerful and they come with a condition.' Notes that rarity is not a strict power ladder, and ties the 3-corrupted achievement to the same requirement."
  - tier: "Community"
    title: "Cheatbook — Void/Breaker Cheats, Tips, Secrets and Fire Mode Mods"
    url: "https://www.cheatbook.de/files/voidbreaker.htm"
    date: "2026-12-23 (accessed)"
    text: "Describes corrupted modules as trading 'a harsh downside for large upside', gives examples (higher fire rate with forced full mag dumps, bonus damage while taking increased damage, TheFloorIsLava-style floor burn for global weapon buffs) and says 'They are run-only and safe to experiment with.'"
  - tier: "Third-party"
    title: "Cobalt Graphics — VOID/BREAKER Melee, Laceration & Dash Reset Guide"
    url: "https://games.cobaltgraphics.eu/void-breaker/guides/melee-laceration-and-dash-resets/"
    date: "2026-12-18 (accessed)"
    text: "Melee runs on a four-beat loop — approach, condition, contact, exit — with the exit chosen before committing. Laceration sources: Serrated Edge (melee hits), Critical Wounds (critical hits), Sharp Debris (destruction); pick one rather than installing all three. Melee Reclaim refreshes dash once a melee strike lands; plan the next dash landing. Revisit unlocked tutorials through Glossary/Intel; give a new gun one role and inspect its card, ammo and module slots first. In 1.0, finish the story through Zone 6's final boss and update to the current hotfix."
---

# VOID/BREAKER Beginner Guide: Movement, Mods and First Runs

VOID/BREAKER is a bullet-hell roguelite FPS where speed, destructible arenas and gun modding matter more than aim. Your first two hours should teach you the run loop, the movement tools, and how to spend Voidium. This guide covers exactly that, using only what the developer and store pages state.

## What a run actually is

A run is a sequence of zones. At Early Access launch the game shipped with zones 01 to 03, and updates added Zone 4, Zone 5 and finally Zone 6 at the 1.0 launch on 4 November 2026. [Official] The 1.0 patch notes also confirm that, once the narrative is finished, runs can be completed linearly across zones 01 to 06. [Official]

Each zone is a chain of combat arenas connected by traversal sections. You fight, you clear the area, you move on, and you choose routes. The store page describes that choice directly: "Which fights do you take? Which paths push your limits? Do you take the dangerous route for bigger rewards or play it safe?" [Official]

When you die, 1.0 added a run summary screen so you can see what ended the attempt. [Official] Death is not the end of your progress: the hub persists, your unlocks persist, and the permanent upgrade systems keep whatever you bought.

| Run layer | What it is | Resets on death? |
|---|---|---|
| Zone progress | Arenas and traversal through zones 01–06 | Yes |
| Weapon and mods | The gun you carry plus installed modules | Yes |
| Voidium and credits | In-run currency for shops and rerolls | Yes |
| Hacks | Permanent upgrades bought at the terminal | No |
| Schematics | Weapon and chassis research | No |
| Chassis | Weapon variants unlocked with Chaos Fragments | No |

## Movement is the actual skill ceiling

The store page calls the movement "fluid movement designed for high-paced action", and describes the game as "pure velocity". [Official] Four tools do most of the work.

**Sprint and slide.** Sprint is standard, and the demo patch added an Auto Sprint toggle in the settings menu. [Official] Sliding is not just flavour: several modules trigger from it. BUNNYHOP.XES drops a destructive mine when you jump out of a slide, and KNEE/BREAKER increases melee damage while sliding. [Official]

**Dash.** The dash has i-frames. The ASCENSION update added a tutorial section that requires you to dash through a wall of projectiles specifically to show that capability. [Official] This is the single most important defensive tool in the game, because it lets you pass through damage rather than around it.

**Grapple.** The grapple is a traversal tool with its own patch history: HARD RESET improved grapple cancelling and added automatic collision detection, and the 1.0 notes allow crouch to cancel a grapple for controller players. [Official] Use it to keep height and to cross gaps that would otherwise cost you seconds.

**Wallrunning.** Wallrunning arrives from the start of Zone 4, not from the first minute of the game. [Official] It was the most requested community feature and the developer rebuilt Zone 4's sightlines and combat spaces around it. The Skirmisher and Skirmisher Plus modules increase weapon damage while wallrunning. [Official]

## Destruction and the gravity tether

"Environmental destruction isn't just for show - it's a core gameplay mechanic," the store page states, and the game expects you to blast through walls, collapse structures and stagger enemies to survive. [Official]

The gravity tether is how you turn scenery into damage. Tetherable objects can be thrown at enemies, and the Hard Throw module makes every tethered object destroy the environment when thrown. [Official] Zeus Strike goes further: enemies hit by gravity-tethered objects are struck by lightning. [Official]

Against bosses, the tether is part of the fight rather than a bonus. The ASCENSION update replaced the old boss pillars with debris released by boss attacks themselves, so the objects you throw back are produced by the boss you are fighting. [Official]

## Staggering, and why full health matters

Bosses can be staggered. That has been true since the demo build, whose patch notes state plainly: "Bosses can be staggered. Minor destructible elements added." [Official]

The ASCENSION update reworked the staggering tutorial so that it requires you to reach full health first, which tells you something about the intended loop: healing is not separate from damage. [Official] The practical reading is that a stagger window is a resource you plan for, not a lucky break.

Staggering also feeds destruction. The old boss pillars existed to supply destruction chunks; the current design has boss attacks release tetherable debris instead. [Official]

## Gun modding without the overwhelm

The store page promises "limitless weapon combinations using the ultimate gun-modding system". [Official] In practice the system has three layers.

**Chassis.** A chassis is a weapon variant with its own visuals and handling. The Chaos Terminal update added 16 chassis unlocked with Chaos Fragments, and the Supporter's Pack includes 7 more. [Official] The 1.0 notes also confirm the chassis terminal can now be accessed straight away. [Official]

**Modules.** Mods come in categories, and the categories have changed over time. The current naming is passive, ability, fire mode, melee and weapon mods; "body mod" was renamed "passive mod" in the ASCENSION update. [Official] Rarity matters: the game uses common, epic, legendary and corrupted tiers, and corrupted mods trade a downside for power. TheFloorIsLava is the clean example, damaging you while you touch the floor but increasing overall weapon damage. [Official]

**Fire modes.** Every weapon now has its own tailored fire-mode mods with different stats, so a single-fire module on an automatic weapon behaves differently from the same module on a different gun. [Official]

| Layer | Where it comes from | What it changes |
|---|---|---|
| Chassis | Chaos Fragments, Supporter's Pack | Visuals and handling of a weapon |
| Passive mods | Drops, shops, chests | Always-on effects |
| Ability mods | Drops, shops, chests | Grenades, knives, mines, crit windows |
| Fire mode mods | Drops, shops, chests | How the weapon fires |
| Melee mods | Drops, shops, chests | Melee damage, dash reset, laceration |
| Weapon mods | Drops, shops, chests | Damage, fire rate, crit behaviour |

## VOID/BREAKER Mods: In-Game Modules vs Community Mods

Search "voidbreaker mods" and two different things come back. Most of the time it is the game's own module system — the passive, ability, fire-mode, melee and weapon mods covered above, which are official parts of a run. The other result is community mods: fan-made files that change how the PC game behaves.

| What people call "mods" | What it is | Where it comes from | How it is installed |
|---|---|---|---|
| Gun mods / modules | Official in-game build layer | Drops, shops, chests [Official] | Nothing to install; part of the run |
| Chassis | Official weapon variants | Chaos Fragments, Supporter's Pack [Official] | Unlock in game |
| Community mods | Fan-made tweaks and overhauls | Nexus Mods (VOID/BREAKER hub) — not Steam Workshop [Community] | UE4SS scripts placed in the game folder |
| VR profile | UEVR profile for PC VR play | GitHub `helpimaghost/VOIDBREAKER-VR` [Community] | UEVR + SteamVR/OpenXR |
| Trainers / cheat tables | Third-party tools that edit stats or currency | Mod-engine and cheat sites [Community] | Use at your own risk; not official support |

### Is there a Steam Workshop for VOID/BREAKER?

No Workshop tab is listed for app 2615540 as of 16 December 2026: Steam's appdetails response includes Single-player, Steam Achievements, Full controller support, Steam Cloud and Family Sharing, with no Workshop field, and the app's workshop URL redirects to the general Workshop hub. [Official] Community mods are distributed through Nexus Mods and GitHub instead, which is why searching for "voidbreaker mods" returns both mod pages and guides to the in-game modules. [Community]

### What community mods exist?

Two documented Nexus Mods examples show the range:

- **999reroll** (by lz5606, v1.0.0, 29 November 2026) — raises the chest reroll cap to 999. It needs a compatible UE4SS build in `VOIDBREAKER/Binaries/Win64/`; its `config.lua` exposes `MaxRerolls`, `ResetUsedFlag` and diagnostics. The mod writes nothing to save files and is single-player/offline only. [Community]
- **Ragdolls Persist for Longer** (by Beakless) — keeps normal enemy corpses for around 120 game seconds before the standard disintegration, so physics ragdolls stay interactive longer. It also uses UE4SS (`Win64/ue4ss/Mods/LongerRagdolls`), with `LifetimeSeconds` configurable and no save-file changes. [Community]

A **VR mod** also exists as a UEVR profile from `helpimaghost/VOIDBREAKER-VR`, installed through UEVR from uevr.io with SteamVR/OpenXR. Reports note that the game's April 2026 recalibration update moved to UE 5.7 and broke UEVR until the profile caught up — a reminder that unofficial mods follow the game's patches. [Community]

### Before you install a community mod

- **It is unofficial.** VOID/BREAKER is a single-player game, so there is no anti-cheat risk, but the developer does not support mods and patches can break UE4SS hooks. [Official][Community]
- **Back up your save** before installing anything that hooks the game.
- **Match the loader to the game version.** Both Nexus examples depend on UE4SS; check the mod's requirement against your build before copying files.
- **Don't confuse the two lists.** If you are looking for build advice, the [Tier List](/guides/tier-list) and [Weapons and Unlocks guide](/guides/weapons-and-unlocks) cover in-game modules — no download needed.

## VOID/BREAKER Corrupted Mods: The Risk-Reward Module Tier

Corrupted modules are **the in-game module tier that pairs a large upside with a built-in condition** — they are official parts of the gun-modding system, not community mods. Steam's own achievement text confirms how the game treats them: **GAME/BREAKER** ("Equip a corrupted module") and **[ACHIEVEMENT[]CORRUPT]** ("Have at least 3 corrupted modules equipped at once") are both in the official 80-achievement list. [Official]

| Entry | What it is | What official text or community reports say | Source |
|---|---|---|---|
| TheFloorIsLava | Corrupted module | "Damages you while touching the floor but increases overall weapon damage" — both the downside and the upside are stated | HARD RESET notes, 17 Feb 2026 [Official] |
| Invoker Nuke | Corrupted module | Listed as "Invoker Nuke (Corrupted)" in the new modules list; its effect is deliberately not disclosed — the developer says to find out in-game and compare notes | Chaos Terminal update, 6 Nov 2025 [Official] |
| 360 No Scope | Corrupted module | Listed as "360 No Scope (Corrupted)" in the same list; effect not published | Chaos Terminal update, 6 Nov 2025 [Official] |
| SCREAM_TRIGGER.MIC | Corrupted fire-mode module | Fires the weapon when your microphone hears you; bugs logged in 1.0.7–1.0.8 (see the dedicated section below) | Patch notes + Steam threads [Official][Community] |
| GAME/BREAKER | Steam achievement | "Equip a corrupted module" | Steam achievement list [Official] |
| [ACHIEVEMENT[]CORRUPT] | Steam achievement (5.1% global unlock) | "Have at least 3 corrupted modules equipped at once." | Steam achievement list + global stats [Official] |
| Dark Influence | Steam achievement | "Use 50 corruptors" — confirms corruptors as a separate in-game system | Steam achievement list [Official] |

**How the tier works in practice.** Community guides describe corrupted modules as the "strange" rarity: powerful, but each one carries a condition you have to play around, and rarity is not a strict power ladder. [Community] They are run-only like every other module, so trying one in a run costs you nothing permanent — the real cost is the condition during that run. [Community]

- **Read the condition before you slot it.** A floor-contact penalty like TheFloorIsLava pushes against grounded, cover-heavy play; if you are already sliding, dashing and wallrunning (Zone 4 onward), the trade is easier to absorb. [Editorial]
- **Three at once is an achievement build, not a default loadout.** [ACHIEVEMENT[]CORRUPT] needs three corrupted modules equipped simultaneously and sits at 5.1% global unlock, so plan it as a dedicated run rather than something that happens by accident. [Official]
- **Where they come from is not officially documented.** No patch note we checked names a dedicated corrupted-mod farm. The "use 50 corruptors" achievement confirms corruptors exist, and community guides tie high-risk Corruptor routes and obelisks to rarer module drops, but exact sources and odds are **[Unconfirmed]**. [Official][Community]
- **Don't mix them up with community mods.** Corrupted modules are internal game items; files from Nexus Mods are the external kind — see the section above.

## VOID/BREAKER Scream Trigger (SCREAM_TRIGGER.MIC): How the Mic Fire Mode Works

Scream Trigger — internal name `SCREAM_TRIGGER.MIC` — is a corrupted fire-mode module that lets you fire your weapon by screaming into your microphone instead of pressing the fire button. Players describe the mechanic as funny and usable, but several bugs were still open in the 1.0.7–1.0.8 builds, and no fix is listed in the latest patch notes we could check (Version 1.0.11, 27 November 2026). [Community][Official]

**What it does.** The module's stats apply like any other mod; what changes is how the gun fires: it listens to your microphone and fires when it hears you. One player confirmed the fix for "it does nothing" was simply selecting the Scream Trigger fire mode on the weapon wheel before trying to yell. [Community]

| Question | Answer |
|---|---|
| Which microphone does it listen to? | The system default input device — developer liv: "It will go off of your System Default Mic, so ensure that is the correct one!" [Official] |
| Do the stats still work if screaming does not? | Yes. Players report the bonus stats apply while the mic trigger fails, so a bugged module still works as a plain stat boost. [Community] |
| Why does it stop firing mid-run? | Two reported triggers: pausing or opening the inventory/map, and picking up a corruptor that disables grenades and abilities. [Community] |
| Is there a workaround? | Save and quit, then resume before a fight — players in the bug thread report this brings it back. [Community] |
| Does it work with multiple mics or Discord? | Not reliably. Players with two microphones, a virtual audio device or an active Discord call report the game keeps the wrong or old device; Discord appears to hold the mic even when muted. [Community] |
| Has it been fixed? | Not in any patch note we could find through Version 1.0.11. Developer liv replied to the 9–16 November 2026 reports that the issue was logged, flagged to Daniel, and that the team was "looking for a solution". [Official] |

**Before you build a run around it:** set the right default microphone in your OS sound settings, select the Scream Trigger fire mode on the weapon wheel, and save-quit-resume if the gun goes quiet after a menu. It is a fun run-altering modifier, not a reliable pick for a no-hit attempt. [Community]

## What to buy first: hacks, not guns

Hacks are the permanent upgrade layer. They are bought at a terminal, and the early-access patch that followed launch unlocked three hack upgrades by default to soften the opening difficulty. [Official] Decrypting a hack now automatically unlocks its first tier. [Official]

Voidium is the currency that matters most early. HARD RESET made shops rerollable with Voidium, made higher difficulties reward more Voidium, and made the last enemy in an area release Voidium. [Official] It also removed the Voidmax hack and the Schematic Hyperdrive hack, so older guides that recommend either are out of date. [Official]

The Recycler is worth prioritising if you experiment with mods. It appears in shops and lets you recycle unwanted mods for credits, but only once the Recycler hack is purchased; higher tiers improve the return. [Official]

Schematics are the research layer. They are now easier to find thanks to a UI and audio cue added in HARD RESET. [Official] If you find a schematic and do not research it, you have found nothing.

## Anomalies, elites and difficulty

Anomalies are run modifiers. HARD RESET added Overclocked (enemies are faster and more aggressive) and Fortified (all hostiles are fortified with armour), and ASCENSION added Storm. [Official] The same update increased elite enemy presence on normal difficulty. [Official]

Two combat rules changed in ways that matter to new players. Enemies are no longer immune when they share an element with your projectile; damage is reduced by 50% instead. [Official] And SHIELDED enemies require a melee strike before they can take damage at all, which forces you to keep a close-range answer available. [Official]

## Your first two hours, in order

| Step | Do this | Why |
|---|---|---|
| 1 | Finish the tutorial sections, including the dash-through-projectiles room | The dash i-frame is the core defensive skill [Official] |
| 2 | Learn one weapon's fire modes before swapping guns | Fire-mode mods are weapon-specific [Official] |
| 3 | Buy the Recycler hack early if you like experimenting | It converts unwanted mods into credits [Official] |
| 4 | Bank Voidium for hack tiers, not shop rerolls | Rerolls are a luxury; hack tiers persist [Official] |
| 5 | Reach Zone 4 before you judge the movement system | Wallrunning only exists from Zone 4 onward [Official] |
| 6 | Try a melee run after the Laceration changes | Melee damage now scales with enemy health [Official] |

## Five beginner mistakes

**Treating dash as a dodge roll.** It has i-frames, so it can cross damage rather than avoid it. The tutorial is explicit about this. [Official]

**Ignoring the tether.** Throwing debris is free damage, and Zeus Strike and Hard Throw both convert it into build-defining damage. [Official]

**Hoarding mods you will not use.** The Recycler exists precisely because inventory space and credits are both tight. [Official]

**Judging weapons before fire-mode mods.** The same gun behaves differently once you install a tailored fire-mode module. [Official]

**Reading launch-window guides.** The game changed substantially across HARD RESET, RECALIBRATION, ASCENSION and 1.0; advice about boss pillars, Voidmax or Schematic Hyperdrive is obsolete. [Official]

## VOID/BREAKER Tips and Tricks: Ten Habits That Survive 1.0

These are the habits that hold up in the current build, separated from launch-window advice and labelled by source:

| Tip | Why it helps | Source |
|---|---|---|
| Treat enemy fire as terrain, not as something to tank | Dash i-frames let you slide through a projectile wall; the tutorial now teaches exactly that | [Official] [Third-party] |
| Melee in four beats: approach → condition → contact → exit | Pick your exit before committing; a hit you cannot escape from is not a successful trade | [Third-party] |
| Pick one Laceration source, not all three | Serrated Edge (melee hits), Critical Wounds (crits) or Sharp Debris (destruction) — fit it to what you already do | [Official] [Third-party] |
| Plan the dash after Melee Reclaim | A landed melee strike refreshes dash; choose the landing before you close in, and remember it is not invulnerability | [Third-party] |
| Give each gun one role | Room clear, priority target or close-range payoff — inspect card, ammo and module slots before building | [Third-party] |
| Stack modules for synergy, not raw upgrades | Three modules are where a gun stops resembling what you picked up (freeze projectile, seeking ricochet, six-second infinite ammo) | [Third-party] |
| Detour into fragmented zones for schematics | Researching a schematic is the only way a new module enters the drop pool | [Official] [Third-party] |
| Bank Voidium for permanent hack tiers | Hacks persist across runs; shop rerolls are a luxury, and decrypting a hack now grants its first tier | [Official] [Third-party] |
| Revisit tutorials through Glossary/Intel | If a mechanic has not clicked, the unlocked tutorial sections are still readable | [Third-party] |
| Finish 1.0's story through Zone 6 before calling a build tested | The five-zone Early Access route is incomplete in 1.0; Chaos Missions end at the barrier, and old hotfixes left bugs in stacking and projectile velocity | [Third-party] |

Two caveats: the third-party guides are fan-written and do not publish frame data, so treat exact numbers as absent rather than wrong; and anything that recommends Voidmax, Schematic Hyperdrive or boss pillars is from a pre-HARD RESET build. [Editorial]

## FAQ

**How long is a run?**
The developers have not published an average run length or completion time. Treat any specific number you see elsewhere as unverified.

**Is there a difficulty setting?**
Yes. Extra hard difficulty modes shipped at Early Access launch, and the Chaos Terminal lets you raise difficulty further in exchange for better rewards. [Official]

**Do I lose progress when I die?**
No. Hacks, schematics and chassis are permanent; only the run's weapons, mods and currency reset.

**Can I play with friends?**
No. Steam lists Single-player only, and the PlayStation and Xbox store pages both list one player. [Official]

**What are corrupted mods in VOID/BREAKER?**
They are the in-game module tier that trades a downside for a large upside — TheFloorIsLava is the clearest example (hurts you on floor contact, raises overall weapon damage). Equipping one unlocks GAME/BREAKER, and equipping three at once unlocks [ACHIEVEMENT[]CORRUPT]. [Official]

## Related guides

The [Weapons and Unlocks guide](/guides/weapons-and-unlocks) lists every gun and the systems that gate them. The [Boss Guide](/guides/bosses-guide) covers Gravaxis, Voidbug, Blockmaw and the rest. The [Tier List](/guides/tier-list) ranks weapons, mods and builds by what to prioritise. The [FAQ](/guides/faq) answers platform, price and Game Pass questions.
