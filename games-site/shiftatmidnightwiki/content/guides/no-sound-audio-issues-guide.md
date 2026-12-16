---
title: "Shift At Midnight No Sound & Audio Issues: PC Fixes"
description: "Shift At Midnight has no sound or audio cuts out? What players report about the Windows output device, Bluetooth headsets, the bus mute bug and buzzing."
category: "Guides"
version: "1.0"
updated: "2026-12-17"
date: "2026-12-17"
keywords:
  - "shift at midnight no sound"
  - "shift at midnight audio not working"
  - "shift at midnight sound bug"
  - "shift at midnight bluetooth headset no sound"
  - "shift at midnight audio cuts out"
  - "shift at midnight buzzing sound"
  - "shift at midnight music not playing"
  - "shift at midnight audio fix"
related:
  - voice-chat-mic-setup-guide
  - pc-performance-guide
  - frame-drops-slow-items-fps-guide
  - mid-game-crash-black-screen-guide
  - bug-fixes-stuck-items-softlocks
  - coop-strategy-guide
sources:
  - tier: "Official"
    title: "Steam store page — Shift At Midnight (app 3722330)"
    url: "https://store.steampowered.com/app/3722330/Shift_At_Midnight/"
    date: "2026-12-17 (accessed via saved record; direct store host unreachable from this network)"
    text: "Store page lists developer Bun Muen, publisher Kwalee, release date 22 July 2026, and 'An online co-op detective horror for up to 3 players'. It lists 'Proximity chat' among the official feature bullets. It gives no audio troubleshooting guidance and no in-game device selector is mentioned."
  - tier: "Official"
    title: "Steam News API — announcement feed for app 3722330"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json"
    date: "2026-12-17 (read; 38 items)"
    text: "Feed returned 38 announcements. The 2026-08-20 post '15 CUSTOMERS + BUG FIXES' lists 'Added individual volume sliders for each player' and 'Added cloud saves for Steam', plus 'Lots of various bug fixes and crash fixes'. The 2026-12-15 'MAJOR UPDATE 1.2' post ends with 'Many bug fixes and optimizations' and asks: 'If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!' No announcement names a no-sound bug, Bluetooth headset issue, bus audio mute or buzzing freeze."
  - tier: "Official"
    title: "Steam announcement — 'MAJOR UPDATE 1.2' (app 3722330)"
    url: "https://store.steampowered.com/news/app/3722330/view/1851729137134092"
    date: "2026-12-15 (published); 2026-12-17 (rechecked via Steam News API)"
    text: "Developer post by Bun Muen dated 15 December 2026. It lists the 1.2 content and ends with 'Many bug fixes and optimizations' and a Discord invite (https://discord.com/invite/shiftatmidnight) for bug reports. It does not describe any specific audio fix."
  - tier: "Community"
    title: "Steam discussion — 'Audio issues with bluetooth headset'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/567052134862822621/"
    date: "2026-11-23 (post); 2026-12-17 (accessed)"
    text: "Shadow writes: 'When I set it up to use my headset for sound and mic it mutes all the sounds and music, the music and sounds only come back if I change the mic for the game to something else, but the issue is I don't have another mic option to use with it' and adds 'This issue doesn't seem to carry over in other games I play'. No replies in the thread as of 17 December 2026."
  - tier: "Community"
    title: "Steam discussion — 'Audio issue when getting on/off the bus'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394701617/"
    date: "2026-07-22 (post); 2026-12-17 (accessed)"
    text: "Brin writes: 'Whenever I get on/off the bus the audio goes muted and other sounds on the pc too. Switching the default audio device back and forth temporarily fixes it until I get on the bus again. I'm on Windows 10, using Klipextreme/ZoundTune KWH-010 headset.' Developer Jake Kwalee replied on 23 July 2026: 'Ty for the report! Will add to my sheet :)'."
  - tier: "Community"
    title: "Steam discussion — 'Game randomly freezes with loud buzzing/static sound (Co-op)'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394793294/"
    date: "2026-07-23 (post; replies through 2026-07-31); 2026-12-17 (accessed)"
    text: "Tinebra reports that in co-op 'at seemingly random moments, my game completely freezes. At the same time, I hear a very loud and unsettling buzzing/static sound through my headphones. The strange part is that my friend doesn't hear this sound at all and his game continues normally... The game becomes completely unresponsive and the only solution is to force close it through Windows. After restarting, I have to replay the entire in-game day from the beginning.' Developer Jake Kwalee replied on 24 July 2026: 'ty for the very very detailed report and the vods ill add it to my bug sheet to get it checked out'. On 31 July 2026 Tinebra added: 'I don't know if this problem was in the latest fixes but it still happens...'"
  - tier: "Community"
    title: "Steam discussion — 'PC Audio Bug: High pitch ringing in one headphone after gunshots'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229845679/"
    date: "2026-07-26 (post); 2026-12-17 (accessed)"
    text: "Black Cat Detective writes: 'After a firefight with the Entity at the end of the night, I persistently heard a high pitch ringing out of my right headphone (bluetooth)... since it persisted into the next shift, I turned my headphones off and back on and the ringing disappeared.' No replies in the thread."
  - tier: "Community"
    title: "Steam discussion — 'No audio.'"
    url: "https://steamcommunity.com/app/3722330/discussions/0/544488820845912317/"
    date: "thread opened 2025 (pre-launch); replies 2026-07-24 and 2026-08-09; 2026-12-17 (accessed)"
    text: "Original poster reports no sound or music at all. Wuxian replied on 24 July 2026: 'I fixed it by going into windows audio settings, at the top the wrong audio device was selected. that fixed it'. A separate reply (9 August 2026) says 'I got the same problem. I tried everything at this point.'"
  - tier: "Community"
    title: "Steam discussion — 'no sound'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582804934666394832/"
    date: "2026-08-09 (post); 2026-12-17 (accessed)"
    text: "leftxtwiix writes: 'I have 0 sound in game, I have checked my windows audio settings and it's set to the right device, it's right in control panel. I've tried reinstalling the game and it still isn't working'. No replies."
  - tier: "Community"
    title: "Steam discussion — 'Issue with audio voices.'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394818210/"
    date: "2026-07-23 (post); 2026-12-17 (accessed)"
    text: "Nana reports a PC/Windows 11 6-player lobby bug: after the tutorial (own lobby) or day 2 (friend's lobby) 'everyone's voices became silent for me. They could hear each other, but the couldn't hear me and I couldn't hear them. I tried switching to a different microphone and tested both of them with the 3 voice input ways, but it didn't come back.' Developer Jake Kwalee replied on 25 July 2026: 'Ty for the report! Will get it checked for you :)'."
  - tier: "Community"
    title: "Steam discussion — 'Audio Issue'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677493394898227/"
    date: "2026-07-24 (post); 2026-12-17 (accessed)"
    text: "The poster writes: 'Randomly when playing with friends their chat audio just completely disappears, they can hear eachother fine but I cannot hear anyone and while my mic icon doesn't light up they can hear me but its very choppy. I can only fix it by restarting the game.' No replies."
  - tier: "Community"
    title: "Steam discussion — 'Voice chat not working & Game freezes completely with buzzing sound.'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/582806239606474523/"
    date: "2026-08-22 (post); 2026-12-17 (accessed)"
    text: "Shutnight reports that voice chat does not work in either direction and the game froze twice in 90 minutes with a buzzing/freezing symptom. A reply asked whether they used Bluetooth earbuds or headphones; the OP replied 'No, I was using purely wired equipment, no Bluetooth at all.'"
  - tier: "Community"
    title: "Steam discussion — 'Bell audio not working'"
    url: "https://steamcommunity.com/app/3722330/discussions/1/581677784229877918/"
    date: "2026-07-26 (post); 2026-12-17 (accessed)"
    text: "Steve Harvey writes: 'My friend can hear the bell ring but I can't and i reinstalled it'. No replies."
  - tier: "Editorial"
    title: "Symptom table, fix order and FAQ synthesis"
    url: "https://shiftatmidnightwiki.vercel.app/guides/no-sound-audio-issues-guide"
    date: "2026-12-17"
    text: "The grouped symptoms, workaround order, caveats and FAQ answers are our synthesis of the sources above and this site's existing voice chat, PC performance and frame-drop guides. They are player-reported workarounds, not developer statements."
