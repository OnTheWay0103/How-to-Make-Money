---
title: "Shift At Midnight Achievements: All 10 and Unlock Rates"
description: "All 10 Shift At Midnight Steam achievements with verified global unlock rates, the only officially published requirement, and a practical route to 100 percent."
category: "Guides"
version: "2.0"
updated: "2026-11-09"
date: "2026-11-09"
keywords:
  - "shift at midnight achievements"
  - "all achievements shift at midnight"
  - "shift at midnight achievement list"
  - "shift at midnight trophy guide"
  - "100 percent completion shift at midnight"
  - "shift at midnight locked and loaded"
related:
  - endings-guide
  - chainsaw-guide
  - weapons-guide
  - story-walkthrough
  - save-system-and-cloud-guide
  - bug-fixes-stuck-items-softlocks
  - hat-hunter-achievement-guide
sources:
  - tier: "Official"
    title: "Steam — GetGlobalAchievementPercentagesForApp (gameid 3722330)"
    url: "https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330"
    date: "2026-11-09 (fetched; HTTP 200)"
    text: "The endpoint returned exactly 10 achievement entries with a global unlock percentage for each. Those ten keys and percentages are the complete table on this page. No achievement outside this list was published."
  - tier: "Official"
    title: "Steam announcement — '30 NEW CUSTOMERS + MORE' (app 3722330)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-09-01 (published); 2026-11-09 (accessed)"
    text: "Read verbatim: 'Added Chainsaw as a purchasable melee weapon - now required for the LOCKED AND LOADED achievement.' This is the only unlock requirement the developer has published for any of the ten achievements."
  - tier: "Community"
    title: "Destructoid — All Shift at Midnight achievements and how to complete them"
    url: "https://www.destructoid.com/all-shift-at-midnight-achievements-and-how-to-complete-them/"
    date: "2026-11-09 (search-index excerpt; direct fetch blocked, HTTP 000)"
    text: "Used only to confirm the ten display names that map to the API keys (corroborated by GameRant and TheGamer). No unlock condition was copied from these guides; where the developer has not published a requirement, the table still says 'Not published'."
  - tier: "Editorial"
    title: "Rate bands, replay routine and 100 percent route"
    url: "https://shiftatmidnightwiki.vercel.app/guides/achievements-guide"
    date: "2026-11-09"
    text: "Grouping by unlock rate, the 'which to check first' order, the replay routine and the FAQ answers are our recommendations built on the two official sources above. They are not developer statements, and no unlock condition on this page was inferred from an achievement name."
---

# Shift At Midnight Achievements: All 10 and Unlock Rates

Shift At Midnight has exactly ten Steam achievements, and Steam publishes a global unlock rate for every one of them. This page lists all ten with the rates measured on 9 November 2026, marks clearly which unlock conditions the developer has published, and turns the rates into a practical route to 100 percent.

## Where this list comes from

The list is not scraped from a guide site or reconstructed from memory. It comes from Steam's own achievement statistics endpoint:

`https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330`

On 9 November 2026 that endpoint answered HTTP 200 and returned **exactly ten entries** — no more. Each entry carries an internal key (for example `ACH_FIRST_BLOOD`) and a global unlock percentage. Steam returns internal keys, not display strings. The ten names below are the in-game names, corroborated by Destructoid, GameRant and TheGamer — names only, no conditions copied.

This page does not guess a condition from an achievement name, and it does not copy conditions from third-party guides, because neither can be checked against the game.

The Xbox side is listed separately below, because the Xbox achievement list was not verified for this page.

## All 10 achievements and global unlock rates

Rates are the share of all Shift At Midnight players on Steam who have unlocked each achievement, as reported on 9 November 2026. Sorted from most common to rarest.

