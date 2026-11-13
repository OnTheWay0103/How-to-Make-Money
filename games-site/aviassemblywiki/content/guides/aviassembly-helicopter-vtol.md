---
title: "Aviassembly Helicopter Guide: VTOL, Rotors and Balloons"
description: "Aviassembly helicopter guide for 1.0: the five Update 5 parts, reworked vertical flight, rotor collisions, the four boat landing strips, and balloon combos."
category: "Mechanics"
version: "1.0"
updated: "2026-11-13"
date: "2026-11-13"
keywords:
  - "aviassembly helicopter build"
  - "aviassembly helicopter guide"
  - "aviassembly helicopter missions"
  - "best helicopter aviassembly"
  - "aviassembly map helicopter"
  - "aviassembly helicopter locations"
related:
  - aviassembly-cargo-missions
  - aviassembly-research-upgrades
  - aviassembly-aircraft-design
  - aviassembly-world-map
sources:
  - tier: "Official"
    title: "Steam announcement — Update 5: Helicopters"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-03-03 (published); 2026-11-13 (accessed)"
    text: "Update 5 (accessed 2026-11-13): introduces helicopters, adds 5 helicopter parts including 2 helicopter cockpits and 3 helicopter engines that all prioritize being lightweight, completely reworks vertical flight physics so designs featuring vertical takeoff, balloons and other vertical flight mechanics perform significantly better, adds 4 boats to the map as landing strips so small they are only practical with a helicopter, and states the new airports are only available when starting a new game."
  - tier: "Official"
    title: "Steam announcement — Update 6"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-04-30 (published); 2026-11-13 (accessed)"
    text: "Update 6 (accessed 2026-11-13): You can now thrust downwards with helicopters, added to make them more versatile especially in combination with balloons; the new engine efficiency system makes helicopters perform better at lower speeds; propeller collisions are extended to all engines with propellers, individual blades can break off and reduce total thrust, and propellers can now also collide with the plane itself."
  - tier: "Official"
    title: "Steam announcement — Aviassembly - Out now!"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-11-12 (published); 2026-11-13 (accessed)"
    text: "1.0 release announcement (accessed 2026-11-13): breakable propellers, which break when they hit the ground, are now part of hard mode instead of the standard game, and hard mode propellers are much less forgiving."
  - tier: "Official"
    title: "Steam announcement — Update 10"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-09-12 (published); 2026-11-13 (accessed)"
    text: "Update 10 (accessed 2026-11-13): rotation joints can now clamp minimum and maximum angle, set rotation speed, and return to their starting position automatically; a camera part can be attached anywhere on the plane and switched between while flying."
  - tier: "Independent"
    title: "Japanese wiki — Aviassembly (アニヲタWiki)"
    url: "https://w.atwiki.jp/aniwotawiki/pages/60006.html"
    date: "2026-11-13 (accessed; page returned 403, content read from search index summary)"
    text: "Japanese wiki summary (accessed 2026-11-13): helicopters in Aviassembly do not require torque compensation or a tail rotor, missions carry timers, Load Limit applies only to wheels, and the overall model is forgiving — no repair costs, no death, free refuelling at airports."
---

# Aviassembly Helicopter Guide: VTOL, Rotors and Balloons

Helicopters arrived in Aviassembly with Update 5, and the same patch rebuilt vertical flight for every aircraft. This guide covers the five helicopter parts, the physics rework, rotor collisions, the four boat landing strips, and the balloon pairing that Update 6 made practical. It sticks to what the developer has confirmed and marks the rest as unconfirmed.

## What Update 5 actually added

Update 5 shipped on 3 March 2026 and did three things at once, which is why helicopter advice and general aircraft advice overlap so much.

- **Five helicopter parts.** Two helicopter cockpits and three helicopter engines, and the announcement says all of them "prioritize being lightweight, which is essential for helicopters."
- **A reworked vertical flight system.** Not a helicopter-only system — the developer describes it as "completely reworked" and explicitly says it "benefits all aircraft with vertical flight capabilities."
- **Four boats on the map.** Landing strips "so small that they are only practical with a helicopter," used to land on and complete missions.

The third item has a footnote that catches people out, and it is worth repeating before anything else: the new airports "are only available when starting a new game." If you are loading a save that predates Update 5, the boats will not appear in it. That is not a bug and there is no in-game toggle to add them.

## The vertical flight rework is bigger than helicopters

The most useful sentence in the Update 5 notes for builders is this one: "Designs featuring vertical takeoff, balloons, and other vertical flight mechanics should now perform significantly better."

That means a VTOL aeroplane — fixed wings, no rotor, engines that point down — is a legitimate 1.0 build, not a workaround. The same rework is what made balloons worth using again, and the balloons section below explains why that matters for the research tree.

What the rework does *not* mean is that vertical flight became free. Update 6 added a subtle handling model on top of it: controllability now varies slightly with your plane's weight and control surfaces, and heavier planes with fewer control surfaces feel less responsive. The developer is careful to say all planes remain fully controllable and that this is "more of a subtle feel difference than a hard limitation." For a helicopter, which is usually a small frame carrying a lot of engine, that is a note in your favour.

## Lightweight parts, and why mass is the whole design

All five helicopter parts prioritise low mass, per the official notes. Individual mass values, thrust figures and the exact names of the two cockpits and three engines are **not published in the official announcements**, so treat any table of helicopter part stats you see elsewhere as unverified.

What is confirmed is the consequence of mass:

- Update 6 ties responsiveness loosely to weight and control-surface area, so a heavy helicopter with small control surfaces will feel sluggish.
- The 1.0 seaplane pontoons sink if the plane is too heavy, which is the same mass problem in a different medium.
- The Japanese wiki's summary says Load Limit applies only to wheels, and that overloaded wheels can fail even while the aircraft is stationary. That is a ground-handling constraint rather than a flight one, but it is the reason a helicopter with tiny landing gear needs its mass budget watched.

## The four boats are helicopter-only missions

Update 5's stated reason for the boats is to "make helicopters valuable in the campaign." The design is deliberately optional: "Currently, these missions are optional because I don't want to force people to build helicopters. However, this is subject to change."

So the honest answer to "do I need a helicopter?" as of 2026-11-13 is: no, the boat missions are optional, but the developer has said that could change. If a later patch makes them mandatory, the notes will say so.

The practical points for using them:

1. The strips are too small for fixed-wing aircraft. The announcement is explicit that they are only practical with a helicopter.
2. They only exist in a save started after Update 5.
3. They are mission sites, not just scenery — you land on them to complete missions.

## Rotor collisions destroy blades, not the whole engine

Rotor collisions were introduced in Update 5 specifically because helicopter rotors are enormous: "with the giant rotors of a helicopter, this completely broke believability and balance." The behaviour is granular.

- Each blade can break on its own, and each lost blade reduces the total thrust the engine can generate.
- Update 6 extended propeller collisions from helicopter rotors to all engines with propellers.
- Update 6 also made propellers collide with the plane itself, not only with objects in the world.

The Update 7 rework softened the consequence: propellers now only partially break, and if every propeller is broken the engine still runs at 70% efficiency. Then 1.0 moved the breakable-propeller behaviour into hard mode: "propellers that break when they hit the ground... are now part of hard mode instead of the standard game," and in hard mode they are "much less forgiving."

The practical reading is a mode split. On the standard difficulty, a clipped rotor is a warning. On hard mode, rotor clearance is a real design constraint, and a helicopter flown low over buildings can lose blades.

## Update 6 made helicopters feel like helicopters

Two changes in Update 6 matter more for rotorcraft than for anything else.

**Downward thrust.** "You can now thrust downwards with helicopters. This was important to make them more versatile, especially in combination with balloons." Downward thrust is what lets a helicopter descend under control instead of falling, and it is the reason a helicopter can hold position over a small boat deck.

**Low-speed performance.** The engine efficiency system — a new airspeed-efficiency curve where each engine has an optimal speed displayed as an "optimal speed" stat — was used "to make helicopters perform better at lower speeds." The developer's stated goal is that helicopters "feel more distinct from planes and a bit more viable in the campaign."

That last phrase is a quiet design statement: before Update 6, helicopters were a novelty; after it, they were meant to be a campaign option.

## Balloons are the prerequisite, and the combo is intentional

Two separate facts tie balloons to helicopters.

The research fact: "helicopter engines require unlocking balloons first." You cannot reach helicopter engines without going through balloons in the tech tree.

The design fact: "During testing, I found that balloons and helicopter engines make for an interesting combination, so this is something I want to encourage players to experiment with." Update 6 then added downward thrust partly to make that combination work, and Update 5 rebalanced balloons to be "more viable" with "more forgiving" physics.

So the intended build is not necessarily a pure helicopter. A balloon-assisted frame that uses rotor thrust for control and balloons for lift is the direction the developer pointed at. The [research and upgrades guide](/guides/aviassembly-research-upgrades) covers the unlock order in detail.

## Support parts that help rotorcraft

Update 10 changed two part families in ways that are quietly useful when you are flying something with a spinning disc on top.

| Part | What it does | Why it helps a helicopter |
|---|---|---|
| Rotation joint | Clamp minimum and maximum angle, set rotation speed, toggle auto-return to start | Build mechanical linkages and steering; the developer's example is a wheel steering mechanism |
| Camera | Attach anywhere on the plane and switch between cameras in flight | Check rotor clearance and boat alignment without guessing |

Update 11 also reworked per-part rebinding for engines, rotators and decouplers, with separate bindings per device. If you fly a helicopter with a HOTAS or controller, that is the patch that made individual part controls practical.

## A helicopter build checklist

| Step | Do this | Confirmed reason |
|---|---|---|
| 1 | Use a helicopter cockpit and a helicopter engine | The five Update 5 parts are the helicopter-specific set |
| 2 | Keep mass low | All helicopter parts prioritise lightweight; heavy planes with few control surfaces feel less responsive |
| 3 | Bind downward thrust | Update 6 added it for descent and balloon combos |
| 4 | Keep rotors clear of terrain and your own fuselage | Blades break individually and reduce thrust; propellers collide with the plane itself since Update 6 |
| 5 | Start a new save for the boat missions | Update 5 states the new airports are only available on a new game |
| 6 | Unlock balloons before helicopter engines | Official: helicopter engines require balloons first |

## What is not confirmed as of 2026-11-13

- The names, mass, thrust and fuel figures of the two helicopter cockpits and three helicopter engines. The announcements describe them only as lightweight.
- Whether the four boat missions become mandatory. The developer called them optional and "subject to change."
- Exact rotor blade counts, hover ceilings and fuel consumption rates. None of these appear in the official notes.
- Any helicopter-specific reward values. The 1.0 notes describe coins for firefighting, not for boat missions.

One thing that *is* settled: Aviassembly has no official co-op or multiplayer. The store page's Multiplayer entry is a user tag, and the official feature list describes a single-player game. Helicopter missions are solo content; the [cargo and missions guide](/guides/aviassembly-cargo-missions) covers what the mission loop pays out.
