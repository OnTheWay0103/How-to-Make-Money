---
title: "Sephiria Defense vs Evasion: Caps, Toughness Explained"
description: "Sephiria Defense vs Evasion: what the caps and curves are, why Defense beats dodge in most runs, and what the unused Toughness stat actually does."
category: "Guides"
version: "1.1.5"
updated: "2026-12-30"
date: "2026-12-30"
keywords:
  - "sephiria defense vs evasion"
  - "sephiria defense cap"
  - "sephiria evasion cap"
  - "sephiria dodge chance cap"
  - "sephiria toughness stat"
  - "sephiria defense useless"
  - "sephiria defensive stats"
  - "sephiria damage reduction"
related:
  - stats-explained-guide
  - artifacts-guide
  - builds-guide
  - costume-stats-and-character-unlocks-guide
  - patch-1-0-31-build-changes-guide
sources:
  - tier: "Official"
    title: "Sephiria 1.1.3 Update (Steam announcement, app 2436940) — weapon upgrades that scale with Evasion"
    url: "https://store.steampowered.com/news/app/2436940/view/1849192144187088"
    date: "2026-11-13 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30 (gid 1849192144187088, 2026-11-13). Weapon upgrade lines that read Evasion as an offensive stat: 'You can no longer use Special Attack: Parry, but gain Trance every 2.8 seconds. (1% increased charge rate per Evasion, up to 33%)' and 'On Special Attack: Fury hit, activate Artifact Green Gi in the aimed direction. When Green Gi successfully Evasion, activate it in three directions.' Confirms Evasion is a named stat that items and upgrades read directly."
  - tier: "Official"
    title: "Sephiria 1.0.31 Update (Steam announcement, app 2436940) — Defense and Evasion on items"
    url: "https://store.steampowered.com/news/app/2436940/view/1843481262692576"
    date: "2026-09-10 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30. Item text that converts the stats: 'If Defense is 50 or lower, restores an additional 0/1/1/2/2/3 HP' (Vital Touch); 'Detonates all Sticky Bombs, dealing 10 + 120% of Defense as Chaos damage to the target'; 'Damage increases by 1% for every 2 Defense'; 'Damage increases by 1% for every 2 Evasion'; 'Normal Attack homes in on enemies and has a chance to fire twice. (Chance increases by 1% for every 1 Evasion)'. The same patch lists 'Fixed an issue where it was also consumed when other evasion effects activated.'"
  - tier: "Official"
    title: "Sephiria 0.12.0 Update (Steam announcement, app 2436940) — Defense values adjusted, Evasion scaled Grimoire Damage"
    url: "https://store.steampowered.com/news/app/2436940/view/1832700592786134"
    date: "2026-05-13 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30. Under item changes: 'Adjusted Defense values. (2/5/10 → 1/2/3)' and 'Evasion increases Grimoire Damage per 5/4/3/2/1'. The Defense lowering is a balance change to the numbers on items, not to the stat's role."
  - tier: "Official"
    title: "Sephiria 1.0 Update (Steam announcement, app 2436940) — stat lines that carry Defense and Evasion"
    url: "https://store.steampowered.com/news/app/2436940/view/1839676055887303"
    date: "2026-07-31 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30. Costume and Hard Mode stat lines list the two stats by name: 'Debuff Damage +14%, Defense -8' and 'Special Attack Damage +12%, Max MP +8, Evasion -15'; Hard Mode tiers give 'Up to level 2 (Defense up to +4)' and 'Up to level 3 (Defense up to +6)'. The same post says Hard Mode now extends up to level 60."
  - tier: "Official"
    title: "Sephiria 1.1.5 Update (Steam announcement, app 2436940) — current build"
    url: "https://store.steampowered.com/news/app/2436940/view/1851095567577006"
    date: "2026-12-04 (accessed 2026-12-30)"
    text: "Read from the Steam News API on 2026-12-30 (gid 1851095567577006, 2026-12-04). The newest announcement before this page was written. It contains no change to Defense, Evasion or Toughness values; it is cited as the current build reference."
  - tier: "Community"
    title: "Steam Discussion — 'Is Defense useless?' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/562546398187323678/"
    date: "OP 2026-11-01; accessed 2026-12-30"
    text: "One detailed reply argues Defense is 'probably the 2nd best stat in the game when looking at them on their own'. It says Defense 'is converted in to a % amount of damage reduction' and 'like Evasion do give diminishing returns as you get more of it, though Unlike Evasion that is capped at 100 (76.42% dodge chance), Defense is Not capped. You get to about 50% DR at 80 defense, and at about 140 defense you get to around 75% DR if i remember right, but form there it Really starts to go up slowly, till you hit 400 defense that gets you 99.99% DR, though realistically 80 is where you want to aim to be at in most runs'. It adds that Vital Touch wants at most 50 Defense and that the two Hard Mode modifiers to avoid on a Defense build are enemy damage boost and enemies healing when they hit you."
  - tier: "Community"
    title: "Steam Discussion — 'bro why is dodge chance even capped' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/562546073917497668/"
    date: "OP 2026-10-31; accessed 2026-12-30"
    text: "One reply gives the short version: 'while Evasion is capped at 100 evasion or i think it was 76.42% dodge chance, Defense is Not capped at all... the defense soft cap is around 80 to hit 50% DR, and if i remember right at 140 defense you hit 75% DR... you hit like 90% DR at 300 defnse and form there it takes Another 100 to get to 99.99%'. It adds that around a 3/4 chance to dodge 'you can still farily easily take 3 hits in a row and jsut die on higher HM levels' and that 'you would lose less runs going for Defense at 50% then going for 50% evasion'. Another reply lists the Evasion combo pieces: 'the guaranteed Evasion items, the \"Dash = Evade\" item, and the \"Evades recharge Dashes\" item' plus 'the Gi that counters on Evasion'. A third reply says '100% dodge would literally just garentee a win no matter what and since it's soft capped there is still a reason to take dodge items.'"
  - tier: "Community"
    title: "Steam Discussion — 'Toughness Stat' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/562546818251196892/"
    date: "OP 2026-11-07; accessed 2026-12-30"
    text: "Answer replies: 'There's... defense.' and a longer explanation: Toughness is 'a stat in Dungreed that unlike defense that is a % reduction of damage taken, Toughness would reduce all damage taken by a Flat amount', so 'it's a leftover stat in the menu that is not used today (there are NO sources of it in the current game)', or possibly an artifact from early development. The reply is explicitly uncertain ('i might be misremembering') about whether any Early Access artifact ever granted it."
  - tier: "Community"
    title: "Steam Discussion — 'Some costumes being alot weaker than others' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/592940297913283824/"
    date: "OP 2026-09-03; accessed 2026-12-30"
    text: "A reply: 'Just getting to 80 defense cuts all incoming damage in half thanks to the damage reduction, and while something like evasion does scale better initially the difference starts getting smaller at around 40 evasion when evasion no longer gives over 1% dodge chance per point, and starts giving diminish returns. Evasion also caps at 100 points for a total of about 76% dodge chance. Defense on the other hand can scale Infinitely, though it takes like 300+ defense to get over 90% DR.' Other replies: 'Defense becomes increasingly valuable the higher you go in difficulty tiers. Just stacking 10 Guardian with a way to reliably restore health will trivialize most runs.' and 'I have cleared ALL hard difficulties using exactly the armored mouse costume.'"
  - tier: "Community"
    title: "Steam Discussion — 'I need help with the game's progression' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/591813437999413365/"
    date: "OP 2026-08-23; accessed 2026-12-30"
    text: "An early reply says 'Shadow is generally better then defense because it has higher percent per point' (evasion per point), and a longer reply answers that 'at lets say 75% dodge chance i'd say it's worse for harder things then jsut 50% Damage Reduction (DR) as you have a 1/4 chance to take full damage'. It adds: 'Evasion takes 25 talent points, 20 in Ingenuity and 5 in Swiftness along with the Brown Rabbit costume, 8 Shadow items and 2 tablets... this hits 101 for me' while 'Defense takes 20 Talent points in Endure, Armored Bunny Costume and just 6 Guardian items to already cap out the Needed Defense', and that 'at HM60 the enemy damage boost already means that there isn't much point in defense, so Evasion is better there'. This is one player's costed build comparison, not a confirmed rule."
  - tier: "Community"
    title: "Sephiria Builds (fan site) — 'Sephiria Formless Dance Build - Evasion & Shadow Hybrid (1.0.30)'"
    url: "https://sephiriabuilds.xyz/builds/formless-dance"
    date: "build 1.0.30; accessed 2026-12-30"
    text: "A build-guide site reports a tested dodge ceiling: across 500 logged enemy attacks, dodge topped out at '76.2% ± 0.8%', with the formula 'Actual Dodge Chance = min(0.76, 1 - 1 / (1 + 0.03 × Displayed Evasion))'. It says scaling is nearly linear up to 80 displayed Evasion, falls off sharply between 80 and 100, and clamps past 100, calling points above ~100 'dead stat weight'. It also says the page's defensive variant runs lower evasion and leans on Max HP, DEF and lifesteal. Independent fan testing, not developer-documented numbers."
  - tier: "Community"
    title: "RogueBase (fan wiki) — Sephiria Toughness stat entry"
    url: "https://roguebase.gg/sephiria/statuses/toughness"
    date: "verified against build 1.0, checked 2026-07-31; accessed 2026-12-30"
    text: "Lists Toughness as a Stat under Stats & Debuffs with the description 'The damage received from enemies is reduced by a fixed amount.' No item or character is named as a source of Toughness on the entry. The site footer says it is an independent fan-made wiki not affiliated with any game developer."
  - tier: "Editorial"
    title: "Defense, Evasion and Toughness comparison chart and the reported Defense curve"
    url: "https://sephiriawiki.vercel.app/guides/defense-evasion-toughness-guide"
    date: "2026-12-30"
    text: "The three-stat comparison chart and the Defense anchor line are this guide's editorial synthesis of the Steam discussions, RogueBase and Sephiria Builds pages listed above, plus the Steam patch notes. No official formula or numeric table for Defense, Evasion or Toughness was found in the announcements read for this page, so every number on the chart is labelled as a community-reported approximation rather than a developer figure."
