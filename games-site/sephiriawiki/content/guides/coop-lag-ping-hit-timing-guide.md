---
title: "Sephiria Co-op Lag: Why You Get Hit Early and Dodge Late"
description: "Sephiria co-op lag explained: why players who are not the host get hit early and dodge late, what TEAM HORAY says about P2P, and what actually helps."
category: "Guides"
version: "1.1.5"
updated: "2026-12-28"
date: "2026-12-28"
keywords:
  - "sephiria co-op lag"
  - "sephiria multiplayer lag"
  - "sephiria ping"
  - "sephiria co-op dodge late"
  - "sephiria hit before animation"
  - "sephiria netcode"
  - "sephiria co-op hitboxes"
  - "sephiria high ping"
related:
  - "multiplayer-connection-fix-guide"
  - "coop-freeze-recovery-guide"
  - "coop-guide"
  - "sword-shield-build-guide"
  - "hard-mode-guide"
  - "faq-content"
sources:
  - tier: "Official"
    title: "Sephiria Future Updates Preview (Steam announcement, app 2436940) — Network Improvements"
    url: "https://store.steampowered.com/news/app/2436940/view/1799088287950279"
    date: "2025-05-12 (accessed 2026-12-28)"
    text: "Read verbatim from the Steam News API on 2026-12-28 (FeedLabel 'Community Announcements', 2025-05-12, gid 1799088287950279). Under Multiplayer Improvements → Network Improvements TEAM HORAY writes: 'Sephiria currently uses Steam's built-in multiplayer communication function, but this system has bandwidth limitations (we estimate around 5Mbps). As a result, when there are many items communicating in the late game, the bandwidth exceeds this limit, causing communication failures and ping spikes up to 2000ms. We are investigating various solutions, but currently there is no suitable solution. Due to this, we are also considering changing the communication infrastructure to Epic Online Services (EOS) in future patches. (Using EOS does not require an Epic account.) This is not yet confirmed, and we will consider various options to minimize inconvenience for you.' This is the developer's own description of the co-op transport."
  - tier: "Official"
    title: "Sephiria 0.11.7 Update (Steam announcement, app 2436940) — P2P prioritization"
    url: "https://store.steampowered.com/news/app/2436940/view/1830163047257153"
    date: "2026-04-16 (accessed 2026-12-28)"
    text: "Read verbatim from the Steam News API on 2026-12-28 (2026-04-16, gid 1830163047257153). Under multiplayer changes: 'To alleviate latency issues, prioritized P2P communication in multiplayer.' Followed by the developer's own caveat: 'However, it’s difficult to conclude that latency issues have been definitively resolved, and further adjustments may be necessary.' The same note asks: 'If you still experience latency issues post-update, please send your gaming environment details (OS, specifications, network speed, country, VPN usage, etc.) to our email for further investigation.'"
  - tier: "Official"
    title: "Sephiria 0.8.12 Update (Steam announcement, app 2436940) — high-latency Parry bonus"
    url: "https://store.steampowered.com/news/app/2436940/view/1810503566450829"
    date: "2025-09-12 (accessed 2026-12-28)"
    text: "Read verbatim from the Steam News API on 2026-12-28 (2025-09-12, gid 1810503566450829). Under the Dagger section: 'The dagger's 'Parry' has been improved to have judgment bonus in high-latency network environments. (Previously, judgment bonus was only applied to dash invincibility and fury invincibility)'. This is one of the few official lines that treats latency as a mechanic the game compensates for."
  - tier: "Official"
    title: "Sephiria 0.12.3 Update (Steam announcement, app 2436940) — Notice Regarding Multiplayer Bugs"
    url: "https://store.steampowered.com/news/app/2436940/view/1836506165564233"
    date: "2026-07-01 (accessed 2026-12-28)"
    text: "Read verbatim from the Steam News API on 2026-12-28 (2026-07-01, gid 1836506165564233). The 'Notice Regarding Multiplayer Bugs' section says: 'This is due to the 'reconnect' feature—alongside new content, we're developing a feature that lets players who disconnected mid-game reconnect if their existing session is still alive. The basic functionality is now implemented, but since much of the game's network code has changed, we're conducting QA testing with our partners.'"
  - tier: "Official"
    title: "Sephiria Update 0.5.0 (Steam announcement, app 2436940) — Multiplayer Lobby note"
    url: "https://store.steampowered.com/news/app/2436940/view/1791580426094550"
    date: "2025-02-17 (accessed 2026-12-28)"
    text: "Read verbatim from the Steam News API on 2026-12-28 (2025-02-17, gid 1791580426094550). Under Multiplayer Lobby: 'Note: Gameplay may be unstable in high-latency situations, so we recommend playing with friends/players in nearby regions.'"
  - tier: "Official"
    title: "Sephiria 1.0.24 Update (Steam announcement, app 2436940) — network disconnection mitigation"
    url: "https://store.steampowered.com/news/app/2436940/view/1840310314344750"
    date: "2026-08-07 (accessed 2026-12-28)"
    text: "Read verbatim from the Steam News API on 2026-12-28 (2026-08-07, gid 1840310314344750). The bug-fix list contains: 'Mitigated some network disconnection issues'. The later 1.0.31, 1.0.33 and 1.1.0–1.1.5 notes read on 2026-12-28 contain no line about latency, P2P or netcode (1.1.5 is the newest build, 2026-12-04)."
  - tier: "Official"
    title: "Steam store page and appdetails (app 2436940) — co-op categories"
    url: "https://store.steampowered.com/api/appdetails?appids=2436940&l=english&cc=us"
    date: "accessed 2026-12-28"
    text: "The appdetails JSON lists categories 'Multi-player', 'Co-op' and 'Online Co-op', and the store description reads: 'Team up with friends in online co-op for up to 4 players and explore the tower together.' There is no couch/local co-op category."
  - tier: "Community"
    title: "Steam discussion — 'Ping or hitboxes?' (General Discussions)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/565919334592970533/"
    date: "2026-09-09 (accessed 2026-12-28)"
    text: "Fetched in full on 2026-12-28. OP (9 Sep 2026): 'I don't know if it's because I'm usually playing in multiplayer, but I find myself often getting hit by attacks that I feel like shouldn't be connecting, or hit me way earlier than the visuals are indicating.' Replies: 'Ping is the cause in multiplayer'; 'the game has no hitbox issues'; and 'Yeah. The ping is a little rough. It's the reason I always take a weapon that can block when I'm not the host. Trying to do 60s with friends without that is just pain.'"
  - tier: "Community"
    title: "Steam discussion — 'disconnect during multiplayer' (General Discussions)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/567049039351299984/"
    date: "2026-10-22 to 2026-11-14 (accessed 2026-12-28)"
    text: "Fetched in full on 2026-12-28. OP (22 Oct 2026): 'Why does a disconnect during multiplayer kick the entire party out of the session?' and 'A disconnect should not automatically mean a failed run, especially after more than an hour of progress.' Two replies (29 Oct and 14 Nov 2026) report the same: 'unable to finish a single run wit a friend of mine' and 'Same thing, we had to give up because i keep getting kicked out of the game'."
  - tier: "Community"
    title: "Steam discussion — 'The game was really laggy tonight.' (General Discussions)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/567049039351276124/"
    date: "2026-10-22 (accessed 2026-12-28)"
    text: "Fetched in full on 2026-12-28. OP describes the game lagging in offline and online play and asks why hosting changes who lags: 'When I host a room, we both experience lag, but when he hosts, only I experience lag.'"
  - tier: "Community"
    title: "Steam negative reviews (English, negative filter) — ping and netcode quotes"
    url: "https://steamcommunity.com/app/2436940/negativereviews/"
    date: "posted 2025-09-28 to 2026-09-06 (accessed 2026-12-28)"
    text: "Read from the English 'negative only' review listing on 2026-12-28. Quotes used on the page: 'we're apparently still doing delay-based netcode in 2026' (13 Aug 2026); 'attacking/blocking and enemy attack hitboxes are all server-sided' (6 Sep 2026); 'In multiplayer with >100 ping, you have to dodge well before the attack would hit you' (5 Aug 2026); 'one of the two would have a 2-3 second lag spike, which would conclude the run for the one that wasn't hosting' (11 Aug 2026); 'ping is terrible -- well over 1000 ping' (28 Sep 2025). Reviewers are not named on the page."
  - tier: "Editorial"
    title: "Diagram and practical advice — site synthesis"
    url: "https://sephiriawiki.vercel.app/guides/coop-lag-ping-hit-timing-guide"
    date: "2026-12-28"
    text: "The timeline diagram and the 'what helps' list are this site's synthesis of the official notes and the player quotes above. The 'delay-based sync' mechanism is a community description, not an official TEAM HORAY statement, and is marked [Unconfirmed] wherever it appears."
