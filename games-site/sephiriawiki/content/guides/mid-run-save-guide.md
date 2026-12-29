---
title: "Sephiria Mid-Run Save: Quit vs Forfeit, What Reloads & Co-op"
description: "How Sephiria's mid-run save works: quitting and reloading returns you to the start of the latest area, Forfeit ends the run, and what the patch notes say."
category: "Guides"
version: "1.1.5"
updated: "2026-12-29"
date: "2026-12-29"
keywords:
  - "sephiria mid-run save"
  - "sephiria mid run save"
  - "sephiria save and quit"
  - "sephiria quit vs forfeit"
  - "sephiria quit mid run"
  - "sephiria resume run"
  - "sephiria coop mid run save"
related:
  - save-file-guide
  - stuck-soft-lock-recovery-guide
  - floor-3-boss-table-trap-guide
  - coop-freeze-recovery-guide
  - game-length-guide
sources:
  - tier: "Official"
    title: "Sephiria 1.1.5 Update (Steam announcement, app 2436940) — mid-run save load failure now returns you to the village"
    url: "https://store.steampowered.com/news/app/2436940/view/694279538276827979"
    date: "2026-12-04 (accessed 2026-12-29)"
    text: "Read verbatim from the Steam News API on 2026-12-29 (gid 1851095567577006, 2026-12-04) and confirmed on the announcement page. Bug Fixes includes: 'Improved an issue where the entire save slot could not be loaded if part of the save data was corrupted.' and 'Fixed an issue where you could get stuck on a blank screen if a mid-run save failed to load.' followed by the note: 'In this case, a notice is now displayed and you are returned to the village.' Also lists 'Fixed an issue where the save file path could be set incorrectly in certain environments.'"
  - tier: "Official"
    title: "Sephiria 1.1.1 Update (Steam announcement, app 2436940) — Alchemy extra potion slots not saved in mid-run saves"
    url: "https://store.steampowered.com/news/app/2436940/view/694276363007297537"
    date: "2026-10-30 (accessed 2026-12-29)"
    text: "Read verbatim from the Steam News API on 2026-12-29 (gid 1847920302238615, 2026-10-30) and confirmed on the announcement page. The fix list includes: 'Fixed a bug where potions in the extra potion slots granted by the 'Alchemy' combo were not saved in mid-run saves.' This line shows that mid-run saves store the individual potions in those extra slots."
  - tier: "Official"
    title: "Sephiria 1.1.0 Beta Update (Steam announcement, app 2436940) — back up saves before the beta; Workshop mods"
    url: "https://store.steampowered.com/news/app/2436940/view/694276363007295839"
    date: "2026-10-29 (accessed 2026-12-29)"
    text: "Read verbatim from the Steam News API on 2026-12-29 (gid 1847920302234739). The beta notice says: 'Please back up your existing save data before joining the beta test.' and links a 'Save data location guide'. The same announcement adds 'Steam Workshop mod support' and is the version where 'The 1.1.2 public beta has been released as the official version' per 1.1.3."
  - tier: "Official"
    title: "Sephiria 1.0 Update (Steam announcement, app 2436940) — 1.0.19: EA mid-run save data cannot be continued"
    url: "https://store.steampowered.com/news/app/2436940/view/692016318956700220"
    date: "2026-07-31 (accessed 2026-12-29)"
    text: "Read verbatim from the Steam News API on 2026-12-29 (gid 1839676055887303). In the 1.0.19 section under 'New Chapter → Chapter 6': 'Mid-run save data from the Early Access version cannot be continued in the official version; the run will end and you will return to town.' The same post's Multiplayer section says: 'Players who have been kicked can no longer rejoin the same game.' and 'Clients now leave the lobby as well when the host's game ends.'"
  - tier: "Official"
    title: "Sephiria 0.900.6 Beta Update (Steam announcement, app 2436940) — mid-run saves from older versions drop the new item drop bonuses"
    url: "https://store.steampowered.com/news/app/2436940/view/498334899948749235"
    date: "2025-10-14 (accessed 2026-12-29)"
    text: "Read verbatim from the Steam News API on 2026-12-29. Under 'Experimental Feature 'Fruit Skewer' System', after 'Save system logic changed': 'Due to this change, item drop probability bonuses will not be applied when loading mid-run sessions saved in previous versions. Please abandon and restart any mid-run sessions after updating.'"
  - tier: "Official"
    title: "Sephiria 0.8.7 Update (Steam announcement, app 2436940) — expanded-slot items disappeared when loading a mid-save"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1807966710804431"
    date: "2025-08-13 (accessed 2026-12-29)"
    text: "Read from the Steam News API on 2026-12-29 (gid 1807966710804431). The link is the feed URL returned by ISteamNews GetNewsForApp; this older gid has no store.steampowered.com/view page in the current news hub. Bug Fixes includes: 'Fixed a bug where items in expanded slots would disappear when loading a mid-save file after visiting an inventory expansion event room.'"
  - tier: "Official"
    title: "Sephiria 0.8.9 Update (Steam announcement, app 2436940) — items not saved in mid-save after subspace shops"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1809869180024873"
    date: "2025-09-04 (accessed 2026-12-29)"
    text: "Read from the Steam News API on 2026-12-29 (gid 1809869180024873). The link is the feed URL returned by ISteamNews GetNewsForApp; this older gid has no store.steampowered.com/view page in the current news hub. The fix list includes: 'Fixed the issue where items would occasionally not be properly saved during mid-save after visiting subspace shops and other elements.'"
  - tier: "Official"
    title: "Sephiria 0.7.25 & 26 Update (Steam announcement, app 2436940) — multiplayer mid-save function test code rolled back"
    url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1797185861766237"
    date: "2025-04-21 (accessed 2026-12-29)"
    text: "Read from the Steam News API on 2026-12-29 (gid 1797185861766237). The link is the feed URL returned by ISteamNews GetNewsForApp; this older gid has no store.steampowered.com/view page in the current news hub. The 0.7.26 note says: 'An error occurred during the process of implementing several test functions for the multiplayer mid-save function, so the code was temporarily removed, rolled back to the previous state, and the 0.7.26 patch was newly distributed.' This is the only line in the feed that mentions a multiplayer mid-save function, and it describes test functions being removed."
  - tier: "Official"
    title: "Sephiria 0.11.0 Update: Chapter 5 (Steam announcement, app 2436940) — loading a 0.10.x mid-save; SLOT?TMP.sav"
    url: "https://store.steampowered.com/news/app/2436940/view/532126482488624647"
    date: "2026-03-25 (accessed 2026-12-29)"
    text: "Read from the Steam News API on 2026-12-29 (gid 1827626365768135). Known issue: 'An issue has been reported where the game may fail to load properly when launched with a mid-save from version 0.10.x. In this case, you need to navigate to your Documents folder and remove the mid-save data from the save files.' Followed by: 'Mid-save file: SlotNameTMP.sav (e.g., SLOT1TMP.sav)' and 'To minimize Steam Cloud synchronization issues, remove the SLOT?TMP.sav file while Sephiria is running, then access the corresponding slot.'"
  - tier: "Official"
    title: "Sephiria 0.11.3 Update (Steam announcement, app 2436940) — save folder path"
    url: "https://store.steampowered.com/news/app/2436940/view/528749598024400966"
    date: "2026-03-27 (accessed 2026-12-29)"
    text: "Read from the Steam News API on 2026-12-29. Under Known Issues the post gives: 'Save file location: {My Documents}/Saved Games/Sephiria (Please compress and send the entire folder)' with the support address team.horay.game@gmail.com. Later announcements (0.901.0 onward, 0.7.25 onward) name a different folder, e.g. 1.1.5 gives 'C: / Users / {Your_PC_Name} / AppData / LocalLow / TEAMHORAY / Sephiria' for log files."
  - tier: "Official"
    title: "Sephiria Technical Support FAQ (pinned Steam thread, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/"
    date: "pinned 2025-08-25; accessed 2026-12-29"
    text: "Read 2026-12-29. Under 'When Progress Disappears' it tells players to go to %USERPROFILE%\\Saved Games\\Sephiria\\ (Windows) or Finder → [USERPROFILE]/Saved Games/Sephiria (Mac OS), sort by modified date and find a backup_date.sav file for the slot in use (e.g. SLOT1backup_20250822_184201.sav), then rename it to SLOT1.sav. Under 'When Game Doesn't Run Smoothly on First Launch' it names %USERPROFILE%\\Saved Games\\Sephiria\\ as the save file location."
  - tier: "Community"
    title: "Steam Discussion — 'Mid Run Save a thing?' (General, app 2436940)"
    url: "https://steamcommunity.com/app/2436940/discussions/0/596271270005376516/"
    date: "OP 2025-04-04; replies 2025-04-04 and 2026-12-28 (accessed 2026-12-29)"
    text: "OP (4 Apr 2025): 'Hey was just wondering if mid run saving was a thing in this game.' Reply #1 (4 Apr 2025), marked by Steam as the answer: 'If you quit a game, it'll return at the start of the latest area.' Reply #2 (28 Dec 2026): 'Does this also work for co-op?' Reply #3 (28 Dec 2026) is a quote bubble and was not rendered in the page HTML."
  - tier: "Community"
    title: "Steam Discussion — 'Got stuck in the border of a bookcase and it ruined my day.' (General, app 2436940) — quit restarts the floor, Forfeit kills the run"
    url: "https://steamcommunity.com/app/2436940/discussions/0/569300630414448398/"
    date: "OP 2026-10-19; replies through 2026-10-31 (accessed 2026-12-29)"
    text: "OP (19 Oct 2026): 'I ended up having to quit out of the game, lost all my sapphires.' Reply #4 (23 Oct 2026): 'I mean, \"quit\" restarts at the start of the floor for me. It's only \"Forfeit\" that kills the run. (You could even use this for savescumming if you wanted; the item RNG is fixed but it could save you some rerolls)'"
  - tier: "Community"
    title: "Steam negative reviews list, app 2436940, English (negative reviews only)"
    url: "https://steamcommunity.com/app/2436940/negativereviews/?browsefilter=mostrecent&l=english"
    date: "reviews posted 2026-11-07 and 2026-11-08; accessed 2026-12-29"
    text: "Fetched 2026-12-29 (10 cards, posted 30 Oct to 28 Dec 2026). Review posted 7 Nov 2026 (26.4 hrs): 'Game ending bug that players can encounter that's been known for months. The bench after 3rd boss can trap players with no way to tp or esscape.' Review posted 8 Nov 2026 (70.1 hrs): 'Had an awesome built after 10 hours of playing. About to go fight Askard. Got stuck in the table. I and my friend had to forfeit the run.' Review posted 30 Oct 2026 (49.2 hrs): 'There is zero way to rejoin. You waste hours leveling gear, backpack jenga, and working towards victory only to have it randomly snatched away.' Review posted 7 Nov 2026 (31.6 hrs): 'Please add the unstuck button'."
  - tier: "Editorial"
    title: "Quit vs Forfeit decision chart, what a mid-run save is reported to keep, and the solo/co-op rules"
    url: "https://sephiriawiki.vercel.app/guides/mid-run-save-guide"
    date: "2026-12-29"
    text: "The quit-or-forfeit chart and the table of what a mid-run save keeps are this guide's editorial synthesis of the Steam patch notes (1.1.5, 1.1.1, 1.1.0, 1.0, 0.900.6, 0.8.9, 0.8.7, 0.7.25 & 26, 0.11.0, 0.11.3), the pinned Technical Support FAQ and the Steam discussions above. It is not an official TEAM HORAY diagram. No patch note read for this page says what a mid-run save contains in full, so the page lists only items and behaviours that the notes mention by name."
