---
title: "Defilade Soldier AI Guide: Cover, Morale and AI Generals"
description: "Defilade soldier AI explained: how smart soldiers pick cover, lose morale and surrender, how the AI generals differ, and what the December 29 update changed."
category: "Mechanics"
version: "Early Access v0.1.281 + AI updated 2026-12-29"
updated: "2026-12-31"
date: "2026-12-31"
keywords:
  - defilade ai
  - defilade game ai
  - defilade rts ai
  - defilade ai types
  - defilade ai reddit
  - defilade soldier ai
  - defilade smart soldiers
related:
  - defilade-beginner-guide
  - defilade-game-modes-and-factions
  - defilade-trenches-buildings-cover
  - defilade-patch-notes-and-roadmap
  - defilade-air-and-vehicles-guide
  - defilade-release-date-price-and-platforms-faq
sources:
  - tier: "Official"
    title: "Steam Community — developer pinned thread 'The Truth About Defilade's AI Soldiers' (RBGames)"
    url: "https://steamcommunity.com/app/5246700/discussions/0/569305916520853323/"
    date: "2026-12-31"
    text: "In a basic RTS example, a unit might perform one visibility check against an enemy. In Defilade, a single soldier can evaluate 26 different cover positions, checking whether he's hidden when crouching and whether he can see the enemy when peeking out. 1 soldier - 1 vs. 52 checks; 10 soldiers - 10 vs. 520 checks; 100 soldiers - 100 vs. 5,200 checks; 500 soldiers - 500 vs. 26,000 checks. I ran a test with 100 soldiers against 100 soldiers, with absolutely no graphics being rendered. In just 10 seconds, the AI performed: 36,300 evaluations of potential cover positions, 20,669 checks to determine whether something was physically blocking a line through the environment, 5,980 of those checks specifically to determine whether soldiers could hide behind cover or peek out. That's over 2,000 individual line checks every single second. This is why even 2v2 is a big ask at the moment, let alone 3v3, 4v4 or 5v5."
  - tier: "Official"
    title: "Steam Community — developer pinned thread 'Defilade Dev Disclaimer' (RBGames)"
    url: "https://steamcommunity.com/app/5246700/discussions/0/574934148152608460/"
    date: "2026-12-31"
    text: "Every guy spawns with his own aggression, discipline, patience and reaction time, so no two react the same. They have names and ranks and get promoted for what they do in the fight, veterans shoot straighter, recover quicker and jam less. Rounds cracking past them pin them down, they keep their heads down and sometimes blind fire over the wall. Morale builds up... when they break they run, and if they're cut off they surrender. In buildings nobody surrenders, it gets fought out. They only know what they or their squad spotted or heard, stay out of sight long enough and they lose you. Orders aren't instant, under fire they move cover to cover and a pinned guy waits a few seconds before he pushes on. There are multiple assault drills at the bottom middle when a squad is selected. The default is more of a 'follow orders even if I die', the rest are based on real world military drills."
  - tier: "Official"
    title: "Steam News — AI Soldier Logic & Balances Update! (December 29, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-29 (published); 2026-12-31 (re-read via Steam News API)"
    text: "This is the biggest change to the soldiers since early access started. More than a hundred small fixes to how they pick cover, when they move and when they stay. Your soldiers and the enemy both play by them. Soldiers in a trench, in a house or on a roof stay there when you order them to shoot somebody they can already hit. Before, they climbed out and ran at him. Soldiers you send into a building now go through all of it, floor by floor, up to the roof, until nobody is left. CLEAR BUILDING, the button, clears the whole building too. AI SUPPLY is now called DIFFICULTY. It goes from extremely easy at 25 percent to extremely hard at 400 percent. 100 percent is the game as it was. GAMBIT V2 is still the opponent you start with."
  - tier: "Official"
    title: "Steam News — GAMBIT AI Update: v0.1.275 (December 25, 2026) and Defilade Early Access Is Finally Here! (December 15, 2026)"
    url: "https://store.steampowered.com/news/app/5246700"
    date: "2026-12-25 / 2026-12-15 (published); 2026-12-31 (re-read via Steam News API)"
    text: "GAMBIT, the new AI commander, is now in the game for everyone. He is the first bot in SKIRMISH, from 1v1 to 3v3 and in matches with three sides, in single player and in a lobby. He gathers his army before he attacks, comes around the side and raids your bases. ECHELON is the general you play against by default now in SKIRMISH and FRONTLINES... it sends its squads out in pairs and gives each pair a vehicle when it has them, checks the whole route before a group goes, comes straight down the middle, swings wide or hits you on both sides at once, and comes back for the flags you took behind it. DEM... answers the tricks people used to beat the AI with wider flanks, a lot of mines and surprises."
  - tier: "Official"
    title: "Steam store page — Defilade (SOLDIERS THAT THINK & PLAN)"
    url: "https://store.steampowered.com/app/5246700/Defilade/"
    date: "2026-12-31"
    text: "The soldiers think a lot and i mean a lot! Almost every single object, vehicle even trees standing or blown off, gets used as cover. They heal, plan rescues, execute deep trench warfare, garrison buildings and roof tops, fight in tunnel systems and medic teams even use stretchers to pick wounded up from the battlefield. When one of the medics gets killed the other medic will put down he's stretcher and drag the soldier. Soldiers have multiple different real world Drill simulation tactics coded into them, when it's on auto they will choose the most appropriate drill for the situation on hand and execute it automatically."
  - tier: "Community"
    title: "Steam Community discussions (AI generals differences, ATGM setup)"
    url: "https://steamcommunity.com/app/5246700/discussions/"
    date: "2026-12-31"
    text: "There is Gambit, Echelon, Spearhead, Dem, but there seem to be no help texts. Gambit comes round the side, raids your bases and supply road, and can attack from 3:30. Echelon attacks steadily with squads and vehicles, even against the odds. Spearhead builds up and waits until it is about 1.8 to 1 ahead. Dem goes at 1.5 to 1 and lays a lot of mines. The usual reason for a silent ATGM team is that it is still packed. Use DEPLOY ATGM or hold right click and drag before the tanks come, because setup takes 20 seconds."
  - tier: "Community"
    title: "Steam reviews (top-rated and most recent, English)"
    url: "https://steamcommunity.com/app/5246700/reviews/?browsefilter=toprated&p=1&b=english"
    date: "2026-12-31"
    text: "Your soldiers forget that bullets hurt so they wanna stop them with their face. Your soldiers forget what trenches are for sooo they stay out in the open... The problem is when the game gets to the stage it's supposed to be ready for - medium/large scale battles. The AI needs tweaks badly... I'd wait a bit to buy it. Let them work out the AI issues first."
