---
title: "Sailwind Navigation Guide: Charts, Compass, Dead Reckoning"
description: "Sailwind navigation: plotting a course, triangulating landmarks, dead reckoning with the chip log, and using the sun compass, quadrant and chronometer."
category: "Guides"
version: "1.0"
updated: "2026-12-06"
date: "2026-12-06"
keywords:
  - sailwind navigation guide
  - sailwind celestial navigation
  - sailwind dead reckoning
  - sailwind map charting
  - sailwind sun compass
  - sailwind quadrant
related:
  - beginner-guide
  - ships-guide
  - sails-rigging-guide
  - faq-guide
sources:
  - tier: "Official"
    text: "Sailwind store page describes a vast open world with realistic sailing physics; the 1.0 patch notes confirm the full release build. https://store.steampowered.com/app/1764530/Sailwind/"
  - tier: "Official"
    text: "Update 0.38 patch notes added manual anchor pick-up/drop and kedging, and improved anchor reliability — relevant to precise positioning. https://steamcommunity.com/games/1764530/announcements/"
  - tier: "Community"
    text: "Navigation tools and formulas from the Sailwind Wiki Navigation page and the Steam Community comprehensive guide: https://sailwind.fandom.com/wiki/Navigation"
  - tier: "Editorial"
    text: "The order of the workflow and the practice drills are our synthesis; exact instrument values should be checked in game."
---

# Sailwind Navigation Guide: Charts, Compass, Dead Reckoning

Sailwind navigation is a layered skill: first you learn to hold a course with the compass and chart, then you learn to fix your position from landmarks, and finally you learn celestial tools for open-water crossings. The instruments are deliberately manual, but the workflow is learnable. This guide walks through it from the first coastal hop to a multi-day ocean leg.

## Start With the Compass and the Chart

Before you leave port, do three things:

1. Open the map and identify your destination.
2. Read the bearing from your current position to the destination.
3. Note any islands, reefs or landmarks along the line, and pick a fallback port.

The compass gives you a heading; the chart gives you context. Neither is enough alone. A compass heading tells you which way the bow points, not where the current or the wind will push you, and the chart does not know how much leeway you are making. Treat the first leg as an estimate and correct it as you go.

A useful habit is to write down, or screenshot, the bearing you intend to hold before you raise sail. When you are busy trimming sails in a squall, it is easy to lose track of the number you were steering by. If you have not yet learned to hold a course at all, start with the [beginner guide](/guides/beginner-guide).

## Fix Your Position With Landmarks

While land is still visible, you can fix your position by triangulating. Pick two or three recognisable features — a mountain peak, a lighthouse, a distinctive island — and take a bearing to each. Where the lines cross on the chart is roughly where you are. The more separated the features, the better the fix.

This is also how you catch drift. If your plotted position is consistently left or right of the line you intended, something is pushing you: current, leeway, or a sail trim that is not delivering the course you think. Correct early, while the landmarks are still visible.

## Dead Reckoning With the Chip Log

When you lose sight of land, you fall back on dead reckoning: estimate your position from your last known fix, your heading and your speed over time.

Sailwind provides a chip log for speed. The community rule of thumb is that the log reading divided by 1.6 gives speed in knots. Record the reading at fixed intervals, note the heading you actually held, and advance your plotted position accordingly. [Community]

Dead reckoning accumulates error. A small heading error held for hours becomes a large position error, and currents make it worse. The practical response is to take every opportunity to re-fix: a new landmark, a known island, a celestial sight. Do not treat a dead-reckoned position as exact.

## Celestial Tools for Open Water

Sailwind's ocean navigation uses three instruments:

- **Sun compass** — gives a sun-based reference direction.
- **Quadrant** — measures the sun's angle for a latitude sight.
- **Chronometer** — keeps time for a longitude calculation.

The standard community workflow is:

