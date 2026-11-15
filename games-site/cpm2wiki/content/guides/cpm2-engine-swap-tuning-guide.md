---
title: "CPM 2 Engine Swap and Tuning Guide: How to Build a Car"
description: "CPM 2 engine swaps and tuning explained: what the menu changes, how to read the dyno, which stats decide a build, and the upgrade order that works."
category: "Tuning"
version: "Early Access (November 2026 build)"
updated: "2026-11-16"
date: "2026-11-16"
keywords:
  - "cpm 2 engine guide"
  - "cpm 2 how to tune"
  - "cpm 2 best engine"
  - "cpm 2 engine swap"
  - "cpm 2 tuning guide"
related:
  - cpm2-cars-buy-sell-guide
  - cpm2-controls-settings-guide
  - cpm2-coins-money-guide
  - cpm2-beginner-guide
  - cpm2-faq
sources:
  - tier: "Official"
    title: "Steam store page — CPM 2"
    url: "https://store.steampowered.com/app/4252340/CPM_2/"
    date: "2026-11-16 (accessed)"
    text: "Steam store page (https://store.steampowered.com/app/4252340/CPM_2/, accessed 2026-11-16): deep tuning includes suspension and wheel camber adjustment plus full engine, turbocharger, gearbox and exhaust system swaps; interiors are modelled, some cars have multiple interior options, and sports cars have animated retractable panels. The page does not publish engine power figures or a swap compatibility list."
  - tier: "Official"
    title: "Google Play listing — Car Parking Multiplayer 2"
    url: "https://play.google.com/store/apps/details?id=com.olzhas.carparking.multyplayer2"
    date: "2026-11-07 (listing updated); 2026-11-16 (accessed)"
    text: "Google Play listing (https://play.google.com/store/apps/details?id=com.olzhas.carparking.multyplayer2, updated 2026-11-07, accessed 2026-11-16): feature list includes car tunings, a fuel system, adjustable suspension, manual transmission with clutch, and Dyno Run."
  - tier: "Official"
    title: "Steam announcement — Crossplay with mobile players and new content"
    url: "https://store.steampowered.com/news/app/4252340"
    date: "2026-11-10 (published); 2026-11-16 (accessed)"
    text: "Steam announcement (https://store.steampowered.com/news/app/4252340, published 2026-11-10, accessed 2026-11-16): the dyno was fully reworked, a dedicated diagnostics button was added that checks the car's condition, and an on-screen hint for the throttle button on the dyno was added. A separate hotfix on 11 November clarified that a number of engine stats were rebalanced, restored the classic camera views, improved collision physics and fixed 21:9 race-menu display."
  - tier: "Community"
    title: "Steam guide — CPM 2 Stock vehicle information"
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3816535600"
    date: "2026-11 (published); 2026-11-16 (accessed)"
    text: "Community-compiled stock data (https://steamcommunity.com/sharedfiles/filedetails/?id=3816535600, accessed 2026-11-16) recording per-car engine code and displacement, engine weight, gearbox, drivetrain, LSD type, brake sizes, kerb weight, alignment settings and stock class. Examples: Lancia 037 Tipo 232 2111cc 144kg; Mercedes W124 M119 4915cc 176.9kg; Mazda RX-7 13B 1309cc 192.7kg; Ariel Nomad K20 1998cc 125kg; BMW M2 S58 2993cc 155.2kg; Mustang GTD GT3 COYOTE 4951cc 158kg; Toyota Celica 3S 1998cc 146kg; Ferrari LaFerrari F140 V12; GR Yaris G16 1618cc. It also records tuning parameters such as AFR, idle/redline/launch RPM, boost, camber, toe, caster, Ackerman, anti-roll bars, spring rates and damper bump/rebound. These are player-transcribed values, not official documentation."
---

# CPM 2 Engine Swap and Tuning Guide: How to Build a Car

CPM 2 lets you swap the engine, turbocharger, gearbox and exhaust, then adjust suspension, camber and gearing on a dyno. There is no official "best engine" list. The right engine is the one that matches your discipline, your car's weight and the class you want to race in, and the only way to know is to read the stats and test.

## What the tuning menu actually contains

The Steam store page is the clearest official description of the system. It says CPM 2 supports **full engine, turbocharger, gearbox and exhaust system swaps**, and that you can **adjust suspension and wheel camber**. The Play listing adds the pieces around it: a fuel system, adjustable suspension, a manual transmission with clutch, and a Dyno Run mode.

So the tuning stack has four layers:

| Layer | What you change | What it affects |
|---|---|---|
| Powertrain | Engine, turbocharger, exhaust | Power, torque curve, weight over the axle |
| Driveline | Gearbox, differential | Gearing, acceleration, how the car puts power down |
| Chassis | Suspension, camber, alignment | Grip, turn-in, stability under braking |
| Measurement | Dyno Run and diagnostics | Whether any of the above actually worked |