---

# Defilade Soldier AI Guide: Cover, Morale and AI Generals

Defilade's central selling point is an AI soldier system where every soldier evaluates cover, builds morale, gets promoted, jams his rifle and can surrender on his own. The developers have published detailed notes on how it works. This guide gathers the official mechanics — cover checks, morale, rescues and the AI generals — and explains the December 29 update.

## What is the "smart AI soldier" system?

The Steam store page describes the game as "an ambitious real-time strategy game that brings a never-before-seen smart AI soldier system to the genre" ([Official]). Its feature block is titled **SOLDIERS THAT THINK & PLAN**: "Almost every single object, vehicle even trees standing or blown off, gets used as cover. They heal, plan rescues, execute deep trench warfare, garrison buildings and roof tops, fight in tunnel systems and medic teams even use stretchers to pick wounded up from the battlefield."

The developer's pinned "Defilade Dev Disclaimer" thread sets expectations: "it was never meant to be a point and click type of RTS." The AI soldiers have "a lot of variables happening constantly… They get pinned, they get hurt, they lose their nerve, they run low on ammo, and every single one of them is making his own call in the moment. None of it is scripted. It's also CPU hungry" ([Official]).

## How does a single soldier decide where to take cover?

The pinned technical thread **The Truth About Defilade's AI Soldiers** gives the numbers ([Official]):

