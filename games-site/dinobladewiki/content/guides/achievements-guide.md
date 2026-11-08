---
title: "Dinoblade Achievements Guide — All 29 by Unlock Rate"
description: "Dinoblade has 29 Steam achievements. See the full list from Steam's official API with global unlock rates, rarity tiers, and what the data cannot tell you."
category: "Secrets"
version: "1.1"
updated: "2026-11-09"
keywords:
  - Dinoblade achievements
  - Dinoblade trophies
  - Dinoblade steam achievements
  - Dinoblade secrets
  - Dinoblade completionist
related:
  - endings-guide
  - boss-guide
  - faq-content
sources:
  - tier: "Official"
    text: "Steam Web API — GetGlobalAchievementPercentagesForApp for Dinoblade (appid 3440070), fetched 2026-11-09: 29 achievement entries with API identifiers and global unlock percentages — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3440070"
  - tier: "Official"
    text: "Steam store page for Dinoblade (appid 3440070) — release date and store description used to confirm the appid — https://store.steampowered.com/app/3440070/Dinoblade/"
  - tier: "Editorial"
    text: "Rarity tiers, the grouping of low-percentage achievements, and the completionist strategy notes are our reading of the API data, not developer statements"
---

# Dinoblade Achievements Guide — All 29 Steam Achievements by Unlock Rate

Dinoblade's achievement list is not a mystery. Steam's public achievement API returns **29 entries** for appid 3440070, each with a global unlock percentage. We pulled the set on **2026-11-09**, and the full table is below.

The catch is narrower than "no list exists", but it is real: the API returns Steam's internal identifiers (`NEW_ACHIEVEMENT_1_1` and so on) rather than player-facing display names, and it does not publish icons or unlock conditions. So we can show you exactly how many achievements exist, how rare each one is, and where the completion wall sits — but we cannot honestly tell you what action each identifier corresponds to. Read the in-game achievement card for that.

Earlier versions of this page said no achievement list had been published. That was wrong: the list is public through Steam's API, even though the friendly names are not. The data below replaces that claim.

## What Is Confirmed

- Dinoblade ships with **29 Steam achievements**, per Steam's public API (fetched 2026-11-09).
- Steam publishes a **global unlock rate** for every one of the 29.
- The API does **not** expose display names, icons, hidden flags, or unlock conditions.
- Dinoblade launched July 23, 2026; achievement sets can change with patches, so re-check the count after major updates.

## Full Achievement List by Global Unlock Rate

Sorted from most-unlocked to least-unlocked. The rate is the percentage of all owners who have earned the achievement, as returned by Steam on 2026-11-09. The identifier is the name Steam's backend uses — it is not the in-game display name.

| Steam API identifier | Global unlock rate | Tier |
|---|---|---|
| `NEW_ACHIEVEMENT_1_1` | 96.7% | Very common |
| `NEW_ACHIEVEMENT_1_10` | 84.2% | Very common |
| `NEW_ACHIEVEMENT_1_11` | 67.3% | Very common |
| `NEW_ACHIEVEMENT_1_12` | 52.4% | Very common |
| `NEW_ACHIEVEMENT_1_13` | 41.0% | Common |
| `NEW_ACHIEVEMENT_1_14` | 37.0% | Common |
| `NEW_ACHIEVEMENT_1_15` | 36.6% | Common |
| `NEW_ACHIEVEMENT_1_16` | 36.0% | Common |
| `NEW_ACHIEVEMENT_1_17` | 33.6% | Common |
| `NEW_ACHIEVEMENT_1_5` | 32.8% | Common |
| `NEW_ACHIEVEMENT_1_18` | 31.3% | Common |
| `NEW_ACHIEVEMENT_1_19` | 31.2% | Common |
| `NEW_ACHIEVEMENT_1_20` | 27.9% | Common |
| `NEW_ACHIEVEMENT_1_21` | 25.0% | Common |
| `NEW_ACHIEVEMENT_1_23` | 23.0% | Common |
| `NEW_ACHIEVEMENT_1_22` | 22.9% | Common |
| `NEW_ACHIEVEMENT_1_6` | 20.5% | Common |
| `NEW_ACHIEVEMENT_1_8` | 17.3% | Uncommon |
| `NEW_ACHIEVEMENT_1_24` | 15.3% | Uncommon |
| `NEW_ACHIEVEMENT_1_7` | 14.3% | Uncommon |
| `NEW_ACHIEVEMENT_1_9` | 13.6% | Uncommon |
| `NEW_ACHIEVEMENT_1_25` | 13.4% | Uncommon |
| `NEW_ACHIEVEMENT_1_26` | 9.8% | Rare |
| `NEW_ACHIEVEMENT_1_2` | 9.5% | Rare |
| `NEW_ACHIEVEMENT_1_28` | 8.3% | Rare |
| `NEW_ACHIEVEMENT_1_4` | 7.8% | Rare |
| `NEW_ACHIEVEMENT_1_29` | 7.3% | Rare |
| `NEW_ACHIEVEMENT_1_27` | 5.6% | Rare |
| `NEW_ACHIEVEMENT_1_3` | 4.1% | Very rare |

## What the Unlock-Rate Curve Says

| Tier | Rate band | Count |
|---|---|---|
| Very common | 50%+ | 4 |
| Common | 20–49.9% | 13 |
| Uncommon | 10–19.9% | 5 |
| Rare | 5–9.9% | 6 |
| Very rare | below 5% | 1 |

