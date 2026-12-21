---
title: "Shift At Midnight Disconnected From Host: Co-Op Fixes"
description: "Shift At Midnight keeps disconnecting you from the host mid-shift? Dated co-op reports, the official beta branch, and a ranked fix list for Steam and Xbox."
category: "Guides"
version: "1.0"
updated: "2026-12-02"
date: "2026-12-02"
keywords:
  - "shift at midnight disconnected from host"
  - "shift at midnight keeps disconnecting"
  - "shift at midnight cannot join this session"
  - "shift at midnight co op disconnect"
  - "shift at midnight disconnected from host xbox"
  - "shift at midnight multiplayer crash"
  - "shift at midnight host disconnect"
  - "shift at midnight offline"
related:
  - multiplayer-faq-guide
  - pc-performance-guide
  - private-lobby-guide
  - coop-strategy-guide
  - save-system-and-cloud-guide
  - patch-notes-history
  - rejoin-midgame-guide
sources:
  - tier: "Official"
    title: "Steam announcement — 'CAN'T JOIN A LOBBY?' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (posted); 2026-12-02 (fetched)"
    text: "Official lobby troubleshooting: right-click the game in the Steam library, open Properties, Game Versions & Betas, enter the access code 'networkissues', and opt into the 'network-issues-patch' branch. It adds: 'Everyone you play with must also follow these instructions' and 'We are working towards creating a proper fix in the main version of the game, but for the time being, this should work!' The announcement is about joining lobbies, not mid-shift disconnects."
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-23 (posted); 2026-12-02 (fetched)"
    text: "Day-one changelog. Two relevant lines read verbatim: 'Fix for players unable to create joinable lobbies in Russia.' and 'Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.' It also repeats that the game is 'designed and has always been marketed around a maximum of 3 players' and that lobbies above 3 are 'outside of the way the game is designed'."
  - tier: "Official"
    title: "Steam announcement — 'OFFICIAL RELEASE DATE!' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-10 (posted); 2026-12-02 (fetched)"
    text: "Read verbatim: 'Xbox and PC Gamepass players will have crossplay. Steam players will only be able to play with other Steam players.' The same post promises 'a Steam-only public server browser either on-launch, or shortly after launch.' Establishes the two matchmaking pools and that Steam lobbies are found through Steam."
  - tier: "Official"
    title: "Steam announcement — 'SHIFT AT MIDNIGHT OUT NOW!!' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-07-22 (posted); 2026-12-02 (fetched)"
    text: "Read verbatim: 'Play solo or with up to 2 extra friends!' Confirms the intended co-op size is one host plus two guests, and directs bug reports to the Steam forums and the official Discord."
  - tier: "Official"
    title: "Steam News feed — full scan for disconnect and network fixes"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-02 (fetched)"
    text: "All 60 items returned by the Steam News API were scanned. The last changelog is 1 September 2026 ('30 NEW CUSTOMERS + MORE'); its only bug line is 'Lots of various bug fixes and crash fixes'. The 20 August 2026 and 29 July 2026 changelogs use the same generic wording. Every post after 1 September 2026 is a sale, bundle or awards notice. No announcement names mid-shift host disconnects, host migration or a disconnect hotfix."
  - tier: "Community"
    title: "Steam discussion — 'Disconnected from Host every lobby'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/418424310691078378/"
    date: "2026-08-16 to 2026-08-28 (posted); 2026-12-02 (accessed)"
    text: "ChiJoe reports the error 'every lobby', usually a few minutes into a night, and later clarifies it happens when their friend hosts: they play briefly, then disconnect with no consistent trigger. They tried restarting the router, a 'network beta workaround', and restarting the PC, Steam and the game; none worked. WalmartManager7 says a friend has the same problem joining their game. Tippman30 says the non-host player crashes every time. MOS reports the same issue on 28 August. No developer reply appears in the thread."
  - tier: "Community"
    title: "Steam discussion — 'CONNECTIVITY ISSUES'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/567051580345546839/"
    date: "2026-11-19 to 2026-11-27 (posted); 2026-12-02 (accessed)"
    text: "A.dot reports 'DISCONNECTED FROM HOST' and 'CANNOT JOIN THIS SESSION' and says they 'KEEP ENCOUNTERING' both. Gail replies that they get the message and also load in 'completely frozen', several times. Snackary adds on 27 November: 'Happening to me and two other friends as well.' No troubleshooting steps, workaround or developer reply appear in the thread."
  - tier: "Community"
    title: "Steam discussion — 'Game Crashes in Multiplayer'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581684470096077110/"
    date: "2026-10-06 to 2026-10-20 (posted); 2026-12-02 (accessed)"
    text: "pxndscxm reports that multiplayer normally works but sessions 'glitch out or crash on us both', and that both players tried hosting with the same result. MrsSpookyGhost reports the same with their husband. Sunny says crashes began in-game and later moved to the startup lobby. No successful workaround or developer reply appears in the thread."
  - tier: "Editorial"
    title: "Synthesis of official statements and player reports"
    text: "The troubleshooting order, the host/guest division of labour and the distinction between a join failure and a mid-shift drop are our recommendations. They are operational advice, not developer statements. No source in this guide confirms a root cause or a guaranteed fix."
