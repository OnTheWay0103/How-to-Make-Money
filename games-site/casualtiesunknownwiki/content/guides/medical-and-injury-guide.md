---
title: 'Casualties: Unknown Medical Guide — Injuries and Treatment'
description: 'How to treat bleeding, infection, hemothorax, fibrillation, fractures and brain damage in Casualties: Unknown, plus the medical items worth carrying.'
keywords: ['casualties unknown medical guide', 'casualties unknown medicine guide', 'casualties unknown wiki drugs', 'bleeding', 'infection', 'defibrillator', 'brain damage']
category: Mechanics
version: '7.0.1'
updated: '2026-11-01'
related:
  - moodles-and-health-panel-guide
  - beginner-guide
  - layers-and-endings-guide
  - characters-and-unlock-guide
sources:
  - tier: "Official"
    text: "Steam store page (appid 4576490, checked 2026-11-01) — entirely simulated cardiovascular and limb damage system, injuries are unavoidable"
  - tier: "Official"
    text: "Steam announcement 'Casualties: Unknown v6.0 Patch Notes' (2026-04-20) — cardiovascular rework, two defibrillator types, four new medicine types with three new drug items, auto-pump rework"
  - tier: "Official"
    text: "Steam announcement '6.1 Demo Patch Notes' (2026-04-23) — fibrillation above 280bpm, amiodarone, stroke chance 2%/s at hypertensive crisis, defibrillator and opioid fixes"
  - tier: "Official"
    text: "Steam announcement '7.0 Demo Update' (2026-06-04) — cave ticks deal 75% less venom per bite, craftable geiger counter, hemothorax lowers max oxygen"
  - tier: "Community"
    text: "scavprototype.wiki.gg 'Guide:Getting started' and 'Moodle' (checked 2026-11-01) — treatment order, chest drain for hemothorax, 80 skin health infection threshold"
---

# Casualties: Unknown Medical Guide — Injuries and Treatment

Casualties: Unknown has no health bar. It simulates limbs, blood volume, blood pressure, oxygen and brain integrity separately, so every injury is a specific problem with a specific tool. Bleeding needs pressure and volume, infection needs antiseptic, hemothorax needs a chest drain, and fibrillation needs a defibrillator — not the same item twice.

This guide covers treatment in demo build 7.0.1. It is organised by condition, not by item, because the game throws conditions at you faster than it explains them.

## How does the medical system actually work?

The Steam store page describes an entirely simulated cardiovascular and limb damage system, and that is literal. Blood volume, bleeding rate, blood pressure, heart rhythm, oxygen, brain integrity, pain, immunity, temperature, radiation and infection are tracked separately and interact.

The practical consequence is that one injury cascades. Heavy bleeding drops blood volume, low volume lowers blood pressure, low pressure plus infection raises the risk of sepsis and stroke, and poor oxygen damages the brain. Treating the visible wound without restoring volume leaves the cascade running.

The health panel is where you read all of this. The [moodles and health panel guide](/guides/moodles-and-health-panel-guide) explains the thresholds that turn each stat red, and what Unchipped mode hides.

## How do you stop bleeding?

Bleeding is the most common injury. The community wiki's treatment order is: dressing, then tourniquet if the limb is losing more than about 1 L/min, then blood volume, then a fresh bandage.

| Situation | Correct response | Why |
|---|---|---|
| Light bleeding | Sterilized dressing, bandage to 80 skin health | Below 80 skin health, infection becomes likely |
| Heavy bleeding on a limb | Tourniquet first, then blood bag or Ringer's solution, then bandage | Volume loss kills faster than the wound |
| Internal bleeding | L.R.D., makeshift L.R.D. or helluce; procoagulant helps | Dressings do nothing inside the body |
| Internal bleeding plus oxygen loss | Chest drain | Hemothorax does not clear on its own |

Blood viscosity matters. Lowering it increases bleeding rate, so do not stack treatments that thin the blood while a wound is still open. Natural blood regeneration is slowed by hunger, which is why the wiki lists food as part of bleeding recovery rather than a separate system.

The single most valuable habit is bandaging early. A wound at 85 skin health costs one dressing; the same wound at 60 skin health costs dressings, antiseptic and several minutes of infection management.

## How do you treat infection?

Infection comes from poor skin health. Bandage wounds up to 80 skin health and most infections never start. If one has already started, relief cream or antiseptic in a spray bottle is the standard treatment, applied periodically rather than once.

Glowplant fruits work as a makeshift antiseptic when you have nothing else. They are not equivalent to relief cream, but they are available on layer one and they buy time.

Immunity is the other half. The wiki notes that antibiotics raise immunity, and that above roughly 150% the Immunocompetent moodle appears and infections can regress on their own. Sepsis is the failure state: the 6.1 patch notes reduced how much sepsis affects blood pressure, which makes it survivable longer but does not make it safe.

## What do you do about internal bleeding and hemothorax?

Internal bleeding is the hardest early-game condition. Helluce starts appearing on layer four, and the craftable L.R.D. or makeshift L.R.D. requires Intelligence 10–11 plus L.R.D. serum. Procoagulant is an alternative, and avoiding blood-thinning treatments is part of the management.

