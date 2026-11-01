---
title: 'Casualties: Unknown Moodles and Health Panel Guide'
description: 'What every moodle means in Casualties: Unknown, how to read the health panel, what Unchipped mode hides, and which warning icons mean leave the layer now.'
keywords: ['casualties unknown moodles', 'casualties unknown mood', 'casualties unknown health panel', 'casualties unknown unchipped', 'moodle meaning', 'happiness']
category: Mechanics
version: '7.0.1'
updated: '2026-11-01'
related:
  - medical-and-injury-guide
  - beginner-guide
  - characters-and-unlock-guide
  - layers-and-endings-guide
sources:
  - tier: "Official"
    text: "Steam store page (appid 4576490, checked 2026-11-01) — simulated limb and cardiovascular systems, adjustable danger and loot"
  - tier: "Official"
    text: "Steam announcement 'Casualties: Unknown v6.0 Patch Notes' (2026-04-20) — a moodle for every bleed severity, infections visible while Unchipped, happiness decay rework, lower self-harm chance at low mood"
  - tier: "Official"
    text: "Steam announcement '7.0 Demo Update' (2026-06-04) — hold Left Ctrl for item labels, reworked run settings and full settings menu, Last stand sets happiness to about 10"
  - tier: "Community"
    text: "scavprototype.wiki.gg 'Moodle', 'Happiness', 'Health panel' and 'Unchipped mode' (checked 2026-11-01) — moodle list, thresholds, panel layout"
---

# Casualties: Unknown Moodles and Health Panel Guide

Moodles are the icons under your crosshair, and in Casualties: Unknown they are the interface. There is no health bar to check, so a bleeding moodle, a hungry moodle or a sense-of-doom moodle is the only warning you get. This guide explains what they mean, how the health panel behind them works, and what Unchipped mode takes away.

It covers demo build 7.0.1. Moodle names and thresholds come from the community wiki, which tracks the demo closely; treat exact numbers as demo-specific.

## What is a moodle?

A moodle is a small icon that represents an active body state. Hover it to read a description. Positive moodles such as Satiated, Slaked and Well Rested tell you a need is met. Negative moodles tell you a system is failing.

The design is unusual because moodles are not a summary of a hidden stat — they are the stat. If you have a bleeding moodle, blood is leaving your body at the rate that icon represents. The 6.0 patch notes added a separate moodle for every bleed severity, which turned a vague red icon into a readable scale.

Moodles also stack. A run in trouble shows hunger, thirst, pain, infection and blood loss at once, and the skill is reading which one is killing you first. The [medical and injury guide](/guides/medical-and-injury-guide) covers treatment; this page covers reading.

## How do you open the health panel?

The health panel is the detailed view behind the moodles. In the standard mode you have a health chip that shows body integrity at a glance, and the panel expands it into per-limb conditions, blood volume, oxygen, brain health, temperature and the rest.

Left Ctrl shows item labels in the world after 7.0, which is a different feature but part of the same readability push. The 7.0 update also shipped a full settings menu, so if the panel or icons are hard to read, check the display options before assuming the game is unreadable.

Unchipped mode is the variant that matters. It removes the health chip and hides most body information, leaving you with moodles and guesswork. It is a challenge mode, and the community wiki links it to the better endings. You can toggle it mid-run with the `unchipped` console command if you want to test it without committing a save, as described on the [console commands page](/guides/console-commands-and-cheats).

## Which moodles should you react to immediately?

| Moodle or state | System | What to do |
|---|---|---|
| Bleeding (any severity) | Blood | Bandage to 80 skin health; tourniquet if heavy |
| Internal bleeding | Blood | L.R.D. or helluce; stop descending |
| Infection | Immunity | Antiseptic or relief cream; raise immunity |
| Pain | Nervous system | Painkiller, opioid, or ice pack |
| Hungry / Starving | Hunger | Eat; starvation slows blood regeneration |
| Thirsty / Dehydrated | Thirst | Drink; groundwater tiles are free |
| Tired / Exhausted | Energy | Sleep below 35% energy, not just coffee |
| Low brain health | Brain | Helmet, braingrow, avoid head hits |
| Sense of impending doom | Threat | An elder thornback is within about 101 tiles |
| Horrified | Threat | It is within about 45 tiles — leave |

