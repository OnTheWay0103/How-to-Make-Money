---
title: "Backrooms: Code Yellow Items and Tools Guide"
description: "What each confirmed Backrooms: Code Yellow item does: tripod camera, tape, med syringe, cardboard cutout, props and doors, with the bugs each one has had."
category: "Items"
version: "Early Access, Patch #18"
updated: "2026-11-19"
keywords: ["backrooms code yellow items", "backrooms code yellow camera", "backrooms code yellow med syringe", "backrooms code yellow tape", "backrooms code yellow tools"]
related:
  - tasks-and-funding
  - entities-and-stuns
  - beginner-guide
  - map-and-navigation
sources:
  - tier: "Official"
    text: "Furniture can be moved; cardboard cutout exploding on placement fixed - Steam Launch Day Patch #3, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498225390, 2026-09-25"
  - tier: "Official"
    text: "Tripod camera not destroyed on pick-up fixed and model optimized - Steam Patch #7, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498227756, 2026-09-26"
  - tier: "Official"
    text: "Remove Tape prompt getting stuck fixed; tape not showing to other players was under investigation - Steam Patch #8, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498227927, 2026-09-26"
  - tier: "Official"
    text: "Med syringe inventory bug when the player stops using it halfway fixed - Steam quick patch, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498225542, 2026-09-25"
  - tier: "Editorial"
    text: "Vaulting, inventory management, tapes and a locator are mentioned in Steam review analysis; the store page itself does not name every item - Steamyze, https://steamyze.com/games/4694270/backrooms-code-yellow/, checked 2026-11-19"
---

# Backrooms: Code Yellow Items and Tools Guide

Backrooms: Code Yellow does not publish an item list, a shop catalog, or a stat sheet. What it does publish is a patch history, and that history names the items that matter: tripod camera, tape, med syringe, cardboard cutout, furniture, and doors. This guide maps each confirmed item to the problem it solves.

## The Right Way to Think About Items

In a co-op job game, an item is a solution to a specific failure. A camera solves "I need evidence." A tape solves "I need to mark or block a route." A syringe solves "someone is hurt." A prop solves "I need to move something or change a space."

That framing is more useful than a rarity tier, because this game does not publish item stats. It also protects you from buying gear that solves a problem your team does not have. The [tasks and funding guide](/guides/tasks-and-funding) covers the economy side; this page covers the tool side.

## Confirmed Items at a Glance

| Item | Official evidence | Problem it solves | Caveat |
|---|---|---|---|
| Tripod camera | Patch #7 fixed pickup destruction and optimized the model | Recording evidence for a task | Stationary setup; you cannot watch the corridor while using it |
| Camera footage | Patch #4 fixed dropbox deposits | Turns a recording into a completed task | Must be deposited; carrying it is not enough |
| Tape | Patch #8 fixed the stuck Remove Tape prompt; Patch #12 fixed directional tape disappearing on clients | Marking or attaching something in the world | Visibility to other players was still being investigated |
| Med syringe | Quick patch fixed inventory bug when use is cancelled halfway | Healing a player | Do not cancel the use; let the animation finish |
| Cardboard cutout | Patch #3 fixed exploding on placement; Patch #13 fixed clipping through walls and floors | Not documented in the patch notes | Name suggests a decoy, but the function is not officially stated |
| Furniture and props | Patch #3 fixed moving furniture; Patch #5 fixed dying while moving a prop | Rearranging a space or carrying an object | Carrying one occupies your hands and attention |
| Doors | A launch-day quick patch fixed a door left open | Controlling a threshold | Not a lock; do not treat a closed door as a safe room |
| Research data | Patch #12 fixed the visual save/load bug | A collectible task objective | Secondary to the main task |

The table lists only what a patch note or the store page supports. If an item is not on it, this page does not claim it exists.

## Tripod Camera: The Task Tool

The tripod camera is the most documented item in the game. Patch #7 fixed it not being destroyed on pickup and optimized the model. That single line tells you three things: the camera is placeable, it is pickable, and pickup used to leave a duplicate or a phantom behind.

The camera exists to produce footage. The footage is what the task wants, and the dropbox is where it goes. Patch #4 fixed depositing camera footage to the dropbox, and a same-day quick patch fixed recorded entity footage not completing the task.

The practical rules:

- **Place, record, confirm, deposit.** Do not walk away from a recording you have not confirmed.
- **Treat the camera as stationary.** Someone has to watch the corridor while the camera is being set up. That is the spotter's job in the [co-op guide](/guides/how-to-play-with-friends).
- **Pick it up deliberately.** Patch #7 exists because pickup could destroy the camera. On the current build it should survive, but do not spam the interact key.
- **Deposit before you explore further.** A recording in your hands is not a completed task.

The community's three-camera, 100-metre procedure is a hypothesis, not an official specification. Start with one camera and follow the prompt. If the task asks for more, the prompt will say so.

