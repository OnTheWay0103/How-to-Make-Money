---
title: "Funnel Runners Multiplayer and Co-op: Players and Crossplay"
description: "Funnel Runners multiplayer and co-op guide: 1-8 player online co-op, no local split-screen or crossplay, session codes, voice chat and connection fixes."
category: "Guides"
version: "EA Patch #020"
updated: "2026-12-18"
date: "2026-12-18"
keywords:
  - funnel runners multiplayer
  - funnel runners co op
  - funnel runners crossplay
  - funnel runners local co op
  - funnel runners how many players
  - funnel runners multiplayer not working
  - funnel runners player count
  - funnel runners solo
  - funnel runners session code
  - funnel runners single player
related:
  - release-date-platforms
  - beginner-guide
  - van-repair-guide
  - updates-patch-notes
sources:
  - tier: "Official"
    title: "Steam appdetails API and store page - Funnel Runners"
    url: "https://store.steampowered.com/api/appdetails?appids=3712080&cc=us&l=english"
    date: "2026-12-18"
    text: "Categories include Single-player, Multi-player, Co-op and Online Co-op, with no Local Co-op or split-screen categories; platforms list Windows only; short description says you and up to 7 friends; requirements list a broadband internet connection."
  - tier: "Official"
    title: "Steam News API - Devlog #006 Lobbies and Devlog #007 Communication"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3712080&count=100&maxlength=0&format=json"
    date: "2026-12-18"
    text: "Devlog #006 confirms 1 to 8 players, auto-balancing of van problems and world spawns, identical map size for all player counts, public and private lobbies, kicking, and lobby options for map selection, time of day and voice chat; Devlog #007 explains proximity voice chat, walkie-talkies, broadcast radio and muting players."
  - tier: "Official"
    title: "Steam News API - Patch Notes #011, #012, #013, #017, #018, #019 and 0.34.28"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3712080&count=100&maxlength=0&format=json"
    date: "2026-12-18"
    text: "Patch #011 allows completely offline solo play; #012 adds a guard against mid-match joins, fixes lobbies exceeding 8 players, auto-reconnects to Steam out of Offline Mode and fixes voice chat init; #013 adds Session Codes, a Join Session field and Steam Presence joining for Invite Only lobbies; #017 extends voice chat reconnect retries from 10s to 120s; #018 adds a Play Solo button and experimental reconnect; #019 adds voice chat auto-region fallback; 0.34.28 notes Steam caps the lobby list at 50 active lobbies."
  - tier: "Community"
    title: "FunnelRunners.co known issues and Steam discussions"
    url: "https://funnelrunners.co/known-issues"
    date: "2026-12-18"
    text: "Independent community tracker listed AMD crash, unstable voice chat and infinite loading after returning to menu as July 18, 2026 launch issues; official patches since then address several of them, while connection and invitation issues remain in official known issue lists."
---

# Funnel Runners Multiplayer and Co-op: Players and Crossplay

Funnel Runners is an online co-op game for one to eight players on Windows PC through Steam. You can play solo, with friends in private lobbies, or with strangers in public lobbies. It does not support local split-screen co-op, and because it is Steam-only there is no crossplay with consoles.

## Quick Facts About Funnel Runners Multiplayer

The Steam store page describes the game as a first-person co-op survival game where "you and up to 7 friends" scavenge parts, fix the van and escape the tornado. The Steam categories back that description up: Single-player, Multi-player, Co-op and Online Co-op are all listed. Local Co-op, Shared/Split Screen, PvP and Remote Play Together are not listed.

| Question | Answer | Source |
|---|---|---|
| Player count | 1 to 8 (you plus up to 7 friends) | Steam store page, Devlog #006 |
| Multiplayer type | Online co-op through Steam lobbies | Steam categories, Devlog #006 |
| Local co-op / split-screen | Not supported | Steam categories omit local co-op |
| Crossplay | No; Windows Steam is the only platform | Steam appdetails platforms |
| Solo play | Supported; can be played completely offline | Patch #011 |
| Online requirement | Broadband Internet connection listed in system requirements | Steam appdetails |
| Platform for multiplayer | Windows 10/11 x64 via Steam | Steam appdetails |

