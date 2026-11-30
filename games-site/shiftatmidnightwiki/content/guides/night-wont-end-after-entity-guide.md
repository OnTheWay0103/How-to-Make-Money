---
title: "Shift At Midnight: Night Won't End After the Entity Dies"
description: "Shift At Midnight can keep you in the store after the Entity dies, so the night never ends. What players reported, what the dev logged, and what to try."
category: "Guides"
version: "1.0"
updated: "2026-12-01"
date: "2026-12-01"
keywords:
  - "shift at midnight night won't end"
  - "shift at midnight stuck after killing entity"
  - "shift at midnight unable to go past night 19"
  - "shift at midnight endless mode stuck"
  - "shift at midnight day won't end"
  - "shift at midnight can't finish night"
  - "shift at midnight night does not end"
  - "shift at midnight progression stuck"
related:
  - endless-mode-guide
  - after-night-13-guide
  - entity-survival-guide
  - bug-fixes-stuck-items-softlocks
  - night-10-bucket-stuck-guide
  - save-system-and-cloud-guide
sources:
  - tier: "Official"
    title: "Steam discussion — 'unable to go past night 19' — developer reply"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581681621355358260/"
    date: "2026-09-06 (posted); 2026-09-17 (developer reply); 2026-12-01 (accessed)"
    text: "A developer-badged account (hermionekw) replies to the original stall report: 'Thanks for reporting I have logged this'. This is the only official acknowledgement of the night-not-ending bug found in the forums; logging a report is not a fix commitment."
  - tier: "Official"
    title: "Steam News API — full announcement scan for an end-of-night fix"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-01 (fetched)"
    text: "All announcements returned on 2026-12-01 were scanned for end-of-night, progression and soft-lock fixes. The newest gameplay changelogs are '15 CUSTOMERS + BUG FIXES' (2026-08-20) and '30 NEW CUSTOMERS + MORE' (2026-09-01); every post after that is a sale, bundle or awards notice. None names a night-not-ending fix."
  - tier: "Community"
    title: "Steam discussion — 'unable to go past night 19' (original report)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581681621355358260/"
    date: "2026-09-06 (posted); 2026-12-01 (accessed)"
    text: "Original post, verbatim: 'Whenever we finish the night we have to fight the entity and after they are all killed the night does not end.' The thread is filed under the Bugs sub-forum and has one reply, the developer's."
  - tier: "Community"
    title: "Steam discussion — 'Unable to finish day after killing entity'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/564796840407632405/"
    date: "2026-10-17 (posted); 2026-12-01 (accessed)"
    text: "Two-player PC co-op Endless Mode. Leaving on the bus at day's end 'did nothing'; the game displayed '[2/2]' and the day would not end. Leftover blood stains were cleaned and 'did not resolve the issue'. The same bug reappeared on night two of a fresh Endless save, and after choosing to end the day the player could still 'interact with all the items and walk around'."
  - tier: "Community"
    title: "Steam discussion — 'Can't go past night 10' (Story Mode progression stall)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581683736958999344/"
    date: "2026-09-28 (posted); 2026-12-01 (accessed)"
    text: "Solo PC, Night 10. After the forest grave-and-cauldron task the player returned to the shop and customers entered and left without buying despite full shelves; 'the game doesn't seem to progress'. Restarting the shift several times changed nothing."
  - tier: "Editorial"
    title: "Recovery order, symptom comparison and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/night-wont-end-after-entity-guide"
    date: "2026-12-01"
    text: "The order of the recovery steps, the comparison table that separates this stall from the entity-damage, restocking and camera locks, and the FAQ answers are our synthesis of the reports above and the site's Endless, entity, save and soft-lock pages. They are recommendations, not developer statements."
---

# Shift At Midnight: Night Won't End After the Entity Dies

If Shift At Midnight keeps you in the store after the hunt is over — every enemy dead, the night still running — you are hitting a reported post-story soft-lock. Players most often see it in Endless Mode around Night 19. A developer has logged it; no changelog through 1 December 2026 announces a fix.

## The short answer

- **It is a reported soft-lock, not a missed button:** the end-of-night report never fires. [Community]
- **It is mostly an Endless and post-story problem.** The clearest report is a Night 19 run that could not advance. [Community]
- **A developer logged it.** The reply on 17 September 2026 was "Thanks for reporting I have logged this". [Official]
- **It is not fixed.** The newest gameplay changelog is 1 September 2026, and nothing since names it. [Official]
- **There is no confirmed in-game fix.** Back up the save, then quit and reload. [Editorial]

