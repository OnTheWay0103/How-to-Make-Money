---
title: "Shift At Midnight Bug Fixes: Stuck Items & Soft-Locks"
description: "Shift At Midnight players report items they cannot pick up after Night 8, plus stuck customers and soft-locks. What is confirmed, what to try, and what is not."
category: "Guides"
version: "1.0"
updated: "2026-11-07"
date: "2026-11-07"
keywords:
  - "shift at midnight can't pick up items"
  - "shift at midnight bug"
  - "shift at midnight stuck items"
  - "shift at midnight softlock"
  - "shift at midnight xbox bug"
  - "shift at midnight can't pick up weapons"
  - "shift at midnight stuck customer"
  - "shift at midnight item bug"
related:
  - night-10-bucket-stuck-guide
  - forest-limbs-stuck-guide
  - pc-performance-guide
  - save-system-and-cloud-guide
  - entity-survival-guide
  - controller-support-steam-deck-guide
  - item-locations
sources:
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-23 (published); 2026-11-07 (accessed)"
    text: "Day-one patch changelog read verbatim from the Steam News API. It says: 'Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.' It does not name an item-pickup bug."
  - tier: "Official"
    title: "Steam announcement — '15 CUSTOMERS + BUG FIXES' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-08-20 (published); 2026-11-07 (accessed)"
    text: "Official changelog. Adds 15 customers, individual per-player volume sliders and cloud saves for Steam, and ends with 'Lots of various bug fixes and crash fixes.' No specific interaction or pickup fix is named."
  - tier: "Official"
    title: "Steam announcement — '30 NEW CUSTOMERS + MORE' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-09-01 (published); 2026-11-07 (accessed)"
    text: "The most recent changelog returned by the Steam News API on 2026-11-07. Adds 30 customers, the Chainsaw and security cameras, then says 'Lots of various bug fixes and crash fixes.' It does not mention items becoming un-pickable or soft-locked customers."
  - tier: "Official"
    title: "Steam announcement — 'CAN'T JOIN A LOBBY?' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (published); 2026-11-07 (accessed)"
    text: "Official support post that sends players to the developer's Discord for problems. The same Discord is linked from the 29 July, 20 August and 1 September changelogs for bug reports."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'After multiple play throughs my game seems to be breaking'"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1x0nlpb/after_multiple_play_throughs_my_game_seems_to_be/"
    date: "2026-10-08 (posted); 2026-11-07 (accessed)"
    text: "PC player report. After several playthroughs, every pick-up item except coins, wall/counter weapons, mops from the bucket and trash bags from the pile stopped responding. Crouching and looking straight down sometimes worked for two nights, then nothing worked. Closing and restarting the game did not fix it. After about Night 7-8 the entity visits told the player to 'go back inside' while they were indoors, and the black silhouette moved while being watched."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'Gameplay issues' (Xbox)"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1wvore6/gameplay_issues/"
    date: "2026-10-02 (posted); 2026-11-07 (accessed)"
    text: "Xbox player report. After reaching Night 8, some items could no longer be picked up while others still could. Restarting the game did not help. Later in the same night the items became pickable again and then stopped at random points."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'Xbox Glitches'"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1vwjiqs/xbox_glitches/"
    date: "2026-08-23 (posted); 2026-11-07 (accessed)"
    text: "Xbox Series player report. Says the area outside near the trash drops frames, and that on later days the game will not let them pick up weapons or traps. Indoors during entity sections the game tells them to go back inside even though they are already in the store, and shots stop registering against enemies."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'No one coming in'"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1vtivtg/no_one_coming_in/"
    date: "2026-08-20 (posted); 2026-11-07 (accessed)"
    text: "Player report. After a phone call saying 'you owe us life', no customers entered the store. The post records the symptom only; it does not contain a confirmed cause or fix."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'anyone else getting a weird glitch where the truck keeps delivering stuff'"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1vwpqvl/anyone_else_getting_a_weird_glitch_where_the/"
    date: "2026-08-24 (posted); 2026-11-07 (accessed)"
    text: "Player report. The delivery truck brought three sets of three boxes three times per night, every night, and the extra deliveries crashed their friends' games. It happened on multiple save files and in single player."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'Bug issue' (Xbox, Night 12)"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1x9rd56/bug_issue/"
    date: "2026-10-19 (posted); 2026-11-07 (accessed)"
    text: "Xbox player report. On Night 12 a bear was shot and ran away, the game froze briefly, a truck unloaded blood and meat into the garage, and after unfreezing the Hubert register dialogue played with a leaf on the ID scanner. The player could then take money from the register repeatedly."
  - tier: "Community"
    title: "r/ShiftAtMidnight — 'Customer report incorrect?'"
    url: "https://www.reddit.com/r/ShiftAtMidnight/comments/1vnl9de/customer_report_incorrect/"
    date: "2026-08-13 (posted); 2026-11-07 (accessed)"
    text: "Player report. The Night 2 end-of-night report said two humans were killed, naming a cop and a driver who never appeared that night, and credited a driver doppelganger despite no drivers spawning."
  - tier: "Community"
    title: "Shift At Midnight Bugs: Fixes for Stuck Customers and the Final Entity (shiftatmidnight-wiki.wiki)"
    url: "https://shiftatmidnight-wiki.wiki/guide/shift-at-midnight-bugs"
    date: "2026-11-07 (accessed)"
    text: "Community troubleshooting write-up. Documents a final entity that stops taking damage while customers are still inside, with a workaround of shooting or scaring one remaining customer; duplicate and overlapping customers; doorway jams; a broken transaction state when a sale completes while an injured customer is fleeing; customers stuck after their items disappear; and persistent bottom-screen text triggered by aggravating a doppelganger, letting it flee, then answering the phone. It states there is no established fix for the stuck-customer case and recommends avoiding dialogue cancellation."
  - tier: "Editorial"
    title: "Diagnosis order, workaround ranking and prevention checklist"
    url: "https://shiftatmidnightwiki.vercel.app/guides/bug-fixes-stuck-items-softlocks"
    date: "2026-11-07"
    text: "The order in which to try workarounds, the distinction between save-level and input-level symptoms, the prevention checklist and the FAQ answers are our editorial synthesis of the sources above and the site's existing save, performance and Night 10 pages. They are recommendations, not developer statements."