---

# Shift At Midnight No Sound & Audio Issues: PC Fixes

If Shift At Midnight has no sound, first check which Windows playback device is selected. If audio cuts out only when a Bluetooth headset is used as both speaker and microphone, switch the game's microphone or the headset profile. A separate bus-ride mute and a co-op buzzing freeze are logged player bugs with no confirmed fix.

## What the Audio Problems Look Like

Audio complaints recurred from launch through November 2026 on the Steam forums. Match your symptom before changing anything.

| Symptom | Reported | What players say helps | Status |
|---|---|---|---|
| No sound or music at all | "No audio." (24 Jul 2026 reply) | Pick the correct Windows output device | Community fix |
| Sound vanishes when the headset is both speaker and mic | "Audio issues with bluetooth headset" (23 Nov 2026) | Change the game or Steam microphone to another device | Community report, no reply |
| All PC audio mutes on or off the bus | "Audio issue when getting on/off the bus" (22 Jul 2026) | Toggle the default playback device back and forth | Developer logged |
| Co-op freezes with loud buzzing/static | "Game randomly freezes with loud buzzing/static sound" (23 Jul 2026) | Force-close; may recur | Developer logged |
| High-pitch ringing in one Bluetooth headphone after a gunfight | "PC Audio Bug: High pitch ringing" (26 Jul 2026) | Turn the headset off and back on | Community workaround |
| Teammates' voices disappear or turn choppy | "Audio Issue" / "Issue with audio voices." (Jul 2026) | Restart the game; no fix for the voice-drop bug | Developer logged |

