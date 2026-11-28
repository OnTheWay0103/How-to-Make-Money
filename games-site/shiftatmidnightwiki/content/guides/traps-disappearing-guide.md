---
title: "Shift At Midnight Traps Disappearing: Why and What to Try"
description: "Traps vanishing in Shift At Midnight? Some are spent on trigger, but reports show a bug that deletes placed traps and can leave you without a Demented counter."
category: "Guides"
version: "1.0"
updated: "2026-11-29"
date: "2026-11-29"
keywords:
  - "shift at midnight traps disappearing"
  - "shift at midnight bear trap vanished"
  - "shift at midnight lost traps"
  - "shift at midnight trap bug"
  - "shift at midnight no traps in store"
  - "shift at midnight demented no trap"
  - "shift at midnight trap inventory bug"
related:
  - traps-guide
  - hunt-special-monsters-guide
  - item-locations
  - bug-fixes-stuck-items-softlocks
sources:
  - tier: "Official"
    title: "Shift At Midnight — Steam store page (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-11-29 (accessed)"
    text: "The official feature list includes 'Barricade the doors, place traps, and find a place to hide', plus 'Story Mode with 13 Randomly Generated Shifts' and online co-op. It confirms traps are a core defensive tool but does not describe trap persistence, consumption, or any trap-loss bug."
  - tier: "Official"
    title: "Steam News hub — all announcements for app 3722330"
    url: "https://steamcommunity.com/app/3722330/allnews/"
    date: "2026-11-29 (read)"
    text: "The newest gameplay changelog shown is '30 NEW CUSTOMERS + MORE' (1 September 2026), which says 'Added 2 bear traps and 2 planks in the storage room for the first shift of ENDLESS MODE', 'Can now purchase 3 additional bear traps instead of 2', and 'Lots of various bug fixes and crash fixes'. No announcement names vanishing traps or missing trap stock. Every later post is a sale, bundle, or awards notice."
  - tier: "Official"
    title: "Steam discussion — 'PLEASE REPORT BUGS IN THE SUB FORUM' (developer hermionekw)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/"
    date: "2026-07-22 (posted); 2026-07-30 (edited); 2026-11-29 (accessed)"
    text: "The developer-badged account directs players to report bugs in the Bugs sub-forum (discussions/1) and to read the guide before posting. This is the official channel for a trap-loss report and the one this page points you to."
  - tier: "Community"
    title: "Steam discussion — 'Trap bug'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582806239606634207/"
    date: "2026-08-23 (posted); 2026-11-29 (accessed)"
    text: "Original post: after picking up a placed trap, it was missing from both inventory and the ground but appeared to be held; throwing it or loading the next day made it disappear permanently. The poster says roughly 3 bear traps and 2–3 shock traps vanished on 'ALL of my co-op saves, regardless of who is host', and that afterwards 'no more traps appear in the store anymore'. Zero replies and no developer response."
  - tier: "Community"
    title: "Steam discussion — 'Bear Traps vanished'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/738187822665683000/"
    date: "2026-11-12 (posted, edited same day); 2026-11-29 (accessed)"
    text: "Report: both bear traps that usually spawn in the stockroom disappeared around Night 11. When the entity appeared, the team was left with a 'weeping angel' monster and no item capable of damaging it. Zero replies and no developer response."
  - tier: "Community"
    title: "Steam discussion — 'Endless Mode item bugs'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582806239606573841/"
    date: "2026-08-23 (posted); 2026-11-29 (accessed)"
    text: "Report: after quitting at the start of a new night and reloading the save, previously placed items could not be picked up, 'traps and boxes as well'. The poster adds that throwing an object into an affected item apparently makes it retrievable again. Zero replies and no developer response."
  - tier: "Community"
    title: "Steam discussion — 'Specifically killed from traps entities get you softlocked'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582806239606500572/"
    date: "2026-08-22 (posted); 2026-11-29 (accessed)"
    text: "A co-op player reports that a teammate left the lobby while carrying the group's only trap; the trap was gone and the group had to restart. The title refers to a trap-related softlock, but the post itself describes the carried-trap loss, not a confirmed kill-triggered lock. Zero replies and no developer response."
  - tier: "Community"
    title: "Steam discussion — 'Demented softlock'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581679396200451910/"
    date: "2026-08-12 (posted); 2026-11-29 (accessed)"
    text: "Co-op report: 'when we get the demented in our game and we have no trap, we're softlock'. The poster is unsure whether it is a bug or intended. Zero replies and no developer response."
  - tier: "Editorial"
    title: "Trap roles, consumption and Demented counter — this site's Traps and Special Monsters guides"
    url: "https://shiftatmidnightwiki.vercel.app/guides/traps-guide"
    date: "2026-11-29 (read)"
    text: "The site's Traps guide, drawing on community references, describes traps as consumables that are spent or destroyed when they trigger, and the Special Monsters guide describes the Demented as a Weeping Angel-style threat that freezes while observed and is killed by leading it into a bear trap. Those two pages are the basis for separating expected consumption from reported loss in this guide."
  - tier: "Editorial"
    title: "Diagnosis order, workaround ranking and prevention checklist"
    url: "https://shiftatmidnightwiki.vercel.app/guides/traps-disappearing-guide"
    date: "2026-11-29"
    text: "The order in which to test the symptom, the distinction between spent traps, stuck placed traps and deleted stock, the reserve-trap advice and the FAQ answers are our synthesis of the sources above plus the site's existing trap, monster, item and bug pages. They are recommendations, not developer statements."
