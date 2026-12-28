---
title: "Motocross The Game Settings Guide: Controls After Dec 17"
description: "Motocross The Game settings guide: every new control option from the December 17 physics update, how presets work, and how to retune steering."
category: "Controls & Settings"
version: "Build of December 17, 2026"
updated: "2026-12-28"
date: "2026-12-28"
keywords:
  - motocross the game settings guide
  - motocross the game gameplay settings
  - motocross the game controls
  - motocross the game controller settings
  - motocross the game deadzone
  - motocross the game sensitivity
  - motocross the game gain
  - motocross the game lean angle mode
related:
  - how-to-play-beginner-guide
  - major-physics-update
  - how-to-whip
  - system-requirements
  - early-access-price-and-platforms-faq
  - roadmap-and-pit-board
sources:
  - tier: "Official"
    title: "Steam News — Major Physics Update Now Available (December 17, 2026): settings section"
    url: "https://steamcommunity.com/app/3188660/eventcomments/202262643144130888"
    date: "2026-12-17 (published); 2026-12-28 (re-read via Steam News API)"
    text: "The steering settings have been retuned: a value between -5 and 5 in Gain or Sensitivity does not mean the same as on the previous build, so you will have to adjust your settings. New settings: Flick Speed (softly limits very large stick movements; set to 5 to disable), Lean Angle Mode (100 = Angle Mode: the stick position sets the target lean angle / 0 = Speed Mode: the stick sets how fast the target angle changes), In Air Steer Speed (how fast the handlebars move in the air), Invert in air. Tip: use Sensitivity to set how fast the bike leans, and Lean Angle Mode to set how fast it returns to the center. 3 presets: Beginner, Intermediate and Pro. Rider: Forward/Backward Sensitivity, Lateral Sensitivity, Deadzone. Brakes: Combined Brake Ratio (how much rear brake is used when you press the front brake). Landing Assist in Settings Menu > Gameplay tab > Riding Aids (on by default in the Beginner preset)."
  - tier: "Official"
    title: "Steam News — Get Ready: A Major Physics Update Is Coming (December 16, 2026)"
    url: "https://steamcommunity.com/app/3188660/eventcomments/693154906269286904"
    date: "2026-12-16 (published); 2026-12-28 (re-read via Steam News API)"
    text: "Existing settings have been rescaled. A value of -5 before the update is not the same -5 after the update. Half steps are now available for some settings. Base settings have been adjusted, with three presets: Beginner, Intermediate and Pro. On your first launch after the update, choose one of the three presets. It replaces your current settings. You can change your default preset at any time in the Settings Menu > Gameplay tab. From the same tab, customise it as you wish… including the new settings."
  - tier: "Official"
    title: "Steam News — Early Access Week 1 Patch (November 21, 2026): pre-update beginner preset values"
    url: "https://store.steampowered.com/news/app/3188660"
    date: "2026-11-21 (published); 2026-12-28 (re-read via Steam News API)"
    text: "New splash screen at launch, offering a beginner preset. It enables all riding aids with the following settings: Gain: -4, Sensitivity: -5, Linearity: -1, Deadzone: 10. Menu inputs that did not work correctly with some devices have been fixed."
  - tier: "Official"
    title: "Steam store page — Motocross The Game (controller categories, assists, camera)"
    url: "https://store.steampowered.com/app/3188660/Motocross_The_Game/"
    date: "2026-12-28"
    text: "Categories: Single-player, Multi-player, PvP, Online PvP, Cross-Platform Multiplayer, Gamepad Recommended, Partial Controller Support. A full set of adjustable rider assists lets you learn weight transfer, throttle and clutch control at your own pace. Turn them down one by one."
  - tier: "Official"
    title: "Steam News — End of July Development Update (August 4, 2026): camera settings"
    url: "https://store.steampowered.com/news/app/3188660"
    date: "2026-08-04 (published); 2026-12-28 (re-read via Steam News API)"
    text: "Camera Improvements: we've added much more flexibility to both first and third-person cameras. Players can now adjust: Field of View (FOV), Camera distance, Camera height, several additional parameters."
  - tier: "Community"
    title: "Steam Community discussion — 'EZ mode settings'"
    url: "https://steamcommunity.com/app/3188660/discussions/0/562547980721298573/"
    date: "2026-11-18 (posted); 2026-12-28 (accessed)"
    text: "Player workaround: Controller Settings > Edit Layout > Joysticks > Left Joystick > gear > Set Horizontal 49%, Set Vertical 49% (50 and you crash on my setup). This prevents me from slow turn flopping. Also bind your clutch to your gear shifts."
  - tier: "Community"
    title: "Steam Community discussion — 'How can I map multiple controllers to inputs'"
    url: "https://steamcommunity.com/app/3188660/discussions/0/362141141430421220/"
    date: "2026-12-26 (posted); 2026-12-28 (accessed)"
    text: "Player asks whether the game plans custom controller options for mapping several controllers to throttle, steering and rider lean, rather than using x360ce."
  - tier: "Community"
    title: "Steam Community review — 17.3 hrs, Recommended (November 17, 2026)"
    url: "https://steamcommunity.com/app/3188660/reviews/?browsefilter=toprated&p=1"
    date: "2026-11-17 (posted); 2026-12-28 (accessed)"
    text: "The game definitely has a steep learning curve… Once you start getting a feel for the physics and controls, it's really satisfying."
  - tier: "Editorial"
    title: "Editorial notes — this site"
    date: "2026-12-28"
    text: "The suggested retune order and what each setting affects are our reading of the official descriptions. Values the announcement does not publish (preset numbers, exact slider ranges) are marked unconfirmed."