## First Fix: Check the Windows Output Device

The single confirmed no-sound fix in the threads is simple: Windows was sending game audio to the wrong device. One player wrote: "I fixed it by going into windows audio settings, at the top the wrong audio device was selected. that fixed it." [Community]

Open **Windows Settings → System → Sound** and confirm the output device matches your headphones or speakers. Check the legacy **Sound Control Panel → Playback** tab too. The game has no in-game output-device picker, so it inherits whatever Windows and Steam hand it. Also check the volume mixer in case Shift At Midnight alone is muted.

If Windows already shows the right device, reinstalling did not help another player: "I have 0 sound in game, I have checked my windows audio settings and it's set to the right device... I've tried reinstalling the game and it still isn't working." [Community] That points to a session or device conflict, not corrupt files.

## Second Fix: Bluetooth Headset Mutes the Game When Used for Mic

On 23 November 2026 a player reported that setting a headset as both sound and microphone "mutes all the sounds and music", and sound returned only after selecting a different microphone for the game. They said it does not occur in other games. [Community] No reply was posted.

Bluetooth headsets often expose two Windows endpoints: a stereo output and a hands-free microphone. When the hands-free mic is active, Windows can reroute audio and silence the game output. That mechanism is **[Unconfirmed]** for Shift At Midnight. Try these steps:

1. If you have another microphone (USB, webcam, desk mic), select it in Steam or Windows and restart the game; the November player used this workaround.
2. In **Sound Control Panel → Recording**, disable the headset's hands-free mic or set the other mic as the default communication device.
3. In **Playback**, confirm the headset's stereo output — not its hands-free endpoint — is the default device.
4. Turn the headset off and on, then relaunch the game.

For microphone capture fixes, see the [Voice Chat & Mic Setup guide](/guides/voice-chat-mic-setup-guide). This page covers hearing nothing.

## The Bus Mute Bug

A separate bug mutes game audio and other PC sounds when you board or leave the bus. One Windows 10 player wrote: "Whenever I get on/off the bus the audio goes muted and other sounds on the pc too. Switching the default audio device back and forth temporarily fixes it until I get on the bus again." [Community] Developer Jake Kwalee replied: "Ty for the report! Will add to my sheet :)" [Official]

The toggle is temporary, not a cure; no patch note since 22 July 2026 names this bug.

## Loud Buzzing or Static Freeze in Co-op

