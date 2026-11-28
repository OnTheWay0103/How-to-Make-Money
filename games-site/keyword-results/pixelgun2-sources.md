# Pixel Gun 2 — Source Table

> Game: Pixel Gun 2 | Steam appid 3456950 | Developer/Publisher: Cubic Games Studio
> Release: 26 Nov 2026 (Free To Play, Windows PC; also on mobile per official posts)
> All URLs below were fetched on **2026-11-29** unless a different date is noted.
> Every guide page cites at least one **Official** source and at least one independent (Community/Editorial) source.

## Official sources (usable as fact)

| # | Tier | Title | URL | What was taken |
|---|------|-------|-----|----------------|
| O1 | Official | Steam store — appdetails API (app 3456950) | https://store.steampowered.com/api/appdetails?appids=3456950&l=en | name "Pixel Gun 2"; developer & publisher "Cubic Games Studio"; release_date "26 Nov, 2026"; is_free true; genres Action / Adventure / Massively Multiplayer / Free To Play; short_description; full detailed_description (builds, destructible maps, perks, cross-platform progression, Pixelstorm live-service); platforms windows=true, mac=false, linux=false; categories (Single-player, Multi-player, PvP, Online PvP, Co-op, Online Co-op, Cross-Platform Multiplayer, In-App Purchases, DualShock Controller Support, DualSense Controller Support, Partial Controller Support, Steam Cloud, Family Sharing); PC minimum/recommended requirements; supported languages |
| O2 | Official | Steam store page (human-readable) | https://store.steampowered.com/app/3456950/Pixel_Gun_2/ | Cross-check of O1 store copy (feature list wording) |
| O3 | Official | Steam News — "Pixel Gun 2 is out" | https://store.steampowered.com/news/app/3456950 (post dated 26 Nov 2026; via ISteamNews GetNewsForApp v2) | Play on PC, Steam Deck or mobile; progress carries over between platforms; two Campaign missions live in Alt Blockcisco — "Under Fire" (street area; take down Street Sweeper) and "Veilfall" (Veil Ripper above the city; take him down, destroy the beam, keep the storm out) |
| O4 | Official | Steam News — "Final Days of the Demo" | https://store.steampowered.com/news/app/3456950 (dated 26 Nov 2026) | Steam demo closes 3 Dec 2026; demo progress cannot be moved to the full game; thank-you gift = exclusive avatar, a title, 750 Coins; gift requires linking Cubic ID in the demo before it closes, then signing in to the full game on Steam with the same email; gift arrives in in-game mail after the demo closes; linking is optional |
| O5 | Official | Steam News — "Heatwave has started" | https://store.steampowered.com/news/app/3456950 (dated 28 Nov 2026) | New night, new boss "Big Hat" (the neon strip / coast); new Pixel Pass season live; Big Hat "Kingpin" granted with Premium; pass track characters PGA Agent "Vice Detective" with Assault Rifle "Flamingo", Bloki "Beach Bouncer" with Shotgun "Beach Patrol", and Fire Sword "Sunset Blade"; Pro exclusive Deagle "Vice Gold"; season badge and avatars for the new skins |
| O6 | Official | Steam News — "Pixel Gun 2 Demo: Balance Changes" | https://store.steampowered.com/news/app/3456950 (dated 18 Jun 2026) | Demo-era weapon classes and tuning: pistols, automatic weapons, melee, sniper, heavy sniper, minigun, machinegun, rocket, DMR, shotgun; light/heavy armor HP multipliers; Ability Cards and character bonuses can grant one-tap kills; abilities "Increase HP" and "Vampirism"; gadgets include Shuriken and Mine; character "Bloki" had an HP bonus. NOTE: this is a **June 2026 demo patch**; treat numbers as historical and subject to live-service change |
| O7 | Official | Steam News — "Pixel Gun 2 Demo Q&A" | https://store.steampowered.com/news/app/3456950 (dated 19 Jun 2026) | macOS support was being worked on (no Mac build at demo time); no separate mobile demo (mobile tested via test project "Bloxel Arena"); demo progress resets at launch; full release planned more maps/weapons/characters/abilities; "squads and private matches are planned for full release"; controller support planned for PC at full release together with Steam Deck; mobile controller support targeted "if not at launch, then in one of the next updates"; Cubic ID is a single profile across Pixel Gun 3D and Pixel Gun 2, intended to sync progress across devices |
| O8 | Official | Steam News — "Skins Are Coming to PG2" | https://store.steampowered.com/news/app/3456950 (dated 23 Jun 2026) | Skins are stated to be cosmetic ("not about giving players an advantage") and about style/expression/lore; players can customise character, weapons and profile; free weapon skin offered in PG2 Hub |
| O9 | Official | Pixel Gun 2 Hub (official web hub) | https://hub.pixelgun2.com | Official hub exists and links the PC store, mobile storefronts, social channels and support/refund policy (support.aghanim.com). Hub is a JS app; used only to confirm the official hub and its outbound links, no game-fact text was scraped from it |

## Independent / community sources

| # | Tier | Title | URL | What was taken |
|---|------|-------|-----|----------------|
| C1 | Community | Steam Community — Pixel Gun 2 user reviews (most recent, 28 Nov 2026) | https://steamcommunity.com/app/3456950/reviews/?browsefilter=mostrecent | Player-reported experience: high-tier lobbies dominated by explosives; mythic weapon with an elemental effect (poison/bleed/burn) described as near-lethal; "grindy"; campaign called boring/tedious; some report unstable gunplay and bot-heavy lobbies; one positive notes the destruction system is "kinda cool" and it runs fine; requests for PC aim assist and Steam achievements. All are player opinions, not official statements |
| C2 | Community | Steam Community — app hub (general) | https://steamcommunity.com/app/3456950/ | Confirms the live community hub; used as a lead only, no copy taken |

## Attempted but unusable (recorded for transparency; NO facts taken)

| Title | URL | Result |
|-------|-----|--------|
| Official support site | https://support.pixelgun2.com | Served a Cloudflare "Just a moment…" challenge; page body not retrievable on 2026-11-29. No facts taken. |
| namu.wiki — Pixel Gun 2 | https://namu.wiki/w/픽셀 건 2 | HTTP 403 Cloudflare challenge; not readable. No facts taken. |
| atwiki — Pixel Gun 2 | https://w.atwiki.jp/pixelgun2/ | HTTP 403 access-restricted page; not readable. No facts taken. |
| Steam appreviews JSON API | https://store.steampowered.com/appreviews/3456950?json=1 | Edge returned HTTP 302/000 repeatedly; review sample instead taken from the public steamcommunity.com reviews page (C1). |

## Access note
- appdetails/ISteamNews were fetched through `--resolve` to a working Steam edge IP because local DNS returns a dead address for the store/API hosts; the JSON was saved and parsed locally.
- Facts labelled **[Unconfirmed]** in the guides are things only implied (e.g. the exact "Team Fight" mode name, the Common→Mythic rarity ladder as a complete list, named map list) and are flagged rather than asserted.
