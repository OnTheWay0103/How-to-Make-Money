---
title: "Reconnaissance & Intelligence Guide — Star Shells, Recon Planes & Spotters — Iron Nest Wiki"
description: "How battlefield intelligence works in IRON NEST: star shells, recon planes, spotter reports, teleprinter channels, the weather station module, and MOA corrections that turn vague intel into firing solutions."
category: "Targeting"
version: "1.0"
updated: "2026-12-15"
keywords:
  - "iron nest reconnaissance"
  - "iron nest star shells"
  - "iron nest recon plane"
  - "iron nest scout plane"
  - "iron nest recon plane vs star shell"
  - "iron nest recon cost"
  - "iron nest spotters"
  - "iron nest weather station"
  - "iron nest MOA correction"
related:
  - "target-spotting-guide"
  - "shell-types-ammo-guide"
  - "story-walkthrough-guide"
  - "ballistic-calculator-guide"
sources:
  - tier: "Official"
    text: "Developer reply (Developer Timo) in Steam discussion 'Really? Counter-Battery is pure luck mission': 'The scout plane does not trigger the counter battery timer and covers a lot more area.' and 'The star shell, on the other hand, does trigger the timer but it also gives you yellow correction data' — https://steamcommunity.com/app/2950790/discussions/0/567037624436535958/ (posted 18 Jun, accessed 2026-12-15)"
  - tier: "Official"
    text: "An interactive tactical map for plotting targets is part of the official Steam store description"
  - tier: "Community"
    text: "S.T.A.R. shell 12.74 km illumination and community requisition cost figures: shell-types-ammo-guide lists S.T.A.R. at 1 credit; Iron Nest DB punchcard tables list Scout Plane at 60 requisition (15 for the single-use card) and S.T.A.R. at 2; community cost tables differ, so read the live requisition card in-game — https://ironnestdb.com/punchcards (accessed 2026-12-15)"
  - tier: "Editorial"
    text: "The comparison table and when-to-buy recommendations are our synthesis of the developer reply and the community cost tables, 2026-12-15"
---

# Reconnaissance & Intelligence — Turning Intel into Firepower

IRON NEST is won on the map, not at the trigger — and the map is only as good as your intelligence. Every engagement starts with pieces of information from different sources: spotters, star shells, recon planes, and teleprinter channels. This guide covers each intelligence asset, how to combine them, and how the weather station complicates everything from Chapter 3 on.

## Intelligence Assets — Quick Reference

| Asset | What It Gives You | Best Use |
|-------|-------------------|----------|
| **Spotter reports** | Direction-only bearings with a margin of error | Triangulation — combine two or more spotters to fix a position |
| **S.T.A.R. star shell** | Illuminates a 12.74 km area, revealing hidden positions and accurate range/bearing | Night and fog missions; confirming suspected target clusters |
| **Recon plane** | Topography and map blanks filled in; lets you arc shells over ridges | Before a long-range engagement; fly along the target corridor, not broad unrelated terrain |
| **Teleprinters** | Written intel — orders, threat warnings, frontline developments | Every mission start; check *every* channel |
| **Second-spotter confirmation** | A confirmed second bearing to the same target | Before spending shells — dramatically improves accuracy |

## Spotter Reports — The Foundation

A single spotter report gives you a **direction, not a position**. The true target appears where **multiple observer lines intersect** — which is why map discipline matters. The workflow:

1. Place your known tokens first: the Iron Nest token, blue spotter tokens, green reference-point tokens.
2. Draw bearing lines from each spotter toward the reported direction.
3. Where the lines intersect is the estimated target location.
4. Mark it — yellow for spotting lines, red for the final firing solution.

Spotter data carries a margin of error. Treat intersections as strong estimates; confirm with a star shell or recon plane when the target matters.

## Star Shells — Your Own Eyes at Night

The S.T.A.R. illumination shell is the most important recon asset in the game. When it detonates it lights up a **12.74 km area**, revealing enemy positions and providing accurate distance and bearing data you can feed directly into the ballistic calculator. In night missions, star shells are effectively mandatory: they illuminate the grid square so spotters can give highly accurate updated vectors.

**Skill tip:** time the illumination shell so it's in the air while you're already loading the follow-up — the shell reveals, you solve, the kill shell lands while the area is still lit.

## Recon Planes — Topography and Coverage

Recon plane runs fill in map blanks and reveal terrain, letting you adjust elevation to arc shells over ridges. The common mistake is photographing broad unrelated terrain — instead, **aim the recon flight along the corridor you'll be shooting** (e.g., ~90° east along a gorge) so the imagery matches your actual firing lane.