1. Take a noon sun sight with the quadrant to estimate latitude.
2. Use the chronometer to estimate longitude. A commonly cited formula is `(1200 − T) / 4 = degrees longitude`, where T is the chronometer reading at local noon. Treat the formula as a starting point and verify it against known ports.
3. Hold the sun compass in your hand rather than leaving it on deck; deck readings are less accurate.
4. Screenshot a reference reading at your home port so you have a known baseline to compare against.

These are community-reported methods, not an official tutorial. The exact procedure is worth practising on a short, safe leg before you rely on it for a long crossing.

## Plan Around the Regions

Not every body of water is equally forgiving. Community guides describe Al'Ankh as the beginner-friendly region, with milder weather and shorter routes. The Fire Fish Lagoon is the opposite: foggy, reef-strewn and hostile to a captain who has not mastered the basics. [Community]

Plan your first long voyage through familiar water. A route that looks short on the chart can be slow if it is upwind, and a route that looks long can be fast if the trade winds are behind you. Use the chart to judge distance, but use the wind to judge time.

Weather changes the plan as much as distance does. A route that is safe in the morning can be dangerous when the wind builds in the afternoon, and a lee shore that was comfortable on the way out can trap you on the way back. Build a weather margin into every leg, and do not commit to a reef passage late in the day.

## Positioning, Anchors and Visibility

Two recent updates changed the practical side of navigation:

- **Update 0.38** made anchors manually pick-up-and-drop, which allows kedging — using the anchor to manoeuvre the boat — and improved anchor reliability so it holds better as it becomes parallel with the seabed. [Official]
- **Update 0.40** added crow's nests for the two large ships, available for installation at shipyards, and a volumetric fog effect that can be disabled in settings. [Official]

Kedging is useful for precise positioning in a crowded harbour or when you are stuck in irons near a lee shore. Crow's nests improve visibility over reefs and shoals, which matters more than raw speed on an unfamiliar coast.

## A Practice Progression

If you are new to the system, work through it in this order:

1. **Coastal hops:** compass plus chart, one landmark fix per leg.
2. **Inter-island runs:** triangulate at departure and arrival, and log your speed.
3. **One overnight leg:** dead reckoning with periodic re-fixes.
4. **First ocean crossing:** celestial tools, with a known port as your baseline.

Each step adds one instrument. Trying to learn the quadrant and the chronometer on your first blue-water crossing is how captains end up far off course with a leaking hull.

## Common Navigation Errors

- **Steering by the compass alone.** The compass does not account for leeway or current.
- **Trusting a dead-reckoned position after many hours.** Re-fix whenever possible.
- **Reading the vane as wind direction over the ground.** The vane shows the wind relative to the boat, and your own motion creates apparent wind. A boat moving fast can make the wind feel more ahead than it is.
- **Cutting a reef line on a falling tide.** Charted hazards are hazards.
- **Sailing an upwind route on a schedule.** Tacking takes time; plan for it.

## What the Map Does and Does Not Tell You

The Sailwind world is large enough that community map resources and charting tools are useful, but they are player-made and can lag behind patches. Treat third-party maps as a planning aid, not as an in-game instrument. The chart in your boat and the landmarks you can see are the authoritative sources. If a community map and the in-game chart disagree, trust the game and note the discrepancy.

For the underlying sailing mechanics — how to trim the sail so the boat actually goes where the compass points — see our [sails and rigging guide](/guides/sails-rigging-guide). If you are still choosing a hull, the [ships guide](/guides/ships-guide) explains which boats are easier to hold on course.

## Sources and Verification

Official: [Sailwind store page](https://store.steampowered.com/app/1764530/Sailwind/), the [1.0 release announcement](https://steamcommunity.com/games/1764530/announcements/detail/1851095567583603), and the 0.38/0.40 patch notes on the Steam announcements hub, checked 2026-12-06.

Community-reported: the Sailwind Wiki [Navigation](https://sailwind.fandom.com/wiki/Navigation) page, the Steam Community comprehensive guide, and player discussions on reddit and Steam, checked 2026-12-06. Instrument formulas and speed conversions are player-derived and should be verified in game.
