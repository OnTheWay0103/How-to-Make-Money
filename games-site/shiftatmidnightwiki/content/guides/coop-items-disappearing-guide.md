---
title: "Shift At Midnight Co-op Items Disappearing: What to Try"
description: "Shift At Midnight co-op items disappear for guests while the host keeps theirs. Dated Steam reports, what players tried, and why no patch has fixed it yet."
category: "Guides"
version: "1.0"
updated: "2026-11-19"
date: "2026-11-19"
keywords:
  - "shift at midnight items disappearing"
  - "shift at midnight co-op items vanish"
  - "shift at midnight dropped items disappear"
  - "shift at midnight lost items multiplayer"
  - "shift at midnight guest items disappear"
  - "shift at midnight desync"
  - "shift at midnight cant pick up items multiplayer"
  - "shift at midnight item bug"
related:
  - bug-fixes-stuck-items-softlocks
  - multiplayer-faq-guide
  - coop-strategy-guide
  - item-locations
  - pc-performance-guide
  - resource-management
sources:
  - tier: "Community"
    title: "Steam discussion - 'Vanishing dropped items'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/564796840407518317/"
    date: "2026-10-16 (posted); 2026-11-04 (reply); 2026-11-19 (accessed)"
    text: "Original post: in co-op, when a guest drops an item it simply disappears; the problem does not affect the host, 'only to guests'. Reply on 2026-11-04: 'The things my friend takes disappear', starting 'after the 5th shift'. No workaround and no developer reply in the thread."
  - tier: "Community"
    title: "Steam discussion - 'Исчезают предметы' (Items disappear)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/567050311117651928/"
    date: "2026-11-04 (posted); 2026-11-19 (accessed)"
    text: "Russian-language report: for 'the second player on the server', an item disappears the moment they pick it up ('как только он берёт предмет в руки тот сразу исчезает'), and they then cannot pick up any items at all. Zero replies."
  - tier: "Community"
    title: "Steam discussion - '联机太卡了，会吞道具' (Multiplayer is too laggy and eats items)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581683835681416234/"
    date: "2026-09-30 (posted); 2026-10-05 and 2026-11-14 (replies); 2026-11-19 (accessed)"
    text: "Original post: online co-op is very laggy and items get consumed or lost. Two separate replies, five weeks apart, answer '我也是' ('me too'). No workaround, no developer reply."
  - tier: "Community"
    title: "Steam discussion - 'Game Crashes in Multiplayer'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581684470096077110/"
    date: "2026-10-06, 2026-10-10, 2026-10-20 (posts); 2026-11-19 (accessed)"
    text: "Three different players report co-op instability: the game 'glitch out or crash on us both' with either player hosting; a second player reports the same during play with their partner; a third reports crashes that later also occur in the start-up lobby. No workaround, no developer reply."
  - tier: "Official"
    title: "Steam News API - all announcements for app 3722330"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-11-19 (read)"
    text: "All announcements were scanned for 'item', 'drop', 'vanish', 'disappear', 'desync', 'sync' and 'lag'. No changelog names vanishing items or co-op item loss. The three changelogs that mention fixes at all - 2026-07-29, 2026-08-20 and 2026-09-01 - each close with generic wording such as 'Lots of various bug fixes and crash fixes'. The most recent changelog in the feed is 2026-09-01."
  - tier: "Official"
    title: "Steam announcement - 'CAN'T JOIN A LOBBY?' (network-issues-patch branch)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (published); 2026-11-19 (accessed)"
    text: "The developer's only published networking fix: opt into the 'network-issues-patch' branch with the access code 'networkissues'. It is described as a lobby-joining fix, and everyone in the party must switch. Nothing in the post mentions items, inventory or desync."
  - tier: "Official"
    title: "Steam announcement - '6 PLAYER LOBBIES + FIXES'"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-23 (published); 2026-11-19 (accessed)"
    text: "Day-one patch. Confirms the lobby design limit of three players and warns that the optional six-player setting is outside the intended design. It does not address item handling."
  - tier: "Editorial"
    title: "Workaround ranking, prevention checklist and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/coop-items-disappearing-guide"
    date: "2026-11-19"
    text: "The order of the troubleshooting steps, the distinction between guest-side item loss and the single-player pickup bug, the prevention checklist and the FAQ answers are our synthesis of the sources above plus the site's existing co-op, bug and performance pages. They are recommendations, not developer statements."
