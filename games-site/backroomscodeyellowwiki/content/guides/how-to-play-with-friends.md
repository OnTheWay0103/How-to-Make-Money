---
title: "Backrooms: Code Yellow Co-Op Guide: Play With Friends"
description: "How to play Backrooms: Code Yellow with friends: hosting a lobby, the Patch #9 invite workflow, roles, push-to-talk and fixes for common join problems."
category: "Multiplayer"
version: "Early Access, Patch #18"
updated: "2026-11-19"
keywords: ["backrooms code yellow multiplayer", "backrooms code yellow co-op", "backrooms code yellow how to play with friends", "backrooms code yellow crossplay", "backrooms code yellow invite friends"]
related:
  - beginner-guide
  - tasks-and-funding
  - entities-and-stuns
  - faq-guide
sources:
  - tier: "Official"
    text: "Online co-op for 1-6 players; Steam categories list Single-player, Multi-player, Co-op and Online Co-op; Windows only - Steam store page, https://store.steampowered.com/app/4694270/Backrooms_Code_Yellow/, checked 2026-11-19"
  - tier: "Official"
    text: "Joining a game already in session was removed; the official way to add a player is save, exit to menu, create lobby, load from save, then invite - Steam patch #9, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498228017, 2026-09-26"
  - tier: "Official"
    text: "Push-to-talk, FPS limit and mouse sensitivity settings added - Steam patch #17, https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656378979, 2026-09-30"
  - tier: "Community"
    text: "Suggested co-op roles and the observation that solo is slower and tenser are community advice, not documented mechanics - community wiki, https://www.backrooms-code-yellow.wiki/multiplayer/Backrooms-Code-Yellow-multiplayer-guide, checked 2026-11-19"
---

# Backrooms: Code Yellow Co-Op Guide: Play With Friends

Yes, Backrooms: Code Yellow is built for friends: the store page calls it a 1-6 player online co-op game and Steam lists Online Co-op. But there is a catch added after launch. Since Patch #9 you cannot drop into a session that is already running. You must save, exit to the menu, create a lobby, load the save, and invite from there.

## What the Store Page Actually Promises

The official description is narrow and useful. It says "an online 1-6 player co-op game about investigating and collecting data in the infinitely massive Backrooms with your fellow employees." Steam's category list adds Single-player, Multi-player, Co-op, Online Co-op, and Family Sharing. It does not list local co-op, split-screen, or cross-platform play.

That means the supported configuration is online multiplayer through Steam, on Windows. There is no official console build, so there is no console-to-PC crossplay to configure. The [FAQ](/guides/faq-guide) covers the platform question in detail; the short answer is that everything official is Windows and Steam.

The "1-6" range is real in both directions. A solo lobby is supported, and the game does not require a second player to start. A six-player lobby is the maximum, not a recommended number. More players means more voices, more flashlights, and more people who can be grabbed at once.

## The Patch #9 Invite Workflow

This is the part that trips up new groups. Patch #9 removed joining games already in session because it caused problems with multiplayer replication. The patch note gives the replacement procedure word for word:

1. **Save the game.**
2. **Exit to the menu.**
3. **Create a lobby.**
4. **Load from the save.**
5. **Invite the new player.**

The new player joins at lobby load, not mid-run. In practice, this means the host owns the session state and every addition is a reload. Plan invites before the shift starts, not halfway through a task.

There is no official statement that this will be reversed. Treat it as the current design until a patch note says otherwise. If a friend is waiting, do not start the run and hope they can join later; they cannot.

## Hosting Checklist

The host carries the save, so the host carries the risk. Use this order.

| Step | Action | Why it matters |
|---|---|---|
| 1 | Update the game to the current patch | Patches change entity speed, pathing and settings |
| 2 | Set push-to-talk and mouse sensitivity | Patch #17 added both; voice discipline matters in a 6-player lobby |
| 3 | Create the lobby and confirm the save slot | The lobby is loaded from a save, not created fresh |
| 4 | Invite everyone before the run starts | Patch #9 blocks mid-session joins |
| 5 | Agree on roles and a meeting point | Prevents six people splitting in six directions |
| 6 | Save again before a long carry or a new area | A reload is the only recovery path |
| 7 | End the day only when the team is back | Funding is tied to returning alive |

The host should also be the person who knows where the save file is and who can restart the lobby without losing the group. If the host crashes, the session ends; there is no dedicated server fallback documented on the store page.

## Roles That Actually Help

Roles are community advice, not official classes. The game has no class system, no abilities, and no locked roles. What it does have is a task list and a shared world, so the useful division is by attention, not by character build.

