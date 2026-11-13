---
title: "Enshrouded Performance and Settings Guide for 1.0"
description: "What 1.0 changed under the hood, which graphics settings cost the most frame rate, Steam Deck status, and the world sliders that change difficulty properly."
category: "Settings"
version: "1.0.1.2"
updated: "2026-11-14"
date: "2026-11-14"
keywords:
  - "enshrouded steam deck performance"
  - "enshrouded steam deck settings"
  - "enshrouded gameplay settings"
  - "enshrouded 2025 performance"
  - "reddit enshrouded performance"
  - "enshrouded steam deck"
related:
  - enshrouded-beginner-guide
  - enshrouded-multiplayer-guide
  - enshrouded-base-building-flame-altar
  - enshrouded-bosses-hollow-halls
  - enshrouded-skill-tree-builds
sources:
  - tier: "Official"
    title: "Steam announcement — full 1.0 changelog"
    url: "https://store.steampowered.com/news/app/1203620"
    date: "2026-10-14 (published); 2026-11-14 (accessed)"
    text: "1.0 changelog (accessed 2026-11-14): a brick renderer improves distant voxel detail; per-biome lighting, moisture and sky atmosphere were added; HDR is supported with a calibration screen; point-light shadows were reworked; dynamic global illumination was improved; memory use was reduced; shader compilation time was reduced; performance was improved on handhelds, low-end GPUs and Steam Deck; camera inertia, aim assist and HUD visibility settings were added; graphics presets now use automatic GPU detection."
  - tier: "Official"
    title: "Steam announcement — Steam Deck Verified"
    url: "https://store.steampowered.com/news/app/1203620"
    date: "2026-10-23 (published); 2026-11-14 (accessed)"
    text: "Valve marked Enshrouded 1.0 as Steam Deck Verified on 2026-10-23."
  - tier: "Official"
    title: "Official site FAQ — Enshrouded"
    url: "https://enshrouded.com/en-US/faq"
    date: "2026-11-14 (accessed)"
    text: "Official FAQ (accessed 2026-11-14): system requirements are published in a separate support article; GeForce Now is supported."
  - tier: "Community"
    title: "Enshrouded Wiki — World Settings"
    url: "https://enshrouded.wiki.gg/wiki/World_Settings"
    date: "2026-11-14 (accessed)"
    text: "Community wiki (accessed 2026-11-14): five presets — Relaxed, Default, Hard, Survival and Custom. Sliders include enemy damage 25–500%, boss damage 20–500%, enemy health 25–400%, boss health 20–400%, enemy stamina 50–200% and enemy perception 50–200%. Toggles include pacify enemies; simultaneous enemy attacks has Easy, Default, Hard and Very Hard options; enemy amount has Few, Normal, More and Many; player health, mana and stamina sliders run 25–400%."
---

# Enshrouded Performance and Settings Guide for 1.0

Enshrouded 1.0 is a better-performing game than the early-access build, and the changelog says so in specific terms: reduced memory use, faster shader compilation, a new brick renderer for distant voxel detail, and improved performance on handhelds and low-end GPUs. This guide covers what changed, which settings matter, the Steam Deck situation, and the world sliders that actually change the game.

## What 1.0 changed under the hood

Four technical changes are worth understanding because they explain the settings menu:

**The brick renderer.** Voxel worlds are expensive to draw at distance because every block is geometry. The brick renderer groups distant voxel detail into coarser units, which is why the horizon looks better and runs faster at the same time.

**Per-biome lighting and atmosphere.** Each biome now has its own lighting, moisture and sky atmosphere. That is a visual upgrade, but it also means performance varies by region: a lush Revelwood scene and a bare Kindlewastes scene do not cost the same.

**Point-light shadows and global illumination.** Both were reworked. Point lights are the expensive ones — every torch, campfire and lantern is a light source — so this change affects bases most.

**Shader compilation.** Compilation time was reduced, which addresses the stutter-at-first-launch problem that made early-access sessions feel broken for the first few minutes.

## Which settings cost the most

We do not have official per-setting benchmarks, so this ranking is based on how the engine works rather than on measured frame times. Treat it as a diagnostic order, not a benchmark table.

| Setting | Cost | Why |
|---|---|---|
| Shadows, especially point-light shadows | High | Every light casts; bases with many torches are worst |
| Global illumination | High | Dynamic GI recomputes as the world changes |
| View distance / voxel detail | High | More geometry on screen |
| Volumetric fog and atmosphere | Medium | Per-pixel work across the screen |
| HDR | Medium | Not a frame-rate cost so much as a brightness-tuning cost |
| Anti-aliasing | Medium | Depends on the method |
| Textures and models | Low to medium | Mostly VRAM, not frame time |
| HUD and UI | Negligible | Flat overlays |

If you need frame rate, lower shadows first, then global illumination, then view distance. Lowering textures rarely helps frame rate and mostly makes the game look worse.

## HDR and the calibration screen

