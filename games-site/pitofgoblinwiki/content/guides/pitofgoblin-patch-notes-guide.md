---
title: "PIT OF GOBLIN Patch Notes: 1.0 to 1.0.6.2"
description: "Every official PIT OF GOBLIN update from 1.0 to hotfix 1.0.6.2: the price change, lobby fixes, the performance rewrite and the Goblinmas roadmap."
category: "Guides"
version: "1.0.6.2"
updated: "2026-12-01"
date: "2026-12-01"
keywords:
  - "pit of goblin update"
  - "pit of goblin patch notes"
  - "pit of goblin 1.0.6.2"
  - "pit of goblin price"
  - "pit of goblin roadmap"
  - "pit of goblin holiday update"
related:
  - pitofgoblin-beginner-guide
  - pitofgoblin-coop-crossplay-guide
  - pitofgoblin-magic-guide
  - pitofgoblin-faq
sources:
  - tier: "Official"
    title: "Steam News - PIT OF GOBLIN (app 3253530), all announcements"
    url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3253530&count=50&maxlength=0&format=json"
    date: "2026-12-01 (accessed)"
    text: "Source for every dated change on this page: 'PIT OF GOBLIN v1.0 is here!' (2026-11-03), 'Patch 1.0.4.1' (2026-11-05), 'Patch 1.0.5.0' (2026-11-06), 'Patch 1.0.6.0 & Upcoming Price Adjustment' (2026-11-13), 'Patch 1.0.6.1 - Hotfix' (2026-11-14), 'Hotfix Patch 1.0.6.2' (2026-11-20), and the Steam Awards / Holiday Update post (2026-11-26)."
  - tier: "Official"
    title: "Steam store page - PIT OF GOBLIN (app 3253530)"
    url: "https://store.steampowered.com/app/3253530/"
    date: "2026-12-01 (accessed; page body unreachable from this network, price cross-checked against the 1.0.6.0 announcement)"
    text: "Used only to cross-check the 1.0.6.0 statement that the Steam base price moved from $5.99 to $7.99 on 15 November 2026 to match the console versions."
---

# PIT OF GOBLIN Patch Notes: 1.0 to 1.0.6.2

PIT OF GOBLIN launched 1.0 on 3 November 2026 and shipped five patches in the following three weeks. This page collects the official changes in order, separates content updates from bug fixes, and notes what the developer has said about the next update. Every entry is from the game's Steam announcements.

## 1.0 — 3 November 2026

The full release was a content update, not just a version bump.

- **Goblin limit raised from 4 to 6.**
- **Cross-platform play** across PC, PlayStation 5 and Xbox Series X|S, including Game Pass.
- **Two new biomes:** The Undergrowth and The Great Library.
- **Magic Books & Spells:** find magic books, learn schools of magic, experiment with spells.
- **Journal system** for tracking discoveries and progress.
- **Character customisation** with four accessory slots at launch.
- **Achievements** added.
- The developer reported **200,000+ goblins** had entered the Pit during Early Access.

This is the patch that changed the game from a four-player Early Access title into a six-player crossplay release. If you are returning after a long break, this is the entry to read first.

## 1.0.4.1 — 5 November 2026

The first post-release hotfix was narrow and urgent: **save games could lose items when saving while magic was equipped**, and saves could become semi-corrupted. The developer released the fix as soon as possible. [Official]

If you played on 1.0 before this hotfix, check your save; the bug was specifically about saving with magic equipped.

## 1.0.5.0 — 6 November 2026

The first big bug-fix patch. It is the most useful patch for players trying to understand enemy behaviour.

**Platform fixes**

- PS5 and Xbox: fixed Challenge Completed notification spam.

**Bug fixes**

- Player model and first-person view could become crooked when respawning at the revive altar.
- AI navigation inside the bucket improved.
- **Magic Tomes now get saved in the bucket**, fixing a case where players lost items in their save.
- Host waits longer before rejecting a connecting client, aimed at disconnects when loading takes longer.
- Some area-of-effect spells did not remove themselves properly.
- Some spells lingered through scene changes.
- A hiding spot in the Dark Dungeon did not work correctly.
- Being infected by fungus outside the bucket, with the bucket left behind, could spam noise and spawn fungus goblins infinitely. This is fixed.

**New features**

- Mushroom traps can be destroyed and may yield a reward.
- The Water Bottle now clears Poison and Fungus when drunk or thrown at yourself or friends.
- The game shows "Loading…" instead of a pure black screen at startup.

**Enemy and trap balance**

- Terror Fly was bugged and not performing its intended attack; the attack was restored and its initial hit damage reduced.
- Skeleton Warrior had a lower attack cooldown than intended; it was adjusted to leave more room to react.
- Spores were made less dangerous.

This patch is the reason the enemy guide treats Terror Fly as a real threat: the intended attack now works.

## 1.0.6.0 — 13 November 2026