---

![Sephiria mid-run saves: quit vs Forfeit, and what comes back](/images/mid-run-save-guide-flow.svg)

# Sephiria Mid-Run Save: Quit vs Forfeit, What Reloads & Co-op

Sephiria keeps a mid-run save: quitting the game and reloading puts a solo player back at the start of the latest area, while choosing Forfeit ends the run. The developers' patch notes also call this file a mid-run save, and list fixes for things it failed to store.

## The short answer first

If you quit the game, reload the slot and pick the run back up, you continue from the latest area the run reached. If you choose Forfeit, the run is over. The rest of this page covers the caveats: what the save is reported to keep, which items the patch notes say were left out, and how co-op differs from solo.

For where the save files sit on disk and how to back them up, see the [Save File Guide](/guides/save-file-guide).

## Quit or Forfeit? The choice that decides whether the run lives

The most dependable community answer is short. In a General discussion thread titled "Mid Run Save a thing?", the reply Steam marks as the answer is: "If you quit a game, it'll return at the start of the latest area." [Community, Steam thread, 4 Apr 2025]

A second thread gave the same rule in terms of floors and named the two exit paths side by side: "I mean, \"quit\" restarts at the start of the floor for me. It's only \"Forfeit\" that kills the run. (You could even use this for savescumming if you wanted; the item RNG is fixed but it could save you some rerolls)" [Community, Steam thread, 23 Oct 2026]

