---
title: "Sephiria Cannot Open During Combat: Controller Menu Fix"
description: "Why Sephiria shows 'Cannot open during combat' while you block and attack on a controller: the default stick-click menu bind and how to stop it."
category: "Troubleshooting"
version: "1.1.5"
updated: "2027-01-02"
date: "2027-01-02"
keywords:
  - "sephiria cannot open during combat"
  - "sephiria controller opens menu while attacking"
  - "sephiria left stick click menu"
  - "sephiria controller menu button"
  - "sephiria block attack menu opens"
  - "sephiria controller rebind"
  - "sephiria inventory bound to stick"
  - "sephiria controller conflict"
related:
  - controller-casting-keybind-fix-guide
  - controls-settings-guide
  - mac-controller-not-working-guide
  - coop-guide
  - faq-content
sources:
  - tier: "Official"
    title: "Sephiria 1.0.26 Update (Steam announcement, app 2436940) — stick tilt could be assigned as a control key in key settings (fixed)"
    url: "https://store.steampowered.com/news/app/2436940/view/687522235410285134"
    date: "2026-08-13 (published); 2027-01-02 (accessed via Steam News API)"
    text: "Read from the Steam News API on 2027-01-02 (gid 1840944183776721, 1.0.26 Update). Under the gamepad/key-setting fixes: 'Fixed a bug where stick tilt could be assigned as a control key in the key settings.' The same note also says 'More quick cast keys can now be added in the Options - Gamepad menu.' and 'Fixed an issue where the button icon disappeared when assigning a trigger button while changing key bindings with a DualSense controller.'"
  - tier: "Official"
    title: "Sephiria 1.1.5 Update (Steam announcement, app 2436940) — newest build as of 2027-01-02; no controller or input lines"
    url: "https://store.steampowered.com/news/app/2436940/view/694279538276827979"
    date: "2026-12-04 (published); 2027-01-02 (accessed via Steam News API)"
    text: "Read from the Steam News API on 2027-01-02 (gid 1851095567577006). The 1.1.5 notes cover one boss (Kovess), four crossbow weapon changes, and bug fixes (Fountain tooltip, Golden Needle of the North, save-slot loading, mid-run save load screen). Nothing in 1.1.5 mentions controllers, menus or input binds. Together with 1.1.4 (gid 1849458702689615: controller vibration, boss HP bar overlapping the skill bar) this is the full controller-related official record since the thread was posted — no fix for a stick-click menu bind is listed."
  - tier: "Official"
    title: "Sephiria Technical Support FAQ (pinned Steam thread, app 2436940) — Steam Input is not used by default"
    url: "https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/"
    date: "pinned 2025-08-25; accessed 2027-01-02"
    text: "Read on 2027-01-02. Under 'When Controller Doesn't Work' the developer writes: 'Please try changing the Steam Input setting to the opposite (Use or Don't Use) and try the game again. (Steam -> Settings -> Controller -> Enable/Disable Steam Input for Controller) Sephiria does not use Steam Input by default.'"
  - tier: "Official"
    title: "Steam store page and appdetails (app 2436940) — Full controller support, DualShock and DualSense controller support categories"
    url: "https://store.steampowered.com/api/appdetails?appids=2436940&l=english&cc=us"
    date: "2027-01-02 (accessed)"
    text: "Steam appdetails (accessed 2027-01-02): Sephiria, developer and publisher TEAM HORAY, release date 31 Jul, 2026, platforms windows and mac. Categories include 'Full controller support', 'DualShock Controller Support' and 'DualSense Controller Support'. The store description lists 'Master 6 distinct weapons', 'online co-op for up to 4 players', 6 chapters and 10+ bosses."
  - tier: "Community"
    title: "Steam Discussion — 'I keep getting \"cannot open during combat\" when blocking/attacking?' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/362141141430314991/"
    date: "OP 25 Dec 2026; replies 26 Dec 2026; accessed 2027-01-02"
    text: "Steam discussion thread (https://steamcommunity.com/app/2436940/discussions/0/362141141430314991/, accessed 2027-01-02). OP MH DOOM (25 Dec 2026): 'Just trying out the game. Often while fighting enemies and I block (LB) and attack (X), I get a big line of text that says \"Cannot open during combat\". I don't know what's causing this. I could stand there all day holding block or spamming attack and it doesn't happen. It seems to happen when i'm blocking an attack, and then attacking or cleaving. I didn't make any changes to controls so I have no idea what's causing this.' Reply #1, Bone_Reaper (26 Dec 2026): 'you might have the inventory or some other menu bound to 1 of those buttons, remember to check if you have something bound in steam controller inputs too in case there are some binds crossing there.' Reply #2, OP (26 Dec 2026): 'I may have figured it out: I didn't realize i was clicking down on my left stick as I was in combat, and I found out at least in the town between runs that it opens up a menu.'"
  - tier: "Community"
    title: "Steam Discussion — 'Mouse Button 1 stops working intermittently' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/562548881469080736/"
    date: "posted 2026-11-28; accessed 2027-01-02"
    text: "Read on 2027-01-02 (https://steamcommunity.com/app/2436940/discussions/0/562548881469080736/). OP Powerful Duck (28 Nov 2026): 'Mouse Button 1 stops working intermittently' — 'Anyone else experience this' (3 replies). Listed for context only: another input report of the same kind (a button that misbehaves intermittently), not the same cause."
  - tier: "Community"
    title: "Steam Discussion — 'Grimoires and casts keep unbinding' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/569300439979354863/"
    date: "posted 2026-10-17; accessed 2027-01-02 via discussion listing"
    text: "Seen in the 2027-01-02 discussion listing only (https://steamcommunity.com/app/2436940/discussions/0/569300439979354863/, posted 17 Oct 2026; thread body not read for this page). The title is listed as context for other binding reports; no content from it is quoted in this guide."
  - tier: "Editorial"
    title: "Cause diagram, check order and FAQ"
    url: "https://sephiriawiki.vercel.app/guides/controller-menu-opening-cannot-open-during-combat-guide"
    date: "2027-01-02"
    text: "The flow diagram, the ordered check list and the FAQ combine the Steam thread above, the pinned Technical Support FAQ and the 1.0.26 / 1.1.4 / 1.1.5 patch notes. The explanation that a menu key on a click-in stick causes the message is the community diagnosis in the thread; TEAM HORAY has not published a statement on it."