Hemothorax is the complication. Blood collects around the lungs, maximum oxygen drops, and only a chest drain removes it. The 7.0 patch notes explicitly restore the rule that hemothorax lowers max oxygen, so the condition is not cosmetic. A chest drain requires Intelligence 12, which means a run that reaches layer three without one is gambling.

If you cannot treat internal bleeding, the correct play is to stop descending. Time spent walking to a trader is cheaper than a death two layers down.

## How do you handle heart problems?

The cardiovascular system was reworked in 6.0, and this is where the game stops resembling a normal survival title.

| Condition | Tool | Notes |
|---|---|---|
| Fibrillation | Defibrillator | Above 280 bpm it rises quickly and four times faster (6.1) |
| Cardiac arrest | Auto-pump plus epinephrine, then defibrillator | Defibrillators no longer always fix asystole (6.1) |
| High heart rate | Amiodarone | Speeds up fibrillation reduction |
| Hypertensive crisis | Lower blood pressure first | Stroke chance reduced from 5%/s to 2%/s (6.1) |

Two defibrillator types exist after 6.0, and the auto-pump was reworked in the same patch. The community wiki's practical advice is to watch for a heart rate climbing fast, put on the auto-pump and use a defibrillator before the rhythm deteriorates. Opioids now cause vasodilation as intended, so pain treatment can lower blood pressure — useful or dangerous depending on the patient.

CPR appears in the community multiplayer mod as a rhythm minigame at roughly 100 BPM. That is a mod feature, not a base-game action, and it is only relevant if you install the mod covered in the [multiplayer guide](/guides/multiplayer-and-coop-guide).

## How do you treat brain damage?

Brain health is the most punishing stat in the game because the effects start early. The community wiki records movement slowdown, dropped items, random ragdolling, a mirrored screen, vomiting and screen flashes — all at 95% brain health, not at zero.

The main causes are head strikes and oxygen deprivation, which means helmets and breathing control are the actual treatment. A makeshift helmet at Intelligence 8 and a bicycle helmet later are the two upgrades that matter most. The wiki notes that even the bicycle helmet's "100% protection" does not make you immune to stalactites.

Braingrow is the only direct cure, and it is rare. If you cannot find it in crates or at a trader, brain damage heals at a very slow natural rate and the run continues degraded. That is a reason to route toward traders rather than deeper when your head is hurt.

## How do you fix fractures and dislocations?

Dislocations are fixed with a wrench. Fractures are fixed with a bone welding tool, or bandaged until they heal. Splints exist but the community wiki calls them a scam — the phrasing is editorial, but the point is that they are not worth the weight compared with the alternatives.

There is a real risk in self-treatment: trying to fix a dislocation by hand can fracture the limb instead. Painkillers or opioids before the attempt reduce the pain spike, not the failure chance.

Amputation is a last resort for a limb you cannot save. The 6.1 notes lowered how much amputation hurts, which is a small mercy in a system where pain itself feeds mood and action failure.

## Which medical items should you carry?

| Item | Treats | Priority |
|---|---|---|
| Sterilized dressing | Bleeding, infection prevention | Always |
| Tourniquet | Severe limb bleeding | Always once found |
| Blood bag or Ringer's solution | Blood volume | High |
| Bruise kit | Muscle damage | High after Intelligence 10 |
| Relief cream or antiseptic | Infection | High |
| Defibrillator | Fibrillation, arrest | High |
| Auto-pump plus epinephrine | Cardiac arrest | High |
| L.R.D. or helluce | Internal bleeding | High from layer 4 |
| Chest drain | Hemothorax | High after Intelligence 12 |
| Tweezers | Shrapnel and glass | Medium |
| Fentanyl, morphine, ice pack | Pain | Medium |
| Braingrow | Brain damage | Keep every one you find |
| Geiger counter | Radiation | Craftable after 7.0 |

Weight is the constraint. The wiki's advice is to carry one dressing and craft more as needed, because dressing weighs 0.9u while the two canvases it is made from weigh 0.2u. The same logic applies to every consumable: carry the treatment you need, not the pharmacy.

## What changed in 6.0 and 6.1?

The 6.0 patch reworked the cardiovascular simulation, added two defibrillator types, four new medicine types and three new drug items, and gave every bleed severity its own moodle. It also made infections visible while Unchipped, which matters for challenge runs.

The 6.1 patch is a list of balance corrections that mostly make the system fairer: fibrillation only accelerates above 280 bpm, amiodarone works faster, stroke chance at hypertensive crisis drops to 2% per second, sepsis affects blood pressure less, defibrillators no longer always correct asystole, and opioids correctly cause vasodilation.

The 7.0 patch is smaller for medicine but not irrelevant: cave ticks deal 75% less venom per bite, the geiger counter is craftable, and hemothorax once again lowers maximum oxygen.

For the layer each medical resource becomes available on, see the [layers and endings guide](/guides/layers-and-endings-guide). For a first-run order of operations, start with the [beginner guide](/guides/beginner-guide).