---

# Sephiria Co-op Lag: Why You Get Hit Early and Dodge Late

Sephiria co-op lag makes attacks land earlier and dodges come out late for everyone except the host. Sephiria runs co-op on Steam's built-in multiplayer communication, and players who are not hosting report hits landing before the visuals match. This guide explains the timing problem, the official netcode history, and what actually helps.

## What the Lag Actually Feels Like

If you have played co-op without hosting and thought a hit landed before it touched you, you are not imagining it. Players describe the feel the same way across reviews and threads:

- **Hits land before the animation reaches you.** "hit me way earlier than the visuals are indicating". [Community — Ping or hitboxes?, 9 Sep 2026]
- **Dodges come out late.** "In multiplayer with >100 ping, you have to dodge well before the attack would hit you, and even then it feels like luck if you're allowed to dodge the attack or not". [Community — negative review, 5 Aug 2026]
- **The host has a different game.** The same reviewer says: "It feels like i can do the game 80% hitless when i'm hosting, and i'm just in a casino when i'm not". [Community — negative review, 5 Aug 2026]
- **Boss lasers and beam spam are where it hurts most** — the Library boss and the Underworld boss are named as the worst offenders. [Community — Ping or hitboxes?, 9 Sep 2026]

This is **not** the co-op freeze bug (you can move but cannot attack or interact) — freezes are covered in the [Co-op Freeze Recovery guide](/guides/coop-freeze-recovery-guide). This page covers the timing side only: the delay you feel in a working session.

