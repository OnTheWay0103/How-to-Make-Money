---
title: "Layton New World of Steam Cross-Save and Save Data Guide"
description: "How save data and cross-save work in Professor Layton and the New World of Steam: 3 save files, autosave, Epic Games account, transfer steps and cloud backup."
category: "FAQ"
version: "v1.0.3 (Dec 30, 2026)"
updated: "2026-12-31"
date: "2026-12-31"
keywords:
  - professor layton and the new world of steam cross save
  - professor layton and the new world of steam save data
  - professor layton and the new world of steam cloud save
  - professor layton and the new world of steam epic games account
  - professor layton and the new world of steam save files
related:
  - layton-new-world-of-steam-platforms-price-and-switch-2
  - layton-new-world-of-steam-daily-puzzles
  - layton-new-world-of-steam-updates-and-patch-notes
  - layton-new-world-of-steam-beginner-guide
  - layton-new-world-of-steam-puzzle-system-explained
sources:
  - tier: "Official"
    text: "LAYTON series official site — How to Use Cross-Save (Epic Games account, upload/download steps, separate purchase per platform, NSO requirement on Switch, bonus tracks not carried), layton.jp/jouki/en-us/guide/cross-save/, checked 2026-12-31"
  - tier: "Official"
    text: "LAYTON series official site — FAQ (3 save files, autosave, cross-save stuck when clock is wrong, Switch Cloud Backup requires NSO), layton.jp/jouki/en-us/guide/faq/, checked 2026-12-31"
  - tier: "Official"
    text: "Steam News — Ver. 1.0.1a Update Notice (fixed issue preventing use of the cross-save feature), store.steampowered.com/news/app/3384600, checked 2026-12-31"
  - tier: "Official"
    text: "LAYTON series official site — Patch notes v1.0.3 (quick-save display bug in journal main menu fixed), layton.jp/jouki/patchnote/ver_1_0_3/, checked 2026-12-31"
  - tier: "Community"
    text: "Steam user review summary — 71% of the 672 user reviews are positive, store.steampowered.com/app/3384600/, checked 2026-12-31"
---

# Professor Layton and the New World of Steam Cross-Save and Save Data Guide

Cross-save in Professor Layton and the New World of Steam links an **Epic Games account** to move save data between platforms: choose **Continue**, then **Upload to Cross-Save** at the source, and **Download from Cross-Save** at the destination. You need a separate copy per platform, and on Nintendo Switch 2/Switch also a paid Nintendo Switch Online subscription.

## How many save files are there?

The official FAQ: **"You can have up to three save files."** There is also an **autosave** function — "automatically saves your progress at certain points."

- Three slots per platform — plan them: main run, a second run, and a spare.
- Autosave happens at "certain points" (not every second) — the FAQ does not list where, so after a big story beat, consider saving manually too.
- The in-game journal (main menu) has a **Save / Load** menu; since v1.0.2 on Steam it also has a "Quit Game" entry.
- v1.0.3 (Dec 30, 2026, PS5/Steam) fixed a bug where **Quick Save** content in the journal did not display correctly.

## How does cross-save work?

From the official "How to Use Cross-Save" page:

> "By linking an Epic Games account, you can use the cross-save feature across different platforms."

Rules and requirements:

| Rule | Official wording |
|---|---|
| Separate purchase per platform | "To use cross-save, you must own a separate copy of the game for each platform you wish to play on." |
| Switch and Switch 2 are separate games | "To use your Nintendo Switch version save data with the Nintendo Switch 2 version, you will need to transfer it using cross-save." |
| Switch → Switch 2 without buying the Switch 2 version | "If you intend to play the Nintendo Switch version on a Nintendo Switch 2, you can transfer save data without purchasing the Nintendo Switch 2 version." |
| Nintendo Switch Online | "A paid Nintendo Switch Online subscription is required to use cross-save on the Nintendo Switch 2 and Nintendo Switch versions." |
| Epic Games account | Required — "An Epic Games account is required to use the cross-save feature." |
| Pre-order bonus tracks | Only available on the platform where the bonus was received (see below) |

![Cross-save upload and download flow: Continue, Upload to Cross-Save, sign in to Epic Games, overwrite confirm, then on the other platform Continue and Download from Cross-Save](/images/cross-save-flow.svg)

*Original diagram — the upload/download steps from the official Cross-Save guide (checked 2026-12-31).*

## How do I upload my save to cross-save?

The official guide gives these steps. From the title screen on the platform that holds the save you want to move:

1. Choose **Continue**.
2. Select **Upload to Cross-Save**. (You can also reach this from the **Journal (Main Menu) → Save/Load** path.)
3. When prompted "link your Epic Games account?", choose **OK**/**Yes**.
4. Sign in to Epic Games. The method differs by platform:
   - **Steam:** an Epic Games sign-in screen appears — sign in using your preferred method.
   - **Nintendo Switch 2 / Nintendo Switch:** scan the QR code with your phone and sign in there.
   - **PlayStation 5:** select **Sign In**, then scan the QR code with your phone and sign in.
5. A screen asks you to **authorize the account link** — select **Allow**.
6. The message **"Overwrite cross-save data with local progress?"** appears — press and hold the button to select **OK**.
7. The upload is done when **"Overwrite complete"** appears.

**On later uploads** (account already linked), it's shorter: Continue → Upload to Cross-Save → "Overwrite cross-save data with local progress?" → hold OK → "Overwrite complete".

## How do I load a cross-save on another platform?

Your Epic Games account must also be linked on the destination platform — do the linking step above on that platform first (the guide says the account must be linked to both the source and the destination).

1. Start the game on the destination platform and choose **Continue**.
2. Select **Download from Cross-Save**.
3. Your cross-save data is detected once the account link is complete — press and hold the button to select **OK**, and the cross-save data loads.

## Why does cross-save sometimes get stuck?

The FAQ has one answer for a hung transfer: **"You may have trouble connecting if your console's clock differs from the current time. Please make sure it's set to the correct time."**

So if cross-save hangs on "communicating" or an equivalent: check the console/PC date-and-time setting (it should be set to the actual time), then try again.

Also relevant: a **v1.0.1a** Steam patch note (December 10, 2026) says it "fixed an issue that could prevent players from … using the cross-save feature." Update first if you are hitting a cross-save problem.

## Does the pre-order soundtrack bonus travel with cross-save?

**No.** The official FAQ and cross-save guide are clear:

> "The Layton Series Soundtrack Selection is only available on the platform where you received the early purchase/pre-order bonus. If you haven't received the bonus on the platform you're transferring your save data to, you won't be able to access it there. However, you can access it again by transferring your save data back to the original platform."

So the 11-track "Layton Series Soundtrack Selection" stays tied to the platform where you claimed it. Everything else in the save travels; the bonus playlist does not.

## Is Nintendo Switch cloud backup supported?

Yes. Official FAQ:

> "Yes, it is supported. Please note that a Nintendo Switch Online subscription is required to use this feature."

Note this is a separate feature from the game's own cross-save. Cloud backup = Nintendo's system-level save backup; cross-save = the game's Epic-account transfer.

## What about Steam Cloud?

Steam's store listing shows **Steam Cloud** as a supported category for this game, so your PC save should sync automatically through Steam on your own account — no Epic account needed for that. (Steam Cloud syncs between your own Steam installs and Steam Deck; cross-save is for moving between different platform families.)

## Does PlayStation Portal work with the game?

Yes — the official FAQ: "Yes, the game is playable with PlayStation Portal™ Remote Player." It streams from your PS5, so the save is the PS5's save; you don't need a separate Portal save.

## What does the "Journal (Main Menu)" mean?

The game's main menu is called the **journal** in the official patch notes. It contains the **Save/Load** menu (where "Quit Game" was added on Steam in v1.0.2) and Quick Save. On v1.0.3 and later the journal's Quick Save content shows correctly.

## FAQ

**Do I need a paid subscription to use cross-save on PC or PS5?** No — the official text only requires Nintendo Switch Online on the Switch 2/Switch versions. PC and PS5 need the Epic Games account.

**Can I share one copy across platforms with Family Sharing or game-sharing?** The official cross-save guide says you "must own a separate copy of the game for each platform you wish to play on". Steam lists Family Sharing as a supported category for the game, but Family Sharing does not remove the requirement for a copy per platform to cross-save.

**Can I transfer just one of my three save files?** The official guide describes uploading "save data" through the cross-save flow; it does not detail per-file selection — [Unconfirmed]. Treat the cross-save upload as overwriting the cross-save slot, per the "Overwrite cross-save data with local progress?" prompt.

**Where's the Quick Save?** In the journal, per v1.0.2/v1.0.3 patch notes. v1.0.3 fixed its display.

**Does cross-save work between PS5 and Steam?** Yes — the guide lists sign-in methods for Steam, Switch 2/Switch and PS5, so the Epic account links all of them; the requirement is a separate copy on each platform.

**Does Daily Puzzle progress travel through cross-save?** The official text on Daily Puzzles and cross-save does not explicitly say; cross-save moves "save data", and Daily Puzzle uses the save file to open Secret Content — [Unconfirmed] whether Daily Puzzle completions are part of the cross-save payload.

## Related pages

- [Platforms and price](/guides/layton-new-world-of-steam-platforms-price-and-switch-2) — Switch vs Switch 2, physical, prices.
- [Daily Puzzles](/guides/layton-new-world-of-steam-daily-puzzles) — the Secret Content feature that needs a save file.
- [Updates and patch notes](/guides/layton-new-world-of-steam-updates-and-patch-notes) — v1.0.1a cross-save fix and v1.0.3 journal fix.
- [Beginner guide](/guides/layton-new-world-of-steam-beginner-guide) — first-hours setup.
- [FAQ](/faq) — other pre-purchase questions.
