---
title: "Sailwind FAQ: Release Date, Platforms, Saves, and Settings"
description: "Answers to common Sailwind questions: release date, price, platforms, Steam Deck, official multiplayer, save file location, map size, and game length."
category: "Guides"
version: "1.0"
updated: "2026-12-06"
date: "2026-12-06"
keywords:
  - sailwind release date
  - sailwind price
  - sailwind platforms
  - sailwind steam deck
  - sailwind save location
  - sailwind map size
related:
  - beginner-guide
  - mods-coop-guide
  - navigation-guide
  - ships-guide
sources:
  - tier: "Official"
    text: "Sailwind store page: release date 2026-12-05, Windows, single-player, Family Sharing, developed and published by Raw Lion Workshop, price shown as ¥87 in the China store. https://store.steampowered.com/app/1764530/Sailwind/"
  - tier: "Official"
    text: "1.0 Release Date announcement (2026-12-02) states the game would release on December 6, 2026, with a small price increase and a store-page refresh. https://steamcommunity.com/games/1764530/announcements/detail/1851095567570201"
  - tier: "Community"
    text: "Save file paths from PCGamingWiki and the Sailwind Wiki Save Games page: https://www.pcgamingwiki.com/wiki/Sailwind"
  - tier: "Editorial"
    text: "Where sources disagree (release day) or a fact is not published (map size, game length), we say so instead of estimating."
---

# Sailwind FAQ: Release Date, Platforms, Saves, and Settings

This page collects the questions that come up before buying Sailwind and in the first week of play. Each answer is tied to an official source where one exists; where the only evidence is community testing, the answer says so.

## When did Sailwind release?

Sailwind left Early Access with version 1.0 on **December 5, 2026**, according to the Steam store page. The developer's December 2 announcement said the release was set for **December 6, 2026**, so the two official sources disagree by a day, probably because of time zones and store rollout timing. [Official]

The practical answer: 1.0 is out now. If you are checking whether a guide applies, the relevant build is 1.0 or later.

## How much does Sailwind cost?

The Steam store showed **¥87** in the China store at the time of checking. Pricing is regional, so the number in your store may differ. The December 2 announcement said 1.0 would come with a **small price increase** compared with Early Access, so older price references are likely out of date. [Official]

## What platforms is Sailwind on?

Sailwind is a Windows PC game on Steam. The store page lists Windows as the operating system and does not advertise console versions. Steam categories list **Single-player** and **Family Sharing**. [Official]

## Does Sailwind work on Steam Deck?

Community reports describe Sailwind as playable on Steam Deck through Proton, and the modding community publishes a Steam Deck launch option for BepInEx-based mods. There is no separate Steam Deck build; it runs the Windows version through compatibility. Performance will vary by settings, and the game is not listed with a Steam Deck Verified badge on the store page at the time of checking. [Community]

## Does Sailwind have multiplayer?

No. Sailwind is single-player. There is no official co-op, no official servers and no Steam Workshop support. Multiplayer exists only through community mods, chiefly the BepInEx-based SailwindCoop. See the [mods and co-op guide](/guides/mods-coop-guide) for installation and version-matching rules. [Official]

## Where are the save files?

On Windows:

```
%USERPROFILE%\AppData\LocalLow\Raw Lion Workshop\Sailwind
```

which is usually:

```
C:\Users\<username>\AppData\LocalLow\Raw Lion Workshop\Sailwind
```

On Linux or Steam Deck, the saves live inside the Proton prefix, commonly:

```
/home/deck/.steam/steam/steamapps/compatdata/1764530/pfx/drive_c/users/steamuser/AppData/LocalLow/Raw Lion Workshop/Sailwind
```

Saves are stored as `slot0.save` through `slot5.save`, and the first game defaults to `slot1.save`. Steam Cloud is **not** supported, so back up the folder manually. [Community]

## How big is the map?

Raw Lion Workshop has not published a map-size figure. Community documentation describes multiple archipelagos and regions — Al'Ankh, Aestrin, the Emerald Archipelago, and others such as the Fire Fish Lagoon — with distinct weather, trade goods and hazards. [Community]

Because the world is open and the distances are measured in sailing time rather than a published area, "map size" is better understood as "how long a crossing takes." A short-looking route can be slow if it is upwind.

## How long is the game?