> "In a basic RTS example, a unit might perform one visibility check against an enemy. In Defilade, a single soldier can evaluate 26 different cover positions, checking whether he's hidden when crouching and whether he can see the enemy when peeking out."

That produces the cost table the developer published:

| Unit count | What it checks |
|---|---|
| 1 soldier | 1 visibility vs. **52 checks** |
| 10 soldiers | 10 vs. **520 checks** |
| 100 soldiers | 100 vs. **5,200 checks** |
| 500 soldiers | 500 vs. **26,000 checks** |

The same thread reports a rendering-free test of 100 soldiers against 100: in ten seconds the AI performed **36,300** evaluations of cover positions, **20,669** line-of-sight-blocking checks and **5,980** hide-or-peek checks — "over 2,000 individual line checks every single second." The paper cost of that is the reason the developer says "even 2v2 is a big ask at the moment" and why frame rate falls as the soldier count grows.

The cover system also treats moving objects as cover: "Even vehicles are recognised as moving cover, meaning soldiers have to constantly recalculate their positions as those vehicles move" ([Official]).

## What personal traits does each soldier have?

Every soldier is different from the moment he spawns ([Official], Dev Disclaimer):

- **Aggression, discipline, patience and reaction time** — "so no two react the same".
- **Names and ranks**, and promotion "for what they do in the fight". Veterans "shoot straighter, recover quicker and jam less".
- **Suppression:** "Rounds cracking past them pin them down, they keep their heads down and sometimes blind fire over the wall."
- **Morale:** "soldiers dying next to them, getting hit, low ammo, getting flanked, a tank rolling up" all wear it down. "When they break they run, and if they're cut off they surrender."
- **Surrender exception:** "In buildings nobody surrenders, it gets fought out."
- **Limited awareness:** "They only know what they or their squad spotted or heard, stay out of sight long enough and they lose you."

## What happens when a soldier is wounded or killed?

The Dec Disclaimer lists a rescue chain the game plays out on-screen ([Official]):

- "They drag the wounded to cover and the medic gets to work, sometimes they even throw a rope to pull a guy in."
- "A friendly helps up a guy knocked down by a blast, and wounded guys patch themselves up behind cover."
- "They run low on ammo and one guy grabs the ammo box and hands it out."
- "Rifles jam and they clear it behind cover."
- "They call out, talk and even argue about which side to flank."
- "They scatter from grenades and get back in position."

The Steam page adds that "medic teams even use stretchers to pick wounded up from the battlefield" and, if one medic dies, "the other medic will put down he's stretcher and drag the soldier" ([Official]). On October 22 the developer also described a "rope rescue: a guy throws a rope from cover and hauls the wounded man in" and that "tank crews who bail out stay with you as soldiers" ([Official]).

## What do the assault drills do?

When a squad is selected, the bottom-middle of the screen offers **assault drills** ([Official], Dev Disclaimer): "The default is more of a 'follow orders even if I die', the rest are based on real world military drills." The official store page says that when "it's on auto they will choose the most appropriate drill for the situation on hand and execute it automatically."

Drills "take time to execute" and the squad previews its plan: "pick a drill and the squad shows its planning just above the drills bar, and when the plan is made the waypoints draw in bigger and stronger for a moment before they settle" ([Official], December 21, 2026). Because "orders aren't instant, under fire they move cover to cover and a pinned guy waits a few seconds before he pushes on", the drill choice is the main control you have over how a squad fights.

## What changed in the December 29, 2026 AI update?

The December 29 **AI Soldier Logic & Balances Update** is, in the developer's words, "the biggest change to the soldiers since early access started. More than a hundred small fixes to how they pick cover, when they move and when they stay. Your soldiers and the enemy both play by them" ([Official]). The headline changes:

| Area | Change after December 29 |
|---|---|
| Trench / house / roof | Soldiers "stay there when you order them to shoot somebody they can already hit. Before, they climbed out and ran at him." |
| Re-orders | "Clicking the same enemy again no longer starts the whole attack over." |
| Buildings | Whole squad goes "floor by floor, up to the roof"; **CLEAR BUILDING** clears the whole building; roof exits gather and throw grenades first |
| HOUSE ASSAULT | "When the first soldiers of a HOUSE ASSAULT are hit, the rest of the squad goes in." |
| Wounded | "Wounded soldiers who lie under fire are pulled in with a rope from cover." |
| Difficulty | **AI SUPPLY** renamed **DIFFICULTY**, from 25% (extremely easy) to 400% (extremely hard); "GAMBIT V2 is still the opponent you start with." |
| Air defence | "10 percent stronger" |
| Artillery | Grad reaches "20 percent further" and spreads "15 percent wider"; howitzer reaches "15 percent less far" |

## What is the difference between the AI generals?

The game ships several AI commanders, each with a different plan. The official December 15 launch post describes two ([Official]): **ECHELON** is "the general you play against by default now in SKIRMISH and FRONTLINES" — it "sends its squads out in pairs and gives each pair a vehicle when it has them, checks the whole route before a group goes, comes straight down the middle, swings wide or hits you on both sides at once, and comes back for the flags you took behind it." **DEM** is "a new AI general that answers the tricks people used to beat the AI with wider flanks, a lot of mines and surprises."

The December 25 **GAMBIT AI Update: v0.1.275** added **GAMBIT** as "the first bot in SKIRMISH, from 1v1 to 3v3 and in matches with three sides" and it "gathers his army before he attacks, comes around the side and raids your bases" ([Official]). A community post summarises the four bots as: "Gambit comes round the side, raids your bases and supply road, and can attack from 3:30. Echelon attacks steadily with squads and vehicles, even against the odds. Spearhead builds up and waits until it is about 1.8 to 1 ahead. Dem goes at 1.5 to 1 and lays a lot of mines" ([Community]).

The game's in-game **WIKI** explains the modes, orders and units, but the December 17 patch notes say it is "in english for now" ([Official]) — there is no official per-bot strategy page.

## What do players say about the AI?

Steam reviews split on the AI. Longer reviews complain about its behaviour in "medium/large scale battles" — "Your soldiers forget that bullets hurt so they wanna stop them with their face. Your soldiers forget what trenches are for sooo they stay out in the open" ([Community]). One recommends "wait a bit to buy it. Let them work out the AI issues first" ([Community]). Others praise exactly the opposite: "The developer continues to shoot updates" ([Community]).

Keep in mind that the biggest AI patch landed on December 29, 2026; reviews written before that date describe an older build. The patch notes for December 26 alone list dozens of soldier pathing and behaviour fixes ([Official]).

## Practical tips for working with the AI

- **Trust the drills, not the micro.** Pick the drill that fits the ground before the fight starts ([Official]).
- **Give squads time.** Orders are deliberately slow, and a pinned soldier waits "a few seconds" before moving again ([Official]).
- **Use the cover report.** Hold CTRL with a unit selected "to see exactly what it can see" ([Official]).
- **Pull back to break contact.** If you stay out of sight long enough, the enemy soldiers lose you ([Official]).
- **Use the enemy's blind spot.** The AI "only knows what its own men have seen" ([Official]) — approach from a side it has not scouted.
- **Report bugs with L.** The dev asks for broken pathfinding reports "with the 'L' hotkey" ([Official]).

For the wider picture — modes, factions and what to play — see the [modes and factions guide](/guides/defilade-game-modes-and-factions); for the building-by-building picture of cover and trenches, see the [trenches, buildings and cover guide](/guides/defilade-trenches-buildings-cover). New to the game? Begin with the [beginner guide](/guides/defilade-beginner-guide).
