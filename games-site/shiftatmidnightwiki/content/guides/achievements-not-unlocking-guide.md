---
title: "Shift At Midnight Achievements Not Unlocking: Bug Reports"
description: "Players report the Empty Home and True Ending achievements not unlocking after finishing those routes. Dated Steam reports and what is confirmed in late 2026."
category: "Guides"
version: "1.0"
updated: "2026-11-22"
date: "2026-11-22"
keywords:
  - "shift at midnight achievements not unlocking"
  - "shift at midnight empty home achievement"
  - "shift at midnight empty home achievement not unlocking"
  - "shift at midnight true ending achievement"
  - "shift at midnight achievement bug"
  - "shift at midnight achievements not working"
  - "shift at midnight achievement not popping"
related:
  - achievements-guide
  - endings-guide
  - bug-fixes-stuck-items-softlocks
  - save-system-and-cloud-guide
  - story-walkthrough
  - multiplayer-faq-guide
sources:
  - tier: "Official"
    title: "Steam discussion - 'empty home achievement' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678051258070706/"
    date: "2026-07-28 (posted); 2026-07-29 (developer reply); 2026-11-01 (later reply); 2026-11-22 (accessed)"
    text: "Em_eXTea reports on 2026-07-28: 'I didnt get \"empty home\" achievement which is my last one and i am tired replay this game. i did everything what it required (not enough money and dont call sheriff to save him). I played it 3 times already and i am tired. i saw the previous reports about same bug and the devs answer but it still didnt fixed a week later (!).' snot91 replies the same day: 'Same thing.' A hermionekw account with the Steam developer badge (profile 76561198717462403) replies on 2026-07-29: 'We have had reports of issues with achievements and are working as hard as we can to fix them quickly! We really appreciate your patience.' On 2026-11-01 Ellyll0n adds: 'Tried to get this ending twice, and it's still not popping. Always saying no to calling Clyde and then not paying for surgery; it just gives you bad ending.'"
  - tier: "Community"
    title: "Steam discussion - 'No Achievements?' (true ending achievement)"
    url: "https://steamcommunity.com/app/3722330/discussions/2/581681621355401423/"
    date: "2026-09-07 (posted); 2026-11-22 (accessed)"
    text: "A player reports on 2026-09-07: 'I didn't recieve any achievements, or the true ending achievement throughout the entire game? Glitch? My husband and sister did though.' The thread has no replies. It is a separate report from the Empty Home thread and covers the True Ending achievement plus a claim of no achievements at all."
  - tier: "Official"
    title: "Steam News API - all 36 announcements for app 3722330"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-11-22 (read)"
    text: "All 36 announcements were read on 2026-11-22. None names an achievement-unlock fix. The newest gameplay changelog is 2026-09-01 '30 NEW CUSTOMERS + MORE', which says 'Added Chainsaw as a purchasable melee weapon - now required for the LOCKED AND LOADED achievement' and 'Lots of various bug fixes and crash fixes' but says nothing about achievements failing to unlock. The newest posts are sales and the 2026-11-02 Horror Game Awards nomination."
  - tier: "Official"
    title: "Steam - GetGlobalAchievementPercentagesForApp (gameid 3722330)"
    url: "https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330"
    date: "2026-11-22 (fetched; HTTP 200)"
    text: "The endpoint returned exactly 10 achievements on 2026-11-22. The relevant global unlock rates are Empty Home 11.1%, True Ending 15.7%, Grave Decision 35.2% and Locked And Loaded 20.3%. This confirms the achievements exist and are tracked by Steam; it does not explain why an individual player's copy fails to unlock."
  - tier: "Official"
    title: "Steam discussion - pinned Bugs forum reporting guide (developer post)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/"
    date: "2026-07-16 (posted); 2026-11-22 (accessed)"
    text: "Pinned by hermionekw with the Steam developer badge. It asks reporters to include 'What platform you are playing on', 'If the issue is a crash or bug', and 'Any images or videos to support'. This is the official reporting template used in the report section."
  - tier: "Editorial"
    title: "Workaround order, replay checks and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/achievements-not-unlocking-guide"
    date: "2026-11-22"
    text: "The order of checks, the advice not to wipe a save, and the FAQ answers are our synthesis of the reports above plus the site's existing achievements and endings pages. They are recommendations, not developer statements, and no unlock condition is asserted as official."
---

# Shift At Midnight Achievements Not Unlocking: Bug Reports

