---
title: "Shift At Midnight Stuck Restocking Screen: What Works"
description: "Stuck in Shift At Midnight's restocking screen? The dated reports, the co-op down-and-revive workaround, what solo players can try, and why no patch shipped."
category: "Guides"
version: "1.0"
updated: "2026-11-18"
date: "2026-11-18"
keywords:
  - "shift at midnight stuck restocking"
  - "shift at midnight restocking screen"
  - "shift at midnight restock bug"
  - "shift at midnight cant move while stocking"
  - "shift at midnight shelf stuck"
  - "shift at midnight stuck shelf exclamation"
  - "shift at midnight softlock restocking"
  - "shift at midnight cant exit restock"
related:
  - bug-fixes-stuck-items-softlocks
  - night-10-bucket-stuck-guide
  - save-system-and-cloud-guide
  - coop-strategy-guide
  - resource-management
  - solo-guide
  - stuck-in-dialogue-guide
sources:
  - tier: "Official"
    title: "Steam discussion - 'Stuck Restocking Items' - developer reply (hermionekw, [developer])"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394710374/"
    date: "2026-07-23 (posted); 2026-11-18 (accessed)"
    text: "The thread's second reply comes from an account carrying Steam's developer badge on the app 3722330 forums. Verbatim: 'Thank you for reporting - I have logged this issue and we have had multiple reports so the dev is working on a fix :]'. This is the earliest official acknowledgement of the restocking lock."
  - tier: "Official"
    title: "Steam discussion - 'Stuck on restocking' - developer reply (hermionekw, [developer])"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581680955258912511/"
    date: "2026-09-17 (posted); 2026-11-18 (accessed)"
    text: "Same developer account closes the thread with: 'This is a known issue that is being fixed, thanks for reporting guys'. Two months after the first acknowledgement the issue is still described as open, not fixed."
  - tier: "Official"
    title: "Steam News API - all 36 announcements for app 3722330"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-11-18 (read)"
    text: "All 36 announcements were scanned for 'restock', 'shelf', 'shelves' and 'stuck'. No changelog names a restocking lock. The most recent changelog is 2026-09-01 ('30 NEW CUSTOMERS + MORE'); its only related line is 'Lots of various bug fixes and crash fixes'. The 2026-08-20 and 2026-07-29 changelogs use the same generic wording. Player reports dated 2026-10-17 and 2026-11-07 are later than every changelog that mentions bug fixes."
  - tier: "Community"
    title: "Steam discussion - 'Stuck Restocking Items' (opened 2026-07-22)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394710374/"
    date: "2026-07-22 to 2026-11-07 (posts); 2026-11-18 (accessed)"
    text: "Original post: after finishing the quick tutorial, while a co-op partner spoke to the next customer, the poster was stocking and then could not move or do anything; 'ESC does not work'. Reply 2026-07-22: 'get someone to kill you and revive you'. Reply 2026-10-17: 'This is still an issue 3 months later'. Reply 2026-10-21: 'Shoot the other player, it'll fix it (confirmed)'. Reply 2026-11-07: 'i just encountered it'."
  - tier: "Community"
    title: "Steam discussion - 'Stuck on restocking' (opened 2026-08-29)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581680955258912511/"
    date: "2026-08-29 to 2026-09-17 (posts); 2026-11-18 (accessed)"
    text: "Original post: 'Bug where you cannot escape the restocking screen'. A 2026-09-10 reply gives the reproduction: start with a box that still has stock (the poster ended with 7 after restocking), interact with a shelf that needs restocking, restock it fully, and the box then reads 'empty' while the shelf keeps its yellow exclamation point. Other replies: 'i been getting that every time', 'stuck on restocking screen when a customer is attended at the counter', 'Same, happens to often', 'My friend had this happen as well'."
  - tier: "Community"
    title: "Steam discussion - 'GETTING STUCK.' (opened 2026-10-02)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581683835681614346/"
    date: "2026-10-02 (posted); 2026-11-18 (accessed)"
    text: "A co-op player reports a client-side lock: whoever is not hosting randomly gets stuck and 'cant move or interact with anything', and swapping host moves the problem to the other player. The thread does not mention restocking, so it is used here only as a related symptom, not as evidence for this bug."
  - tier: "Editorial"
    title: "Workaround ranking, prevention checklist and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/restocking-stuck-guide"
    date: "2026-11-18"
    text: "The ordering of workarounds, the distinction between the two reported shapes of the lock, the prevention checklist and the FAQ answers are our synthesis of the sources above plus the site's existing save, co-op and bug pages. They are recommendations, not developer statements."