## What the stall actually looks like

The night plays normally, the end-of-shift hunt starts, and you fight the entity. When the last enemy dies, the end-of-night report never appears — no results, no payout, no next night.

The original report is exact: "Whenever we finish the night we have to fight the entity and after they are all killed the night does not end." [Community] That player was on Night 19 of an Endless run, which is why the thread is titled "unable to go past night 19".

A second report describes the same failure from the other end of the night. In two-player PC co-op, leaving on the bus "did nothing"; the game showed `[2/2]`, the day would not end, and cleaning the last blood stains "did not resolve the issue". [Community] That counter is the only concrete clue: the game still believes a step is outstanding.

## The Endless Mode case that got logged

The Night 19 thread is the only case with a developer reply. Posted 6 September 2026, it was answered on 17 September by a developer-badged account: "Thanks for reporting I have logged this". [Official]

It confirms the report reached the developers; it does not promise a fix, name a build or set a date, and there is no follow-up as of 1 December 2026. Because the bug lands in Endless Mode, which the developers call a beta, the Q4 2026 update is the likeliest vehicle — but nothing official connects the two. [Editorial]

## The other shape: the bus won't end the day

The 17 October report is worth separating: there was no stalled entity kill, only an end-of-day departure that did nothing. The player hit it on night one of one Endless save and night two of another, and could still "interact with all the items and walk around" after choosing to end the day. [Community]

Treat the two as one family, not one proven cause. Both share the signature — the end-of-night trigger fails and the store stays live — but whether the fight and the bus feed the same condition is unknown. [Editorial]

## Does Story Mode have it too?

A Story Mode report looks close. On 28 September 2026 a solo PC player on Night 10 finished the forest grave-and-cauldron task, returned, and found customers entering and leaving without buying despite full shelves. "The game doesn't seem to progress," they wrote, and restarting the shift changed nothing. [Community]

Do not confuse this with the Night 10 bucket problem, where the forest fetch itself stalls because players expect two spare buckets that do not exist. Here the task was done and the stall came at the counter. See the [Night 10 Stuck Guide](/guides/night-10-bucket-stuck-guide) for that one. Whether the two are the same defect is unconfirmed. [Unconfirmed]

## Why it happens — confirmed versus not

Confirmed: the end-of-shift hunt is a real phase, the entity can be fought and killed, and the night should close after it. The [Entity Survival Guide](/guides/entity-survival-guide) covers the fight; the [Endless Mode Guide](/guides/endless-mode-guide) covers the post-story loop.

Not confirmed: the condition the game checks before showing the end-of-night report. No official post describes it, and the `[2/2]` counter is a single observation. Any claim that a specific leftover stain, customer or shelf causes it is a guess. [Unconfirmed] Without a known trigger, everything below is recovery, not repair.

## What to try, in order

None of these is developer-confirmed. They run from cheapest to most destructive.

1. **Check the objective counter.** If a `[2/2]`-style tracker is showing, find out which steps it still counts before acting. [Community]
2. **Clear the store.** Serve or release every remaining customer, then wait at the counter through a full cycle in case a transaction is pending. [Editorial]
3. **Clean everything.** It did not help the October reporter, but it is cheap and it was their first suspicion. [Community]
4. **Reload the save.** Quit to the menu and load again; if it resumes mid-night, replay from the last checkpoint. [Editorial]
5. **In co-op, test host versus client.** Have the host load the same save alone. If the night closes solo, the problem is session state, not the save. [Editorial]
6. **Restart the night, if the option is offered.** The Story Mode report says this did nothing for them, so do not count on it. [Community]
7. **Back up before force-quitting.** A force-quit during the results sequence is where a recoverable run is lost. The [Save System and Cloud Guide](/guides/save-system-and-cloud-guide) covers where saves live. [Editorial]

Do not delete the save first, and do not reinstall expecting a fix; these reports describe a mid-session progression state, not corrupt files. [Editorial]

## Telling it apart from other soft-locks