The last two are the only moodles that are about something other than your body. The community wiki records them as proximity warnings for the elder thornback while it is above 3750 health, and treats them as a hard signal to retreat rather than a debuff to endure. On an early run, that is the correct reading.

## What does mood and happiness actually do?

Happiness is a separate track from health, and its effects are indirect. The community wiki records that low mood affects trader encounters, that hugging a survivor requires reputation — 100 for an Experiment, 115 for a Milky — and that cleanliness changes how the encounter goes.

The 6.0 patch notes changed the decay: happiness below -50 now returns to zero faster, and the chance of self-harm at low mood was reduced. The first change makes sustained misery more punishing; the second makes it less random. The 7.0 notes set happiness to roughly 10 when Last stand triggers, which implies the mood system is tuned around specific story beats.

The practical rule: keep mood above the self-harm threshold, and do not try to fix it with items alone. Trading, surviving a layer and eating well all feed it.

## What changes in Unchipped mode?

Unchipped removes the chip and hides most body readouts. The 6.0 patch notes explicitly made infections visible while Unchipped, which tells you what the mode normally hides: you are expected to notice infection from behaviour and moodles, not from a number.

That has two consequences. First, Unchipped runs are shorter because problems are discovered later. Second, moodles become the entire interface — which is why learning them in normal mode first is worth the time.

The community wiki associates Unchipped with the better endings, but the exact conditions are not published. Do not treat "play Unchipped" as a guaranteed route to a specific ending until the full release documents it.

## How do you read the health panel numbers?

| Readout | What it tells you | Failure symptom |
|---|---|---|
| Per-limb condition | Skin, muscle, bone, bleeding per limb | A limb at low condition fails actions |
| Blood volume | How much blood remains | Low volume drops pressure and oxygen |
| Blood pressure | Perfusion | Hypertensive crisis risks stroke |
| Heart rate and rhythm | Fibrillation risk | Above 280 bpm it accelerates |
| Oxygen | Breathing and hemothorax | Max oxygen drops with blood around the lungs |
| Brain health | Cognition | Effects begin around 95%, not zero |
| Temperature | Hypothermia and heat | Shivering or overheating moodles |
| Immunity | Infection resistance | Immunocompetent moodle above about 150% |
| Pain | Action reliability | High pain causes failed interactions |

The panel is dense the first time you open it. The useful habit is to check two numbers only: blood volume and brain health. Blood volume is the fastest way to die and brain health is the only stat that does not fully recover without a rare item.

## Which moodles are traps?

Three are easy to misread.

Pain is not damage. A pain moodle means actions are less reliable, not that a limb is failing. Treating pain with opioids lowers blood pressure, which is dangerous if you are already bleeding — the 6.1 notes fixed opioids to cause vasodilation as intended, so this interaction is real.

Hunger is not just a timer. Starvation slows natural blood regeneration, so a hungry run with a bleeding wound recovers far slower. Eating is part of bleeding treatment, not a parallel task.

Tiredness is not solved by coffee. Energy drinks restore the bar but not the repair that sleep provides, including muscle damage recovery. Sleeping below 35% energy is the only way to actually reset.

## How do moodles differ between characters?

The three playable species have different bodies, so the same moodle can mean different things. The Experiment is the baseline. The Milky and Dune are unlocked by finishing a run with the previous character, and the full release adds them alongside layers 6–11.

The community wiki records different starting statistics and different reputation thresholds, which means mood and trader moodles behave differently per species. The [characters and unlock guide](/guides/characters-and-unlock-guide) covers the unlock chain and what is known about each.

## What should you check before descending a layer?

A short pre-descent checklist prevents most deaths: no bleeding moodle, blood volume near full, hunger and thirst near 100, energy above the sleep threshold, and no untreated infection. If any of those is red, spend ten minutes on it before the next ladder.

The [beginner guide](/guides/beginner-guide) puts this in the order a first run actually encounters it, and the [layers and endings guide](/guides/layers-and-endings-guide) explains what each layer's threats do to these systems. Reading the moodles is the skill; the checklist is the habit.