The official 10 November update matters here: the dyno was **fully reworked**, a **diagnostics button** was added to check the car's condition, and an on-screen throttle hint was added for dyno runs. The 11 November hotfix then rebalanced a number of engine stats. If you tuned a car before those dates, its numbers may have moved.

## How an engine swap works in practice

The game does not publish a step-by-step swap guide, so this is the sequence the systems imply rather than an official walkthrough:

1. **Buy or select the donor engine.** Swaps are a purchase in the tuning interface, not a free choice.
2. **Install it and check the driveline.** The engine has to mate with a gearbox and a driven axle. Community stock data lists each car's factory gearbox and drivetrain (M/T or A/T, FWD, RWD or AWD), which is the information you need before you commit.
3. **Set the controllers.** Community-transcribed data shows the tuning screen exposes an AFR controller, an idle RPM, a redline RPM, a launch RPM and boost. Those are the parameters that decide whether the engine survives a dyno pull.
4. **Run the dyno.** Use the diagnostics button first, then a pull. If the engine is damaged or the tune is unsafe, the dyno is where you find out.
5. **Test in the discipline you built for.** A drag build and a circuit build are not the same car even with the same engine.

The cost of a swap is not published in the sources we checked. Budget for it, and do not assume a swap is cheaper than buying a faster car.

## Reading a car's stat sheet

The community stock-data guide is the best public reference for what the game tracks, because it transcribes the values the game shows. A typical entry includes:

| Field | Why it matters |
|---|---|
| Engine code and displacement | Identifies the family, the rev character and the swap pool |
| Engine weight | Moves the car's centre of mass and its front/rear balance |
| Gearbox and drivetrain | Determines gearing options and how power reaches the road |
| LSD type | Open, Torsen, Active M, electronic and 1-way/2-way units behave differently |
| Brake disc and caliper size | Stops the car; irrelevant until you have grip |
| Kerb weight | The denominator in every performance calculation |
| Stock class (A, B, S9–S13) | Sets which drag class the car competes in |
| Alignment and damper values | The baseline you tune from |

A worked example from that guide: the Mercedes-Benz W124 (1984–1997) is listed at 1,620 kg with an M119 4,915 cc engine weighing 176.9 kg, a four-speed automatic, a Torsen rear LSD, 288 wheel horsepower and 422 torque units, and alignment values including -0.2 front camber and -1.0 rear camber. The same guide lists the Ariel Nomad at 511 kg with a 1,998 cc K20 weighing 125 kg. Those two cars are the whole argument for reading weight before power: a 125 kg engine in a 511 kg car is a different physics problem from a 177 kg engine in a 1,620 kg car.

## The engine families you will actually meet

These are the stock engines recorded by the community guide, with their displacements. They are not a ranking.

| Engine code | Displacement | Seen in | Character |
|---|---:|---|---|
| Tipo 232 | 2,111 cc | Lancia 037 | Period rally four, light |
| M119 | 4,915 cc | Mercedes W124 | Big naturally aspirated V8 |
| LT1 | 6,162 cc | Chevrolet Camaro ZL1 | Large pushrod V8, no turbo stock |
| JZDA | 2,521 cc | Ford Focus | Turbo five-cylinder |
| 13B | 1,309 cc | Mazda RX-7 | Rotary, heavy for its size at 192.7 kg |
| COYOTE | 4,951 cc | Mustang GTD GT3 | High-revving V8 |
| K20 | 1,998 cc | Ariel Nomad | Light four, 125 kg |
| S58 | 2,993 cc | BMW M2 G87 | Turbo straight six, 155.2 kg |
| S68 | 4,389 cc | BMW M5 G90 | Twin-turbo V8, 209.3 kg |
| 3S | 1,998 cc | Toyota Celica | Turbo four, 260 hp stock per the guide |
| 3A | 1,998 cc | Toyota Altezza | Naturally aspirated four, 210 hp stock |
| G16 | 1,618 cc | GR Yaris | Turbo three |
| F140 | V12 (displacement not listed) | Ferrari LaFerrari | Naturally aspirated V12, 9,250 rpm redline |

The table tells you two useful things. First, the game models engine **weight** as a real stat, so a swap changes handling as well as power. Second, redlines vary enormously — the LaFerrari's listed 9,250 rpm redline and the vintage Stovebolt six's listed 2,800 rpm redline are not the same driving experience even if both make you smile.

## Which engine for which discipline

There is no official recommendation, and any page that gives you a definitive tier list of engines is guessing. What you can do is match the engine's character to the mode's demand:

- **Drag (402 m).** You want launch traction and a broad torque curve, not a peaky top end. A heavy, high-displacement engine can work because the run is short and the car's weight matters less than its first 60 metres.
- **Circuit.** You want a controllable mid-range and a car that does not overwhelm its tyres. A lighter engine that revs cleanly is usually the better base.
- **Drift.** You want predictable throttle response and enough torque to break traction on demand without snapping. Community drift discussion often centres on inline-six turbo engines, but which cars accept which engine in the current build is **not officially documented — treat per-car swap compatibility as [Unconfirmed]**.
- **Rally.** You want torque and a drivetrain that can put it down on loose surfaces. The stock guide's AWD cars (Celica, GR Yaris) are the obvious starting points.
- **Parking challenges.** Power is a liability. A short, light car with a tight turning circle beats a fast one.

