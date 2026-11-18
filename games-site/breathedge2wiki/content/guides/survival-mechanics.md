---
title: "Breathedge 2 Survival Guide: Oxygen, Cold, Hunger, Fatigue"
description: "How Breathedge 2 survival works: oxygen as a resource, cold and heat resistance, hunger, thirst and fatigue, the debuff penalties, and what is unconfirmed."
category: "Mechanics"
version: "v0.8.11"
updated: "2026-11-18"
keywords: ["breathedge 2 oxygen upgrade", "breathedge 2 survival", "breathedge 2 cold resistance", "breathedge 2 hunger"]
related:
  - beginner-guide
  - crafting-and-upgrades
  - exploration-and-chapters
sources:
  - tier: "Official"
    text: "Oxygen is the core of the game and is now a resource; safe zones with free or infinite oxygen are gone; survival parameters (gas, hunger, thirst, fatigue) are tied into one buff/debuff system affecting the Man, crew, ship or base - Steam news, https://store.steampowered.com/news/app/2412960/view/1813674388974084, 2025-10-17"
  - tier: "Official"
    text: "Food, water and fatigue drain reduced 15% in standard mode; Easy and Story difficulties can be switched at any point - Steam patch 0.8.6, https://store.steampowered.com/news/app/2412960/view/1842846814440485, 2026-09-02"
  - tier: "Official"
    text: "Movement speed penalties reduced for fatigue, overeating and overload debuffs; resistances now display in the character window; Steam Deck UI button fix - Steam patch 0.8.10, https://store.steampowered.com/news/app/2412960/view/1844751498217375, 2026-09-23"
  - tier: "Official"
    text: "Quest to raise cold resistance to 100 now completes at 100 on Easy difficulty; recycled food processing and debuff display fixes - Steam patch 0.8.11, https://store.steampowered.com/news/app/2412960/view/1844751498234425, 2026-09-29"
  - tier: "Editorial"
    text: "Route-planning advice and the parameter table ordering are our editorial judgment; the game publishes no drain rates or thresholds - Breathedge 2 Wiki editorial"
---

# Breathedge 2 Survival Guide: Oxygen, Cold, Hunger, Fatigue

Breathedge 2 treats oxygen as a resource rather than a forgiving timer, and it now ties oxygen, hunger, thirst and fatigue into one system of buffs and debuffs. This page covers what the official notes actually confirm about each parameter, plus the parts the game never publishes.

## Oxygen Is the Whole Game

The developer post from 17 October 2025 is unusually direct. It calls oxygen "the core, the essence, the very soul of the game", notes that it is hidden in the title, and states that safe zones with free or infinite oxygen are gone. Oxygen is now a resource you have to find.

It also explains the design change. In the first Breathedge, oxygen was the main driving force, and the studio now considers that mechanic to have driven players forward and backward rather than forward. The sequel gives the Man more time in open space but removes the guaranteed refills.

For practical play that means three habits:

- Before any long crossing, count where the next supply is, not where the objective is.
- Do not treat a station as a permanent safe zone unless you have confirmed a supply there.
- When a route fails twice, change the route instead of pushing through with a low tank.

The store page adds temperature to the same warning: oxygen, temperature and various other little details can end the run early. If you are still on your first session, the [beginner guide](/guides/beginner-guide) puts these systems into an order of operations.

## The Four Parameters and What Is Published

Breathedge 2 does not publish a stat sheet. The table below separates what official text confirms from what no official source states, so you know which numbers to distrust.

| Parameter | What official sources confirm | What is not published |
|---|---|---|
| Oxygen | It is a resource; free or infinite safe zones are gone; it is one of the survival parameters in the unified system | Tank capacity, drain per second, refill amounts, upgrade steps |
| Temperature | Cold and heat are environmental obstacles; cold resistance exists and a quest raises it to 100 | Temperature thresholds, damage per second, which zones require which resistance |
| Hunger | Drain rate reduced 15% in standard mode with patch 0.8.6; food items exist and are categorized | Full food values, spoilage rules, starvation damage curve |
| Thirst | Same 15% reduction; drinking and water processing exist | Water values, dirty-water penalties |
| Fatigue | Drain reduced 15%; fatigue causes a movement speed debuff; sleep exists and can be interrupted | Sleep duration effects, fatigue thresholds |

If a guide quotes exact oxygen seconds or temperature damage numbers, ask for the source. We have not found any official publication of those values as of 18 November 2026.

## Cold, Heat, and Resistance Sets

