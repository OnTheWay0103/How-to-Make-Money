---
title: "Sephiria Stuck After 3rd Boss: Floor 3 Table Trap Recovery"
description: "Stuck on the table or bench after Sephiria's third boss? How the floor 3 boss-room collision trap ends runs, what 1.1.0 changed, and how to recover."
category: "Guides"
version: "1.1.5"
updated: "2026-12-26"
date: "2026-12-26"
keywords:
  - "sephiria stuck after 3rd boss"
  - "sephiria stuck on table"
  - "sephiria floor 3 table trap"
  - "sephiria third boss stuck"
  - "sephiria stone bench stuck"
  - "sephiria stuck in boss room"
  - "sephiria unstuck"
  - "sephiria collision bug"
related:
  - "stuck-soft-lock-recovery-guide"
  - "chapter-guide"
  - "boss-guide"
  - "coop-freeze-recovery-guide"
  - "save-file-guide"
  - "faq-content"
sources:
  - tier: "Official"
    title: "Sephiria 1.1.0 Beta Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/694276363007295840"
    date: "2026-10-29"
    text: "Read from the Steam store RSS feed on 2026-12-26 and confirmed on the announcement page (HTTP 200). Under Stages it says: 'On some floors without a map, added a button to the map that returns you to the starting position if you get stuck in the terrain.' Under Bug Fixes it says: 'Mitigated an issue where, due to collision changes, the player could get stuck in certain areas or on certain objects.'"
  - tier: "Official"
    title: "Sephiria 1.0.33 Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/692020124159312357"
    date: "2026-09-11"
    text: "Read from the Steam store RSS feed on 2026-12-26 and confirmed on the announcement page (HTTP 200). Its Known Issues opens: 'We've received reports of enemies moving outside of walls. We suspect this is caused by the new collision system introduced in 1.0.31 to fix the corner-stuck issue in the final stage, but we haven't yet pinpointed the exact cause.' It adds that the team has not been able to reproduce the issue."
  - tier: "Official"
    title: "Sephiria 1.1.3 Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/687522235410285134"
    date: "2026-11-13"
    text: "Read from the Steam store RSS feed on 2026-12-26 and confirmed on the announcement page (HTTP 200). It says 'The 1.1.2 public beta has been released as the official version. The existing workshop-beta branch has been disabled. To play version 1.1.3, please select Default Public Version.' It contains no collision or stuck-on-object fix."
  - tier: "Official"
    title: "Sephiria 1.1.5 Update (Steam announcement, app 2436940)"
    url: "https://steamcommunity.com/games/2436940/announcements/detail/694279538276827980"
    date: "2026-12-04"
    text: "Read from the Steam store RSS feed on 2026-12-26 and confirmed on the announcement page (HTTP 200). This is the newest build as of 2026-12-26. Its notes cover a boss (Kovess), four crossbow changes and bug fixes (fountain tooltip, Golden Needle of the North damage, save-slot loading, save path, mid-run save load screen). The word 'stuck' appears only in 'could get stuck on a blank screen if a mid-run save failed to load'. No collision or stuck-on-object fix is listed."
  - tier: "Official"
    title: "Steam store appdetails (app 2436940) and pinned Bug Reports posting template"
    url: "https://steamcommunity.com/app/2436940/discussions/1/592938395265684537/"
    date: "accessed 2026-12-26"
    text: "The appdetails JSON lists developers TEAM HORAY, publisher TEAM HORAY, release date Jul 31, 2026, platforms windows and mac. The pinned Bug Reports thread 'Read this before posting a bug report' says 'Please copy and fill in this template' with fields: What happened; Steps to reproduce; Single player / online (host / client, number of players); Game version (top right of the title screen); Mods (using / not using, which ones); Screenshot or video (link). It adds 'One issue per thread.'"
  - tier: "Community"
    title: "Steam Bug Reports — 'Stuck On the Table after the 3rd boss'"
    url: "https://steamcommunity.com/app/2436940/discussions/1/565919334593100211/"
    date: "2026-09-10 to 2026-11-02 (accessed 2026-12-26)"
    text: "Fetched in full (2 pages) on 2026-12-26. OP (10 Sep 2026): 'After defeating the 3rd boss with the mech, dash into the table south at a certain angle. After doing so, you will be unable to escape. Fast traveling does not get you unstuck since fast traveling is disabled in boss rooms. If this happen, your run cannot continue and is forced to end.' OP says the game version was 1.0.31, no mods, online, and believes it can happen in single player. 20 replies through 2 Nov 2026. Xersin (17 Sep): 'Had it happen in a single player run. You can quit and come back, but it forces you to fight the boss a second time.' Silviosal (17 Sep): 'We had to end the run because there was absolutely no way to get out.' Shiki (13 Sep): 'after one of us got stuck the other 2 in our multiplayer game were able to walk up and get stuck as well'. Xersin (18 Sep): 'What's weird is that you CAN teleport in certain boss rooms, but somehow not that one.' Broccoleet (2 Nov): 'Exactly the same. How the [...] has this not been fixed yet. It should be the simplest thing to fix.' No developer reply found in the thread."
  - tier: "Community"
    title: "Steam Bug Reports — 'Collision issue'"
    url: "https://steamcommunity.com/app/2436940/discussions/1/565919334593106373/"
    date: "2026-09-10 (accessed 2026-12-26)"
    text: "Fetched 2026-12-26. OP: 'We found a collision issue in the room with the extra health immediately after the third boss where you can get stuck between a table and it's bench once in you cannot escape the table is in the center bottom of the room'. No replies, no developer reply."
  - tier: "Community"
    title: "Steam Bug Reports — 'Stuck inside object and cant get out'"
    url: "https://steamcommunity.com/app/2436940/discussions/1/563668239243251935/"
    date: "2026-09-18 (accessed 2026-12-26)"
    text: "Fetched 2026-12-26. OP: 'got stuck inside of what looks like a table on the third floor boss and since the map has no tp's i can't get out'. No replies."
  - tier: "Community"
    title: "Steam Bug Reports — 'the stone bench of library'"
    url: "https://steamcommunity.com/app/2436940/discussions/1/565919666444276693/"
    date: "2026-09-13 to 2026-09-18 (accessed 2026-12-26)"
    text: "Fetched 2026-12-26. OP (13 Sep 2026): 'have anyone stuck into the stone bench in the lower room after you defeat final boss of floor 3 library ? it happened to me once and i decided to ignore it ... and now it's happening again with my friend ... maybe adding unstuck button should help ?' 2 replies: Shiki (13 Sep) 'happened twice to me so far', Λʟᴛ (18 Sep) 'same ːshitː'."
  - tier: "Community"
    title: "Steam Bug Reports — 'Getting stuck on objects'"
    url: "https://steamcommunity.com/app/2436940/discussions/1/565919334593163400/"
    date: "2026-09-11 to 2026-10-18 (accessed 2026-12-26)"
    text: "Fetched 2026-12-26. OP (11 Sep 2026): 'Please add a unstuck command, the shelves and benches after the library boss can trap you permanently, ending the run if you happen to dash towards them at the right angle.' 4 replies (Teniim 24 Sep, jackiexcy 25 Sep, Nightgecko 27 Sep, N0X 18 Oct): 'It just happened to me too', 'Same here', 'Happened to me 2 multiplayer runs in a row', and N0X: 'Just happened to me too when I was playing multiplayer on our best run yet.'"
  - tier: "Community"
    title: "Steam General Discussions — 'Got stuck in the border of a bookcase and it ruined my day.'"
    url: "https://steamcommunity.com/app/2436940/discussions/0/569300630414448398/"
    date: "2026-10-20 to 2026-10-31 (accessed 2026-12-26)"
    text: "Fetched 2026-12-26. OP (20 Oct 2026): 'about to finish chapter 2, when suddenly my character gets stuck in the corner of a bookcase ... The map ALSO wouldn't work because it was a boss transition room ... I ended up having to quit out of the game, lost all my sapphires'. 7 replies include HeraldOfOpera (23 Oct): 'I mean, quit restarts at the start of the floor for me. It's only Forfeit that kills the run.' and Xersin: 'Sounds like the OP was in multiplayer, so they were hosed regardless.' sawyergrubert (29 Oct): 'Yeah they just added a fix in the beta for next update for it'."
  - tier: "Community"
    title: "Steam user review — 'the infamous stone bench' (30.0 hrs, 29 helpful votes)"
    url: "https://steamcommunity.com/app/2436940/reviews/"
    date: "posted 2026-10-19 (accessed 2026-12-26)"
    text: "Read on the Steam Community reviews page for app 2436940 on 2026-12-26. The review says: 'great game, but please, for the love of GOD. add an unstuck feature. just like everyone else, i got stuck on the infamous stone bench after finally beating the third boss with a friend. only to lose all that progress, no sapphires no nothing. this has been an issue for a while!!! fix it!!!' It reports 30.0 hrs on record and 29 people found it helpful."
  - tier: "Community"
    title: "Steam Bug Reports — '[Critical Issue!!] Me and my 3x friends got stuck on a level object!'"
    url: "https://steamcommunity.com/app/2436940/discussions/1/567049039351420013/"
    date: "2026-10-23 (accessed 2026-12-26)"
    text: "Fetched 2026-12-26. OP (23 Oct 2026): 'After beating the boss we got stuck all 4x of us and tried to get our friend unstuck we got stuck too.' One reply says the screenshot could not be uploaded."
  - tier: "Editorial"
    title: "Prop table, fix order, patch timeline and FAQ"
    url: "https://sephiriawiki.vercel.app/guides/floor-3-boss-table-trap-guide"
    date: "2026-12-26"
    text: "The prop table, the option order (map button first, then quit and reload), the patch timeline, the FAQ and the 'avoid the trap' list are our synthesis of the sources above. They are operational advice, not a developer statement. Anything without an official line is marked [Community] or [Unconfirmed] inline."
