---
title: 'Casualties Unknown NPCs: Survivors, Traders and Reputation'
description: 'Every NPC in Casualties: Unknown is a survivor trader. How lifepod spawns, stock lists, bartering, reputation, hug and threat rules work in the launch build.'
keywords: ['casualties unknown npcs', 'casualties unknown traders', 'casualties unknown survivors', 'casualties unknown trader reputation', 'casualties unknown hug', 'casualties unknown haggle', 'casualties unknown friendly bite', 'casualties unknown personajes']
category: 'NPCs'
version: '1.0'
updated: '2026-12-16'
related:
  - beginner-guide
  - characters-and-unlock-guide
  - moodles-and-health-panel-guide
  - medical-and-injury-guide
  - layers-and-endings-guide
sources:
  - tier: "Official"
    text: "Steam store page (appid 4576490, checked 2026-12-16) — release 9 November 2026, Windows 10 64-bit, Single-player, three playable characters; the page itself does not describe survivor mechanics"
  - tier: "Official"
    text: "Steam announcement 'Release 1.0 Patchnotes' (2026-11-09) — trader-related fixes: certain items can no longer appear in trader shops, killing traders while mindwiped gives less sickness, trader dialogue no longer breaks when mindwiped, Dune trader makes appropriate sounds when hit"
  - tier: "Official"
    text: "Steam announcement 'Version 1.0.1 Patch Notes' (2026-11-11) — traders no longer tilt away from you when asleep; 'Version 1.0.2 Patch Notes' (2026-11-14) — you can open containers in the trader menu, cannot open the crafting menu there, and the double click sound on opening the trader menu is fixed"
  - tier: "Community"
    text: "scavprototype.wiki.gg 'Survivor' (checked 2026-12-16) — three trader types with HP and hug thresholds (Experiment 1000/100, Milky 900/115, Dune 1250/150), stock categories and price/reputation values, 2–8 items per list (Dune ×0.66), initial reputation formula, Haggle/Hug/Threaten/Rest/Move/Friendly Bite rules, hostility, drops"
  - tier: "Community"
    text: "wikily.gg 'Survivor Traders and Reputation' (checked 2026-12-16) — survivors spawn in lifepods on layers 1–8; preset trader chance and stock multiplier (Tough/Relaxed/Unchipped/Endless 33%, Paradise 50%, Desolate 10%); 60 total value accepted per survivor; reputation price table from ×2.003 at 0 to ×0.501 at 200; purchase gives +0.75 mood and +1 INT XP; 300 s resale lock; free dressings when bleeding"
  - tier: "Community"
    text: "allthings.how 'Casualties: Unknown Traders: How Trading Works, Stock and Reputation' (updated 2026-11-24, accessed 2026-12-16) — right-click Survivor → Trade, right-drag items into the Give to trader box, 60 value cap, keep a hand free, Dune Friendly Bite sample values, reputation effects on prices"
---

# Casualties Unknown NPCs: Survivors, Traders and Reputation

Casualties: Unknown has no quest-giving cast of named NPCs. The only people you meet underground are **survivors** — one of the same three species you can play as — sitting in lifepods on layers 1–8, and every one of them is a barter trader with a reputation track. This guide covers what the game and its community wiki have documented about them: where they spawn, how stock and prices work, and the actions that raise — or ruin — your standing.

## What NPCs exist in Casualties: Unknown?

Survivors sit in some lifepods on layers 1 to 8. Each lifepod either holds a survivor or a lifepod chest, decided by the run's **Trader chance** setting; there are no lifepods past layer 8, so trading ends there. Hovering one labels it "Survivor" — "Another unlucky victim. At least they're still breathing." [Community]

The three types are the same species as the playable characters, with identical odds of appearing:

| Survivor type | Health | Hug reputation | Special rules |
|---|---:|---:|---|
| Experiment | 1,000 | 100 | Standard stock lists |
| Milky | 900 | 115 | Adds two ammo items (Small/Rifle magazine, Box of 12-Gauge) and one gun (Pistol, Rifle, Pump-action shotgun) |
| Dune | 1,250 | 150 | Stock lists ×0.66 size; hostile hits deal ×1.3; Haggle is replaced by Friendly Bite |

The run preset changes how often a lifepod contains a trader and how large their stock is:

| Preset | Survivor chance | Trader item amount |
|---|---:|---:|
| Tough | 33% | ×1 |
| Relaxed | 33% | ×1 |
| Paradise | 50% | ×1.25 |
| Desolate | 10% | ×3 |
| Unchipped | 33% | ×1 |
| Endless | 33% | ×1 |

These spawn and stock numbers come from community data-mining of the launch build, not from a published developer table. [Community]

## How trading works

Right-click a friendly survivor and choose **Trade**. Trading is barter, not currency: you drag items from your inventory into the **Give to trader** box (right-drag — left-drag does nothing), and their value becomes credit you spend on the trader's stock. [Community]

- **Valuation:** an item is worth its value times its condition; magazines count by fullness and liquids add value per litre, capped at 1.5 L each and 50 total.
- **60-value cap:** each survivor accepts at most 60 total value across the whole run. When you hit 60, they refuse more items.
- **Hands:** bought items drop into a free hand, so keep one hand empty. Sleeping drops held items.
- **Resale lock:** items bought from a survivor cannot be given back to that survivor for 300 seconds.
- **Refused items:** containers that still hold something, zero-value items, and recently bought items are refused.
- **Bleeding:** if you arrive bleeding, a Dressing is added to the Indifferent list and every dressing costs 0 until your first purchase.

Each survivor generates three stock lists, and the list an item sits in changes both its price and the reputation you gain:

| Stock list | Price multiplier | Reputation per purchase |
|---|---:|---:|
| Wants to trade | ×0.7 | +7 |
| Indifferent | ×1.0 | +4 |
| Prefers to keep | ×1.5 | 0 |

A successful non-free purchase also gives **+0.75 Mood** and **+1 INT experience**. A failed purchase (not enough value given) costs **−2 reputation**. The same item can appear in more than one list at different prices, so compare the whole list before buying. [Community]

Your reputation multiplies the final price, and the bar caps at 200. At 0 reputation prices are roughly double; at 100 they are normal; at 200 they are about half:

| Reputation | Price multiplier |
|---:|---:|
| 0 | ×2.003 |
| 50 | ×1.47 |
| 100 | ×1.0 |
| 150 | ×0.719 |
| 200+ | ×0.501 |

## Reputation: starting value and actions

A new survivor's reputation starts as a random roll of **75–135**, then adds **4 × (Intelligence − 10)** and several modifiers. Holding a gun in your main hand costs −20 and raises starting hostility by 50%; impaired speech costs −20; disfigurement −5; dirt above 50% subtracts dirt ÷ 4; hearing loss above 50% costs −20; mood adds half its base value; brain damage subtracts half the missing brain health; and a mindwipe multiplies the result by 0.7. [Community]

| Action | Effect | Notes |
|---|---|---|
| Haggle | Random −25 to +25, divided by the number of haggles so far | Expected net value is zero; low reputation risks hostility; first 7 positive haggles give +2.5 INT XP |
| Hug | Success: +5 reputation, +2.5 Mood | Requires 100 / 115 / 150 reputation by type and dirt ≤ 50%; once only; failure −8 reputation and ragdolls you |
| Threaten | Cuts reputation by 70%, −5 Mood, +5 trauma | Success needs a roll above 0.6 while reputation stays above 30, then your next 2–3 purchases are free; otherwise combat |
| Rest | +8 reputation on waking | Requires waking with more than 45% energy; stackable |
| Move | −1 reputation on success | Survivor steps aside (button appears when more than 1.5 blocks off-centre); refuses below 70 reputation and costs 3 |
| Friendly Bite (Dune only) | +20–28 reputation, +6–11 value given | Bites a random limb: 25–40 muscle damage, 12–20 skin damage, bleeding and pain; unavailable once at the 60 value cap |

Hugging is the action players ask about most: an Experiment needs 100 reputation, a Milky 115, and a Dune 150. A successful first hug gives +5 reputation and +2.5 Mood; a Dune accepts the attempt but gives nothing. A failed hug — below the threshold or dirtier than 50% — costs −8 reputation and −2.5 Mood, and dropping below 30 reputation with a failed hug can turn the survivor hostile immediately. [Community]

## What happens if a survivor turns hostile?

Hostility starts at 0%, or 50% if you approach holding a gun. Below 30 reputation it rises 5% per second while you are within 12 tiles, with warnings at 30% and 55%; at 100% the survivor attacks. Hostile hits scale ×1 for Experiment, ×0.9 for Milky and ×1.3 for Dune, and Dune hits can amputate non-vital limbs. Survivors die below 200 health, drop each stock item at 66% chance, and killing one gives +60 Resilience XP, −10 Mood, +30 trauma and +30 sickness (less sickness while mindwiped, per the 1.0 patch notes). [Community] [Official]

## Practical tips

1. **Approach clean and empty-handed.** Wash off dirt, put the gun away and drop whatever is in your mouth before opening the trade window.
2. **Check all three stock lists.** An item in Wants to trade costs 30% less and gives +7 reputation, so buy from there first to push your reputation higher.
3. **Keep one hand free.** Purchases go straight to a free hand; a full inventory leaves you unable to take the item.
4. **Use Rest and Hug only when you meet their conditions.** Rest gives a reliable +8 reputation; hugging above the threshold gives +5, but a failed hug is a −8 hit and can trigger hostility near 30 reputation.
5. **Never haggle at low reputation.** Haggle averages to zero and can swing −25; it is a reputation gamble, not a discount.
6. **Bring filler items your trader wants.** The 60-value cap counts everything ever given, so trade high-value junk early and do not waste the cap on zero-value items.

## NPC FAQ

**How many NPC types are there in Casualties: Unknown?**
There are three survivor types — Experiment, Milky and Dune — and each one is also a playable character. Their health, hug thresholds, stock size and hostile damage differ, but they share the same trading and reputation rules.

**Does trader stock change every run?**
Yes. Each survivor generates a fresh set of three stock lists per run, with 2–8 items per list before the run-preset multiplier, and the same item can appear in more than one list. Do not rely on a screenshot of a shop from another run.

**Can you kill a trader?**
Yes, but it costs you. Hostile survivors die below 200 health; killing one gives +60 Resilience XP but also −10 Mood, +30 trauma and +30 sickness, and their stock only drops at a 66% chance per item. Keeping a trader friendly and trading across a run is almost always worth more.

**How do you raise trader reputation fast?**
Approach clean and without a gun in hand, buy from the Wants to trade list (+7 each), Rest beside the survivor (+8 on waking above 45% energy), and use Hug only once you are above the 100 / 115 / 150 threshold. Haggle averages to zero and can swing negative, so it is the worst way to build reputation.

For your first descent and the trader stop on layer one, see the [beginner guide](/guides/beginner-guide). For the playable versions of the three species and their unlock order, read [characters and unlocks](/guides/characters-and-unlock-guide); for the hug and mood systems, see [moodles and the health panel](/guides/moodles-and-health-panel-guide); and for treating the wounds Friendly Bite leaves behind, use the [medical and injury guide](/guides/medical-and-injury-guide).
