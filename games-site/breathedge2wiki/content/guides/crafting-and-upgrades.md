---
title: "Breathedge 2 Crafting Guide: DIY Modules and Upgrades"
description: "How Breathedge 2 crafting works: the DIY module categories, durability rules, the workspace and machines, suit gear, and what the game does not publish."
category: "Crafting"
version: "v0.8.11"
updated: "2026-11-18"
keywords: ["breathedge 2 upgrade tools", "breathedge 2 upgrade", "breathedge 2 upgrades", "breathedge 2 diy"]
related:
  - repairs-and-tools
  - survival-mechanics
  - beginner-guide
sources:
  - tier: "Official"
    text: "DIY is the main system for upgrading tools, equipment and environment parts; base tools stay intact while attached modules break; categories listed as Sharp, Impact, Utility, Protective, Active, Capacity and Biological; upgrades require a dedicated workspace; suit gear uses Protective items with set bonuses - Steam news, https://store.steampowered.com/news/app/2412960/view/1828894815560202, 2026-04-03"
  - tier: "Official"
    text: "DIY upgrades in a food or water machine no longer reset to 100 durability when removed - Steam patch 0.8.6, https://store.steampowered.com/news/app/2412960/view/1842846814440485, 2026-09-02"
  - tier: "Official"
    text: "Crowbar bone handle now visually updates when broken or replaced only after returning to the crafting bench; recycler food processing no longer speeds up by sleeping - Steam patch 0.8.11, https://store.steampowered.com/news/app/2412960/view/1844751498234425, 2026-09-29"
  - tier: "Community"
    text: "Launch coverage describes DIY part categories including Sharp, Impact and Protective, and notes parts can alternatively be spent repairing facilities - AUTOMATON, https://automaton-media.com/articles/newsjp/20260901-464441/, 2026-09-01; treated as reporting, cross-checked against the official post"
  - tier: "Editorial"
    text: "Priority advice and the 'which module first' section are our judgment, not an official recommendation - Breathedge 2 Wiki editorial"
---

# Breathedge 2 Crafting Guide: DIY Modules and Upgrades

Breathedge 2 does not use a simple recipe list. Its crafting core is DIY: you build a crude tool, then bolt found components onto it as modules, and the module rather than the tool is what eventually breaks. This page maps the confirmed rules, the categories, and the gaps.

## The DIY System in One Paragraph

The official design post from 3 April 2026 describes DIY as "the main system for upgrading tools, equipment, and even parts of the environment". In its basic form the Man assembles a functional but mediocre prototype from raw resources, with a crowbar as the example: low damage, slow swings, poor durability. To unlock the tool's potential, you find valuable heavy-duty components and attach them.

The examples given are a component with the impact of a 10-kilogram weight plate, and a bust of the Great Leader that makes space cops salute you before they attack. The post also mentions bonuses to stamina and unique effects as possible module outcomes.

That is the whole design thesis: raw resources get you a tool, found junk makes the tool interesting.

## You Cannot Craft Anywhere

The April post is explicit that proper upgrades require a dedicated workspace. It phrases it as "Every man gets a garage. And a free starter toolkit." You cannot duct-tape a serious module onto a tool in the field.

Patch 0.8.11 reinforces this with a small detail: the bone handle on the crowbar did not visually update when broken or replaced until you returned to the crafting bench. That is a bug fix, but it confirms the crafting bench is the place where tool state is registered.

Patch 0.8.10 separately fixed getting stuck inside the Station Caretaker while installing parts, with the character now moved up and out. Installing parts into a machine is therefore a physical interaction in the world, not a menu you open anywhere.

## The Module Categories

The official post names the categories in one sentence: Sharp, Impact, Utility, Protective, Active, Capacity and Biological. It also says items within those categories come in different rarities and qualities.

There is one inconsistency worth recording. The same paragraph says the weight plate and the Leader's bust both fall under the category "Heavy", yet "Heavy" is not in the enumerated list. It may be a category the writer forgot to list, or the two examples may have been moved. As of 18 November 2026 no patch note resolves it, so treat "Heavy" as an example category, not a confirmed seventh-and-eighth catch-all.

| Category | What official text confirms | What is not published |
|---|---|---|
| Sharp | Exists as a module category | Which items, what stats |
| Impact | Exists; the weight plate example is about impact | Damage values, swing speed modifiers |
| Utility | Exists as a module category | Which devices accept them |
| Protective | Suit gear and filters; different stats for cold, combat and radiation; full-set bonus | Exact resistances per item |
| Active | Exists as a module category | What "active" means in practice |
| Capacity | Used in the kettle example to increase what a device holds | Capacity numbers |
| Biological | Exists as a module category | Which machines accept them |
| Heavy (example only) | Applied to the weight plate and the Leader's bust in the April post | Whether it is a separate category |