---

# Sephiria Stuck After 3rd Boss: Floor 3 Table Trap Recovery

After you beat the third boss in Sephiria, a dash into the table south of the arena can wedge your character in place. Fast travel is disabled in boss rooms, so the trap usually ends the run. This guide covers where it happens, what the 1.1.0 update changed, and what to try before you give up. [Community]

## Where Players Get Stuck on Floor 3

The reports cluster around the room right after the Chapter 3 boss. The original bug report says: "After defeating the 3rd boss with the mech, dash into the table south at a certain angle. After doing so, you will be unable to escape." [Community — Steam Bug Reports, 10 Sep 2026]

Other threads describe the same room:

- "We found a collision issue in the room with the extra health immediately after the third boss where you can get stuck between a table and it's bench once in you cannot escape". [Community — "Collision issue", 10 Sep 2026]
- "got stuck inside of what looks like a table on the third floor boss and since the map has no tp's i can't get out". [Community — 18 Sep 2026]
- Stone bench in "the lower room after you defeat final boss of floor 3 library" — reported by the same player twice, once in co-op. [Community — 13 Sep 2026]

The pattern is consistent: a dash into furniture next to the boss arena clips your character inside, and moving, dashing or spells do not free you. [Community]

## Which Props Trap You

| Prop | Where it shows up | Thread evidence |
|---|---|---|
| Table south of the 3rd boss arena | Right after the mech boss dies | "Stuck On the Table after the 3rd boss" (10 Sep 2026, 20 replies, last 2 Nov) |
| Table and bench in the post-boss room with the extra health | Immediately after the third boss | "Collision issue" (10 Sep 2026) |
| Stone bench in the lower room after the floor 3 library boss | Post-boss room | "the stone bench of library" (13 Sep 2026) |
| Shelves and benches after the library boss | Post-boss room | "Getting stuck on objects" (11 Sep 2026) |
| Bookcase corner in a boss transition room | Chapter 2 boss transition room | "Got stuck in the border of a bookcase" (20 Oct 2026) |

