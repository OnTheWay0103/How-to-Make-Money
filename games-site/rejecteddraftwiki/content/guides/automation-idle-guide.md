---
title: "Rejected Draft Automation Guide: Idle, Protocols & Tools"
description: "Rejected Draft automation and idle guide: Auto-Challenge, Auto-Retry, Portfolio Review, Sketch Hiding, upgrade toggles, Battle Speedup and offline progress."
category: "Mechanics"
version: "Early Access (December 2026)"
updated: "2026-12-22"
keywords:
  - rejected draft idle guide
  - rejected draft idle game guide
  - rejected draft idle game
  - rejected draft incremental game
  - rejected draft automation
  - rejected draft battle speedup
related:
  - beginner-guide
  - redraw-guide
  - feat-medals-guide
  - rejected-draft-codes
  - unscramble-guide
sources:
  - tier: "Official"
    title: "Steam store page and About This Game - Rejected Draft (appid 4574820)"
    url: "https://store.steampowered.com/app/4574820/"
    date: "2026-12-22"
    text: "Play actively when there is a build to rethink or a wall to solve; otherwise let idle progress and automation do their job; as you advance more of the game learns to run itself; check in for ten minutes, leave it running while you work, or come back later with a pile of resources; compete across 50 leaderboards with no paid advantages."
  - tier: "Official"
    title: "Steam News - Two Centuries of Playtime in 25 Days - Thank You & Happy Holidays! (Dec 8, 2026)"
    url: "https://store.steampowered.com/news/app/4574820/view/1851095567589949"
    date: "2026-12-22"
    text: "Rejected Draft will continue making offline progress; 12 updates in the first 25 days; 1.75 million hours played in the Early Access version in 25 days."
  - tier: "Official"
    title: "Steam Community discussion - Showdown Practice (player and developer notes)"
    url: "https://steamcommunity.com/app/4574820/discussions/0/568177389832568042/"
    date: "2026-12-22"
    text: "Players report Minigame Practice is at Settings, Help & Community, last tab; Showdown victories still grant victory rewards; Skip lists a victory count and a separate chance at the 2-heart reward; 10 free wins give a higher reward than expected because of repeat-victory falloff, with a 5% chance to roll 100 wins."
  - tier: "Community"
    title: "Game Handbooks - Rejected Draft automation, battle speed and audio settings (reviewed Nov 18, 2026)"
    url: "https://gamehandbooks.com/rejected-draft/guides/automation-controls/"
    date: "2026-12-22"
    text: "Upgrade automation controls sit to the right of Max in Stat Upgrades; Auto-Challenge and Auto-Retry are in the Protocols column of the battle interface; Number Notation is in Settings, Appearance; the demo speed box was replaced by a charge-based Battle Speedup that recharges over time and eventually becomes faster than the demo 2x; recharge rate and cap not published."
  - tier: "Community"
    title: "RejectedDraft Wiki - Priority and Stuck guides (updated Nov 15, 2026)"
    url: "https://rejecteddraft.wiki/tips/stuck"
    date: "2026-12-22"
    text: "Portfolio Prioritizer lets you set priorities for up to 3 groups of sketches; hiding sketches prevents Portfolio Review from stalling; Auto-Retry suits low win-chance fights such as 5%; leaving the game idle for 8 hours or more speeds up progress a lot at max concept milestones."
  - tier: "Community"
    title: "GrindNStrat - Rejected Draft Beginner Guide"
    url: "https://grindnstrat.com/rejected-draft-beginner-guide/"
    date: "2026-12-22"
    text: "Auto-Challenge keeps fighting the same enemy while you survive; Auto-Retry restarts fights after defeat; Portfolio Review sweeps the Gallery and advances once a sketch is maxed; Sketch Hiding hides maxed or unbeatable sketches; Max Buy costs Ink and buys the maximum affordable levels; Graphite Pump generates 0.5 Graphite per second."
  - tier: "Community"
    title: "How To Video Game - Rejected Draft: When to Redraw (Auto-Redraw)"
    url: "https://howtovideogame.com/rejected-draft-when-to-redraw/"
    date: "2026-12-22"
    text: "Auto-Redraw triggers without confirmation on enabled conditions: reaching a softcap tier, a set number of minutes in the current Redraw (active and offline time both count), or defeating a new sketch of a minimum rarity; it can run the skill tree's ALL MAX afterward; Redraws are not simulated offline."
