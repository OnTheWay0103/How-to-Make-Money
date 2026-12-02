---
title: "Shift At Midnight Stuck Customer: Duplicate & Overlap Fixes"
description: "When a Shift At Midnight customer gets stuck, duplicates, or blocks the register, here is what players report, why it happens, and what actually helps."
category: "Guides"
version: "1.0"
updated: "2026-12-03"
date: "2026-12-03"
keywords:
  - "shift at midnight stuck customer"
  - "shift at midnight customer stuck"
  - "shift at midnight duplicate customer"
  - "shift at midnight customer won't leave"
  - "shift at midnight overlapping customers"
  - "shift at midnight customer blocking register"
  - "shift at midnight customer bug"
  - "shift at midnight customer stuck at counter"
related:
  - bug-fixes-stuck-items-softlocks
  - customers-walking-out-doppelgangers-guide
  - doppelganger-guide
  - restocking-stuck-guide
  - camera-view-stuck-guide
sources:
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/"
    date: "2026-12-03 (accessed)"
    text: "Official description frames service at the counter: 'examine their ID, cross-check their details in the computer, and observe their behaviour.' It warns 'miss one and they will return later that shift' and lists co-op for up to 3 players. It does not describe duplicate, overlapping or stuck customers, so those behaviours are treated as community-reported below."
  - tier: "Official"
    title: "Steam News API — all announcements for app 3722330, scanned for a customer-jam fix"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-03 (fetched)"
    text: "Every announcement returned on 2026-12-03 was scanned for customers, dialogue, conversation, stuck, softlock, overlapping and interaction. No changelog names duplicate, overlapping or stuck customers. The newest gameplay changelog is 2026-09-01 '30 NEW CUSTOMERS + MORE', which closes with 'Lots of various bug fixes and crash fixes'; everything after it is a sale, bundle or awards post. The 2026-07-23 day-one patch only promised a fix for players who crash and then 'unable to interact with the cursor or any buttons'."
  - tier: "Community"
    title: "itch.io — Shift At Midnight comments, post by TheBeesKnees259"
    url: "https://itch.io/post/14859250"
    date: "posted c. 2025 (page shows '1 year ago'); 2026-12-03 (accessed)"
    text: "Detailed player log. The poster 'witnessed the next two customers spawn right in front of me at the same time'; they 'approached the register at the same time, overlaying their dialogue'; they 'begun sliding back and forth as they fought to be first in line'; and 'the behavior of multiple customers entering the shop at the same time continues'. A customer named Nate 'failed to provide any items or any id', leaving him 'remaining there indefinitely unless you kill him', though 'his presence does not stop other customers coming in'. The post is on the developer's itch.io demo page, so treat it as a player report, not a current build confirmation."
  - tier: "Community"
    title: "Steam discussion — 'Bug with the camera view' (related freeze variants)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/811335793676363040/"
    date: "2025-10-17 (posted); replies through 2026-07; 2026-12-03 (accessed)"
    text: "In the same thread that documents the camera lock, players describe customer-related freezes. One got 'stuck talking to someone in there car' and regained control only 'when the car finally left'. Another's 'camera got randomly stuck stocking shelfs when a friend talked to a customer'. A third summarises the pattern as 'friends get randomly stuck in an action and can't move or exit'."
  - tier: "Community"
    title: "Shift At Midnight Wiki (shiftatmidnight-wiki.wiki) — 'Fixes for Stuck Customers and the Final Entity'"
    url: "https://shiftatmidnight-wiki.wiki/guide/shift-at-midnight-bugs"
    date: "2026-12-03 (accessed)"
    text: "Community troubleshooting write-up. It describes 'two copies of the same customer' pushing into each other, with one that 'may lose its items and remain in the store'; overlapping characters where 'dialogue, questions, and transactions can overlap'; doorway congestion where customers 'can obstruct movement and interfere with characters leaving'; and a broken transaction state if a sale completes while an injured customer flees. It states there is no established recovery for a customer who stays after their items disappear, and recommends 'Do not cancel dialogue to place multiple customers in the store.' Because this is a fan wiki, its claims are used only where a genuine player report or the Steam thread also supports the symptom."
  - tier: "Editorial"
    title: "Diagnosis order, workaround ranking, prevention checklist and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/customer-stuck-duplicate-guide"
    date: "2026-12-03"
    text: "The order in which to test the symptom, the distinction between a stuck customer and a normal browsing NPC, the workaround ranking and the FAQ answers are our synthesis of the sources above plus the site's existing doppelganger, customer, restocking and camera pages. They are recommendations, not developer statements."
