---
title: "How to Join a Friend's Game in Big Walk — Join Codes, Passwords & Fixes"
description: "How Big Walk's Join Code and Session Password work after patch 1.6.0 — where the host finds the code, how guests enter it, crossplay version rules, and what to check when a code will not connect."
category: "Multiplayer"
version: "1.0"
updated: "2026-12-20"
keywords:
  - "big walk join code"
  - "big walk how to join friend"
  - "big walk session password"
  - "big walk multiplayer invite"
  - "big walk crossplay join"
  - "big walk code not working"
  - "big walk join mid game"
  - "can you join big walk mid game"
  - "big walk late join"
  - "big walk drop in"
related:
  - "multiplayer-coop-guide"
  - "troubleshooting-guide"
  - "faq"
  - "controls-guide"
sources:
  - tier: "Official"
    text: "1.6.0 Patch Notes, Steam News, October 6, 2026 — https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656394984 (Join Codes now use letters and numbers; networking and error-message fixes)"
  - tier: "Official"
    text: "1.5.1 Patch Notes, Steam News, August 28, 2026 — https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1842212951302111 (password prompt clears after a failed attempt; slow vs unstable connection warnings)"
  - tier: "Official"
    text: "Big Walk store page, accessed October 23, 2026 — https://store.steampowered.com/app/1478500/ (2-12 players, crossplay)"
  - tier: "Community"
    text: "Big Walk Club, Big Walk Join Code: How to Find and Use It, last verified October 11, 2026 — https://bigwalk.club/co-op/join-code/"
  - tier: "Community"
    text: "IGN, How Co-Op and Crossplay Work — Big Walk Multiplayer Guide, 2026 — https://www.ign.com/wikis/big-walk/How_Co-Op_and_Crossplay_Work_-_Multiplayer_Guide"
  - tier: "Official"
    text: "Big Walk official FAQ — hosting, find join code, who can join, player count, play whole session, accessed 2026-12-20 — https://bigwalk.game/faq/hosting/ ; https://bigwalk.game/faq/find-join-code/ ; https://bigwalk.game/faq/who-can-join/ ; https://bigwalk.game/faq/player-count-differences/ ; https://bigwalk.game/faq/play-whole-session/ (host must start playing first, other players then connect; join code in Session Details once a game has started; Players setting does not limit how many may join; you can jump in any time)"
  - tier: "Community"
    text: "The Big Walk World, Can you join Big Walk mid-game?, accessed 2026-12-20 — https://thebigwalk.world/en/blog/join-mid-game (friends can join an active session via Join Code; late joiners reported to spawn at the starting area with radio and whiteboards; puzzle set-up fixed at session start; host leaving disconnects everyone; player reports via Steam discussions)"
  - tier: "Editorial"
    text: "The pre-join checklist and the failure-diagnosis order are our recommendations"
---

# How to Join a Friend's Game in Big Walk — Join Codes, Passwords & Fixes

> Live build 1.6.0 / Updated: December 20, 2026

Big Walk has no matchmaking. You either join a friend through your platform's friends list or you use the host's **Join Code**. Since patch **1.6.0** on October 6, 2026, those codes contain both letters and numbers — which sounds trivial until you spend ten minutes typing a letter as a digit.

This guide covers the host side, the guest side, the separate **Session Password**, and the checks that actually fix a code that will not connect.

## Two Ways In

| Route | Who it is for | What you need |
|-------|---------------|---------------|
| **Platform friends list** | Friends on the same platform | An active session visible in the friends-game list |
| **Join Code** | Anyone the host sends the code to, including crossplay friends | The current code, plus the Session Password if one is set |

The friends-list route is the easier one when it works. The Join Code is the fallback that works when the friends list does not show the session — and it is the documented route on the Mac App Store version, which does not use Game Center.

## Where the Host Finds the Join Code

The code is per session, not a permanent account code. That means it changes when the host starts a new session, and an old code from yesterday is worthless.

According to the community-maintained Join Code guide, which cites the official FAQ and version history:

