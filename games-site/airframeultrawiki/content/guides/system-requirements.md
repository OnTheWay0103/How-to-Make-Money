---
title: "Airframe Ultra System Requirements and Steam Deck Status"
description: "Airframe Ultra's official minimum and recommended PC specs, what the GTX 650 floor really means, why it is Windows-only, and where the Steam Deck rating stands."
category: "Guides"
version: "1.0"
updated: "2026-11-05"
date: "2026-11-05"
keywords:
  - "airframe ultra system requirements"
  - "airframe ultra steam deck"
  - "airframe ultra minimum requirements"
  - "airframe ultra recommended specs"
  - "airframe ultra pc requirements"
  - "can i run airframe ultra"
  - "airframe ultra steam deck verified"
related:
  - release-price-platforms
  - demo-and-playtest
  - beginner-guide
sources:
  - tier: "Official"
    title: "Airframe Ultra on Steam - appdetails (appid 2522120)"
    url: "https://store.steampowered.com/api/appdetails?appids=2522120&l=english"
    date: "2026-11-05 (accessed)"
    text: "Official store data. Minimum: Windows 10 64-bit, Intel Core i3-3220 or AMD FX-4300, 6 GB RAM, GeForce GTX 650 (1 GB) / Radeon HD 7750 (1 GB) / Intel HD 630, DirectX 11, broadband, 1 GB available space. Recommended: Windows 10/11 64-bit, Intel Core i5-6400 or AMD Ryzen 3 1200, 8 GB RAM, GeForce GTX 1050 Ti (4 GB) or Radeon RX 560 (4 GB), DirectX 11, broadband, 1 GB available space. Adds 'Gamepad highly recommended for optimal steering control'. Platform fields: windows true, mac false, linux false. Categories include Full controller support, Gamepad Recommended, Keyboard Only Option, Online PvP, Online Co-op."
  - tier: "Official"
    title: "Airframe Ultra Demo on Steam - appdetails (appid 3434860)"
    url: "https://store.steampowered.com/api/appdetails?appids=3434860&l=english"
    date: "2026-11-05 (accessed)"
    text: "Official demo listing. The requirements block contains only 'Requires a 64-bit processor and operating system' - no minimum or recommended tiers of its own. Windows only, type demo."
  - tier: "Official"
    title: "Steam Deck compatibility report for appid 2522120"
    url: "https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2522120&l=english"
    date: "2026-11-05 (accessed)"
    text: "Valve's compatibility endpoint returned resolved_category 0, an empty resolved_items array and an empty steam_deck_blog_url. That is an unrated result: no Verified, Playable or Unsupported badge has been issued for Airframe Ultra as of the check date."
  - tier: "Official"
    title: "What We Learned About Beta 4 (app 2522120)"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1823191198606587"
    date: "2026-01-30"
    text: "Read verbatim from the Steam News feed. Describes the options menu available in that build: windowed, borderless and fullscreen modes, a screen-shake toggle, a blood toggle, separate audio sliders and rebindable keys. These were beta-build settings; the 1.0 menu may differ."
  - tier: "Community"
    title: "Airframe Ultra confirms November 5 launch (TechTimes)"
    url: "https://www.techtimes.com/articles/326843/20260907/airframe-ultra-confirms-november-5-launch-wipeout-meets-road-rash-hoverbikes.htm"
    date: "2026-11-05 (accessed)"
    text: "Independent outlet. Repeats the minimum specs as Intel Core i3 / AMD FX-4300, 6 GB RAM and GTX 650, matching the Steam listing, and describes the release as PC only. Used only as a cross-check on the spec floor, not as a source for any number."
  - tier: "Editorial"
    title: "Reading the spec tiers, Windows-only caveats and Deck advice"
    url: "https://airframeultrawiki.vercel.app/guides/system-requirements"
    date: "2026-11-05"
    text: "The interpretation of what the minimum tier implies, the upgrade ordering advice, the compatibility-layer discussion and the FAQ answers are our editorial reading of the official listings above. They are recommendations, not developer statements, and the developer has published no performance targets."
---

# Airframe Ultra System Requirements and Steam Deck Status

Airframe Ultra needs a 64-bit Windows 10 PC with 6 GB of RAM and a 1 GB graphics card at minimum; the recommended tier raises that to 8 GB of RAM and a 4 GB card. It is Windows-only, and as of November 5, 2026 Valve has issued no Steam Deck rating for it.

## Official minimum and recommended specs

Everything in this table is copied from the Steam store page for Airframe Ultra (appid 2522120), retrieved on 2026-11-05. No value has been rounded or reworded.

| Component | Minimum | Recommended |
|---|---|---|
| OS | Windows 10 64-bit | Windows 10 / 11 64-bit |
| Processor | Intel Core i3-3220 or AMD FX-4300 | Intel Core i5-6400 or AMD Ryzen 3 1200 |
| Memory | 6 GB RAM | 8 GB RAM |
| Graphics | GeForce GTX 650 (1 GB), Radeon HD 7750 (1 GB) or Intel HD 630 | GeForce GTX 1050 Ti (4 GB) or Radeon RX 560 (4 GB) |
| DirectX | Version 11 | Version 11 |
| Network | Broadband internet connection | Broadband internet connection |
| Storage | 1 GB available space | 1 GB available space |

The page adds one line under the specs: "Gamepad highly recommended for optimal steering control." That is a recommendation rather than a requirement, because the same listing carries a "Keyboard Only Option" category, but it tells you what the developers expect you to hold while racing.

## What the minimum tier actually means

