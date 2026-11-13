---
title: "Aviassembly Cargo Missions Guide: Types, Timers and Rewards"
description: "Aviassembly cargo missions guide: biome cargo challenges, the timed cargo clock, fragile cargo, coins and scrap rewards, firefighting, and seaplane pontoons."
category: "Mechanics"
version: "1.0"
updated: "2026-11-13"
date: "2026-11-13"
keywords:
  - "aviassembly cargo planes"
  - "aviassembly cargo weights"
  - "aviassembly cargo missions"
  - "aviassembly scrap locations map"
  - "aviassembly helicopter missions"
  - "aviassembly mission rewards"
related:
  - aviassembly-helicopter-vtol
  - aviassembly-aircraft-design
  - aviassembly-world-map
  - aviassembly-beginner-guide
sources:
  - tier: "Official"
    title: "Steam store page — Aviassembly"
    url: "https://store.steampowered.com/app/2660460/Aviassembly/"
    date: "2026-11-12 (released); 2026-11-13 (accessed)"
    text: "Store page (accessed 2026-11-13): the official feature list describes building and optimising planes, physics-based takeoff, flight and landing, discovering biomes with unique challenges and cargo, delivering and selling cargo, and a creative mode with unlimited resources. The official feature list describes a single-player game; the Multiplayer entry is a user tag."
  - tier: "Official"
    title: "Steam announcement — Update 9"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-08-31 (published); 2026-11-13 (accessed)"
    text: "Update 9 (accessed 2026-11-13): after completing the game you can visit airports that previously had no more quests and receive a randomly generated one; the developer describes quests as 'just a cargo type and an amount that needs to be delivered' and says the generated quests are experimental and won't be perfect."
  - tier: "Official"
    title: "Steam announcement — Aviassembly - Out now!"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-11-12 (published); 2026-11-13 (accessed)"
    text: "1.0 release announcement (accessed 2026-11-13): firefighting lets you hover over the sea, fill your plane with water, and drop it on burning buildings scattered across the campaign map, with coins as the reward; there are 2 pontoon types for seaplanes, they make loading water much easier, and a plane that is too heavy or lands too hard will still sink. Hard mode includes lower quest rewards and fewer scraps."
  - tier: "Official"
    title: "Steam announcement — Update 10"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-09-12 (published); 2026-11-13 (accessed)"
    text: "Update 10 balancing changes (accessed 2026-11-13): increased rewards on endless missions, and increased cargo in the first 2 cockpits."
  - tier: "Official"
    title: "Steam announcement — Update 11"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-10-23 (published); 2026-11-13 (accessed)"
    text: "Update 11 small changes (accessed 2026-11-13): 'Added volume settings for the timed cargo clock.'"
  - tier: "Independent"
    title: "Japanese wiki — Aviassembly (アニヲタWiki)"
    url: "https://w.atwiki.jp/aniwotawiki/pages/60006.html"
    date: "2026-11-13 (accessed; page returned 403, content read from search index summary)"
    text: "Japanese wiki summary (accessed 2026-11-13): missions carry timers, fragile cargo breaks based on impact, Load Limit applies only to wheels, Capacity determines whether battery, solar and electric engines are viable, and the region order runs Starter Isles, Seaports, Snow, Desert, Hermit, with Hermit having no runway."
  - tier: "Community"
    title: "Steam community discussions — Aviassembly"
    url: "https://steamcommunity.com/app/2660460/discussions/"
    date: "2026-11-13 (accessed)"
    text: "Community discussion titles seen on 2026-11-13 include questions about scrap and resistors, mission scrap amounts not matching expectations, inability to see cargo attributes elsewhere, and requests for an endless mission mode. These are player questions, not confirmed mechanics."
---

# Aviassembly Cargo Missions Guide: Types, Timers and Rewards

Every Aviassembly mission is a cargo type plus an amount that has to arrive somewhere. Update 9 calls quests "just a cargo type and an amount that needs to be delivered." This guide covers what cargo asks of your aircraft, how timers and fragile loads change the flight, what missions pay, and how firefighting and seaplanes fit in.

