---
title: "ZED ZONE Survival Guide: Water, Sleep and Radiation"
description: "How ZED ZONE handles water, sleep, temperature, seasons and radiation in 1.0, separating confirmed patch mechanics from community reports and guesswork."
category: "Survival"
version: "1.0"
updated: "2026-12-17"
date: "2026-11-11"
keywords:
  - "zed zone how to boil water"
  - "zed zone how to sleep"
  - "zed zone survival guide"
  - "zed zone water"
  - "zed zone radiation"
  - "zed zone temperature"
  - "zed zone does loot respawn"
  - "zed zone loot respawn"
  - "zed zone restock"
related:
  - zed-zone-beginner-guide
  - zed-zone-base-building
  - zed-zone-best-build
  - zed-zone-release-date
sources:
  - tier: "Official"
    title: "Steam store page — ZED ZONE"
    url: "https://store.steampowered.com/app/1211600/ZED_ZONE/"
    date: "2026-11-11 (accessed)"
    text: "Steam store page (https://store.steampowered.com/app/1211600/ZED_ZONE/, accessed 2026-11-11): the build list includes wells alongside 200+ craftable items, and the survival loop is described as gathering materials, upgrading skills and building shelters against zombie hordes and mechs."
  - tier: "Official"
    title: "Steam announcement — 1.0.13 Patch: Better Co-op Connections"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-10 (published); 2026-11-11 (accessed)"
    text: "Official 1.0.13 patch notes (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): recipes changed from [Contaminated Water] to [Water], so both contaminated and clean water can be used, with contaminated water consumed first."
  - tier: "Official"
    title: "Steam announcement — Beta 0.9.98 Camp Doctor, Snow Rework"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-09-13 (published); 2026-11-11 (accessed)"
    text: "Official Beta 0.9.98 patch notes (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): 'Wait Here' skips the night but is not sleeping and does not quickly restore physical condition; a bug where temperature, energy and health did not tick when sleeping on the ground was fixed; campfire warming returns you to normal temperature and no longer causes fever; the trading camp doctor can treat wounds for a fee."
  - tier: "Official"
    title: "Steam announcement — Beta 0.9.80 Update: Seasons and Safe Zones"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-07-28 (published); 2026-11-11 (accessed)"
    text: "Official Beta 0.9.80 patch notes (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): winter and spring affect precipitation, snow cover, ambient temperature and vegetation; temperature can be shown in Celsius or Fahrenheit; player-built areas act as safe zones where zombies no longer spawn nearby and enemies and NPCs detour."
  - tier: "Official"
    title: "Steam announcement — Zed Zone 1.0 Is Out Now"
    url: "https://steamcommunity.com/app/1211600/allnews/"
    date: "2026-11-06 (published); 2026-11-11 (accessed)"
    text: "Official 1.0 announcement (https://steamcommunity.com/app/1211600/allnews/, accessed 2026-11-11): radiation storms surround the nuclear power plant and build dose until radiation sickness; gas masks, Radiation Cloak and Heavy Radiation Armor block part of it; Iodine Tablets and Anti-Radiation Medicine extend survival; starting the plant's backup cooling weakens the storm. Farming adds planter boxes and 12 crops, and outdoor planters are watered by rain."
  - tier: "Official"
    title: "Steam announcement — 1.0.20 Patch: Performance, Aim Warning, Nicknames"
    url: "https://steamcommunity.com/games/1211600/announcements/detail/710040868515479904"
    date: "2026-11-19 (published); 2026-12-17 (accessed)"
    text: "Official 1.0.20 patch notes (announcement 710040868515479904): '[Loot Abundance] has two new, harder options' — [Extinct] (×0.25) and [Nightmare] (×0.05); arrows and bolts deal half damage to trees and ore; enemy aim warning; companion nicknames."
  - tier: "Official"
    title: "Steam announcement — Beta0.9.99.8.15 New Skill Tree, Power System Update"
    url: "https://steamcommunity.com/games/1211600/announcements/detail/694274460775091086"
    date: "2026-10-10 (published); 2026-12-17 (accessed)"
    text: "Official Beta 0.9.99.8.15 patch notes (announcement 694274460775091086): 'Merchants now swap out their entire stock every 3 days (fixes merchants' goods not restocking); items you sold to them are also replaced when they restock.' Loot: randomly generated loot reduced by about a third with guns cut in half, gun shop shelves and basement gun racks unaffected; loot in vehicles, backpacks and clothing is now also affected by the Loot Abundance setting."
  - tier: "Community"
    title: "ZED ZONE Wiki — Traders and Loot: Restocks, Doctor, Loot Respawn"
    url: "https://zed-zone.wiki/survival/traders-and-loot/"
    date: "2026-12-17 (accessed; checked against v1.0.20, last verified 2026-11-20)"
    text: "Traders swap their full inventory every 3 days (Official), and items sold to them are replaced at the same time, so buy-backs are impossible after restock. Shelves do not refill ('Not in the sense of shelves refilling'); gasoline pumps never refill; containers are one-time loot sources with no restock claimed. Enemies keep spawning and looting fresh bodies is how players report getting new random loot (Unverified / dev reply on Steam says new enemies re-spawn on load). Hospital corpses returning after loading was a bug fixed in Beta 0.9.99.8. Loot Abundance scales random loot; 1.0.20 added [Extinct] ×0.25 and [Nightmare] ×0.05; Beta 0.9.99.8.15 applied the setting to vehicles, backpacks and clothing and cut random loot by about a third and guns by half (gun shop shelves and basement racks exempt)."
  - tier: "Community"
    text: "Community reports describe boiling contaminated water at a campfire with a cooking hob and cooking pot. We could not verify that recipe against an official source (the community page returned HTTP 403 at the time of checking), so treat the exact station and container as unconfirmed until you test it in-game."