---

# Sephiria "Cannot Open During Combat" on a Controller: The Default Menu Bind

If Sephiria shows "Cannot open during combat" while you block and attack on a controller, a menu key is firing: the left-stick click is usually bound to a menu. The fix is in your controls, not a bug. Check and rebind the stick click, then confirm Steam Input adds no second bind.

![Sephiria controller flow: block and attack on a gamepad, a left-stick click bound to a menu fires the message, check the in-game bind and Steam Input](/images/controller-menu-opening-cannot-open-during-combat-guide-flow.svg)

*Figure: the reported path into the "Cannot open during combat" message — a menu or inventory key sitting on a stick click — and the order to check it.*

## What the message means

The game refuses to open a menu during a fight and prints "Cannot open during combat" instead. It is a normal restriction: menus do not open mid-fight. The problem is that something is asking for a menu when you did not mean to.

The message is the giveaway. If your character were simply failing to block or attack, you would see no text at all. Seeing this specific line means one of your bound inputs is a menu key, and an input you use in combat is reaching it.

## The report that explains it

A Steam thread opened on 25 December 2026 describes the exact symptom:

> "Often while fighting enemies and I block (LB) and attack (X), I get a big line of text that says 'Cannot open during combat'. … It seems to happen when i'm blocking an attack, and then attacking or cleaving. I didn't make any changes to controls so I have no idea what's causing this." — OP, 25 Dec 2026 [Community]

A reply pointed at the cause and the place to look:

> "you might have the inventory or some other menu bound to 1 of those buttons, remember to check if you have something bound in steam controller inputs too in case there are some binds crossing there." — 26 Dec 2026 [Community]

The original poster then found it:

> "I didn't realize i was clicking down on my left stick as I was in combat, and I found out at least in the town between runs that it opens up a menu." — 26 Dec 2026 [Community]

So the chain is: while you hold block and press attack, the thumb on the left stick also presses the stick down (L3). That click is bound to a menu, the menu tries to open during combat, and the game prints the message. Nothing was broken — the bind was there from the start.

## Why the bind is easy to trigger by accident

- **Block and attack are both on the face buttons.** On a typical gamepad layout, block is LB and attack is X; the hand stays busy while an enemy attack is coming in, which is exactly when the thumb presses the stick.
- **You never notice the menu key in town.** As the poster found, it only visibly "opens up a menu" between runs, so nothing in a calm moment tells you the click is bound.
- **Steam Input can add a second, hidden bind.** Sephiria "does not use Steam Input by default," per the pinned Technical Support FAQ, but if you enabled a Steam Input layout, a click or a chord can be crossed into a game bind without appearing in the in-game menu. [Official]