## Why the Game Traps You Here

TEAM HORAY has acknowledged a collision-system problem in the 1.0.31 / 1.0.33 patch notes. The 1.0.33 Known Issues entry says the "new collision system introduced in 1.0.31 to fix the corner-stuck issue in the final stage" is the suspected cause of enemies moving outside walls — and the developers say they have not reproduced it. [Official — 1.0.33 Update, 11 Sep 2026]

The floor 3 prop trap threads start on 10 September 2026, the day 1.0.31 shipped. [Community] Whether the 1.0.31 collision change is the direct cause of the table trap is not officially confirmed. [Unconfirmed]

Reports on the same thread continued into November 2026 — the last reply, dated 2 Nov 2026, reads "Exactly the same. How the […] has this not been fixed yet. It should be the simplest thing to fix." (one word masked). That date is after the 1.1.0 beta (29 Oct 2026), so the 1.1.0 changes did not visibly end the reports. [Community]

## What 1.1.0 and 1.1.x Changed

The 1.1.0 beta notes (29 Oct 2026) are the first official update to address this. They list two lines: [Official]

1. **A map button that returns you to the starting position** — "On some floors without a map, added a button to the map that returns you to the starting position if you get stuck in the terrain."
2. **A mitigation** — "Mitigated an issue where, due to collision changes, the player could get stuck in certain areas or on certain objects."

