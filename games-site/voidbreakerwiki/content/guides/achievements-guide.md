---
title: "VOID/BREAKER Achievements Guide: All 80 and How to Unlock"
description: "All 80 VOID/BREAKER Steam achievements by category, with official global unlock rates, the ten published display names, and honest gaps where data is private."
category: "Achievements"
version: "1.0"
updated: "2026-12-08"
date: "2026-11-06"
keywords:
  - "void breaker achievement guide"
  - "void breaker achievements"
  - "void breaker trophy guide"
  - "void breaker 100 percent"
  - "void breaker completionist"
  - "void breaker hidden achievements"
  - "void breaker boss achievements"
  - "void breaker weapon mastery"
  - "void breaker ps5 trophies"
  - "void breaker platinum"
related:
  - beginner-guide
  - bosses-guide
  - tier-list
sources:
  - tier: "Third-party"
    title: "PSNProfiles - VOID/BREAKER trophies (PS5)"
    url: "https://psnprofiles.com/trophies/43371-voidbreaker"
    date: "2026-12-08 (read via search index; direct access returned 403)"
    text: "PSNProfiles lists a full PS5 trophy set with the Platinum VOID/BROKEN ('Unlock all trophies in VOID/BREAKER') and Gold Sub-Entity Dominance ('Kill 15 zone sub-entities')."
  - tier: "Third-party"
    title: "VGTimes - VOID/BREAKER PS5 trophies"
    url: "https://zh.vgtimes.com/games/voidbreaker/achievements-and-trophies/ps5/"
    date: "2026-12-08 (read via search index; direct access returned 403)"
    text: "VGTimes lists 49 PS5 trophies: Platinum VOID/BROKEN; Gold Subject: Apex (defeat 1473 enemies), Chaos Master (Chaos Level 30) and Sub-Entity Dominance; Silver Iron Iteration, Gold Iteration, Chaos Weaver (Chaos Level 20), Survivalist, Survivalist Pro, It's over 1000 and Subject: Elite; Bronze includes the six boss trophies and the :DECIMATED speed kills."
  - tier: "Third-party"
    title: "TrueAchievements - VOID/BREAKER (Game Preview) achievements"
    url: "https://i2.trueachievements.com/game/VOIDBREAKER-Game-Preview/achievements"
    date: "2026-12-08 (read via search index)"
    text: "The Xbox list carries 48 achievements worth 1,000 Gamerscore, including Sub-Entity Dominance."
  - tier: "Official"
    title: "Steam appdetails API - app 2615540 (achievements block)"
    url: "https://store.steampowered.com/api/appdetails?appids=2615540&l=english&cc=us"
    date: "2026-11-06 (accessed)"
    text: "Steam reports 80 achievements in total and highlights ten of them by name: GRAVAXIS:NULL, VOIDBUG:NULL and BLOCKMAW:NULL as hidden achievements, plus Root Access, GLASS/BREAKER, Five-Second Rule, Iron Iteration, Gold Iteration, Looper and Data Miner. The API does not include description text for any achievement."
  - tier: "Official"
    title: "Steam global achievement percentages (app 2615540)"
    url: "https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=2615540"
    date: "2026-11-06 (accessed)"
    text: "Steam publishes a global unlock percentage for each of the 80 achievements. The most common is ACH_FiveSecondRule at 67.2 percent; the six boss achievements run from 50.1 percent for Boss01 down to 1.1 percent for Boss06; the weapon mastery achievements for Pistol, Assault, Shotgun, SMG, Marksman, Sniper and LMG are all below 0.1 percent."
  - tier: "Official"
    title: "Steam announcement - 1.0 launch and patch notes (November 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848557880480269"
    date: "2026-11-04"
    text: "The 1.0 notes confirm that the game now has 80 Steam achievements in total, that Zone 6 and a finale boss were added, that the museum is the endgame hub, and that runs can be completed linearly across zones 01-06 after the narrative ends."
  - tier: "Official"
    title: "Steam announcement - ASCENSION major update (June 2026)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721196787"
    date: "2026-06-07"
    text: "ASCENSION states that a previous bug stopped the Root Access achievement from unlocking and that opening the hacks menu would pop it for affected players. It also confirms the Chaos Terminal loop and the Voltaic enemy variant that can disable parts of the player's kit."
