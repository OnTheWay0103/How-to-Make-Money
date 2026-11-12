---
title: "GROUND BRANCH Settings and Controls: Documented Options"
description: "Every GROUND BRANCH setting the official patch notes name: audio mix, dialogue slider, PiP scope scale, shadows, armor HUD, AI difficulty and the DX12 caveat."
category: "Settings"
version: "1.0"
updated: "2026-11-12"
date: "2026-11-12"
keywords:
  - "ground branch settings"
  - "ground branch controls"
  - "ground branch best settings"
  - "ground branch fov"
  - "ground branch keybinds"
  - "ground branch armor hud"
  - "ground branch performance"
related:
  - groundbranch-beginner-guide
  - groundbranch-weapons
  - groundbranch-mods
  - groundbranch-release-faq
sources:
  - tier: "Official"
    title: "Steam store page — GROUND BRANCH"
    url: "https://store.steampowered.com/app/16900/"
    date: "2026-07-16 (published); 2026-11-12 (accessed)"
    text: "Store page for GROUND BRANCH (appid 16900): developed by BlackFoot Studios and MicroProse Software, published by MicroProse Software, tagged Action / Indie / Simulation, Windows only with no Mac, Linux or console version announced, 1.0 released 2026-07-16, priced at 90 CNY on the China store page; used here only for platform and release framing, since the page does not publish a settings list."
  - tier: "Official"
    title: "Steam announcement — Build Update #064, V1.0"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-07-16 (published); 2026-11-12 (accessed)"
    text: "V1.0 build update (#064): adds the Headphones audio mix in Settings › Audio replacing the old Experimental mix, raises footsteps and foley in the mix while increasing attenuation, scales weapon and character foley by gear weight, introduces the Armor HUD beside the stance indicator showing white for intact, yellow with cracks for damaged and red with a slash for depleted plates lettered F/B/L/R, hides it under Settings › HUD › Character Status › Show Armor, sets Shift as run and K as the Command Menu, and lists the known issues carried into launch."
  - tier: "Official"
    title: "Steam announcement — Hotfix 1 (#065)"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-07-23 (published); 2026-11-12 (accessed)"
    text: "Hotfix 1 (#065): cuts the install from close to 100 GB to 39.4 GB through packaging and texture handling, temporarily removes the launch prompt that offered DX12 because DX12 crashed while noting -dx12 can still be added manually in Steam launch options at the user's own risk, implements a new gamepad configuration, and reduces maximum weapon sway by roughly 30 percent."
  - tier: "Official"
    title: "Steam announcement — Hotfix 2 (#066)"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-07-30 (published); 2026-11-12 (accessed)"
    text: "Hotfix 2 (#066): adds a Dialogue volume slider under Settings › Audio that controls NPC radio voice for Hawk, Forge and others, and fixes AI turn rate being overridden by the behaviour tree so it now follows the AI difficulty setting."
  - tier: "Official"
    title: "Steam announcement — Hotfix 3 (#068)"
    url: "https://store.steampowered.com/news/app/16900"
    date: "2026-08-25 (published); 2026-11-12 (accessed)"
    text: "Hotfix 3 (#068): sets the PIP Scope Resolution Scale default to 0.5 under Settings › Video › Advanced › Textures, rebalances AI difficulty from Untrained through Veteran, retunes character mesh LOD and the low, medium and high shadow quality tiers to improve low-setting performance, disables volumetric fog on all levels with a dedicated setting to return later, and retools the VOIP component."
---

# GROUND BRANCH Settings and Controls: What the Patch Notes Document

GROUND BRANCH ships without a public manual, and its settings are described only inside official patch notes. This guide covers every option the V1.0 update and its four hotfixes name by name, says where each one lives, and is explicit about two things the developers never published: a complete keybind list and a field-of-view value.

## What the official notes do and do not publish