---

# Shift At Midnight Stuck Customer: Duplicate and Overlapping Customer Fixes

If a customer in Shift At Midnight gets stuck, duplicates, or blocks the register, players describe two failures: two customers spawning at once and overlapping their dialogue, and a customer whose items vanish but who never leaves. No changelog confirms a fix, so prevention and a few workarounds are the reliable options.

## Quick answer

| Question | Answer |
|---------|--------|
| What does it look like? | Two customers spawn together and overlap dialogue, or one stays after losing its items [Community] |
| Is it a doppelganger? | Not necessarily — screen the customer before you shoot [Community] |
| Why does it happen? | A community write-up ties duplicate spawns to canceling dialogue; no official cause is published [Community] [Unconfirmed] |
| Can I free the customer? | No confirmed fix exists; killing a confirmed fake clears that one, and reloading the save is the fallback for solo [Community] |
| Is it fixed? | No changelog through 2026-12-03 names it [Official] |

## The three shapes players report

The phrase "stuck customer" covers several states, each needing a different response.

**Duplicate and simultaneous spawns.** A player log on the itch.io demo page describes "the next two customers spawn right in front of me at the same time"; they "approached the register at the same time, overlaying their dialogue" and "begun sliding back and forth as they fought to be first in line". The poster adds that "the behavior of multiple customers entering the shop at the same time continues". [Community]

**The customer who will not leave.** In the same log, a customer named Nate "failed to provide any items or any id" and ended up "remaining there indefinitely unless you kill him", although "his presence does not stop other customers coming in". [Community] A community troubleshooting write-up describes the same shape as a duplicate whose counterpart completes a transaction: "the remaining customer's items disappeared, but the character stayed inside the store." [Community]

**Doorway and register congestion.** When customers stack at the exit, a community write-up says they "can obstruct movement and interfere with characters leaving". [Community] That version is most likely to make a shift feel broken, because the queue cannot clear.

## Why duplicate customers appear

The most specific explanation is community-reported, not official. The troubleshooting write-up recommends "Do not cancel dialogue to place multiple customers in the store," which implies that canceling a customer's dialogue can leave an extra copy behind. [Community] The itch.io log's simultaneous spawns fit that picture. [Community]

Treat the exact cause as unconfirmed. No Steam announcement or developer statement explains the customer queue. [Official] The sources agree on behaviour, not mechanism: two customers can occupy the store at once, their dialogue can overlap, and one can be left behind after its items disappear. [Community]

## What to try, in order

None of these is a developer-confirmed fix. They run from the least to the most disruptive, and each is tied to a report. [Editorial]

1. **Stop canceling dialogue.** If you have been backing out of customer conversations, let the next customer finish; the community write-up names dialogue cancellation as the thing to avoid. [Community]
2. **Screen the stuck customer before shooting.** Nate "failed to provide any items or any id", which is a screening problem as much as a bug. Run the ID and NET checks first; kill a confirmed fake, but shooting a human costs money. See the [Doppelganger Guide](/guides/doppelganger-guide) for the check order. [Community]
3. **Clear the queue around it.** Because a stuck customer may still let others through — the itch.io log says Nate's "presence does not stop other customers coming in" — serve the customers who can be served rather than standing still. [Community]
4. **Let a scripted action finish.** In the Steam thread, a player "stuck talking to someone in there car" regained control only "when the car finally left". If a customer event is mid-play, wait it out before assuming a hard lock. [Community]
5. **In co-op, test host versus client.** A player-side freeze and a customer-state jam look similar. If the host can act and a client cannot, treat it as the co-op freeze family and read the [Camera View Stuck Guide](/guides/camera-view-stuck-guide) and the [Co-op Strategy Guide](/guides/coop-strategy-guide). [Editorial]
6. **Reload the save for a hard jam.** A customer who stays after its items vanish has "no established recovery". Quitting to the menu returns you to the last checkpoint, which costs the shift but not the run. Back up the save first; the [Bug Fixes and Soft-Locks Guide](/guides/bug-fixes-stuck-items-softlocks) covers where it lives. [Community] [Editorial]

## Prevention checklist