## Why It Happens: Host Timing, Client Delay

The short version players give each other is that Sephiria's co-op is **delay-based** and **server-sided** — your inputs have to reach the session before they count. [Community — Unconfirmed as a technical description]

1. **There is a host, and the host's timing is the reference.** Hosting players dodge "when the attack would have hit you" and see that timing as correct. [Community]
2. **A client's dodge is sent to the session and comes back.** Pressed at the frame that looks correct on your screen, it can still arrive after the hit. This is the "dodge well before the attack would hit you" advice.
3. **Enemy attacks are judged on the session side.** One review's summary: "attacking/blocking and enemy attack hitboxes are all server-sided". [Community — negative review, 6 Sep 2026]
4. **One player describes it as "delay-based netcode in 2026"** and asks for "client-side hit detection". [Community — negative review, 13 Aug 2026]

![Sephiria co-op lag timeline: host vs. non-host attack and dodge timing](/images/coop-lag-ping-hit-timing-guide-lag-timeline.svg)

*Figure 1. Community model of how co-op lag changes attack and dodge timing for a non-host. The official statements below confirm Sephiria uses Steam's built-in multiplayer transport; the exact internal mechanism is a player read, not an official statement.*

The internal mechanism is **not documented by TEAM HORAY** and is marked **[Unconfirmed]** here. What is officially documented is the transport and the latency work history, below.

## What TEAM HORAY Has Said About Netcode

These are direct lines from the game's own announcements, read from the Steam News API on 28 December 2026. They are the only official statements this guide relies on.

- **Steam's built-in transport, with a bandwidth ceiling.** "Sephiria currently uses Steam's built-in multiplayer communication function, but this system has bandwidth limitations (we estimate around 5Mbps)." In late runs: "the bandwidth exceeds this limit, causing communication failures and ping spikes up to 2000ms." EOS is "not yet confirmed". [Official — Future Updates Preview, 12 May 2025]
- **P2P was prioritised in April 2026.** "To alleviate latency issues, prioritized P2P communication in multiplayer." But: "it’s difficult to conclude that latency issues have been definitively resolved". [Official — 0.11.7 Update, 16 Apr 2026]
- **The Dagger's Parry gets a high-latency bonus.** "judgment bonus in high-latency network environments". [Official — 0.8.12 Update, 12 Sep 2025]
- **The reconnect feature changed the network code.** "much of the game's network code has changed". [Official — 0.12.3 Update, 1 Jul 2026]

### Official Netcode Timeline

| Date | Build | Official line | What it means for lag |
|---|---|---|---|
| 17 Feb 2025 | 0.5.0 | "Gameplay may be unstable in high-latency situations, so we recommend playing with friends/players in nearby regions." | Play in the same region |
| 12 May 2025 | Future Updates Preview | Steam's built-in multiplayer has "bandwidth limitations (we estimate around 5Mbps)"; late runs cause "ping spikes up to 2000ms"; EOS is being considered, "not yet confirmed". | Root cause named |
| 12 Sep 2025 | 0.8.12 | Dagger's Parry gets "judgment bonus in high-latency network environments". | One mechanic compensates for ping |
| 16 Apr 2026 | 0.11.7 | "prioritized P2P communication in multiplayer" — but "it’s difficult to conclude that latency issues have been definitively resolved". | Transport changed, not fixed |
| 1 Jul 2026 | 0.12.3 | reconnect feature in development; "much of the game's network code has changed". | Network code churn |
| 7 Aug 2026 | 1.0.24 | "Mitigated some network disconnection issues". | Disconnects, not timing |
| 4 Dec 2026 | 1.1.5 | Newest build; no latency, P2P or netcode line. | No new netcode fix |

The trend is clear: TEAM HORAY has changed the transport (P2P prioritisation) and is working on reconnect, but **no announcement through 1.1.5 says the delay-based timing itself is fixed**. [Official]

## What Actually Helps When You Are Not the Host

