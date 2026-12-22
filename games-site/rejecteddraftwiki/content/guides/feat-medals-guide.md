---
title: "Rejected Draft Feat Medals Guide: How Feat Mult Works"
description: "How Rejected Draft Feat Medals work: Feat Mult math, enhancing in universe 00-0000, Medal X-Ray, seven categories, True Feats and Steam achievements."
category: "Feats"
version: "Early Access (December 2026)"
updated: "2026-12-22"
keywords:
  - rejected draft feat medals
  - rejected draft feat medals list
  - rejected draft feats
  - rejected draft feat medals guide
  - rejected draft achievements guide
  - rejected draft game achievements
  - rejected draft true feats
  - rejected draft game feats
related:
  - feng-shui-medals
  - redraw-guide
  - beginner-guide
  - rejected-draft-codes
  - automation-idle-guide
sources:
  - tier: "Official"
    title: "Steam store page and appdetails API - Rejected Draft (appid 4574820)"
    url: "https://store.steampowered.com/app/4574820/"
    date: "2026-12-22"
    text: "Steam Achievements and Steam Leaderboards are enabled; Early Access Q&A says Steam initially limits new games to 100 achievements until expanded Profile Features unlock, and Rejected Draft has more than 100 achievements, with the remainder to be added once the limit lifts; one purchase, no microtransactions."
  - tier: "Official"
    title: "Steam News - One Week Until Launch: Reincarnation, Brushes, Cards & More! (Nov 4, 2026)"
    url: "https://store.steampowered.com/news/app/4574820/view/1848557880481178"
    date: "2026-12-22"
    text: "Steam achievements and leaderboards are coming at launch; the game features secret codes released only through public announcements."
  - tier: "Official"
    title: "Steam Community discussion - 11/16 version 0.9634 feedback (Kuzzi reply)"
    url: "https://steamcommunity.com/app/4574820/discussions/0/568177389832564036/"
    date: "2026-12-22"
    text: "Developer Kuzzi asks how many enhanced medals a player attempted PR-1 with, and discusses tuning PR-3 and PR-5; the player replies with 63 total and 43 enhanced medals."
  - tier: "Community"
    title: "How To Video Game - Rejected Draft: How Feat Medals Work"
    url: "https://howtovideogame.com/rejected-draft-feat-medals/"
    date: "2026-12-22"
    text: "Every medal feeds Feat Mult, which multiplies every currency reward before exponents; enhanced medals give the full Feat Medal Base; unenhanced give 1 + (Base - 1)/10; economy skills Investment Plan +0.0001, Venture Capital +0.001 and Market Dominance +0.005 raise the base; enhancement costs scale with a triangular exponent; payment uses the largest currency balance; enhance only in universe 00-0000; multiversal medals arrive enhanced; seven categories; Medal X-Ray reveals hidden Feng Shui, Specs and True Feats tasks."
  - tier: "Community"
    title: "rejecteddraft.org - Rejected Draft Feat Medals List (v0.9773)"
    url: "https://rejecteddraft.org/feat-medals/"
    date: "2026-12-22"
    text: "Official index shows 181 medals by default and 209 with spoilers; Steam lists 208 achievements; Wired for Failure is the one medal with no Steam achievement; categories are General, Glossary, Shop, Specs, Feng Shui, True Feats and Multiversal; True Feats counts differ between 56 and 58."
  - tier: "Community"
    title: "RejectedDraft Wiki - Feat Medals, True Feats and Achievements (updated Nov 15, 2026)"
    url: "https://rejecteddraft.wiki/feats/true-feats"
    date: "2026-12-22"
    text: "True Feats list examples: Scrap Happens (lose a Scrap Showdown 0-3, practice does not count), Credit Where Due, Name Drop (unscramble any sketch name), Favoritism, Wired for Failure (click Buy Me a Coffee in Settings twice), Pacifist Run, Close Call (win at 0.01% Max HP or less), Walk Away, No-Smudge Run, Flawless Masterpiece, Manual Override; Steam lists 208 achievements."
  - tier: "Community"
    title: "Game Handbooks - Feat medals: Artist and clear rules"
    url: "https://gamehandbooks.com/rejected-draft/guides/feat-medals/"
    date: "2026-12-22"
    text: "Manual Universe requires no Active Protocol activation during the current universe; One-Draft Wonder requires exactly one Redraw before the Artist defeat; Never Smudged requires no deaths; Balanced Portfolio requires equal Proximal and Parallax clear totals with at least ten each; Rough Victory Master needs 100,000 Rough victories after unlocking Rough Victory Study; Perfect Brush needs one Brush rolling at least 25,000 total effects."
---

# Rejected Draft Feat Medals Guide: How Feat Mult Works

