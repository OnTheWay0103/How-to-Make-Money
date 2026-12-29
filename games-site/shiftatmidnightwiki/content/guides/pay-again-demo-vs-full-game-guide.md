---
title: "Shift At Midnight Says Pay Again? Demo vs Full Game"
description: "Shift At Midnight says you need to pay again? The free demo is a separate app, the full game is paid. What the ownership records and Steam Support say to check."
category: "Guides"
version: "1.0"
updated: "2026-12-30"
date: "2026-12-30"
keywords:
  - "shift at midnight says i need to pay"
  - "shift at midnight pay again"
  - "is shift at midnight free on steam"
  - "shift at midnight demo vs full game"
  - "how long is shift at midnight demo"
  - "shift at midnight demo separate app"
  - "shift at midnight cant find game"
  - "shift at midnight price"
related:
  - faq-content
  - save-system-and-cloud-guide
  - save-not-syncing-steam-cloud-guide
  - beginner-guide
  - multiplayer-faq-guide
  - update-1-2-relaxed-hardcore-endless-guide
sources:
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-30 (accessed via resolved store host)"
    text: "The store page shows the paid game with 'SPECIAL PROMOTION! Offer ends 4 January -10%' and 'Add to Cart', plus 'Demo Available' with a 'Download Demo' button that installs app 4050060. It lists features 'Single-player', 'Online Co-op', 'Steam Achievements', 'Steam Cloud', 'Family Sharing'. Review boxes read 'Recent Reviews: Very Positive (907) - 87% of the 907 user reviews in the last 30 days are positive' and 'English Reviews: Very Positive (6,619) - 94% of the 6,619 user reviews for this game are positive'. Release Date: 22 Jul, 2026; Developer: Bun Muen; Publisher: Kwalee. It gives no troubleshooting text for a player who is asked to pay again."
  - tier: "Official"
    title: "Steam appdetails API — full game (app 3722330)"
    url: "https://store.steampowered.com/api/appdetails?appids=3722330&l=en"
    date: "2026-12-30 (fetched)"
    text: "Returns type 'game', name 'Shift At Midnight', is_free: false, release_date '22 Jul, 2026', developers 'Bun Muen', publishers 'Kwalee'. categories: 'Single-player', 'Multi-player', 'Co-op', 'Online Co-op', 'Steam Achievements', 'Adjustable Text Size', 'Custom Volume Controls', 'Stereo Sound', 'Steam Cloud', 'Family Sharing'. demos: [{'appid': 4050060, 'description': ''}]. price_overview shows discount_percent: 10 for the current promotion (regional currency, RUB). package_groups contains a single purchase option, no free option."
  - tier: "Official"
    title: "Steam appdetails API — demo (app 4050060)"
    url: "https://store.steampowered.com/api/appdetails?appids=4050060&l=en"
    date: "2026-12-30 (fetched)"
    text: "Returns name 'Shift At Midnight Multiplayer Demo', type 'demo', is_free: true, release_date '29 Sep, 2025', developers 'Bun Muen', publishers 'Kwalee', categories include 'Game demo'. Its detailed_description states: 'This demo contains some introductory content from the full version of Shift At Midnight. This demo limits the gameplay to three pre-scripted shifts, while the full game will contain 13 randomly generated shifts. The demo also provides a limited set of tools and weapons to experiment with.' No price_overview is returned (it is free)."
  - tier: "Official"
    title: "Steam store page — Shift At Midnight Multiplayer Demo (app 4050060)"
    url: "https://store.steampowered.com/app/4050060/Shift_At_Midnight_Multiplayer_Demo/"
    date: "2026-12-30 (accessed)"
    text: "The demo store page purchase block reads 'Free Demo' and 'Play Shift At Midnight Multiplayer Demo' (steam://run/4050060). Header shows 'Released 29 Sep, 2025'. Review boxes read 'Recent Reviews: Very Positive (28) - 89% of the 28 user reviews in the last 30 days are positive' and 'English Reviews: Overwhelmingly Positive (4,894) - 99% of the 4,894 user reviews for this demo are positive'."
  - tier: "Official"
    title: "Steam Support — 'Steam Is Asking Me To Purchase a Game I Already Paid For'"
    url: "https://help.steampowered.com/en/faqs/view/7769-7771-818A-AAD1"
    date: "2026-12-30 (accessed)"
    text: "Valve FAQ text: 'If you have not recently purchased a game please see the Games are Missing from the Library article for instructions.' and 'Steam may allow you to play the game while it is in the process of authorizing your credit card.' and 'In the event that your credit card purchase is declined, Steam will remove the games from the Library list. The next time you try to play the game, Steam will ask if you want to attempt the purchase again.' and 'You must make a valid purchase in order to play if your payment was declined for any reason.'"
  - tier: "Official"
    title: "Steam Support — 'Games Are Missing from my Library'"
    url: "https://help.steampowered.com/en/faqs/view/78F3-4DEB-80B4-E346"
    date: "2026-12-30 (accessed)"
    text: "Valve FAQ text: 'If you have already activated and played games on Steam in the past but the games are no longer appearing in your list of activated games, you are most likely logged into the wrong Steam account.' It also says: 'If you are sure that you are logged in to the correct Steam account, then the issue is most likely that your filter is set incorrectly.' It describes viewing hidden games via 'View > Hidden Games' and 'Right-click the game > select Manage > Remove from Hidden'. For a recent purchase it says to 'Check your email to ensure you received an email receipt from Steam for your purchase' and 'Find the purchase in your purchase history'."
  - tier: "Official"
    title: "Steamworks Documentation — Demos"
    url: "https://partner.steamgames.com/doc/store/application/demos"
    date: "2026-12-30 (accessed)"
    text: "Developer documentation states: 'Demos are a separate App ID that is associated with your full game's App ID.' and 'Steam has the ability to provide free demos for your customers so that they can try before they buy.' It also explains demo store pages: 'Steam will automatically include a prominent link from your demo store page back to your full game, making it easy for players to wishlist or purchase your game.'"
  - tier: "Official"
    title: "Steam announcement — 'SHIFT AT MIDNIGHT TOMORROW!!! 11:00 AM EDT' (price at launch)"
    url: "https://store.steampowered.com/news/app/3722330/view/1838407329268961"
    date: "2026-07-21 (published); 2026-12-30 (re-read via Steam News API)"
    text: "Under 'What will be in the full game?' it states 'STORY MODE: 13 Nights.' and 'ENDLESS MODE (BETA): Infinite nights, only unlockable after completing story mode.' Under 'How much will it cost?' it reads: '$9.99 USD with a Launch Discount. Even cheaper if you own one of the games we're bundling with!! (YAPYAP, Phasmophobia, Escape the Backrooms) Regional pricing will be active for those in other countries.'"
  - tier: "Official"
    title: "Steam announcement — 'A New Update On Release' (price lock)"
    url: "https://store.steampowered.com/news/app/3722330/view/1834602721200279"
    date: "2026-06-08 (published); 2026-12-30 (re-read via Steam News API)"
    text: "Pre-launch post dated 8 June 2026: 'we have locked in the price at $9.99 AND there will be a launch discount on top.' It also announces the release is 'being delayed again' and that the team is 'now targeting the second half of July'."
  - tier: "Official"
    title: "Steam announcement — 'STEAM AWARDS FINALIST' (Winter Sale 10% off)"
    url: "https://store.steampowered.com/news/app/3722330/view/1852363463731385"
    date: "2026-12-17 (published); 2026-12-30 (re-read via Steam News API)"
    text: "The 17 December 2026 post says: 'the Steam Winter Sale is running until January 4th, 2027 so you can grab Shift At Midnight with a 10% discount!' It also opens with the game being 'a finalist in the 'This Is My Job Now' category in the Steam Awards' and says voting ends 'January 2nd 2027'."
  - tier: "Official"
    title: "Steam announcement — 'MULTIPLAYER DEMO OUT NOW!' (demo release)"
    url: "https://store.steampowered.com/news/app/3722330/view/1811772772369596"
    date: "2025-09-29 (published); 2026-12-30 (re-read via Steam News API)"
    text: "The 29 September 2025 post announces 'the multiplayer demo for Shift At Midnight is finally out!' and links to 'https://store.steampowered.com/app/4050060/Shift_At_Midnight_Multiplayer_Demo/'. Its FAQ says the demo's 'main addition will be online co-op for up to 3 players' and answers 'What will change between this demo and the full release?' with 'The full release will be composed of randomly generated \"runs\"'."
  - tier: "Official"
    title: "Steam announcement — 'UPDATED DEMO THIS STEAM NEXT FEST' (demo systems)"
    url: "https://store.steampowered.com/news/app/3722330/view/1825093633195298"
    date: "2026-02-23 (published); 2026-12-30 (re-read via Steam News API)"
    text: "The 23 February 2026 post lists what the updated demo includes, e.g. 'Multi-Language Support: The Shift At Midnight demo is now fully localized and playable in the following languages: English, Traditional Chinese, Simplified Chinese, Spanish, Russian, Japanese, German, French, and Brazilian Portuguese.' and 'The \"Spin Wheel\": A game of chance has been installed in the break room.' It also notes 'Your first shift will always remain static for calibration purposes'."
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330 (39 items)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-30 (read; 39 items)"
    text: "All 39 announcements were scanned on 30 December 2026 for 'demo', 'playtest', 'free weekend', 'price', 'purchase' and 'ownership'. The newest item is 'STEAM AWARDS FINALIST' (17 December 2026); the newest gameplay changelog is 'MAJOR UPDATE 1.2' (15 December 2026), which has no billing, demo or ownership content. No announcement describes a Steam entitlement bug or a free weekend for the full game."
  - tier: "Community"
    title: "Steam discussion — 'Confusion on payment' (General Discussions)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743821210434124971/"
    date: "2026-12-26 (posted); 2026-12-28 (reply); 2026-12-30 (accessed)"
    text: "KodaBear8T (26 December 2026, 7:42:31 pm PST): 'I had played this game a couple months back and when i look into playing it today it says i need to pay is that a new detail or is that something that i had already done'. Mursa replied (28 December 2026, 5:24:22 pm PST): 'It means you have either a) bought it on different account b) refunded it c) deleted game permanently from your collection d) played demo/playtest Check the Help > Support section for more information.' The reply has no developer badge; no developer reply in the thread."
  - tier: "Community"
    title: "Steam discussion — 'cant find game' (Bugs) — same OP, cross-posted"
    url: "https://steamcommunity.com/app/3722330/discussions/1/743821210434132239/"
    date: "2026-12-26 (posted); 2026-12-30 (accessed)"
    text: "KodaBear8T (26 December 2026, 9:45:26 pm PST): 'I played this game a few months back and i go to play it today and it says i need to pay for it again'. Zero replies at the time of reading."
  - tier: "Editorial"
    title: "Check order, ownership table and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/pay-again-demo-vs-full-game-guide"
    date: "2026-12-30"
    text: "The order of the checks, the ownership comparison table, the 'do not rebuy before checking' rule and the FAQ answers are our synthesis of the sources above plus the site's FAQ, save and multiplayer pages. They are recommendations, not developer statements."