---

# Shift At Midnight Bug Fixes: Stuck Items and Soft-Locks

If items stop responding in Shift At Midnight, you are not mis-clicking. PC and Xbox players report pick-ups failing after Night 8, sometimes recovering for part of a night and then failing again, and a restart does not clear it. This guide separates what is confirmed from what is still guesswork.

## What the "can't pick up items" bug looks like

A PC player reported on 8 October 2026 that after several playthroughs, every pick-up item except coins, weapons mounted on the wall or counter, mops from the bucket and trash bags from the pile stopped responding. Closing and restarting the game did not help. [Community]

An Xbox player reported the same shape on 2 October 2026: after Night 8 some items could be picked up while others could not, restarting did not help, and later in the night the items became usable again before failing at random points. [Community]

A third report from 23 August 2026 adds the same late-campaign pattern on Xbox Series hardware: weapons and traps stop responding on later days, shots stop registering, and the entity encounter tells the player to go back inside while they are already indoors. [Community]

One narrower case has its own page: in the forest limb cleanup mission, the task props refuse the bag interaction while the rest of the night plays normally. See the [forest limbs stuck guide](/guides/forest-limbs-stuck-guide). [Community]

In two reports the failure comes with an indoor "go back inside" prompt, a silhouette that moves while watched, and shots that stop registering — interaction, AI state and hit detection failing together. That points at corrupted session state, not a broken mouse or controller; the developer has not confirmed a cause. [Editorial]

## Is there an official fix yet?

No changelog names an item-pickup bug. We read all 36 announcements returned by the Steam News API for app 3722330 on 7 November 2026; the latest changelog, 1 September 2026, says only "Lots of various bug fixes and crash fixes." [Official]

The closest official acknowledgement is the 23 July 2026 day-one patch, which promised a fix for players who crash and then "cannot interact with the cursor or any buttons." [Official] That covers post-crash interaction, not items failing after Night 8.

| Date | Changelog | Bug line | Names the pickup bug? |
|---|---|---|---|
| 2026-07-23 | 6 Player Lobbies + Fixes | Promises a fix for players who crash and then cannot interact | No |
| 2026-08-20 | 15 Customers + Bug Fixes | "Lots of various bug fixes and crash fixes" | No |
| 2026-09-01 | 30 New Customers + More | "Lots of various bug fixes and crash fixes" | No |

The practical conclusion: there is no published hotfix to install, no console command and no confirmed setting that restores pick-ups. [Official]

## What to try, in order

There is no guaranteed fix. These steps run from least destructive to most destructive.

1. **Finish the night first.** One Xbox report says items became pickable again later in the same night. [Community] Push through if you are one interaction from the end.
2. **Quit to the menu, not desktop.** The results screen appears before the save write finishes, so force-killing there can damage the save. See the [Save System and Cloud Guide](/guides/save-system-and-cloud-guide).
3. **Back up the save folder.** Steam cloud copy: `userdata\<SteamID>\3722330`; the local path ends in `AppData\LocalLow\Kwalee\ShiftAtMidnight`. [Community]
4. **Load an older save or start a test run.** If pick-ups work there, the bug is in that save; if they fail everywhere, a fresh save will not help. A failure that survives a restart usually lives in the save, not the install. [Editorial]
5. **Verify or reinstall only after that test.** Steam verifies files, the Xbox PC app has Manage → Files → Verify and repair, and console players can reinstall. None repair a save. The [PC Issues Guide](/guides/pc-performance-guide) covers the menus.
6. **Report it on the official Discord** with platform, night, save age, what failed, and a clip. Every recent changelog sends bug reports there. [Official]

