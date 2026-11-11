---
title: "TCG Card Shop Simulator Card Grading and Ghost Cards"
description: "TCG Card Shop Simulator grading: The Cardinal's Grading app, 8 cards per package, service tiers, the graded album and price graph, plus all 24 Ghost cards."
category: "Mechanics"
version: "1.0"
updated: "2026-11-12"
date: "2026-11-12"
keywords:
  - "tcg card shop simulator how to grade cards"
  - "tcg card shop simulator grading"
  - "tcg card shop simulator grading guide"
  - "tcg card shop simulator how to get ghost cards"
  - "tcg card shop simulator ghost cards"
  - "tcg card shop simulator god pack"
related:
  - tcg-money-guide
  - tcg-beginner-guide
  - tcg-levels-unlocks
  - tcg-deck-guide
sources:
  - tier: "Official"
    title: "Steam announcement — Early access build 0.60 Card Grading"
    url: "https://steamcommunity.com/app/3070070/allnews/"
    date: "2025-08-23 (published); 2026-11-12 (accessed)"
    text: "Official Steam announcement for build 0.60 (https://steamcommunity.com/app/3070070/allnews/, accessed 2026-11-12): cards are submitted through The Cardinal's Grading app on the phone, a package holds at most 8 cards, grading time and price depend on the chosen service tier, graded cards have their own album sorted under Graded, the price curve can be read by specific grade to see market price, Pack Opener Machines are bought at MY DIY with different capacities and opening times, a god pack chance is added, and customers can buy, sell and trade graded cards and may request a specific card from your album."
  - tier: "Official"
    title: "Steam announcement — Ghostly Halloween Update 1.03"
    url: "https://steamcommunity.com/app/3070070/allnews/"
    date: "2026-10-28 (published); 2026-11-12 (accessed)"
    text: "Official Steam announcement for update 1.03 (https://steamcommunity.com/app/3070070/allnews/, accessed 2026-11-12): the update adds 6 Ghost cards for a total of 24 Ghost cards, the Workbench price slider cap rises to $100, and the patch fixes high GPU usage, stuck TCG cards, graphics settings not applying and shadow flicker."
  - tier: "Official"
    title: "Steam announcement — TCG Card Shop Simulator 1.0 Update"
    url: "https://steamcommunity.com/app/3070070/allnews/"
    date: "2026-09-14 (published); 2026-11-12 (accessed)"
    text: "Official 1.0 announcement (https://steamcommunity.com/app/3070070/allnews/, accessed 2026-11-12): patch 1.01 adds a right-click skip for the pack-opening animation, patch 1.02 raises the chance of getting Ascension packs from winning duels at low level, the Ascension expansion adds 1452 new cards, and the collectible card pool reaches 4436 cards."
  - tier: "Official"
    title: "Steam announcement — Early access build 0.65 Bulk Donation Box"
    url: "https://steamcommunity.com/app/3070070/allnews/"
    date: "2025-11-29 (published); 2026-11-12 (accessed)"
    text: "Official Steam announcement for build 0.65 (https://steamcommunity.com/app/3070070/allnews/, accessed 2026-11-12): card selection for grading moves to the right mouse button while the left button zooms in for a closer look, the Bulk Donation Box lets customers take items and likely leave a good review, and a new customer can be spawned immediately once someone sits at a play table."
---

Grading in TCG Card Shop Simulator runs through **The Cardinal's Grading** app on your phone. A package holds up to **8 cards**, and both the wait and the fee depend on the service tier you pick. Graded cards get their own album and a price-by-grade graph. Ghost cards are a separate 24-card group. Here is the full documented flow, plus the parts the game leaves unpublished.

## How to submit cards for grading

The submission flow has been stable since build 0.60, with one control change in 0.65.

1. **Open the phone** and launch **The Cardinal's Grading**.
2. **Select up to eight cards.** Build 0.65 changed the controls: the **right mouse button selects**, and the **left button zooms** for a closer look.
3. **Choose a service tier.** The tier sets both the price and the turnaround time.
4. **Send the package** and keep running the shop while it is away.
5. **Collect the graded cards** and find them in the graded album.

The package limit is the constraint that shapes everything else. Eight cards per submission means grading is a batch decision, not a per-card one: you want eight cards that all justify the fee, because the fee is paid per package on a tier you chose.

### Why the selection controls matter

Before 0.65, selecting cards for grading used different mouse behavior, and players who learned the old controls still zoom when they mean to select. The current rule is simple: right click to add a card, left click to inspect it. If you are grading a stack of near-identical cards, the zoom is the tool that stops you from sending the wrong one.

## Service tiers: time and price

The official announcement states the rule precisely and then stops: **grading time and price depend on the chosen service tier.** It does not name the tiers, list their durations, or give their prices.

| Question | Answer |
|---|---|
| How many tiers are there? | Not published |
| What does each tier cost? | Not published |
| How long does each tier take? | Not published |
| Does a faster tier change the grade? | Not published |
| Is there a bulk discount? | Not published |

This is the single biggest gap in every grading guide, including this one. The information exists in the app itself, where the tiers and their prices are shown before you confirm. Read it there and compare it against the value of the cards in the package.

The practical decision rule does not need the table. A submission is worth sending when the expected post-grade price of the eight cards clears the tier fee plus the value of the time the cards are out of circulation. If the cards are cheap, no tier makes them expensive. If they are high-end, the fastest tier is often worth the premium because the cards return to your album sooner, where customers can request them.

## The graded album

Graded cards go into a dedicated album, sorted under **Graded**. That sorting is not cosmetic. It is how you find graded stock when a customer asks for something specific, and it is how you check what you own before sending another package.