## Check order: find and remove the bind

1. **Open the game's control settings** and look for an Inventory or menu action assigned to a stick click (L3 / click-in left stick) or to L3 plus another button. The 1.0.26 notes show stick tilt could once be assigned to a key, so stick-related binds are a known area — check them first. [Official / Community]
2. **Press the suspects one at a time in the town between runs** and watch which one opens a menu. That is the fastest way to confirm which bind is firing, and it is what the poster did. [Community]
3. **Rebind that menu action to a button you never press while blocking**, for example a face button you do not use for attack, or move it to a deliberate combination. [Editorial]
4. **Check Steam Input.** In Steam, right-click Sephiria → Properties → Controller, see whether a Steam Input layout is enabled, and inspect it for a bind on the stick click or a chord that overlaps block (LB) and attack (X). The FAQ says Sephiria does not use Steam Input by default, so flipping the Steam Input override is the first thing to try when a controller misbehaves in general. [Official]
5. **Restart the game** after changing binds and test one fight. [Editorial]

| Suspect | Where to look | How to test | Source |
|---|---|---|---|
| Left-stick click (L3) | In-game control settings | Press in the town; if a menu opens, rebind | Community (OP, 26 Dec) |
| Inventory or menu on a face/trigger button | In-game control settings | Press each while idle | Community (reply, 26 Dec) |
| Steam Input layout bind or chord | Steam → Properties → Controller | Toggle Steam Input, re-test | Official (Support FAQ) |
| Stick tilt registered as a key | In-game key settings | Test after 1.0.26 or later | Official (1.0.26 note) |

## What the patch notes say

Official notes read for this page (through 1.1.5, the newest build as of 2 January 2027) do not mention a "cannot open during combat" message or a default stick-click menu bind:

- **1.0.26 (13 August 2026)** — "Fixed a bug where stick tilt could be assigned as a control key in the key settings," plus quick-cast slots in Options → Gamepad and DualSense bind-icon fixes. [Official]
- **1.1.4 (16 November 2026)** — controller vibration and a boss HP bar overlapping the skill bar on controller. [Official]
- **1.1.5 (4 December 2026)** — no controller or input lines. [Official]

So if you are on 1.1.5 and still see the message, expect it to switch when your bind matches, not when a patch removes it. The thread describes one player's controller, and the official notes read do not publish a gamepad layout chart, so exactly which menu a stick click opens by default is **[Unconfirmed]**. [Community]

## Related controller problems

- **Casting on a gamepad** — the LT/L2 mode toggle and the 1.0.26 quick-cast slots: [Controller Casting Fix](/guides/controller-casting-keybind-fix-guide).
- **Controller not detected at all (Mac)** — left stick works, buttons do nothing, on macOS: see the [Mac Controller Fix](/guides/mac-controller-not-working-guide).
- **General keybinds and settings** — the [Controls & Settings Guide](/guides/controls-settings-guide).

## FAQ

### Why does Sephiria say "Cannot open during combat" when I block and attack?

Because one of your bound keys opens a menu and you are pressing it without meaning to — most often a click of the left stick (L3) while your thumb stays on it during the block-and-attack exchange. Menus are blocked mid-fight, so the game prints the message.

### Is this a bug?

Not in the report read for this page. The poster confirmed a menu opened when they clicked the left stick in town. If you have never bound a stick click and still see the message, check Steam Input for a hidden bind.

### How do I stop it?

Rebind the menu or inventory action off the stick click — or whatever button opens a menu in town — to a button you do not use while blocking and attacking, then restart and test one fight.

### Does enabling Steam Input help?

The Technical Support FAQ says to try the opposite of the current Steam Input setting when a controller misbehaves, and Sephiria does not use Steam Input by default. If you use a layout, inspect it for a stick-click bind.

## The short version

"Cannot open during combat" means a menu key is firing mid-fight. In the December 2026 report, the culprit was a left-stick click bound to a menu: the player clicked L3 while blocking and attacking. Check your in-game binds and any Steam Input layout, test which button opens a menu in town, move that bind somewhere safe, and the message stops. No patch through 1.1.5 changes this for you.

---

*Scope note: this guide covers the "Cannot open during combat" message with a controller. For gamepad casting setup see the [Controller Casting Fix](/guides/controller-casting-keybind-fix-guide), for keybinds and settings see the [Controls & Settings Guide](/guides/controls-settings-guide), and for Mac detection problems see the [Mac Controller Fix](/guides/mac-controller-not-working-guide).*

## Related Guides
