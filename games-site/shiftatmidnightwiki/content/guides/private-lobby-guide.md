---
title: "Shift At Midnight Private Lobby: Friends-Only Setup"
description: "How to make a private or password lobby in Shift At Midnight, why the lobby settings go missing on a fresh save, and what to do when randoms join."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "shift at midnight private lobby"
  - "shift at midnight friends only lobby"
  - "shift at midnight password lobby"
  - "shift at midnight how to make a private lobby"
  - "shift at midnight lobby settings missing"
  - "shift at midnight endless mode private lobby"
  - "shift at midnight randoms joining"
  - "shift at midnight kick players"
related:
  - multiplayer-faq-guide
  - coop-strategy-guide
  - endless-mode-guide
  - voice-chat-mic-setup-guide
  - patch-notes-history
  - save-system-and-cloud-guide
  - rejoin-midgame-guide
sources:
  - tier: "Official"
    title: "Steam discussion — 'Doesn't prompt me to create private lobby on starting new endless mode save' — developer reply (hermionekw, [developer])"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229849207/"
    date: "2026-07-26 (posted and replied); 2026-11-29 (accessed)"
    text: "Original post, verbatim: 'It just launches me straight into the invite friends screen and randoms start joining'. A developer-badged account (hermionekw) replied the same day: 'Thank you for reporting, I have logged this :]'. This is the only developer acknowledgement of the missing lobby-options report found in the forum search."
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-23 (posted); 2026-11-29 (fetched)"
    text: "Read verbatim: 'When creating a lobby, you can now select a max player count of 6 players.' Confirms a lobby-creation screen with settings exists, and that max players is one of them. It repeats that the game is 'designed and has always been marketed around a maximum of 3 players'."
  - tier: "Official"
    title: "Steam announcement — 'OFFICIAL RELEASE DATE!' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-10 (posted); 2026-11-29 (fetched)"
    text: "Read verbatim: 'There will be a Steam-only public server browser either on-launch, or shortly after launch.' Establishes that open public lobbies are official and intended — an open lobby is not automatically a bug; the reported problem is being unable to choose a private one."
  - tier: "Official"
    title: "Steam announcement — 'SHIFT AT MIDNIGHT OUT NOW!!' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (posted); 2026-11-29 (fetched)"
    text: "Read verbatim: 'Play solo or with up to 2 extra friends!' Confirms the intended co-op size is three players, and that the launch post points bug reports to the Steam forums."
  - tier: "Official"
    title: "Steam announcement — 'CAN'T JOIN A LOBBY?' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (posted); 2026-11-29 (fetched)"
    text: "Official lobby troubleshooting: opt into the 'network-issues-patch' beta branch with the access code 'networkissues'. It addresses joining failures, not lobby privacy, and everyone in the group must switch."
  - tier: "Official"
    title: "Steam News feed — full scan of 37 announcements for lobby-privacy fixes"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-11-29 (fetched)"
    text: "All 37 items scanned for 'password', 'private', 'friends only', 'server browser' and 'lobby'. The only matches are the 10 July server-browser roadmap line and the 23 July max-player change. No changelog through 1 September 2026 announces a fix for missing lobby options or friends-only lobbies."
  - tier: "Official"
    title: "Steam discussion — pinned 'PLEASE REPORT BUGS IN THE SUB FORUM' (developer hermionekw)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/"
    date: "2026-07-22 (posted); 2026-11-29 (accessed)"
    text: "Developer-badged pinned post directs players to report bugs in the Bugs sub-forum (discussions/1), which is where the missing-lobby-options report was filed."
  - tier: "Community"
    title: "Steam discussion — 'Lobby Issue / Servers without Passwords'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677784229891646/"
    date: "2026-07-26 (posted); 2026-11-29 (accessed)"
    text: "Verbatim: 'If you decide to host a new lobby on a fresh save, the game gives you ZERO options for setting up server options (how many players, password/friends only/etc) and throws you into the open lobby menu by default. However, if you host a game off of an existing save game - THEN the actual lobby options appear.' The poster links this to open servers whose hosts did not know they were public."
  - tier: "Community"
    title: "Steam discussion — 'endless mode private lobby'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677784229923295/"
    date: "2026-07-27 (posted); 2026-11-29 (accessed)"
    text: "Original post: choosing Story Mode shows 'a screen asking for the lobby settings (password, friends only/open, number of players)', but choosing Endless Mode does not. Replies call it a known fresh-save bug and give the workaround: start the mode in single player, finish the first day, save and quit at the start of day two, then host from that save."
  - tier: "Community"
    title: "Steam discussion — 'PASSWORD YOUR LOBBIES'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677784229812043/"
    date: "2026-07-25 (posted); 2026-11-29 (accessed)"
    text: "Complaint thread about unpassworded friend lobbies. Replies include: 'a \"friend only lobby\" should already be unable to be joined? ... for some reason thats still a public lobby in this game'; 'The game is bugged and doesn't allow any lobby options on a new game, only on loading existing saves'; and 'Can confirm 150% that when creating a lobby on a fresh save - ZERO lobby options appear and it just throws you into an open lobby.' Player claims, not developer statements."
  - tier: "Community"
    title: "Steam discussion — 'STOP MAKING PUBLIC LOBBIES IF YOU ONLY WANT TO PLAY WITH YOUR FRIENDS'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581678128090347822/"
    date: "2026-07-29 (posted); 2026-11-29 (accessed)"
    text: "Shows the friction from the other side: a player says there is 'a literal option' for a friends-only lobby and asks hosts who kick strangers to use it. Useful evidence that the option is expected to exist even when some hosts never see it."
  - tier: "Community"
    title: "Steam discussion — 'Xbox version'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581683497192826658/"
    date: "2026-09-27 (posted); 2026-11-29 (accessed)"
    text: "Verbatim: 'On steam version you can host a game with name, lobby type, password and max players, but on xbox just creates a lobby instantly.' Establishes the reported Steam fields and the reported Xbox difference. Single source."
  - tier: "Community"
    title: "Steam discussion — 'How does multiplayer work'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581680955258869899/"
    date: "2026-08-29 (posted); 2026-11-29 (accessed)"
    text: "Question: 'Can you play with random people or is it just friends only!' Shows the public-versus-private distinction is still unclear to new players months after launch."
  - tier: "Community"
    title: "Steam discussion — 'Public Lobbies'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677784229821952/"
    date: "2026-07-26 (posted); 2026-11-29 (accessed)"
    text: "Describes hosts opening public lobbies and then kicking everyone who joins, consistent with hosts expecting a private lobby but getting a public one."
  - tier: "Editorial"
    title: "Step order, platform comparison and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/private-lobby-guide"
    date: "2026-11-29"
    text: "The order of the workarounds, the platform comparison, the 'how to tell it apart' table and the FAQ answers are our synthesis of the sources above. They are recommendations, not developer statements."