## What Does the Player Count Change?

Funnel Runners auto-balances around your lobby size. Devlog #006 states the game is playable with any number of players from 1 to 8 as long as everyone has the game installed and an internet connection. It changes two major things: the number of problems on the van and the amount of spawns or events around the map.

| Lobby size | Van problems | Map events and spawns | Map size | Source |
|---|---|---|---|---|
| Solo | Solo gets fewer stacked issues | Lower pressure | Same as any other count | Devlog #006 |
| Small squad (2–4) | Moderate stack | Moderate pressure | Same | Devlog #006 |
| Full squad (up to 8) | More simultaneous problems | Bigger squads get more pressure | Same | Devlog #006 |

Devlog #006 calls the difference "not insanely different" but enough to give solo players a fighting chance because the map size does not shrink. Solo runners still need to move quickly. In a full squad, Patch #012 fixed an unintended bug that allowed more than eight players into the same lobby session, so eight is the enforced cap.

## How Do You Join Friends in Funnel Runners?

There are two ways to play with a specific group: a private or Invite Only lobby, or a public lobby that appears in the lobby list. Devlog #006 explains that the lobby system is an open list of public lobbies you can join from around the world, with the caveat that ping depends on where the lobby host is located. If you create your own lobby and set it to public, anyone can join, and the host can kick players. Private lobbies do not appear on the list.

Patch #013 on September 24, 2026 added several direct-invite quality-of-life features that matter if you are trying to connect right now:

- **Session Code.** The Session Info screen shows a session code that the host can view and copy. Share it with friends so they can join without searching the public list.
- **Join Session field.** The Session Lobby screen has a Join Session input field for direct joining by code.
- **Steam Presence joining.** Invite Only sessions support Steam Presence joining, meaning friends can right-click your profile and choose Join Game.
- **Clearer errors.** Generic join errors were replaced with specific "Match Full" and "Session Destroyed" messages.

There is one important platform limit. Patch 0.34.28 notes that Steam has a hard limit of 50 active lobbies in the list, so a friend's lobby might not appear if too many lobbies are open worldwide. The official advice is to use direct Steam invites in that case. Patch #012 also added a guard that prevents players from joining matches that are already in progress. If you disconnect, Patch #018 added an experimental Reconnect feature that lets players rejoin an ongoing match, and Patch #019 added automatic voice chat region fallback when the selected server fails.

| Action | How it works | Source |
|---|---|---|
| Host a private lobby | Set session to private so it is hidden from the public list | Devlog #006 |
| Invite a friend | Use direct Steam invite or right-click profile and Join Game | Patch #013, 0.34.28 |
| Join by code | Copy the Session Code from Session Info and enter it in Join Session | Patch #013 |
| Join a public lobby | Pick a lobby from the worldwide public list; ping follows host location | Devlog #006 |
| Play alone quickly | Use the dedicated Play Solo button on the main menu | Patch #018 |
| Rejoin after a disconnect | Experimental reconnect returns you to an ongoing match | Patch #018 |
| Join a match in progress | Blocked by a guard added in Patch #012 | Patch #012 |

## How Does Voice Chat Work?

Communication is tied closely to the survival design because the map is too large for everyone to stay in sight. Devlog #007 says the main system is proximity chat: you only hear players near you, and they only hear you. The twist is that screaming voices carry louder and farther through the map, so you may hear your friends as a tornado carries them away.