---

# Shift At Midnight Says I Need to Pay Again: Demo vs Full Game

Shift At Midnight asking you to pay again is usually not a bug. The free Shift At Midnight Multiplayer Demo is a separate Steam app (4050060) limited to three scripted shifts, while the paid full game is app 3722330. Check which entry you own, confirm your account, then your purchase history.

![Flow chart for Shift At Midnight pay-again reports: which app is in the library, checking the account, purchase history, a removed license, or demo-only play inside the 10% sale window](/images/pay-again-demo-vs-full-game-guide-flow.svg)

*Figure 1. A five-step check for the "says I need to pay again" report, and the two Steam apps side by side. [Official] / [Community] / [Editorial]*

## What players report, dated

Two Steam threads from the same account, KodaBear8T, appeared on 26 December 2026, two hours apart: one in General Discussions, one in Bugs. Both say the same thing: after playing "a couple months back", Steam now asks for payment again. [Community]

| Date (2026) | Platform | Thread | Player | What was posted | Status |
|---|---|---|---|---|---|
| 26 Dec, 7:42 pm PST | Steam General | "Confusion on payment" | KodaBear8T | "it says i need to pay is that a new detail or is that something that i had already done" | One reply [Community] |
| 26 Dec, 9:45 pm PST | Steam Bugs | "cant find game" | KodaBear8T | "i go to play it today and it says i need to pay for it again" | Zero replies [Community] |
| 28 Dec, 5:24 pm PST | Same General thread | Reply | Mursa | "It means you have either a) bought it on different account b) refunded it c) deleted game permanently from your collection d) played demo/playtest" | No developer badge; no dev reply [Community] |
| 17 Dec | Steam news | "STEAM AWARDS FINALIST" | hermionekw | "the Steam Winter Sale is running until January 4th, 2027 so you can grab Shift At Midnight with a 10% discount!" | Announcement [Official] |
| 15 Dec | Steam news | "MAJOR UPDATE 1.2" | Bun Muen | New modes, customers, Laser Cannon and Pulse Scanner; no billing content | Announcement [Official] |