---

# VOID/BREAKER Achievements Guide: All 80 and How to Unlock

VOID/BREAKER has 80 Steam achievements. Steam publishes the global unlock rate for every one, but only shows ten display names on the store API and keeps the description text in the client. This guide works from that data, names what is public, and marks what is not rather than inventing conditions.

## What Steam actually publishes

Two official datasets are available:

1. **The store API.** It reports 80 total achievements and highlights ten by name: `GRAVAXIS:NULL`, `VOIDBUG:NULL` and `BLOCKMAW:NULL` are hidden; `Root Access`, `GLASS/BREAKER`, `Five-Second Rule`, `Iron Iteration`, `Gold Iteration`, `Looper` and `Data Miner` are visible. [Official]
2. **The global percentages API.** It returns all 80 achievements with an unlock rate, using internal identifiers such as `ACH_Boss01` or `ACH_PistolMastery`. [Official]

What is missing is the description text. Steam's public API does not expose it, and the community achievements page was not reachable from this machine. So where this guide names a condition, it is either stated by the developer or inferred from the identifier — and inference is labelled as inference.

## VOID/BREAKER Trophy Guide: PS5 and Xbox

Steam is not the only list. The PS5 version ships a separate trophy set, and third-party trackers list 49 trophies including the Platinum **VOID/BROKEN** ("Unlock all trophies in VOID/BREAKER"). [Third-party] The Xbox version uses a 48-achievement, 1,000 Gamerscore list. [Third-party] Neither count matches Steam's 80, so a Steam checklist cannot be used as a trophy checklist.

| Trophy tier | Examples | What it asks | Planning note |
|---|---|---|---|
| Platinum | VOID/BROKEN | Unlock every other trophy | Save cleanup for after the campaign |
| Gold | Subject: Apex; Chaos Master; Sub-Entity Dominance | 1,473 kills; Chaos Level 30; 15 zone sub-entities | Long-tail grinds, not story pickups |
| Silver | Iron Iteration; Gold Iteration; Chaos Weaver; Survivalist Pro | Hard and Insanity clears; Chaos Level 20; no damage in a boss fight | Difficulty and challenge layers |
| Bronze (boss) | GRAVAXIS:NULL to IDRIS:NULL | Defeat each zone boss | Comes from finishing zones 01–06 |
| Bronze (speed) | The six :DECIMATED trophies | Boss speed kills | Third-party lists report a three-minute limit |

Two conditions are worth planning around. `Survivalist` and `Survivalist Pro` are no-damage trophies — one for an area clearance and one for a boss fight — so they reward a clean run rather than a fast one. [Third-party] `It's over 1000` asks for 1,000 or more damage in a single hit, and `Subject: Apex` asks for 1,473 kills, which makes it a long-tail grind alongside the weapon masteries. [Third-party]

The practical route is the same as the Steam route: finish the campaign first, then layer difficulty, Chaos and the named boss conditions. The platform difference is bookkeeping, not strategy.

## The progression wall, in numbers

These are the twenty most-unlocked achievements in the game. They measure how far players get, not how hard anything is.

| Achievement ID | Global unlock |
|---|---|
| ACH_FiveSecondRule | 67.2% |
| ACH_Boss01 | 50.1% |
| ACH_Boss02 | 34.2% |
| ACH_Boss03 | 28.2% |
| ACH_RootAccess | 14.2% |
| ACH_Boss04 | 10.9% |
| ACH_NewPayload | 8.5% |
| ACH_GlassBreaker | 7.8% |
| ACH_FatalError | 7.8% |
| ACH_SubjectNewbie | 7.7% |
| ACH_GameBreaker | 7.4% |
| ACH_SwitchUp | 6.7% |
| ACH_HardLoop | 6.5% |
| ACH_Survivalist | 5.9% |
| ACH_Jackpot | 5.6% |
| ACH_GravaxisDecimated | 5.1% |
| ACH_Corrupt | 5.1% |
| ACH_Boss05 | 5.0% |
| ACH_Looper | 4.6% |
| ACH_ILikeOptions | 4.0% |

The shape of that table is the story of the game. Two thirds of players get `Five-Second Rule`, half beat the first boss, and roughly one in twenty reaches Boss 05. That is a normal roguelite funnel, and it means most achievements below 5% are late-game or challenge content rather than early-game misses.

