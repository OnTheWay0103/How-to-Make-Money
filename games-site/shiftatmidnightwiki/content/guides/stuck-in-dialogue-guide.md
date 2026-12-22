---
title: "Shift At Midnight Stuck in Dialogue: How to Get Unstuck"
description: "Stuck in a Shift At Midnight dialogue or frozen in chat? What players report, the poster and driver triggers, and how co-op or a restart gets you out."
category: "Guides"
version: "1.0"
updated: "2026-12-22"
date: "2026-12-22"
keywords:
  - "shift at midnight stuck in dialogue"
  - "shift at midnight frozen in chat"
  - "shift at midnight can't exit dialogue"
  - "shift at midnight stuck talking to customer"
  - "shift at midnight dialogue bug"
  - "shift at midnight stuck poster"
  - "shift at midnight stuck looking at npc"
  - "shift at midnight conversation screen stuck"
related:
  - restocking-stuck-guide
  - stuck-escape-menu-mouse-cursor-guide
  - camera-view-stuck-guide
  - bug-fixes-stuck-items-softlocks
  - customer-stuck-duplicate-guide
  - save-system-and-cloud-guide
  - coop-strategy-guide
sources:
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330 (39 items)"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-22 (read; 39 items)"
    text: "All 39 announcements returned on 22 December 2026 were scanned. Counts: 'dialogue' 0, 'conversation' 0, 'stuck' 0, 'softlock' 0, 'soft lock' 0. The single 'poster' match is the 2026-06-08 delay and merchandise giveaway post, not the in-game poster task. The newest item is 'STEAM AWARDS FINALIST' (2026-12-17). The newest gameplay changelog is 'MAJOR UPDATE 1.2' (2026-12-15), which ends with 'Many bug fixes and optimizations' and 'If you come across any bugs or crashes, please join the discord and let me know!'. Earlier changelogs with bug-fix lines: 2026-09-01 'Lots of various bug fixes and crash fixes', 2026-08-20 'Lots of various bug fixes and crash fixes', 2026-07-29 'Various bug fixes and crash fixes'."
  - tier: "Official"
    title: "Steam announcement — 'MAJOR UPDATE 1.2' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1851729137134092"
    date: "2026-12-15 (published); 2026-12-22 (rechecked via Steam News API)"
    text: "Developer Bun Muen's 1.2 post lists the Endless Mode split and new content, then 'Many bug fixes and optimizations'. It asks players to report bugs or crashes in the official Discord and does not mention dialogue, conversation, poster or stuck-screen fixes."
  - tier: "Official"
    title: "Steam announcement — '6 PLAYER LOBBIES + FIXES' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1839041357027013"
    date: "2026-07-23 (published); 2026-12-22 (rechecked via Steam News API)"
    text: "Day-one patch. It says: 'Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.' That is a post-crash input lock, not a conversation-screen lock, and the post does not mention dialogue or posters."
  - tier: "Official"
    title: "Steam store page appdetails — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/api/appdetails?appids=3722330&l=english&cc=us"
    date: "2026-12-22 (fetched; success: true)"
    text: "Developer Bun Muen, publisher Kwalee, release 22 July 2026. The description lists the screening loop ('examine their ID, cross-check their details in the computer, and observe their behaviour') and features 'Multiplayer', 'Proximity chat', 'Interrogate customers', 'Story Mode with 13 Randomly Generated Shifts', 'Gas Station Management', 'Character customisation' and 'Endless Mode (BETA)'. It does not describe a dialogue lock, poster task or known soft-lock."
  - tier: "Official"
    title: "Steam discussion — 'PLEASE REPORT BUGS IN THE SUB FORUM' (developer hermionekw)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/"
    date: "2026-07-22 (posted); 2026-12-22 (accessed)"
    text: "Pinned post by developer-badged account hermionekw: 'Please report bugs in this forum and read the guide: https://steamcommunity.com/app/3722330/discussions/1/ Please report feedback in this forum: https://steamcommunity.com/app/3722330/discussions/2/'."
  - tier: "Official"
    title: "Steam discussion — 'Guide' (pinned bug-report template, Bugs sub-forum)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/"
    date: "2026-07-16 (posted); 2026-12-22 (accessed)"
    text: "The pinned bug-report template asks for: 'What platform you are playing on', 'If the issue is a crash or bug', and 'Any images or videos to support'."
  - tier: "Official"
    title: "Steam discussion — 'Interacting with Customer STUCK SCREEN' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394695444/"
    date: "2026-07-22 (posted); developer reply 2026-07-23 3:18:15 am PST; 2026-12-22 (accessed)"
    text: "zTrippxymic (22 Jul 2026, 3:11:43 pm PST): 'When i interact with customers and i decided to stop talking to them i am just stuck looking at them i cant press no button, i can't move or do anything. i have to reset and the night just starts off all over again.' hermionekw, carrying Steam's [developer] badge, replies on 23 Jul 2026 3:18:15 am PST: 'Thank you for reporting! I have logged this for the dev to take a look at.' No fix is reported in the thread."
  - tier: "Official"
    title: "Steam discussion — 'Stuck chatting with customer bug' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394739096/"
    date: "2026-07-23 (posted); developer reply 2026-07-23 5:29:28 am PST; 2026-12-22 (accessed)"
    text: "Zer0 (23 Jul 2026, 4:34:30 am PST): 'Playing multiplayer with my mate with me as host. Happened twice on the same night where I was talking with a customer, I pressed esc but was just stuck standing looking at them and couldn't do anything. My mate was able to unstick me by interacting with them and finishing their order, I was still locked watching them till they left the map if that's any help into the cause.' Buibui replies 23 Jul 2026 7:36:09 am PST: 'had this problem as well.' hermionekw [developer] replies 23 Jul 2026 5:29:28 am PST: 'Thank you for reporting this! We have had similar reports and are looking into it :]'."
  - tier: "Official"
    title: "Steam discussion — 'Stuck in Dialogue' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229885762/"
    date: "2026-07-26 (posted); developer reply 2026-07-27 5:32:25 am PST; 2026-12-22 (accessed)"
    text: "Mizula (26 Jul 2026, 9:01:27 pm PST): 'Playing in multiplayer, I often start a dialogue with a person and get stuck in it with no options and no way to leave it. The other players have to complete their transaction and them leave/be killed for me to be unstuck'. hermionekw [developer] replies 27 Jul 2026 5:32:25 am PST: 'Thank you for reporting, I have logged this issue and we have had multiple reports like it :] The dev is working hard to fix'."
  - tier: "Official"
    title: "Steam discussion — 'Bug with sheriff, night 1' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229873954/"
    date: "2026-07-26 (posted); developer reply 2026-07-27 5:24:40 am PST; 2026-12-22 (accessed)"
    text: "Darla Divine (26 Jul 2026, 3:58:04 pm PST): 'sheriff started talking to me as I was hanging up the free poster and I was stuck in the first dialogue. Had to force close the game.' hermionekw [developer] replies 27 Jul 2026 5:24:40 am PST: 'Thank you for reporting - I have logged this to be reviewied' (spelling as posted)."
  - tier: "Official"
    title: "Steam discussion — 'Bug on stocking up items while getting talked by an npc' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229956179/"
    date: "2026-07-27 (posted); developer reply 2026-07-28 2:25:01 am PST; 2026-12-22 (accessed)"
    text: "HoloLiveSonic (27 Jul 2026, 6:13:43 pm PST): 'me and my friend just went through night 5 and when he was trying to stock up some items, an npc talked to us and lock him, he can't escape or skip dialogue, I even make the customer go away and he's still stuck , thus having to leave game'. hermionekw [developer] replies 28 Jul 2026 2:25:01 am PST: 'Thanks for reporting :] This is a known issue we are working on atm'."
  - tier: "Official"
    title: "Steam discussion — '[BUG] Furniture and Customer Dialogue Issue' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581678051258017919/"
    date: "2026-07-27 (posted); developer reply 2026-07-28 2:18:23 am PST; 2026-12-22 (accessed)"
    text: "madoughnutz (27 Jul 2026, 11:07:06 pm PST): 'Experienced a bug where I could not do anything. Cannot open menu, cannot proceed with the dialogue with a customer. It happened when I put up a poster next to the counter and it triggered the window to type a message for the poster at the same time a customer tried to ring in their items and prompting a dialogue. Got stuck afterward.' hermionekw [developer] replies 28 Jul 2026 2:18:23 am PST: 'Thank you for reporting, I have logged this - please make sure you use the Bugs subforum when reporting :]'."
  - tier: "Official"
    title: "Steam discussion — 'singleplayer, stuck looking at NPC' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678128090320541/"
    date: "2026-07-28 (posted); developer reply 2026-07-29 3:47:43 am PST; 2026-12-22 (accessed)"
    text: "foxygamer416 (28 Jul 2026, 4:13:44 pm PST): 'i was playing the game, talked to an NPC and i was stuck looking at them'. hermionekw [developer] replies 29 Jul 2026 3:47:43 am PST: 'Hello - thanks for reporting! This is a known issue the devs are working to fix :]'."
  - tier: "Official"
    title: "Steam discussion — 'poster' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581681621355287663/"
    date: "2026-09-06 (posted); developer reply 2026-09-17 3:30:52 am PST; 2026-12-22 (accessed)"
    text: "Kharnath (6 Sep 2026, 3:26:04 am PST): 'when i tried to put down a poster at the checkout the moment a customer talked to me i got stuck afterwards. no input worked and i had to alt f4'. hermionekw [developer] replies 17 Sep 2026 3:30:52 am PST: 'This is being fixed :]'. No announcement names the fix."
  - tier: "Official"
    title: "Steam discussion — 'Stuck on the Restocking' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229869194/"
    date: "2026-07-26 (posted); developer reply 2026-07-27 4:17:30 am PST; 2026-12-22 (accessed)"
    text: "Moyu (26 Jul 2026, 2:24:03 pm PST): 'if I'm forced into a conversation with a customer while restocking, I get stuck on the restocking screen. The only way I could get out of it was by having my teammate kill me.' hermionekw [developer] replies 27 Jul 2026 4:17:30 am PST: 'Thank you for reporting! I have logged this.'"
  - tier: "Official"
    title: "Steam discussion — 'Thief dialogue interface issue' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229872579/"
    date: "2026-07-26 (posted); developer reply 2026-07-27 5:28:03 am PST; 2026-12-22 (accessed)"
    text: "Tosha (26 Jul 2026, 3:27:35 pm PST): 'While chasing a thief, the dialogue interface opened and stayed on the screen without an opportunity to make a choice.' Later: 'After a while I was able to fix the issue by opening and closing the dialogue history by pressing \"T\", made a choice to let him go and the interface hid.' hermionekw [developer] replies 27 Jul 2026 5:28:03 am PST: 'Thank you for reporting! I have logged this for the team to investigate'."
  - tier: "Official"
    title: "Steam discussion — 'weapons attack durring conversation' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678128090393117/"
    date: "2026-07-29 (posted); developer reply 2026-07-30 3:29:24 am PST; 2026-12-22 (accessed)"
    text: "Derpus (29 Jul 2026, 3:23:16 pm PST): 'every time someone auto talked to me with a weapon in my hand the final click always activates the weapon either killing or hurting them making them run away.' hermionekw [developer] replies 30 Jul 2026 3:29:24 am PST: 'Thank you for reporting - we are looking into this issue :]'."
  - tier: "Official"
    title: "Steam discussion — 'Got stuck when another player talked to the sheriff while I was restocking a shelf' (developer reply)"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229802231/"
    date: "2026-07-25 (posted); developer reply 2026-07-26 2:33:06 am PST; 2026-12-22 (accessed)"
    text: "Skyve (25 Jul 2026, 4:09:14 pm PST) posts 'Ditto'. SarahM, carrying Steam's [developer] badge, replies 26 Jul 2026 2:33:06 am PST: 'Thank you for taking the time to log this issue, it has been passed on to be investigated!'."
  - tier: "Community"
    title: "Steam discussion — 'Frozen in chat'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394865157/"
    date: "2026-07-24 (posted); 2026-12-22 (accessed)"
    text: "djandler_ (24 Jul 2026, 9:25:45 am PST): 'I was holding a box and a customer talked to me at the counter. When the dialogue had ended, I stuck unable to press anything to escape the dialogue screen so my friend shot me and It unstuck me'. A reply posted as Jake Kwalee says 'Tyvm for the report!' with no developer badge shown."
  - tier: "Community"
    title: "Steam discussion — '2 BUGS : 1 - Stuck at questioning Driver, 2 - cannot bind jump key'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394818646/"
    date: "2026-07-23 (posted); 2026-12-22 (accessed)"
    text: "Bloodborne (23 Jul 2026, 8:40:38 pm PST): 'When I talk to a driver, I can ask them one question. After they answer the question, it does not give me more questions to ask. I am then stuck looking at the driver and I cannot \"back out\" pressing any keys at all. (Esc key, etc). The only way to end this is if my friend comes to talk to the driver and either let the car drive away or kill the driver and car.' A reply posted as Jake Kwalee on 25 Jul 2026 says 'we are looking into as fix rn!' with no developer badge shown."
  - tier: "Community"
    title: "Steam discussion — 'had revolver in hand and got stuck talking to the gnome with the lemonade stand'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678423013040599/"
    date: "2026-08-03 (posted); 2026-12-22 (accessed)"
    text: "Mr_StuG (3 Aug 2026, 1:57:59 pm PST): 'had revolver in hand and got stuck talking to the gnome with the lemonade stand couldn't exit dialogue. I shot him the first time he was in the store he forgave me for that then i was stuck. My other friends shot him and i was still stuck in the dialogue.'"
  - tier: "Community"
    title: "Steam discussion — 'Bug: Stuck when I attempt to do something when other player talks to customer'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581678423013057628/"
    date: "2026-08-03 (posted); 2026-12-22 (accessed)"
    text: "Dezmonik (3 Aug 2026, 7:30:17 pm PST): 'I'll get stuck talking to the customer or restocking if another player interacts with the customer while I'm doing so. I'll be stuck until someone shoots me.'"
  - tier: "Community"
    title: "Steam discussion — 'Dialogue Softlock in Mutiplayer'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582804662258969804/"
    date: "2026-08-07 (posted); 2026-12-22 (accessed)"
    text: "jao_finland (7 Aug 2026, 9:01:00 am PST): 'If a player is in a dialogue box while another player kills the NPC speaking, The player in dialogue is permanently unable to leave the dead NPC's text box'."
  - tier: "Community"
    title: "Steam discussion — 'screen keeps becoming uninteractable-unplayable'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394813303/"
    date: "2026-07-23 (posted); 2026-12-22 (accessed)"
    text: "Betelgeuse (23 Jul 2026, 7:32:23 pm PST): 'Several times while playing, I will interact with a customer and I become unable to use buttons or disengage from the zoomed in conversation screen. I have to have my co-op person dismiss the person who is freezing my screen before I can keep playing the game. Just now I went to stop a thief but also got pulled into a conversation by a customer at the exact same time, it froze my screen and both people so my co-op person couldn't dismiss them and I have to restart entirely.'"
  - tier: "Community"
    title: "Steam discussion — 'Unable to move or interact // Toilet paper thrown after customer conversation'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582804934666411356/"
    date: "2026-08-10 (posted); 2026-12-22 (accessed)"
    text: "Sprout (10 Aug 2026, 2:25:21 am PST): 'I've had the same thing happening when talking to an NPC and pressing Exit once, though I can't really recall the circumstances and it only happened once. Also, when holding toilet paper, finishing a conversation with a customer after they approach you results in throwing it right at them unless I drop it or swap to another item first.'"
  - tier: "Community"
    title: "Steam discussion — 'Poster interaction needs escape option'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/591784051116966907/"
    date: "2025-10-02 (posted); 2026-12-22 (accessed)"
    text: "Eyes Wide Butt (2 Oct 2025, 5:31:24 pm PST): 'When placing a poster, there needs to be an option to escape out of the interaction. I mistakenly tried to put up a poster while beginning a shift with a friend and before interacting with bulletin board and was stuck in the poster creation screen unable to exit and/or finish creating poster.' A reply posted as Jake Kwalee on 8 Oct 2025 says 'If you confirm the poster when placing you can just pick it back up after and redo!' and 'If you couldn't do this then that is a bug an dill pass it onto the QA team' (typos as posted; no developer badge shown)."
  - tier: "Community"
    title: "Steam discussion — 'Car Colors, Soft Lock & Scanner'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/564793434686219441/"
    date: "2026-09-10 (posted); 2026-12-22 (accessed)"
    text: "TaeKwonDodo (10 Sep 2026, 6:43:47 am PST): 'Once I wanted to take an ordered poster and bring it to a friend in the main room. I moved through the door from the storage room to the main room and pushed a button accidentally, so I got in the mode to edit the poster, but at the same time a customer talked to me. After ending the conversation I couldn't move anymore. I was soft locked. I needed to exit the game to fix this.'"
  - tier: "Community"
    title: "Steam discussion — 'Can't move'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581683203528573245/"
    date: "2026-09-24 (posted); 2026-12-22 (accessed)"
    text: "Daniel-Lee (24 Sep 2026, 12:43:37 am PST): 'I was putting up a poster when a customer came up to the counter and yanked my attention away, and now I can't move.'"
  - tier: "Community"
    title: "Steam discussion — 'Bug with the camera view' (dialogue variants in replies)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/811335793676363040/"
    date: "2025-10-17 (posted); replies through July 2026; 2026-12-22 (accessed)"
    text: "Reply by Snydog227: 'Encountered same issue but i got stuck talking to someone in there car. Nothing would work. Had to have my buddies complete the inspection and when the car finally left i was able to do stuff again. Bad bug if you're playing solo'. Reply by Darknes: 'I went to put a poster on the wall a customer talked to me and i was stuck in a bugged out camera view facing them unable to move or finish the poster'. Reply by Blazer Wifle: 'My camera got randomly stuck stocking shelfs when a friend talked to a customer. I could move and use items but my camera was locked. After a friend shot me in the face the camera reset.'"
  - tier: "Community"
    title: "Steam discussion — 'item usage while clicking through conversations'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/581677784229747426/"
    date: "2026-07-24 (posted); 2026-12-22 (accessed)"
    text: "Myriad919 (24 Jul 2026, 11:01:45 pm PST): 'had it twice now where i've been pulled into a conversation and clicked through a conversation , accidently killed the person because the gun activated as i navigated the conversation.' Reply by chevy: 'NPCs just yoink you into dialogue from half the room away.'"
  - tier: "Community"
    title: "Steam discussion — 'Preventing accidentally shooting customers immediately after conversation ends'"
    url: "https://steamcommunity.com/app/3722330/discussions/2/581677784229787484/"
    date: "2026-07-25 (posted); 2026-12-22 (accessed)"
    text: "NinjaSenpai (25 Jul 2026, 11:48:45 am PST): 'Sometimes I get caught in conversation while armed and accidentally shoot/swing at who I'm talking to on my last click of the conversation.' A reply by MekaDovah on 26 Jul 2026 says: 'I'm pretty sure the E key works.'"
  - tier: "Community"
    title: "Steam discussion — 'Gun auto-shoots after dialogue'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394885454/"
    date: "2026-07-24 (posted); 2026-12-22 (accessed)"
    text: "Baron (24 Jul 2026, 2:56:27 pm PST): 'When a customer talks to you, you have to press LMB to finish the discussion. However, if you happen to have a weapon on your hand at this moment, you will instantly use it on the customer.'"
  - tier: "Community"
    title: "Steam discussion — 'STOP forcing conversation with customer'"
    url: "https://steamcommunity.com/app/3722330/discussions/2/581678423012945368/"
    date: "2026-08-02 (posted); 2026-12-22 (accessed)"
    text: "Ary (2 Aug 2026, 12:39:51 pm PST): 'If you have the gun in your hand, you have no choice but to click to end the conversation and you may shoot them.'"
  - tier: "Community"
    title: "Steam discussion — 'Stuck at granny's juice stall'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394830145/"
    date: "2026-07-23 (posted); 2026-12-22 (accessed)"
    text: "rohinmalek5230 (23 Jul 2026, 11:49:36 pm PST): 'while interecting with granny on juice stall after conversation im stuck, like game is running but not the controls or i cant move from there'."
  - tier: "Community"
    title: "Steam discussion — 'stuck on dialogue / stocking shelves'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394703056/"
    date: "2026-07-22 (posted); 2026-12-22 (accessed)"
    text: "bora (22 Jul 2026, 5:12:17 pm PST): 'I keep getting stuck on dialogue screens and the stocking shelves screens, had to restart on norberts lemonade stand.'"
  - tier: "Community"
    title: "Steam discussion — '9 night bug' (recent adjacent report)"
    url: "https://steamcommunity.com/app/3722330/discussions/0/743820933934921287/"
    date: "2026-12-22 (posted); 2026-12-22 (accessed)"
    text: "yacv9108 (22 Dec 2026, 12:20:53 am PST): 'I have started 9th night, when they gave us a costumer's scanner. And the task is to read the paper, so when I read it, I can't continue the game, I can't close the paper to continue playing'. Zero replies at the time of reading; not confirmed to be the same lock."
  - tier: "Editorial"
    title: "Synthesis of developer replies, dated reports, recovery ranking and FAQ"
    url: "https://shiftatmidnightwiki.vercel.app/guides/stuck-in-dialogue-guide"
    date: "2026-12-22"
    text: "The symptom split, the dated report table, the recovery ordering, the prevention checklist, the lock comparison table and the FAQ answers are our synthesis of the sources above plus the site's save, restocking, camera, escape-menu and soft-lock pages. They are recommendations, not developer statements; every unconfirmed step is labelled [Community] or [Unconfirmed]."