---

# Shift At Midnight Private Lobby: Friends-Only Setup

Shift At Midnight does have a private-lobby option, but it only appears on the host's lobby screen. On a brand-new save that screen is sometimes skipped, the game drops you into an open lobby, and strangers can join. The reliable fix is to host from an existing save rather than a fresh one.

## The short answer

- **Privacy is chosen on the host's lobby screen.** Players report fields for lobby name, type, password and max players. [Community]
- **A fresh save can skip that screen**, creating an open lobby instead. A developer replied "I have logged this". [Official]
- **Host from an existing save** to get the options back. This workaround is repeated most often. [Community]
- **Endless Mode is reported to skip the settings** even when Story Mode shows them. The same workaround applies. [Community]
- **"Friends only" may still be joinable by strangers.** One player reports it and another questions it. [Unconfirmed]

## What a private lobby is in this game

Shift At Midnight is an online co-op horror game for one host plus up to two friends. The launch announcement says: "Play solo or with up to 2 extra friends!" [Official] The developer later added a six-player maximum to the lobby menu while repeating that three is the designed size. [Official]

Public lobbies are intentional. The 10 July 2026 roadmap promises "a Steam-only public server browser either on-launch, or shortly after launch." [Official] That browser is how strangers find open games — and why an unprotected lobby fills up quickly.

