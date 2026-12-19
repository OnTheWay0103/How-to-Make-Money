---
title: "Shift At Midnight Save Not Syncing: Steam Cloud Fix"
description: "Shift At Midnight save missing on another PC, after reinstall, or on GeForce NOW? What players report about Steam Cloud sync, co-op saves and fixes."
category: "Guides"
version: "1.0"
updated: "2026-12-19"
date: "2026-12-19"
keywords:
  - "shift at midnight save not syncing"
  - "shift at midnight cloud save missing"
  - "shift at midnight save lost"
  - "shift at midnight geforce now save"
  - "shift at midnight save not transferring"
  - "shift at midnight lost save after update"
  - "shift at midnight steam cloud not working"
  - "shift at midnight reinstall lost save"
related:
  - save-system-and-cloud-guide
  - bug-fixes-stuck-items-softlocks
  - update-1-2-relaxed-hardcore-endless-guide
  - patch-notes-history
  - multiplayer-faq-guide
  - controller-support-steam-deck-guide
sources:
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330 (39 items)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-19 (read; 39 items)"
    text: "Feed returned 39 announcements. The newest is 'STEAM AWARDS FINALIST' (2026-12-17), a finalist notice with a 10% Winter Sale mention and no save or cloud content. The newest gameplay changelog is 'MAJOR UPDATE 1.2' (2026-12-15), which ends with 'Many bug fixes and optimizations' and asks players to join the Discord to report bugs or crashes; it contains no save-migration, cloud-sync or GeForce NOW note. The 2026-08-20 '15 CUSTOMERS + BUG FIXES' post contains 'Added cloud saves for Steam'. No announcement in the feed names GeForce NOW, a lost-save bug, or Steam Cloud sync troubleshooting."
  - tier: "Official"
    title: "Steam announcement — '15 CUSTOMERS + BUG FIXES' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1841579228665914"
    date: "2026-08-20 (published); 2026-12-19 (rechecked via Steam News API)"
    text: "The changelog includes the line 'Added cloud saves for Steam' alongside '15 new customers added to STORY MODE and ENDLESS MODE', 'Added individual volume sliders for each player', 'Equalized product prices so getting true ending is less RNG', 'Fixed issue with some start-of-shift notes not being randomized' and 'Lots of various bug fixes and crash fixes'. It does not explain how cloud sync behaves across devices, co-op hosts or GeForce NOW."
  - tier: "Official"
    title: "Steam announcement — 'MAJOR UPDATE 1.2' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1851729137134092"
    date: "2026-12-15 (published); 2026-12-19 (rechecked via Steam News API)"
    text: "Developer Bun Muen's 1.2 post lists the Relaxed/Hardcore Endless split, new customers, Laser Cannon, Pulse Scanner, Storage Room and other content, then closes with 'Many bug fixes and optimizations' and this line: 'If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!' It has no save-migration, cloud-save or GeForce NOW entry."
  - tier: "Official"
    title: "Steam discussion — 'PLEASE REPORT BUGS IN THE SUB FORUM' (developer hermionekw)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/"
    date: "2026-07-22 (posted); 2026-12-19 (accessed)"
    text: "Pinned post by developer-badged account hermionekw: 'Please report bugs in this forum and read the guide: https://steamcommunity.com/app/3722330/discussions/1/ Please report feedback in this forum: https://steamcommunity.com/app/3722330/discussions/2/'. This is the official bug-reporting channel referenced in this guide."
  - tier: "Official"
    title: "Steam discussion — 'Guide' (pinned in Bugs sub-forum)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/"
    date: "2026-07-16 (posted); 2026-12-19 (accessed)"
    text: "The pinned bug-report template asks players to include: 'What platform you are playing on', 'If the issue is a crash or bug', and 'Any images or videos to support'."
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-19 (accessed via saved site record; direct store host unreachable from this network)"
    text: "Store page lists developer Bun Muen, publisher Kwalee, release date 22 July 2026 and 'An online co-op detective horror for up to 3 players'. It gives no save-sync or GeForce NOW troubleshooting guidance. A 17 December player report says the store page lists Steam Cloud as a supported feature; the official 20 August changelog is the primary confirmation that Steam Cloud saves exist."
  - tier: "Community"
    title: "Steam discussion — 'Steam Cloud saves missing on GeForce NOW after completing the campaign locally'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/743820496266644026/"
    date: "2026-12-17 (posted); 2026-12-19 (accessed)"
    text: "Boss_Bossman writes that the campaign was finished locally on a Dell XPS 13 via Steam, and that launching the game on GeForce NOW (Install-to-Play) with the same Steam account shows the existing savegame missing. The player says Steam Cloud storage contains '0save.data (15.19 KB, 6 December)' and 'satm_prefs.data (4.13 KB, 15 December)', that GeForce NOW indicates Steam Cloud saves are unsupported for the game despite the store page, and that SteamDB shows 'hidecloudui = 1' and 'ignoreexternalfiles = 1'. The player is hesitant to start a new campaign on GeForce NOW because Install-to-Play uses temporary storage by default. Zero replies."
  - tier: "Community"
    title: "Steam discussion — 'Lost game data since last updates'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743820496266766500/"
    date: "2026-12-18 (posted); 2026-12-19 (accessed)"
    text: "Lo~Gin writes: 'Hello, since last updates, I completely lost my game data and access to the endless gamemode when i downloaded the game again. Crazy bc i have steam success that prove that i finished the solo mode, and sometime my game crash between two nights when i join a friend's endless session. I can't say thanks for the updates due to the fact that i can't play them but i rly want to test it.' Zero replies."
  - tier: "Community"
    title: "Steam discussion — 'can't save' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/564793766239620536/"
    date: "2026-09-13 (posted); 2026-09-17 (developer reply); 2026-12-19 (accessed)"
    text: "bananafu writes: 'Played the story mode till day7 shift and left the game. I had checked the game was saved by quitting the game through the \"quit game\" button in the menu page. However, after a few days when I logged back in, the saved file disappeared.' On 17 September 2026 3:45am PST, hermionekw with the Steam [developer] badge replies: 'Thanks for reporting, I have logged this'. No later public fix is recorded in the thread."
  - tier: "Community"
    title: "Steam discussion — 'Save is not on Cloud for Coop' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678128090377276/"
    date: "2026-07-29 (posted); 2026-07-30 (developer reply); 2026-12-19 (accessed)"
    text: "Tak writes: 'Coop save is not on cloud, meaning it can be lost very easily, after update we are forced to restart on Day 1 again. please make the save on cloud'. On 30 July 2026 3:28am PST, hermionekw with the Steam [developer] badge replies: 'Thank you for reporting, we are looking into this'. This was posted before the 20 August 2026 'Added cloud saves for Steam' update."
  - tier: "Community"
    title: "Steam discussion — 'Cloud Saves'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677784229842045/"
    date: "2026-07-26 (posted); replies 2026-07-31, 2026-08-31, 2026-10-14, 2026-11-03; 2026-12-19 (accessed)"
    text: "Tung Tung opens with 'Please implement Steam Cloud Saves.' Replies: honeydabee (31 Jul 2026): 'Commenting for visibility. Its a little ridiculous as this would be the 3rd time we started over from night 9 because we could not access the save again  We shouldn't have to be asking for something that is considered within normal expectations at this point. If not, please give us an easier time to find and export our save file'. Alex K (31 Aug 2026, after the 20 Aug cloud update): 'Bump - just discovered this - after arriving from a trip (played in my laptop), now I want to play in PC and I cant LOL (I will try to get save files myself, but it is annoying)'. Doode (14 Oct 2026): 'Please yes ! Commenting for visibility'. Sgt Pete (3 Nov 2026): 'changed computers and all is lost! really in 2026?'"
  - tier: "Community"
    title: "Steam discussion — 'plans for steam cloud support?'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581678128090537440/"
    date: "2026-07-31 (posted); 2026-12-19 (accessed)"
    text: "Nayel writes: 'I notice my save does not transfer over from my other PC'. honeydabee replies on 31 July 2026: 'Bumping, this has been a repeat issue which has been disappointing'. Predates the 20 August cloud-save update."
  - tier: "Community"
    title: "Steam discussion — 'cloud save'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581683203528686266/"
    date: "2026-09-25 (posted); 2026-12-19 (accessed)"
    text: "FreakySnoozen writes: 'is cloud save supported on this game yet?? jw so i dont have to start fresh on my laptop for when i am not able to be at my main pc'. Zero replies. Posted after the 20 August 2026 cloud-save update."
  - tier: "Community"
    title: "Steam discussion — 'Did the update break anyone else's game'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581678128090384836/"
    date: "2026-07-29 (posted); 2026-12-19 (accessed)"
    text: "CoReY writes: 'So I've been playing on my steam deck. It's been great then the update today makes it where i can search for games or even create my own. Also i uninstalled game and reinstalled where is my save data lol. I was on night 10 now there's nothing there'. A reply corrects 'can search' to 'Cant'. Predates the 20 August cloud-save update; other replies in the thread concern Linux multiplayer, not saves."
  - tier: "Community"
    title: "Steam discussion — 'Save problem'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/582804934666349497/"
    date: "2026-08-09 (posted); 2026-12-19 (accessed)"
    text: "inataliai writes: 'Hello, I hosted a lobby and then on another day the save was gone :('. Zero replies. Predates the 20 August cloud-save update."
  - tier: "Editorial"
    title: "Diagnosis flowchart, dated report table, troubleshooting order and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/save-not-syncing-steam-cloud-guide"
    date: "2026-12-19"
    text: "The diagnosis flowchart (Figure 1), dated report table, ranked troubleshooting order, caveats and FAQ answers are our synthesis of the sources above and this site's existing save, bug-fix, update-history and multiplayer guides. The workarounds are operational advice, not developer statements or confirmed fixes."