Some Shift At Midnight players finish the Empty Home or True Ending route and the achievement never unlocks. Steam threads from July to November 2026 describe the same failure, and a developer acknowledged achievement issues on 29 July 2026. No fix has been announced, so check your own profile before replaying.

## The short answer

| Question | Answer |
|---|---|
| Which achievements are reported? | Empty Home most often, and True Ending; one player says no achievements unlocked at all [Community] |
| Is it acknowledged? | Yes — a developer replied on 2026-07-29 that achievement issues are known and being worked on [Official] |
| Is there a fix? | None named in any of the 36 Steam announcements read on 2026-11-22 [Official] |
| Does replaying help? | Reports say no; players tried the route two or three times and the achievement still did not appear [Community] |
| What should I do first? | Confirm the achievement is actually locked on your Steam profile, keep a save, and report with the details below |

## What players report

The reports cluster into two shapes: a single ending achievement that will not unlock, and a rarer claim that no achievements unlocked at all. Dates below are the post dates on the Steam forums.

| Date | Player | Report |
|---|---|---|
| 2026-07-28 | Em_eXTea | Empty Home not unlocked after the described conditions; played the ending three times [Community] |
| 2026-07-28 | snot91 | "Same thing," plus frustration at unskippable cutscenes on the replays [Community] |
| 2026-07-29 | hermionekw [developer] | "We have had reports of issues with achievements and are working as hard as we can to fix them quickly!" [Official] |
| 2026-09-07 | unnamed player | "I didn't recieve any achievements, or the true ending achievement throughout the entire game? Glitch?" [Community] |
| 2026-11-01 | Ellyll0n | Tried the ending twice, "still not popping," and says the game "just gives you bad ending" [Community] |

Four distinct players across three months describe an achievement that will not appear — a pattern in the reports, not proof of one cause. [Editorial]

## The Empty Home failure

Empty Home is the game's worst ending, and it is the achievement most often named in these reports. The [Endings Guide](/guides/endings-guide) covers the finale choices in detail; this page only covers the achievement not firing.

The players describe a specific route. Em_eXTea says they did what it required — "not enough money and dont call sheriff to save him." [Community] Ellyll0n describes the same path: "Always saying no to calling Clyde and then not paying for surgery; it just gives you bad ending." [Community]

Two things are worth separating:

- The reports say a bad ending plays. Players are reaching an ending; the complaint is that the achievement does not unlock afterward. [Community]
- The *official* unlock condition for Empty Home is **not published**. The [Achievements Guide](/guides/achievements-guide) lists all ten achievements and notes that nine have no official condition. The route above is what players say they did, not a developer-verified checklist. [Editorial]

Treat "refuse Clyde, skip the surgery payment" as players' shorthand for the Empty Home route, not a guaranteed trigger. [Editorial]

## True Ending and "no achievements at all"

A separate 7 September 2026 thread reports a wider failure: "I didn't recieve any achievements, or the true ending achievement throughout the entire game? Glitch? My husband and sister did though." [Community] That covers the True Ending achievement and a claim that none unlocked for that account, while others in the same household did.

Two readings fit, and the thread has no replies to settle it: [Editorial] it could be a per-account display or Steam-sync problem, or the same game-side unlock bug as Empty Home. Because it is a single account and others unlocked normally, it does not prove a universal bug — check your own achievement page first. [Editorial]

## Is there an official fix?

No fix has been announced. The developer reply on 2026-07-29 says reports of achievement issues exist and are being worked on, but it does not name a cause, an achievement, or a date. [Official]

All 36 announcements in the Steam news feed were read on 2026-11-22. None of them mentions achievements failing to unlock. The newest gameplay changelog is 2026-09-01 "30 NEW CUSTOMERS + MORE," which ties the Chainsaw to the LOCKED AND LOADED achievement and otherwise says only "Lots of various bug fixes and crash fixes." [Official] The newer posts are sales and a 2026-11-02 awards nomination.

That is a statement about the evidence, not a claim the bug is permanent; an unnamed "bug fixes and crash fixes" pass could have changed behaviour, but the November reports suggest it did not fix the Empty Home case. [Editorial]

## Before you replay: check the profile, not the guide

Replaying a full campaign to chase an achievement you already have is the most common waste of time here. Do these checks first.

1. **Open the Steam achievement page for Shift At Midnight and filter to locked.** Confirm the achievement is genuinely missing and not just hidden in a different view. [Editorial]
2. **Note which achievements are locked.** If only one or two remain, you are chasing a specific trigger, not a completion route. The [Achievements Guide](/guides/achievements-guide) has the full ten-item list and current global rates.
3. **Back up your save before any fresh attempt.** Steam cloud saves exist, but a manual copy costs nothing and protects you if a replay goes wrong. See the [Save System Guide](/guides/save-system-and-cloud-guide).
4. **Do not wipe your save on a guess.** None of the reports describes a fresh save as the fix, and starting over throws away the progress you already have. [Editorial]