A performance and quality-of-life patch, released alongside a price announcement.

**Performance**

- Asset handling was rewritten, greatly reducing startup time, loading time and RAM usage.
- New slow-walk animations for gamepad and console players.

**Fixes and features**

- Some achievements were bugged or unachievable; they now work.
- Cosmetic slots increased from 4 to 6.
- Journal hotkey added.

**Price change**

The Steam base price moved from **$5.99 to $7.99** on 15 November 2026, matching the console versions, which launched at $7.99. The developer said discounts would continue. [Official]

If you are comparing prices across storefronts, note that this is a deliberate parity change, not a sale.

## 1.0.6.1 — 14 November 2026

A hotfix for bugs introduced by 1.0.6.0:

- Fixed an infinite loop of feeding-completed screens.
- Fixed volume sliders becoming disconnected.
- Fixed voice-chat hotkey rebinding.
- Added the Journal hotkey to the input rebind screen.
- Added a text-chat button to the input rebind screen.

This is a good example of why the patch cadence matters: a major performance rewrite shipped, then a hotfix followed the next day.

## 1.0.6.2 — 20 November 2026

A small hotfix aimed at one specific problem: **some hosts could not have more than one person join the lobby.** The developer said the patch only affects Steam players and asked affected hosts to report whether it worked. [Official]

The wording is important. This is an attempted fix, not a declared permanent solution. If a host still cannot accept more than one player on the current build, that is a known open issue.

## The Next Update: Holiday / Goblinmas

The 26 November 2026 Steam Awards post says the team is working on a **Holiday Update** (referred to as Goblinmas) and promises "very fun things." No release date, content list or price was announced in that post. [Official]

Treat any "Goblinmas release date" you see elsewhere as unconfirmed until the developer publishes one.

## What the Patch History Tells You

Three patterns are worth knowing:

1. **Magic was the riskiest system at launch.** The first hotfix was about saving with magic equipped, and the next patch fixed tome persistence and spell cleanup. If you play a magic-heavy run, keep your tomes in the bucket and update to the current build.
2. **Performance improved sharply after 1.0.6.0.** If your only experience was launch week, the startup and loading times are not representative anymore.
3. **Lobby issues are still being worked.** The 1.0.5.0 timeout change and the 1.0.6.2 hotfix are both about joins. Crossplay works, but a six-player lobby is still the most fragile part of the game.

## Which Patch Should You Care About?

Not every patch matters equally. If you only read one section, use this:

- **Returning after Early Access?** Read the 1.0 entry. Six players, crossplay, two biomes and magic are all new.
- **Playing a magic build?** Read 1.0.4.1 and the magic parts of 1.0.5.0. The save bug and the tome-persistence bug both hit magic users hardest.
- **Hosting for a group?** Read 1.0.5.0 (connection timeout), 1.0.6.0 (loading performance) and 1.0.6.2 (the one-player-join hotfix).
- **Coming back after launch week?** Read 1.0.6.0. The startup and loading rewrite changes the first impression completely.
- **Wondering about the price?** The $7.99 parity change is in 1.0.6.0; it took effect on 15 November 2026.

## How Updates Affect This Wiki

Every guide on this site lists a game version and a last-checked date. When a patch changes a mechanic, the affected pages are revised rather than silently left stale. The practical consequence for readers is that a page can be correct for 1.0.6.2 and wrong for an older build, especially for enemy behaviour and magic.

If you are troubleshooting a bug that a patch claims to fix, confirm your build first. A player on 1.0.5.0 reporting a lobby problem is describing a different game from a player on 1.0.6.2. The fastest check is the Steam client's update status; the patch list above tells you which fix you should expect to have.

## A Note on Reading Old Patch Notes

Patch notes are written for the build they ship with, not for the build you are playing. A note that says a bug is fixed is only true on that patch and later; a player on an older build can still reproduce it. When you read a fix that matters to you, check the date against your own version before you conclude that the problem is gone. The order on this page is chronological for exactly that reason: later entries supersede earlier ones where they overlap, and the newest entry is the one that describes the current build.

## How to Check Your Version

The game updates automatically on Steam. If you are troubleshooting a join or a save issue, confirm every player is on the same build before changing anything else. The patch-notes list above is the fastest way to tell whether a fix you are relying on has actually shipped.

## What Is Still Unconfirmed

- The Holiday Update's release date and contents.
- Whether 1.0.6.2 fully resolves the one-player-join limit.
- Whether any balance values changed silently between patches.
- Future pricing after the $7.99 parity change.

As of 1 December 2026, these are open questions. The guide will be revised when the developer publishes the next announcement.

## Related Guides

- [PIT OF GOBLIN Co-op Guide](/guides/pitofgoblin-coop-crossplay-guide)
- [PIT OF GOBLIN Magic Guide](/guides/pitofgoblin-magic-guide)
- [PIT OF GOBLIN FAQ](/guides/pitofgoblin-faq)
