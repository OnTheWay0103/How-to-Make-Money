---
title: "Defilade Multiplayer and Co-op Guide: How Many Players"
description: "Defilade multiplayer and co-op: how many players can join, Quick Match, lobby search, version matching, co-op Defend waves, army cap and player count."
category: "Multiplayer"
version: "Early Access v0.1.281 + AI updated 2026-12-29"
updated: "2026-12-31"
date: "2026-12-31"
keywords:
  - defilade multiplayer
  - defilade co op
  - defilade demo coop
  - defilade demo multiplayer
  - defilade game multiplayer
  - defilade multiplayer mod
  - defilade max players
  - defilade players
  - how many players is defilade
  - defilade player count
  - defilade steam player count
related:
  - defilade-game-modes-and-factions
  - defilade-beginner-guide
  - defilade-patch-notes-and-roadmap
  - defilade-soldier-ai-guide
  - defilade-air-and-vehicles-guide
  - defilade-release-date-price-and-platforms-faq
sources:
  - tier: "Official"
    title: "Steam store page — Defilade (categories: Single-player, Multi-player, PvP, Online PvP, Co-op, Online Co-op)"
    url: "https://store.steampowered.com/app/5246700/Defilade/"
    date: "2026-12-31"
    text: "categories: Single-player; Multi-player; PvP; Online PvP; Co-op; Online Co-op; Family Sharing. Multiplayer matches are underway and it is the most fun! tags include Multiplayer, Co-op. No Steam Workshop field."
  - tier: "Official"
    title: "Steam News — Defilade Early Access Is Finally Here! (December 15, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-15 (published); 2026-12-31 (re-read via Steam News API)"
    text: "the side page in single player SKIRMISH now has seats for anything from 1v1 up to 3v3. put bots on your own side to fight with you, fill the other side however you want and give every bot its own personality. in a multiplayer lobby the host can put bots in any free seat on either team, and a bot on a team with players runs its own men, money and bases and never takes over yours. DEFEND... in co-op everyone joins the west and the waves get stronger the more friends you bring. pick DEFEND in SINGLE PLAYER, or on the GAME row in a multiplayer lobby. passwords and kick in multiplayer lobbies, and an army cap for every player. the multiplayer lobby list shows up to 50 games at a time, thats the most steam sends in one go, and you can always host your own."
  - tier: "Official"
    title: "Steam News — Patch Fixes + Quick Match + Ambulance Medics + Pop Smoke: v0.1.247 (December 17, 2026) and Patch Fixes + Waiting For Players: v0.1.248 (December 17, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-17 (published); 2026-12-31 (re-read via Steam News API)"
    text: "press quick match on the multiplayer page, pick 1v1 or 2v2 and skirmish rts, frontlines or any game, and the game finds you players on the same version as you... everyone has fifteen seconds to accept. if someone declines or does not answer, the rest go back to searching. every game in the list now shows its version. a game on an older or newer version than yours is marked older or newer with both numbers... new filters on the games list: joinable games or all games, which game is being played, and games with a password shown or hidden. a quick match is no longer called off after two minutes while a player is still loading. it waits up to ten minutes for players who are loading. quick matches hosted on windows now run the battle inside the game itself."
  - tier: "Official"
    title: "Steam News — Patch Fixes + Lobby Search: v0.1.240 (December 15, 2026), THE CHRISTMAS UPDATE (December 25, 2026) and Patch Fixes: v0.1.277 (December 26, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-15 / 2026-12-25 / 2026-12-26 (published); 2026-12-31 (re-read via Steam News API)"
    text: "the multiplayer page has a search box under HOST A GAME. type the start of the hosts steam name and you get their games from anywhere. a match now always runs on the PC of the player who made the lobby, so let the player with the strongest PC make it. the game list shows when a host is away, and your taskbar icon flashes when somebody joins you. A 2v2v2 or 1v1v1 no longer ends for everyone when the players of a beaten side leave, unless the host is the one who leaves. AI teammate no longer buys units at your outposts with your supply. in matches with 3 or more sides, bases and ammo trucks now resupply the soldiers of every side. A 2v2v2 or 1v1v1 no longer ends for everyone."
  - tier: "Official"
    title: "Steam API — GetNumberOfCurrentPlayers for app 5246700"
    url: "https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=5246700"
    date: "2026-12-31"
    text: "player_count: 13118 (2026-12-31)."
  - tier: "Community"
    title: "Steam Community discussions and reviews (multiplayer advice, player opinions)"
    url: "https://steamcommunity.com/app/5246700/discussions/"
    date: "2026-12-31"
    text: "Play against bots, train and have fun. Then after like 5h, try mp. Best rts game, not perfect, but It feels alive and is improving by the days. I played a lot of Men of War: Assault Squad 2. This scratches the same itch."