If you want one rule: **build for the class you can win, not for the biggest number on the dyno.** Drag classes are set by your 402 m time, so an over-powered car can move you into a class where you lose.

## Transmission, drivetrain and differential

The Play listing confirms a **manual transmission with clutch**, and the Steam page confirms **gearbox swaps**. In practice that means the gearbox is a tuning part, not a permanent identity:

- **Automatic** is easier to launch and harder to stall. It is the right choice for learning and for drag classes where consistency beats technique.
- **Manual with clutch** gives you launch control and engine braking, and it is required if you want to exploit the manual/automatic split in drag rewards. The [coins guide](/guides/cpm2-coins-money-guide) explains that split.
- **Drivetrain** is fixed per car unless a swap changes it. Community data records FWD, RWD and AWD cars, and community discussion claims some engines enable AWD conversions; that is **not confirmed by an official source**.
- **Differential** type is recorded per car — Open, Torsen, Active M, electronic — and the stock guide lists 1-way and 2-way units on some cars. A differential changes how the car rotates under power more than any exhaust upgrade will.

## Suspension, camber and alignment

The official store page confirms suspension and camber adjustment. The community stock data shows the parameters the screen exposes: camber, toe, caster, Ackerman, steering angle, spacers, front and rear anti-roll bars, spring rates, ride height, and damper bump and rebound.

For a beginner, three of those matter more than the rest:

1. **Camber.** More negative camber helps cornering grip and hurts straight-line traction. Drag builds want less; circuit builds want more.
2. **Anti-roll bars.** Stiffer front reduces front grip and increases understeer; stiffer rear increases rotation. Change one end at a time.
3. **Damper bump and rebound.** Rebound controls how quickly the car settles after a bump. If the car feels nervous over kerbs, this is usually why.

Change one value, test, change it back if it is worse. A tuning screen with twenty sliders is not an invitation to move all twenty.

## The dyno, and how to use it honestly

The dyno is the only measurement tool in the game, and the 10 November rework made it more useful: there is now a diagnostics button that checks the car's condition and an on-screen hint for the throttle button. Use diagnostics **before** a pull, because a damaged engine produces a number that tells you nothing about your tune.

Two cautions from the community side:

- **The dyno figure and the profile figure can disagree.** Community players report the dyno reading lower than the profile number, so use the dyno for before/after comparisons rather than as an absolute certification. This is community-reported and **[Unconfirmed]**.
- **A maxed tune can destroy an engine on the first pull.** Community reports describe engines failing when boost and redline are pushed together without supporting fuel and internals. Build up in steps.

The 11 November hotfix rebalanced engine stats after the crossplay update. If your car feels different than it did in October, that is why, and it is not your tune.

## The upgrade order that wastes the least money

| Order | Buy | Why |
|---|---|---|
| 1 | Tyres | Every other part depends on grip |
| 2 | Brakes | Stopping later is free lap time and safer racing |
| 3 | Suspension and alignment | Makes the car predictable before it is fast |
| 4 | Gearbox and differential | Puts the power down; changes every mode |
| 5 | Exhaust and intake | Small, cheap gains that support a later turbo |
| 6 | Turbo and engine | The expensive step, last, once you can measure it |
| 7 | Cosmetic body parts and vinyls | Zero performance, buy when the car already works |

The order is deliberately the opposite of what most players do. Power is the most expensive part and the one that most often makes a car worse, because it overwhelms tyres, brakes and suspension that were never upgraded. The [cars and buying guide](/guides/cpm2-cars-buy-sell-guide) covers which platforms are worth building in the first place.

## Common tuning mistakes

- **Swapping the engine before the tyres.** You add weight and power to a car that cannot use either.
- **Chasing peak horsepower for drag.** Classes are set by time, not power. A slower car in a lower class can win more.
- **Ignoring engine weight.** A 209 kg V8 in a light chassis changes the balance more than the power curve does.
- **Changing five settings at once.** You will not know which one helped.
- **Running the dyno on a damaged car.** Diagnostics first, always.
- **Assuming the stock tune is bad.** The community-transcribed alignment values are a reasonable baseline; start there and change one thing.

## Where to go next

If you have not settled on a car yet, read the [cars guide](/guides/cpm2-cars-buy-sell-guide). If the car is fine but the controls feel wrong, the [settings guide](/guides/cpm2-controls-settings-guide) covers Arcade versus Realistic, steering assist and wheel setup. For the economy that pays for all of this, the [coins guide](/guides/cpm2-coins-money-guide) is the one that funds the build.

Tuning in CPM 2 rewards patience more than knowledge. The game gives you a dyno, a diagnostics button and a set of sliders that behave like real ones. Change one thing, measure it, keep it if it worked. That loop is slower than copying a build from a video, and it is the only one that teaches you why the build works.
