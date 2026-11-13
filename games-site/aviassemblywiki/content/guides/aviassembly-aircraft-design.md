---
title: "Aviassembly Aircraft Design: Load, Engines and Wings"
description: "Aviassembly aircraft design guide: how Load Limit, Capacity, engine optimal speed, wheel friction, controllability and propeller damage shape a build."
category: "Mechanics"
version: "1.0"
updated: "2026-11-13"
date: "2026-11-13"
keywords:
  - "aviassembly plane builds"
  - "aviassembly build guide"
  - "aviassembly plane guide"
  - "aviassembly weights guide"
  - "aviassembly all weights"
  - "aviassembly building tips"
related:
  - aviassembly-beginner-guide
  - aviassembly-helicopter-vtol
  - aviassembly-controls-settings
  - aviassembly-research-upgrades
sources:
  - tier: "Official"
    title: "Steam announcement — Update 6"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-04-30 (published); 2026-11-13 (accessed)"
    text: "Update 6 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): “Engines now have an airspeed-efficiency curve. This means each engine has an optimal speed where it performs best. This is displayed as a new ‘optimal speed’ stat on each engine.” Controllability: “There is now a small amount of variability in controllability based on your plane's weight and control surfaces. Heavier planes with fewer control surfaces will feel slightly less responsive. That said, all planes are still fully controllable.” Wheels: “Wheels now have a ‘friction’ stat.”"
  - tier: "Official"
    title: "Steam announcement — Update 7"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-05-31 (published); 2026-11-13 (accessed)"
    text: "Update 7 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): “Propellers now only partially break. And if all propellers are broken, the engine will still run at 70% efficiency.” The rework followed feedback that “An engine dropping to zero thrust the moment the propellers broke felt too punishing.”"
  - tier: "Official"
    title: "Steam announcement — Update 10"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-09-12 (published); 2026-11-13 (accessed)"
    text: "Update 10 (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): rotation joints can now “clamp the minimum and maximum angle, set the speed it rotates at, and toggle whether it returns to its starting position automatically when you are not giving any input”, with a wheel steering mechanism given as an example. Balancing: “Made ramjet cost 6000 instead of 4250” and “Increased glider wing max speed from 110 to 140.”"
  - tier: "Official"
    title: "Steam announcement — Aviassembly - Out now!"
    url: "https://store.steampowered.com/news/app/2660460"
    date: "2026-11-12 (published); 2026-11-13 (accessed)"
    text: "Launch announcement (https://store.steampowered.com/news/app/2660460, accessed 2026-11-13): “A missing feature in build mode was the option to make fuselages hollow. This is now possible. There are gizmos on both sides of the fuselage that allow you to set the hollowness.” It also confirms that breakable propellers moved into hard mode in 1.0: “Breakable propellers that are now much less forgiving.”"
  - tier: "Community"
    title: "Japanese wiki — Aviassembly summary page"
    url: "https://w.atwiki.jp/aniwotawiki/pages/60006.html"
    date: "2026-11-13 (accessed; page returned 403 to direct fetch, content read from search-index summary)"
    text: "Japanese wiki (アニヲタWiki, accessed 2026-11-13): Load Limit applies only to wheels, and overloaded wheels self-destruct even while the plane is parked. Capacity determines whether battery, solar and electric engines are viable. Missions carry timers and fragile cargo breaks on impact."
---

# Aviassembly Aircraft Design: Load, Engines and Wings

Aviassembly aircraft design comes down to weight, wheels and engine speed. Load Limit is checked on the wheels, Capacity decides whether electric propulsion is viable at all, and every engine now has an optimal airspeed where it produces its best efficiency. Get those three right and the rest of the build is tuning.

## The five stats that decide whether a design works

The official update notes and the Japanese wiki together describe a small number of build statistics that actually gate a design. They are worth learning in this order:

| Stat | Where it lives | What it decides |
|---|---|---|
| Load Limit | Wheels | How much weight the gear can carry — and whether it survives being parked |
| Capacity | Airframe | Whether batteries, solar panels and electric engines are viable |
| Optimal speed | Engine | Where the engine is most efficient across the airspeed range |
| Friction | Wheels | Ground handling and landing behaviour |
| Controllability | Weight vs control surfaces | How responsive the plane feels, not whether it can fly |