---

# Defilade Multiplayer and Co-op Guide: How Many Players

Defilade supports multiplayer and co-op — Skirmish and Frontlines with other players, Quick Match, lobbies with bots, and a co-op Defend mode. This guide covers how many players can join, how Quick Match and lobbies work after the December patches, what the host controls, and the player count as of December 31, 2026.

## How many players can play Defilade at once?

The official Skirmish seat limit is **1v1 up to 3v3** ([Official], December 15, 2026). The game also supports matches "with three sides" — the December 26 patch mentions "A 2v2v2 or 1v1v1 no longer ends for everyone when the players of a beaten side leave" ([Official]).

| Match setup | Confirmed by official text | Notes |
|---|---|---|
| Skirmish 1v1 | Yes | "seats for anything from 1v1 up to 3v3" |
| Skirmish up to 3v3 | Yes | Same source |
| 1v1v1 / 2v2v2 (three sides) | Yes | December 26 patch text |
| Quick Match 1v1 / 2v2 | Yes | December 17 patch text |
| Maximum total lobby players | **[Unconfirmed]** | The exact lobby cap is not stated in official text |

The number of players is also tied to performance. The developer says the AI soldier simulation is CPU-heavy: "This is why even 2v2 is a big ask at the moment, let alone 3v3, 4v4 or 5v5" ([Official], "The Truth About Defilade's AI Soldiers" pinned thread). There is no official 4v4 or 5v5 mode.

## How many players are actually online?

**13,118 players** were in-game at the moment of checking on December 31, 2026 ([Official], `GetNumberOfCurrentPlayers` API). This is a live snapshot, not a peak. Steam Charts / SteamDB historical peaks for Defilade are **[Unconfirmed]** — they were not retrieved.

For context, the Steam store page shows "Multi-player; PvP; Online PvP; Co-op; Online Co-op" categories and the tag "Multiplayer" ([Official]).

## How does Quick Match work?

The December 17 patch added **Quick Match** ([Official]):

- "press quick match on the multiplayer page, pick **1v1 or 2v2** and skirmish rts, frontlines or any game, and the game finds you players on the same version as you"
- "everyone has fifteen seconds to accept. if someone declines or does not answer, the rest go back to searching"
- "once everyone accepts, the match is set up with standard settings and starts by itself on one of the players computers"
- "if your game drops out of a quick match, you can rejoin it from the multiplayer page"

A follow-up December 17 patch (v0.1.248) changed the wait times: "a quick match is no longer called off after two minutes while a player is still loading. it waits up to **ten minutes** for players who are loading" ([Official]).

## How do lobbies work?

The multiplayer page (accessed from the main menu) lists games and lets you host your own:

- **Lobby list:** "the multiplayer lobby list shows up to 50 games at a time, that's the most steam sends in one go, and you can always host your own" ([Official], December 15).
- **Lobby search:** "the multiplayer page has a search box under HOST A GAME. type the start of the hosts steam name and you get their games from anywhere, not only the nearest 50 that steam sends to the list" ([Official], December 15).
- **Version check:** "every game in the list now shows its version. a game on an older or newer version than yours is marked older or newer with both numbers, so you can see straight away whose game needs updating" ([Official], December 17).
- **Filters:** "joinable games or all games, which game is being played, and games with a password shown or hidden" ([Official], December 17).
- **Passwords and kick, and an army cap for every player** ([Official], December 15).
- **Waiting room:** "in the match, everyone now sees a waiting for players card while the others are still loading in" ([Official], v0.1.248).
- **Host is the PC**: "a match now always runs on the PC of the player who made the lobby, so let the player with the strongest PC make it. The game list shows when a host is away, and your taskbar icon flashes when somebody joins you" ([Official], December 25).
- **Army cap:** "it is off by default now. You can still set one in a skirmish or in a lobby, including small ones of 35 and 50 each" ([Official], December 25).

