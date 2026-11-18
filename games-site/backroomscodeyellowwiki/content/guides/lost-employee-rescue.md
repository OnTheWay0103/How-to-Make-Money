---
title: "Backrooms: Code Yellow Lost Employee Rescue Guide"
description: "How the Lost Employee task works in Backrooms: Code Yellow, the patch fixes that changed it, and what to do when the hazmat employee will not spawn or move."
category: "Tasks"
version: "Early Access, Patch #18"
updated: "2026-11-19"
keywords: ["backrooms code yellow lost employee", "backrooms code yellow hazmat employee", "backrooms code yellow lost employee location", "backrooms code yellow escort task", "backrooms code yellow walkthrough"]
related:
  - tasks-and-funding
  - map-and-navigation
  - entities-and-stuns
  - beginner-guide
sources:
  - tier: "Official"
    text: "Lost Employee task initialization fixed - Steam Launch Day Patch #6, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498226518, 2026-09-26"
  - tier: "Official"
    text: "Hazmat employee not spawning after a new day and spawning inside a wall fixed; starting funds increased - Steam Patch #10, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498230139, 2026-09-28"
  - tier: "Official"
    text: "Hazmat employee now exits the lab through the spawn when reaching the lab; cardboard cutout clipping fixed - Steam Patch #13, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498232533, 2026-09-28"
  - tier: "Official"
    text: "Heavily increased stability of Lost Employee pathing; unintended punching while grabbed disabled - Steam Patch #16, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498233035, 2026-09-29"
  - tier: "Community"
    text: "The escort framing and the advice to clear furniture from the route are community inference from the patch notes; the developer has not published a task walkthrough - community wiki, https://www.backrooms-code-yellow.wiki/guide/Backrooms-Code-Yellow-walkthrough, checked 2026-11-19"
---

# Backrooms: Code Yellow Lost Employee Rescue Guide

The Lost Employee is a hazmat-wearing NPC tied to a task: you find them in the Backrooms and get them back to the lab. The official patch notes confirm the task exists and has been fixed repeatedly, but they do not publish a route, a reward figure, or a timer. This guide separates what is confirmed from what is sensible inference.

## What the Lost Employee Actually Is

The patch notes call the NPC a "hazmat employee" and the task the "Lost Employee" task. Patch #13 says the hazmat employee "now exits the lab through the spawn when reaching the lab," which confirms the objective direction: the employee has to reach the lab, and when they do, they leave through the spawn.

That is the whole officially documented shape of the task. There is no official description of where the employee spawns, how far away they are, whether they follow you or you escort them, or what the payout is. The store page lists "a variety of missions" but does not enumerate them.

What is safe to say is that this is an escort-style objective, not a fetch quest and not a boss. The NPC has pathing, which means the NPC moves on their own and can get stuck. Most of the patch history is about exactly that.

## The Patch Trail Tells You What Breaks

The Lost Employee has been patched more than any other single feature in the first week. That history is the best troubleshooting document available.

| Date | Patch | What was fixed | What it implies |
|---|---|---|---|
| 2026-09-25 | Quick Patch | Employee changed locations or fell through the map on level load | Loading a save can reset the NPC's position |
| 2026-09-25 | Launch Day Patch 2 | Hazmat employee stuck on furniture | Furniture is a pathing obstacle |
| 2026-09-26 | Launch Day Patch #6 | Lost Employee task initialization | The task can fail to start |
| 2026-09-28 | Patch #10 | Not spawning after a new day; spawning inside a wall | Day transitions and spawn placement were unreliable |
| 2026-09-28 | Patch #13 | Now exits the lab through the spawn when reaching the lab | The lab arrival step had a route bug |
| 2026-09-29 | Patch #16 | Heavily increased pathing stability | Pathing was the main failure point |

Read the table as a list of things that can still go wrong on an old build, and as a list of things that should be fixed on the current one. If your client is current and the employee is still standing inside a wall, you are looking at a new bug, not the launch bug.

## How to Run the Task

This sequence is editorial, built from the confirmed objective and the patch history. It is not an official walkthrough.

