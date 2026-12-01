---
title: "PIT OF GOBLIN Co-op Guide: 6 Players and Crossplay"
description: "PIT OF GOBLIN supports six goblins across PC, PS5 and Xbox with crossplay. Here is how lobbies work, why joins fail, and the fixes confirmed in patches."
category: "Guides"
version: "1.0.6.2"
updated: "2026-12-01"
date: "2026-12-01"
keywords:
  - "pit of goblin multiplayer"
  - "pit of goblin crossplay"
  - "pit of goblin how many players"
  - "pit of goblin co op"
  - "pit of goblin multiplayer not working"
  - "pit of goblin lobby"
related:
  - pitofgoblin-beginner-guide
  - pitofgoblin-enemies-guide
  - pitofgoblin-patch-notes-guide
  - pitofgoblin-faq
sources:
  - tier: "Official"
    title: "Steam announcement - 'PIT OF GOBLIN v1.0 is here!'"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3253530&count=50&maxlength=0&format=json"
    date: "2026-11-03 (published); 2026-12-01 (accessed)"
    text: "The goblin limit increased from 4 to 6. Cross-platform play lets goblins on PC, PlayStation 5 and Xbox Series X|S (also available on Game Pass) play together."
  - tier: "Official"
    title: "Steam announcement - 'Hotfix Patch 1.0.6.2'"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3253530&count=50&maxlength=0&format=json"
    date: "2026-11-20 (published); 2026-12-01 (accessed)"
    text: "A small hotfix that tries to fix the issue of some hosts not being able to have more than one person join the lobby. The patch only affects Steam players."
  - tier: "Official"
    title: "Steam announcement - 'Patch 1.0.5.0' and 'Patch 1.0.6.0'"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3253530&count=50&maxlength=0&format=json"
    date: "2026-11-06 and 2026-11-13 (published); 2026-12-01 (accessed)"
    text: "1.0.5.0 increased the time a host waits before rejecting a connecting client, aimed at disconnects when loading takes longer. 1.0.6.0 rewrote asset handling to greatly reduce startup and loading times and RAM usage."
  - tier: "Community"
    title: "Player2 - Pit of Goblin co-op guide"
    url: "https://player2app.com/wiki/pit-of-goblin-co-op-guide"
    date: "2026-12-01 (accessed)"
    text: "Describes up to six players and cross-platform play across PC, PS5 and Xbox, including Game Pass."
---

# PIT OF GOBLIN Co-op Guide: 6 Players and Crossplay

PIT OF GOBLIN is built for a group: six goblins, one pit, and crossplay across PC, PlayStation 5 and Xbox Series X|S, including Game Pass. This guide covers how the lobby is supposed to work, the join problems the developer has actually acknowledged, and the habits that keep a six-player run from collapsing.

## How Many Players Can Join?

Six. The 1.0 update raised the cap from four to six. [Official]

That number is also the source of most lobby complaints. A six-player lobby is more sensitive to one slow loader, one platform mismatch and one player who joins mid-dive than a four-player lobby was. The patches below are largely about that.

## Crossplay: What Works

The 1.0 announcement states that goblins on PC, PlayStation 5 and Xbox Series X|S can play together, and that the game is also available on Game Pass. [Official]

Practical implications:

- **Everyone needs the same game version.** A console patch and a Steam patch do not always land at the same time. If one player cannot join, version mismatch is the first thing to check.
- **The host's platform does not restrict the lobby.** Crossplay is the point of the 1.0 update.
- **Game Pass players count as Xbox-platform players.** They are part of the same crossplay pool.
- **Voice chat is not guaranteed.** The game's communication options vary by platform; if you are mixing PC and console, agree on an external voice channel before the first dive.

## The Join Problems the Developer Has Confirmed

Three official patches touch connection behaviour. They are worth knowing because they tell you which problems are already supposed to be fixed and which are still open.

**Patch 1.0.5.0 (6 November 2026):** increased the time a host waits before rejecting a connecting client, so players who load slowly are less likely to fail the connection. The developer explicitly linked this to disconnect reports when joining games. [Official]

**Patch 1.0.6.0 (13 November 2026):** rewrote asset handling to greatly reduce startup time, loading time and RAM usage. That indirectly helps joins, because a client that loads faster is less likely to time out. [Official]

**Hotfix 1.0.6.2 (20 November 2026):** a targeted fix for "some hosts not being able to have more than one person join the lobby." The developer said it only affects Steam players and asked affected hosts to report whether it worked. [Official]

The wording matters: 1.0.6.2 is a "see if we can fix it" hotfix, not a declared permanent fix. If you still see a host that can only accept one player on the current build, that is a known open issue, not something you did wrong.