---

# Shift At Midnight Co-op Items Disappearing: What to Try

If items vanish for one player in Shift At Midnight co-op, you are hitting a reported multiplayer issue, not a missing item spawn. Guests report dropped items and picked-up items disappearing while the host keeps theirs. The reports run from late September to mid-November 2026 and no official changelog names the bug.

## What the item loss actually looks like

The reports describe three related shapes, and it matters which one you are seeing.

**Dropped items vanish for the guest.** The cleanest report is the 16 October 2026 thread "Vanishing dropped items": when a guest drops an item it simply disappears, and the poster notes the problem does not affect the host, "only to guests". [Community] A reply three weeks later adds a second version: "The things my friend takes disappear", beginning after the fifth shift. [Community]

**Picked-up items vanish instantly.** The 4 November 2026 Russian-language thread reports the opposite timing: for "the second player on the server", the item disappears the moment they pick it up, and after that they cannot pick up any items at all. [Community] That is a total loss of carry interaction for the client, not a one-off item.

**Items are eaten during lag spikes.** The 30 September 2026 thread opens with "multiplayer is too laggy and eats items", and two separate players reply "me too" — one on 5 October, one on 14 November. [Community] Five weeks apart, that is a continuing symptom rather than a single bad session.

The common thread is that the host's world stays intact while a client's item changes do not stick. Treat that asymmetry as your first diagnostic: if the host also loses items, you are probably looking at a different problem.

## Confirmed reports, dated

| Date (2026) | Where | What it says |
|---|---|---|
| 30 September | "Multiplayer is too laggy and eats items" opens | Lag plus items consumed or lost |
| 5 October | Same thread, reply | "Me too" |
| 6 October | "Game Crashes in Multiplayer" opens | Crashes with either player hosting |
| 10 October | Same thread, reply | Same instability with a partner |
| 16 October | "Vanishing dropped items" opens | Guest drops an item, it disappears; host unaffected |
| 20 October | Crash thread, third report | Crashes later also occur in the start-up lobby |
| 4 November | "Vanishing dropped items" reply | Friend's picked-up items disappear, after shift 5 |
| 4 November | Russian-language thread | Second player's picked-up items vanish; then cannot pick up |
| 14 November | Lag thread, second reply | "Me too" |

Nine dated posts across four threads and three languages. That spread is why this is worth a page rather than a footnote.

## What is officially acknowledged

Nothing specific. The developer's Steam announcement feed is the only official channel we can verify, and it does not mention items vanishing, inventory loss or desync. [Official]

The three changelogs that mention fixes at all are 29 July, 20 August and 1 September 2026, and each closes with generic wording such as "Lots of various bug fixes and crash fixes". [Official] The most recent changelog in the feed is 1 September 2026; the only later posts are a sale (26 October), a bundle (26 October) and a Horror Game Awards nomination (2 November), none of which is a patch. Every item-loss report above is later than the last changelog, so no shipped fix can be credited with solving it.

There is exactly one published networking fix: the `network-issues-patch` beta branch, announced on 22 July 2026 with the access code `networkissues`. Read the announcement carefully before you pin hopes on it. It is described as a fix for players who cannot join a lobby, and it requires everyone in the party to switch branches. It says nothing about items, inventory or synchronization. [Official] The full opt-in steps, the mixed-build warning and the branch history are on the [Multiplayer FAQ](/guides/multiplayer-faq-guide) and the [Patch Notes guide](/guides/patch-notes-history).

That leaves a gap every guide in this niche tends to paper over: no one has publicly documented a technical cause, so any confident explanation of the netcode you read elsewhere is a guess.

## What to try, in order

None of the Steam threads contains a confirmed fix, so these steps are ranked troubleshooting, not a checklist lifted from a developer post. [Editorial]