| Exit path | What community reports say happens |
|---|---|
| Quit the game, then reload the slot | Run continues from the start of the latest area ("the floor") |
| Forfeit | The run is over. As one player put it: it's only Forfeit that kills the run. |
| Not answered by any source | Whether the "start of the latest area" is a safe room or the first room |

No announcement or FAQ read for this page names a "Save and Quit" button; the pinned Technical Support FAQ deals only with the slot file and its backup. [Official — Technical Support FAQ] Leave through the menu with Quit, then start the game again; do not press Forfeit unless you want the run to end.

The picture below puts these two paths in order, then stacks the patch-note caveats under them.

## What a mid-run save is reported to keep

Because no official note lists the full contents of a mid-run save, the safe approach is to read the patch notes backwards. Any item the developers had to fix — "was not saved", "would disappear", "not applied when loading" — tells you that the game does carry that kind of state across a reload, and that the carry-over was wrong on the older build.

- **The run's position.** The run resumes at the start of the latest area, not the exact room. [Community]
- **Items in expanded inventory slots.** "Fixed a bug where items in expanded slots would disappear when loading a mid-save file after visiting an inventory expansion event room." (0.8.7, 13 Aug 2025) [Official]
- **Items picked up around subspace shops.** "Fixed the issue where items would occasionally not be properly saved during mid-save after visiting subspace shops and other elements." (0.8.9, 4 Sep 2025) [Official]
- **Potions in extra potion slots.** "Fixed a bug where potions in the extra potion slots granted by the 'Alchemy' combo were not saved in mid-run saves." (1.1.1, 30 Oct 2026) [Official]
- **Fruit Skewer drop bonuses.** 0.900.6 (14 Oct 2025) changed the save logic; after that, "item drop probability bonuses will not be applied when loading mid-run sessions saved in previous versions" and the note asked players to "abandon and restart any mid-run sessions after updating." [Official]

