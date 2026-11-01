---
title: "SULFUR Attachments and Weapon Mods Guide"
description: "SULFUR attachments and weapon mods: muzzle, sight, laser and chamber slots, exact stat changes, removal costs, and how mods stack with oils."
keywords:
  - "sulfur weapon mods"
  - "sulfur wiki guns"
  - "sulfur attachments"
  - "sulfur gun build"
  - "sulfur best attachments"
category: "Weapon Mods"
version: "1.0.2"
updated: "2026-11-02"
related:
  - oils-guide
  - scrolls-guide
  - town-walkthrough
sources:
  - tier: "Official"
    text: "Steam store page and appdetails for SULFUR (appid 2124120), accessed 2026-11-02."
  - tier: "Official"
    text: "SULFUR wiki, Attachments, Weapons, Ralphie, and Gameplay pages, accessed 2026-11-02."
  - tier: "Official"
    text: "SULFUR Patch Notes 1.0.2, Perfect Random, 2026-10-31."
  - tier: "Editorial"
    text: "9to5gaming, SULFUR Weapon Customization Guide, 2026-10-29. Used only to cross-check the removal flow."
---

# SULFUR Attachments and Weapon Mods Guide

Attachments are the third layer of SULFUR's weapon build, after the scroll that defines the gun and the oils that tune its numbers. They are also the easiest layer to understand: four slots, one item per slot, and a workbench fee if you want anything back.

## The four attachment slots

The official wiki divides attachments into four categories: muzzle attachments, sights, laser sights, and chamber attachments. A weapon cannot hold more than one from each category, so the maximum loadout is one muzzle device, one sight, one laser, and one chamber item. That is separate from enchantment slots: a level 5 gun can have four attachments and five oils or scrolls at the same time.

Attachments are removed at the Weapon Workbench, which sits next to Ralphie outside the Church. Removing them costs SULF Coins and returns both the weapon and every attachment to your inventory. This is different from the Baptismal Font, which removes oils and scrolls. If you want to strip a gun completely, you need both services. The [SULFUR oils guide](/guides/oils-guide) covers the Font side of that process.

Chamber chisels are a special case. They are not technically attachments, and the wiki states that they are not returned to the player through the Weapon Workbench. Once you chisel a gun to a new caliber, that chisel is spent. Treat caliber changes as permanent commitments rather than experiments.

## Muzzle attachments

Muzzle devices mostly do the same job in different proportions: reduce spread, reduce recoil, or increase bullet speed. The differences are large enough to matter.

| Attachment | Effect | Notes |
|---|---|---|
| A12C Muzzle Brake | Recoil -35% | Sold by Ralphie, sell value 240, buy value 480 |
| SR-P3 Silencer | Recoil -20%, critical chance +10%, RPM -10% | Silences the gun, reducing the chance enemies are alerted by gunfire |
| Barrel Extension 4" | Spread -25%, bullet speed +25%, move speed -10% | Trades movement speed for accuracy and velocity |

The A12C Muzzle Brake is the straightforward recoil fix. The SR-P3 Silencer is the more interesting choice: it gives recoil control and critical chance at the cost of rate of fire, and its suppressed sound changes how enemies react. The Barrel Extension is best on a gun you fire from a stationary position, because the movement penalty is noticeable on a close-range build.

The 1.0.2 patch increased the number of random items that can appear in Ralphie's store and raised the chance of 50BMG and 12Ga chamber chisels, so the workbench stock is more reliable than it was at launch.

## Sights and scopes

Every sight improves two things: the tightness of your field of view when aiming down sights, and critical hit chance while aiming. Sights with magnification also let you see through the fog that limits long-range visibility in most levels. That fog-clearing effect is easy to underestimate; it is often the real reason to carry a scope rather than the critical chance.

| Sight | Magnification | ADS critical chance | Sell value |
|---|---|---|---|
| Reflex Sight | None | +15% | 160 |
| Assault Scope | 4x | +20% | 250 |

The Reflex Sight is the low-cost generalist. It has a low profile and a T-shaped reticle with a dot, and it works on most guns. The Assault Scope is the medium-to-long-range option, with a yellow crosshair and enough zoom to see through fog. If you use a rifle or sniper rifle and you skip a scope, you are giving up both critical chance and visibility.

A high-magnification sight is awkward in close quarters. For a shotgun or SMG build, the Reflex Sight is usually the better fit; for a rifle you intend to use at range, the Assault Scope earns its slot.

## Laser sights

Laser sights reduce the spread penalty while moving and while hip-firing. They do not project a visible dot to help you aim, despite the name. Most laser colors are functionally identical, differing only in the color of the laser and the detail on the emitter.

The exception is the Gold Laser Sight, which adds an additional +20% critical chance and has a very high sell value and rarity. That makes it the best-in-slot laser for a critical-focused build. The standard red laser adds +50% move accuracy and sells for 140, which is a reasonable early purchase for a run-and-gun weapon.