| Symptom | Likely problem | Where to go |
|---|---|---|
| Hunt ends, enemies dead, night still running | Night-not-ending stall (this page) | This guide |
| Entity stops taking damage and the fight freezes | Final-entity damage lock | [Bug Fixes and Soft-Locks](/guides/bug-fixes-stuck-items-softlocks) |
| Restocking screen will not close | Restocking screen lock | [Restocking Stuck Guide](/guides/restocking-stuck-guide) |
| Forced into the camera; Escape dead | Camera-view lock | [Camera View Stuck Guide](/guides/camera-view-stuck-guide) |
| Night 10 forest fetch will not complete | Bucket, coffin and barrel stall | [Night 10 Stuck Guide](/guides/night-10-bucket-stuck-guide) |
| Store will not load; black screen or crash | Startup or mid-game crash | [Black Screen Fix](/guides/black-screen-stuck-kwalee-logo-guide) |

The clean test: fight over but the night open — this bug. Fight still running but nothing takes damage — the entity-damage lock. Wrong view or UI — neither. [Editorial]

## Is it fixed yet?

No. We scanned every announcement returned by the Steam News API on 1 December 2026. The newest gameplay changelogs are "15 CUSTOMERS + BUG FIXES" (20 August 2026) and "30 NEW CUSTOMERS + MORE" (1 September 2026); everything after is a sale, bundle or awards post. None names this bug, and the developer's last word is the 17 September "logged" reply. [Official]

The reports also postdate that patch — the bus case is from 17 October — so no published note points to a fix. [Community]

## Reporting it so it gets fixed

The developers route bug reports to the official Discord, not Steam — every recent changelog says so. [Official] Include:

- Platform (Steam or Xbox) and whether you are host or client
- Mode and night number
- Solo or co-op, and player count
- Whether the entity was killed and any enemies remained
- What the objective counter showed
- A clip of the last thirty seconds before the stall
- Whether reloading reproduces it

The Bugs sub-forum is worth posting to as well; that is where the Night 19 thread got its developer reply. [Community]

## Reducing the risk

There is no confirmed prevention, because the trigger is unknown. The advice is about not losing more than you must.

- **Back up before long Endless runs.** That is the mode where this is reported, and where a lost night costs the most. [Editorial]
- **Note who hosts in co-op,** so you can run the host-versus-client test. [Editorial]
- **Treat a high Endless night count as fragile progress** until a fix ships. [Editorial]
- **Watch the Q4 2026 update notes.** Endless Mode's release is the likely vehicle, but no fix is announced, so check the changelog rather than assuming. [Official]

## FAQ

### Should the Entity die at all, or am I meant to survive it?

Both work, but killing it is normal. Community guides treat the patience bar as its health and say it can be gunned down; official material publishes no health or kill rules. See the [Entity Survival Guide](/guides/entity-survival-guide).

### Why does the night not end after the last enemy dies?

That is the reported bug, and there is no official explanation. The end-of-night report simply never appears. [Community]

### Does quitting and reloading fix it permanently?

No. Reloading is a recovery attempt for that night, not a repair. The stall is reported across separate saves, and no changelog announces a fix. [Community] [Official]

### Is it only in Endless Mode?

The confirmed reports are Endless. A Story Mode Night 10 stall looks related, but nobody has shown the two share a cause. [Unconfirmed]

### Will the Q4 2026 update fix it?

Not announced. The free update targets Endless Mode, which makes it the likely place for a fix, but no official post promises one. [Official]

## Sources

- Steam discussion, "unable to go past night 19" (posted 6 September 2026; developer reply 17 September 2026), including the reply "Thanks for reporting I have logged this": https://steamcommunity.com/app/3722330/discussions/1/581681621355358260/
- Steam discussion, "Unable to finish day after killing entity" (17 October 2026), two-player Endless Mode, bus will not end the day, `[2/2]` counter: https://steamcommunity.com/app/3722330/discussions/1/564796840407632405/
- Steam discussion, "Can't go past night 10" (28 September 2026), Story Mode Night 10 counter stall: https://steamcommunity.com/app/3722330/discussions/1/581683736958999344/
- Steam News API, announcements for app 3722330 (fetched 1 December 2026; latest gameplay changelogs 20 August and 1 September 2026): https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json
- Steam store app details for app 3722330 (developer Bun Muen, publisher Kwalee, released 22 July 2026), fetched 1 December 2026: https://store.steampowered.com/api/appdetails?appids=3722330