---

Water, sleep, temperature and radiation are four separate systems in ZED ZONE, and 1.0 changed how each one behaves. The short version: both dirty and clean water now work in recipes, waiting is not sleeping, seasons change ambient temperature, and the nuclear plant is the only official radiation zone. This guide separates what patch notes confirm from what only the community reports.

## Water: contaminated versus clean

The single most useful official change is in the 1.0.13 patch notes. Recipes that previously required `[Contaminated Water]` now accept `[Water]`. In practice, **both contaminated water and clean water can be used as recipe inputs, and the game consumes contaminated water first**. That is a quality-of-life change: your stock of dirty water is no longer dead weight in the crafting menu.

It is not a licence to drink everything. The patch says the two water types are both accepted by recipes; it does not say contaminated water is safe to drink straight. The distinction matters because the game tracks them as separate items in the first place.

How do you actually produce clean water? The official material confirms that wells exist in the build list and that water is a survival resource, but the 1.0 patch notes do not spell out the full purification chain. Community guides describe boiling contaminated water at a campfire using a cooking hob and a cooking pot. **That specific station-and-container recipe is [Unconfirmed]**: the community page we tried to check returned HTTP 403, and no official post we found states it. Test it in your own world before you rely on it, and treat any guide that presents it as developer-confirmed with suspicion.

A safe early loop is therefore:

| Need | What the official sources support | Status |
|---|---|---|
| Find water | Wells are a buildable item; water is a survival resource | Confirmed |
| Use dirty water in recipes | 1.0.13 accepts `[Water]` and prioritises contaminated water | Confirmed |
| Make water drinkable | Community describes campfire + cooking hob + cooking pot | [Unconfirmed] |
| Store water | Containers and storage are part of the 200+ craftable items | Confirmed (item list) |

## Sleep: why "Wait Here" is not a bed

The Beta 0.9.98 notes are unusually blunt: **"Waiting is not sleeping — it does not quickly restore your physical condition."** The "Wait Here" command can skip the night, which is useful when you are trapped or when you simply want dawn to arrive, but it is not a substitute for a bed.