1. **Prove who owns the problem with a two-minute test.** Host a fresh lobby and have each player drop one cheap item and pick it back up. If only clients lose items, stop tuning the host's PC; the asymmetry is the signal.
2. **Put everyone on the same build.** Build mismatch is itself a connection failure, and the official branch guidance says the whole party must switch together. [Official] If one of you opted into `network-issues-patch` and the others did not, fix that before anything else.
3. **Try the official branch, with honest expectations.** It is a lobby-connection fix, so it may not touch item state — but it is the only official networking change that exists, and a party that cannot stay connected cannot test anything else. [Official]
4. **Keep the host on the most stable connection.** Wired over Wi-Fi, and avoid a host who is also streaming or downloading. This is standard practice rather than a documented fix. [Editorial]
5. **Stop dropping items on the floor.** Store through the register and shelf interactions, or hand items directly. The guest-drop report is the most reproducible shape, so removing floor drops removes the trigger. [Editorial]
6. **Restart the lobby between shifts**, not just between nights. The after-shift-five report suggests the failure can arrive mid-session; a fresh lobby gives you a clean state to compare against. [Editorial]
7. **Have the host perform the critical placement** for objectives where losing an item blocks progress. If a client's item change does not stick, the host's will. [Editorial]
8. **Rejoin and check before you commit.** After a client loses an item, rejoin the lobby and confirm the world state before spending money or starting a set-piece. [Editorial]

If you are on Xbox or PC Game Pass, step 3 does not apply — the branch is Steam-only. [Official]

## What this is not

Three nearby bugs get confused with co-op item loss, and chasing the wrong one wastes a session.

**The single-player pickup bug.** After Night 8, some players cannot pick items up at all, even solo. That is a separate, older report with its own page — see [Bug Fixes: Stuck Items and Soft-Locks](/guides/bug-fixes-stuck-items-softlocks). The distinguishing test is simple: does it happen in a solo session? If yes, it is not this bug.

**Customer items disappearing.** The same bug-fix page covers customers whose items vanish and who then stay in the store. That is a customer-state problem, not your inventory.

**A stuck restocking screen.** If the restock prompt locks you in place, that is the restocking soft-lock, covered separately in the [Stuck Restocking guide](/guides/restocking-stuck-guide). It can look like an item problem because the shelf refuses to clear, but the fix path is different.

## Prevention checklist

- Run the drop-and-pick-up test at the start of a session, before anyone buys anything.
- Confirm every player is on the same build and the same branch.
- Prefer wired hosting and a host who is not downloading.
- Avoid floor drops for objective items; use the register and shelf interactions.
- Place progression-critical items as the host.
- Restart the lobby after a shift in which anything vanished, rather than pushing on.
- Note the shift number when it starts — the one dated report puts the onset after shift five. [Community]

## FAQ

### Is my save corrupted?

Nothing in the reports points to save corruption. The losses are described as in-session world state on the client, with the host unaffected. Back up your save anyway before long sessions — the [save and cloud guide](/guides/save-system-and-cloud-guide) covers where it lives.

### Does the network-issues branch fix it?

Unconfirmed. The branch was announced as a lobby-joining fix and its announcement does not mention items or desync. [Official] It is still worth trying because it is the only official networking change, but do not expect it to be the cure.

### Why does only the guest lose items?

Players report exactly that asymmetry, but no official source explains the cause. [Community] We are not going to invent a netcode explanation to fill the gap.

### Is it worse above three players?

Unknown for item loss specifically. The developer does warn that the optional six-player setting is outside the intended three-player design, and that instability above three players is expected. [Official] If you are running a larger lobby, drop to three and retest.

### Does it happen in Endless Mode?

The reports do not separate Story Mode from Endless. The after-shift-five detail comes from a story run. [Community] Assume the same client-side risk applies and run the drop test in whichever mode you play.

## The short version

Co-op item loss in Shift At Midnight is a real, dated, cross-language cluster: guests lose dropped and picked-up items while the host keeps theirs, and it has been reported from 30 September to 14 November 2026. There is no official acknowledgement and no changelog that names it. Prove the host/client asymmetry first, align everyone on one build, try the official network branch with realistic expectations, stop dropping items on the floor, and let the host place anything progression-critical. Report it on the official Discord with your shift number and platform — that is the channel the developer points players to for bug reports.
