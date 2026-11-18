---
title: "Shift At Midnight Thieves: Catch Shoplifters or Let Them Go"
description: "Shift At Midnight thieves are shoplifters the ID check cannot screen. Here are the two counter options, whether force is punished, and the co-op freeze bug."
category: "Guides"
version: "1.0"
updated: "2026-11-19"
date: "2026-11-19"
keywords:
  - "shift at midnight thieves"
  - "shift at midnight thief"
  - "shift at midnight shoplifters"
  - "how to catch thieves in shift at midnight"
  - "how to stop thieves in shift at midnight"
  - "shift at midnight give items back"
  - "shift at midnight you may leave thief"
  - "shift at midnight robber"
related:
  - enemy-bestiary
  - boss-tactics
  - advanced-tactics
  - story-walkthrough
  - coop-strategy-guide
  - solo-guide
sources:
  - tier: "Official"
    title: "Steam store page - Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-11-19 (accessed; appdetails endpoint returned HTTP 200)"
    text: "Official description: 'Work together across randomly generated shifts to investigate your customers, as some are only pretending to be human', 'Make sure they are human before you let them leave', and 'Story Mode with 13 Randomly Generated Shifts'. The store page says nothing about thieves, shoplifters or robbers, and defines the screening loop only for doppelgangers."
  - tier: "Official"
    title: "Steam News API - all 36 announcements for app 3722330"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-11-19 (read; HTTP 200, 36 items)"
    text: "All 36 announcement bodies were scanned for 'thief', 'thieves', 'shoplift', 'steal', 'robber' and 'theft'. There are no hits, so no changelog has ever documented a theft event or given it rules. The closest official statement on non-doppelganger events is the 2025-09-29 demo FAQ: the full release 'will include a shitton of customers, random silly/scary/funny events, items, monsters, traps and more'."
  - tier: "Official"
    title: "Steam discussion - 'Severe lag/bugs while playing two-player, especially when reaching Night 12' - developer reply (hermionekw, [developer])"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229860108/"
    date: "2026-07-26 (report); 2026-07-27 (developer reply); 2026-11-19 (accessed)"
    text: "The report includes: 'If one player talks to a thief while the other talks to a customer at the same time, the thief's dialogue options become glitched.' The reply from the account carrying Steam's developer badge on these forums reads: 'Thank you for reporting these bugs! I have logged them to be checked'. This is the strongest official acknowledgement that thief dialogue exists and can break in co-op."
  - tier: "Official"
    title: "Steam discussion - 'screen keeps becoming uninteractable-unplayable' - publisher staff reply (Jake Kwalee)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677493394813303/"
    date: "2026-07-23 (report); 2026-07-24 (Jake Kwalee reply); 2026-11-19 (accessed)"
    text: "Report: 'Just now I went to stop a thief but also got pulled into a conversation by a customer at the exact same time, it froze my screen and both people so my co-op person couldn't dismiss them and I have to restart entirely.' The reply from Jake Kwalee - the account that answers as Kwalee staff across these forums - says: 'ty for the report weve had it a few times! the extra info is allways handy tyvm'. Staff, not the developer; treat it as publisher acknowledgement."
  - tier: "Community"
    title: "Steam discussion - 'Stealing' (opened 2026-07-23)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677493394796899/"
    date: "2026-07-23 (posts); 2026-11-19 (accessed)"
    text: "The only thread that describes the thief conversation directly. Original post: 'Do we tell them \"You may leave\" or \"Give items back\" There are no question marks or anything so it feels odd whats the option for \"GIVE ME BACK WHAT YOU STOLE\"'. Reply 1: 'if they don't give the items back, kill them and the game doesn't punish you for it...'. Reply 2: 'Treat thieves the same you would as a doppleganger. Neither are human so just get your items back even if it requires force.'"
  - tier: "Community"
    title: "Steam discussion - 'For Creator, another gamebreaker' (opened 2026-09-21)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/569298022367931550/"
    date: "2026-09-21 (post); 2026-11-19 (accessed)"
    text: "Report: 'when the night comes of the first shoplifters, when i wanna catch them in the store, without alarm and a costumer stays near, i catched the thief and the costumer speaked to me, i can't do any action no more'. It is the only report that dates the event ('the first shoplifters') and it describes the interaction as catching a thief inside the store, not at the register. The thread has zero replies."
  - tier: "Community"
    title: "Steam discussion - 'A comprehensive list on doppelgangers' (demo era, 2025-12-23)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/690870479611973333/"
    date: "2025-12-23 (post); 2026-11-19 (accessed)"
    text: "Written during the single-player demo, so its night-by-night list no longer matches the randomised release. Its one relevant line is about a different event: 'shoot the robber once in the chest so you don't lose anything'. A later reply in the same thread notes the list stopped working when the release randomised customers."
  - tier: "Editorial"
    title: "Decision order, catch routine and co-op assignment"
    url: "https://shiftatmidnightwiki.vercel.app/guides/thieves-shoplifters-guide"
    date: "2026-11-19"
    text: "The order of decisions, the co-op assignment advice, the comparison with the doppelganger penalty rules, and every statement marked [Unconfirmed] are our synthesis of the sources above plus this site's existing bestiary, boss and co-op pages. They are recommendations, not developer statements."