---

# Shift At Midnight Disconnected From Host: Co-Op Fixes

Shift At Midnight's "Disconnected From Host" error means the co-op session lost the player whose save the world runs on. It is not a solo save fault, and as of December 2026 there is no confirmed one-step fix. Work through build matching, the official network beta branch, host stability and platform pools in that order.

## What the error actually means

Shift At Midnight is host-based co-op. One player creates a lobby, up to two friends join, and the campaign runs from the host's save. [Community] That explains two different messages:

- **"Failed to join session" or "Cannot join this session"** — you never got in. The problem is at the lobby door: different platform pools, a mixed build, privacy settings or a failed handshake. The [Multiplayer FAQ](/guides/multiplayer-faq-guide) covers this side.
- **"Disconnected from Host"** — you were already inside, then the link to the host dropped. The host may have crashed, lost their network, or closed the lobby.

This guide covers the second case. The existing lobby guides explain how to get in, not what to do after a mid-shift drop.

## What players are actually reporting

The reports come in two dated clusters, four months apart, with the same shape.

**August 2026.** A thread titled "Disconnected from Host every lobby" collects several players. The original poster says it happens "every lobby", usually a few minutes into a night, with no consistent trigger. They later clarify the decisive detail: it happens when their friend hosts, not when they host. They tried restarting the router, a beta-branch workaround, and restarting the PC, Steam and the game. None worked. [Community]

Replies describe the other side of the same event: the non-host player "crash[es] every time", and one player "Can't even finish a shift". [Community] From the host's screen it looks like a disconnect; from the guest's screen it often looks like a crash or freeze.

**October 2026.** A separate thread reports sessions that "glitch out or crash on us both". Both players tried hosting; every attempt failed the same way. A later reply says crashes began in-game and then moved to the startup lobby. [Community]

**November 2026.** A new "CONNECTIVITY ISSUES" thread reports both "DISCONNECTED FROM HOST" and "CANNOT JOIN THIS SESSION". One reply says loading in leaves them "completely frozen", several times. A third player says it is "happening to me and two other friends as well". [Community]

The pattern is not one person's router. It also matches the language players search: "shift at midnight disconnected from host", "shift at midnight keeps disconnecting" and "shift at midnight disconnected from host xbox" are live autocomplete suggestions as of December 2026. That is demand evidence, not a diagnosis.

## What the developer has and has not said

Three official statements matter, and none is a mid-shift disconnect fix.

The **22 July 2026** post "CAN'T JOIN A LOBBY?" gives the temporary `network-issues-patch` beta branch, access code `networkissues`. Everyone in the group must switch, and the developer is "working towards creating a proper fix in the main version of the game". Read the wording carefully: it is about **joining** lobbies, not staying connected after the shift starts. [Official]

The **23 July 2026** day-one patch includes "Fix for players unable to create joinable lobbies in Russia" and promises a later fix for players who crash and then cannot interact. Both are lobby and post-crash issues, not a named host-disconnect fix. [Official]