---

![Sephiria Defense vs Evasion vs Toughness comparison chart](/images/defense-evasion-toughness-guide-flow.svg)

# Sephiria Defense vs Evasion Explained: Caps, Toughness & More

Sephiria has three defensive stats, and only two of them do anything in the current build. Defense is a guaranteed percentage cut to every hit and keeps scaling past 300. Evasion is a chance to take zero damage that falls off around 40 points and caps at 100. Toughness is listed in the menu but no item grants it.

## The short answer

| Stat | What it does | Limit | Verdict |
|---|---|---|---|
| **Defense** | Converts to a % reduction on every hit you take | No hard cap (community reports 90%+ by 300+) | The stat to plan around; ~80 is the common soft goal |
| **Evasion** | Chance to take no damage from a hit | Caps at 100 Evasion, about 76% dodge chance | Strong early, a gamble late; a bonus, not a substitute |
| **Toughness** | Flat damage reduction per hit | No item in the current build grants it | Unused; ignore it |

The rest of this page breaks down the numbers, why Defense wins most of the Steam-thread arguments, and the exceptions. For the item side, see the [Artifacts Guide](/guides/artifacts-guide); for a whole loadout, see the [Builds Guide](/guides/builds-guide).

## Defense: the percentage cut that keeps going

Defense is converted into a percentage damage reduction. No official formula appears in any Steam announcement read for this page, but a detailed reply in the "Is Defense useless?" thread lays out the curve players keep quoting:

> "You get to about 50% DR at 80 defense, and at about 140 defense you get to around 75% DR if i remember right, but form there it Really starts to go up slowly, till you hit 400 defense that gets you 99.99% DR, though realistically 80 is where you want to aim to be at in most runs." — [Community, Steam thread, Nov 2026]

A second thread reaches the same numbers independently: "the defense soft cap is around 80 to hit 50% DR, and if i remember right at 140 defense you hit 75% DR... you hit like 90% DR at 300 defnse and form there it takes Another 100 to get to 99.99%." [Community, Oct 2026]

The shape is a steep early climb, a steep drop after 80, then a long slow tail that never stops. The key property is that Defense is **guaranteed**: every hit landing on you is cut by the same percentage, whether it is the first hit of a fight or a boss opener.

- **Aim for 80, not 400.** Past 80, the jump to 140 buys about 25 more percentage points, so the return per item slot collapses. One reply: "the jump is only 25% more DR, so keep 80 as a soft Goal in runs, Unless you have Vital Touch." [Community]
- **It gets more valuable on higher difficulty.** "Defense becomes increasingly valuable the higher you go in difficulty tiers. Just stacking 10 Guardian with a way to reliably restore health will trivialize most runs." [Community]
- **Cheap to reach.** One poster's costed example: "Defense takes 20 Talent points in Endure, Armored Bunny Costume and just 6 Guardian items to already cap out the Needed Defense." [Community, single-player comparison]
- **Vital Touch reverses the goal.** The 1.0.31 patch notes give Vital Touch a "If Defense is 50 or lower, restores an additional 0/1/1/2/2/3 HP" clause [Official], and a reply warns: "you wat to limit yourself to At Most 50 defense, to get the most out of it." [Community]