## The settings players report

The Steam lobby screen is described with four fields: lobby name, lobby type (open, friends-only or password), password and max players. [Community]

Only the max-player field is officially confirmed. [Official] The rest are player descriptions, not developer specification. [Community]

## How to create a private lobby on Steam

1. **Start from a save you have already played.** The options screen is reported to appear when you host from an existing save. [Community]
2. **Choose Host rather than Continue**, if the menu separates them. The settings belong to lobby creation. [Editorial]
3. **Set the lobby type to friends-only**, then **add a password**. Players who have used both describe the password as the setting that actually keeps strangers out. [Community]
4. **Set the max player count.** Six is selectable; three is the designed size. [Official]
5. **Send Steam invites.** The [Multiplayer FAQ](/guides/multiplayer-faq-guide) covers the invite and join-error side.

If the lobby screen never appears, stop recreating lobbies and read the next section.

## Why the private option goes missing

The clearest report, from 26 July 2026, says hosting "on a fresh save" gives "ZERO options for setting up server options (how many players, password/friends only/etc)" and "throws you into the open lobby menu by default", while hosting "off of an existing save game" makes "the actual lobby options appear". [Community]

A second thread from the same week agrees: "The game is bugged and doesn't allow any lobby options on a new game, only on loading existing saves." [Community] A third player says they can "confirm 150%" that a fresh-save lobby shows no options and opens publicly. [Community]

The developer acknowledged it. On 26 July 2026 a developer-badged reply to "Doesn't prompt me to create private lobby on starting new endless mode save" reads: "Thank you for reporting, I have logged this :]" [Official] The original post is one line: "It just launches me straight into the invite friends screen and randoms start joining." [Community]

No changelog names a fix: the 37 Steam announcements through 2026-11-29 contain no lobby-options, friends-only or password entry. [Official] Reports also cluster in launch week, so check whether the screen appears before assuming the bug remains. [Editorial]

## Workarounds, in order

None is a confirmed developer fix; they are ranked from least to most disruptive and tied to reports. [Editorial]

1. **Host from an existing save.** This appears in every thread on the problem. Load a save, then create the lobby. [Community]
2. **For Endless Mode, make a save first.** Start Endless in single player, finish day one, save and quit at the start of day two, then host from that save. Players report the full options appear. [Community]
3. **For Story Mode, finish one night solo, then rehost.** The settings appear once there is a save to host from. [Editorial]
4. **Set a password, not just friends-only.** If friends-only is not enforced, the password is the second lock. [Community]
5. **On Xbox, use the platform's own privacy controls.** No in-game lobby-options screen is reported there, so restrict joins through Xbox account and party settings. This is a workaround, not a documented feature. [Community] [Editorial]

## Does "friends only" actually work?

Treat this as unresolved. One player states that a friends-only lobby "for some reason thats still a public lobby in this game" and calls it "a game issue" rather than player error. [Community] Another immediately asks them to double-check whether friends-only lobbies really are joinable by randoms. [Community]

No official post defines what the friends-only flag does. [Official] Until a patch note says otherwise, do not treat it as a guarantee; add a password or host from an existing save. [Editorial]

## Endless Mode private lobbies

Endless Mode is the post-story mode: "Infinite nights, only unlockable after completing story mode." [Official] The [Endless Mode Guide](/guides/endless-mode-guide) covers what changes inside it.

The lobby problem is reported to be worse there. One player says Story Mode gives "a screen asking for the lobby settings (password, friends only/open, number of players)", but Endless Mode "doesn't" give those options. [Community] Replies call it a known fresh-save issue and repeat the workaround: create an Endless save in single player, finish day one, quit at the start of day two, then host from it. [Community]

No separate "private Endless Mode" toggle is reported. [Community] The mode appears to use the same lobby system, so the fix is the same: get to a save, then host.

## Steam versus Xbox

| Feature | Steam | Xbox / PC Game Pass |
|---|---|---|
| Lobby name, type and password | Reported yes | Not reported |
| Max players | Official | Not reported |
| Public server browser | Official, Steam-only | Not reported |