- **Navigator.** Owns the route and the landmark callouts. Does not carry the camera. The navigator's job is to get the team back, which is the part most groups neglect.
- **Camera or task runner.** Carries the tripod camera and performs the recording. This player is stationary during the task, so they need someone watching the corridor.
- **Carrier.** Moves props, research data, and anything the team is bringing back. Patch #3 fixed moving furniture, so prop movement is an intended interaction rather than a glitch.
- **Spotter.** Watches doors, corners, and the route behind the team. Calls entity contact early. The spotter is the reason a grab does not become a death.

With two players, combine navigator and spotter, and combine camera and carrier. With six, do not double up on the same job; a second navigator who disagrees with the first is worse than no navigator.

## Voice, Push-to-Talk, and Noise

Patch #17 added push-to-talk. Use it. In a horror game, an open microphone broadcasts panic, background noise, and the exact moment someone sees an entity. Push-to-talk also makes callouts shorter and more useful.

The community advice to wear headphones and keep callouts to direction plus distance is sound, but it is advice, not a mechanic. The official sources do not describe an in-game noise meter or a proximity voice system. What is official is that entities can grab players, and that a grabbed player cannot punch their way free, because Patch #16 disabled unintended punching while grabbed.

## Adding a Player Mid-Run

There is exactly one official method, and it is the Patch #9 procedure. Save, exit, create a lobby, load, invite. The host should warn the team before doing it, because everyone else is pulled out of the run and back into the lobby.

This is also the recovery path for a disconnected player. If someone drops, the host saves when safe, exits, reloads the lobby from the save, and invites them back. Do not keep playing and hope the connection recovers; the session state is on the host, and a reload is the cleanest reset.

## Common Join Problems

| Symptom | Likely cause | What to do |
|---|---|---|
| Friend cannot join the running game | Patch #9 removed mid-session joins | Save, exit to menu, create lobby, load save, invite |
| New player spawns outside the group | They joined at lobby load, not at the current location | Reload from a save made after the group regrouped |
| Items duplicate after a reload | Save/load duplication bug | Patch #11 fixed this; update the client |
| Tape does not appear for other players | Known tape replication issue | Patch #8 fixed the stuck prompt; the visibility issue was still being investigated at that time |
| Camera footage does not count | Footage turn-in bug | Patch #4 fixed dropbox deposits; update the client |
| Research data looks unsaved | Visual save/load bug | Patch #12 fixed the display; verify on the current build |

If a problem is not on this table, check the patch notes before rebuilding the session. This game shipped more than a dozen patches in its first week, and most launch-week join problems were fixed in that window.

## Solo Is a Supported Mode, Not a Penalty

Steam lists Single-player, and the store description says one to six players. Solo is not a separate mode with different rules; it is the same job with fewer people. The community describes it as slower and more tense, which follows from the design: you still need to set up equipment, watch a corridor, and carry evidence, but you do it with one pair of hands.

If you play solo, the beginner guide's advice gets more important, not less. Deposit early, keep the route short, and do not carry a prop you cannot afford to drop. The [beginner guide](/guides/beginner-guide) is written for a first shift in either mode.

## Crossplay, Consoles, and What Is Not Supported

There is no official crossplay statement because there is no official console version. The Steam store page lists Windows only, and the appdetails payload reports macOS and Linux as false. A console release could be announced later, but as of 19 November 2026 no official store page or announcement exists.

Do not buy the game expecting to play with a friend on PlayStation or Xbox. That configuration is not supported, and no amount of lobby configuration will create it. The [FAQ](/guides/faq-guide) keeps the platform answer in one place so it does not get repeated as speculation across the site.

## Session Hygiene for Long Groups

The save is the only durable state. Treat it accordingly.

- Save before every invite, every long carry, and every new area.
- Name the save or note the slot, because the lobby loads from it.
- Do not end the day with evidence still in someone's hands.
- Do not let the host be the person most likely to alt-tab.
- After a crash, reload the last save and re-invite; do not start a fresh lobby and lose the funding.

The official patch history shows why this matters. Patch #10 fixed the hazmat employee failing to spawn after a new day, Patch #11 fixed item duplication after save/load, and Patch #12 fixed research data not visually saving. The save system is central to the game, and it has had bugs. A disciplined group loses less to them.

## Sources and Verification

Checked 19 November 2026 against the Steam store page, Patch #9, Patch #16, and Patch #17. The store page supplies the player count, categories, and platform. Patch #9 supplies the invite workflow and the reason for it. Patch #17 supplies push-to-talk. Role advice and the solo description are community observations and are labelled as such. If a future patch restores mid-session joining, the version badge above will be out of date and this page will need a rewrite.