The same patch fixed a bug where **body temperature, energy and health did not tick while sleeping directly on the ground**. The fix tells you two things: sleeping on the ground was never intended to be a full recovery, and the intended recovery surface is a bed or sleeping bag. Build one before your first night if you can.

Sleep has a second use in 1.0: it passes time without exposing you to night wandering. A bed inside a closed room is therefore both a healing station and a safe fast-forward. If you cannot sleep because of danger, "Wait Here" is the fallback, but expect to wake up roughly as tired as you went in.

For injuries that sleep will not fix, the **trading camp doctor can treat wounds for a fee** (Beta 0.9.98). That is a confirmed alternative to self-treatment when you are far from base or short on medical supplies.

## Temperature and seasons

Temperature is not cosmetic. The Beta 0.9.80 update introduced **winter and spring as seasons that affect precipitation, snow cover, ambient temperature and vegetation**. Snow changes how the world looks and how cold it is; vegetation changes with the season. The same update added a Celsius/Fahrenheit toggle, which is a small quality-of-life feature but also a reminder that temperature is a tracked value.

The practical rules are simple:

- **Shelter is warmth.** A closed room with a roof is the baseline. A campfire or electric heater adds to it.
- **Campfire warming has a ceiling.** The Beta 0.9.98 notes state that campfire warming returns you to normal temperature and no longer gives a fever. It is a reset to normal, not a buff.
- **Companions are affected too.** The same patch says campfires and electric heaters warm companions, and that companions will dress themselves and drink to handle cold and fever. You do not have to micromanage their temperature, but you do have to give them access to warmth.
- **Winter is a planning problem.** If you are still living in an open-sided shelter when the season turns, fix the shelter before you fix your weapon.

## Radiation: the nuclear plant is the gear check

Radiation is a 1.0 system tied to one place: the **nuclear power plant** among the ten new areas. The official 1.0 announcement describes a radiation storm around the plant. The longer you stay, the higher your dose climbs, until you develop **radiation sickness**. Stronger radiation mutants also roam inside the storm.

The game gives you two layers of defence:

1. **Protection:** a gas mask, the **Radiation Cloak**, and **Heavy Radiation Armor** each block part of the dose. They stack as preparation, not as immunity.
2. **Duration:** **Iodine Tablets** and **Anti-Radiation Medicine** extend how long you can operate before sickness sets in.

There is also an environmental solution. **Starting the plant's backup cooling weakens the storm.** That makes the nuclear plant a multi-step objective rather than a loot room: go in with protection, find the cooling controls, and reduce the hazard before you try to clear the area.

Do not treat radiation as a normal damage type you can heal through. The official description is dose accumulation over time, which means the correct response to a rising dose is to leave, not to drink another potion.

## Food, farming and the long game

The 1.0 farming system is the sustainable answer to hunger. Planter boxes take a seed, water and fertiliser, and produce a harvest. There are **12 crops**, including corn, potatoes, tomatoes, wheat, mushrooms and blueberries. Outdoor planters are watered by rain automatically, and mushrooms grow well underground. The announcement says crops can be turned into foods such as bread, french fries, tomato sauce and chicken and mushroom soup.

Two practical consequences follow. First, an indoor or underground farm is more reliable than an exposed one, because rain does the watering for you outdoors but also exposes the crop to the season. Second, mushrooms are the crop to put in a basement if you have one; the official notes specifically say they grow well underground.

## Water storage and the first well

A well is the difference between a base that can sustain a long session and one that forces a supply run every hour. The store page lists wells among the buildable structures, alongside storage and workbenches. The official material does not publish a well's build cost, output rate or required depth, so the practical advice is to build one as soon as your base has a roof and a door.

Until the well is up, store both water types separately. The 1.0.13 change means recipes will consume contaminated water first, which is efficient, but it also means a mixed container can hide how much clean water you actually have. Keep one container for dirty water and one for clean water so you can see the reserve that matters.

## Do Loot and Supplies Respawn in ZED ZONE?