Everything else — shape, colour, decals — is expression. These five are the engineering.

## Load Limit is a wheel statistic, and it is unforgiving

The most expensive beginner mistake in the game is treating Load Limit as a property of the aircraft. It is not. The Japanese wiki is explicit that Load Limit applies only to the wheels, and that overloaded wheels self-destruct even while the plane is sitting still.

That has two consequences worth internalising:

1. **You can destroy a plane before takeoff.** A design that is too heavy for its gear can fail on the runway with no input from you at all.
2. **Cargo counts against the wheels, not the wings.** Adding a heavy load may pass every aerodynamic check you can think of and still collapse the landing gear.

The practical procedure is to add up the airframe, fuel and cargo, then check that total against the wheel rating before you fly. If it is close, use more or stronger wheels rather than hoping the runway is smooth. Because there are no repair costs and no death, the penalty is a reset — but a reset in the middle of a timed mission is still a failed mission.

## Capacity decides whether electric propulsion exists for you

Capacity is the airframe-side counterpart to Load Limit. The Japanese wiki describes it as the stat that determines whether battery, solar and electric engines are viable.

This matters because electric engines are a real branch of the tech tree, not a novelty: Update 5 moved electric engines much earlier in the research tree. But an electric engine on a low-Capacity airframe is not a weak build — it is a build that does not function. Before you invest scraps in the electric branch, check the Capacity of the airframes you actually intend to use. If Capacity is the constraint, the answer is a different fuselage, not a bigger motor.

## Engines have an optimal speed now

Update 6 added a genuine layer to engine selection: every engine has an airspeed-efficiency curve, and each one has an optimal speed where it performs best. That value is displayed as an "optimal speed" stat on the engine itself.

Before this change, choosing an engine was mostly a question of thrust and weight. Now it is a question of mission profile:

- **A slow, heavy cargo hauler** wants an engine whose efficiency peaks at the speed it will actually cruise at, which is low.
- **A fast delivery plane** wants an engine that is still efficient at high airspeed, even if it is worse at takeoff.
- **A helicopter** is a special case — Update 6 used the same system to make helicopters perform better at low speeds, which is exactly where a rotor spends its life.

The stat is only useful if you read it against your route. An engine with a high optimal speed on a plane that never gets there is a heavy, thirsty part doing nothing for you.

The curve was also tuned after release: a small patch on 5 May 2026 rebalanced engine efficiency curves, so numbers from earlier builds may no longer hold. Treat the in-game stat as the authority.

## Controllability is a feel difference, not a wall

Update 6 introduced a small amount of variability in controllability based on the plane's weight and its control surfaces. Heavier planes with fewer control surfaces feel slightly less responsive. The notes are careful to add that all planes remain fully controllable, and that accessibility is still a priority — this is "more of a subtle feel difference than a hard limitation."

For design purposes, that means:

- **Control surfaces are a comfort and precision investment, not a requirement.** A heavy plane with minimal surfaces will still fly.
- **The effect compounds with weight.** A design that feels fine at half load may feel sluggish at full cargo, which matters most during landing.
- **It is not a substitute for thrust.** Controllability changes how the plane responds; it does not change whether it climbs.

If a design feels unresponsive, the first question is whether it is overweight, and the second is whether it has enough control surface area for that weight. The [controls and settings guide](/guides/aviassembly-controls-settings) covers how much of that feel you can compensate for with camera and input settings.

## Wheel friction changes landing, not just taxiing

Wheels gained a friction stat in Update 6, described as giving "more control over landing and ground handling" and as "another thing to consider when choosing your landing gear setup." A later small patch rebalanced some wheels.

Friction is the stat that decides how a landing actually ends. Low friction means the plane keeps rolling; high friction means it slows quickly but is harder to manage precisely. On a short or rough strip that trade-off is the difference between stopping and overshooting. Since the game does not model every surface in detail, the friction value is the lever you have.

The useful habit is to pick gear for the runway you are landing on, not for the runway you took off from. The [world map guide](/guides/aviassembly-world-map) covers which regions impose which runway constraints.

## Propeller damage: partial breakage and the 70% floor

Propeller damage is the mechanic that most changes how a design feels, and it has been reworked twice.