1.0 added HDR support with a calibration screen. The screen exists because HDR without calibration looks washed out on most monitors. Use the in-game calibration rather than your monitor's preset; the game knows what it is rendering.

HDR is not a performance setting. If your display handles it well, enable it; if the calibration screen produces an image you cannot make look right, disable it and move on. A correctly tuned SDR image beats a badly tuned HDR one.

## Steam Deck: Verified, with caveats

Valve marked Enshrouded 1.0 Steam Deck Verified on 23 October 2026, and the changelog explicitly lists handheld performance improvements. That combination is about as strong a signal as a Steam Deck owner gets.

Two caveats are worth stating:

- **Verified is a compatibility rating, not a frame-rate promise.** It means the game runs, controls work and text is readable. It does not mean a locked 60.
- **The changelog says "improved", not "target".** No official frame-rate figure for the Deck has been published in the sources we checked.

For Deck settings, the general order applies: lower shadows, lower global illumination, keep textures high enough that the world reads, and accept a lower view distance. The game's automatic GPU detection should pick a reasonable preset as a starting point.

## Camera, aim assist and HUD

Three new settings in 1.0 are accessibility and comfort options rather than performance options:

- **Camera inertia** controls how much the camera drifts when you stop moving it. If first-person movement makes you queasy, lower it.
- **Aim assist** has separate settings for ranged weapons, which matters more than it sounds on a controller.
- **HUD visibility** lets you hide elements of the interface. Good for screenshots, better for immersion.

These are the settings to change first if the game feels wrong rather than slow. Most "the controls are bad" complaints are camera inertia and aim assist set to defaults that do not match the player.

## World settings are the real difficulty menu

Enshrouded separates difficulty into presets and sliders. The presets are Relaxed, Default, Hard, Survival and Custom. Custom exposes the numbers, and the community wiki lists the ranges:

| Slider | Range |
|---|---|
| Enemy damage | 25–500% |
| Boss damage | 20–500% |
| Enemy health | 25–400% |
| Boss health | 20–400% |
| Enemy stamina | 50–200% |
| Enemy perception | 50–200% |
| Player health | 25–400% |
| Player mana | 25–400% |
| Player stamina | 25–400% |

There are also toggles and discrete options: pacify enemies, simultaneous enemy attacks (Easy, Default, Hard, Very Hard) and enemy amount (Few, Normal, More, Many). The 1.0 changelog adds an **Automatic** enemy-amount option that scales spawns with the nearby party size, which the [multiplayer guide](/guides/enshrouded-multiplayer-guide) covers.

The important point is that these are world settings, not character settings. Changing them changes the world for everyone in a co-op session, and the game lets you edit a world from the selection screen. If you are stuck on a boss, lowering boss health by 25% is a legitimate option that the game exposes on purpose.

## Test one setting at a time

The reason settings guides disagree is that hardware differs more than engines do. A reliable five-minute test is worth more than any list:

1. Stand somewhere dense — a built-up base or a forest — not in an empty field.
2. Note the frame rate with your current preset.
3. Change exactly one setting, then walk the same route again.
4. Keep the change only if the frame rate moved enough to notice.
5. Record what you kept; the next session starts from a known state.

The mistake is changing five settings at once, then not knowing which one helped. It is also worth distinguishing frame rate from smoothness: a lower average with stable frame times feels better than a higher average that hitches whenever a new area loads. If the game stutters only on first entry to a region, that is shader compilation, and it settles after the cache warms.

## What we could not verify

System requirements are published in a separate support article according to the official FAQ. That article returned a Cloudflare challenge when we tried to read it, so this guide does not quote minimum or recommended specs. Check the store page or the support article directly before buying for a specific machine. GeForce Now is supported according to the FAQ, which is a reasonable fallback for underpowered hardware.

We also could not benchmark settings on this machine, so the cost ranking above is structural rather than measured. If you want numbers, measure on your own hardware with the in-game frame counter; a five-minute test beats any table.

## A settings routine that takes five minutes

1. Start with the automatically detected preset.
2. Turn off HDR if the calibration screen will not cooperate.
3. Lower shadows one step and note the frame rate.
4. Lower global illumination one step and note the frame rate.
5. Adjust view distance last; it changes how the world reads more than any other setting.
6. Set camera inertia and aim assist to taste.
7. Only then tune the world sliders, and only if difficulty is the actual problem.

The order matters because graphics settings and difficulty settings solve different complaints. A game that runs badly is not a game that is too hard, and lowering enemy health will not fix stutter.

## Where to go next

If the game runs well and you are dying anyway, the [beginner guide](/guides/enshrouded-beginner-guide) covers the survival loop and the [boss guide](/guides/enshrouded-bosses-hollow-halls) covers the fights. If you are building a large base and the frame rate drops when you walk into it, the point-light changes are the reason; the [base building guide](/guides/enshrouded-base-building-flame-altar) covers how lighting and comfort interact.
