---
title: "Does Shift At Midnight Use AI? What the Developer Says"
description: "Does Shift At Midnight use AI? Steam shows no AI disclosure, and the developer's itch.io page says no generative AI was used. What that means and how to check."
category: "Guides"
version: "1.0"
updated: "2027-01-01"
date: "2027-01-01"
keywords:
  - "does shift at midnight use ai"
  - "shift at midnight ai"
  - "shift at midnight ai generated"
  - "shift at midnight generative ai"
  - "shift at midnight ai disclosure"
  - "shift at midnight no ai"
  - "shift at midnight developer bun muen"
  - "shift at midnight steam ai"
related:
  - faq-content
  - beginner-guide
  - solo-guide
  - patch-notes-history
  - update-1-2-relaxed-hardcore-endless-guide
  - pay-again-demo-vs-full-game-guide
sources:
  - tier: "Official"
    title: "Steamworks Documentation — Content Survey (section 3: Generative Artificial Intelligence Content)"
    url: "https://partner.steamgames.com/doc/gettingstarted/contentsurvey"
    date: "2027-01-01 (accessed)"
    text: "Valve's developer documentation lists three content survey sections: '1) General Content', '2) Mature Content' and '3) Generative Artificial Intelligence Content'. It reads: 'The third part of the survey deals with generative artificial intelligence in your development or product. We are aware that many modern game development environments have AI powered tools built into them. Efficiency gains through the use of these tools is not the focus of this section. Instead, it is concerned with the use of AI in creating content that ships with your game, and is consumed by players. This includes content such as artwork, sound, narrative, localization, etc.' It defines two disclosures: 'Pre-Generated: Any kind of content that ships with your game and is consumed by players that is created with the help of AI tools during development.' and 'Live-Generated: Any kind of content created with the help of AI tools while the game is running.' It also says: 'Once your build and store page are approved for release, some questions in the survey cannot be edited without first contacting Steam Support.' The page does not name any specific game."
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2027-01-01 (accessed)"
    text: "Fetched the full store page HTML and searched it for 'AI Generated', 'Disclosure', 'generative' and 'AI-Generated': zero matches. The page shows no 'AI Generated Content Disclosure' block. It lists developer Bun Muen, publisher Kwalee, release date 22 Jul 2026, and the 'Mature Content Description' note 'Plenty of gore and blood present.' Review boxes read 'Recent Reviews: Very Positive (648) - 82% of the 648 user reviews in the last 30 days are positive.' and 'English Reviews: Overwhelmingly Positive (6,649) - 95% of the 6,649 user reviews for this game are positive.'"
  - tier: "Official"
    title: "Steam appdetails API — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/api/appdetails?appids=3722330&l=en"
    date: "2027-01-01 (fetched)"
    text: "Returns name 'Shift At Midnight', developers ['Bun Muen'], publishers ['Kwalee'], release_date '22 Jul, 2026', recommendations total 15336, content_descriptors ids [2, 5] with notes 'Plenty of gore and blood present.' No key containing 'ai' appears in the response (the only match for the two letters is 'detailed_description'). There is no AI disclosure field and no AI-generated content note."
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330 (39 items)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2027-01-01 (read; 39 items)"
    text: "All 39 announcement bodies were scanned on 1 January 2027 for 'AI', 'artificial', 'generative' and 'intelligence': zero matches. The newest item is 'STEAM AWARDS FINALIST' (17 December 2026); the newest gameplay changelog is 'MAJOR UPDATE 1.2' (15 December 2026), which lists 'Many bug fixes and optimizations' and asks players to report bugs and crashes in the Discord. No announcement addresses AI use, AI tools or AI-generated content."
  - tier: "Official"
    title: "itch.io — 'Shift At Midnight by bun muen' (developer's own game page)"
    url: "https://bunmuen.itch.io/shiftatmidnight"
    date: "2027-01-01 (accessed)"
    text: "The page's game info block reads 'Status Released', 'Rating Rated 4.7 out of 5 stars (371 total ratings )', 'Author bun muen', 'Genre Simulation' and under Content: 'No generative AI was used'. The page is the single-player demo listing: it says 'A downloadable game', 'Demo Playthrough: ~40 mins', 'MULTIPLAYER DEMO NOW LIVE ON STEAM' and 'I have upgraded this game into a MULTIPLAYER CO-OP Steam Demo!', and links to https://steampowered.com/app/3722330/ for wishlisting. The Content line therefore is the developer's declaration on the itch.io demo page, not a Steam store-page field."
  - tier: "Community"
    title: "GameAICheck — 'Does Shift At Midnight use AI? Steam AI disclosure check'"
    url: "https://gameaicheck.com/game/3722330/shift-at-midnight"
    date: "checked against Steam 16 December 2026; 2027-01-01 (accessed)"
    text: "The page states 'No AI disclosure on Steam' and 'No AI use is disclosed. Shift At Midnight's Steam page has no AI Generated Content Disclosure, which Steam requires for AI content that ships with a game. Checked against Steam on Dec 16, 2026.' Under 'What the developer says' it adds: 'A missing disclosure means the developer hasn't declared any — it is not an independent guarantee.' It lists 'Bun Muen' as developer, 'Kwalee' as publisher, 'Jul 22, 2026' release and '14,928 player reviews, 89% positive (Very Positive)'."
  - tier: "Community"
    title: "PCGame.com — 'Shift At Midnight on PC: system requirements, reviews, price, co-op'"
    url: "https://www.pcgame.com/3722330/shift-at-midnight"
    date: "Steam page checked 25 December 2026; 2027-01-01 (accessed)"
    text: "Under 'Does Shift At Midnight use AI-generated content?' the page answers: 'No AI-generated content is disclosed on the game's Steam page. Self-reported by the developer under Steam rules: it covers AI content that ships in the game, not tools used to make it.' and 'Steam page checked on Dec 25, 2026.'"
  - tier: "Editorial"
    title: "Check order, disclosure table, the 'AI teammates' distinction and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/shift-at-midnight-use-ai-guide"
    date: "2027-01-01"
    text: "The order of the checks, the comparison table, the distinction between generative AI content and the game's lack of AI teammates, and the FAQ answers are our synthesis of the sources above plus this site's FAQ, solo and demo pages. They are guides to what is published, not statements from Bun Muen or Valve. We did not find any Steam review or discussion thread on this topic, and the page says so."