Short answer: **enemies respawn, trader stock rotates every 3 days, and almost nothing else refills.** Do not plan a supply run around emptying the same shelves twice.

| Thing | Does it come back? | Detail | Status |
|---|---|---|---|
| Enemy spawns | Yes | New enemies spawn when you load a save; looting fresh bodies is the main renewable source of random loot | [Community] |
| Trader stock | Every 3 days | Merchants swap their entire stock every 3 days, including items you sold to them; buy-backs are gone at the next restock | Official (Beta 0.9.99.8.15) |
| Shelves and loose loot | No | No shelf-refill mechanic; random loot is scaled by the Loot Abundance setting instead | [Community] |
| Containers / storage boxes | No restock documented | Container contents are a one-time pickup; storage boxes hold what you put in them | [Community] |
| Gasoline pumps | No | Pumps never refill; craft fuel instead | [Community] |
| Loot Abundance setting | Adjustable | Scales random loot; since Beta 0.9.99.8.15 also vehicles, backpacks and clothing; 1.0.20 added [Extinct] (×0.25) and [Nightmare] (×0.05) | Official |

Two patch notes set the current baseline. Beta 0.9.99.8.15 cut randomly generated loot by about a third and guns by half — gun shop shelves and basement gun racks were exempt — and locked in the 3-day merchant swap. The 1.0.20 notes added the two harder Loot Abundance tiers. If you need a steady supply of food, medicine or ammo, the reliable loop is enemy drops plus traders every 3 days, not re-clearing the same shelves. [Official]

Players who remember hospital corpses returning after a reload are remembering a bug fixed in Beta 0.9.99.8, not a restock feature. [Community]

## Injury triage and the camp doctor

Sleep restores condition, but it does not fix everything. The Beta 0.9.98 notes describe the **trading camp doctor** as a paid service that can treat wounds, including full-body treatment. That gives you a second treatment path when you are away from base or when your supplies are low.

A simple triage order:

1. **Stop the fight first.** Healing in contact is how a bad pull becomes a death.
2. **Use sleep for condition recovery**, not for open wounds. A bed is the recovery surface; the ground is not.
3. **Use the camp doctor for wounds you cannot treat**, especially if the trip back to base is riskier than the trip to the trader.
4. **Keep one medical item reserved** for the retreat, not for the fight you are already losing.

The official material does not publish healing amounts, infection rates or doctor prices. We are not going to invent them. What it does confirm is that the doctor exists, that treatment costs money, and that campfire warmth is a temperature reset rather than a heal.

## A survival checklist by stage

| Stage | Water | Sleep | Temperature | Radiation |
|---|---|---|---|---|
| First day | Find a well or a water container | Build or claim a bed | Sleep indoors | Avoid the nuclear plant |
| First week | Stock both water types; test purification | Bed inside a closed room | Add a campfire or heater | None needed yet |
| First month | Farm and store food/water | Safe-room bed; camp doctor for wounds | Weather-proof the base | Gas mask + cloak before the plant |
| Late game | Sustainable farm | Any safe bed | Insulated multi-storey base | Full radiation kit + backup cooling |

## What is still unconfirmed

Three things are worth flagging honestly:

- **The exact clean-water recipe** (campfire, cooking hob, cooking pot) is community-reported, not official. It is plausible and widely repeated, but we could not verify it.
- **Specific hydration, hunger and temperature rates** are not published by the developer. Any guide that gives exact drain-per-minute numbers is either datamining or guessing.
- **Whether every 1.0 area has its own environmental hazard** is not stated. Radiation is confirmed for the nuclear plant; other areas have their own dangers, but we do not have an official hazard list.

For the base-building side of survival — shelter, power, safe zones and storage — see the [base building guide](/guides/zed-zone-base-building). For the skill investments that make survival easier, see the [best build guide](/guides/zed-zone-best-build). If you are still on your first run, start with the [beginner guide](/guides/zed-zone-beginner-guide).