## The mission loop in one paragraph

The Steam store page describes the core loop twice: you "discover biomes with unique challenges and cargo," and you "deliver and sell cargo." That is the whole structure. The official feature list names no combat, escort or defence objective, and the Japanese wiki's summary describes the game as deliberately forgiving — no repair costs, no death and free refuelling at airports.

That forgiving frame is worth understanding before you optimise anything, because it means a botched cargo run costs you time, not progress.

## Cargo is the difficulty knob

The store page's phrasing — biomes with "unique challenges and cargo" — is the official explanation for why missions feel different from region to region. The cargo problem changes with the terrain: a heavy load over water is a different task from the same load over a short runway.

What is *not* published as of 2026-11-13 is a table of cargo types with weights, fragility ratings or reward values. Official announcements mention specific cargo only in passing — Update 10 says it "increased cargo in the first 2 cockpits," which confirms that cockpit capacity gates how much you can carry, but not the numbers. Any list claiming exact cargo weights should be treated as unverified.

One community thread title asks why cargo attributes are not visible from everywhere in the UI. That is a usability question, not a mechanic, and there is no official answer in the source set.

## Timers and the cargo clock

Timed missions are confirmed by two independent sources:

- The Japanese wiki's summary lists mission timers as a mechanic.
- Update 11 added "volume settings for the timed cargo clock," which confirms both that a clock exists as a UI element and that it makes sound.

The clock is the one part of a cargo run with its own audio control. If you play with sound low, the volume setting added in Update 11 is the first thing to fix, because the clock is the only warning the game gives you that a run is slipping.

Exact time limits per mission are **not confirmed as of 2026-11-13**. Neither the announcements nor the store page publish durations.

## Fragile cargo breaks on impact

The Japanese wiki's summary states that fragile cargo breaks based on impact. That single rule reshapes how you fly:

- Landing speed matters more than cruise speed for these loads.
- The wheel friction stat added in Update 6 — which the developer describes as giving "more control over landing and ground handling" — becomes a cargo stat as much as a landing-gear stat.
- Repairing after a hard landing is free per the same wiki summary, but a broken cargo item still fails the delivery.

The 1.0 seaplane rule has the same shape: pontoons let you land on water, but "if your plane is too heavy, or you land too hard, you will still sink." Impact tolerance is a theme running through the whole cargo system, not a quirk of one cargo type.

## What missions pay: coins and scrap

Two currencies appear in official notes, and they are not interchangeable.

| Reward | Where it is confirmed | Notes |
|---|---|---|
| Coins | 1.0 announcement — extinguishing a fire rewards coins | The only officially named payout currency; other mission income is described as "rewards" without naming it |
| Scrap | 1.0 hard mode description — hard mode gives "fewer scraps so you can't unlock everything" | Scrap is tied to research progress, not to buying aircraft |
| Increased rewards | Update 10 — "increased rewards on endless missions" | Applies to endless missions, not the campaign |

Hard mode changes the payout side directly: the 1.0 notes list "lower quest rewards" and "fewer scraps" as two of its three headline changes, alongside breakable propellers. The design intent is stated outright — "Choose your research carefully."

### The scrap-amount question

Community threads have raised the issue that mission scrap amounts do not always match what players expect. There is no official statement in the source set resolving whether that is a display issue, a rounding rule, or intended variance.

Treat it as an open question rather than a mechanic. The confirmed facts are narrow: scrap exists as a reward, hard mode reduces it, and the [research guide](/guides/aviassembly-research-upgrades) explains why the total matters.

## Endless quests after the campaign

Before Update 9, finishing the campaign left airports with nothing to offer. Update 9 changed that: "after completing the game, you can visit airports that previously had no more quests and receive a randomly generated one."