Laser sights are the least dramatic attachment category, but they are the cheapest way to make a hip-fire build consistent.

## Chamber attachments

Chamber attachments change how the gun fires rather than how it handles.

The Priming Bolt converts a fully automatic weapon to semi-automatic, adds 10% damage, and reduces spread by 0.1. The official wiki recommends it for conserving ammunition and durability by preventing excessive fire, and notes that it pairs well with low-rate, high-recoil weapons such as the Flock 76, Ferryman, and Wingman. It is also useful after a caliber change that makes full-auto fire uncontrollable.

The Gun Crank does the opposite: it converts a semi-automatic, single-action, or double-action gun to fully automatic, including burst-fire weapons. The important caveat is that it changes the trigger, not the action or the fire rate. A pump shotgun or a single-action revolver will still need to be cycled between shots; holding the trigger only automates the trigger pull. Guns with manual actions gain little from it unless you also modify their RPM.

Insurance is the third chamber-slot option, and it is not a combat attachment. When the weapon it is attached to is lost on death, Insurance returns that weapon to the Church collection box. It is one use only, but the returned weapon keeps its other attachments and enchantments. It works on guns and melee weapons but not throwables. At 10,000 SULF Coins to buy and 5,000 to sell, it is expensive, but it is the only way to guarantee a specific gun survives a bad run.

## Chamber chisels and caliber

Chamber chisels change a gun's ammunition type. That changes base damage, projectile count, and spread. The official wiki lists the caliber base damage values as 9mm 60, 5.56mm 80, 7.62mm 100, .50 BMG 200, 12ga 20x8, and Energy Cell 50. Energy weapons cannot have their caliber modified.

Base weapon damage is calculated by multiplying the caliber base by a weapon-class multiplier, and some weapons have an additional individual multiplier. The class multipliers are 1.0 for pistols, SMGs, and LMGs; 1.6 for revolvers; 1.2 for assault rifles; and 2.0 for rifles, sniper rifles, and shotguns. Individual multipliers range from 1.1 on guns such as the Termite and Farsight to 5.0 on the D4RT, with the Augusta at 0.5 x 3 x 3.

That formula explains why a caliber change can transform a gun. Moving a pistol from 9mm to .50 BMG more than triples its base caliber damage before multipliers, but it also changes recoil and can make the weapon uncontrollable. Moving a shotgun to 12ga keeps the pellet count but changes the damage per pellet. The chisel is not a free upgrade; it is a rebuild.

Chamber Chisel (12ga) had its base price reduced from 15,000 to 7,500 in patch 1.0.1, and 1.0.2 increased its availability in Ralphie's store.

## How attachments stack with oils and scrolls

Attachments, oils, and scrolls all modify the same weapon, but they do different jobs. A scroll defines the projectile or element. Oils tune the numbers and add trade-offs. Attachments fix handling and firing mode. The order you apply them does not matter for the final stats, but the order you plan them does.

A practical sequence is: pick the scroll first, because it changes what the gun is for; add oils that cover the scroll's weaknesses; then use attachments to fix the remaining handling problems. If a scroll gives you a railgun with a rate-of-fire penalty, a muzzle brake will not fix the rate of fire, but a sight that adds critical chance will make the shots you do take count. If an oil gives you a huge recoil penalty, the A12C Muzzle Brake is the obvious counter.

Every enchantment adds durability consumption. Attachments do not add durability cost, but they affect how often you fire and how often you miss. A compensator that keeps you on target can save more durability than a damage oil costs. The [SULFUR scrolls guide](/guides/scrolls-guide) explains the scroll side of the build in more detail.

## Recommended configurations

For a close-range shotgun or SMG, use a Reflex Sight or a laser sight, a muzzle device that controls spread, and a Priming Bolt if the gun is wasting ammo. For a rifle or sniper, use an Assault Scope, a muzzle brake or barrel extension, and a laser sight only if you hip-fire often. For a pistol, the Reflex Sight and a red laser are cheap and effective, and Insurance is worth considering if the pistol is your only reliable weapon.

For a boss fight, the priority changes. You want a sight that helps you hit a specific weak point, a muzzle device that keeps your follow-up shots on target, and a chamber attachment that matches the fight's pace. The [SULFUR Town walkthrough](/guides/town-walkthrough) shows how that logic applies to the Black Guild Cardinals, where lateral movement and cover matter more than raw damage.

## Common mistakes

The most common attachment mistake is treating the workbench as free. Removing a full set of attachments costs money, and swapping attachments every area adds up. Decide on a loadout and keep it for a full run.

The second mistake is putting a high-magnification scope on a close-range weapon. The zoom is useful at range and a liability in a small room. The third is using a Gun Crank on a gun with a manual action and expecting full-auto fire. It automates the trigger, not the action. The fourth is chiseling a gun without checking the ammo economy; a .50 BMG conversion is only worth it if you can afford to feed it.