---

If your Shift At Midnight save is missing on another PC, after a reinstall or on GeForce NOW, do not delete anything yet. Steam Cloud was added on 20 August 2026, but players still report lost progress across devices. Check the Steam Cloud toggle, back up the local save folder, and report what changed.

## What Is Confirmed About Save Sync

The developer added Steam Cloud in the **20 August 2026** "15 CUSTOMERS + BUG FIXES" update: "Added cloud saves for Steam". [Official] July 2026 threads asking for cloud support describe the older local-only build.

Recent updates do not mention saves. **MAJOR UPDATE 1.2** (15 December 2026) ends with "Many bug fixes and optimizations" and a Discord invite; the 17 December post is a Steam Awards notice. None of the 39 Steam News items names GeForce NOW, a lost-save bug, or cloud troubleshooting. [Official]

The developer has acknowledged two save threads without publishing a fix. On 30 July 2026, in "Save is not on Cloud for Coop", developer-badged **hermionekw** replied: "Thank you for reporting, we are looking into this". On 17 September 2026, in "can't save", the same account replied: "Thanks for reporting, I have logged this". [Official] The first reply predates the 20 August cloud update; the second came about a month after it.

## Dated Player Reports

| Date (2026) | Thread | What was reported | Status |
|---|---|---|---|
| 26 Jul | "Cloud Saves" | Asks for Steam Cloud; replies through 3 Nov describe laptop-to-PC and changed-computer losses | Pre-dates cloud support [Community] |
| 29 Jul | "Save is not on Cloud for Coop" | Co-op save not on cloud; group says update forced a Day 1 restart | Developer: "looking into this" [Official] |
| 29 Jul | "Did the update break anyone else's game" | Steam Deck player reinstalls and loses a Night 10 save | Pre-dates cloud support [Community] |
| 13 Sep | "can't save" | Quit through the menu after Day 7; save file gone days later | Developer: "I have logged this" [Official] |
| 17 Dec | "Steam Cloud saves missing on GeForce NOW..." | Same Steam account, campaign save missing on GeForce NOW; cloud files present | No replies [Community] |
| 18 Dec | "Lost game data since last updates" | Lost data and Endless access after downloading again; crashes between nights | No replies; cause [Unconfirmed] [Community] |