Mursa's four causes are a player's answer, not a Valve or Bun Muen statement. [Community] Each still maps to a check you can run yourself.

## The demo is a separate free app — and it is not the full game

Steam's developer documentation says: "Demos are a separate App ID that is associated with your full game's App ID." [Official] The two IDs here are:

| Steam entry | App ID | Type | Price | Content |
|---|---|---|---|---|
| Shift At Midnight | 3722330 | Game | Paid; $9.99 USD at launch; now 10% off until 4 January 2027 | 13 randomly generated story shifts, Endless Mode, updates [Official] |
| Shift At Midnight Multiplayer Demo | 4050060 | Demo | is_free: true; store page says "Free Demo" | "three pre-scripted shifts" and "a limited set of tools and weapons" [Official] |

The demo appdetails page spells it out: "This demo limits the gameplay to three pre-scripted shifts, while the full game will contain 13 randomly generated shifts." [Official] Its store page reads "Free Demo". [Official]

So the bug report's "played this game a few months back" is not evidence of owning the full game. If you only downloaded the demo — released 29 September 2025, before the 22 July 2026 launch — your library holds the demo entry, and app 3722330 still shows "Add to Cart". [Official]

## Is Shift At Midnight free on Steam?

No. The store page, appdetails record (is_free: false) and pre-launch posts all describe a paid game. [Official] The developer wrote on 8 June 2026: "we have locked in the price at $9.99 AND there will be a launch discount on top." [Official] On 21 July 2026 the post gave the same figure: "$9.99 USD with a Launch Discount." [Official]