- **Before the session starts**, the Join Code appears in a corner of the **host menu**.
- **After the session has started**, the host opens the in-game menu and selects **Session Details** to see the code again.
- **Session Details** is also where the host can change the session password.

If you are the host and cannot find the code, do not start describing your screen to the guest. Open Session Details and read the code exactly as it appears.

## Where the Guest Enters It

From the main menu, choose the join option and enter the code in the code field. In current builds the option is labelled **Join Game**; the exact label can vary by platform. **[Community-reported]**

Enter the code exactly, including letters, and enter the **Session Password in its own field**. Do not paste the password into the code field or the code into the password field — they are two different values, and mixing them is the most common self-inflicted join failure.

If the code is correct and the password is correct, the guest joins the host's world. There is no lobby to wait in; the session is the world.

## Join Code vs Session Password

These are the two values people confuse most often.

| Value | What it does | Who sets it | Where to find it |
|-------|--------------|-------------|------------------|
| **Join Code** | Identifies the specific session | Generated by the game | Host menu before the session; Session Details after |
| **Session Password** | Gates access to that session | Host | Entered separately by the guest; changed in Session Details |

The official version history says version **1.4.9** requires a Session Password when a host starts a new game. That is a start-of-session requirement, not a replacement for the Join Code. A code still identifies which session you are trying to join; the password proves you are allowed in.

If a world you have hosted before suddenly asks for a password, check whether the prompt is asking you to **create** a password rather than unlock an existing one. Community reports describe players treating a create-password box as a lockout when their save was never locked. Read the prompt before you panic.

## Crossplay and Version Rules

Big Walk supports crossplay across PC, Mac, PlayStation 5, and Nintendo Switch 2. The platform does not change how the code works; it changes how you get the code to the other person and whether an extra subscription is needed.

Two version rules matter:

1. **The first two sections of the version number must match.** For example, 1.6.1 and 1.6.4 can play together; 1.5.x and 1.6.x cannot. Check each device before you blame the code.
2. **Console patches can lag PC patches.** If one side has updated and the other has not, the version check will fail even with a perfect code.

Platform requirements are separate from the code: PS5 players need PlayStation Plus, Switch 2 players need Nintendo Switch Online, and PC/Mac players do not need an extra subscription.

## When the Code Does Not Work

Run the checks in this order. Most failures are solved in the first three.

1. **Is the host actually in the world?** The code exists before the world loads, but a guest cannot join a host who is still sitting in a menu or staring at a connection warning.
2. **Is the code current?** Codes are per session. Ask the host to read it from Session Details again rather than reusing an old message.
3. **Are the code and password in the right fields?** Re-enter both manually. Do not trust autofill.
4. **Do the first two version numbers match?** Update both devices.
5. **Is the host's connection warning showing?** Patch 1.5.1 made the in-game network warning distinguish a **slow** connection from an **unstable** one. Those are different problems: slow is a bandwidth issue, unstable is a drop issue. Read which one you have.
6. **Restart in the documented order.** Community guidance is guest first, then host. This forces both clients to rebuild the session.
7. **Try the platform friends list instead.** If the code path fails but the friends list shows an active game, join from there.
8. **Check for a modded client.** Patch 1.6.0 stopped modded clients from performing certain actions that could disrupt other players on the server. If one player is running mods, that is a variable worth removing.

Patch 1.6.0 also fixed several rare networking issues that prevented connections and improved the error and warning messages. If your game is not on 1.6.0 or later, update before troubleshooting further.

## Password Retry Behavior

Patch 1.5.1 changed one small but useful thing: **the password prompt now clears after a failed attempt.** Before that, a wrong password could leave the field populated, and the next attempt would resubmit the same wrong value. If you are on an older build, clear the field manually between attempts.

The same patch changed the wording of the password prompt on the host menu. If the wording in your build differs from a guide, trust your build.

## Hosting Etiquette and Security

- **Send the code privately.** A public code plus a weak password is an open session.
- **Change the password in Session Details** if the code has been shared too widely.
- **Do not reuse an old code.** It belongs to a session, not to you.
- **Remember where saves live.** Community guidance says save data stays on the host's device, so the host is the person who needs to be available when the group wants to continue. **[Community-reported]**