## Scout Plane vs Star Shell: Why Pay More for the Plane?

The star shell is cheaper, so why would anyone buy the scout plane? Because the two assets do different jobs, and the difference that matters in a dangerous mission is **counter-battery**. In a Steam thread about counter-battery luck, the developer (Developer Timo) put it plainly: *"The scout plane does not trigger the counter battery timer and covers a lot more area."* He contrasted it with the star shell: *"The star shell, on the other hand, does trigger the timer but it also gives you yellow correction data."* [Official]

That single rule explains most of the "why is my budget gone" moments in tight missions:

| Question | S.T.A.R. star shell | Scout plane |
|---|---|---|
| **Community cost table** | ~1 credit (some tables list 2) [Community] | ~60 credits; ~15 for the single-use card [Community] |
| **What it shows you** | Lights a **12.74 km** area, revealing hidden positions and accurate range/bearing [Community] | Photographs a strip along your chosen heading, fills map blanks and reveals terrain/topography [Official][Community] |
| **Counter-battery timer** | **Yes — triggers it** [Official] | **No — does not trigger it** [Official] |
| **Correction data after impact** | Yes — yellow correction data [Official] | Not described as giving correction data; it is a terrain/coverage tool [Official] |
| **Best use** | Night or fog; confirming a suspected cluster; repeated cheap checks | Surveying terrain before a long-range shot; planning when the timer is already dangerous |
| **Medal impact** | Star shells do not count toward the shot limit in Fire and Light (community testing) | A 60-credit plane can blow tight requisition caps (e.g. Liberation gold's 0 recons and ≤10 requisition) [Community] |

**When the star shell is the right buy.** You have a rough target area, the budget is tight, or the mission is night/fog. It is the default cheap recon, and the yellow correction data is genuinely useful for walking follow-up shells onto a cluster. The cost is that every shell starts ticking the counter-battery timer — so plan your first shots around the timer, not just the illumination. [Official]

**When the scout plane earns its 60 credits.** You need to see terrain across a wide strip before choosing a firing lane (for example, whether a ridge blocks your arc), or counter-battery pressure is so high that starting the timer to look around would get you shelled. The developer confirms it covers much more area without triggering counter-battery. Aim the flight along the corridor you will actually shoot — not at unrelated terrain. [Official]

**Costs drift — read the live card.** Community requisition tables disagree on the exact numbers (S.T.A.R. is 1 credit in our shell table and 2 in Iron Nest DB; the scout plane is listed at 60 with a 15-credit single-use card). Treat any fixed number as a snapshot and confirm the price on the in-game requisition card before a medal run. [Community] The [Requisition & Upgrade guide](/guides/requisition-upgrade-guide) covers credit budgets and medal spending, and the [Story Walkthrough](/guides/story-walkthrough-guide) lists the gold-medal caps that make a plane a poor buy.

## The Weather Station Module — Chapter 3 Onward

From Chapter 3, a **Weather Station Module** forces you to factor in environmental ballistics:

- **Crosswinds** push shells off course — the effect varies by shell type: heavy projectiles cut through wind but drop aggressively (needing higher elevation), while light illumination rounds get blown significantly off target if you ignore wind.
- **Barometric pressure** shifts the ballistic solution from what the calculator predicts.

This is where the **MOA (Minute of Angle) micro-adjustment** becomes essential. In mid-game missions, spotters also make errors and radio corrections like "Impact 100 meters short, 50 meters left" — instead of recalculating from scratch, apply rapid MOA dial adjustments to shift the pattern onto target. The arrow keys are your friend for precise corrections.

## Intelligence Checklist Per Mission

- [ ] Read every teleprinter channel (secondary channels carry threat warnings)
- [ ] Plot the Iron Nest token position first — don't bump it; everything measures from it
- [ ] Draw all spotter bearings before placing any firing solution
- [ ] Check the weather — wind direction and strength change shell selection
- [ ] Confirm with a second source before firing (spotter, star shell, or recon imagery)
- [ ] Update the map as impacts land — "Impact 50 m north, 20 m west" corrections are faster than new solutions

**Next steps:** Turn confirmed intel into a firing solution with the [Ballistic Calculator Guide](/guides/ballistic-calculator-guide), and learn to protect yourself from the counter-battery fire your reconnaissance activity attracts in the [Counter-Battery & Survival Guide](/guides/counter-battery-survival-guide).