## Why Your Save Is Missing on a New PC

Some cross-device reports continue after the August update. On 31 August 2026 a player wrote that a laptop save would not appear on their PC; on 3 November another wrote "changed computers and all is lost!". [Community] On 25 September a third asked whether cloud save is supported "so i dont have to start fresh on my laptop". [Community] No thread names a cause; it could be the Steam Cloud toggle, an unfinished upload, co-op save ownership or a bug.

Check these first:

- **Steam Cloud toggle.** **Library → right-click Shift At Midnight → Properties → General → Steam Cloud**. Whether it is on by default is not documented. [Community][Unconfirmed]
- **Correct folder.** The local save is in `%USERPROFILE%\AppData\LocalLow\Kwalee\ShiftAtMidnight`, not Roaming; the Cloud copy is `Steam\userdata\<SteamID>\3722330`. [Community] Full paths are in the [Save System and Cloud guide](/guides/save-system-and-cloud-guide).
- **Co-op ownership.** Online sessions use the host's save, so a guest on a new PC will not find the campaign. [Community] The July co-op cloud report was acknowledged but not resolved publicly. [Official]

![Save missing or not syncing diagnosis flowchart](/images/save-not-syncing-steam-cloud-guide-diagnosis.svg)

*Figure 1: Diagnosis flow for a missing or non-syncing save, based on dated Steam reports from 26 July to 18 December 2026 and the official 20 August 2026 cloud-save changelog.*

## What Players Report About GeForce NOW

On 17 December 2026 a player reported finishing the campaign locally on a Dell XPS 13, then launching through GeForce NOW's Install-to-Play with the same Steam account and finding the savegame missing entirely. [Community]

The report adds three details: Steam Cloud storage showed `0save.data` (15.19 KB, 6 December) and `satm_prefs.data` (4.13 KB, 15 December); GeForce NOW indicated Steam Cloud saves are unsupported for the game while the player says the store page lists Steam Cloud; and SteamDB showed `hidecloudui = 1` and `ignoreexternalfiles = 1`. [Community]