If you are still on an older build, saving and reloading after those rooms is where you can lose something — update first.

## What changed in 1.1.5 when a mid-run save fails to load

The newest build, 1.1.5 (4 Dec 2026), changed what you see when the mid-run save cannot be read. Before, the game could hang: "Fixed an issue where you could get stuck on a blank screen if a mid-run save failed to load." After the fix: "In this case, a notice is now displayed and you are returned to the village." [Official, 1.1.5]

The same post also says: "Improved an issue where the entire save slot could not be loaded if part of the save data was corrupted." and "Fixed an issue where the save file path could be set incorrectly in certain environments." [Official, 1.1.5]

If the game drops you back to the village with a notice, the run you were in is gone. The Technical Support FAQ tells players to rename a `backup_date.sav` file to the slot's name (for example `SLOT1.sav`) to recover from a missing or damaged save. [Official — Technical Support FAQ]

## Version boundaries: when a mid-run save is not carried over

Hard version changes, not bugs: when the file format or its bonus logic changes, an old mid-run file can be incompatible on purpose.

| Date | Build | What the notes say |
|---|---|---|
| 14 Oct 2025 | 0.900.6 beta | Mid-run sessions saved on older versions do not get the new drop chances; abandon and restart them |
| 25 Mar 2026 | 0.11.0 | Launching with a 0.10.x mid-save could fail to load; remove the mid-save data from the Documents folder |
| 31 Jul 2026 | 1.0 | Early Access mid-run save data "cannot be continued in the official version; the run will end and you will return to town" |
| 29 Oct 2026 | 1.1.0 beta | "Please back up your existing save data before joining the beta test." |
| 4 Dec 2026 | 1.1.5 | A failed mid-run save load now shows a notice and returns you to the village |