In a 23 July 2026 report, a co-op player described their game freezing "at seemingly random moments" with "a very loud and unsettling buzzing/static sound through my headphones", while their friend heard nothing and kept playing. The only recovery was force-closing, and the whole in-game day had to be replayed. [Community]

Developer Jake Kwalee responded: "ty for the very very detailed report and the vods ill add it to my bug sheet to get it checked out". [Official] On 31 July the reporter said it was still happening. A 22 August report described the same symptom on "purely wired equipment, no Bluetooth at all", so Bluetooth is not required. [Community]

There is no confirmed fix. Force-close, relaunch, and report it in the official Discord as the 1.2 announcement asks. If a black screen accompanies the freeze, see the [Mid-Game Crash guide](/guides/mid-game-crash-black-screen-guide).

## High-Pitch Ringing After a Gunfight

One player heard "a high pitch ringing out of my right headphone (bluetooth)" after a firefight with the Entity, and it carried into the next shift. They wrote: "I turned my headphones off and back on and the ringing disappeared." [Community] Treat it as an audio glitch; power-cycling the headset cleared it here. No cause is confirmed.

## Co-op Voice Chat Cutting Out

Not hearing teammates is a voice-chat problem, not missing game sound. Two July 2026 threads describe chat audio vanishing mid-session: one poster could fix it only by restarting the game; another lost all voices in a 6-player lobby and switching microphones did not restore them. [Community] Developer Jake Kwalee replied: "Ty for the report! Will get it checked for you :)" [Official]

The game is designed around 3 players and the developer warns that 6-player lobbies are outside the intended design, so test a 3-player lobby first. [Official] For microphone setup, use the [Voice Chat & Mic Setup guide](/guides/voice-chat-mic-setup-guide).

## Does an Update Fix the Audio Bugs?

As of 17 December 2026, no official announcement names these audio bugs and no patch note describes an audio fix. The 20 August 2026 changelog added "individual volume sliders for each player" and "cloud saves for Steam", which helps teammate volume but not missing sound. [Official] Update 1.2 (15 December 2026) ends with "Many bug fixes and optimizations" and asks players to report bugs in the official Discord. [Official]

For stutter and FPS, use the [Frame Drops guide](/guides/frame-drops-slow-items-fps-guide); for crashes, the [PC Issues Fix guide](/guides/pc-performance-guide).

## When to Report It

If the Windows output device is correct, a second microphone or headset reset did not help, and your issue matches a logged bug, report it in the official Shift At Midnight Discord (link in the 1.2 announcement). Include your Windows version, headset model and connection (wired or Bluetooth), whether other PC sounds mute, and whether you were solo or co-op. [Official]

## FAQ

### Why is there no sound in Shift At Midnight?

Check the Windows playback device first. One player fixed total silence by selecting the correct output device; when the device was already right, reinstalling did not help another player. [Community]

### Why does my Bluetooth headset mute the game?

One November 2026 report says sound returns when the game's microphone is switched to another device. The likely trigger is Windows switching the headset to its hands-free mic profile, but that cause is [Unconfirmed]. [Community]

### How do I stop the bus from muting my audio?

Switch the default playback device back and forth; one player reports this temporarily restores sound until the next bus ride. The developer logged it on 23 July 2026. [Community][Official]

### What causes the loud buzzing during a co-op freeze?

A player reported a complete freeze with loud buzzing/static audible only to them; the developer said they would add it to the bug sheet. A later report used wired equipment only, so Bluetooth is not required. No fix is confirmed. [Community][Official]

### Can I turn off game audio while keeping voice chat?

The 20 August 2026 update added individual volume sliders for each player; audio settings also let you turn voice chat off. [Official][Community]

## Bottom Line

Most no-sound cases in Shift At Midnight are the Windows output device, so check that first. If sound disappears only when a headset handles both playback and microphone, switch the game mic or Windows device profile and restart. The bus mute, co-op buzzing freeze and voice-drop bugs were reported but have no confirmed fix as of 17 December 2026. For microphone problems, use the [Voice Chat & Mic Setup guide](/guides/voice-chat-mic-setup-guide).