The Xbox difference comes from one September 2026 report: "On steam version you can host a game with name, lobby type, password and max players, but on xbox just creates a lobby instantly." [Community] With no second source or developer confirmation, treat the Xbox column as a report, not a specification. [Unconfirmed]

Crossplay does not bridge them: Steam matches Steam, Xbox matches the Microsoft pool. The [Multiplayer FAQ](/guides/multiplayer-faq-guide) covers the pool split.

## If randoms keep joining

- **Check the lobby type before inviting.** A lobby created from a fresh save may already be public. [Community]
- **Password it, then re-invite.** A password is the setting players trust most. [Community]
- **Kick first, then change privacy**, so nobody rejoins mid-change. [Editorial]
- **Do not blame the joiners.** The July threads show hosts who did not know their lobby was public and joiners who did not know they were unwanted. [Community]

If you want strangers, leave the lobby open and skip the password. The friction came from hosts wanting privacy and joiners wanting a game, with no shared understanding of which lobby was which. [Editorial]

## How to tell this apart from other lobby problems

| Symptom | Likely problem | Where to go |
|---|---|---|
| No lobby screen; strangers join | Missing lobby options on a fresh save | This page |
| Cannot join a friend at all | Connection, build or pool problem | [Multiplayer FAQ](/guides/multiplayer-faq-guide) |
| Disconnected mid-night | Host connection or performance | [PC Performance Guide](/guides/pc-performance-guide) |
| "Failed to create lobby" | Network restrictions or NAT | [Multiplayer FAQ](/guides/multiplayer-faq-guide) |
| Teammates cannot hear you | Proximity chat or mic setup | [Voice Chat and Mic Setup](/guides/voice-chat-mic-setup-guide) |

The test: no lobby screen means this privacy problem; a screen you saw but cannot use is a join problem. [Editorial]

## FAQ

### How do I make a private lobby in Shift At Midnight?

Host from an existing save, set the lobby type to friends-only, and add a password. On a fresh save the screen is reported to be skipped, which is why the lobby opens publicly. [Community]

### Why don't I get lobby options when I host?

Players report that a brand-new save skips the lobby settings and opens a public lobby, while an existing save shows the full options. The developer logged the report on 26 July 2026, and no changelog through 2026-11-29 announces a fix. [Official]

### Does friends-only stop randoms from joining?

Unconfirmed. One player says friends-only lobbies remain joinable by non-friends, and another asks them to verify it. Set a password as well if privacy matters. [Unconfirmed]

### Can I make a private Endless Mode lobby?

Players report that Endless Mode skips the settings even when Story Mode shows them. The reported workaround: start Endless in single player, finish day one, save and quit at the start of day two, then host from that save. [Community]

### Is the missing lobby-options bug fixed?

No published fix. The developer logged it in July 2026, and a full scan of the Steam news feed through 2026-11-29 finds no related entry. Check your current build before assuming the workaround is still needed. [Official]

## Sources

- Steam discussion, "Doesn't prompt me to create private lobby on starting new endless mode save" (26 July 2026), including the developer reply: https://steamcommunity.com/app/3722330/discussions/1/581677784229849207/
- Steam discussion, "Lobby Issue / Servers without Passwords" (26 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581677784229891646/
- Steam discussion, "endless mode private lobby" (27 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581677784229923295/
- Steam discussion, "PASSWORD YOUR LOBBIES" (25 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581677784229812043/
- Steam discussion, "STOP MAKING PUBLIC LOBBIES IF YOU ONLY WANT TO PLAY WITH YOUR FRIENDS" (29 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581678128090347822/
- Steam discussion, "Xbox version" (27 September 2026): https://steamcommunity.com/app/3722330/discussions/0/581683497192826658/
- Steam discussions, "How does multiplayer work" (29 August 2026): https://steamcommunity.com/app/3722330/discussions/0/581680955258869899/ — and "Public Lobbies" (26 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581677784229821952/
- Steam discussion, pinned "PLEASE REPORT BUGS IN THE SUB FORUM" (22 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/
- Steam News API, announcements for app 3722330 (37 items, including 10 July, 22 July, 23 July and 1 September 2026 posts), fetched 29 November 2026: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json