---

# Rejected Draft Automation Guide: Idle, Protocols & Tools

Rejected Draft is an incremental autobattler that is designed to run itself as you progress. Auto-Challenge, Auto-Retry, Portfolio Review, Sketch Hiding, and per-upgrade automation toggles turn manual clicking into an idle loop, while a charge-based Battle Speedup and offline progress handle the rest. Here is where each control lives and how to keep idle progress from stalling.

![Diagram of the Rejected Draft automation stack, showing battles, Portfolio Review, upgrade automation, and Auto-Redraw as separate layers](/images/automation-stack.svg)

*Figure: how Rejected Draft's automation layers fit together in Early Access (December 2026). Sources: Steam store page, Steam announcement of December 8, 2026, and community automation references.*

## What Automation Tools Does Rejected Draft Have?

Automation unlocks through the Shop and Protocols panel. Community guides list nine core tools, and the official store page describes the design goal: as you advance, more of the game learns to run itself.

| Tool or control | What it does | Where it lives | Source |
|---|---|---|---|
| Auto-Challenge | Keeps fighting the same enemy while you survive | Protocols column in the battle interface | Community: gamehandbooks; GrindNStrat |
| Auto-Retry | Restarts fights after defeat | Protocols column in the battle interface | Community: gamehandbooks; GrindNStrat |
| Portfolio Review | Advances to the next unmaxed sketch automatically | Sketch automation tools | Community: GrindNStrat; rejecteddraft.wiki |
| Portfolio Prioritizer | Sets priorities for up to 3 groups so Portfolio Review skips harder sketches | Unlocks later in progression | Community: rejecteddraft.wiki |
| Sketch Hiding | Hides maxed or unbeatable sketches from the Gallery list | Gallery controls | Community: GrindNStrat; rejecteddraft.wiki |
| Max Buy | Buys the maximum affordable levels of an upgrade in one click (costs Ink) | Shop upgrade rows | Community: GrindNStrat |
| Upgrade automation toggle | Automatically buys an individual upgrade | To the right of the Max button in Stat Upgrades | Community: gamehandbooks; rejecteddraft.wiki |
| Active Protocols | Six unlockable battle controls; each can be enabled or disabled | Protocols panel | Community: rejecteddraft.wiki; QuestHub |
| Graphite Pump | Passive generator reported at 0.5 Graphite per second | Shop | Community: GrindNStrat |

Buying a tool and enabling its protocol are separate actions, according to QuestHub: read the toggle's description before leaving the game to progress. Check the Protocols panel to confirm the protocol is actually on.

## Where Are the Automation Toggles?

There are two separate automation surfaces, and players often look in the wrong one. Each stat upgrade has its own automation control sitting to the right of the **Max** button in the Stat Upgrades tab, according to Game Handbooks and the wiki. Meanwhile the battle controls **Auto-Challenge** and **Auto-Retry** live in the Protocols column on the right side of the battle interface, not inside the upgrade list. That separation also shows up in the Manual Override True Feat, which asks you to have all 6 Active Protocols unlocked but disabled simultaneously; the task names Active Protocols specifically, not every automation control.

If you are hunting toggles, also note that the game's menus are not all on Escape: Game Handbooks reports that audio settings are in the top-left Settings menu, and that a developer reply only suggested adding Escape as a shortcut rather than announcing it as shipped. Do not assume a hotkey exists until it works in your build.

## How Do You Stop Portfolio Review From Getting Stuck?

Portfolio Review challenges the next sketch in order, and if it cannot win that fight, it keeps retrying the same one and your idle progress stops. The fix is straightforward: hide each sketch you cannot beat yet, then unhide it when your stats catch up. Community guides recommend unlocking Sketch Hiding early for exactly this reason.

