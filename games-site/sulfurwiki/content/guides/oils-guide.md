---
title: "SULFUR Oils Guide: Effects, Stacking, and Removal"
description: "SULFUR oils explained: how flat and percentage bonuses stack, which oils are worth slotting, what each penalty costs, and how to remove oils safely."
keywords:
  - "sulfur oil guide"
  - "sulfur wiki oils"
  - "sulfur best oils"
  - "sulfur oil tier list"
  - "sulfur oil removal"
category: "Weapon Mods"
version: "1.0.2"
updated: "2026-11-02"
related:
  - scrolls-guide
  - attachments-and-mods-guide
  - beginner-guide
sources:
  - tier: "Official"
    text: "Steam store page and appdetails for SULFUR (appid 2124120), accessed 2026-11-02."
  - tier: "Official"
    text: "SULFUR 1.0 OUT NOW announcement, Perfect Random, 2026-10-28."
  - tier: "Official"
    text: "SULFUR wiki, Oils and Enchantments pages, accessed 2026-11-02."
  - tier: "Editorial"
    text: "9to5gaming, SULFUR Weapon Customization Guide, 2026-10-29. Used only to cross-check the removal flow."
---

# SULFUR Oils Guide: Effects, Stacking, and Removal

Oils are one of SULFUR's two enchantment types, and they are the main way to tune a weapon's handling without changing what it fires. Every oil usually gives one benefit and one penalty, so the real question is not which oil is strongest, but which penalty your build can absorb.

## What oils actually do

An oil is a stat modifier that you drag onto a gun with an empty enchantment slot. It does not change the gun's caliber, firing mode, or projectile into something elemental; that is the job of scrolls. Oils work on the numbers behind the gun: damage, rate of fire, recoil, spread, reload speed, bullet speed, bullet size, durability, projectile count, critical chance, penetration, knockback, bouncing, and muzzle velocity.

The official wiki describes oils as perks that usually increase performance in one area while decreasing it in another. A damage oil may make a gun hit harder but kick more. A projectile oil may turn a pistol into a crowd tool but cut its single-target damage. A utility oil may stop organs from dropping, which matters because organs are cooking ingredients and cannot be obtained through melee kills.

Scrolls occupy the same slots, but a weapon can hold only one scroll no matter how many slots it has. Oils have no such global limit: you can stack several different oils as long as the weapon has slots and you never apply the same oil twice. That makes oils the flexible half of the system. The [SULFUR scrolls guide](/guides/scrolls-guide) covers the other side of the same slot budget.

## The slot budget comes from weapon level

A weapon starts at level 0 with no enchantment slots. It gains experience from damage dealt with that weapon, not from kills alone, and levels up at fixed thresholds. The official wiki lists them as 50, 125, 313, 782, and 1,954 experience for levels 1 through 5. Each level adds one slot, so a level 5 weapon can hold five enchantments in any mix of oils and one scroll.

Each enchantment also raises durability consumption by one per shot, up to six durability per shot, unless the item explicitly says it does not increase durability loss. This is the hidden cost that catches new players. A five-slot weapon with five enchantments burns through durability far faster than the same gun with no enchants, and repairs cost SULF Coins. The Muzzle Oil is the notable exception: it grants +200% muzzle velocity and explicitly does not increase durability loss, which makes it a strong early pick on guns you cannot afford to repair constantly.

This is also why slot order matters in practice. A level 2 weapon has two slots and a limited durability pool. Filling both with dramatic oils can leave you with a gun that performs well for one room and then breaks. The [SULFUR beginner guide](/guides/beginner-guide) explains the early progression curve and why the first Caves runs are a good place to level weapons.

## Flat bonuses are calculated before percentages

The most important rule in the oil system is the calculation order. Flat changes are applied first, then percentage changes, regardless of the order you applied the oils. The official wiki uses a clean example: a gun with 100 base damage receives a +25% damage oil and becomes 125 damage. If you then add a +20 flat damage oil, the result is not 145. It is (100 + 20) + 25%, which equals 150.

That order favors flat damage on low-base weapons and percentage damage on high-base weapons. A +15 flat oil is worth more on a 9mm pistol than on a .50 BMG rifle, while a +40% oil scales with the rifle's much larger base. The same logic applies to penalties: flat penalties hurt low-base weapons more, while percentage penalties hurt high-base weapons more. Decide whether you are building around a flat number or a multiplier before you apply anything.

## Reading the color groups

The wiki groups oils by the positive trait they primarily affect, and the bottle color is a quick visual cue. Damage flat is dark yellow, damage percentage is dark red, RPM is pastel blue, recoil is mint green, spread is dark green, reload speed is mustard yellow, bullet speed is sky blue, bullet size is cobalt blue, and max durability is purple. Oils with multiple positive traits are black, currently Boulder Oil and Hyper Lead Oil.