1.1.2 became the default public version in 1.1.3 (13 Nov 2026), and the notes say the old `workshop-beta` branch was disabled — pick "Default Public Version" to be on the live build. [Official] **1.1.5 (4 Dec 2026)** is the newest build, and its notes mention no collision or stuck-on-object fix. [Official]

## How to Recover a Stuck Run

![Sephiria floor 3 stuck after the 3rd boss — recovery flow diagram](/images/floor-3-boss-table-trap-guide-flow.svg)

*Figure 1. Floor 3 trap recovery flow, with the 1.0.31–1.1.5 collision timeline.*

The evidence gives two options. Whether either works on the floor 3 table is not officially documented. [Unconfirmed]

### Option 1 — Use the 1.1.0 map button (solo)

If you are on 1.1.0 or later and the room is a floor without a map, open the map and use the button that "returns you to the starting position if you get stuck in the terrain". [Official]

- The patch notes say "some floors without a map", so the button may not appear in every boss room. [Official]
- One player adds that "you CAN teleport in certain boss rooms, but somehow not that one". [Community — Xersin, 18 Sep 2026]
- No button? Use Option 2.

### Option 2 — Quit, then reload (solo)

A reply on the stuck-table thread describes the route players rely on: "Had it happen in a single player run. You can quit and come back, but it forces you to fight the boss a second time." [Community — Xersin, 17 Sep 2026]

1. Open the pause menu.
2. Choose **Quit** — **not Forfeit**.
3. Relaunch and load the save.
4. You respawn at the start of the floor and must fight the boss again. The run survives; Forfeit ends it.

Another reply adds: "I mean, \"quit\" restarts at the start of the floor for me. It's only \"Forfeit\" that kills the run." [Community — HeraldOfOpera, 23 Oct 2026]

One caveat from the bookcase report in a boss transition room: the player quit and "lost all my sapphires". [Community — 20 Oct 2026]

## Why Co-op Makes It Worse

In co-op the recovery route often does not exist. "We had to end the run because there was absolutely no way to get out." [Community — Silviosal, 17 Sep 2026] Reports add that a stuck player can trap teammates too: "after one of us got stuck the other 2 in our multiplayer game were able to walk up and get stuck as well". [Community — Shiki, 13 Sep 2026]