The full written record of GROUND BRANCH settings is short. It is the V1.0 build update (#064, 2026-07-16) plus Hotfix 1 (#065), Hotfix 2 (#066), Hotfix 2.5 (#067) and Hotfix 3 (#068). Every option on this page appears in that record with a name.

That record names three menu locations explicitly: **Settings › Audio**, **Settings › Video › Advanced › Textures** and **Settings › HUD › Character Status**. A fourth, **Settings › Controls**, is where the patch notes say the new gamepad configuration lives, though they do not describe that screen. It also never lists default bindings beyond two keys, never gives a field-of-view number, and never publishes a numeric preset table for shadows or textures. So the honest starting point is this: your own build is the authority on what each screen contains, and this page tells you which names to look for and what the developer said about them.

If you are starting fresh, the [beginner guide](/guides/groundbranch-beginner-guide) covers the mission loop before you touch the options, and the [weapons page](/guides/groundbranch-weapons) covers loadout choices.

## Audio: the Headphones mix and the Dialogue slider

V1.0 replaced the old Experimental audio mix with a **Headphones** mix. It is selected under Settings › Audio. The developer describes it as a mix tuned for headphone listening, and it is the only mix named in the notes.

The same update raised footsteps and foley inside the mix, and increased attenuation along with it. Both changes are stated together without further detail, so the practical reading is that nearby movement sounds were pushed forward while distance falloff was also made stronger. Weapon and character foley is additionally scaled by equipment weight, which is why a heavy plate carrier and full kit do not sound like a light rig.

Hotfix 2 then added a **Dialogue** slider under Settings › Audio. It controls NPC radio voice, including Hawk and Forge. That is the documented control for the specific complaint that mission chatter is masking footsteps, or the reverse.

| Audio item | Where | What the notes say |
|---|---|---|
| Audio Mix — Headphones | Settings › Audio | Replaces the old Experimental mix; tuned for headphone listening |
| Dialogue slider | Settings › Audio | Added in Hotfix 2; controls radio voice for Hawk, Forge and others |
| Footsteps and foley | Mix, V1.0 | Raised in the mix; attenuation increased as well |
| Weapon and character foley | Mix, V1.0 | Scaled by gear weight |

Because the mix changed twice after launch, an audio setup you tuned in July is not the same setup the current build is using. Re-check it once after updating rather than assuming the old balance still holds.

## Video and Advanced: PiP scope scale, shadows and volumetric fog

The one video option with a published number is **PIP Scope Resolution Scale**. Hotfix 3 set its default to **0.5**, and the notes give its path as Settings › Video › Advanced › Textures. PiP here means picture-in-picture: the scope optic renders its own image inside the sight, and this scale governs the resolution of that render. The notes publish the default and nothing else — no range, no performance figures, no description of what changing it does to image quality.

Shadow quality has three tiers named in the notes: low, medium and high. Hotfix 3 retuned the differences between them specifically to improve performance on the low setting. No preset contents were published, so the tiers are documented as rebalanced but not documented as to what each one toggles.

Volumetric fog was **disabled on all levels** in Hotfix 3, and the notes say it will return later as a dedicated setting. This matters when you go looking for a fog toggle and cannot find one: at the time of that note it was off globally, not hidden in a submenu you failed to spot. Hotfix 3 also adjusted character mesh LOD.

> **Not documented:** the notes do not publish a field-of-view setting, a value, or a range. Any specific FOV number you see quoted for GROUND BRANCH is not from these patch notes.

## HUD: reading the Armor display

V1.0 added an Armor HUD that sits next to the stance indicator, which the notes place in the bottom right of the screen by default. It reports plate condition in three states.

| Colour and mark | Meaning |
|---|---|
| White | Plate intact |
| Yellow with cracks | Plate damaged but still usable |
| Red with a slash | Plate depleted |

Hard armour in GROUND BRANCH is ceramic plate, carried in a JPC (two plates, front and back) or an MPC (four plates, front, back, left and right). The HUD letters **F, B, L and R** map to those four plate positions. The notes are explicit that hard plates only protect the area they cover, which is why the four letters describe plate condition at four positions rather than overall character health.

To hide the display entirely, use **Settings › HUD › Character Status › Show Armor**. That is the full documented path for the toggle. If you play with a minimal HUD, this is the switch you are looking for, and it is worth knowing before a session rather than mid-firefight.

## AI difficulty: Untrained through Veteran

AI difficulty runs across tiers from **Untrained** to **Veteran**. Hotfix 3 rebalanced that range. Hotfix 2 fixed a related bug: AI turn rate had been overridden by the behaviour tree, and after the fix it follows the difficulty setting. In practice that means turn speed is a difficulty consequence, not a separate slider — if enemy AI feels like it snaps onto you faster than you expect, the documented lever is the difficulty tier.

Difficulty also changes how AI behaves in ways V1.0 spelled out. Default aim point moved to the pelvis, switching to the head only when the head is the only visible part, and high-tier AI aim for the chest or head by default. Maximum view distance went from 100 m to 200 m. Lower-skill AI stay behind cover longer before breaking contact.

The notes refer to these as difficulty settings without saying exactly which screen hosts them, so check the mission setup screens in your build. The [game modes page](/guides/groundbranch-game-modes) covers where each mode sits in the menu.

## Gamepad support added in Hotfix 1

Hotfix 1 implemented a new gamepad configuration. The notes do not publish the mapping, the deadzone handling, or which actions are available on a pad. If you intend to use a controller, connect it and read Settings › Controls in your own build; that screen is the only authoritative source. Aiming feel on either input also changed in the same patch, which cut maximum weapon sway by roughly 30 percent.

## The DX12 caveat

V1.0 offered a launch prompt letting you choose DX12. Hotfix 1 **temporarily removed that prompt because DX12 crashed**. The developer's stated workaround is to opt in manually: right-click the game in Steam, open Properties, and add `-dx12` to the launch options. The notes attach an explicit risk warning to that step — it is at your own risk, and the reason the prompt was pulled was instability.

Two things follow. First, do not treat DX12 as the recommended path; the default is whatever the game picks without the flag. Second, the notes describe no documented performance gain from DX12, so there is no official reason to enable it beyond your own testing.

## Default keys the notes actually confirm

Only two bindings are published anywhere in the official record.

| Key | Action | Source |
|---|---|---|
| Shift | Run | V1.0 update, movement rework |
| K | Command Menu | V1.0 update, hostage interaction |

The Command Menu is the documented way to interact with a hostage in Extraction: Follow Me, Move To and Take Cover all run through it. Shift for running arrived with the movement rework, which also remade walk, jog, sprint and strafe animations from new motion capture and retuned speeds.

## The honest gap: keybinds and FOV

This is the part most settings pages get wrong, so it is worth stating plainly. **The official notes do not publish a full default keybind list.** They name Shift and K and nothing else. They also **do not publish a field-of-view value or range**, and they do not describe a leaning, stance or inventory key scheme.

That means a complete keybind chart attributed to the developers does not exist in the sources used here, and this page will not invent one. Open **Settings › Controls** in your own build and read the actual list, then open **Settings › Video** for the view options your version exposes. If a number is not on that screen, it is not in the build.

## Performance advice you can trace to a patch note

Every item below comes from a specific note rather than from general PC tuning advice.

- **Install size is 39.4 GB.** Hotfix 1 cut it from close to 100 GB by changing packaging settings and texture handling. Guides written before that hotfix quote a figure that no longer applies, and free-space planning based on 100 GB is out of date.
- **Shadow tiers were retuned for low-end hardware.** Hotfix 3 reworked the low, medium and high shadow differences specifically to improve low-setting performance, and adjusted character mesh LOD in the same patch. If you tried the lowest shadow setting at launch and dismissed it, the current build is not the same comparison.
- **Volumetric fog is off in every level.** That is a global change from Hotfix 3, with a dedicated setting promised later. You are not leaving performance on the table by failing to find a toggle.
- **PiP scope resolution is the documented scope cost control.** The published default is 0.5. The notes do not state a range or measured impact, so change it deliberately and judge in your own session rather than on a claimed percentage.
- **Verifying game files is a Steam client function, not a GROUND BRANCH fix.** The official notes captured here do not list it as a fix for scope rendering or for anything else in this build. Treat it as a generic Steam troubleshooting step, and do not expect it to change a documented behaviour.

A final note on scope: the game is Windows only. The store page lists no Mac, Linux or console version, so none of these settings paths apply to another platform. If you are still deciding whether the game is for you, the [release FAQ](/guides/groundbranch-release-faq) covers the 1.0 date, price and platform questions, and the [mods page](/guides/groundbranch-mods) covers what the official modding documentation does and does not support.