The thread has zero replies and the developer has not commented on GeForce NOW. Treat the flag explanation as **[Unconfirmed]**. The player also warns that Install-to-Play uses temporary storage by default, so do not start a campaign there expecting persistence. [Community]

## Lost Data After Update 1.2 or a Reinstall

On 18 December 2026 a player wrote that "since last updates, I completely lost my game data and access to the endless gamemode when i downloaded the game again", adding that Steam achievements still showed a finished solo run and the game sometimes crashes between nights when joining a friend's Endless session. [Community] No official statement connects Update 1.2 to save loss; the cause is **[Unconfirmed]**. See the [Update 1.2 guide](/guides/update-1-2-relaxed-hardcore-endless-guide) and [Patch Notes](/guides/patch-notes-history).

Reinstalling is risky when cloud has not caught up. A pre-cloud Steam Deck report on 29 July said a reinstall after an update left the Night 10 save gone. [Community] The 13 September "can't save" report says the file disappeared days after a clean menu quit; the developer logged it without posting a fix. [Official]

## What to Try, in Order

None of these is a confirmed fix. They run from least to most destructive. [Editorial]

1. **Back up first.** Close the game and copy the whole `LocalLow\Kwalee\ShiftAtMidnight` folder from the PC that held the save. Do not delete or overwrite a slot yet. [Editorial]
2. **Turn Cloud on and let it finish.** On the old PC confirm the Cloud toggle is on, launch and quit through the in-game menu, then wait for Steam to finish syncing before using another device. [Editorial]
3. **Check the Cloud copy on the old PC.** Compare `Steam\userdata\<SteamID>\3722330` for save files and timestamps; if they are missing, the save never uploaded. [Community][Editorial]
4. **Let sync finish on the new PC before pressing Play.** If Steam offers a local-versus-cloud choice, compare the shift number first. [Editorial]
5. **Quit through the menu, never force-kill.** Community documentation warns the results screen can appear before the save write finishes. [Community] See the [Save System and Cloud guide](/guides/save-system-and-cloud-guide).
6. **Check who hosted co-op.** The campaign lives on the host's save; a guest moving PCs will not see it. [Community]
7. **Do not rely on GeForce NOW persistence yet.** Based on the 17 December report, keep playing on the machine that holds the local save. [Community][Unconfirmed]
8. **Report it using the pinned template.** The Bugs sub-forum asks for platform, crash or bug, and images or videos. [Official]

## How to Report a Missing Save

Post in the Steam **Bugs** sub-forum with platform (Windows, Steam Deck, GeForce NOW), solo or co-op, whether you hosted, what changed before the loss, the Cloud toggle status on every device, which files are in `Steam\userdata\<SteamID>\3722330`, your last completed shift, and screenshots. [Official][Editorial]

For stuck items or soft-locks, use the [Bug Fixes guide](/guides/bug-fixes-stuck-items-softlocks). For co-op setup, see the [Multiplayer FAQ](/guides/multiplayer-faq-guide) and [Controller and Steam Deck guide](/guides/controller-support-steam-deck-guide).

## FAQ

### Does Shift At Midnight have Steam Cloud?

Yes. The 20 August 2026 changelog says "Added cloud saves for Steam". Whether the toggle is enabled by default is not documented. [Official][Unconfirmed]

### Why is my save missing on GeForce NOW?

One 17 December 2026 player reports that GeForce NOW marks Steam Cloud saves as unsupported for this game, even though cloud files were present. [Community] No official statement explains it. Keep a local copy and avoid relying on temporary Install-to-Play storage. [Unconfirmed]

### Will reinstalling delete my save?

It can if Steam Cloud has not synced or if someone else hosted. A pre-cloud Steam Deck report lost a Night 10 save after reinstalling, and an 18 December report says data was lost after downloading the game again. Back up the LocalLow folder first. [Community][Editorial]

### Does Steam Cloud sync co-op saves?

The changelog only says "Added cloud saves for Steam". [Official] A July thread said the co-op save was not on cloud; the developer replied "we are looking into this" with no public follow-up. Treat the host's save as the campaign. [Official][Community]

### Did Update 1.2 wipe saves?

No official source says so. One 18 December player tied lost data to "last updates", but the cause is unconfirmed. [Community][Unconfirmed]

## Bottom Line

Steam Cloud exists since 20 August 2026, yet players still report saves missing across PCs, after reinstalling, and on GeForce NOW. Back up the LocalLow folder before reinstalling, confirm the Cloud toggle, let sync finish, and remember co-op progress belongs to the host. The developer logged the 13 September disappearance and the July co-op report, but the 1.2 and 17 December announcements name no fix. See the [Save System and Cloud guide](/guides/save-system-and-cloud-guide) for paths and the [1.2 update guide](/guides/update-1-2-relaxed-hardcore-endless-guide) for what changed. [Official][Community][Editorial]