The current deal is the Steam Winter Sale: the 17 December 2026 announcement says "you can grab Shift At Midnight with a 10% discount!" until "January 4th, 2027". [Official] The store page on 30 December 2026 still showed "SPECIAL PROMOTION! Offer ends 4 January -10%". [Official] Regional prices vary; the copy we read showed local currency at 10% off. [Official]

## Check 1: are you on the right Steam account?

Steam Support's "Games Are Missing from my Library" article says that if games you played are no longer in your list, "you are most likely logged into the wrong Steam account." [Official] It suggests using the Help site to find other accounts tied to your email or phone. [Official]

Mursa's first cause is the same: "bought it on different account". [Community] If you switched Steam accounts since then, that alone explains the prompt.

## Check 2: is the game filtered or hidden?

If you are sure about the account, Steam Support says "the issue is most likely that your filter is set incorrectly." [Official] Confirm all games are visible in your Library, then check hidden entries: "View > Hidden Games"; to restore one, "Right-click the game > select Manage > Remove from Hidden". [Official]

## Check 3: did the purchase actually complete?

If you bought the game and saw the pay prompt later, Steam Support says Steam "may allow you to play the game while it is in the process of authorizing your credit card." [Official] If the card payment is declined, "Steam will remove the games from the Library list. The next time you try to play the game, Steam will ask if you want to attempt the purchase again." [Official]