Every changelog since then uses generic language. The 29 July, 20 August and 1 September 2026 patches each close with "Lots of various bug fixes and crash fixes". The last changelog is **1 September 2026**; every later Steam post is a sale, bundle or awards notice. No announcement names mid-shift disconnects, host migration or a dedicated fix. [Official]

The honest position: the symptom is real and repeatedly reported, but the developer has not confirmed a cause or shipped a fix that names it. Precise netcode explanations are guesses.

## What to try, in order

These are ranked troubleshooting steps, not a developer checklist.

1. **Put everyone on the same build and branch.** Mixed builds are a documented connection failure; the whole group must switch together. [Official]
2. **Test the official beta branch once.** It is the only official networking change, announced for join failures, so it may not touch mid-shift drops. Steam only; the [Patch Notes guide](/guides/patch-notes-history) has the opt-in steps. [Official]
3. **Confirm the platform pool.** Steam players can only play with Steam players; Xbox and PC Game Pass share a pool. [Official]
4. **Move the host to the most stable connection.** Wired over Wi-Fi, and do not host while downloading or streaming. Standard practice, not a documented fix. [Editorial]
5. **Drop the lobby to three players.** The game is designed around one host plus two; six is selectable but "will likely become too chaotic". [Official]
6. **Do the basic network pass.** Restart the router, check the Windows firewall treats the game as a private-network app, and try disabling IPv6 if your router handles it poorly. These are generic steps from the [PC Performance guide](/guides/pc-performance-guide), not developer instructions. [Editorial]
7. **Rejoin and verify the world state before spending money.** The host's save is authoritative; check the shift, balance and objective first. [Editorial]
8. **If it happens every session, collect evidence.** Record platform, host or guest, exact error, shift, build/branch and a clip or log, then report it on Discord or the Steam Bugs forum. [Official]

## Host and guest: who should do what

The host owns the save, so the host backs it up, hosts from wired Ethernet if possible, and quits through the menu rather than force-killing the process. The [Save System guide](/guides/save-system-and-cloud-guide) has the paths.

The guest should not assume their personal campaign advanced; whether a guest keeps personal progress is not officially documented. [Community] Both players should agree on one host for the campaign, because alternating hosts can overwrite the same world. [Community]

There is no documented host migration. When the host drops, the session ends and the group re-forms around the host's save.

## Xbox and Game Pass notes

The beta branch is Steam-only. Xbox console and PC Game Pass players cannot opt into it, so make sure everyone is on the same platform pool and version instead. [Official]

Xbox and PC Game Pass crossplay with each other; Steam does not crossplay with either. A Steam/Game Pass split is the documented pool split, not a bug you can troubleshoot. [Official]

## How to report it so it gets fixed

Include platform and storefront, host or guest, who crashed first, the exact on-screen message, the shift number, Story or Endless Mode, build and branch, and whether the host was wired or on Wi-Fi. Add a clip or the player log if you have one. Post in the Steam Bugs sub-forum or the official Discord; the pinned forum post asks for platform, crash-or-bug classification, and images or video. [Official]

## FAQ

**Is it my internet?**
Not necessarily. The August reports include players who restarted their router and still dropped, and the November reports include a whole friend group. Test with a different host before buying new hardware. [Community]

**Did I lose my save?**
The host's save is the campaign. A disconnect can cost the current shift's progress, but the reports do not describe save corruption, and no source documents a rollback. Back up the host's folder and rejoin to check. [Editorial]

**Does the beta branch fix it?**
Unconfirmed. It was announced for joining failures and its text does not mention mid-shift drops. Worth one test, but do not expect it to be the cure. [Official]

**Can Steam players join Xbox or Game Pass friends?**
No. Xbox and PC Game Pass crossplay with each other; Steam is a separate pool. Use the same storefront for everyone. [Official]

**Is it fixed yet?**
No changelog through 1 September 2026 names it, and no changelog has shipped since. Check the Steam news hub before assuming a fix landed. [Official]

## The short version

"Disconnected From Host" is a mid-session co-op drop, not a solo save error and not the same thing as failing to join. The reports run from August to November 2026, hit hosts and guests differently, and have no confirmed cause or named fix. Match builds, test the beta branch once, confirm the platform pool, host wired, drop to three players, and report the exact symptom with a log.