When you unlock the Portfolio Prioritizer, you can set priorities for up to three groups of sketches so the harder ones are skipped automatically. Keep Auto-Retry in mind for specific low win-chance fights: it keeps retrying a sketch you often lose to, which suits fights around a 5% win chance. Auto-Challenge only means "fight this sketch again after killing it," so it does not solve a fight you keep losing. If a sketch still blocks you, check why before throwing more time at it: armor needs Armor Penetration, enemies that heal faster than you hurt them need more damage, and the [beginner guide](/guides/beginner-guide) lists the early stat sources. When farming genuinely stops helping, the [redraw guide](/guides/redraw-guide) explains the reset decision.

## How Does Idle and Offline Progress Work?

The official store page is explicit about pacing. Play actively when there is a build to rethink, a wall to solve, or a new system to explore; when there is not, let idle progress and automation do their job. You can check in for ten minutes, leave it running while you work, come back later with a pile of resources, or spend an evening tearing apart your build. The December 8, 2026 announcement confirms that "Rejected Draft will continue making offline progress," and community guides report that idling for eight hours or more speeds up progress substantially once you have reached your max concept milestones.

Two limits are worth knowing. First, Redraws themselves are not simulated offline: community references say Auto-Redraw can trigger based on active and offline time in the current Redraw, but the game does not perform Redraws while closed. Second, limited-use tools such as the Reward Booster refill when you Redraw, so spend them before resetting. The store page also notes that competition is tracked across 50 leaderboards with no paid advantages, so an efficient idle setup is part of leaderboard play.

## What Happened to the Demo's 2x Speed?

The Steam demo had a late-release speed box offering a permanent 2x battle speed. Early Access replaced it with a charge-based **Battle Speedup** that drains over time. Game Handbooks reports that the developer explained on November 13 that the available charge recharges over time and eventually becomes faster than the demo's 2x option, but the reply does not give a recharge rate or a later speed cap, so both numbers are [Unconfirmed]. A highly upvoted Steam review from a player with 759.9 hours was initially unhappy about losing the permanent 2x speed and later edited the score from 6.5 to 8.5, saying the loss was jarring at first and the faster combat still felt better.

Codes can add Battle Speedup charge: DOUBLEBATTLESPEEDPLEASE adds 30 minutes and LAUNCHPARTYBATTLES adds 60 minutes, according to the developer's posted code list. Those are charge top-ups, not permanent speed unlocks. Our [secret codes page](/guides/rejected-draft-codes) has the full list and redemption steps.

## Should You Play the Showdown Minigames or Skip Them?

Showdowns are timed click minigames attached to certain encounters. You can practise them without risk: community players report that Minigame Practice is under Settings, Help & Community, in the last tab. Practice lets you choose the minigame and rehearse its rules, but practice results do not award victories. In a real Showdown, the Skip button lists a victory count and a separate chance at the 2-heart reward, according to community references to the developer's Steam-edition reference. Showdown victories still grant normal victory rewards even when no victory message appears, the developer reportedly confirmed. Players in the Steam discussion note that the 10 free wins from skipping give a larger reward than expected because of repeat-victory falloff, with a reported 5% chance to roll 100 wins. Community references also mention a planned optional pause for Showdown descriptions in a future version; as of the checked sources it is announced but not shipped.

## Which Settings Matter for Idle Play?

Three settings come up repeatedly in community guides. **Number Notation** lives in Settings, Appearance, and switches large numbers to scientific notation so you can compare exponents instead of counting digits. **Audio** controls live in the top-left Settings menu; a player who expected Escape to open Settings was told the menu is there. **Minigame Practice** sits under Settings, Help & Community. The game also lists Save Anytime and Steam Cloud among its Steam features, so saves are easy to keep across sessions.

For where the automation rewards feed next, see the [redraw guide](/guides/redraw-guide), the [Feat Medals guide](/guides/feat-medals-guide), and the [Unscramble guide](/guides/unscramble-guide). If you are deciding whether to buy, the [release date and platforms page](/guides/release-date-platforms) covers price, the demo, and system requirements.