Feat Medals are Rejected Draft's in-game achievement system, and they all feed one multiplier: Feat Mult. An achieved medal starts at about a tenth of its bonus, enhancing it in universe 00-0000 unlocks the full effect, and the result multiplies every currency reward before exponents. This guide covers the math, the categories, and the hidden tasks.

![Diagram showing a Feat Medal moving from achieved to enhanced in universe 00-0000, feeding Feat Mult, which multiplies all currency rewards before exponents](/images/feat-mult-flow.svg)

*Figure: how Feat Medals contribute to Feat Mult in Early Access (December 2026). Sources: community Feat Medal references matched against the Steam store page and developer discussion replies.*

## What Do Feat Medals Actually Do?

Every Feat Medal you achieve contributes to a single number, Feat Mult, and all contributions multiply together. Community references describe Feat Mult as multiplying every currency reward before exponents apply, which makes medals one of the strongest long-term boosts in the game. An enhanced medal contributes its full Feat Medal Base. An achieved but unenhanced medal contributes `1 + (Feat Medal Base - 1) / 10`, roughly a tenth of the bonus. Enhancing a medal replaces the weaker contribution with the full one, permanently for that medal.

| Medal state | Contribution to Feat Mult | Source |
|---|---|---|
| Enhanced | Full Feat Medal Base | Community: howtovideogame; rejecteddraft.org |
| Achieved but unenhanced | 1 + (Base - 1) / 10 (about one tenth of the bonus above 1x) | Community: howtovideogame; QuestHub |
| Example at Base 1.10x | Unenhanced gives 1.01x; enhancing replaces it with 1.10x | Community: QuestHub worked example |
| Stacking | All medal contributions multiply together | Community: howtovideogame |
| Timing | Applied before exponents, so it lifts every currency | Community: howtovideogame |

Three economy skills in the skill tree raise the Feat Medal Base itself, according to community references: Investment Plan (+0.0001), Venture Capital (+0.001), and Market Dominance (+0.005). The Steam store's Early Access Q&A also explains a plumbing detail that affects your achievement list: Steam initially limits new games to 100 achievements until they qualify for expanded Profile Features, and because Rejected Draft has more than 100 achievements, the remaining achievements will be added once that limit is lifted (Official, Steam EA Q&A).

## How Do You Enhance a Feat Medal?

Open the Feat Medals tab, click an earned medal, and pay the enhancement cost. A few rules shape when and where to do it, per community guides:

1. **Each enhancement costs more than the last.** Community references describe the cost curve as triangular exponent scaling, so costs climb steeply.
2. **You always pay with the currency you have the most of.** The game picks the balance automatically; you do not choose.
3. **Enhance only in universe 00-0000.** Feats can be achieved in any universe, but medals can only be enhanced in the original universe.
4. **The progress bar estimates the wait.** It compares your largest balance with the next enhancement cost; community guides say "READY" means you can afford an enhancement, provided an unenhanced achieved medal is waiting.
5. **Medals are permanent.** They persist through Reincarnation along with Cards and Brushes, and the game warns you when your enhanced medal count looks low for a tough universe.
6. **Multiversal medals are pre-enhanced.** You earn them by defeating Artists and collecting Cards and Brushes; they arrive fully enhanced for free in any universe and do not raise the cost of other enhancements.

The developer's own discussion reply confirms that enhanced medal counts matter for late progress: when a player asked about difficulty in PR-1, Kuzzi asked how many enhanced medals they attempted it with, and the player answered 63 total with 43 enhanced, estimating that at least 55 or 60 would be needed (Official/community discussion, November 16, 2026).

## What Are the Seven Feat Medal Categories?

Community references divide the medal list into seven categories. The exact task text for some categories is hidden until you buy a tool from the Shop.

| Category | What it asks for | Example medals |
|---|---|---|
| General | Broad progress that mostly unlocks as you play | Spider Squasher, Maximum Effort, Shelf of Almost-Finished, Blank Canvas, Ten Thousand Cuts |
| Glossary | Defeating sketches of each rarity at 25%, 50%, 75% and full completion | Loose Papers, Doodle Collector, Recycling Bin, Hoarder of Scraps |
| Shop | Buying tools and stat upgrades and getting value out of the Shop | Tool Belt, Upgrade Binge, Bulk Order, Hardware Store |
| Multiversal | Artist victories, card collections and Brushes; auto-enhanced | Multiversal category medals |
| Feng Shui | Arranging specific groups of sketches together in the Gallery | Stick Army, Two Hearts, Workspace Disaster, Flight Risk |
| Specs | Reaching notable battle spec values | Hidden until Medal X-Ray is bought |
| True Feats | Unusual achievements that reward experimentation | Scrap Happens, Credit Where Due, Name Drop, Wired for Failure |