1. **Check the task list at the start of the day.** Patch #6 fixed task initialization, so the task should appear on a new day. If it does not, save and reload before you walk into the Backrooms.
2. **Confirm the task is active before you leave.** Do not assume a missing task will resolve itself mid-run. A reload at the lab is cheaper than a wasted shift.
3. **Clear the route before you escort.** The employee has pathing and has been stuck on furniture, so move furniture out of the doorway and the corridor you intend to use. Patch #3 confirmed that furniture can be moved.
4. **Walk the route once without the employee if the area is unknown.** You are checking for dead ends, entity contact, and choke points. The navigator should do this while the spotter watches.
5. **Escort on the way back, not on the way out.** If the task allows it, do your other work first and pick up the employee on the return leg. This avoids dragging an NPC through an unexplored area.
6. **Stay between the employee and the threat.** A grabbed player cannot punch free, so the escort needs a spotter, not a fighter.
7. **Do not load a save mid-escort unless you have to.** The 25 September quick patch specifically fixed the employee changing locations or falling through the map on level load. A reload can reset progress.
8. **Walk them into the lab and confirm the exit.** Patch #13 says the employee exits through the spawn when reaching the lab. Watch for that transition before you end the day.

The exact interaction (follow, carry, or escort) is not documented. Use the prompt the game gives you; do not assume the community's wording is the mechanic.

## Why the Employee Gets Stuck

Three causes are confirmed by patch notes, and one is inferred.

**Furniture.** Launch Day Patch 2 fixed the hazmat employee getting stuck on furniture. The practical fix is to clear the path before the escort, not during it.

**Spawn placement.** Patch #10 fixed the employee spawning inside a wall. A spawn inside geometry is not something a player can solve; it requires a reload or a patch.

**Pathing instability.** Patch #16 heavily increased pathing stability. Before that patch, the employee could take a bad route even in an open room. The fix reduced the frequency, not the possibility.

**Save/load resets (inferred).** The 25 September quick patch fixed the employee changing locations or falling through the map on level load. The inference is that the NPC's position is part of the save state and can be reconstructed incorrectly. Treat a reload as a reset, not a checkpoint.

## Troubleshooting Table

| Symptom | First thing to try | Why |
|---|---|---|
| No Lost Employee task on a new day | Save, reload, check the task list again | Patch #10 fixed a spawn failure after a new day |
| Employee will not move | Clear furniture and props from the doorway | Patch #2 fixed furniture pathing |
| Employee is inside a wall or floor | Reload from a save made before the area loaded | Patch #10 fixed wall spawning; the 25 September patch fixed map falls |
| Employee stops following near the lab | Walk to the lab entrance and wait for the exit transition | Patch #13 fixed the lab exit route |
| Employee teleports after a load | Load an earlier save | The 25 September patch fixed position changes on load |
| Task does not complete after arrival | Confirm the employee exited through the spawn | Patch #13 describes that transition |

If none of these work on the current build, the honest answer is that the bug is not in the published patch history and should be reported through the official Discord or the support email on the Steam page.

## Should You Do This Task First?

Probably not on your first shift. The escort adds a moving failure point to a run that already has entities, navigation, and a carry. The [beginner guide](/guides/beginner-guide) recommends a short first shift with one task you can deposit; the Lost Employee is a better second-shift objective, once you know the route back and have a spotter. The [tasks and funding guide](/guides/tasks-and-funding) explains why the deposit matters more than the distance walked.

If the task is the only one available, do it, but change the plan: clear the route, keep the team together, and skip optional pickups. An escort with a full inventory is a rescue mission with extra steps.

## Co-Op Division of Labor

The escort is the clearest case for roles in the game. The [map and navigation guide](/guides/map-and-navigation) covers the landmark method the navigator should use.

- **Navigator** owns the route to the lab and calls the turns.
- **Spotter** watches the employee's flanks and the corridor behind the group.
- **Carrier** moves furniture out of the path and carries any evidence the team already collected.
- **Escort** stays with the employee and watches for the lab transition.

With two players, the navigator also spots, and the escort also carries. With six, do not put three people around the NPC; the extra bodies block the corridor and make the pathing worse.

## What Is Not Known

The following are not published by the developer and are not stated as fact here:

- The Lost Employee's spawn distance or spawn logic.
- The funding reward for the task.
- Whether there is a time limit.
- Whether the employee can be killed.
- Whether the task repeats every day.
- Whether the employee follows a fixed route or pathfinds to the player.

The patch notes confirm the task exists, the NPC is a hazmat employee, the NPC has pathing, and the NPC exits through the spawn when reaching the lab. Everything beyond that is inference. If a guide gives you a reward number without a screenshot of the payout screen or a patch note, it is guessing.

## Sources and Verification

Checked 19 November 2026 against Launch Day Patch #6, Patch #10, Patch #13, Patch #16, and the 25 September quick patch. The task shape and the failure modes come from those notes. The step sequence and the "do it second" advice are editorial judgment and are labelled as such. The escort framing and the furniture-clearing advice are community inference and are labelled `[Community]`.