## Boss achievements

Six achievements track zone bosses in order. Steam does not publish which name belongs to which slot beyond Boss 01, which the patch notes tie to Gravaxis. [Official]

| Achievement ID | Global unlock | Notes |
|---|---|---|
| ACH_Boss01 | 50.1% | Gravaxis, per the official patch note linking Boss 01 to the name [Official] |
| ACH_Boss02 | 34.2% | Second zone boss |
| ACH_Boss03 | 28.2% | Third zone boss |
| ACH_Boss04 | 10.9% | Fourth zone boss |
| ACH_Boss05 | 5.0% | Voidweaver, the Zone 05 boss named in ASCENSION [Official] |
| ACH_Boss06 | 1.1% | Zone 6 finale boss added at 1.0 [Official] |

A second layer of boss achievements sits alongside them. `ACH_GravaxisDecimated`, `ACH_VoidbugDecimated`, `ACH_BlockmawDecimated`, `ACH_TridentDecimated`, `ACH_VoidweaverDecimated` and `ACH_IdrisDecimated` are named after individual bosses, and their rates are much lower than the corresponding boss kills. `ACH_GravaxisDecimated` is 5.1% against 50.1% for `ACH_Boss01`. [Official]

The identifier "Decimated" points to a condition beyond simply winning the fight. Third-party trophy trackers describe the six :DECIMATED trophies as boss speed kills, reported as kills under three minutes. [Third-party] The developer has not published the condition on Steam, so treat the exact timer as community-reported until the in-game trophy tile confirms it.

There are also `ACH_IgnitDominance`, `ACH_SubEntityDominance` and `ACH_ApexDominance`, which share the "Dominance" suffix and are all at 0.0–0.1%. Whatever they track, they are among the rarest completions in the game. [Official]

## Weapon mastery achievements

Steam lists a separate mastery achievement for seven weapons. All of them are below 0.1% globally. [Official]

| Achievement ID | Weapon |
|---|---|
| ACH_PistolMastery | Pistol |
| ACH_AssaultMastery | Assault Rifle |
| ACH_ShotgunMastery | Shotgun |
| ACH_SMGMastery | SMG |
| ACH_MarksmanMastery | Marksman |
| ACH_SniperMastery | Sniper Rifle |
| ACH_LMGMastery | LMG |

The existence of these seven is the clearest official confirmation of the base weapon roster. [Official] The near-zero rates tell you something useful about design: mastery is a long-tail grind, not something you pick up by finishing the campaign with a gun.

`ACH_FullArsenal` and `ACH_Gunstoppable` sit in the same 0.0% band and, by identifier, look like collection or total-kill milestones. [Unconfirmed]

## Challenge, chaos and loop achievements

The Chaos Terminal unlocks after Zone 3 and turns difficulty modifiers into rewards. [Official] A cluster of achievements matches that system:

| Achievement ID | Global unlock | Reading |
|---|---|---|
| ACH_ChaosStarter | 0.3% | First Chaos Mission, by identifier |
| ACH_ChaosBringer | 0.2% | Chaos progression |
| ACH_ChaosWeaver | 0.0% | Advanced chaos |
| ACH_ChaosMaster | 0.0% | Chaos completion |
| ACH_HardLoop | 6.5% | Higher difficulty loop |
| ACH_InsanityLoop | 2.1% | Higher still |
| ACH_DeathLoop | 0.0% | Extreme loop |

The loop achievements are more common than the chaos ones, which fits the unlock order: you can raise difficulty before you can run Chaos Missions. [Official]

## Economy, collection and oddities

Several identifiers point at economy behaviour rather than combat:

| Achievement ID | Global unlock |
|---|---|
| ACH_BigSpender | 0.6% |
| ACH_BigSaver | 0.2% |
| ACH_BigBuyer | 0.0% |
| ACH_UnspentFortune | 0.1% |
| ACH_TreasureHunter | 0.1% |
| ACH_Hoarder | 1.2% |
| ACH_Jackpot | 5.6% |
| ACH_PropHunter | 2.0% |

`ACH_PropHunter` sits at 2.0%, which is high for a collectible-style achievement and suggests it is tied to the destruction system rather than to hidden pickups. [Unconfirmed]