| # | Achievement | Steam key | Global unlock | Official unlock condition |
|---|---|---|---:|---|
| 1 | First Blood | `ACH_FIRST_BLOOD` | 96.6% | Not published |
| 2 | Still Breathing | `ACH_STILL_BREATHING` | 93.3% | Not published |
| 3 | Silenced | `ACH_SILENCED` | 89.2% | Not published |
| 4 | Freed | `ACH_FREED` | 79.4% | Not published |
| 5 | Relentless | `ACH_RELENTLESS` | 45.0% | Not published |
| 6 | Last Performance | `ACH_LAST_PERFORMANCE` | 44.2% | Not published |
| 7 | Grave Decision | `ACH_GRAVE_DECISION` | 35.1% | Not published |
| 8 | Locked And Loaded | `ACH_LOCKED_AND_LOADED` | 20.6% | **Partly published** — the Chainsaw is officially required (1 September 2026 changelog) |
| 9 | True Ending | `ACH_TRUE_ENDING` | 15.7% | Not published |
| 10 | Empty Home | `ACH_EMPTY_HOME` | 11.0% | Not published |

Nine of the ten rows say "Not published" for a reason. The game's announcements, which we read in full (all 36 entries returned by the Steam news feed for app 3722330), name exactly one achievement and exactly one requirement. Everything else would be an assumption.

## What a global unlock rate actually tells you

A global rate answers one question: of everyone who owns the game on Steam, what share has this achievement? It is a fact about the player population, not a specification of the achievement.

Three consequences matter when you plan a completion run. First, the rates include players who bought the game and barely played it, which is why the top four sit above 79 percent — those achievements are reaching almost everyone who starts. Second, a low rate does **not** mean "hard". It can mean the achievement sits deep in a campaign, needs a long session, depends on a random event, or was simply missed by people who finished and moved on. This page cannot tell you which of those applies, because none of it is published. Third, the numbers move. They are a snapshot of 9 November 2026 and will drift upward as more players finish the game.

There is also no per-platform breakdown: the data is one blended Steam figure.

## The one condition the developer has actually published

The 1 September 2026 update added the Chainsaw and attached one achievement to it. The changelog reads, verbatim: "Added **Chainsaw** as a purchasable melee weapon - now required for the LOCKED AND LOADED achievement."

That gives you a real, checkable requirement for one of the ten: you need the Chainsaw. Where it is bought, what it costs and how it behaves in combat are covered in the [Chainsaw Guide](/guides/chainsaw-guide); the wider weapon list is in the [Weapons Guide](/guides/weapons-guide). Note what the sentence does **not** say: it does not say the Chainsaw is the only requirement, and it does not describe how the achievement triggers. Buying it is the part we can confirm.

At 20.6 percent it is the third-rarest achievement, which is consistent with a requirement added five weeks after launch — our reading of the number, not a developer statement.

## Difficulty bands, grouped by rate only

The bands below sort the ten by their unlock percentage and nothing else. They are a planning aid, not a claim about what each achievement asks for. [Editorial]

| Band | Achievements | Unlock rate | What the band is good for |
|---|---|---:|---|
| Near-universal | First Blood, Still Breathing, Silenced, Freed | 79–97% | Already unlocked for most players a few shifts in |
| Mid | Relentless, Last Performance | 44–45% | The split point: reachable in normal play, easy to leave behind |
| Lower | Grave Decision, Locked And Loaded | 21–35% | Most often still locked after a first campaign |
| Rarest | True Ending, Empty Home | 11–16% | Verify individually before replaying anything |

One detail stands out: True Ending (15.7%) and Empty Home (11.0%) sit under five points apart, while Grave Decision (35.1%) is far above both. Two achievements that close together are earned by broadly the same slice of players. This page cannot explain what separates them, so check both on your own profile rather than assuming one implies the other.

## Check your own profile before you replay

Steam shows locked and unlocked achievements on the game's achievement page in your library, and the same page repeats the global percentages. Filter to locked only before you start a second run. Replaying a whole campaign to recover one achievement you already have is the most common waste of time in this game, and it is entirely avoidable.