Two things stand out.

First, the curve is **top-heavy**: 17 of the 29 achievements sit above 20%. That is a much gentler distribution than a full-collection game usually shows, and it fits a campaign-driven action title where most owners push through the story and only a minority chase the post-game.

Second, there is **no long ultra-rare tail**. Only one entry falls below 5%, and the rarest achievement still sits at 4.1% — roughly one in twenty-four owners. Compare that with games that hide a dozen collection achievements under 1%, and the implication is straightforward: Dinoblade's 100% is less about obscure collectibles and more about finishing what the campaign already asks of you.

That is an inference from the shape of the data, not a developer statement. The API does not label which entries are story milestones and which are optional challenges.

## Where the Completion Wall Sits

The bottom of the list is compact:

- `NEW_ACHIEVEMENT_1_3` at **4.1%** is the rarest achievement in the game.
- `NEW_ACHIEVEMENT_1_27` at **5.6%** and `NEW_ACHIEVEMENT_1_29` at **7.3%** are the next rarest.
- `NEW_ACHIEVEMENT_1_4` at **7.8%** and `NEW_ACHIEVEMENT_1_28` at **8.3%** follow.
- `NEW_ACHIEVEMENT_1_2` at **9.5%** and `NEW_ACHIEVEMENT_1_26` at **9.8%** close out the sub-10% group.

Seven achievements sit under 10%, and six of those cluster between 5.6% and 9.8%. That tight cluster is useful: it suggests a group of goals of similar commitment, not one impossible outlier plus filler. If you clear the campaign and one post-game mode, you are likely to move several of these at once.

For planning, the practical split is:

- **The 17 entries above 20%** are the natural by-product of a normal playthrough.
- **The 5 entries between 10% and 20%** need deliberate play — a mode, a build, or a route you would otherwise skip.
- **The 7 entries below 10%** are the completion project.

## Honest Completionist Tips

1. **Finish the campaign first.** With 17 achievements above 20%, the main story is the single most efficient source of progress. Detouring before credits is usually wasted effort.
2. **Check the in-game card before chasing a specific identifier.** The API gives you a rate, not a requirement. Any guide that maps `NEW_ACHIEVEMENT_1_3` to a confident walkthrough is guessing.
3. **Treat the sub-10% block as one project.** The rates are close enough that they probably share a completion route — most likely the post-game mode and the hardest combat checks — rather than seven unrelated grinds.
4. **Re-check after patches.** The launch build had documented bugs and performance problems; if an achievement will not trigger, confirm the current patch before assuming your route is wrong.
5. **Do not grind for a rate.** A low global percentage tells you most owners did not do it. It does not tell you it takes a hundred hours; it may just be content most players never start.

## How to Use This List Without Guessing

The identifiers in the table are deliberately unhelpful, and that is the main discipline this page asks of you. `NEW_ACHIEVEMENT_1_3` does not tell you whether it is a boss, a collectible, or a difficulty challenge, so the only responsible move is to open your Steam library, read the card, and match the unlock rate to the description you see there.

That process is faster than it sounds. Sort your in-game list by global percentage, find the entry showing 4.1%, and you have identified the rarest achievement without trusting anyone's guess. The same works for every row: the rate is the fingerprint. If a third-party guide names an achievement and gives a percentage that does not match the table, the guide is stale or wrong, and you can say so with evidence rather than suspicion.

The second discipline is not to over-read the curve. A 4.1% rate means one in twenty-four owners unlocked the entry. It does not prove the entry is hard, and it does not prove it is grindy. It could be tied to a mode most players never open. Use the rate to decide where to look, then use the in-game card to decide whether the requirement is worth your time. That two-step habit is more reliable than any numbered walkthrough published in the launch window.

A third point: rates move. Every patch that adds an achievement lowers the percentage of every existing one, and a surge of new owners lowers them all again. Treat the table as a snapshot dated 2026-11-09, not a permanent ranking. Re-pull the API after a major update if you are planning a completion run.

## What Not to Trust

- **A friendly name plus an exact requirement** that does not appear in your own achievement card. The public API only exposes internal identifiers.
- **A count other than 29** unless it is dated after a patch that added achievements. The API returned 29 on 2026-11-09.
- **"Hidden true ending" requirement lists.** The ending system is not documented by this data; see the [Endings & Secrets Guide](/guides/endings-guide).

## How to Track Progress

1. **Steam overlay** — the in-game achievement list is the authoritative source for names and conditions.
2. **Your Steam library page** — shows your earned count out of 29 and the same global percentages reproduced above.
3. **The public API** — the endpoint in the sources box returns the current list and rates without a key.
4. **Patch notes** — check them after updates; a new achievement changes the denominator for every percentage.

## Bottom Line

Dinoblade has **29 Steam achievements**, and Steam publishes a global unlock rate for all of them. The list is public; the friendly names and exact conditions are not. The curve says this is a completion list built around the campaign and a small post-game cluster, not a hundred-hour collectible hunt. Start with the story, read the in-game card before chasing a specific entry, and treat the seven sub-10% achievements as the real 100% project.

## Related Guides

- [Endings & Secrets Guide](/guides/endings-guide) — Hidden content and campaign structure
- [Boss Guide](/guides/boss-guide) — Boss strategies that feed the low-percentage block
- [FAQ](/guides/faq-content) — Release info, price, and platform questions