Do not delete the save as a first move. None of the reports show deletion fixing the bug, and it is the one step that can turn a recoverable run into a lost one.

## Other soft-locks players are hitting

### The final entity stops taking damage

If the final encounter begins with customers inside, the entity can stop taking damage and the fight appears frozen. A community write-up reports that shooting or scaring one remaining customer triggered completion in the demonstrated case — a workaround, not a universal fix. It also recommends avoiding dialogue cancellation. [Community]

### Duplicate, overlapping and stuck customers

Players report duplicate customers overlapping, one copy losing its items and staying in the store, doorway jams, and a broken transaction state when a sale completes while an injured customer flees. There is no established fix for a customer who stays after their items disappear; avoid dialogue cancellation and do not finish a sale while an injured customer runs. [Community]

### No customers after the phone call

One player reported that after a phone call saying "you owe us life", no customers entered the store. [Community] That is a single unanswered report from 20 August 2026, so treat it as unconfirmed. Finish the night if the game allows it, then reload the previous save.

### The truck over-delivers and crashes the lobby

A player reported the truck bringing three sets of three boxes, three times per night, every night, on multiple saves and in single player, with the extra deliveries crashing friends' games. [Community] No fix is recorded; have the host restart the session and stay out of the garage during deliveries.

### Smaller reported bugs

- **Wrong end-of-night report:** a Night 2 report credited a cop and a driver who never appeared, plus a driver doppelganger when no drivers spawned. Progression still worked. [Community]
- **Persistent bottom-screen text:** aggravating a doppelganger, letting it flee, then answering the phone can leave text stuck for the rest of the game. [Community]
- **Night 12 register state:** one Xbox player froze during a bear encounter, then found a leaf on the ID scanner and could take money repeatedly. One report, no confirmed cause. [Community]
- **Night 10 bucket stall:** a separate, well-documented problem. See the [Night 10 Stuck Guide](/guides/night-10-bucket-stuck-guide).

## Xbox-specific notes

The pickup reports are not PC-only. Xbox players describe the same late-campaign failure, plus frame drops outside near the trash and shots that stop registering. [Community] Console players cannot verify files the way Steam does; a reinstall and a cloud-save resync are the nearest equivalents. Controller prompts and mouse-and-keyboard behaviour are separate issues — see the [Controller and Steam Deck Guide](/guides/controller-support-steam-deck-guide) rather than changing your input setup hoping to fix an item interaction.

## When it is not a bug

Customers who leave before you serve them count as missed customers, which is why the end-of-night report lists people you never spoke to. Shooting a human costs money, and a wrong doppelganger call can cascade into a hunt. [Community] The test: if inputs work on some objects but not others and a restart changes nothing, it is probably the reported bug; if every input works, it is the game's rules. [Editorial]

## Prevention checklist

- Quit to the menu after a shift; never force-kill during the results screen.
- Keep cloud saves on — Steam cloud saves were added on 20 August 2026. [Official]
- Back up the save folder before a long session.
- Avoid dialogue cancellation, and do not finish a sale while an injured customer flees.
- Report new failures with platform, night and save age. [Official]

## FAQ

**Is there a patch that fixes the pickup bug?**
No changelog names it. The latest, 1 September 2026, only says "Lots of various bug fixes and crash fixes." [Official]

**Does restarting fix it?**
Not in the reports we found: both PC and Xbox players restarted and still could not pick items up. [Community]

**Will verifying files or reinstalling delete progress?**
Verifying does not touch saves; reinstalling can, depending on cloud sync. Back up first. [Editorial]

**Does it affect achievements?**
Unconfirmed. No official source connects the bug to achievements, and the reports do not mention them. [Unconfirmed]

**Is it on Xbox too?**
Yes; Xbox and Xbox Series reports match the PC symptoms. [Community]

**Can I still finish the run?**
Sometimes. One report says items returned later in the same night. Reload an older save rather than deleting the run. [Community]

## The short version

Shift At Midnight has a reported late-campaign bug that stops items, weapons and traps from responding, and it survives a restart. No changelog through 1 September 2026 names a fix. Finish the night if you can, quit to the menu instead of force-killing, back up the save, and test another save before reinstalling. The stuck-customer and Night 10 cases are separate — use the prevention steps and linked guides above.