There is no official completion time. Sailwind is an open-world sandbox built around trading, exploration and ship progression, so play length depends on your goals. A player who focuses on unlocking a large ship will finish that arc sooner than one who explores every archipelago and builds a trading empire. [Editorial]

## Is there combat?

The store description focuses on realistic sailing physics, open-world exploration, cargo delivery missions, boat customization, fishing and cooking. It does not advertise a combat system. If you are looking for naval combat, Sailwind is not that game. [Official]

## Can I play offline?

The store page lists Single-player, and the game does not require an official multiplayer service. Community reports describe it as playable offline through Steam's offline mode, but we have not verified this for the 1.0 build and do not present it as guaranteed. [Community]

## What are the system requirements?

The authoritative source is the Steam store page, which lists the current Windows requirements. Requirements can change between patches, so check the store page before buying rather than relying on a copied table. [Official]

## Does Sailwind support mods?

Yes, through community tools. The main requirement is BepInEx, and the largest mod is SailwindCoop. There is no Steam Workshop, so mods are installed manually from Nexus Mods, Thunderstore or GitHub. Because 1.0 just released, check each mod's compatibility before installing. [Community]

## Is there a demo?

The store page is the source of truth. If a demo is listed, it will appear as a separate download button; if it is not, there is no official demo at that moment. We do not list a demo unless it is currently available. [Official]

## Is Sailwind hard for beginners?

It is approachable if you pick the easy start. The Dhow in Al'Ankh is the most forgiving combination: lateen sails let it sail close to the wind, the weather is mild, and the routes are short. The difficulty comes from unlearning the idea that a boat can point straight at its destination. You spend a lot of the first hours learning to tack and to trim, and that is the intended learning curve. [Community]

## How do I make money early?

Run Sailwind office missions first. They pay in local currency and build the reputation you need before a region's trade market opens. Favour light, high-value cargo such as mail, dates, medicine and tobacco over bulky goods. Once you have reputation level 1 and a cash buffer, start trading between two ports you know. The [money and trading guide](/guides/money-trading-guide) explains the full loop. [Community]

## Can I sail straight into the wind?

No. A sailboat cannot make progress directly upwind; the sail luffs and the boat stalls. You tack: sail diagonally across the wind, then turn and cross back. The in-game tutorial scroll shows the recommended sail angle for each wind direction. If the sail is flapping, you are not moving efficiently, regardless of what the compass says. [Community]

## What should I buy first?

The Sanbuq is the community's standard first large ship: it is the cheapest large hull, stable, and the best upwind sailer among the big ships. Do not buy the Brig until you can handle the Sanbuq in bad weather. The [ships guide](/guides/ships-guide) compares every hull and explains the trade-offs. [Community]

## Which version do these answers refer to?

These answers were checked against Sailwind 1.0, released 2026-12-05. Early Access references, older prices and pre-1.0 mod requirements may no longer apply. When a patch changes a system, the guide pages are updated and the version is noted in the page metadata. [Official]

## How do I read the wind in Sailwind?

The orange vane at the masthead points downwind, and the telltales show how the air is flowing across the sail. Turn the wheel toward your heading, check the vane, then trim the sheet until the sail stops flapping and settles into a curve. Remember that apparent wind shifts forward as the boat accelerates, so re-trim after you pick up speed. The [sails and rigging guide](/guides/sails-rigging-guide) covers the full workflow.

## Related Guides

If you are just starting, read the [beginner guide](/guides/beginner-guide) for your first ship and first money, then the [ships guide](/guides/ships-guide) when you are ready to upgrade. The [navigation guide](/guides/navigation-guide) covers charts and celestial tools, and the [money and trading guide](/guides/money-trading-guide) explains the economy.

## Sources and Verification

Official: [Sailwind store page](https://store.steampowered.com/app/1764530/Sailwind/), the [1.0 release announcement](https://steamcommunity.com/games/1764530/announcements/detail/1851095567583603) and the [1.0 release-date announcement](https://steamcommunity.com/games/1764530/announcements/detail/1851095567570201), checked 2026-12-06.

Community-reported: [PCGamingWiki](https://www.pcgamingwiki.com/wiki/Sailwind), the Sailwind Wiki [Save Games](https://sailwind.fandom.com/wiki/Save_Games) page, and Steam Community discussions, checked 2026-12-06. Save paths, Steam Deck behaviour and mod compatibility are community-maintained and may change.