## A Lobby Troubleshooting Order

When a join fails, work through this order. It moves from the most common cause to the least.

1. **Check the build number on every machine.** Crossplay only works when the versions match.
2. **Restart the host's game.** A host that has been running for several hours is the most common cause of a lobby that accepts one player and then stops.
3. **Try a different host.** If the same host fails twice and another host works, the problem is host-side, not account-side.
4. **Reduce the lobby size for one test.** If four players join and the fifth fails, you have narrowed it to a capacity or connection issue.
5. **Check the platform mix.** If the failure only happens when a console player joins a PC host, note it and report it; the developer's hotfix was Steam-only.
6. **Wait for the next patch.** 1.0.6.2 shows the issue is on the developer's list.

Do not reinstall the game as a first step. It is the slowest fix and rarely the right one for a lobby problem.

## Playing Well as Six

Six goblins change the game's risk profile. More players means more carrying capacity, more noise and more ways to lose track of each other.

- **Pick a caller.** One player decides fight-or-flight. Six independent decisions is how a quiet floor becomes a swarm.
- **Pair up.** Two goblins per room is safer than six in one room and one alone in the dark.
- **Agree on the feeding moment.** The gong is a team decision. A player who rings it early can waste a dive.
- **Do not revive into an active room.** Clear the immediate area first.
- **Use the journal.** With six players, discoveries get lost in conversation; the journal is the shared record.

## Reviving Teammates

The revive altar is the recovery point, and patch 1.0.5.0 fixed a bug where the player model and first-person view could become crooked after respawning there. [Official]

Two habits:

- **Clear first, revive second.** A revive under fire usually produces a second down.
- **Announce the altar.** In a crossplay lobby, half the team may not know where it is.

## Solo and Small Groups

Solo is possible, and the game does not lock content behind a full lobby. The 1.0 design assumes co-op, but a two- or three-player group can still run the loop. If you are playing with fewer than six, expect to carry more food per trip and to skip the rooms that require split attention.

## Platform-Specific Notes

Crossplay is the headline, but the platforms are not identical in practice.

- **Steam** receives hotfixes first; 1.0.6.2 explicitly said it only affects Steam players. If a Steam host and a console player are troubleshooting different symptoms, they may be on different builds.
- **PlayStation 5 and Xbox Series X|S** get the same content, but input is gamepad-first. Patch 1.0.6.0 added slow-walk animations specifically because gamepad and console movement looked janky when not moving at full speed. [Official]
- **Game Pass** players are part of the Xbox platform pool. A Game Pass player joining a Steam host still needs the same version.
- **Mixed input** is fine mechanically, but voice chat is not guaranteed. Decide on an external voice channel before the first dive rather than during a monster fight.

## A Lobby Checklist Before the First Dive

A two-minute routine prevents most of the frustration that gets blamed on the game:

1. **Everyone confirms the build number.** If one player updated and another did not, stop here.
2. **Everyone confirms the same lobby.** Six players in two different lobbies is more common than it sounds.
3. **The host restarts if the game has been open for hours.** A fresh host is more reliable than a long-running one.
4. **Agree on a caller.** One voice decides fight-or-flight.
5. **Agree on the feeding moment.** The gong is a team decision.
6. **Agree on the retreat call.** Decide in advance what "leave" means, so nobody argues while carrying a cheese wheel.
7. **Check the journal.** If someone found a counter item last run, this is when to mention it.

None of these steps fixes a broken join on its own, but they stop a working lobby from turning into a failed run.

## Hosting Versus Joining

The host carries the session state. That has two consequences: a host with a slow machine or a long uptime is the most likely point of failure, and a host who leaves ends the session for everyone. If your group has one reliable machine, use it consistently. Rotating hosts between runs makes it harder to tell whether a problem is the game or the lobby.

## What Is Still Unconfirmed

- Whether dedicated servers exist, or whether all sessions are host-based.
- Cross-progression between platforms.
- Whether the 1.0.6.2 lobby fix fully resolves the one-player-join limit.
- Platform-specific voice chat support.

The developer has not published these details as of 1 December 2026. Check the patch-notes guide after each update.

## Quick Answer

PIT OF GOBLIN is a six-player crossplay game. Match versions, restart the host first, and treat 1.0.6.2 as an attempted fix rather than a guarantee. For the rest of the run, the beginner guide covers the loop and the enemy guide covers what will kill you while you are arguing about the lobby.

## Related Guides

- [PIT OF GOBLIN Beginner Guide](/guides/pitofgoblin-beginner-guide)
- [PIT OF GOBLIN Patch Notes](/guides/pitofgoblin-patch-notes-guide)
- [PIT OF GOBLIN FAQ](/guides/pitofgoblin-faq)