## What the reports ruled out

The reports rule out some causes:

- **Replaying again.** Em_eXTea tried three times and Ellyll0n tried twice; neither reports success. [Community]
- **Waiting for an update.** The developer acknowledgment is from July 2026; the November 2026 reply still reports the problem. [Official][Community]
- **A single platform or mode.** The reports mention Windows and unspecified PC and do not consistently say solo or co-op, so neither can be blamed from this evidence. [Community]

None of these is a confirmed fix, and the list should not be read as instructions.

## Co-op, Xbox, and other open questions

Two related questions have no official answer:

- **Do co-op achievements count for your profile?** Not documented. If it matters, host the run yourself and check your page. [Unconfirmed]
- **Does Xbox / Game Pass behave the same way?** The Xbox list was not verified here and the reports reviewed were on PC; check your console's own panel. [Unconfirmed]

For multiplayer generally, see the [Multiplayer FAQ](/guides/multiplayer-faq-guide); for items that go unresponsive during a run, the [Bug Fixes Guide](/guides/bug-fixes-stuck-items-softlocks).

## What is confirmed, and what is not

| Claim | Status |
|---|---|
| Empty Home and True Ending achievements exist and Steam tracks them | Official; achievement statistics endpoint, 2026-11-22 |
| Empty Home global unlock rate is 11.1% and True Ending is 15.7% | Official; same endpoint, 2026-11-22 |
| A developer acknowledged achievement issues | Official; developer reply 2026-07-29 |
| Players report Empty Home not unlocking after finishing that route | Community; multiple reports, July to November 2026 |
| A fix has shipped | None named in the 36 announcements read 2026-11-22 |
| The exact official unlock condition for Empty Home | Not published |
| Replaying fixes it | No; reports say it did not |
| Co-op progress counts toward your achievements | Unconfirmed |
| Xbox achievements have the same problem | Unconfirmed |

## If you report it

The pinned Bugs forum guide asks for your platform, whether the issue is a crash or a bug, and any images or videos. [Official] Add the details that make an achievement report actionable:

- Platform (Steam PC, Xbox, or Game Pass) and whether it is cloud streaming.
- Solo or co-op, and who hosted.
- The missing achievement by its in-game name, and the ending you actually saw.
- How many times you have completed that ending.
- Whether any other achievement unlocked in that run, and whether a co-op partner got it.

A report that says "achievement bugged" is easy to lose. Name the achievement, the ending you saw, the platform, and how many attempts. [Editorial]

## FAQ

**Why is the Empty Home achievement not unlocking in Shift At Midnight?**
Players report finishing the Empty Home route and seeing a bad ending without the achievement appearing. A developer acknowledged achievement issues on 2026-07-29, but no fix has been announced since. Replaying did not help in the reports. [Community][Official]

**Do I need to start a new save to get it?**
No report describes a fresh save as the fix. Back up your current save and confirm the achievement is actually locked on your profile before replaying anything. [Editorial]

**Did the developers fix the achievement bug?**
No fix is named in any of the 36 Steam announcements read on 2026-11-22. The 2026-07-29 reply says the issues are being worked on, not resolved. [Official]

**Does co-op affect achievements?**
Unconfirmed. Whether achievements earned in a friend's session count for your own profile is not documented, so treat any claim as unverified until you see it on your achievement page. [Unconfirmed]

**Are Xbox and Game Pass achievements affected too?**
Unconfirmed. The reports reviewed were on PC and the Xbox achievement list was not verified for this page. Check your console's achievement panel directly. [Unconfirmed]

**Is Empty Home the same as the bad ending?**
The [Endings Guide](/guides/endings-guide) treats Empty Home as the worst ending. Players describe a bad ending on that route; the official condition is not published. [Community][Editorial]

## The short version

The Empty Home and True Ending achievements are reported as not unlocking after those routes. A developer acknowledged achievement issues in July 2026, but no announcement through 2026-11-22 names a fix, and replaying did not help. Confirm the achievement is locked on your profile, back up your save, and report the achievement name, ending, platform and attempt count. For the ending choices, read the [Endings Guide](/guides/endings-guide); for the full list, the [Achievements Guide](/guides/achievements-guide).
