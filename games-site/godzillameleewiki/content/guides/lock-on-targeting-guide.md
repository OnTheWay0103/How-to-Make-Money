---
title: "Godzilla Melee Remastered Lock-On, Camera & Targeting"
description: "Why attacks miss in Godzilla Melee Remastered: how lock-on and auto-facing work, turning lock-on off, right-stick aiming, camera limits and player reports."
category: "Guides"
version: "1.0"
updated: "2026-12-15"
date: "2026-12-15"
keywords:
  - "godzilla destroy all monsters melee remastered lock on"
  - "godzilla melee remastered target lock"
  - "godzilla melee remastered how to switch targets"
  - "godzilla melee remastered attacks missing"
  - "godzilla destroy all monsters melee remastered camera"
  - "godzilla melee remastered how to turn off lock on"
  - "godzilla melee remastered beam aiming"
related:
  - controls-guide
  - combat-mechanics-guide
  - beginner-guide
  - stages-guide
  - faq-content
sources:
  - tier: "Official"
    title: "PlayStation Blog — 'Godzilla: Destroy All Monsters Melee Remastered fighter guide'"
    url: "https://blog.playstation.com/2026/11/02/godzilla-destroy-all-monsters-melee-remastered-fighter-guide/"
    date: "2026-11-02 (published); 2026-12-15 (accessed)"
    text: "Official launch fighter guide confirming the 12-kaiju roster and each monster's traits. Its closest note on facing and turning is Anguirus: 'His block might be on the slow side due to its turning animation, but it actually damages an attacking opponent due to Anguirus' rear spines.' It does not describe a lock-on toggle, target switching or camera options."
  - tier: "Official"
    title: "Atari press release — 'Godzilla: Destroy All Monsters Melee Remastered Unleashes Today'"
    url: "https://www.gamespress.com/zh-TW/Godzilla-Destroy-All-Monsters-Melee-Remastered-Unleashes-Today"
    date: "2026-11-03 (published); 2026-12-15 (accessed)"
    text: "Launch release for PS5, Xbox Series X|S, Steam, Nintendo Switch and Switch 2, developed by Pipeworks and published by Atari, citing 'online matchmaking' and 'a streamlined point-based unlock and upgrade system'. It contains no targeting, lock-on or camera description, so the mechanics below are community-sourced."
  - tier: "Community"
    title: "Steam Community — 'We need a button to cycle locked enemy'"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563675462409508931/"
    date: "2026-12-07 (posted); 2026-12-15 (accessed)"
    text: "Matias: 'I can't choose which enemy I'm fighting, target lock sucks. We just need a button to cycle through enemies, is that too hard to do?' Quibz replies that it is 'the only ick Ive had with the game being a little too true to the age it comes from' — that is, inherited from the 2002 design."
  - tier: "Community"
    title: "Steam Community — 'FIX. THE. GAME.'"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563675462409628690/"
    date: "2026-12-08 (posted); 2026-12-15 (accessed)"
    text: "Matias calls the kaiju lock-on system 'Top priority', asking for clearer target indication, a dedicated target-switch button, and that 'If an enemy Kaiju is locked on, attacks shouldn't be able to miss!' In the replies, strwbz describes a workaround: 'theres a button to turn off the lock-on feature in combat (left trigger) so you can run and turn. you can turn where you're looking with right stick. or the weird keyboard version: JKLI' and adds 'you can adjust the camera a little'."
  - tier: "Community"
    title: "Steam Community — 'SO MUCH BS'"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563675462409513270/"
    date: "2026-12-07 (posted); 2026-12-15 (accessed)"
    text: "Matias reports that 'most punches or kicks doesn't connect even with the garbage lock system, what's the point of being locked to a target when most punches don't hit, they miss by a mile, and most of the times I'm facing the wrong side', and that movement is limited by camera distance. Replies explain arena boundaries ('there's boundaries so you can't just run away and actually have to fight. also the camera would zoom out too much if the map had no bounds') and screen tethering ('Its gameplay strat to tether your opponent with the screen away from powerups')."
  - tier: "Community"
    title: "Steam Community — 'Should a human actually looked this remaster over before shipping?'"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563672718158991473/"
    date: "2026-11-05 (posted); 2026-12-15 (accessed)"
    text: "OP a slow hippie lists among the remaster's problems 'The lack of being able to select which Kaiju you are actually fighting or building you wanna pick up'."
  - tier: "Community"
    title: "Steam Community — 'CONCENTRATE ALL FIRE ON GODZILLA'"
    url: "https://steamcommunity.com/app/4251460/discussions/0/563673525951560569/"
    date: "2026-11-14 (posted); 2026-12-15 (accessed)"
    text: "CoolyCooly (2026-11-14) writes: 'Why is there no invert head movement, nor sensitivity slider? I can hardly hit my intended target without flailing the beam around at warp speed and zeroing in maybe at the last second.' The thread also discusses how military aggro follows whoever destroys the most buildings."
  - tier: "Community"
    title: "Godzilla Melee Wiki — Controls page"
    url: "https://godzilladestroyallmonsters.wiki/guides/controls/"
    date: "2026-08-30 (last updated); 2026-12-15 (accessed)"
    text: "A pre-launch control mapping that states 'Pipeworks has not posted a final control card for every 2026 SKU' and is translated from the 2002 layout. It maps right stick / mouse to 'Aim head / beam' and L2 / LT / ZL / Left Ctrl to 'Crouch / run', and does not list a lock-on toggle or target-cycle input. Because it predates launch, it may not match the shipped defaults."
  - tier: "Community"
    title: "Wikizilla — 'Godzilla: Destroy All Monsters Melee' (2002 original gameplay)"
    url: "https://wikizilla.org/wiki/Godzilla:_Destroy_All_Monsters_Melee"
    date: "2026-12-15 (accessed)"
    text: "Documents the 2002 original: 'Your monster automatically faces the nearest monster opponent, so all movement is in relation to your enemy's location'; the L run button 'makes your monster move without regard to the location of your enemy'; C Stick 'Move monster's head (manually aim beam weapon)'; and 'Most of the time, the beam automatically targets the nearest enemy, but you can switch the aim with the C Stick, and can auto-aim aim at airborne enemies while holding down the R button.' Used here as the design baseline; exact remaster parity is not officially confirmed."
  - tier: "Editorial"
    text: "The practical checklist, the diagnosis of why hits whiff, and the distinction between confirmed and community-reported behaviour are ours, built from the sources above. No frame data or hidden numeric values are claimed."