Build 0.60 also documented that **customers can request a specific card from your album**. The album is therefore a sales catalog as well as a record. A narrow album limits the requests you can fill, which is an argument for grading across several archetypes rather than stacking one.

Two practical habits:

- **Check the album before submitting.** Sending a card you already have graded at a high score duplicates inventory you cannot easily move.
- **Keep graded and ungraded separate.** Quick Fill on the Card Storage Shelf and the Bulk Donation Box only handles **ungraded** cards, which means graded cards never get accidentally donated or auto-restocked.

## Reading the price-by-grade graph

The price curve in the game can be read **by specific grade** to see the market price for that grade. That is the most useful economic tool in the grading system, because it shows the premium each grade step actually carries.

Use it in this order:

1. Open the price view for a card you are considering grading.
2. Read the curve at the grade you expect, not at the top grade.
3. Compare that price against the raw card price and the tier fee.
4. If the gap is thin, sell raw.

What the graph does not tell you is the probability of receiving any particular grade. The game publishes no grading odds, so the curve gives you the payoff side of the bet and not the odds side. Treat the top of the curve as a possible outcome, never as the expected one.

## Ghost cards: all 24

Ghost cards are a defined group, and the count is one of the few exact numbers the developer has published. Update **1.03**, the Ghostly Halloween update on **2026-10-28**, added **6 Ghost cards for a total of 24**.

| Fact | Value |
|---|---|
| Total Ghost cards | 24 |
| Added in update 1.03 | 6 |
| Update 1.03 date | 2026-10-28 |
| How Ghost cards are obtained | Not published |

That last row is the honest answer to "how to get Ghost cards". The announcement confirms the cards exist and gives the total, but it does not describe the acquisition method, the drop rate, or whether they are event-limited. Any guide that gives you a precise method is working from player testing, not from the developer.

What can be said is what Ghost cards are not. They are not god packs, and they are not the Ascension expansion. Those are three different systems that get mixed together in search results.

## God packs, Ghost cards and Ascension are different things

The naming overlap causes most of the confusion around this game, so here is the separation:

- **God packs** are a pack outcome. Build 0.60 **added a god pack chance**. The odds are not published.
- **Ghost cards** are a card group of **24**, expanded by 6 in update 1.03.
- **Ascension** is a full expansion that added **1452 cards**, bringing the collectible pool to **4436**. Update 1.02 raised the chance of getting Ascension packs from winning duels at low level.

A god pack is something that happens when you open a pack. A Ghost card is a card you can own. An Ascension pack is a product you can earn by playing the card game. None of them is a currency, and none of them can be bought with a code, because the game has no code system at all.

## Skipping the pack-opening animation

Patch **1.01** added a **right-click skip** for the pack-opening animation. That is a small change with a large quality-of-life effect once you are opening packs in volume, either by hand or through a Pack Opener Machine.

The skip does not change the outcome. It only removes the wait. If you are grading in batches and opening packs between submissions, the skip is the difference between a smooth loop and a lot of sitting.

## Selling graded cards

Graded cards sell through the same customer system as everything else, with two documented behaviors from build 0.60:

- Customers can **buy, sell and trade graded cards**.
- A customer may **request a specific card from your album**.

The request behavior is the closest thing to a guaranteed sale in the game. It also means your album doubles as a shop window: the more graded cards you hold, the more requests you can satisfy. That is a reason to grade a spread of cards rather than only the most expensive one you own.

Pricing graded cards runs through the Workbench slider, whose cap was raised to **$100** in update 1.03. The game does not publish an accepted-price multiplier, so the method is to list high, watch sell-through, and step down. The [money guide](/guides/tcg-money-guide) covers that loop in detail.

One caution about trading: a trade is not a sale, and the game does not publish how trades are valued. If a customer offers a trade for a card you need for a request, the album loses a known asset for an unknown one. Sell when you can, trade when the incoming card fills a gap.

## When grading actually pays

Grading is a capital allocation decision, and the math is simple even though the numbers are not published.

**Grade when:** the card is high-end, the price-by-grade curve shows a real premium at the grade you expect, and the tier fee is small relative to that premium. Fast tiers are worth it for cards that customers are likely to request.

**Do not grade when:** the card is bulk, the curve is flat between raw and graded, or the fee eats most of the premium. Remember that the package holds eight cards, so one bad card in a package dilutes the return on the whole submission.

**Never grade to fill a package.** Waiting for eight good cards is better than sending five good ones and three fillers, because the fee is charged on the package regardless.

The [beginner guide](/guides/tcg-beginner-guide) explains why grading should wait until the shop is stable, and [levels and unlocks](/guides/tcg-levels-unlocks) covers the Workbench at shop level 7, which is where the related card systems live.

## What is not published

| Fact | Status |
|---|---|
| Service tier names, prices and durations | Not published |
| Grading odds for each grade | Not published |
| Per-card raw and graded prices | Not published |
| Ghost card acquisition method and drop rate | Not published |
| God pack odds | Not published |
| Trade valuation rules | Not published |
| Maximum album size | Not published |

Every row is a place where a guide could invent a number and look authoritative. The official announcements we checked do not contain them, and the community guides we attempted to read on 2026-11-12 returned HTTP 429, so we have no verified community data to fill the gaps either.

One version note: the game is at **1.0**, the store page lists **Sep 14, 2026** while the official announcement wrote **September 15th**, and the price is **$19.99, 15% off to $16.99 as of 2026-11-12 — discounts change**. The official material we checked documents only two grading changes since 0.60: the 0.65 control swap and the 1.01 animation skip.