Write down the locked ones. If the list is down to two or three, you are chasing specific triggers, not running a completion route — and a fresh save is the wrong tool.

## A practical route to 100 percent

This is the order we would use. It is a recommendation, not a developer guide. [Editorial]

1. **Finish the campaign once without replaying shifts.** A single straight playthrough tells you which of the ten you naturally have. Replaying before that is guesswork.
2. **Filter your achievement page to locked.** Compare against the table above and count what is left.
3. **Handle Locked And Loaded explicitly.** It is the only achievement with a published requirement: buy the Chainsaw. See the [Chainsaw Guide](/guides/chainsaw-guide).
4. **Replay individual shifts rather than starting over.** The campaign is structured as separate shifts, so a targeted replay is cheaper than a new save. The [Story Walkthrough](/guides/story-walkthrough) maps what each shift contains.
5. **For the two rarest, decide before acting.** True Ending and Empty Home are close enough in rate that you should confirm exactly which one is missing on your profile first. The [Endings Guide](/guides/endings-guide) covers the finale decisions.
6. **Do not grind while a reported bug is active.** Players report items and weapons going unresponsive in later shifts, and whether that touches achievement progress is unconfirmed. If it happens, follow the [Bug Fixes Guide](/guides/bug-fixes-stuck-items-softlocks) first.
7. **Back up before a fresh save.** Cloud saves exist on Steam, but a manual copy costs nothing. See the [Save System Guide](/guides/save-system-and-cloud-guide).

Co-op is a separate open question. Whether achievements unlocked in a friend's session count toward your own profile is not documented, so treat any claim as unconfirmed until you see it on your achievement page. [Unconfirmed]

## Achievements on Xbox and Game Pass

Shift At Midnight launched on Steam and on Xbox / PC Game Pass on 22 July 2026. The Steam list above is verified. The Xbox list — its names, its count and its gamerscore split — was **not** verified for this page, and this page does not copy Steam names onto Xbox on the assumption that they match. [Unconfirmed]

If you play on Xbox and want a verified list, the achievement panel on your own console is the authoritative source for your account.

## Tracking progress without a spreadsheet

- The Steam achievement page is the only reliable tracker; it shows your state and the global rate side by side.
- Screenshot your locked list before a replay and save the second round trip.
- Re-check the percentages after a major update — a new requirement like the Chainsaw can move a rate sharply.

## FAQ

**How many achievements does Shift At Midnight have?**
Ten on Steam, as returned by Steam's achievement statistics endpoint on 9 November 2026. [Official]

**What are the unlock conditions?**
Nine are not published. The one exception is Locked And Loaded, which the 1 September 2026 changelog ties to the Chainsaw. This page will not guess the rest. [Official]

**Which achievement is rarest?**
Empty Home, at 11.0 percent. True Ending is second at 15.7 percent. [Official]

**Which is easiest?**
By rate, First Blood at 96.6 percent. That is a statement about how many players have it, not about how it is earned. [Official]

**Do I need a new save for 100 percent?**
Usually not. The campaign is split into shifts, so a targeted replay is normally enough. A fresh save is a last resort, and back it up if you take it. [Editorial]

**Do mods or co-op affect achievements?**
Unconfirmed. No official statement covers either case. [Unconfirmed]

## What this page does not claim

- It does not give an unlock condition for any achievement except Locked And Loaded.
- It does not translate an achievement name into a task.
- It does not publish a difficulty rating from third-party guides.
- It does not claim the Xbox list matches the Steam list.
- It does not present the percentages as permanent; they were measured on 9 November 2026.

## The short version

Ten achievements, ten verified global unlock rates, one published requirement. First Blood through Freed are effectively automatic for anyone who plays; Relentless and Last Performance split the population; Grave Decision, Locked And Loaded, True Ending and Empty Home are the ones that usually remain. Buy the Chainsaw if Locked And Loaded is still locked, check your own profile before replaying anything, and treat every claim about conditions or co-op as unconfirmed until the developer publishes it.