### Can you add bots to a multiplayer lobby?

Yes. "in a multiplayer lobby the host can put bots in any free seat on either team, and a bot on a team with players runs its own men, money and bases and never takes over yours" ([Official], December 15). The December 26 patch adds "An AI teammate no longer buys units at your outposts with your supply."

### What happens if a player leaves?

"A 2v2v2 or 1v1v1 no longer ends for everyone when the players of a beaten side leave, unless the host is the one who leaves" ([Official], December 25). If you drop out of a quick match, "you can rejoin it from the multiplayer page" ([Official], December 17).

## What is co-op in Defilade?

The Steam categories include **Co-op** and **Online Co-op** ([Official]). Official co-op mentions in the patch text:

- **Defend co-op:** "in co-op everyone joins the west and the waves get stronger the more friends you bring" ([Official], December 15). The Defend mode is chosen "in SINGLE PLAYER, or on the GAME row in a multiplayer lobby" ([Official]).
- **Co-op orders:** "men back from the medic tent, off the ambulance, out of a refill, turned prisoners and a posts own men now take their own players orders in co-op, not just the hosts" ([Official], December 21).
- **Co-op visuals:** "in co-op your friend sees the medics, the carries and the falls" ([Official], December 17) and "in co-op your friend sees the same smoke" ([Official], December 17).
- **Co-op medic rule:** "When the host cant take your order you now see why, a quiet word where you gave it, and the line goes" ([Official], December 21).

There is no official statement on a co-op campaign — the game has no campaign mode in early access as far as the announcements show (**[Unconfirmed]**).

## Does multiplayer share the same maps as single player?

Yes. The December 28 desert update: "The desert is a whole new map now, in SKIRMISH and in FRONTLINES, in single player and in multiplayer" ([Official]). And "In multiplayer, everyone gets the same storm at the same time" ([Official], December 28). The December 25 patch: "Realistic Autumn V2... opens first now in single player and multiplayer" ([Official]).

A practical note for online players: "Online, everyone gets the host's desert" ([Official], December 28) and "a match now always runs on the PC of the player who made the lobby" ([Official], December 25).

## Can you save a multiplayer game?

No. The December 20 save update: "saving is for single player matches. it is off while you host or join a match" ([Official]).

## Is "Defilade multiplayer mod" a thing?

The search phrase "defilade multiplayer mod" appears in keyword lists, but there is no official mod support or Steam Workshop tab for Defilade ([Official], appdetails categories). A December 26 patch note says the in-game bug report includes "whether your game is modded" ([Official]) — meaning mods exist from the community, but a supported mod system is **[Unconfirmed]**. Note also that "defilade star wars mod" / "defilade zombie mod" queries refer to mods for other games, not RBGames' Defilade.

## What changed for multiplayer in the patches?

| Date | Patch | Multiplayer change |
|---|---|---|
| Dec 29 | v0.1.281 | FPV drone per-base cooldown applies to the enemy too ("The enemy plays by the same rule") |
| Dec 28 | Desert map | New desert in multiplayer; everyone gets the host's desert; same sandstorm for all |
| Dec 26 | v0.1.277 | 3+ sides resupply from all bases and ammo trucks; ammo truck belongs to its buyer in Frontlines/Defend; reconnect returns your units |
| Dec 25 | Christmas update | Match runs on the host's PC; 2v2v2/1v1v1 ending rule; army cap off by default |
| Dec 17 | v0.1.247–0.248 | Quick Match; lobby version display; filters; waiting-for-players card; 10-minute wait |
| Dec 15 | v0.1.240 | Lobby search box under HOST A GAME |
| Dec 15 | Launch | Passwords and kick; army cap; lobby list up to 50 games |

## What do players say about multiplayer?

A Steam discussion reply summarises the order players recommend: "Play against bots, train and have fun. Then after like 5h, try mp. Best rts game, not perfect, but It feels alive and is improving by the days" ([Community]). Another player compares the game to Men of War: Assault Squad 2 ([Community]).

See the [game modes and factions guide](/guides/defilade-game-modes-and-factions) for what each multiplayer mode is, the [patch notes and roadmap](/guides/defilade-patch-notes-and-roadmap) for every change, and the [beginner guide](/guides/defilade-beginner-guide) before your first online match.