Also check for an email receipt: without one, the purchase may still be pending; confirm in your purchase history. [Official] A refunded purchase also returns you to a "Buy" state — Mursa's "refunded" path. [Community] Our [FAQ page](/guides/faq-content) covers the refund window.

## Check 4: was the game removed from your collection?

Mursa's third cause is "deleted game permanently from your collection". [Community] A removed license is not gone forever in most cases: Steam's Help site has an "It's not in my library" route that offers to restore a previously removed package rather than charge you again. This flow is documented in Steam community threads, not a Valve FAQ article we could fetch on 30 December 2026. [Community] Before paying twice, open Steam Support, search Shift At Midnight, and pick the "not in my library" option. [Editorial]

## Check 5: only the demo, or a playtest?

Mursa's last cause is "played demo/playtest". [Community] For Shift At Midnight the demo side is concrete: the free demo app 4050060 is a different entry from the paid app 3722330. [Official] The demo got its own Steam Next Fest update on 23 February 2026; a player who tried it and returned months later would see only the demo in the library. [Official] No announcement in the 39-item news feed mentions a free weekend or a free trial of the full game. [Official]

## Why this is not a documented Shift At Midnight bug

All 39 Steam announcements were scanned on 30 December 2026. The newest is "STEAM AWARDS FINALIST" (17 December 2026) and the newest gameplay changelog is "MAJOR UPDATE 1.2" (15 December 2026). [Official] None mentions a billing or ownership bug, and neither thread got a developer reply. [Official]

The developer's bug intake is Discord: every recent changelog closes with "If you come across any bugs or crashes, please join the discord and let me know!". [Official] A pay prompt about an owned game is a Steam entitlement matter; Steam Support is the right desk. [Editorial]

If you find you do not own the full game, buying it now gets the Winter Sale price before 4 January 2027. [Official] For saves, see our [save system guide](/guides/save-system-and-cloud-guide) and the [Steam Cloud fix guide](/guides/save-not-syncing-steam-cloud-guide). New players can start with our [beginner guide](/guides/beginner-guide); [Update 1.2](/guides/update-1-2-relaxed-hardcore-endless-guide) covers December's changes.

## FAQ

### Is Shift At Midnight free on Steam?

No. The store page and appdetails show a paid game (is_free: false), priced at "$9.99 USD with a Launch Discount" at launch. [Official] It is 10% off in the Steam Winter Sale until 4 January 2027. [Official] The free item is the separate Multiplayer Demo (app 4050060). [Official]

### Why does Steam say I need to pay for Shift At Midnight again?

One player posted this in two threads on 26 December 2026. [Community] Check in order: the Steam account, Library filters and hidden games, purchase history and email receipt, then whether the game was removed from the account. [Official] Playing only the free demo is the fifth possibility. [Official]

### How long is the Shift At Midnight demo compared with the full game?

The demo is limited to "three pre-scripted shifts" with "a limited set of tools and weapons". [Official] The full game has "13 randomly generated shifts" in story mode. [Official]

### Did the developer change the price or make the game free?

No announcement does. The June 2026 post says "we have locked in the price at $9.99", and the December 2026 news only mentions the 10% Winter Sale. [Official]

### Where do I report a bug with this?

A pay prompt about a game you own is a Steam account or entitlement question, so use Steam Support. [Editorial] For in-game bugs the developer asks for reports through the Discord linked in every changelog. [Official]

## Bottom Line

Shift At Midnight asking you to pay again is almost always an ownership question, not a game bug. [Community] The free Multiplayer Demo is a separate app (4050060) with three scripted shifts; the paid game is app 3722330 at $9.99, now 10% off until 4 January 2027. [Official] Check the account, filters, receipt and removed licenses before buying again. [Editorial]