---

# Motocross The Game Settings Guide: Controls After the December 17 Retune

The December 17, 2026 physics update **rescaled the steering settings**, so -5 in Gain or Sensitivity no longer means what it did on the previous build. The game now gives you **three presets** (Beginner, Intermediate, Pro) and new options such as Flick Speed and Lean Angle Mode. This guide explains each option and how to retune.

## What changed with the December 17 settings retune?

The official announcement is blunt: **"The steering settings have been retuned: a value between -5 and 5 in 'Gain' or 'Sensitivity' does not mean the same as on the previous build, so you will have to adjust your settings."** The lead-up post added more detail: existing settings were **rescaled**, **half steps** are now available for some settings, base settings were adjusted, and there are **more settings to adjust yourself**.

| What changed | Detail from the official announcement | Practical effect |
|---|---|---|
| Gain and Sensitivity scale | Values from -5 to 5 are on a new scale | Old notes or guides are not valid starting points |
| Half steps | Available for some settings | Fine-tuning is possible between whole numbers |
| Presets | Beginner, Intermediate, Pro | First launch after the update asks you to pick one; it replaces your settings |
| More settings | Flick Speed, Lean Angle Mode, In Air Steer Speed, Invert in air, two Rider sensitivities, Combined Brake Ratio, Landing Assist | You can tune separate parts of the control model |
| Where to change them | Settings Menu > Gameplay tab (preset), Gameplay tab > Riding Aids (Landing Assist) | One place for the whole control setup |

Because the update replaced your settings with a preset on first launch, the December 16 post says to note down your current settings first if you want a starting point — but it also warns that they "will not give the same result as before the update".

## What are the three presets?

Presets are starting points that set the base values for the whole control model. On first launch after the update the game asks you to choose one, and the choice "replaces your current settings". You can change the default preset at any time in **Settings Menu > Gameplay tab**, then customise from there.

| Preset | Intended rider | What the official text says |
|---|---|---|
| Beginner | New to motocross sims | Landing Assist "is on by default in the Beginner preset"; earlier Week 1 splash applied all riding aids via a dedicated beginner preset |
| Intermediate | Comfortable with clean laps | Listed as a preset; values not published in the announcement |
| Pro | Experienced sim rider | Listed as a preset; values not published in the announcement |

The Week 1 patch (before the retune) listed the old beginner preset as **Gain -4, Sensitivity -5, Linearity -1, Deadzone 10**. It is useful context for what the interface looks like — you will see Gain, Sensitivity, Linearity and Deadzone settings — but those numbers belong to the old scale.

## What does each new setting do?

The December 17 notes group the new options by the part of the bike they affect: steering, rider, brakes and landing. The table below quotes the official description where one is given.

| Setting | Group | Official description | How to use it |
|---|---|---|---|
| Gain | Steering | Range -5 to 5; rescaled | Retune from the preset base |
| Sensitivity | Steering | Rescaled; "use Sensitivity to set how fast the bike leans" | How quickly the bike leans for a given stick movement |
| Linearity | Steering | Present since Week 1 (old beginner preset value -1) | Included in the rescale; its exact meaning is not defined in the announcement [Unconfirmed] |
| Flick Speed | Steering | "softly limits very large stick movements to avoid overreaction. Set it to 5 (maximum) to disable it" | Lower values to stop accidental full-stick inputs; 5 = off |
| Lean Angle Mode | Steering | "100 = Angle Mode: the stick position sets the target lean angle / 0 = Speed Mode: the stick sets how fast the target angle changes" | Mix between the two modes along the 0–100 scale |
| In Air Steer Speed | Steering | "how fast the handlebars move in the air" | Lower if you over-rotate jumps |
| Invert in air | Steering | "whether the steering is inverted in the air" | Prefer reversed in-air steering |
| Forward/Backward Sensitivity | Rider | New setting | Rider weight shift fore and aft |
| Lateral Sensitivity | Rider | New setting | Side-to-side rider movement |
| Deadzone | Rider | New setting (old scale value 10) | Stick dead zone; raise if your stick drifts |
| Combined Brake Ratio | Brakes | "how much rear brake is used when you press the front brake" | Front/rear brake blend |
| Landing Assist | Landings | "takes control of the steering, the rider and the throttle/brake mid-air… A clear indicator shows when it is active." Settings > Gameplay tab > Riding Aids | On in the Beginner preset |