The categories are independent: a medal earned in one category still contributes to the same Feat Mult. For the full Gallery arrangements, see our [Feng Shui medals guide](/guides/feng-shui-medals).

## How Do You See Hidden Feat Tasks?

For most categories, hovering an unearned feat shows its task. Community guides report that Feng Shui, Specs, and True Feats hide their task text until you buy the **Medal X-Ray** tool from the Shop. If you are hunting True Feats, Medal X-Ray is the single most useful purchase because those tasks are deliberately odd. One True Feat, Credit Where Due, is also a requirement for at least one secret code, according to community references; our [codes page](/guides/rejected-draft-codes) covers the known codes separately.

## What Are Some True Feats and How Do You Unlock Them?

True Feats are the quirky tasks. Community lists disagree on the exact total (the wiki counts 56, while rejecteddraft.org's category extract supports 58), but individual requirements agree. These are the most commonly cited ones:

| True Feat | Requirement | Source |
|---|---|---|
| Scrap Happens | Lose a Scrap Showdown with 0 player hearts and all 3 enemy hearts remaining; practice does not count | Community: rejecteddraft.wiki |
| Credit Where Due | Click any Kuzzi artist credit link | Community: rejecteddraft.wiki |
| Name Drop | Unscramble the name of any sketch | Community: rejecteddraft.wiki |
| Favoritism | In the Glossary, pick an art icon at the bottom left of a sketch with multiple versions, then heart any version | Community: rejecteddraft.wiki |
| Wired for Failure | Click the "Buy Me a Coffee" link in Settings twice | Community: rejecteddraft.wiki; rejecteddraft.org |
| Pacifist Run | Perform a Redraw with 0 total victories | Community: rejecteddraft.wiki |
| Close Call | Win a battle while at or below 0.01% of Max HP | Community: rejecteddraft.wiki |
| No-Smudge Run | Reach 2,500+ victories in a single Redraw with zero deaths | Community: rejecteddraft.wiki |
| Manual Override | Have all 6 Active Protocols unlocked but disabled at the same time | Community: rejecteddraft.wiki |
| Flawless Masterpiece | Win a Masterpiece Showdown with all 3 player hearts remaining; practice does not count | Community: rejecteddraft.wiki |

Other listed True Feats include Walk Away (flee before attacking a favorited sketch when your Attack could one-shot it), Glutton for Punishment (set Tip Frequency to Continuous and Categories to Critique only), Raw Talent (beat a Framed sketch with no Shop Stat Upgrade levels that Redraw), Planned Reunion, Clean Sweep, Revision Spiral, Barebones Blitz, and No Notes.

## What Do the Artist and Universe-Clear Medals Require?

Several medals check conditions across a whole universe rather than a single fight. Community references that read the developer's Steam-edition reference list these rules:

| Medal | Condition | What invalidates it |
|---|---|---|
| Manual Universe | Defeat the Artist without activating an Active Protocol during that universe | Activating any Active Protocol, even if disabled before the Artist fight |
| One-Draft Wonder | Exactly one Redraw during the current universe before the Artist defeat | Zero Redraws or taking a second Redraw |
| Never Smudged | No deaths during the current universe | Any death before completing the Artist clear |
| Balanced Portfolio | Equal total clears in Proximal and Parallax universes, at least ten in each | Unequal clear totals or fewer than ten in either |
| Rough Victory Master | 100,000 victories against Rough sketches after unlocking Rough Victory Study | Earlier Rough victories before the Study unlock |
| Perfect Brush | One Brush whose rolled effect values total at least 25,000, including bonus effects | Only tracking combined Total Effects of equipped hands |

Manual Universe names Active Protocols specifically, not every automation control, so upgrade automation toggles are separate. Never Smudged checks deaths only. The references note that Perfect Brush counts a single Brush, not the combined effect total of all equipped hands, and that stat bonus and reward-use counters from Paragon training reset on Redraw.

## How Do Steam Achievements Relate to Feat Medals?

Steam lists 208 achievements, while community-indexed Feat Medals total 209 with spoilers on and 181 by default. rejecteddraft.org explains the difference: Wired for Failure is the one medal without a Steam achievement. Earning medals in Standard Mode also fills out your Steam profile because the achievement names match the medal names, according to community references; Easy Mode auto-enhances eligible medals for free, but it disables Steam achievements and leaderboard submissions and the choice is permanent for that save. Importing a Steam demo save does not bring medals along: community guides report that Feat Medals and the Masterpiece Archive reset on import.

For the broader systems, see the [beginner guide](/guides/beginner-guide), the [redraw and prestige guide](/guides/redraw-guide), and the [automation and idle guide](/guides/automation-idle-guide). Price, demo, and platform details are on the [release date and platforms page](/guides/release-date-platforms).
