---
title: "Shift At Midnight Multiplayer FAQ: How Many Players, Crossplay & Co-Op Questions"
description: "Shift At Midnight player count, crossplay pools, couch co-op, inviting friends, and the official network-issues beta branch for failed join sessions."
category: "Guides"
version: "1.1"
updated: "2026-11-09"
keywords: ["how many players can shift at midnight have", "shift at midnight crossplay", "shift at midnight 6 players", "is shift at midnight couch co op", "shift at midnight how to play with friends", "shift at midnight local co op", "shift at midnight how to invite friends", "shift at midnight max players"]
related:
  - coop-strategy-guide
  - beginner-guide
  - pc-performance-guide
  - patch-notes-history
  - rejoin-midgame-guide
sources:
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-23 (published); 2026-11-09 (accessed)"
    text: "Read verbatim: 'When creating a lobby, you can now select a max player count of 6 players.' The same post warns the game is 'designed and has always been marketed around a maximum of 3 players' and that going above 3 is 'outside of the way the game is designed' and 'not recommended for your first playthrough'."
  - tier: "Official"
    title: "Steam announcement — 'CAN'T JOIN A LOBBY?' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (published); 2026-11-09 (accessed)"
    text: "Gives the opt-in steps for the temporary beta branch: right-click the game in the library, Properties, Game Versions & Betas, enter the access code 'networkissues', then select the 'network-issues-patch' branch. It adds that everyone you play with must follow the same steps."
  - tier: "Official"
    text: "Online co-op for up to 3 players with proximity voice chat; launch on Steam and Xbox / PC Game Pass — Steam store page and official materials"
  - tier: "Community"
    text: "The two-matchmaking-pool split (Xbox and PC Game Pass together, Steam separate), and the remaining join-session symptoms, are community-reported and not stated in one official document"
  - tier: "Editorial"
    text: "The question-and-answer framing, the build-matching advice and the troubleshooting order are our recommendations"
---

# Shift At Midnight Multiplayer FAQ: How Many Players, Crossplay & Co-Op Questions

*Shift At Midnight* is an **online co-op horror game** — but the multiplayer details are the source of more confusion than any other topic, mostly because the answers changed after launch. This FAQ answers the questions players actually type: how many players, crossplay, couch co-op, inviting friends, voice chat, and the join errors. For team roles and tactics once you're in a lobby, see the [Co-Op Strategy Guide](/guides/coop-strategy-guide).

## How Many Players Can Play Shift At Midnight?

**Up to 3 players in online co-op** — one host plus two friends. That is the number on the Steam store page, and the developer describes 3 as the design target.

**Six players is an official lobby setting, not a rumour.** The 23 July 2026 announcement "6 PLAYER LOBBIES + FIXES" says, verbatim: **"When creating a lobby, you can now select a max player count of 6 players."** The same post is blunt about what that means: the game is "designed and has always been marketed around a maximum of 3 players", and playing above 3 is "outside of the way the game is designed" and "not recommended for your first playthrough". [Official]

So the accurate answer is two-part: 6 is selectable in the lobby menu, and 3 is the number the game is balanced for. Expect scaling, pacing and the entity encounters to behave oddly above 3 — that warning comes from the developer, not from us.

Solo play is fully supported — the campaign scales for one player.

## Does Shift At Midnight Have Crossplay?

**Partially — it's split into two separate pools:**

| Pool | Who Can Play Together |
|------|----------------------|
| **Microsoft pool** | Xbox Series X\|S ↔ PC Game Pass / Microsoft Store — these share one matchmaking pool (Xbox Play Anywhere-style crossplay) and play together freely |
| **Steam pool** | Steam ↔ Steam only — Steam players match only with other Steam players |

**Steam ↔ Xbox / PC Game Pass: no.** The two pools don't connect — there's no shared lobby between them. Some early/pre-launch guides say "no crossplay at all"; the accurate post-launch picture is that crossplay exists within the Microsoft ecosystem, and Steam is isolated.

A full Steam-Xbox crossplay bridge has been mentioned as a possible future update — no date is confirmed.

## Does Shift At Midnight Have Couch Co-Op or Split-Screen?

**No.** There is no local co-op, couch co-op, split-screen, or LAN/system-link play on any platform. Multiplayer is **online only** — every player needs their own device, account, and copy of the game, even in the same household. If you're sharing one console or PC, the game is single-player for you.