## Can You Join Big Walk Mid-Game?

Yes — a friend can join a session that is already in progress. The official FAQ says the host "will need to start playing first," and "Once a host starts a session, the other players can then connect to it." It also describes Big Walk as "a nice place to hang out, and you can jump in any time you feel like taking a big walk for its own sake." **[Official]**

The catch is that **Join Codes are generated per session**, so a late joiner needs the current code, not one sent when the group first started. Once the host is loaded into the world, they open the in-game menu → **Session Details**, read the Join Code (and Session Password, if one is set), and send it privately. **[Official]** The guest enters it in Join Game the same way as any other join.

What actually happens when someone arrives late is only community-documented: players report that late joiners appear at the **starting area** — with the radio and whiteboards there — rather than beside the group. Agree on a meeting point before they connect, and expect them to walk to you. **[Community-reported]**

Two official rules keep groups from getting stuck:

- **The "Players" setting is not a cap.** Each session is started as a 2-player, 3-player or 4+ player version of the world, and the FAQ says that setting "only adjusts how the challenges are configured. It does not limit the number of players that may join." Treat it as the minimum group size, and pick the lower number if some people won't stay for the whole session. **[Official]**
- **The host owns the session and the save.** When the host stops, everyone disconnects; continuing later means the same host hosting again. Late joining does not transfer save ownership. **[Official]**

| Mid-game join question | Answer | Basis |
|---|---|---|
| Can a friend join an active session? | Yes — host must be loaded into the world, then share the current Join Code | [Official](https://bigwalk.game/faq/hosting/) |
| Where does the host find the code mid-session? | In-game menu → Session Details | [Official](https://bigwalk.game/faq/find-join-code/) |
| Does the 2 / 3 / 4+ Players setting block late joiners? | No — it tunes challenges and acts as a minimum, not a cap | [Official](https://bigwalk.game/faq/play-whole-session/) |
| Where does a late joiner appear? | Reported at the starting area, not with the group | [Community](https://thebigwalk.world/en/blog/join-mid-game) |
| Does the puzzle set-up change for late joiners? | No — the player-count version is chosen when the session starts | [Official](https://bigwalk.game/faq/player-count-differences/) + [Community](https://thebigwalk.world/en/blog/join-mid-game) |
| What happens when the host leaves? | Everyone disconnects; the same host must re-host to continue | [Official](https://bigwalk.game/faq/hosting/) |

For the rest of the multiplayer setup — 2–12 player counts, crossplay and voice chat — see the [Big Walk multiplayer co-op guide](/guides/multiplayer-coop-guide). If the code fails even while the host is in the world, work through [When the Code Does Not Work](#when-the-code-does-not-work) and the [troubleshooting guide](/guides/troubleshooting-guide). Quick answers to common game questions live in the [Big Walk FAQ](/guides/faq).

## Join Code FAQ

**Do I need a code if we are friends on Steam or PSN?** No. Platform friends can join from the friends-game list while the session is active. The code is the fallback and the cross-platform route.

**Do codes work across PC and PS5?** Yes, crossplay is supported. Both players still need matching first-two-section versions and the correct platform subscription.

**Why did my code stop working?** The host started a new session. Codes are per session, so ask for the current one.

**Is the code case-sensitive?** Not documented. Enter it exactly as shown and assume it is. **[Unconfirmed]**

**Can someone join mid-walk?** Yes. The host stays loaded in the world and shares the current Join Code from **Session Details**; late joiners are reported to appear at the starting area. See [Can You Join Big Walk Mid-Game?](#can-you-join-big-walk-mid-game) for the full flow. **[Official]**

**Where is the password?** It is separate from the code. The host sets it when starting a new game and can change it in Session Details.

## Pre-Join Checklist

- [ ] Host is loaded into the world
- [ ] Code copied from the current session, not an old message
- [ ] Password entered in its own field
- [ ] First two version sections match on every device
- [ ] Platform subscription active where required
- [ ] No modded client in the group
- [ ] If it still fails, restart guest first, then host

The code is not a magic key. It is a session identifier. Treat it as one and most join problems disappear.