Some traits are only ever positive: projectile amount, critical chance, ammo consume chance, bullet penetration, knockback, bullet bounces, bullet bounciness, and muzzle velocity. If an oil offers one of these, it is doing something you cannot get from a simple stat roll.

The negative traits matter just as much: disabled aiming, bullet weight, more drag, extra ammo consume chance, decreased accuracy while moving, decreased move speed, decreased jump power, decreased loot chance, disabled money drops, and disabled organ drops. A few are binary. Once aiming is disabled, a second oil that disables aiming adds no further penalty, which makes penalty stacking a legitimate strategy for close-range builds.

## The oils worth knowing first

The exact pool is large, and the official wiki maintains the full list. A handful of examples show how the trade-offs work in practice.

| Oil | Benefit | Penalty | Best used for |
|---|---|---|---|
| Add Damage Oil | +15 flat damage | None listed | Early-game pistols and SMGs with low base damage |
| Action Oil | +80% reload speed | +100% recoil | Weapons you fire in short bursts and reload often |
| Big Oil | +35 flat damage, +25% bullet size | Bullet drop x20, -20% bullet speed | Close-range shotguns and crowd clearing, not long-range |
| Boulder Oil | +20% damage, +1 bounce, +0.8 bounciness | Bullet drop x10 | Tight corridors and rooms with lots of hard surfaces |
| Critical Oil | +15% critical chance | None listed | Any weapon with a high fire rate or multiple pellets |
| Gemini Oil | +100% projectile amount | -30 flat damage, +0.7 spread | Low-base weapons where one extra projectile beats the flat loss |
| Hyper Lead Oil | +40% damage, +100% bullet speed | Bullet drop x40 | Short-range builds that can tolerate severe drop |
| Multishot Oil | +200% projectile amount | -70% damage, +40% spread | Point-blank rooms, or builds that do not care about direct damage |
| Penetration Oil | +1 penetration | None listed | Lined-up enemies and shield-like targets |
| Plop Back Oil | -20% ammo consume chance | +125% recoil | Single-shot or low-rate weapons with ammo problems |
| Muzzle Oil | +200% muzzle velocity | No durability increase | All-round early pick, especially on guns with short range |

Two of these deserve a warning. Big Oil and Hyper Lead Oil both multiply bullet drop. A x20 or x40 multiplier is not a small change; it turns a bullet into a mortar shell over distance. They are close-range oils despite the damage numbers. Boulder Oil is similarly misleading: the bounce is useful in a corridor, but the drop makes it a poor choice for any fight that starts beyond a few meters.

## Pairings that cancel or ignore penalties

The wiki's own strategy section points out that oils are best evaluated in pairs. Gemini Oil plus Add Damage Oil is the cleanest example: the -30 flat damage and +15 flat damage net out to -15, while you keep the +100% projectile amount and the spread penalty. On a low-base weapon, that is often a good trade. Plop Back Oil plus a second ammo-consumption reduction oil can push the chance to not consume ammo high enough that the recoil penalty is the only real cost.

Some penalties become irrelevant. A gun with a very low rate of fire will not suffer much from increased recoil if it has time to settle. A gun with a 100% chance not to consume ammo will never care about reload speed. A railgun-type projectile ignores bullet speed entirely, which is why a scroll such as Holy Fire can make bullet-speed penalties irrelevant.

The reverse is also true. Do not stack a percentage damage penalty on a weapon whose base damage is already low, and do not stack bullet drop on a weapon you intend to use at range. If you want to offset recoil and spread before committing to an oil, the [SULFUR attachments and weapon mods guide](/guides/attachments-and-mods-guide) covers the muzzle, sight, laser, and chamber slots.

## How to apply and remove oils

Applying an oil is free. Open your inventory, drag the oil onto a weapon with an empty enchantment slot, and confirm. You cannot apply the same oil twice to the same weapon, but you can apply different oils in any order; the order does not change the flat-then-percentage calculation.

Removing oils is not free. You need the Baptismal Font, a Church upgrade sold by Arthur for 10 Stamps. Once purchased, it appears next to the altar and removes enchantments from a weapon for a fee that starts at 50 SULF Coins and increases after each use. Arthur can reset the rising cost of Church services, but the fee still discourages constant re-oiling.

Do not confuse the Font with the Weapon Workbench. The Workbench sits next to Ralphie outside the Church and removes attachments for a fee. The Font handles oils and scrolls. Stripping a weapon completely requires both services, so budget for both.

## When to oil, and when to wait

Oil early, but oil cheaply. A level 1 weapon has one slot, and a single Add Damage Oil or Muzzle Oil can carry the first Caves run without creating a repair bill you cannot pay. Save the dramatic multi-oil builds for weapons you intend to keep through a full area, and do not fill every slot just because you can. Durability is the limiting resource in the early game, not damage.

Remember that oils are only one half of the enchantment system. A weapon with five oils and no scroll is a stat stick, not a build. The [SULFUR scrolls guide](/guides/scrolls-guide) explains how to pick the scroll first and use oils to cover its weaknesses.