---

# Shift At Midnight Thieves: Catch Shoplifters or Let Them Go

Thieves in Shift At Midnight are shoplifters who try to leave without paying, and the ID and NET Database checks do not flag them. At the counter you get two options: let them go, or demand the items back. Players report that using force is not punished. The trap is that this happens on an already busy shift.

This page covers the event, the two counter options, how to catch one without abandoning the register, and the co-op bug that has broken this interaction since July.

## What a thief is, and what it is not

A thief is not a doppelganger. The entire screening loop — ID, database fields, questions, the Emotoscope — is built to catch customers who are not human. A thief walks through that loop without tripping it, because the theft is a separate event layered on top of a normal transaction. [Community]

The only thread that describes the conversation is titled "Stealing", opened 23 July 2026 — the day after release. The poster could not tell which option was correct:

> "Do we tell them 'You may leave' or 'Give items back' There are no question marks or anything so it feels odd whats the option for 'GIVE ME BACK WHAT YOU STOLE'"

The game does not mark the "right" answer, and both options look like role-play. [Community]

Whether a thief counts as human is genuinely unresolved. One reply in that thread argues the opposite of what most players assume: "Treat thieves the same you would as a doppleganger. Neither are human so just get your items back even if it requires force." Our existing boss-tactics page calls thieves "a human threat, not doppelgangers". The honest position is that the game never says, the forum disagrees, and the only observable evidence is the punishment rule below. [Unconfirmed]

## The two counter options

**"Give items back"** is the recovery option. The reported outcome is that the thief may refuse, and that refusal is what turns the encounter physical. [Community]

**"You may leave"** is the release option. What it actually costs you — the stolen stock, store money, the nightly quota, or your rating — is not documented anywhere we could verify. Nobody in the thread reports testing it against the end-of-shift results screen. [Unconfirmed]

The practical read: "Give items back" is the option with a known ending, "You may leave" the one with an unknown. With seconds before the thief reaches the door, take the branch players have actually reported.

## Is killing a thief punished?

The clearest player answer is no. From the same thread: "if they don't give the items back, kill them and the game doesn't punish you for it." [Community]

That matters because Shift At Midnight punishes the opposite mistake: shooting a customer you have not confirmed as a fake docks your pay, and the burden is on you to be sure before you execute anyone. The thief interaction is the exception players have found — the game appears to flag a thief as a valid target the moment they refuse. The exemption is reported for thieves only. It does not make a guess at the register safe. [Community]

## When thieves show up

There is one dated player report: "when the night comes of the first shoplifters." That phrasing implies a scripted introduction followed by later appearances, but the poster does not name the shift. [Community]

Community walkthroughs place the theft event on Shift 7, the same shift as the Dentist's arrival and the first Louisa Mari fake. We could not confirm that night number from a forum post, so treat Shift 7 as the community-placed date rather than a fact. What the shift number does tell you is the workload: the theft is not the only thing competing for your attention that night. [Community]

In Endless Mode there is no confirmed thief schedule. The developer's pre-release FAQ promised "random silly/scary/funny events" in the full release; theft fits that description, but no changelog or report pins down how often it rolls. [Unconfirmed]

## How to catch one without losing the shift