---

# Does Shift At Midnight Use AI? What the Developer's Own Pages Say

No official page on Steam or the developer's itch.io listing says Shift At Midnight was built with generative AI. The Steam store page for app 3722330 carries no AI disclosure, and the developer's itch.io page for the game lists "No generative AI was used." That is a self-reported statement, not an independent guarantee.

![Three official places to check whether Shift At Midnight declares generative AI: Valve's Content Survey rules, the Steam store page with no AI disclosure block, and the developer's itch.io page saying no generative AI was used](/images/shift-at-midnight-use-ai-guide-flow.svg)

*Figure 1. What each official page shows when you check for generative AI use, as of 1 January 2027. [Official] / [Community] / [Editorial]*

## Short answer

- **Steam store page (full game, app 3722330):** no AI Generated Content Disclosure is shown. Checked 1 January 2027. [Official]
- **Developer's itch.io page:** the Content field reads "No generative AI was used" — on the older demo listing, not the Steam store page. [Official]
- **Developer's Steam announcements (39 items):** none mentions AI. [Official]
- **What it means:** no AI use has been declared; Valve's disclosure is filled in by the developer, so it is not independent proof. [Official]

## What Valve's AI disclosure rule actually says

Steam developers fill in a **Content Survey** before release. Valve's Steamworks documentation says the survey has three sections: general content, mature content, and "Generative Artificial Intelligence Content". [Official]

The third section reads:

> "Efficiency gains through the use of these tools is not the focus of this section. Instead, it is concerned with the use of AI in creating content that ships with your game, and is consumed by players. This includes content such as artwork, sound, narrative, localization, etc."

Valve splits the disclosure into **Pre-Generated** — content in the game created with AI tools during development — and **Live-Generated** — content created with AI tools while the game runs. [Official] A missing disclosure means neither category was declared; it says nothing about AI used for code autocomplete or placeholders that never ship. [Official]

## What the Steam store page for Shift At Midnight shows

We fetched the store page for app 3722330 and searched its HTML for "AI Generated", "AI-Generated", "Generative" and "Disclosure": none appear. [Official] The page has a "Mature Content Description" noting "Plenty of gore and blood present." but no "AI Generated Content Disclosure" block, which is where Steam shows a declared disclosure. [Official]

The appdetails API record agrees: the content descriptors received are ids 2 and 5 with the same note, and no AI-related field is returned. [Official]

So no AI content is declared on Steam: not a disclosure that says "none", but no disclosure block at all. [Official]

## What the developer's itch.io page says

Bun Muen's itch.io page for "Shift At Midnight" has a Content field that reads, verbatim, **"No generative AI was used"**. [Official] That is a stronger statement than the absence of a Steam disclosure: it is an affirmative, written denial.

There is an important caveat about its scope. The itch.io page is the single-player demo listing, not the Steam full game. Its own text describes it as "A downloadable game", "Demo Playthrough: ~40 mins", and announces "MULTIPLAYER DEMO NOW LIVE ON STEAM", saying the demo has been upgraded into a multiplayer demo and linking to the Steam page for Wishlists. [Official] The "No generative AI was used" line sits on that demo page.

Whether the developer would make the same declaration for every asset in the full Steam release is not stated anywhere we could find. Treat the itch.io line as the developer's statement about the game on that page, and the Steam side as "nothing declared". [Editorial]

## What independent trackers say

Two third-party trackers read Steam's AI disclosure for players:

| Source | Checked against Steam | What it says | Tier |
|---|---|---|---|
| GameAICheck | 16 December 2026 | "No AI use is disclosed. Shift At Midnight's Steam page has no AI Generated Content Disclosure, which Steam requires for AI content that ships with a game." | Community |
| PCGame.com | 25 December 2026 | "No AI-generated content is disclosed on the game's Steam page. Self-reported by the developer under Steam rules: it covers AI content that ships in the game, not tools used to make it." | Community |
| Steam store page (our check) | 1 January 2027 | No AI disclosure block in the page HTML; no AI field in appdetails | Official |
| Steam News feed (our check) | 1 January 2027 (39 items) | Zero mentions of AI, artificial or generative | Official |
| itch.io developer page (our check) | 1 January 2027 | Content: "No generative AI was used" (demo listing) | Official |

Both trackers reach the same conclusion as our own check, and both add the same warning: the disclosure is self-reported. GameAICheck puts it plainly: "A missing disclosure means the developer hasn't declared any — it is not an independent guarantee." [Community]

## Does Shift At Midnight use AI teammates or bots?

This is a different question that trips up some searches for "Shift At Midnight AI": the "AI" there means in-game opponents or helpers, not generative AI tools.

The game's Steam page describes an online co-op detective horror for up to 3 players; it does not advertise AI teammates or bots. [Official] Our own [FAQ](/guides/faq-content) and [Solo Guide](/guides/solo-guide) state that there are no AI companions in solo play: you fill every role yourself. [Editorial] So if you searched "shift at midnight ai" looking for computer-controlled partners, the answer is no — and that has nothing to do with generative AI.

## What about AI voices, art and text?

We could not find any official statement about specific assets beyond the two places above. The usual AI worries for other games — suspicious voice acting, melting textures, typo-ridden text — are not raised in the Steam reviews and discussion threads we reviewed on 1 January 2027. [Community] They may still be raised somewhere we did not see; our census covered the recent review page, the General, Bugs and Feedback discussion lists and the Steam community guides index. [Editorial]

What the store page does show is a low-poly look carried by user-defined tags such as "Retro", "3D" and "First-Person", and a proximity voice chat feature, which is players talking to each other, not synthetic voices. [Official] Neither is evidence about AI use either way.

## How to check it yourself

1. **Open the Steam store page** for Shift At Midnight (app 3722330), scroll below the "About this game" media and look for an "AI Generated Content Disclosure" block. On 1 January 2027 there is none. [Official]
2. **Read the appdetails API**, `store.steampowered.com/api/appdetails?appids=3722330&l=en`. The response has content descriptors and no AI field. [Official]
3. **Visit the developer's itch.io page** (`bunmuen.itch.io/shiftatmidnight`) and look at the Content line. It reads "No generative AI was used". [Official]
4. **Re-check after a patch.** Valve's documentation says some survey answers cannot be changed after the store page is approved without contacting Steam Support, so a later change may take time to appear. [Official] The newest Steam announcement as of 1 January 2027 is "STEAM AWARDS FINALIST" (17 December 2026); the newest changelog is MAJOR UPDATE 1.2 (15 December 2026), which says only "Many bug fixes and optimizations". [Official]

## FAQ

### Does Shift At Midnight use AI?

No AI content is declared on its Steam store page, and the developer's itch.io page states "No generative AI was used". Neither is independent proof, because Steam disclosures are completed by the developer. [Official]

### Is there an AI Generated Content Disclosure on the Steam page?

No. The store page HTML has no AI disclosure block and the appdetails response has no AI field as of 1 January 2027. [Official]

### Why do people ask this?

The game is credited to a single developer, Bun Muen, and presents a low-poly, retro-styled look; players regularly ask whether small-studio games use generated art or voices. We found no Steam review or discussion thread making that claim for this game. [Editorial]

### Does Shift At Midnight have AI teammates?

No. Solo play has no AI companions or bots. [Editorial]

### What would change the answer?

An "AI Generated Content Disclosure" appearing on the Steam store page, a developer statement, or a Steam announcement mentioning AI. None existed on 1 January 2027. [Official]

## What is not confirmed

- Whether the full Steam release contains any AI-assisted content that was not disclosed. Nobody has published an independent audit. [Unconfirmed]
- Whether the itch.io "No generative AI was used" statement was written for the demo only or is intended to cover the full game. [Unconfirmed]

## Bottom Line

On 1 January 2027, no official page says Shift At Midnight uses generative AI. The Steam store page for app 3722330 has no AI Generated Content Disclosure, its appdetails record has no AI field, and none of the 39 Steam announcements mentions AI. The developer's itch.io page states "No generative AI was used" on its demo listing. Two independent trackers agree on the Steam side. Valve's rule is self-reported, so treat this as "nothing declared", not as a guarantee. For more on the game's official facts, see the [FAQ](/guides/faq-content) and [Patch Notes](/guides/patch-notes-history).