---

# Shift At Midnight Stuck Restocking Screen: What Works

If the restocking action traps you in Shift At Midnight, you are hitting a reported lock, not a missing keybind. Players have described it since 22 July 2026: the restock prompt takes over, and movement, interaction and Escape all stop responding. The developer has acknowledged it twice. In co-op, a down-and-revive has cleared it.

## The two shapes players report

**The soft freeze.** You start or finish stocking and the character simply stops. The 22 July 2026 report is the cleanest example: the poster was stocking while their co-op partner spoke to the next customer, then could not move or do anything. Escape did not work. [Community]

**The shelf that will not clear.** You finish a restock, the box reads "empty", but the shelf keeps its yellow exclamation mark and the prompt will not close. The 29 August 2026 thread opens with "Bug where you cannot escape the restocking screen". [Community]

Both leave you standing but locked out mid-shift.

## Confirmed reports, dated

| Date (2026) | Where | What it says |
|---|---|---|
| 22 July | "Stuck Restocking Items" opens | Cannot move or do anything while stocking; Escape does not work |
| 22 July | Same thread, reply | "get someone to kill you and revive you" |
| 23 July | Same thread, [developer] reply | "I have logged this issue and we have had multiple reports so the dev is working on a fix" |
| 29 August | "Stuck on restocking" opens | "Bug where you cannot escape the restocking screen" |
| 30 August | Same thread | "i been getting that every time" |
| 5 September | Same thread | Stuck when a customer is being served at the counter |
| 6 September | Same thread | "Same, happens to often" |
| 10 September | Same thread | Full reproduction sequence (below) |
| 12 September | Same thread | "was stuck with this bug as well" |
| 17 September | Same thread, [developer] reply | "This is a known issue that is being fixed" |
| 17 October | First thread | "This is still an issue 3 months later" |
| 21 October | First thread | "Shoot the other player, it'll fix it (confirmed)" |
| 7 November | First thread | "i just encountered it" |

Two separate threads, at least ten players, and the two latest reports arriving after the developer called it "known". Not one bad install. [Community]

## How players reproduce it

The most detailed account, posted on 10 September 2026, describes a four-step sequence. Treat it as one player's reconstruction, not a developer-confirmed cause. [Community]

1. Carry a box that still has stock left. The poster finished the sequence holding 7 units.
2. Interact with a shelf that needs restocking.
3. Restock that shelf fully.
4. The box now reads "empty", as if the shelf cannot take more, but the shelf still shows the yellow exclamation point.

Two other players tie the lock to a counter interaction: one was stocking while their partner served a customer, another says it happens "when a customer is attended at the counter". [Community] A pattern, not a proven trigger.

## What actually gets you out (co-op)

One recovery has multiple independent reports, and it needs a second player. [Community]