The report that dates the event also describes the method: you catch a thief "in the store", not at the register. [Community] That single detail drives the whole routine.

1. **Do not chase them out of the building.** The store is still live. Every second you spend sprinting after one thief is a second the register, the queue and the gas pumps are unwatched.
2. **Intercept inside the sales floor.** Get between the thief and the exit while there is still floor left, and start the conversation there.
3. **Resolve it in one action.** Demand the items back. If the thief refuses, end it and return to the counter. Community walkthroughs consistently rate shooting above chasing for this event; our own tactics page gives the same advice. [Community]
4. **Check the shift's other scripted event before you commit.** On the night the Dentist is also active, a long chase is how you lose the shift, not how you save the stock.

If a thief reaches the door, do not follow. An unattended counter on a scripted threat night costs more than one stolen item.

## The co-op bug that breaks this exact interaction

This is the part almost nobody writes about, and it has official acknowledgement.

Three separate reports describe the same failure: a thief conversation and a customer conversation running at the same time. The 23 July report is the clearest:

> "Just now I went to stop a thief but also got pulled into a conversation by a customer at the exact same time, it froze my screen and both people so my co-op person couldn't dismiss them and I have to restart entirely."

A second report on 26 July is more specific about the symptom: "If one player talks to a thief while the other talks to a customer at the same time, the thief's dialogue options become glitched." [Community]

The developer replied to the second thread on 27 July — "Thank you for reporting these bugs! I have logged them to be checked" — and Kwalee staff replied to the first on 24 July with "weve had it a few times". [Official] The problem was still being reported on 21 September 2026, which is why the workaround below matters more than the bug report. [Community]

**The workaround is assignment, not repair.** In co-op, one player owns the thief and the other owns the register. Do not start a second conversation while a thief dialogue is open. If a partner freezes inside a conversation, the other player can sometimes dismiss the overlapping customer; if both are locked, the run is gone. Solo players never hit this bug.

## The armed robber is a different event

Players use "thief" and "robber" interchangeably in search, and the game does not help. They are not the same encounter.

A robber is armed and demands money rather than stock. The only first-hand description we found is demo-era (December 2025): "shoot the robber once in the chest so you don't lose anything." [Community] That was written before the release randomised the shifts, so the night and the exact interaction are not reliable today.

One player report notes a robber ignoring a bear trap. That is one account, not a confirmed mechanic, so do not build a defence around trapping a robber. [Unconfirmed]

## Quick reference

| Situation | Reported answer | Confidence |
|---|---|---|
| Can the ID check identify a thief? | No — the screening loop is for doppelgangers | Community |
| What are the counter options? | "You may leave" / "Give items back" | Community (verbatim) |
| Is killing a thief punished? | Players report no punishment | Community |
| Is a thief human? | Disputed in the only thread that discusses it | Unconfirmed |
| Where do you catch one? | Inside the store, before the exit | Community |
| Chase or shoot? | Shoot; chasing leaves the store unattended | Community |
| Co-op safe? | Freezes if a thief dialogue and a customer dialogue overlap | Official (acknowledged) |
| Is the robber the same event? | No — armed, demands money, not stock | Community (demo-era) |

## What is still unconfirmed

- How much a thief takes, and whether the loss hits store money, personal funds or the quota.
- What "You may leave" costs at the results screen.
- Whether the theft event is fixed to a shift or can roll randomly in Story Mode.
- What the "without alarm" phrase in the September report refers to — no other post describes an alarm.
- Whether the co-op dialogue freeze has been fixed in a later build.
- Whether thieves appear in Endless Mode at all.

The results screen is where to test any of these, and the Steam bug forum is where acknowledged reports land.

## Related guides

- [Enemy Bestiary](/guides/enemy-bestiary) — every threat in one table, including the one-line thief entry
- [Major Encounters](/guides/boss-tactics) — the Shift 7 set piece from the threat side
- [Advanced Tactics](/guides/advanced-tactics) — the shooting-over-chasing routine in context
- [Story Walkthrough](/guides/story-walkthrough) — what else is scripted on the same night
- [Co-Op Strategy](/guides/coop-strategy-guide) — role assignment that stops two conversations colliding
- [Solo Guide](/guides/solo-guide) — why solo players never see the dialogue freeze