---

## Why Do Your Attacks Miss in Godzilla Melee Remastered?

If your hits keep whiffing in *Godzilla: Destroy All Monsters Melee Remastered*, the targeting is working as the series inherited it rather than as a modern arena fighter. Your kaiju **turns automatically toward the nearest opponent**, and there is **no confirmed button to cycle targets**. Most misses come from facing, range and camera positioning — not from a broken hitbox.

## What Lock-On Actually Does Here

The 2002 original is the clearest baseline. Wikizilla documents that your monster automatically faces the nearest opponent, so movement is relative to that enemy, and the run button moves you without regard to enemy position. Beams usually auto-target the nearest enemy, with the C Stick moving the head to fine-tune aim; holding jump while firing auto-targets airborne enemies.

The remaster's community control maps keep the same grammar: right stick aims the head and beam, and a trigger crouches or runs. Neither the PlayStation Blog fighter guide nor the Atari launch release describes any new lock-on, target-switch or camera system.

## Is There a Button to Switch Targets?

No source confirms a target-cycle button. In the Steam thread "We need a button to cycle locked enemy", the poster says he cannot choose which enemy he is fighting and asks for a cycle input; a reply agrees it is his only real annoyance and calls the game "a little too true to the age it comes from". In "FIX. THE. GAME." the same player makes the lock-on system his top priority, asking for clearer target indication and a dedicated switch button.

In a 1v1 match, auto-facing toward the only enemy usually works. In free-for-all, team or multi-kaiju fights, expect the game to choose for you; positioning and timing become how you pick who you hit. The [stages guide](/guides/stages-guide) covers the arenas that help or hurt this.

## How Do You Turn Lock-On Off?

The most useful community workaround is **[Unconfirmed]**. In "FIX. THE. GAME.", player strwbz writes that "theres a button to turn off the lock-on feature in combat (left trigger) so you can run and turn", that you can turn where you are looking with the right stick, and that the keyboard equivalent is "JKLI". He also says you can adjust the camera a little.

There is a conflict worth knowing: the pre-launch Godzilla Melee Wiki controls page — which notes Pipeworks had not published final glyphs — maps left trigger (L2/LT) to crouch/run and right stick to head aim, and lists no lock-on toggle. That wiki was last updated in August 2026, so it may be outdated. Check Settings → Controls on your platform; if turning lock-on off lets you run and turn freely, you have the described workaround.

## Lock-On and Camera Claims: Confirmed vs. Reported