## Evasion: a fast start and a hard ceiling

Evasion is a chance to take **zero** damage on a hit. It scales faster than Defense at the start — one early reply even says "10 evasion = 12% dodge chance" while "10 def = 10% damage reduction" [Community]. But the curve stops being kind:

- **The cap:** "Evasion also caps at 100 points for a total of about 76% dodge chance." [Community, Oct 2026] Another thread puts it at "76.42%" and adds "while Evasion is capped at 100 evasion... Defense is Not capped at all". A fan-site test of 1.0.30 measured "76.2% ± 0.8%" over 500 logged enemy attacks and calls points above ~100 "dead stat weight." [Community, Sephiria Builds]
- **The falloff:** "the difference starts getting smaller at around 40 evasion when evasion no longer gives over 1% dodge chance per point, and starts giving diminish returns." [Community]
- **The leftover chance is what kills you.** "at lets say 75% dodge chance i'd say it's worse for harder things then jsut 50% Damage Reduction (DR) as you have a 1/4 chance to take full damage" — and "with 60% Dodge chance which at lower levels or on bosses can mean just death." [Community]

That last point is the whole argument: **Evasion is a gamble, and the losing roll always seems to land on a boss.** A player can dodge fifteen hits in a row and then take three full hits in a row, because each hit is an independent roll. Defense never has a bad roll, only a smaller reduction.

One player put it another way: "100% dodge would literally just garentee a win no matter what and since it's soft capped there is still a reason to take dodge items." [Community] Evasion is still worth taking — it just should not be the plan.

## Why the discussion favours Defense in most runs

Most of the long-form replies end up in the same place, and the reasons stack:

1. **Guaranteed beats probabilistic.** Defense reduces every hit by the same share. Evasion reduces nothing on the 24% of hits it misses, and those hits arrive in streaks.
2. **Defense is cheaper to reach.** A Guardian-buff build reaches 80 Defense with a costume and a handful of items; an Evasion build hits 100 with more slots and more luck. One costed reply says a Shadow/Evasion build "hits 101 for me" with 25 talent points, a costume, 8 Shadow items and 2 tablets, calling it more inventory cost for less cover. [Community, one player's comparison]
3. **It combines with sustain.** 80 Defense plus a regen talent or one lifesteal item turns the 80-point investment into an immortal engine.

So the consensus advice is: **treat 80 Defense as the target, and Evasion as a bonus on top of it.** The "bro why is dodge chance even capped" thread lands on the same compromise — "I believe this game is much deeper than maxing a single stat." [Community]

## Toughness: listed in the menu, but unused

Toughness appears in the stats screen, so players ask what it does. The "Toughness Stat" thread answers plainly: "there are NO sources of it in the current game" — no item, artifact or costume grants it. The reply explains where the number came from: TEAM HORAY's earlier game *Dungreed* had a Toughness stat that "would reduce all damage taken by a Flat amount", as opposed to Defense's percentage reduction. Toughness looks like a leftover from that design. [Community, Steam thread, Nov 2026]

The RogueBase fan wiki lists the stat with the description "The damage received from enemies is reduced by a fixed amount." [Community] and names no item as a source. That matches the player reports: **ignore Toughness when planning a run.**

## The Defense and Evasion changes in recent patches

Official notes have changed how these stats feed weapons and items, but not their stated roles:

| Build | Date | What the notes say | Source |
|---|---|---|---|
| 0.12.0 | 13 May 2026 | "Adjusted Defense values. (2/5/10 → 1/2/3)." and "Evasion increases Grimoire Damage per 5/4/3/2/1". | [Official, 0.12.0](https://store.steampowered.com/news/app/2436940/view/1832700592786134) |
| 1.0 | 31 Jul 2026 | Costume and Hard Mode stat lines carry the stats by name: "Defense -8", "Evasion -15", "Up to level 3 (Defense up to +6)". | [Official, 1.0](https://store.steampowered.com/news/app/2436940/view/1839676055887303) |
| 1.0.31 | 10 Sep 2026 | Items that read the stats: "If Defense is 50 or lower, restores an additional 0/1/1/2/2/3 HP", "10 + 120% of Defense as Chaos damage", and "Chance increases by 1% for every 1 Evasion". | [Official, 1.0.31](https://store.steampowered.com/news/app/2436940/view/1843481262692576) |
| 1.1.3 | 13 Nov 2026 | Weapon upgrades read Evasion: "1% increased charge rate per Evasion, up to 33%" and "When Green Gi successfully Evasion, activate it in three directions." | [Official, 1.1.3](https://store.steampowered.com/news/app/2436940/view/1849192144187088) |
| 1.1.5 | 4 Dec 2026 | Current build. No change to Defense, Evasion or Toughness. | [Official, 1.1.5](https://store.steampowered.com/news/app/2436940/view/1851095567577006) |

The 1.0.31 item lines matter because they stack **on top of** the stat's own effect: a Defense build that grabs a Defense-scaling item gets a percentage cut **and** a damage source from the same number.

## When Evasion is the better pick

The reply that most strongly favoured Defense still made one exception: "at HM60 the enemy damage boost already means that there isn't much point in defense, so Evasion is better there, as you are already hoping to not get hit or you die." [Community] On the highest Hard Mode tiers enemy damage overtakes the percentage cut anyway, so a dodge roll is worth as much as anything else. That is a late-game exception, not a first-run recommendation.

Two narrower cases point the other way:

- **Vital Touch builds** want 50 Defense or less for its bonus HP restore. If you built the item, deliberately stay under 50. [Official + Community]
- **Armored Bunny builds** get +10 Defense for −15 Max HP. The costume thread calls the −15 HP "easily countered by HP shrines" and says defense stacking can face-tank boss hits. [Community]

For everything else, the threads agree: build Defense first, add Evasion as a bonus, and ignore Toughness.

## Common questions

**Is Sephiria Defense uncapped?** Community tests say yes — Defense keeps scaling past 300, with about 80 giving ~50% reduction and 140 giving ~75%. No official formula page was found; treat the numbers as approximations.

**What is the Evasion cap in Sephiria?** 100 Evasion, which community reports translate to about 76% dodge chance (one fan-site test measured 76.2% ± 0.8%). Points past 100 are wasted.

**Is Defense better than Evasion?** Most players in the discussion threads say yes for normal and mid-Hard-Mode runs, because Defense is guaranteed and cheaper to reach; Evasion becomes competitive around Hard Mode 60.

**Is the Toughness stat actually used?** No item in the current build is known to grant it, so it is effectively a leftover stat from the menu.

**Does Defense affect damage from all sources?** No — Defense is a reduction on incoming damage. The counter-stat on the enemy side is Defense Penetration; see the [Stats Explained guide](/guides/stats-explained-guide) for how those fit together.