## Tape: Marking and Attaching

Tape appears twice in the patch history. Patch #8 fixed the "Remove Tape" prompt getting stuck on screen and blocking interaction, and noted that tape not showing up for other players was being investigated. Patch #12 fixed directional tape disappearing on clients.

The lesson is not "tape is buggy." The lesson is that tape is a networked object. It has a placement state, a removal state, and a replication state, and all three have had bugs. On the current build, the safe procedure is:

1. Place tape only when you are sure of the spot.
2. Confirm it appears for a teammate before you rely on it.
3. Remove it with the prompt and wait for the prompt to clear before interacting with anything else.

If the prompt sticks, the old workaround was to stop interacting and let the state clear. Patch #8 fixed the cause, so a stuck prompt on the current build is a new report, not the known bug.

## Med Syringe: Healing Without Breaking Inventory

The med syringe quick patch fixed an inventory bug that occurred when a player stopped using the syringe halfway through. That is a precise, useful warning: the use action has a duration, and cancelling it can corrupt the inventory state.

The rule is simple. Start the heal, finish the heal, then move. Do not tap the syringe and sprint. Do not cancel because an entity appeared unless the alternative is worse than a broken inventory.

The official notes do not publish a heal amount, a use time, or a cooldown. Do not trust a guide that does.

## Cardboard Cutout: Known Object, Unknown Purpose

The cardboard cutout is confirmed to exist because Patch #3 fixed it exploding on placement and Patch #13 fixed it clipping through walls and floors. What the patch notes do not say is what the cutout is for.

The name suggests a decoy. The patch notes do not confirm that it distracts entities. This page will not invent a function. If you find one in the world, test it in a low-risk area and watch what the entity does. If it works as a decoy, that is a useful discovery; it is not an official mechanic until a patch note says so.

## Furniture and Props: Movement as a Tool

Patch #3 fixed not being able to move objects like furniture. Patch #5 fixed dying while moving a prop. Together they confirm that moving furniture is intended and that it is risky.

Furniture has three uses that follow from the confirmed behavior:

- **Clearing a path.** The Lost Employee has been stuck on furniture, so moving it out of a doorway is a legitimate prep step. The [Lost Employee guide](/guides/lost-employee-rescue) covers this.
- **Changing a room.** A moved prop can open a line of sight or block a corner, depending on the space.
- **Marking a route.** A prop you moved is a landmark you created. The [map and navigation guide](/guides/map-and-navigation) explains why that matters in a procedural world.

The risk is real. Carrying a prop occupies your hands, and a death during a carry used to break the interaction. Move one object at a time and clear the route first.

## Doors: Thresholds, Not Locks

A launch-day quick patch fixed a door that was left open. That is the entire official record on doors. They open, they close, and they had a state bug on day one.

Do not treat a closed door as a safe room. The spawn-door fix in Launch Day Patch #6 shows that entities can path through a doorway; the door is a threshold, not a barrier. Close doors to slow a pursuit or to mark that a room is cleared, but keep moving.

## Vaulting, Inventory, and the Locator

Steam review analysis mentions vaulting, inventory management, tapes, and a locator. Those are `[Editorial]` observations from review text, not store-page specifications. If your build has a locator, use it as a navigation aid, but do not assume it replaces a landmark route. If it does not, you are not missing a menu; the feature may simply not exist in your build.

Inventory management is the one skill that transfers to every item. Carry what the task needs, deposit what you have completed, and leave room for the evidence you are about to collect. A full inventory is a reason to leave, not a reason to stay.

## A Practical Item Loadout

| Situation | Take | Leave |
|---|---|---|
| First shift, camera task | Camera, one healing item, nothing else | Props, duplicate tools |
| Escort task | Furniture-moving hands free, healing item | Camera you will not use |
| Solo run | Healing item, light source if confirmed in your build | Anything requiring a second person |
| Six-player run | One camera operator, one carrier, everyone else hands free | Six cameras |

The table is editorial. The official sources do not publish a loadout system, a weight limit, or a slot count. Treat it as a starting point and adjust to what the game actually lets you carry.

## What Is Not Published

- Item prices.
- Item stats or durability.
- A confirmed item count.
- The cardboard cutout's intended function.
- A healing amount or syringe cooldown.
- Whether the locator is a real item in the current build.

If a page gives you a number for any of these, it is not quoting the developer. Check the Steam store page and the patch notes before you spend funding on it.

## Sources and Verification

Checked 19 November 2026 against Launch Day Patch #3, Patch #5, Patch #7, Patch #8, Patch #12, Patch #13, and the med syringe quick patch. The item list and the caveats come from those notes. Vaulting, inventory, tapes and the locator are editorial observations from Steam review analysis. The loadout table is editorial judgment, not an official system.