The April 2026 design post frames progression as overcoming external obstacles rather than collecting a fixed amount of one resource. Freezing cold, extreme heat and hostile robots are the examples it gives. It then lists three legitimate answers: put together a resistance set, brute-force the problem with healing items, or find a way around.

Resistance sets come from the suit gear side of the DIY system. Protective items have different stats: the post says some are better for cold environments, others for combat, and some protect against radiation. Wearing a full set of the same type grants additional bonuses. The [crafting guide](/guides/crafting-and-upgrades) covers how those sets are assembled and how durability works.

Cold resistance is also a quest objective. Patch 0.8.11 fixed a bug where the quest to raise cold resistance to 100 would not complete until 130 on Easy difficulty; it now completes at 100 as well. That is the only resistance threshold the official notes ever state, and it is a quest condition rather than a global rule.

Patch 0.8.10 fixed the character window so resistances actually display. Before that fix, you could be carrying a resistance value and not see it.

## Hunger, Thirst, and Food Handling

The launch window was rough on hunger and thirst. Patch 0.8.6, released two days after Early Access launch, cut food, water and fatigue drain by 15% in standard mode after player feedback. The studio's note says the change should make the game feel better, and it reminds players that Easy and Story difficulties exist and can be switched without restarting.

Food handling is where the survival loop and the crafting loop meet. The April post gives two examples:

- A rotten apple delays starvation, but processing it turns it into something vaguely edible and avoids the risk of poisoning yourself.
- Chewing dirty ice works as water until your stomach betrays you; repairing a kettle and attaching a Capacity module plus a Protective filter produces something far better.

Patch 0.8.10 also reclassified the fried worm as food rather than a generic consumable and added an encyclopedia entry for it. That sounds like trivia, but it tells you the food system is still being sorted out in patches, so item categories can change between builds.

Patch 0.8.11 fixed an issue where leaving the recycler processing food and going to sleep did not speed the processing up. If you plan sessions around processing, patch that mental model: sleeping no longer advances the recycler.

## Fatigue, Overeating, and Overload

Three debuffs reduce movement speed: fatigue, overeating and overload. Patch 0.8.10 reduced the speed penalty from all three and separately reduced movement penalties from the overeating and overload debuffs.

The official notes never quantify the penalty. What they do confirm is the shape of the system: these are debuffs, not damage-over-time effects. They make you slower, which makes long oxygen routes more dangerous, which is how they kill you.

The practical countermeasures are boring and effective:

| Debuff | Confirmed cause | Confirmed mitigation |
|---|---|---|
| Fatigue | Activity, including breaking, tearing, moving, melting and cutting objects | Sleep; the April post says this work builds fatigue |
| Overeating | Eating too much | Manage portion sizes; penalty was reduced in 0.8.10 |
| Overload | Carrying too much | Carry less; penalty was reduced in 0.8.10 |

The April post also connects physical work to the economy of survival: fewer freely floating resource orbs, more breaking and hauling. That means fatigue is not an optional nuisance, it is the tax on gathering.

## The World Also Obeys Rules

Survival is not only about your bars. The April post describes environmental interactions that matter when you plan a route: ice melts from heat, fire is extinguished by water, and day and night cycles introduce different rules and behaviors.

It also describes a world that runs without you. Worms drift along their own routes looking for oxygen, moles spit at everything and argue with each other, robots repair things, and space cops patrol. Patch notes confirm that cop robots respawn after being killed and that moles respawn after being destroyed, so clearing an area is temporary.

That is a survival consideration, not just flavor. If you spend ten minutes clearing a route, the route can be repopulated by the time you haul something back. The [exploration and chapters guide](/guides/exploration-and-chapters) lists the confirmed areas and which hazards sit in them.

## Difficulty as a Survival Setting

Easy and Story difficulties are legitimate settings, not a failure state. Patch 0.8.6 explicitly says they can be switched at any point without starting a new game, and recommends them if the game still feels too demanding after the drain reduction.

What changes between difficulties is only partly documented. We know Easy affects at least one quest threshold because the cold resistance quest bug was specific to Easy. No official source publishes a full modifier table.

## What Remains Unconfirmed

Three questions come up constantly and none of them has an official answer as of 18 November 2026:

- **Do resources respawn?** No official rule is published. Anything you read on this is community testing.
- **What exact oxygen capacity does each upgrade give?** Not published. The upgrade path exists, the numbers do not.
- **What are the temperature thresholds per zone?** Not published. The resistance system exists, the thresholds do not.

We would rather list those as unconfirmed than invent numbers that get patched away. If you want the upgrade side of the system, read the crafting and upgrades guide; if a specific object is blocking you, the tool and repair guide maps which tool opens what.