| Claim | Status | Source | What to do with it |
|---|---|---|---|
| Kaiju auto-faces the nearest opponent | Documented for the 2002 original; remaster reports consistent | Wikizilla; Steam complaints about facing the wrong side | Treat auto-facing as the baseline and correct with movement |
| Target-cycle button | Not found | Players request one; no control map lists it | Pick targets by positioning instead of waiting for an input |
| Left trigger turns off lock-on in combat | [Unconfirmed] community report | strwbz's Steam reply; pre-launch wiki maps L2/LT to crouch/run | Test it in the in-game control settings |
| Right stick turns the kaiju and aims the head | Community-documented | strwbz reply; Godzilla Melee Wiki; 2002 C-stick precedent | Use small nudges rather than long holds |
| Movement is limited by camera distance | Player report with a design explanation | "SO MUCH BS" OP and replies | Move toward pickups early; expect the camera to keep the pair framed |
| Power-ups vanish after a short time | Community consensus; roughly nine seconds claimed | Reply in "FIX. THE. GAME."; OP notes there is no clear timer | Treat pickups as timed and grab them when ready to use them |
| Beam aim lacks sensitivity or invert options | Player report | CoolyCooly in "CONCENTRATE ALL FIRE ON GODZILLA" | Use short taps and small right-stick corrections |

## Why Do Punches and Kicks Still Whiff When Locked On?

Three causes explain most complaints, and only one is about the lock itself.

1. **Facing and turn timing.** Auto-facing points at the nearest enemy but does not rotate instantly. Attacks started mid-turn, or while an opponent crosses behind you, can swing the wrong way. Anguirus is the official extreme: the PlayStation fighter guide says its block is slow "due to its turning animation". Slow-turners should begin turning earlier or use the lock-off run to reposition.
2. **Attack reach.** Whiffing "by a mile" is often a spacing problem. Long wind-up kicks and fierce attacks have their own ranges; if the opponent is drifting or airborne, the swing comes up short. See the [combat mechanics guide](/guides/combat-mechanics-guide) and the [controls guide](/guides/controls-guide).
3. **Multiple bodies on screen.** With extra opponents or military units, auto-facing can target the wrong body. Players also report no way to choose which kaiju they are fighting or which building they pick up. Stop mashing and move until the facing settles on the target you want.

These are Steam community reports, not an official frame-by-frame explanation; no frame data or target-selection rules have been published.

## How Does the Camera Affect Movement and Power-Ups?

Players consistently describe the same arena behaviour: you cannot run beyond a certain distance from your opponent, and power-ups sometimes vanish or seem unreachable. Replies in "SO MUCH BS" give the design logic — arena boundaries stop you simply running away, the camera would zoom out too much on an unbounded map, and tethering the opponent away from power-ups is treated as a tactic.

So the camera is not free-look: do not expect to outrun a beam or thrown building by running to the edge. Power-ups are temporary; a reply in "FIX. THE. GAME." says about nine seconds after pickup, though the game shows no clear timer, so treat that number as [Community]. If a pickup disappears, an opponent or the CPU may have taken it; reposition instead of chasing it.

## How Do You Aim Beams With the Right Stick?

The right stick controls your kaiju's head. Several players say beam movement feels too fast and cannot be inverted or given a sensitivity slider. The counter is to make small corrections, charge while already roughly aimed, and release when the target is in front of you rather than whipping the head around after charging.

The 2002 original gave beams automatic help: most auto-targeted the nearest enemy, and holding jump let the beam auto-target airborne foes. Remaster parity is not officially confirmed, so test it in a local match. Remember that beam charge and flight share the energy bar — the [combat mechanics guide](/guides/combat-mechanics-guide) explains why a wild aim sweep costs you later.

## A Practical Targeting Checklist

1. **Let the turn finish.** After moving, wait for the kaiju to face the target before pressing attack.
2. **Test the lock-off input.** Try the community-reported left-trigger lock-off in a local match; if it works on your platform, use it to run past and re-establish facing.
3. **Nudge the right stick, do not hold it.** Short corrections keep the beam near the target.
4. **Grab power-ups early.** They are temporary and the camera keeps you near the fight.
5. **In multi-kaiju fights, move first.** With no confirmed target switch, repositioning is your target selection.
6. **Test in a local CPU match.** It is the cheapest way to separate inherited 2002 behaviour from any remaster changes.

If you are still learning the basics, the [beginner guide](/guides/beginner-guide) covers starter monsters and energy discipline, and the [FAQ](/guides/faq-content) answers platform and mode questions. For the full input map, read the [controls guide](/guides/controls-guide).