Every row is an Official Steam announcement (links in the source list at the end of the page).

The 0.11.0 note names the mid-save file as `SlotName+TMP.sav` (example `SLOT1TMP.sav`) and says to remove the `SLOT?TMP.sav` file while Sephiria is running, then access the slot, when a 0.10.x mid-save will not load. Earlier, 0.7.24 and 0.7.50 fixed mid-save files that would not load with a specific Miracle or debuff, and 0.7.31 fixed one that handed out starting potions again. The same kind of file has been patched since April 2025.

## Co-op: no confirmed mid-run resume, host's save decides

The community rule for solo does not carry over to multiplayer. In the "Mid Run Save a thing?" thread, the most recent comment asks: "Does this also work for co-op?" [Community, 28 Dec 2026] The page HTML read for this review showed the follow-up reply only as a quote bubble without its text; no answer appears in the thread read on 29 December 2026.

The official notes:

- 0.7.25 & 26 (21 Apr 2025) — the notes say an error occurred "during the process of implementing several test functions for the multiplayer mid-save function, so the code was temporarily removed, rolled back to the previous state". No later note in the feed mentions a multiplayer mid-save again. [Official]
- 1.0 (31 Jul 2026) — "Players who have been kicked can no longer rejoin the same game." and "Clients now leave the lobby as well when the host's game ends." [Official]

Community reports:

- A player who was stuck in a boss room wrote "I ended up having to quit out of the game, lost all my sapphires" (19 Oct 2026), and a reply in the same thread explained: "quit restarts at the start of the floor for me. It's only \"Forfeit\" that kills the run." (23 Oct 2026) [Community]
- A negative review posted 8 Nov 2026 says: "Had an awesome built after 10 hours of playing. About to go fight Askard. Got stuck in the table. I and my friend had to forfeit the run." [Community]
- A negative review posted 30 Oct 2026 says: "There is zero way to rejoin. You waste hours leveling gear, backpack jenga, and working towards victory only to have it randomly snatched away." [Community]

The practical co-op reading is therefore: the host's save is the source of truth, and a client who quits mid-run is not reported to get that run back. Treat the lobby as the unit that survives. For a client who freezes instead of disconnecting on purpose, the recovery steps are in the [Co-op Freeze Recovery Guide](/guides/coop-freeze-recovery-guide); the network side is in the [Multiplayer Connection Guide](/guides/multiplayer-connection-fix-guide).

## Common questions

**Does Sephiria have a mid-run save?** Yes. Patch notes list a "mid-run save" that stores items and potion slots, and community replies say quitting and reloading puts you back at the start of the latest area.

**Quit vs Forfeit — which one?** Community reports agree: quitting and reloading restarts the floor and the run continues, while Forfeit ends the run. If you are stuck or have to go, quit rather than forfeit.

**Will I lose my items if I reload?** Not on the current build for the cases the developers fixed: expanded slots (0.8.7), subspace shop pickups (0.8.9) and Alchemy's extra potion slots (1.1.1) were all patched to be saved properly. Older builds missing those fixes are the risk; update before relying on a reload.

**Does the mid-run save work in co-op?** Not confirmed. The only official mention of a multiplayer mid-save is the 0.7.25 & 26 rollback, and the 1.0 notes say a kicked player cannot rejoin. The community-reported safe habit in co-op is not to quit mid-run and to let the host's save decide, because a client who quits loses the run.

**Is the "quit restarts the floor" rule safe to rely on?** It is a player-reported behaviour, not an official promise. Keep a backup before long runs or co-op sessions.
