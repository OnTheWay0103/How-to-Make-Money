---
title: 'Casualties: Unknown Console Commands and Cheat Codes'
description: 'There are no redeemable codes in Casualties: Unknown, but the game has a debug console. Full command list, arguments, and what each cheat actually does.'
keywords: ['casualties unknown codes', 'casualties unknown cheat codes', 'casualties unknown commands', 'casualties unknown wiki commands', 'casualties unknown game commands', 'console commands']
category: Reference
version: '7.0.1'
updated: '2026-11-01'
related:
  - beginner-guide
  - medical-and-injury-guide
  - moodles-and-health-panel-guide
  - layers-and-endings-guide
sources:
  - tier: "Official"
    text: "Steam store page (appid 4576490, checked 2026-11-01) — buy-to-play action adventure simulation, Single-player and Family Sharing categories, no in-game purchase category"
  - tier: "Official"
    text: "Steam announcement '7.0 Demo Update' (2026-06-04) — floodfill command added, improved starterkit command, craftable geiger counter"
  - tier: "Official"
    text: "Steam announcement '6.1 Demo Patch Notes' (2026-04-23) — nukeplayerprefs command added"
  - tier: "Community"
    text: "scavprototype.wiki.gg 'Commands' (checked 2026-11-01) — console opened with the backtick key, full command list with arguments"
---

# Casualties: Unknown Console Commands and Cheat Codes

There are no redeemable codes in Casualties: Unknown. It is a $22.99 buy-to-play game with no microtransactions, so there is no code field to enter and nothing to redeem. What the game does have is a debug console, opened with the backtick key, and that console is what players usually mean by cheat codes.

This page covers the console as it exists in demo build 7.0.1. Every command below comes from the community wiki's command reference, which tracks the build the demo ships. The full release may change or remove any of it; treat console behaviour as `[Unconfirmed]` for the 9 November build.

## Does Casualties: Unknown have promo codes?

No. The Steam store page lists the game as a paid action, adventure and simulation title with the Single-player and Family Sharing categories. There is no in-game purchase category, no currency, and no login or account system attached to the game. A code page would have nothing to list.

That matters for search results, because `casualties unknown codes` returns military casualty status-code PDFs rather than anything about the game. If you arrived here looking for a free key, the honest answer is that none exist. If you arrived looking for a way to test builds, spawn items or skip survival pressure, the console does that.

## How do you open the console?

Press the backtick key — the key above Tab, usually shared with the tilde character — during a run. A text field appears. Type `help` to print the command list, then type a command and press Enter.

Arguments that are not supplied fall back to their defaults. Commands that take a `position` argument accept four forms:

| Position value | What it means |
|---|---|
| `cursor` | Where your mouse cursor is pointing |
| `player` | The player's current position |
| `random` | A random point inside the current layer |
| `x, y` | Explicit world coordinates |

The demo's console is a developer tool rather than a curated cheat menu. Some commands are safe, some can corrupt a run, and the wiki warns that editing save files to reach undeveloped layers can crash the build. Back up a save before you experiment.

## Which player commands exist?

These affect your body, position and skills. They are the closest thing the game has to god mode, although there is no single `godmode` command in the reference.

| Command | Effect |
|---|---|
| `heal` | Resets the medical state. Does not undo amputations, neural booster use or Hollow |
| `coagulate` | Sets bleeding on every limb to zero; no effect on internal bleeding |
| `kill` | Sets brain integrity to zero |
| `amputate <limb>` | Instantly removes the named limb, with the usual side effects |
| `tp <position>` | Teleports the player |
| `noclip` | Disables collision and gravity; move freely in any direction |
| `setbodyfield <field> <value>` | Writes a body status field directly |
| `setlimbfield <limb> <field> <value>` | Writes a limb status field directly |
| `addxp <type> <amount>` | Adds experience to Strength, Resilience or Intelligence |
| `resetskills` | Clears skill progress |

`heal` is the one to remember. It is not a full reset: amputations and neural booster history persist, so a run that has already lost a limb cannot be restored to factory condition. The two field commands are the precise option, but they require knowing the internal field names, which the wiki keeps on a separate list of body and limb statuses.

## Which item and spawn commands exist?

These commands create objects, liquids and loot. They are useful for testing a recipe you cannot yet craft, or for checking whether an item exists in the current build.

