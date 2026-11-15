---
title: "Electoral Carnage Controls: Keyboard, Gamepad, P2"
description: "Electoral Carnage controls explained: the attack, special, unique and jump layout, gamepad and keyboard setup, local two-player play, and Steam Deck caveats."
category: "Controls"
version: "Early Access"
updated: "2026-11-16"
date: "2026-11-16"
keywords:
  - "electoral carnage controls"
  - "electoral carnage controls keyboard"
  - "electoral carnage controls pc"
  - "electoral carnage p2 controls"
  - "electoral carnage controller support"
  - "electoral carnage controller not working"
  - "electoral carnage game controls"
related:
  - electoralcarnage-beginner-guide
  - electoralcarnage-multiplayer
  - electoralcarnage-supers
  - electoralcarnage-faq
  - electoralcarnage-characters
sources:
  - tier: "Official"
    title: "Steam store page — Electoral Carnage"
    url: "https://store.steampowered.com/app/3706810/Electoral_Carnage/"
    date: "2026-11-16 (accessed)"
    text: "Steam store page (https://store.steampowered.com/app/3706810/Electoral_Carnage/, accessed 2026-11-16). Store categories include 'Full controller support', 'Keyboard Only Option', 'DualShock Controller Support', 'DualSense Controller Support', 'Shared/Split Screen PvP', 'Online PvP' and 'Remote Play Together'. The page does not publish a default key-binding chart or a gamepad button map."
  - tier: "Official"
    title: "Steam announcement — SPEED UP! Patch 7.17.2025"
    url: "https://store.steampowered.com/news/app/3706810"
    date: "2025-07-17 (published); 2026-11-16 (accessed)"
    text: "Patch notes (https://store.steampowered.com/news/app/3706810, published 2025-07-17, accessed 2026-11-16): Obama's Speed Up is activated with 'Special 2 (right trigger by default)', which is the only default gamepad binding the developer has documented. The same update added turnarounds: 'All characters can now switch the direction of their attacks during a jump by quickly flicking the stick in the opposite direction.'"
  - tier: "Official"
    title: "Steam announcements — Lincoln patch and Rollback update"
    url: "https://store.steampowered.com/news/app/3706810"
    date: "2025-09-01 and 2026-06-20 (published); 2026-11-16 (accessed)"
    text: "Patch notes (https://store.steampowered.com/news/app/3706810, accessed 2026-11-16): the 2025-09-01 update added 'two players playing on the same keyboard', warning that 'a controller is always still recommended (many keyboards can't handle inputs from two players at once)'. The 2026-06-20 update added taunts: 'To activate, press down and super while standing on the ground.'"
  - tier: "Official"
    title: "Steam Deck compatibility data — appid 3706810"
    url: "https://store.steampowered.com/app/3706810/Electoral_Carnage/"
    date: "2026-11-16 (accessed)"
    text: "Valve's Steam Deck compatibility report for appid 3706810 (retrieved 2026-11-16 from Steam's compatibility endpoint): category 2, 'Playable'. Listed caveats: default controller configuration not fully functional; controller glyphs do not match the Deck device; text input does not automatically invoke the keyboard; interface text is legible; default configuration is performant; external controllers are not supported for the primary player. SteamOS items record the same controller and text-input caveats."
  - tier: "Community"
    title: "SteamInputDB — Electoral Carnage controller configs"
    url: "https://www.steaminputdb.com/config/3767982060"
    date: "2026-11-16 (accessed)"
    text: "Community Steam Input configuration (https://www.steaminputdb.com/config/3767982060, accessed 2026-11-16), titled 'Electoral Carnage - Gamepad to Keyboard' by user BrenDid, described as setting 'gamepad buttons to keyboard controls for improved compatibility'. It lists compatibility with Steam Deck, Steam Controller, DualSense/Edge, DualShock 4, Switch Pro/8BitDo and Xbox One/Elite. The same creator has a separate 'Fightpad for gamepad' config. Community workaround, not an official layout."
  - tier: "Community"
    title: "Steam Community guide — Character Info"
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3766854709"
    date: "updated 2026-08-01; 2026-11-16 (accessed)"
    text: "Community transcription of the in-game character info screen (https://steamcommunity.com/sharedfiles/filedetails/?id=3766854709, updated 2026-08-01, accessed 2026-11-16), which documents the game's own notation: A for attack, S for special, U for unique, J for jump, with directional modifiers such as '→+S', '↑+S', '↓+A', 'J+U' and charge inputs written '←↕→+S'. This is the closest public equivalent to an official move-input chart."
---

# Electoral Carnage Controls: Keyboard, Gamepad, P2

Electoral Carnage uses four core buttons — attack, special, unique and jump — plus a super button and a second special layer. Gamepad support is listed as "full", keyboard-only play is supported, and two people can share one keyboard. The exact default keyboard map is not published by the developer, so this guide separates what is officially confirmed from what the community has documented.

## The button model

The game's own character info screen describes moves with a short notation. The community transcription of that screen is the clearest public reference for it:

| Notation | Meaning |
|---|---|
| A | Attack button |
| S | Special button |
| U | Unique button (character-specific mechanic) |
| J | Jump |
| →+S, ↑+S, ↓+A | Direction plus button |
| ←↕→+S | Charge or aim input, released in a direction |
| Special 2 | A second special layer, right trigger by default |

Two more inputs are confirmed outside that notation:

- **Super.** The June 2026 notes describe the taunt as "down and super while standing on the ground", which confirms a dedicated super input exists.
- **Taunt.** Down plus super while grounded. Taunts are cosmetic and spammable, so do not confuse the input with a super cancel.

Everything beyond this — which keyboard key is attack, which pad button is unique, whether the layout is remappable — is not in an official document as of 16 November 2026. Treat any specific default you read elsewhere as [Unconfirmed] unless it comes from the game's own settings screen.

## Keyboard setup

The store lists a "Keyboard Only Option", so the game is playable without a pad. That does not make it the recommended way to play.

The developer's September 2025 notes added two players on one keyboard and immediately warned that "a controller is always still recommended (many keyboards can't handle inputs from two players at once)". That is a hardware limitation, not a game limitation: cheap keyboards use matrix scanning that drops simultaneous key presses, so two players rolling inputs at once can block each other.

If you are playing solo on a keyboard, the practical advice is:

1. Open the control settings in game and read what each action is bound to before your first match.
2. Test the layout in a local match, not online. Input problems look like lag when they are actually missed keys.
3. Avoid binding two actions to neighbouring keys on a membrane keyboard.
4. If a key does nothing, check whether the game distinguishes "special" from "special 2" — Obama's Speed Up sits on the second layer.

If you are playing two players on one keyboard, expect dropped inputs on inexpensive hardware. A pair of controllers is the reliable setup.

## Gamepad setup

The store lists full controller support with specific DualShock and DualSense support, and the community has built Steam Input configurations for the rest. The general setup path on Steam is:

1. Connect the pad before launching the game.
2. In Steam, open the controller settings and confirm Steam Input is enabled for Electoral Carnage.
3. Launch the game and check that only one input device is active. A connected controller plus a keyboard can sometimes both register, which makes menus behave oddly.
4. If the pad is not detected, restart Steam with the controller attached; Steam enumerates pads at client start on some systems.
5. If the default layout does not suit you, apply a community Steam Input config instead of fighting the in-game menu.

Two community configs are documented on SteamInputDB: a "Gamepad to Keyboard" mapping by user BrenDid, which translates pad buttons into keyboard inputs "for improved compatibility", and a separate "Fightpad" config from the same creator. The first is a workaround for pads or setups where the native layout is not working; the second is a fighting-game-oriented layout. Neither is official.

The only default pad binding the developer has confirmed is that Special 2 is on the right trigger. Everything else should be checked in game.

## Player 2: three ways to play locally

| Method | What you need | Notes |
|---|---|---|
| Two controllers | Two pads, one PC | The reliable option; matches the store's split-screen/shared-screen PvP listing |
| One keyboard | Two sets of keys | Officially supported since September 2025, with the key-rollover caveat |
| Remote Play Together | Steam friend, their own pad | Streams the local session; the guest does not need to own the game |

For a second controller, connect it before launching and check that it is assigned to player two in the game's character-select screen. If both pads control player one, Steam is usually treating them as one input device; fix that in Steam's controller settings rather than in game.

The store categorises the game as "Shared/Split Screen PvP". Whether a given mode splits the screen or keeps both fighters on one shared arena is not documented officially; in practice the game is an arena fighter, so expect shared-screen play rather than two separate cameras.

## Steam Deck

Valve marks Electoral Carnage as **Playable** on Steam Deck, not Verified. The compatibility report lists these caveats:

- The default controller configuration is not fully functional.
- Controller glyphs do not match the Deck's controls.
- Text input does not automatically open the on-screen keyboard, so you may need to invoke it manually.
- External controllers are not supported for the primary player.
- Interface text is legible and the default configuration is performant.

In practice, the Deck runs the game but expects you to adjust controls. If you plan to play local multiplayer on a Deck, use the built-in controls for player one and check whether your second pad is recognised before committing to a session. The Deck's own controls plus a Bluetooth pad is the setup most likely to need a community Steam Input config.

## Reading a movelist

Once you know the notation, the in-game character info screen becomes readable. A few examples from the community transcription:

- **Obamuken — S** means the plain special button throws Obama's projectile.
- **Obama Kick — →+S** means forward plus special.
- **Obama Punch — ↑+S** means up plus special.
- **Speed Up — U** means the unique button, with an eight-second cooldown and one chi gauge.
- **Washington's Rifle Shot — ←↕→+S** means a charge input that fires on release and can be aimed.

This is the same format used in the [characters guide](/guides/electoralcarnage-characters), so you can read a character's kit there and then test it in game.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Controller does nothing | Steam Input disabled or pad not enumerated | Enable Steam Input, restart Steam with the pad connected |
| Both pads control player one | Steam grouping both as one device | Reassign in Steam controller settings |
| Player two cannot move | Shared-keyboard rollover | Use two controllers |
| Special 2 does nothing | Wrong layer or unmapped input | Check the control settings; Special 2 is right trigger by default |
| Menu inputs behave strangely | Keyboard and pad both active | Disconnect one input device |
| Deck text entry stalls | On-screen keyboard does not auto-open | Open the keyboard manually |

## Practice the inputs, not the combos

There are no combos in Electoral Carnage, so input practice is about movement and specials. A useful ten-minute routine: walk both directions, jump and fast-fall, throw your special in all four directions, use your unique, then land your super once. Do that with two characters and you will understand the control scheme better than an hour of reading bindings.

The [beginner guide](/guides/electoralcarnage-beginner-guide) explains what to do with those inputs in a match, and the [multiplayer guide](/guides/electoralcarnage-multiplayer) covers online lobbies and Remote Play Together in more detail.