The floor is low. Both listed processors are old budget parts, and the graphics options are either 1 GB discrete cards or Intel HD 630 integrated graphics. For a 2026 racing game with online play, a minimum that accepts integrated graphics is unusual. [Editorial]

Two caveats before you read that as "it will run well":

- Steam lists no target resolution and no target frame rate for either tier. A machine that clears the minimum is a machine the developer expects to boot and run, not one they promise a smooth frame rate on.
- The 1 GB storage figure is the space requirement printed on the page. It says nothing about download size or how much future patches will add. [Unconfirmed]

The broadband line appears in both tiers and is not decoration. Airframe Ultra ships with online PvP and online co-op categories, so the connection requirement belongs to the modes that need a server.

## What the recommended tier buys you

The recommended list moves from 6 GB to 8 GB of RAM, from 1 GB to 4 GB of video memory, and from budget processors to mid-range quad-cores. The two cards named there are entry-level 4 GB models rather than high-end ones, so the gap between the two tiers is modest by modern standards. [Editorial]

If your machine sits between the two lists, the sensible order is video memory and system memory before processor. The jump from a 1 GB card to a 4 GB card is the single largest difference between the tiers, and the processors at the top of the minimum list are not far behind the ones at the bottom of the recommended list.

Steam does not publish a "high" or "ultra" tier, and no official performance chart exists for this game. Anyone quoting frame rates for specific hardware is running their own benchmark, not repeating a developer claim. [Unconfirmed]

## Windows only, with no Mac or Linux build

Steam's platform fields for Airframe Ultra are explicit: Windows is true, macOS is false, Linux is false. The publisher's own game page describes the release as coming "to PC". No Mac or Linux version has been announced.

On Linux that means there is no native build to install. Whether the Windows build runs acceptably through a compatibility layer is not something the developer has addressed in any of the official material reviewed for this page, so treat any such setup as unsupported. [Unconfirmed]

## Steam Deck status: no rating yet

This is the question most people arrive with, and the honest answer on launch day is that there is not one.

Checking Valve's Steam Deck compatibility endpoint for appid 2522120 on 2026-11-05 returns an empty result: category 0, no compatibility items, no linked compatibility blog post. That is the response for a game Valve has not reviewed, so it means "no rating issued", not "rated unsupported".

There is therefore no Verified, Playable or Unsupported badge to quote. Do not read the low minimum specs as a Deck confirmation: the minimum names Windows 10 and desktop graphics, while Valve's programme tests something different. Equally, do not read the empty result as a rejection. It is simply unreviewed. [Unconfirmed]

What the store page does confirm is controller support: "Full controller support", "Gamepad Recommended" and "Keyboard Only Option" all appear in its category list. Strong controller support is a prerequisite for a comfortable handheld experience, but it is not the rating, and Valve has not said when one will appear.

## Settings you can change

The developer described the options menu during the beta period: windowed, borderless and fullscreen modes, a screen-shake toggle, a blood toggle, separate audio sliders and full key rebinding. If a machine clears the minimum but camera motion bothers you, the screen-shake switch is the first thing to look for.

Those settings were described for beta builds, so the 1.0 menu may have moved things around. Rebinding matters here in particular, because the store page recommends a gamepad while still listing keyboard-only play as an option.

## Does the demo have different requirements?

The demo is a separate Steam application (appid 3434860) with its own store listing. Its requirements block is not a full spec sheet; it only says "Requires a 64-bit processor and operating system".

The practical reading is that the demo publishes no minimum and recommended tiers of its own, so the base game table above is the best available reference. The demo is Windows-only as well. If your machine cannot clear the base minimum, downloading the demo will not tell you anything the full game would not. Our [demo and playtest guide](/guides/demo-and-playtest) covers what the demo actually contains.

## What is not published

- No frame-rate or resolution targets for either tier.
- No VRAM guidance beyond the card names themselves.
- No Steam Deck rating.
- No macOS or Linux build.
- No official statement about integrated-graphics performance beyond the HD 630 appearing in the minimum list.

Anything else you see quoted, whether it is specific frame rates, "runs great on Deck" or a download size, is not a developer claim. [Unconfirmed]

## FAQ

**Can I run Airframe Ultra with 4 GB of RAM?**
The official minimum is 6 GB. A machine below that sits outside the supported configuration, and there is no official statement about what happens if you try anyway. [Unconfirmed]

**Will Airframe Ultra run on the Steam Deck?**
There is no official rating as of November 5, 2026. Valve's compatibility endpoint returns an empty result, which means the game has not been rated rather than that it was rejected.

**Is there a Mac or Linux version?**
No. Steam lists Windows only, and the publisher describes the release as coming to PC.

**Do I need an internet connection?**
Both the minimum and recommended tiers list a broadband connection, and the game ships with online PvP and online co-op categories. That is the extent of the official statement.

**How much disk space does it need?**
Steam lists 1 GB of available space. That is the figure printed on the store page; the installed size and any later patches may differ. [Unconfirmed]

**Is the game hard to run on an older laptop?**
The minimum accepts integrated Intel HD 630 graphics and 6 GB of RAM, which is a low bar for a 2026 release. Whether a specific laptop clears it depends on its exact chip, and no official compatibility list exists. [Editorial]

## Related guides

The [release date, price and platforms page](/guides/release-price-platforms) covers where to buy it, what it costs and which storefronts carry it. The [demo and playtest guide](/guides/demo-and-playtest) explains what the free demo includes before you spend anything. Once you are installed, start with the [beginner guide](/guides/beginner-guide) for the circuit and reputation basics.