Beyond proximity voice, two gadgets bridge distance; the [items and uniforms guide](/guides/items-and-uniforms) covers both in more detail. The Walkie-Talkie is always with you; grab and interact with it to transmit to every walkie-talkie that is turned on. The Broadcast Radio sends your voice through megaphones on top of the van so it plays across the whole map. The van TV and pause menu let you mute players, adjust individual volume, or mute yourself.

| Voice feature | How it works | Source |
|---|---|---|
| Proximity chat | Only nearby players hear you; screaming carries farther | Devlog #007 |
| Walkie-Talkie | Always equipped; interact to talk to all active walkie-talkies | Devlog #007 |
| Broadcast Radio | Routes your voice through van megaphones | Devlog #007 |
| Push-to-Talk | Option added in 0.35.4; default keybind V or left shoulder button | Patch 0.35.4 |
| Voice chat region | Auto by default with manual options; auto-fallback added | Patch 0.35.15, #019 |
| Voice reconnect | Retries continuously at 10s up to 120s per retry | Patch #017 |
| Muting | Mute or adjust per-player volume in pause menu or van TV | Devlog #007 |

## Funnel Runners Multiplayer Not Working: What to Try

Multiplayer connection and invitation issues have been listed in several official known-issue sections, even as patches fixed individual causes. If you cannot connect, start with the official fixes that already exist before assuming the servers are down. Official notes describe Steam lobbies with a host who controls the session; they do not describe dedicated server regions beyond voice chat regions.

| Symptom | What official notes say | Fix to try |
|---|---|---|
| Stuck in Offline Mode | Patch #012 made the game auto-reconnect to Steam and leave Offline Mode without a restart; Patch #019 fixed a bug causing Offline Mode when Steam was available | Update to the latest build, then restart Steam or the game |
| Friend's lobby not in the list | Steam caps the public list at 50 active lobbies; public list shows lobbies worldwide | Send a direct Steam invite or Session Code |
| "Match Full" or "Session Destroyed" error | Patch #013 added specific error messages for these cases | Pick another lobby or have the host rebuild the session |
| Lobby shows the wrong player count | Patch #012 fixed a counter mismatch on the Crew Assembly screen | Update to a build after #012 |
| Kicked player rejoining | Patch #013 stopped kicked players rejoining after the match ended and lobby returned | Use host kick again after updating |
| Lobby exceeds 8 players | Patch #012 fixed the over-cap bug and enforces the eight-player limit | Update the host and all clients |
| Infinite loading when host leaves | Patch 0.12.1 fixed host leaving during map transition; #013 fixed host leaving at the end-game screen | Update to a build after #013 |
| Voice chat not working | Patch #012 fixed voice initialization; #017 extended reconnect retries; #019 added auto-region fallback | Check Session Info for voice status, switch region, or restart |
| Bug report browser fails while inviting | Listed as a known issue in Patch #018 and #019 | Close the report browser before inviting friends |
| Connection or invitation issues persist | Still listed in official known issues in recent patches | Report through the in-game button, Steam discussions or official Discord |

Another practical check: make sure everyone is on the same game build. Steam updates can arrive while a lobby is open, and a mismatched version can prevent your group from seeing the same sessions. Patch #012 also said the game will automatically reconnect to Steam and leave Offline Mode without restarting the game, which helps when an update briefly drops the connection.

## Can You Play Funnel Runners Solo or Offline?

Yes. Patch #011 on September 10, 2026 fixed the game so it can be played completely offline without an internet connection, alone. Offline mode displays the player as "APEX Employee #0000 (you)" in menus. Patch #018 later added a dedicated Play Solo button to the main menu so a solo run only takes one click instead of setting up a private lobby.

Solo play also unlocks the Lone Wolf achievement, which requires escaping the end tornado alone. Because the map size stays the same as in an eight-player game and only the van problem stack and spawn pressure shrink, solo runners should treat time as the main threat. The [beginner guide](/guides/beginner-guide) covers first-run priorities, while the [release date and platforms guide](/guides/release-date-platforms) explains why no console or crossplay version exists.