The developer is upfront about the limits. The generator took far longer than expected because "generating one that's actually balanced is surprisingly difficult," and the feature is described as "still somewhat experimental" with generated quests that "won't be perfect." Update 10 then increased rewards on endless missions, which reads as a first balance pass on exactly that experimental system.

For a player, the practical consequence is that the endless loop is where you test aircraft rather than where you progress a story. It is also the mode most likely to change in a future patch, since the developer's stated post-1.0 plan is bug fixes rather than new features.

## Firefighting arrived in 1.0

Firefighting is the headline 1.0 addition and it is a cargo-style job with water as the cargo:

1. Hover over the sea.
2. Fill the plane with water.
3. Drop it on burning buildings, which are "now scattered across the map in the campaign."
4. Putting a fire out rewards coins.

Two constraints follow from the announcement. First, you need water access, so this is a coastal or lake job. Second, the fill step is a landing-adjacent manoeuvre — the plane has to be low and stable over water, which is exactly what the helicopter downward-thrust change in Update 6 supports.

## Seaplanes and pontoons

1.0 added "2 pontoon types that allow you to float on water." Their stated purpose is dual: they let you operate from water, and they "make it much easier to load your plane up with water for firefighting."

The failure mode is explicit: "If your plane is too heavy, or you land too hard, you will still sink, so make sure you use enough pontoons." Pontoon count is a weight decision, not a cosmetic one. Since the two types are not described with stats, the only reliable test is in-game — and the game's forgiving model means a sinking test costs you a respawn, not a repair bill.

## Cargo weight, wheels and capacity

The Japanese wiki's summary makes a distinction that matters when you are loading a plane:

- **Load Limit applies only to the wheels.** An overloaded wheel can be destroyed even while the aircraft is stationary, per that summary. This is a ground constraint, not an in-flight one.
- **Capacity decides which power systems are viable.** The same summary ties Capacity to whether battery, solar and electric engines work on a given airframe.

Neither rule appears in the official announcements, so treat them as the independent source's model rather than developer text. They are consistent with what *is* official — Update 10 increasing cargo in the first two cockpits, and Update 6 adding wheel friction as a stat — but the specifics belong to the wiki.

## The "scrap locations map" search, answered honestly

Players search for a scrap locations map, and the phrase shows up in keyword data. There is no official scrap-location map in the source set as of 2026-11-13, and this guide will not invent locations.

What is confirmed about scrap:

- It is a mission reward.
- Hard mode gives fewer scraps.
- The developer's stated reason for reducing it is to force research choices.

If a scrap map is published later, it would come from the developer's Steam announcements, which is where every mechanic in this guide originates.

## Cargo mission quick reference

| Question | Confirmed answer | Source |
|---|---|---|
| What is a quest? | A cargo type plus an amount to deliver | Update 9 |
| Are missions timed? | Yes, there is a timed cargo clock with its own volume setting | Update 11, Japanese wiki |
| Does cargo break? | Fragile cargo breaks on impact | Japanese wiki |
| What do missions pay? | Coins; scrap is a separate reward tied to research | 1.0 notes |
| Is there content after the campaign? | Yes, random endless quests at airports with no quests left | Update 9 |
| Can I do cargo runs in co-op? | No. The store page's Multiplayer entry is a user tag; the official feature list is single-player | Store page |

For where these missions sit geographically, the [world map guide](/guides/aviassembly-world-map) covers the region order, and the [helicopter guide](/guides/aviassembly-helicopter-vtol) covers the four boat landing strips that host the small-strip missions.

## What is not confirmed as of 2026-11-13

- Per-mission time limits.
- A complete cargo type list with weights, fragility ratings or payout values.
- Whether inconsistent scrap payouts are a bug or intended variance.
- Where scrap can be found outside mission rewards. No official location list exists.
- Whether endless quests will be rebalanced again; the developer has said post-1.0 updates will probably be limited to bug fixes.

Aviassembly is a single-player game. There is no official co-op or multiplayer mode, so every cargo run in this guide is a solo flight.