## How to Play Shift At Midnight With Friends

1. **Steam**: add each other as Steam friends, then host or join through the **Steam invite** — the host's lobby is a private session, and friends join from the invite. (A public server browser exists on Steam for open lobbies.)
2. **Xbox / PC Game Pass**: invite through the standard **Xbox party/invite flow**.
3. Use **proximity voice chat** in-game to coordinate — it's positional, so distance and walls actually affect how well your team hears you.

Note: **"how to play with 4/5/6 players"** — 3 is the designed limit and 6 is the official lobby setting described above. Going above 3 works, but the developer calls it outside the intended design.

## The official network-issues beta branch

If joining keeps failing, there is an official fallback. The 22 July 2026 post "CAN'T JOIN A LOBBY?" gives the exact steps:

1. Open Steam, right-click **Shift At Midnight** in your library, then **Properties**.
2. Go to **Game Versions & Betas**.
3. Enter the access code **`networkissues`**.
4. Select the **`network-issues-patch`** branch and let the game update.
5. **Everyone you play with must do the same.** [Official]

Three things to know before you use it. It is Steam-only — there is no equivalent switch on Xbox. It is a temporary lobby-connection branch, **not** the Endless Mode beta; don't go looking for game modes in it. And build mismatch is itself a connection failure, so one player on the branch and one on the default build is a worse state than both on either. The [Patch Notes Guide](/guides/patch-notes-history) keeps the branch list and its history.

## Voice Chat, Muting, and Mic Discipline

- **Proximity chat** is built in and positional — teammates sound quieter the farther they are, and the entity can hear you through open mics
- **How to mute players**: the in-game session/player list has per-player mute options (the exact menu location varies by platform build — if you can't find it, check the pause menu during a shift)
- **Best practice**: push-to-talk or a muted default. The entity tracks audio, and an unmuted teammate is how most co-op runs die — see the [Entity Survival Guide](/guides/entity-survival-guide)

## Fixing "Failed to Join Session" and Lobby Errors

The most common reported causes, with the fix that applies to each:

| Error / Symptom | Likely Cause | Fix |
|-----------------|--------------|-----|
| Failed to join session | Host and guest on different pools (Steam vs. Microsoft) | Both players must own the game on the **same** platform pool |
| Failed to create lobby | Network restrictions / NAT | Restart the game, check firewall, host from a stable connection |
| Can't see friend's invite | Privacy settings | Set Steam/Xbox profile to allow invites from friends |
| Join fails above 3 players | 6-player lobby is outside the designed balance | Drop back to 3. The 6-player setting is official; the instability above 3 is what the developer warned about |
| Joins keep failing after a restart | Launch-week lobby problems | Opt into the official `networkissues` beta branch (steps above) — Steam only, and the whole group must switch |
| Friends on different branches can't connect | Mixed builds | Everyone on the same build: all on `network-issues-patch`, or all on the default branch |

If errors persist after a restart and a network check, the game's official Discord is the best place for current reports (the [tech & mods questions](/guides/pc-performance-guide) page covers performance-side causes).

## What Platforms Is Shift At Midnight On?

Launched **July 22, 2026** on:

- **Steam (Windows PC)**
- **Xbox Series X|S** (and **Xbox Game Pass** day one, including cloud streaming on Ultimate)

**Not available**: PlayStation 5, Switch, Mac, or mobile — the "coming to PS5" searches you may have seen are unanswered hopes, not announcements. There is no PlayStation or Switch version announced as of this update. For the full platform, price, and Game Pass breakdown, see the [FAQ](/guides/faq-content).

## Multiplayer FAQ Quick Answers

| Question | Answer |
|----------|--------|
| How many players? | Up to 3 designed; the lobby menu officially allows 6 (not recommended above 3) |
| Crossplay? | Xbox ↔ PC Game Pass yes; Steam isolated; no Steam-Xbox crossplay |
| Couch co-op / split-screen? | No — online only |
| LAN play? | No |
| Solo play? | Yes, fully supported |
| Voice chat? | Built-in proximity chat |
| PS5 or Switch version? | Not announced |

The short version: **three friends, online, on the same platform pool, with mics on push-to-talk** — that's Shift At Midnight at its best. For how to divide roles once you're in, read the [Co-Op Strategy Guide](/guides/coop-strategy-guide).
