---
title: "Tyr Armor and Penetration Guide: Weak Spots and Overmatch"
description: "How Tyr armor works in December 2026: the 25% yellow armor threshold, overmatch examples, penetration changes, weak spots and the module system explained."
category: "Guides"
version: "1.0"
updated: "2026-12-16"
date: "2026-12-16"
keywords:
  - tyr armor
  - tyr tank armor
  - how armor works tyr
  - tyr penetration
  - tyr overmatch
  - tyr weak spots
  - tyr modules
  - tyr tank stats guide
related:
  - spotting-camouflage-guide
  - builds-shells-components-guide
  - tanks-list
  - beginner-guide
sources:
  - tier: "Official"
    text: "Steam store page and appdetails API: armor profiles that can be angled and positioned to deflect shots, and deliberate shots that disable enemies. https://store.steampowered.com/app/2445260/Tyr/ (checked 2026-12-16)"
  - tier: "Official"
    text: "Steam News patch notes: October 22 armor system changes (yellow armor threshold 10% to 25%, armor rebalancing), October 15 balance philosophy post, and per-tank armor and penetration changes from August 13, September 10, October 8, October 22, November 9 and December 3, 2026. https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2445260 (checked 2026-12-16)"
  - tier: "Community"
    text: "TyrHQ Armor and Modules community guide: reported penetration range and module categories; treated as community-reported because Stoke Games has not published a full armor or module table. https://www.tyrhq.com/guides/armor-and-modules (checked 2026-12-16)"
---

# Tyr Armor and Penetration Guide: Weak Spots and Overmatch

Armor in Tyr is not a single health bar. Every tank has an armor profile that can be angled and positioned to deflect shots, and the October 22, 2026 patch rebuilt the rules around a higher yellow armor threshold. This page explains what the official notes confirm about armor, penetration, overmatch and weak spots, and marks community-reported numbers clearly.

## The Three Armor States: Red, Yellow, Green

Stoke Games' October 22, 2026 patch notes describe the armor system changes as intended to give tank classes more points of interaction. The headline change is that the yellow armor threshold rose from 10% to 25% of the armor's thickness, with tank armor thicknesses adjusted around that change.

The notes explain the design goal directly: yellow armor is meant to create intermediate areas of effectiveness where shooters have a chance for opportunistic hits and heavies feel their armor bounce shots harmlessly. The October 22 patch notes name the yellow zone explicitly; the red and green labels below are the conventional shorthand for the reliable-penetration and bounce outcomes:

| Zone | What it means in the October 22 notes | Practical takeaway |
|---|---|---|
| Red | The shell penetrates reliably | Aim here with confidence |
| Yellow | Intermediate zone: bounce or opportunistic penetration | Good for chancy shots against angled armor |
| Green | The shot bounces harmlessly | Do not waste a reload here |

The exact color thresholds are a numbered rule, but Stoke Games warns that individual armor values were adjusted in the same patch, so a shot that penetrated a plate in September may bounce after October 22. Always check the most recent patch notes before assuming a former weak spot still works.

## Overmatch: When Armor Stops Mattering

Overmatch is the rule that lets a sufficiently powerful shell ignore thin armor. Official patch notes mention it explicitly several times:

| Date | Quote or summary from the official patch notes | What it means |
|---|---|---|
| September 10, 2026 | Seeker tracks raised from 12mm to 16mm: "this prevents the tracks from being an overmatch against 60mm pen" | Thin plates below the overmatch threshold can be penned even at flat angles |
| October 22, 2026 | Ark top hull armor reduced so the whole vehicle is "an overmatch for 70mm pen and above" | Higher-penetration guns now have a reliable shot on Ark's roof |
| December 3, 2026 | Alecto hull armor reduced from 12mm to 11mm so HE shells "can now overmatch and automatically penetrate" | Raw plate thickness matters more than the angle on very light armor |

The design lesson for players is simple. Raised yellow armor zones reward heavies that angle and protect their hull, but thin-skinned light tanks cannot rely on angle alone against high-caliber high-explosive or high-penetration shells.

## Penetration Values and Changes

Stoke Games has not published a complete penetration table for every tank. The official notes give individual numbers when they change. The community TyrHQ armor guide reports a general range of about 50mm penetration for light guns such as Ikarus and Fuse up to 90mm for Ark; treat that range as community-reported, not an official stat sheet. The confirmed official changes are:

| Tank | Change | Date | Source |
|---|---|---|---|
| Parallax | Base penetration lowered from 80mm to 70mm | November 9, 2026 | Patch Notes 11/9/26 |
| Alecto | Turret mantlet armor 40mm to 22mm; hull armor 12mm to 11mm | December 3, 2026 | Patch Notes 12/3/2026 |
| Atlas | Turret cheek armor 85mm to 83mm | October 22, 2026 | Patch Notes 10/22/2026 |
| Rook | Mantlet weak spot armor 60mm to 50mm | August 13, 2026 | Full Stack dev update |
| Helio | Turret ear armor 65mm to 45mm; front and rear plates made more readable | August 13, 2026 | Full Stack dev update |
| Ark | Top hull armor reduced; overmatch for 70mm penetration and higher | October 22, 2026 | Patch Notes 10/22/2026 |
| Seeker | Track armor 12mm to 16mm | September 10, 2026 | Patch Notes 9/10/2026 |
| Alecto | Base max health 1000 to 1050 (survivability, not armor) | October 22, 2026 | Patch Notes 10/22/2026 |

For the full roster context behind these names, see the [Tyr tank list](/guides/tanks-list).

## Weak Spots and How to Angle

Official notes repeatedly identify specific armor features you can aim at or hide:

- **Atlas** is built around its frontal armor; the developers say making it porous would remove the reason to bring it. Its turret cheeks and lower plates remain the places to investigate, and the December 3 note fixed its gun depression to -10 degrees.
- **Rook** has a mantlet weak spot that was reduced to 50mm, making it sturdier than before but still a target.
- **Helio** has turret "ear" plates at 45mm and more clearly readable rear and inner front armor.
- **Ark** has a gun module weak spot behind the barrel; the October 22 notes removed the non-module opening in the center of that weak spot.
- **Alecto** now has less blocking ability after its mantlet and hull armor cuts, which makes ridge peeking riskier.
- **Tricera** has extremely strong upper armor but a vulnerable lower hull. Hull-down positioning is the intended play.
- **Pyre**, arriving with the December 17 Ignite Update, has weak rear critical spots including a large fuel tank. Keep its back to a wall.

Angling works because shots that hit thick plates at an angle are more likely to bounce. The classic heavy tank pattern is to hide the lower hull behind terrain, turn the front plate slightly, and avoid exposing the side or rear. Light tanks generally cannot angle their way out of a mistake; use speed and concealment instead.

## Modules and Disabling Shots

The Steam store description says careful positioning and slow, deliberately placed shots are what disable enemies. Official patch notes mention module damage and specific module weak spots: Ark's gun module behind the barrel, the "flight transform" module on Ikarus, and the Relentless Adapter component which triggers when an enemy source breaks a module. The TyrHQ community guide lists seven module types including ammunition racks, engines and treads; Stoke Games has not published that full list in one place, so treat the exact category count as community-reported.

Breaking a module can disable a key part of a tank's kit, which is why weak-spot shots and components that interact with modules matter. For example, the December 3 notes say the Relentless Adapter's trigger was changed in October to fire only when an enemy source successfully breaks a module rather than whenever a module is damaged.

## Defensive Components and Bounce Synergy

Armor interacts with components that reward deflection. The clearest example is Densifier, introduced with Tricera on October 22: bouncing an enemy shot increases maximum health by 16 and heals the same amount, while getting hit triggers half that effect. Adaptive Hardening, another defensive component, had its full-stack time increased from 20 seconds to 40 seconds on November 19, which the developers said limits its invisible value in non-extended fights. See the [builds and components guide](/guides/builds-shells-components-guide) for the full list.

## Practical Armor Rules for Every Match

1. **Check the date of any armor advice.** Tyr changes values every mid-month and end-of-month patch; September guides do not reflect the October 22 threshold change.
2. **Aim for named weak spots rather than the center of mass.** Rook's mantlet, Helio's ears, Ark's roof and Pyre's fuel tank are documented examples.
3. **Treat light tanks as overmatch targets.** Very thin plates, such as Alecto's hull after December 3, can be penetrated automatically by high-explosive or heavy shells.
4. **Hide the lower hull in heavy tanks.** Tricera's design note is the model for the whole class.
5. **Use bounce-synergy builds deliberately.** Densifier rewards angling and baiting shots at well-armored faces.

If you want to understand why some shots never happen because the enemy was never seen, read the [spotting and camouflage guide](/guides/spotting-camouflage-guide). For how these values fit the current meta, see the [tier list](/tier-list) and the [beginner guide](/guides/beginner-guide).