| Command | Effect |
|---|---|
| `spawn <id> [position] [condition] [amount]` | Spawns an item, enemy or building; invalid IDs are auto-corrected |
| `spawncategory <id> [position]` | Spawns an entire loot pool with zero gravity |
| `addliquid <id> <amount>` | Fills the held liquid container with the given volume in millilitres |
| `starterkit` | Drops a semi-random starting kit into your inventory |
| `locate <id> [index]` | Moves the player to the named object in the layer |
| `plushies` | Spawns all 15 plushie types in a line at the player |
| `explode [position] [arguments]` | Creates a customisable explosion with damage, bleed, fracture and shrapnel options |

`starterkit` is more specific than it sounds. The wiki lists its contents as five containers or bags, five medical items, four drugs, three utility items, two food items, two water items and one random tool. That is enough to survive a layer without touching a crate, which makes it the fastest way to test a mechanic.

`explode` takes a long argument list — muscle damage, skin damage, fracture chance, dislocation chance, disfigurement chance, bleed range, structural damage, radius, velocity and shrapnel chance. It is a debugging tool for injury testing, not a weapon you can aim.

## Which game and world commands exist?

| Command | Effect |
|---|---|
| `skiplayer <index>` | Skips to a layer index |
| `unchipped <bool>` | Turns Unchipped mode on or off mid-run |
| `timescale <float>` | Changes game speed |
| `framerate <int>` | Caps the framerate |
| `pixelate <bool>` | Toggles the pixelated rendering filter |
| `fullbright` | Removes darkness |
| `volume <float>` | Sets game volume |
| `music <action> <time>` | Controls music playback |
| `playsound <id>` | Plays a sound by ID |
| `talk <text>` | Makes the player say a line |
| `saveandquit` | Saves and exits |
| `bind <action> <keycode> <action>` | Rebinds an action |

`unchipped` is worth singling out. Unchipped is the challenge mode that removes the health chip and hides most body information; it is also implied to matter for the better endings. The command lets you see the mode without committing a fresh run to it. The [moodles and health panel guide](/guides/moodles-and-health-panel-guide) explains what disappears when it is active.

`fullbright` and `pixelate` are quality-of-life toggles rather than cheats. The community wiki recommends turning off pixelation and film grain in the settings for clarity even without the console.

## Which console-management commands exist?

| Command | Effect |
|---|---|
| `help` | Prints the command list |
| `clear` | Clears the console |
| `log <text>` / `copylog` | Writes or copies the console log |
| `echo <bool>` | Toggles command echo |
| `alert <important> <text>` | Shows an alert |
| `repeat <times> <delay> <command>` | Repeats a command |
| `addcustomcommand` / `removecustomcommand` | Creates or removes a macro |
| `setconsoleheight` / `setconsolecolor` | Changes console appearance |
| `openfolder <type>` | Opens a game folder |
| `errorlogging` | Toggles error logging |
| `loglocale` | Prints a locale entry |

The `addcustomcommand` pair is how the community builds macros. `repeat` is useful for stress-testing a system: repeating a spawn command a few hundred times is a faster way to find a crash than playing normally.

## Do console commands disable achievements?

`[Unconfirmed]`. The 40 achievements announced for launch are handled by Steam, and the developer has not published a statement on whether console use flags a save or blocks achievement unlocks. The demo has no achievement list to test against.

If you care about a clean achievement run, keep console experiments in a separate save. The community wiki already warns that save editing can crash later layers, so this is not a risk-free sandbox.

## Will the console exist in the 1.0 release?

`[Unconfirmed]`. The console is present in the demo and Itch builds, and official patch notes reference console commands directly — the 7.0 notes mention a new `floodfill` command and an improved `starterkit`, and the 6.1 notes add `nukeplayerprefs`. That is evidence the tool is maintained, not proof it ships enabled on 9 November.

The safer assumption is that the console will exist for debugging and may be gated, reduced or left as-is. Check after launch before relying on any command listed here.

## Are there other ways to cheat?

Two exist outside the console.

The first is the demo itself. It is free, covers five of the eleven layers, and can be installed without buying the game. If you only want to test whether the injury system is for you, the demo is the cheapest route, and the [FAQ page](/faq) covers what it includes.

The second is modding. The largest mod is a community multiplayer project, which is not a cheat but does change how a run works. It is covered in the [multiplayer and co-op guide](/guides/multiplayer-and-coop-guide). Smaller mods exist on Nexus Mods, but most are cosmetic or quality-of-life, and none of them are official.

If you are still learning the survival loop, start with the [beginner guide](/guides/beginner-guide) instead. Commands are a good way to inspect a system; they are a bad way to learn one.