---

# Shift At Midnight Traps Disappearing: Why and What to Try

If your traps vanish in Shift At Midnight, first separate design from bug. A trap that triggers is spent, so it is supposed to disappear. But players have reported a separate fault since August 2026: placed traps and bought traps deleting permanently, sometimes leaving the team with no way to kill a Demented.

## The short answer

- **A trap that triggers is consumed.** Community trap guides describe traps as one-use consumables that are spent or destroyed when they fire. That is expected. [Editorial]
- **A trap that vanishes without firing is a reported bug.** Dated Steam threads describe placed, carried and stockroom traps disappearing; one says the store then stops selling traps. [Community]
- **No patch names it.** The newest gameplay changelog is 1 September 2026; the latest trap-loss report is 12 November 2026. [Official]
- **The dangerous case is the Demented.** If it appears after your last trap is gone, one co-op group described a softlock. [Community]

## The reported shapes

The threads describe four related ways a trap stops being available, not one clean bug.

**The picked-up trap becomes a ghost.** The 23 August 2026 "Trap bug" report is the most detailed: after picking up a placed trap, it was missing from both inventory and the ground but still appeared held. Throwing it or loading the next day deleted it permanently. After roughly three bear traps and two or three shock traps vanished, the poster said no more traps appeared in the store. It happened on "ALL of my co-op saves, regardless of who is host". [Community]

**The stockroom traps are gone before the hunt.** On 12 November 2026 a player reported that both bear traps that usually spawn in the stockroom had disappeared around Night 11. When the entity phase arrived, the team faced a "weeping angel" monster and had no item capable of damaging it. [Community]

**Placed traps become unpickable after a reload.** A 23 August 2026 Endless Mode report says that after quitting at the start of a new night and reloading, previously placed items could not be picked up, "traps and boxes as well". The same post says throwing an object into the affected item makes it retrievable again. [Community]

**A carried trap leaves with the player.** On 22 August 2026 a teammate left a co-op lobby carrying the group's only trap; it vanished and the group restarted. [Community]

## Dated reports

| Date (2026) | Thread | What it says |
|---|---|---|
| 12 August | "Demented softlock" | Demented appears with no trap; group cannot progress |
| 22 August | "Specifically killed from traps..." | Player quits with the only trap; item vanishes; restart |
| 23 August | "Endless Mode item bugs" | Placed traps and boxes unpickable after quit-and-reload |
| 23 August | "Trap bug" | Picked-up trap ghosts, then deletes; store stops selling traps |
| 12 November | "Bear Traps vanished" | Stockroom bear traps gone around Night 11; no counter for the Weeping Angel-style threat |

Five threads in four months; two describe permanent loss. [Community]

## Is it officially fixed?

No announcement names it. The official Steam news hub's newest gameplay changelog is "30 NEW CUSTOMERS + MORE" (1 September 2026); every later post is a sale, bundle, or awards notice. [Official] That changelog touches traps only as supply: it adds "2 bear traps and 2 planks in the storage room for the first shift of ENDLESS MODE" and raises the purchase limit to "3 additional bear traps instead of 2", then says "Lots of various bug fixes and crash fixes" without naming trap loss. [Official] The November report lands more than two months later, so treat trap loss as open. [Community]

## Why your last trap matters: the Demented

The Demented is why a missing trap can be worse than a missing sale. It is a late-campaign, Weeping Angel-style monster: it freezes while you keep it in view and cannot be damaged in that state, and it closes the distance when you look away. Community guides describe the bear trap as the kill method — place it in the Demented's path and let it walk in. [Editorial]

That is why the 12 August 2026 co-op report calls the no-trap state a softlock: the group had the Demented and no trap, and could not progress. [Community] No workaround is posted; the practical answer is prevention.

## What to try, in order

None of these is a confirmed fix. They are ranked from least to most disruptive, and each is tied to what a player actually reported. [Editorial]

1. **Decide whether the trap fired.** If it triggered on an enemy, it was spent. That is the consumable working as community guides describe, and there is nothing to recover. [Editorial]
2. **Check the store's trap listing before you end the night.** One report says that after repeated losses "no more traps appear in the store anymore". If the listing is empty, stop buying and treat the save as affected. [Community]
3. **If a placed trap is unpickable after a reload, throw a loose object into it.** The Endless Mode report says this made the stuck item retrievable again. It is one report, so try it before you restart the shift. [Community]
4. **Do not leave the lobby while carrying the only trap.** The 22 August report lost the item exactly that way. Hand the trap to the host or place it before anyone quits. [Community]
5. **Restart the lobby between shifts.** It is general co-op hygiene, not a documented trap fix, but it gives a clean state to compare against. [Editorial]
6. **Reload the previous checkpoint if the loss blocks the night, but do not delete the save.** Saves happen at shift boundaries, so a reload can return the pre-loss state at the cost of the shift; confirm what your save restores first. [Editorial]