Because the trigger is unconfirmed, these are risk reducers rather than guarantees. [Editorial]

- **Never cancel dialogue to speed up a line.** The community write-up names it as how duplicate customers get created. [Community]
- **Do not finish a sale while an injured customer is already fleeing.** The write-up says that can desynchronize the customer's dialogue and transaction state. [Community]
- **Keep the doorway clear.** Customers crowding the exit is the version that blocks movement and character exits. [Community]
- **Clear the queue before the entity phase.** Extra customers in the store set up the final-entity problem below. [Community]

## This is not the final-entity damage bug

A related symptom gets filed under "stuck customer": the final entity stops taking damage while customers are inside. A community write-up says scaring or shooting one remaining customer triggered completion. [Community] That is an entity-fight workaround, not a fix for a duplicate customer; see the [Night Won't End After the Entity Guide](/guides/night-wont-end-after-entity-guide). A customer who will not leave is a queue problem; an entity that will not die is a finale problem.

## Why this is not a normal browsing customer

Customers who walk in, browse, and leave without buying are background NPCs, not missed doppelgangers, and they are supposed to leave. [Community] See [Do Customers Who Walk Out Count?](/guides/customers-walking-out-doppelgangers-guide). The stuck-customer problem is different: the character stays, overlaps dialogue, or remains after its items vanish.

## Is it fixed?

No published fix names it. We scanned every announcement returned by the Steam News API on 2026-12-03; no changelog mentions duplicate, overlapping or stuck customers. [Official] The newest gameplay changelog is 2026-09-01 ("30 NEW CUSTOMERS + MORE"), which says only "Lots of various bug fixes and crash fixes". [Official] The only earlier interaction promise is the 2026-07-23 day-one patch, which targeted post-crash interaction, not a customer queue. [Official]

The strongest report is from the itch.io demo page and is roughly a year old, so it is not proof of the current build; the Steam variants are from the full-game forums. [Community] Until a changelog names the queue, treat the jam as open and preventable rather than solved.

## FAQ

### Is the stuck customer a doppelganger?

Not automatically. Nate in the itch.io log "failed to provide any items or any id", which is a screening red flag, but a stuck duplicate can also be a copy of a human. Run the ID and NET checks before you shoot; killing a human customer costs money. [Community]

### Can I just shoot the stuck customer?

If it is a confirmed fake, yes — the itch.io log says Nate stays "unless you kill him". If you have not screened it, no: the same bullet that clears a fake costs you cash on a human. [Community]

### Does reloading fix it?

It clears the current session by returning you to the last checkpoint, which loses the shift you were in. There is no manual save, so a mid-shift jam always costs that shift rather than the run. Back up the save before a long session. [Editorial]

### Does it happen in co-op only?

No. The detailed duplicate report is solo, and the Steam freeze variants are co-op. Treat it as a general customer-state problem and test host versus client online. [Community]

## Related guides

- [Bug Fixes: Stuck Items and Soft-Locks](/guides/bug-fixes-stuck-items-softlocks) — item pickups, the final-entity lock and other soft-locks
- [Do Customers Who Walk Out Count?](/guides/customers-walking-out-doppelgangers-guide) — normal browsing NPCs versus real fakes
- [Doppelganger Guide](/guides/doppelganger-guide) — the ID and NET screening order before you shoot
- [Stuck Restocking Screen](/guides/restocking-stuck-guide) — when the shelf prompt, not a customer, locks you
- [Stuck in Camera View](/guides/camera-view-stuck-guide) — the co-op freeze family and how to get out

## Sources

- Steam store page, Shift At Midnight (app 3722330), accessed 2026-12-03: https://store.steampowered.com/app/3722330/
- Steam News API, announcements for app 3722330, fetched 2026-12-03: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json
- itch.io, Shift At Midnight comments, post by TheBeesKnees259 (posted c. 2025), accessed 2026-12-03: https://itch.io/post/14859250
- Steam discussion, "Bug with the camera view" (posted 2025-10-17; replies through 2026-07), accessed 2026-12-03: https://steamcommunity.com/app/3722330/discussions/0/811335793676363040/
- Shift At Midnight Wiki (shiftatmidnight-wiki.wiki), "Fixes for Stuck Customers and the Final Entity", accessed 2026-12-03: https://shiftatmidnight-wiki.wiki/guide/shift-at-midnight-bugs