The official tip for the steering trio is worth memorising: **"use Sensitivity to set how fast the bike leans, and Lean Angle Mode to set how fast it returns to the center."** In other words, Sensitivity changes the speed of leaning and the mode value changes how the stick position maps to a target angle.

## What does Lean Angle Mode (100 vs 0) actually change?

Lean Angle Mode is the most unusual of the new settings. At **100**, the mode is **Angle Mode**: the stick position sets the target lean angle, so pushing the stick halfway sets a halfway lean. At **0**, the mode is **Speed Mode**: the stick sets how quickly the target angle changes, as in many older sims. Any value between 0 and 100 is a blend along the scale.

| Mode | Stick input means | Feels like | Suits |
|---|---|---|---|
| Angle Mode (100) | "this is the lean angle I want" | Position-based | Newcomers |
| Speed Mode (0) | "lean at this rate now" | Rate-based, requires active centring | Players used to rate-based steering |
| Between 0 and 100 | Blend of both | A mix | After you understand both ends |

The official tip ties the return-to-centre behaviour to the same control: **"Lean Angle Mode to set how fast it returns to the center"**. If the bike feels like it stays leaned after you release the stick, adjust Lean Angle Mode first as the tip suggests.

## How should you retune after the update?

Retuning is a loop, not a single session. Because old values are invalid, start from a preset and change one thing at a time.

1. **Pick the preset closest to your level.** Beginner, Intermediate or Pro.
2. **Write down the preset values.** The December 16 post suggests noting your current settings as a starting point.
3. **Change one setting at a time.** Use half steps for small corrections.
4. **Test on one track for a full session.** Both posts ask players to "play a few hours before sharing your impressions".
5. **Take notes after each change.**

| Symptom | First setting to check | Then check |
|---|---|---|
| Bike leans too fast or twitchy | Sensitivity | Gain |
| You accidentally push the stick too far | Flick Speed (lower to cap large movements) | Deadzone |
| Bike does not return to centre quickly | Lean Angle Mode | Sensitivity |
| You lose control in the air | In Air Steer Speed | Invert in air, Landing Assist |
| Landing often ends in a crash | Landing Assist (on) | In Air Steer Speed |

## What about camera settings and controller features?

Camera controls were added in the July development update: **Field of View (FOV), Camera distance, Camera height** and "several additional parameters" for first- and third-person cameras. Exact per-camera defaults are not published [Unconfirmed].

Steam lists **Gamepad Recommended** and **Partial Controller Support**. Community notes on controllers:

| Player report | Source | What it suggests |
|---|---|---|
| "Left Joystick > Set Horizontal 49%, Set Vertical 49%" reported to prevent "slow turn flopping" | Steam discussion, Nov 18 | Capping stick range via Steam Input in the pre-update build |
| Asks about "custom controller options" for several controllers mapped to throttle, steering, rider lean | Steam discussion, Dec 26 | Multi-device mapping is not documented [Unconfirmed] |
| Wants "a USB Foot pedal" for rear brake and shifting | Steam discussion, Dec 24 | Players remap inputs to alternative devices; no official device list |

The Week 1 patch fixed "menu inputs that did not work correctly with some devices".

## Common questions from the community

### Why did my settings reset after the update?

Because the update rescaled them. The December 16 post explains: "mixing your old values with the new ones would do more harm than good". The first launch after the update asks you to choose a preset, and that preset "replaces your current settings".

### Can I change the preset later?

Yes. "You can change your default preset at any time in the Settings Menu > Gameplay tab", and you can then customise the available values, including the new settings, from the same tab. Two weeks of Steam threads after the update asked why settings were reset — the retune replaces them with a preset; to restore a custom setup, pick a preset and adjust from there.

### Where is Landing Assist?

**Settings Menu > Gameplay tab > Riding Aids.** The announcement says it "is on by default in the Beginner preset".

### Is there a keyboard layout?

The store page lists Partial Controller Support and does not publish a keyboard layout; a controller is recommended. [Unconfirmed]

## Next steps

If you have not read the basics, start with our [beginner guide](/guides/how-to-play-beginner-guide) and the [MTG Explained tutorial order](/guides/how-to-play-beginner-guide#what-is-the-mtg-explained-tutorial-series). For the physics behind the new options see the [major physics update guide](/guides/major-physics-update); for the air moves the settings support, see [how to whip and scrub](/guides/how-to-whip). If frame rate is the issue, the [system requirements page](/guides/system-requirements) covers DLSS, FSR and Lumen.