## Protecting your trap supply

- **Buy the extra bear traps when the option exists.** The 1 September changelog raised the purchase limit to "3 additional bear traps instead of 2". [Official]
- **Keep one bear trap in reserve on late nights.** The Demented is the threat that turns empty trap stock into a softlock. [Editorial]
- **Place traps; do not juggle them mid-hunt.** The ghost-trap report starts with picking up a placed trap. [Community]
- **Place a trap before you barricade that doorway.** A 10 August report describes getting stuck after placing a bear trap inside an already-barricaded door; reversing the order worked. It is an interaction lock, not deletion. [Community]

## How to tell it apart from other bugs

| Symptom | Likely problem | Where to go |
|---|---|---|
| Traps, weapons and pickups all stop responding after Night 8, and a restart does not help | Late-campaign pickup bug | [Bug Fixes: Stuck Items and Soft-Locks](/guides/bug-fixes-stuck-items-softlocks) |
| The restock prompt locks you in place and Escape does nothing | Restocking lock | [Stuck Restocking Screen](/guides/restocking-stuck-guide) |
| Only the guest loses dropped or picked-up items, host is fine | Co-op item desync | [Co-op Items Disappearing](/guides/coop-items-disappearing-guide) |
| You place a trap in a barricaded doorway and cannot move or interact | Interaction lock, not deletion | Place the trap first, then barricade [Community] |
| The Demented will not die to gunfire | Monster rule, not a trap bug | [Special Monsters Guide](/guides/hunt-special-monsters-guide) |

If only traps are missing, you are probably looking at the reported loss; if the whole pickup layer is dead, start with the bug-fixes page.

## When it is not a bug

Traps are consumable. The site's [Traps Guide](/guides/traps-guide) describes them as spent or destroyed when they trigger: a bear trap buys a pause, then it is gone. A trap that disappears after catching an enemy is not the bug on this page. [Editorial]

The bug is the trap that vanishes without firing, the stockroom trap missing at the start of a night, and the store that stops listing traps after losses. Those are the shapes with dated reports. [Community]

## Report it properly

The developer's pinned post sends bug reports to the Bugs sub-forum, not General Discussions. [Official] Include platform, mode, night, solo or co-op, whether the trap was placed, carried or still in the storeroom, whether it triggered, and whether a reload changed anything. A clip of the trap leaving the inventory is worth more than a description. [Editorial]

## FAQ

### Do traps disappear after one use?

Community trap guides describe them as one-use consumables that are spent or destroyed when they trigger, so a trap that vanishes after catching an enemy is expected. This page is about traps that vanish without triggering. [Editorial]

### Why did my bear traps vanish around Night 11?

A player reported that on 12 November 2026 both stockroom bear traps were gone around Night 11, leaving no Demented counter. No changelog names a cause or fix. Keep a reserve trap and report it. [Community]

### Can I get a vanished trap back?

No confirmed recovery is posted. Throwing an object into an unpickable placed trap reportedly retrieved it in one Endless Mode report, and reloading the previous checkpoint may restore the pre-loss state at the cost of the shift. Neither is a guaranteed fix. [Community] [Editorial]

### Can I kill the Demented without a trap?

Community guides describe the bear trap as the kill method; the Demented freezes while observed and cannot be damaged in that state. One co-op group called the no-trap encounter a softlock. We found no confirmed alternative. [Community]

## Sources

- Steam store page, Shift At Midnight (app 3722330), accessed 29 November 2026: https://store.steampowered.com/app/3722330/Shift_At_Midnight/
- Steam news hub, all announcements for app 3722330, read 29 November 2026: https://steamcommunity.com/app/3722330/allnews/
- Steam discussion, "PLEASE REPORT BUGS IN THE SUB FORUM" (developer hermionekw, 22 July 2026): https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/
- Steam discussion, "Trap bug" (23 August 2026): https://steamcommunity.com/app/3722330/discussions/1/582806239606634207/
- Steam discussion, "Bear Traps vanished" (12 November 2026): https://steamcommunity.com/app/3722330/discussions/1/738187822665683000/
- Steam discussion, "Endless Mode item bugs" (23 August 2026): https://steamcommunity.com/app/3722330/discussions/1/582806239606573841/
- Steam discussion, "Specifically killed from traps entities get you softlocked" (22 August 2026): https://steamcommunity.com/app/3722330/discussions/1/582806239606500572/
- Steam discussion, "Demented softlock" (12 August 2026): https://steamcommunity.com/app/3722330/discussions/1/581679396200451910/
- Steam discussion, "Unable to move or interact // Toilet paper thrown after customer conversation" (10 August 2026), used only for the trap-before-barricade order: https://steamcommunity.com/app/3722330/discussions/1/582804934666411356/
- This site's Traps Guide: https://shiftatmidnightwiki.vercel.app/guides/traps-guide
- This site's Special Monsters Guide: https://shiftatmidnightwiki.vercel.app/guides/hunt-special-monsters-guide