Update 6 extended propeller collisions to all propeller engines and made propellers collide with the plane itself, not only with the world. Individual blades can break off and reduce total thrust. Update 7 then softened the consequence, because the original behaviour — an engine dropping to zero thrust the instant its propellers broke — "felt too punishing." The current rule is that propellers only partially break, and if all propellers are broken the engine still runs at **70% efficiency**.

In 1.0 the whole system moved into hard mode, where the launch notes describe the breakable propellers as "much less forgiving." That gives you a clean way to think about it:

- **Standard game:** propellers are not a durability system. Design for weight, thrust and landing speed.
- **Hard mode:** propellers are a durability system. A design that drags its props on landing loses efficiency, and 70% of an engine's thrust may not be enough to climb out of a short strip.

If you are building for hard mode, protect the propellers structurally — ground clearance is a design decision, not an aesthetic one.

## Hollow fuselages and rotation joints

Two build-mode features expanded what shapes are possible.

**Hollow fuselages** arrived in 1.0. Fuselages can now be made hollow, with gizmos on both sides of the part controlling how hollow. The developer's stated hope was that this would "enable even more plane designs." Practically, it lets you save weight or route structure through a fuselage that used to be a solid block.

**Rotation joints** were expanded in Update 10. They can now clamp a minimum and maximum angle, set their rotation speed, and toggle automatic return to the starting position when no input is given. The official example of what this unlocks is a wheel steering mechanism — a joint that turns the gear and returns to centre by itself.

Both features reward thinking in mechanisms rather than shapes. A steering gear leg, a folding wing, a cargo door: all of these are rotation-joint problems now, and all of them interact with the weight and controllability rules above.

## The specific numbers that changed

A few hard values are documented, and they are the only ones worth quoting as fact:

- **Glider wing max speed: 110 → 140** (Update 10). A 27% increase in the ceiling for glider designs, which makes unpowered or low-power builds meaningfully more usable.
- **Ramjet cost: 6000 instead of 4250** (Update 10). A 41% price increase, which pushed ramjets later in a run's economy.
- **Cargo in the first two cockpits increased** (Update 10) — relevant when choosing a starting airframe.
- **Endless mission rewards increased** (Update 10), which is an economy change rather than a design one.

Any other part statistic you see quoted online should be checked in-game; the sources used here do not document per-part thrust, weight or capacity values, and inventing them would be worse than leaving them out.

## Helicopters, balloons and the vertical branch

The vertical-flight branch has its own rules and its own parts: Update 5 added five helicopter parts — two helicopter cockpits and three helicopter engines — all designed to be lightweight. It also reworked vertical flight physics for every aircraft with vertical capability, not just helicopters, and rebalanced balloons to be more forgiving. Helicopter engines require unlocking balloons first, which the developer explicitly framed as an invitation to combine the two.

The one design rule worth carrying over from this page: lightweight is not a preference in vertical flight, it is the whole constraint. The [helicopter and VTOL guide](/guides/aviassembly-helicopter-vtol) covers the rest.

## A build-order checklist

| Order | Check | Failure mode if ignored |
|---|---|---|
| 1 | Total weight vs wheel Load Limit | Wheels self-destruct while parked |
| 2 | Airframe Capacity vs power source | Electric build does not function |
| 3 | Engine optimal speed vs cruise speed | Heavy engine, no efficiency |
| 4 | Control surfaces vs weight | Sluggish handling at full load |
| 5 | Wheel friction vs runway | Overshoot or loss of control on landing |
| 6 | Propeller ground clearance (hard mode) | Partial breakage, 70% thrust ceiling |
| 7 | Rotation joints clamped and speed-set | Mechanisms that over-rotate or never recentre |

## Where to go next

If you are still learning the loop, start with the [beginner guide](/guides/aviassembly-beginner-guide). If your design flies but you cannot land it consistently, the problem is usually input and camera rather than aerodynamics — the [controls and settings guide](/guides/aviassembly-controls-settings) covers HOTAS setup and the three camera modes. And if you are deciding what to unlock next, the [research and upgrades guide](/guides/aviassembly-research-upgrades) covers the order that the tech tree rewards.

Design in Aviassembly is a sequence of cheap checks. Weight against wheels, power against capacity, engine against route. Do those three before you touch the shape, and most builds work on the first flight.