A September 2026 review sums up the frustration: "i got stuck on the infamous stone bench after finally beating the third boss with a friend. only to lose all that progress, no sapphires no nothing." [Community — Steam review, 19 Oct 2026, 30.0 hrs]

Fast travel is disabled in boss rooms, and there is no reconnect option for a co-op session once someone drops. [Community]

## How to Avoid the Trap

- **Do not dash toward the table** after the third boss dies — the original report blames dashing into it. [Community]
- **Avoid pressing into benches, shelves and bookcases** near boss rooms. [Community]
- **Keep a manual save backup** before a boss run if you are worried. The [Save File Guide](/guides/save-file-guide) has the paths and restore method.

## Patch Timeline: Collision and Stuck Fixes

| Date | Build | What the notes say | Source |
|---|---|---|---|
| 10 Sep 2026 | 1.0.31 | New collision system; fixes "corner-stuck issue in the final stage" | [Official] |
| 11 Sep 2026 | 1.0.33 | Known Issue: enemies moving outside walls, suspect new collision system | [Official] |
| 29 Oct 2026 | 1.1.0 beta | Map button to return to start if stuck in terrain; mitigated stuck-in-object issue | [Official] |
| 13 Nov 2026 | 1.1.3 | 1.1.2 public beta becomes official; old `workshop-beta` branch disabled | [Official] |
| 4 Dec 2026 | 1.1.5 | No mention of collision or stuck-on-object fixes | [Official] |

## FAQ

**Q: Is the floor 3 table trap fixed in 1.1.5?**
A: No patch note says it is. 1.1.0 added the map button and a collision mitigation, and 1.1.5 does not mention the trap. Treat it as still possible and avoid the table. [Official + Unconfirmed]

**Q: I'm stuck in co-op. Is there any way out?**
A: The community's reports say no — there is no teleport out of the boss room and no reconnect option. The run usually ends. [Community]

**Q: Does Quit work in single player?**
A: Yes. Several replies say quitting and reloading restarts the floor and forces a boss refight, but keeps the run. Do not pick Forfeit. [Community]

**Q: Is this the same as the Library bench trap?**
A: They are related but reported separately. The Library bench reports name the bench in the post-boss room at the end of the Library; the floor 3 table report names the table south of the third-boss arena. See the [Soft-Lock Recovery Guide](/guides/stuck-soft-lock-recovery-guide) for the Library bench. [Community]

**Q: How do I report a new stuck spot?**
A: Post it in the Steam Bug Reports forum with version, solo or co-op, and a screenshot. The developers ask for the game version, whether mods are in use, and what happened. [Official]

## Sources and Attribution

- **Official**: Steam announcements 1.0.33 Update (11 Sep 2026), 1.1.0 Beta Update (29 Oct 2026), 1.1.3 Update (13 Nov 2026) and 1.1.5 Update (4 Dec 2026); Steam store appdetails (app 2436940); pinned Bug Reports template — read 26 Dec 2026.
- **Community**: Steam Bug Reports threads "Stuck On the Table after the 3rd boss", "Collision issue", "Stuck inside object and cant get out", "the stone bench of library", "Getting stuck on objects"; General thread "Got stuck in the border of a bookcase"; Steam review of 19 Oct 2026.
- **Editorial**: the prop table, fix order, and FAQ are our synthesis of the sources above. Claims without an official line are marked **[Community]** or **[Unconfirmed]** inline.

## Related Guides

- [Soft-Lock Recovery Guide](/guides/stuck-soft-lock-recovery-guide) — the Library bench trap, quest and save soft-locks
- [Chapter Guide](/guides/chapter-guide) — full walkthrough of all six chapters
- [Boss Guide](/guides/boss-guide) — boss roster and fight strategy
- [Co-op Freeze Recovery](/guides/coop-freeze-recovery-guide) — what to do when a co-op client freezes or drops
- [Save File Guide](/guides/save-file-guide) — backup and restore paths