| Move | Works? | Reported |
|---|---|---|
| Down the stuck player, then revive them | Yes, co-op only | 22 July 2026 |
| Shoot the other player | Yes, co-op only (that player's word) | 21 October 2026 |
| Press Escape | No; the original poster says it does nothing | 22 July 2026 |
| Wait it out, or open and close the pause menu | Not reported to work in either thread | — |

Both force the character into a downed state and back. It is a workaround, not a fix, and the developer has not endorsed it. Do it before the entity phase, not during it. [Editorial]

## What solo players can do

Nothing in either thread confirms a solo recovery, and most players hitting this are playing alone.

The game checkpoints at the end of a shift or a major story beat and has no manual save, so a mid-shift lock cannot be saved around: quitting to the menu returns you to the last checkpoint and costs you that shift. See the [Save System and Cloud Guide](/guides/save-system-and-cloud-guide) for the checkpoint behaviour and save locations.

The least destructive sequence we can defend:

1. Stop pressing interact. If the shelf still shows its marker while the box reads empty, step away and try a different shelf first.
2. If control does not return within a minute, quit to the menu rather than force-killing the process.
3. Back up the save folder before your next long session, so a second lock costs one shift instead of a run.

Do not delete the save. Nothing shows it fixes this, and it is the one step that turns a bad night into a lost campaign. [Editorial]

## What the developer has said, and what has shipped

The issue has official acknowledgement but no published fix.

On 23 July 2026 a developer-badged account replied to the first thread: "I have logged this issue and we have had multiple reports so the dev is working on a fix". On 17 September 2026 the same account closed the second thread with "This is a known issue that is being fixed, thanks for reporting guys". [Official]

No changelog names it. We read all 36 announcements returned by the Steam News API on 18 November 2026. The most recent changelog, 1 September 2026 ("30 NEW CUSTOMERS + MORE"), says only "Lots of various bug fixes and crash fixes"; the 20 August and 29 July changelogs use the same generic wording. [Official]

The two latest reports, 17 October and 7 November 2026, both land after every changelog that mentions bug fixes. As of 18 November 2026, treat the restocking lock as open.

## Why it probably happens

Inference, clearly labelled. [Editorial]

Both reported shapes look like a UI or input state that fails to release. When you enter the restocking interaction the game hands control to that prompt, and if the exit condition never fires, movement, interaction and Escape all stay routed to a prompt that is no longer usable. That matches "cannot move, cannot do anything, ESC does not work" exactly, and explains why the shelf marker and the empty box disagree. It also explains why a down-and-revive works: a down forces the player state to rebuild, which clears the stale interaction. The developer has not published a cause.

## Prevention checklist

None of this is guaranteed because the trigger is unconfirmed. These habits reduce exposure. [Editorial]

- **Keep a teammate in reach before a long restock.** The only recovery requires a second player.
- **Watch for the empty-box-and-yellow-marker mismatch.** If the box reads empty but the shelf still shows its marker, stop pressing interact and leave the prompt rather than trying to force it closed.
- **Avoid restocking during a counter interaction if you can.** Two reports place the lock during a customer being served; clear the queue, then stock.
- **Back up the save before long sessions.** The path and cloud copy are in the [Save System and Cloud Guide](/guides/save-system-and-cloud-guide).
- **Report it to the official Discord** with platform, night and a clip. Recent changelogs ask for reports there.

## Bugs this is not

Several distinct lock-ups exist, and mixing them up sends you down the wrong fix.

- **Items, weapons and traps stop responding after Night 8.** Different symptom, and it survives a restart. See [Bug Fixes: Stuck Items and Soft-Locks](/guides/bug-fixes-stuck-items-softlocks).
- **The Night 10 bucket sequence stalls.** A scripting problem with a documented order of operations. See the [Night 10 Stuck Guide](/guides/night-10-bucket-stuck-guide).
- **Stuck customers, the final entity refusing damage, duplicate customers.** All covered on the same bug page linked above.
- **A co-op client losing all movement while the host is fine.** Reported on 2 October 2026; that thread never mentions restocking, so we do not claim it is the same bug. If your whole input layer is dead rather than one prompt, start there.

## FAQ

### Is the restocking lock fixed?

No changelog names it, and players still reported it on 7 November 2026. The developer twice called it known. Treat it as open. [Official]

### Can I get out without a second player?

No solo recovery is reported. Quitting to the menu returns you to the last checkpoint, which costs the shift you were in. Back up the save first. [Community]

### Does quitting to the menu lose my progress?

Only back to the last checkpoint. There is no manual save, so a mid-shift lock always costs that shift. The [Save System and Cloud Guide](/guides/save-system-and-cloud-guide) has the details.

### Is this the same as the "can't pick up items" bug?

No. That bug stops pickups after Night 8 and survives a restart; this one locks the restocking prompt and clears in co-op with a down-and-revive. Different players, different threads. [Community]

### Does it happen on Xbox?

Every report we found is on the Steam version. No console report of this exact lock turned up, so treat console behaviour as unconfirmed. [Unconfirmed]

### Will verifying files or reinstalling help?

No evidence it does. The lock is session state, and reinstalling risks the save. Back up first. [Editorial]

## Sources

- Steam discussion, "Stuck Restocking Items" (thread opened 22 July 2026; developer reply 23 July 2026; later reports 17 October, 21 October and 7 November 2026): https://steamcommunity.com/app/3722330/discussions/1/581677493394710374/
- Steam discussion, "Stuck on restocking" (thread opened 29 August 2026; reproduction posted 10 September 2026; developer reply 17 September 2026): https://steamcommunity.com/app/3722330/discussions/1/581680955258912511/
- Steam discussion, "GETTING STUCK." (2 October 2026), used only as a related co-op symptom: https://steamcommunity.com/app/3722330/discussions/1/581683835681614346/
- Steam News API, all 36 announcements for app 3722330, read 18 November 2026: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json
- Steam discussion, "Pinned: Guide" by hermionekw, the developer-badged account that replied in both threads (16 July 2026): https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/