## The three hidden achievements

`GRAVAXIS:NULL`, `VOIDBUG:NULL` and `BLOCKMAW:NULL` are flagged hidden by Steam. [Official] Hidden achievements in Steam are typically story or boss spoilers, and these three are named after bosses, so the safe reading is that they unlock through those fights. The exact trigger is not published.

If you are hunting them, the practical approach is the same as for any hidden boss achievement: complete the fight under different conditions and watch which one pops.

## How to read a global unlock percentage

Steam's percentage is the share of all players who own the game and have unlocked the achievement. It is not a difficulty score, and it is not a completion rate among active players.

Three consequences follow. First, the number only falls over time for most achievements, because new buyers dilute it. Second, a 0.0% figure is rounded: it means fewer than 0.05% of owners, not nobody. Third, an achievement can be easy but unpopular — `ACH_FiveSecondRule` at 67.2% is common because almost everyone triggers it, not because it is a test of skill. [Official]

That is why this guide uses percentages to describe the campaign funnel and never to describe difficulty.

## A realistic order to clear the list

The achievement set has a natural order, and fighting it wastes time.

**Stage one: finish the campaign.** Boss01 through Boss06, plus the story achievements, come from simply playing through zones 01 to 06. Boss06 sits at 1.1%, so most owners have not done this. [Official]

**Stage two: raise the loop difficulty.** `ACH_HardLoop` at 6.5% and `ACH_InsanityLoop` at 2.1% are the difficulty ladder, and they are far more common than the chaos set, which means players reach them earlier. [Official]

**Stage three: unlock the Chaos Terminal.** It opens after Zone 3 and converts modifiers into Chaos Missions and Fragments. [Official] The chaos achievements sit at 0.0–0.3%, so this is where the list becomes a project.

**Stage four: pick one weapon and stay on it.** Seven mastery achievements at under 0.1% each are not something you spread across a full arsenal in a single campaign. [Official] Choose the weapon your build already supports and let the mastery counter run.

**Stage five: chase the named boss conditions.** The "Decimated" and "Dominance" achievements are the long tail. Their conditions are not published, so they are the last thing to target, not the first.

## Practical completion advice

**Finish the campaign first.** Boss01 through Boss06 are the spine of the list, and Boss06 is the rarest boss achievement at 1.1%. [Official] Everything else is easier once the full zone set is unlocked, including linear runs across zones 01–06. [Official]

**Do not chase mastery early.** All seven weapon mastery achievements are below 0.1%, which means they are long grinds by design. [Official] Pick one weapon you enjoy and let mastery accumulate rather than spreading kills across seven guns.

**Buy the Recycler hack.** Recycling unwanted mods into credits makes shop and mod economies much less punishing, which in turn makes challenge runs more consistent. [Official]

**Use the Chaos Terminal after Zone 3.** It is the only route to Chaos Fragments and the 16 chassis tied to them, and several achievements sit behind that loop. [Official]

**Check the hacks menu if Root Access will not pop.** The developer shipped a fix for exactly this and noted that opening the hacks menu would pop it for affected players. [Official]

**Expect 0.0% achievements to be grinds, not secrets.** Rates are rounded to one decimal place, so 0.0% means "under 0.05%", not "nobody". Several of those are simply long-tail completion goals. [Official]

## FAQ

**How many achievements does VOID/BREAKER have?**
80 on Steam. [Official]

**Are there PlayStation trophies?**
Yes. Third-party trackers list a 49-trophy PS5 set including the Platinum VOID/BROKEN. [Third-party] The PlayStation Store listing used here does not state the count.

**Does the Steam version share achievements with Xbox?**
No. Steam achievements, Xbox achievements and PlayStation trophies are separate lists on separate platforms. [Official]

**What is the rarest achievement?**
Several sit at 0.0% in Steam's rounded data, including the weapon mastery set and several chaos achievements. Steam does not publish a single definitive rarest entry. [Official]

## Related guides

The [Boss Guide](/guides/bosses-guide) covers the fights behind the six boss achievements. The [Weapons and Unlocks guide](/guides/weapons-and-unlocks) covers the mastery tracks. The [Beginner Guide](/guides/beginner-guide) covers the systems you need before chasing the late-game list.