---

# Shift At Midnight Stuck in Dialogue: How to Get Unstuck

If Shift At Midnight locks you in a conversation screen — frozen in chat, staring at a customer, driver or Norbert while no button responds — you are hitting a reported soft-lock, not a missed keybind. In co-op, a partner finishing the order or downing you often frees you. Solo, most players restart and lose the shift. [Community]

## What the Dialogue Lock Looks Like

Players describe a zoomed-in conversation screen that never closes: no button, movement or exit works while the game runs. [Community] A second version is a frozen chat after Escape or Exit. [Community] Reports cluster around a conversation starting while your hands are busy (poster placement or editing, hanging the free poster, stocking), a second player serving the same customer, or the NPC being killed mid-dialogue. [Community] Solo and co-op players both hit it. [Community]

![Decision flow for a Shift At Midnight dialogue lock: solo options, co-op recoveries and common triggers](/images/stuck-in-dialogue-guide-flow.svg)

*Figure 1. What to try first when a Shift At Midnight conversation screen locks. [Editorial]*

## Dated Player Reports

| Date (PST) | Thread | Player | What happened | What freed them |
|---|---|---|---|---|
| 23 Jul 2026 | ["Stuck chatting with customer bug"](https://steamcommunity.com/app/3722330/discussions/1/581677493394739096/) | Zer0 | Pressed Escape mid-conversation; stuck standing | Partner finished the order; still locked until customer left the map [Community] |
| 23 Jul 2026 | ["2 BUGS : 1 - Stuck at questioning Driver"](https://steamcommunity.com/app/3722330/discussions/1/581677493394818646/) | Bloodborne | Stuck looking at a driver after one question | Partner talked to driver; car drove away or driver was killed [Community] |
| 24 Jul 2026 | ["Frozen in chat"](https://steamcommunity.com/app/3722330/discussions/1/581677493394865157/) | djandler_ | Dialogue ended with a box in hand, but buttons did nothing | Friend shot the player [Community] |
| 26 Jul 2026 | ["Stuck in Dialogue"](https://steamcommunity.com/app/3722330/discussions/1/581677784229885762/) | Mizula | Multiplayer dialogue stuck with no options | Others completed the transaction; customer left or was killed [Community] |
| 26 Jul 2026 | ["Stuck on the Restocking"](https://steamcommunity.com/app/3722330/discussions/1/581677784229869194/) | Moyu | Forced into a conversation while restocking | Teammate killed the player [Community] |
| 26 Jul 2026 | ["Thief dialogue interface issue"](https://steamcommunity.com/app/3722330/discussions/1/581677784229872579/) | Tosha | Thief dialogue interface stayed open with no choice | Toggled dialogue history with "T", then chose an option [Community] |
| 27 Jul 2026 | ["Bug on stocking up items while getting talked by an npc"](https://steamcommunity.com/app/3722330/discussions/1/581677784229956179/) | HoloLiveSonic | NPC talked while stocking; could not escape dialogue | Left the game; customer leaving did not free him [Community] |
| 3 Aug 2026 | ["had revolver in hand and got stuck talking to the gnome"](https://steamcommunity.com/app/3722330/discussions/1/581678423013040599/) | Mr_StuG | Stuck talking to Norbert's lemonade stand; friends shot him | Still stuck in dialogue [Community] |
| 6 Sep 2026 | ["poster"](https://steamcommunity.com/app/3722330/discussions/1/581681621355287663/) | Kharnath | Put down a poster at the checkout as a customer talked | Alt+F4 [Community] |

## What the Developer Has Said

Developer-badged accounts acknowledged the lock between 22 July and 17 September 2026: hermionekw [developer] posted "Thank you for reporting! I have logged this for the dev to take a look at." (23 July), "I have logged this issue and we have had multiple reports like it :]" (27 July), "This is a known issue the devs are working to fix :]" (29 July) and "This is being fixed :]" on the poster thread (17 September); SarahM [developer] passed the restocking and sheriff report on (26 July). [Official] Replies posted as Jake Kwalee carry no developer badge. [Community]

No Steam announcement names the lock. All 39 items in the Steam News feed were read on 22 December 2026: none contains "dialogue", "conversation", "stuck" or "softlock". [Official] The newest gameplay changelog, "MAJOR UPDATE 1.2" (15 December 2026), mentions fixes only as "Many bug fixes and optimizations"; the day-one patch targeted a different post-crash input lock. [Official] Whether 1.2 fixed it is **[Unconfirmed]**: no patch note says so, and no later dialogue-lock thread appeared on 22 December 2026. [Editorial]

## What Actually Gets You Out

| Move | Mode | Reported outcome | Evidence |
|---|---|---|---|
| Partner finishes the order | Co-op | Freed one player, still locked until the customer left; another recovered when buddies finished a car inspection and the car left | Zer0; Snydog227 [Community] |
| Partner shoots or downs you | Co-op | Freed the stuck player in several reports | djandler_; Dezmonik; Moyu [Community] |
| Wait for customer or car to leave | Both | Worked in some reports; failed once | Zer0; Bloodborne; HoloLiveSonic [Community] |
| Press Escape or Exit | Both | No report of it working | zTrippxymic; Zer0; Sprout [Community] |
| Shoot the NPC yourself | Both | Did not free the player (friends shot Norbert) | Mr_StuG [Community] |
| Toggle dialogue history with T | Solo | One player cleared a thief dialogue | Tosha [Community] |
| Quit to menu or force-close | Both | Clears lock; current shift lost | Darla Divine; Kharnath [Community] |

In co-op, tell your partner first: finishing the customer's order is the most-reported recovery, and a shot or down-and-revive freed several players, like the workaround in the [restocking stuck guide](/guides/restocking-stuck-guide). [Community] Results vary: one dismissed customer still left the player stuck, and shooting Norbert did not help. [Community] Solo has no confirmed fix; one player's T toggle cleared a thief dialogue ([Unconfirmed]). [Community] There is no manual save and the game checkpoints at shift end or major story beats, so a mid-shift quit costs the shift; back up the save folder per the [Save System and Cloud guide](/guides/save-system-and-cloud-guide). [Community]

## Poster Placement and Other Common Triggers

Poster placement is the most repeated trigger: reports from 2 October 2025 to 24 September 2026 describe a poster task colliding with a customer or the sheriff starting to talk while placing at the checkout, hanging the free poster, or editing near the counter. [Community] Outcomes range from dead input to a frozen camera view. [Community] Developer-badged hermionekw replied "This is being fixed :]" on the 6 September 2026 poster thread (17 September), but no changelog names the fix. [Official]

Other dated triggers: pressing Escape or Exit mid-conversation; another player serving the same customer; another player killing the NPC during your dialogue (one 7 August 2026 report; stuck permanently in the dead NPC's text box); the driver one-question lock; Norbert's lemonade stand and a juice stall; a thief dialogue interface staying open; and a 27 July poster-plus-counter collision. [Community] A 22 December 2026 thread reports the Night 9 paper task not closing after reading it; it has zero replies and is not confirmed to be the same bug. [Community]

## Accidental Shots During Conversations

Forced conversations also cause accidental attacks: clicking through dialogue while holding a weapon fires or swings it. [Community] Myriad919 wrote it "accidently killed the person because the gun activated"; Baron and Derpus reported the same final-click problem, and NinjaSenpai asked for another dialogue key. [Community] One reply said "I'm pretty sure the E key works" — a player suggestion, not an official keybind; T is bound to dialogue history. [Community] [Unconfirmed] Developer-badged hermionekw replied "we are looking into this issue :]" on 30 July 2026. [Official] Until fixed, holster weapons before talking. [Editorial]

## How to Reduce the Chance of Triggering It

- Finish poster tasks when no customer or sheriff approaches the counter. [Editorial]
- Do not cancel conversations with Escape or Exit. [Community]
- Stow weapons before talking; in co-op, agree who serves each customer. [Editorial]

## Dialogue Lock vs Other Reported Locks

| Symptom | What it matches | Guide |
|---|---|---|
| Frozen in conversation, poster collision, driver question lock | Dialogue and interaction lock | This guide |
| Locked in the restocking screen | Restocking lock | [Stuck Restocking Screen](/guides/restocking-stuck-guide) |
| Forced into the security camera view | Camera view lock | [Stuck in Camera View](/guides/camera-view-stuck-guide) |
| Escape menu will not close, cursor vanishes | Escape menu lock | [Stuck in Escape Menu](/guides/stuck-escape-menu-mouse-cursor-guide) |
| Items and traps stop responding after Night 8 | Pickup soft-lock | [Bug Fixes and Soft-Locks](/guides/bug-fixes-stuck-items-softlocks) |

## What Not to Do

- **Do not delete the save folder.** Back it up first; deleting it turns a stuck shift into a lost campaign. [Editorial]
- **Do not assume verifying files or Update 1.2 fixed it.** No report confirms a file check cleared the lock, and no changelog names the fault. [Official]
- **Do not shoot the NPC to escape.** Shooting the gnome did not free the stuck player. [Community]

## How to Report It

The pinned Bugs guide asks for platform, crash or bug, and images or videos. [Official] Add the shift number, solo/host/guest, the NPC involved, and what you were doing; the 1.2 post also points to the official Discord. [Official]

## FAQ

### Is the dialogue lock fixed?

No changelog names it. Developer-badged replies logged it in July 2026 and called the poster variant "being fixed" on 17 September, but Update 1.2 (15 December 2026) only says "Many bug fixes and optimizations". [Official] Status: [Unconfirmed].

### How do I get unstuck solo?

No confirmed fix. Try the T history toggle (one report), wait for the customer or car to leave, then quit to the menu and reload; the current shift is lost. [Community]

### Can a co-op partner unstick me?

Often: a partner finishing the order, or shooting or downing you, freed players. Results vary; one stayed locked until the customer left, and shooting Norbert did not help. [Community]

### Is it on Xbox or Game Pass?

Every detailed report is from the Steam/PC build; no console report was found. [Unconfirmed]

## Bottom Line

The dialogue lock is a dated, developer-acknowledged soft-lock reported from October 2025 through September 2026, often triggered when a poster or stocking interaction collides with a conversation. [Official] In co-op, a partner finishing the order or shooting you is the best-documented way out; solo, expect to quit and lose the shift. [Community] No patch note names a fix. [Official]