We are not going to invent per-category stat tables. The official text gives examples, not numbers.

## Durability: What Breaks and What Does Not

This is the rule that changes how you play, and the official post states it clearly: "item durability is now tied to the durability of the DIY module attached to it. If a DIY breaks – and it absolutely will at some point – that module is gone for good (well, almost – there will be a way to recover your favorite DIY item using raw resources). The base tool, however, stays with you – intact and eternal."

Three consequences follow.

1. **Do not hoard a rare module.** A module sitting in your inventory does nothing. A module on a tool you actually use is doing work until it breaks.
2. **The base tool is safe.** Losing a module is not losing the crowbar.
3. **Recovery exists but costs resources.** The post promises a recovery path for a favorite module; it does not publish the cost.

Patch 0.8.6 fixed a related bug in machines: DIY upgrades installed into a food or water machine no longer reset to 100 durability when removed. That tells you machine modules have their own durability and can be pulled out for reuse.

| Object | Confirmed durability behavior |
|---|---|
| Base tool | Permanent, never destroyed |
| Attached DIY module | Breaks permanently on use; recoverable with raw resources |
| Module in a food or water machine | Has durability; removing it no longer resets the value |
| Suit protective gear | Wears out; official post says armor does not last forever |

## Modules Are Shared Across Systems

The April post makes a point that is easy to miss: the same category of item is used across multiple devices and even for repairing world objects. It explicitly says you will sometimes have to choose whether a valuable find goes into crafted gear, a weapon, or an important repair.

That is a real economic decision, not flavor text. It also explains why the repair system and the crafting system share a page in most player conversations: they compete for the same parts. The [repair and tool guide](/guides/repairs-and-tools) lists which objects consume those parts.

Patch 0.8.11 shows the repair side consuming listed resources, with a fix to the display of resources required to repair the 10g antenna hinge. The game tracks repair costs per object.

## Suit Gear and the Set Bonus

Suit gear is separate from tools. The spacesuit is described as rare and extremely valuable but not always sufficient, so the Man uses Protective items for environmental hazards and local creatures.

The rules from the official post:

- Different protective items have different stats.
- Some are better for cold, some for combat, some protect against radiation.
- A complete set of the same type grants additional bonuses.
- Armor wears out and must be refreshed.

There is no published list of suit sets, set names, or bonus values. If you see a named set list somewhere, it is community testing or invention, not an official publication. The [survival guide](/guides/survival-mechanics) explains which hazards those sets are protecting you from.

## Machines, the Kettle, and Food Processing

The April post uses a kettle to explain machine crafting: repair the kettle, attach a Capacity module, insert a Protective module as a filter, and you have clean water instead of dirty ice. It says the world contains both improvised and industrial machines that can be repaired with basic resources and upgraded through DIY.

Official patch notes confirm several machines exist by fixing them:

| Machine or station | Confirmed detail |
|---|---|
| Crafting bench | Tool state, including the crowbar's bone handle, registers here (0.8.11) |
| Recycler | Processes food; leaving it running while you sleep no longer speeds it up (0.8.11) |
| Food or water machine | Accepts DIY upgrades with their own durability (0.8.6) |
| Pitpackomat | No longer shifts out of place from shaking while in use (0.8.8) |
| Station Caretaker | Installing parts could previously trap the character; fixed in 0.8.10 |
| Relax room | Has a dialogue trigger when activated (0.8.11) |

## Which Upgrade First

The game publishes no recommended build order, so this section is editorial and labeled as such.

- **First, a module that makes the tool you use most actually work.** A crude crowbar with no module is a slow crowbar. The impact module example is the official illustration of the upgrade fantasy.
- **Second, protection against the environment you are actually entering.** The cold resistance quest is the only published threshold, which makes cold gear the easiest resistance to justify early.
- **Third, capacity on whatever you process food and water with.** Clean water from the kettle example reduces two survival problems at once.
- **Last, collectibles with joke effects.** A bust that makes cops salute is a great story and a poor first purchase.

## What Remains Unconfirmed

- Module rarity tiers and their drop behavior are not documented.
- The recovery cost for a broken favorite module is not published.
- No per-category stat values exist in official material.
- Whether the "Heavy" category is separate from the seven named categories is unresolved.

For which tool opens which object, the [repair and tool guide](/guides/repairs-and-tools) has the verified mapping. For the parameters those modules are protecting you from, read the [survival guide](/guides/survival-mechanics), and for the opening route see the [beginner guide](/guides/beginner-guide).