There is no setting in the game that turns Sephiria's co-op into client-side hit detection. The things that help are about reducing the round trip and planning around it:

1. **Host with the lowest ping, not just the best machine.** Hosting removes the round trip for that player. [Community]
2. **Play in the same region.** The developers recommend "playing with friends/players in nearby regions". [Official — 0.5.0]
3. **Wired, not Wi-Fi, for the host.** The standard advice from the [Multiplayer & Connection Fixes guide](/guides/multiplayer-connection-fix-guide). [Editorial]
4. **Press dodge earlier than looks right.** Non-hosts should dodge before the attack visually lands. [Community — negative review, 5 Aug 2026]
5. **Bring a weapon that can block when you are not hosting.** One player's rule: "I always take a weapon that can block when I'm not the host." [Community — Ping or hitboxes?, 9 Sep 2026] Blocking is more forgiving than a timed dodge — see the [Sword & Shield build guide](/guides/sword-shield-build-guide).
6. **Lower particle effects in co-op.** Frame-rate help, not ping help, but it makes telegraphs easier to read. [Editorial — see the Co-op Performance section of the Controls & Settings guide](/guides/controls-settings-guide)

## What Is Not Lag

Two co-op complaints look like lag but are separate issues — do not spend hours on router settings if you have these:

| Symptom | What it is | Where to go |
|---|---|---|
| You can move but cannot attack, interact, or see teammates | Co-op freeze bug | [Co-op Freeze Recovery](/guides/coop-freeze-recovery-guide) |
| One player's disconnect ends the whole party's run | No reconnect; the run fails for everyone | [disconnect during multiplayer thread](https://steamcommunity.com/app/2436940/discussions/0/567049039351299984/) (22 Oct 2026) |
| Lag only for one player in the same house or room | The player's own machine or connection | [The game was really laggy tonight](https://steamcommunity.com/app/2436940/discussions/0/567049039351276124/) (22 Oct 2026) |

A disconnect can kick the entire party out, not just the dropped player — that is the missing-reconnect problem, covered with the freeze recovery flow. [Community — 22 Oct 2026]

## How to Report a Latency Problem

The 0.11.7 note asks affected players to send their environment details: "OS, specifications, network speed, country, VPN usage, etc." to the developer's email for investigation. [Official — 0.11.7 Update, 16 Apr 2026]

- Include: your OS, PC specs, network speed, country, VPN use, and whether you were hosting. [Official + Editorial]
- Add the game log. The 1.1.5 notes give the location `C:/Users/{Your_PC_Name}/AppData/LocalLow/TEAMHORAY/Sephiria` — `Player.log` for the current session, `Player-prev.log` for the previous one. [Official — 1.1.5 Update, 4 Dec 2026]
- Post in the Steam discussions or the official Discord; official patch notes direct bug reports to Discord. [Official]

## FAQ

**Q: Why do I get hit before the attack reaches me in Sephiria co-op?**
A: If you are not the host, your screen can show the telegraph later than the session judges the hit. Players report hits "way earlier than the visuals are indicating". Dodge earlier and host when you can. [Community]

**Q: Why is my dodge too late in multiplayer but fine solo?**
A: The dodge travels to the session and back. Even a visually correct dodge can arrive after the hit at high ping. [Community — Unconfirmed mechanism]

**Q: Does Sephiria use dedicated servers or P2P?**
A: TEAM HORAY says "Sephiria currently uses Steam's built-in multiplayer communication function", and 0.11.7 "prioritized P2P communication in multiplayer". EOS was considered, "not yet confirmed". [Official]

**Q: Is co-op lag fixed in 1.1.5?**
A: No announcement through 1.1.5 (4 Dec 2026) says the timing is fixed. The last netcode-related official line is 1.0.24's "Mitigated some network disconnection issues" (7 Aug 2026). [Official]

**Q: Is there a high-latency setting or local co-op?**
A: No. The store page lists "Online Co-op" but no local co-op category; the only official latency compensation found is the Dagger's Parry bonus from 0.8.12. [Official]

## Related Guides

- [Multiplayer & Connection Fixes](/guides/multiplayer-connection-fix-guide) — joining, ping spikes, desync, NAT and firewall
- [Co-op Freeze Recovery](/guides/coop-freeze-recovery-guide) — freeze bug, missing reconnect, recovery steps
- [Co-op Guide](/guides/coop-guide) — team composition, revives and boss coordination
- [Sword & Shield Build Guide](/guides/sword-shield-build-guide) — the block-first build non-hosts can fall back on
- [Hard Mode Guide](/guides/hard-mode-guide) — the 60-level endgame and its modifiers in co-op
- [Controls & Settings Guide](/guides/controls-settings-guide) — keybinds and co-op performance settings
- [Sephiria FAQ](/guides/faq-content) — platforms, co-op basics and common questions
