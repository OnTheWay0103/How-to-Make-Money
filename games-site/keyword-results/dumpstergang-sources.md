# DUMPSTER GANG — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-20**（除另注）。层级：**A 官方** / **B 社区** / **C 媒体**。
> 对应矩阵：`keyword-results/dumpstergang-matrix.md`（8 篇 P0 + 2 篇 P1 + `/tier-list` + `/faq`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 抓取备注：`store.steampowered.com` 与 `steamcommunity.com` 在本机系统 DNS 下超时；本次用 `dig @1.1.1.1` 拿 IP + `curl --resolve` —— `store.steampowered.com` = `23.207.194.103`、`steamcommunity.com` = `23.200.180.209`，全部 HTTP 200。`appreviews` JSON 端点全部 302 回商店首页，改用 Steam 社区评测网页 `steamcommunity.com/app/2870790/reviews/`（HTTP 200）抓取。`api.steampowered.com`（News / Achievements / AppDetails 备用）直连 HTTP 200。Xbox Wire 用 WebFetch 取得（curl 被 Cloudflare 403）。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam appdetails API（appid 2870790）
- URL：`https://store.steampowered.com/api/appdetails?appids=2870790&l=english&cc=us`
- 抓取日期：2026-12-20（HTTP 200，25 KB）
- 关键字段（原文）：
  - `name`: **Dumpster Gang**；`steam_appid`: **2870790**；`type`: game；`is_free`: false；`controller_support`: **full**。
  - `short_description`: "Play as a gang of mischievous raccoons in this chaotic co-op sandbox for 1-4 players. Complete ridiculous missions, steal everything you can carry, and outsmart a relentless Exterminator determined to throw your gang behind bars."
  - `detailed_description`（要点）："Live the raccoon dream. Knock over trash cans, steal shiny junk, raid snacks, commit tiny crimes, and unleash your inner menace." / "Sprint, climb walls, crawl through vents, and reach places only a raccoon could. Pick up, throw, steal, or smash nearly everything you find and turn every level into your own chaotic playground." / "Play solo or with friends. Work together to carry heavy loot, solve puzzles, and rescue captured teammates... but things never go according to plan. Betrayals, disasters, and hilarious accidents are all part of the job." / "Cause enough chaos and the Exterminator will hunt you down. Outsmart his traps, escape capture, and rescue your friends before your gang ends up behind bars." / "Return home after every mission to customize your raccoon, unlock hats with unique abilities, and decorate your hideout with every ridiculous item you've stolen."
  - `developers`: **["Coyote House Games"]**；`publishers`: **["Curve Games"]**。
  - `release_date`: `{"coming_soon":false,"date":"Dec 3, 2026"}`。
  - `price_overview`: `{"currency":"USD","initial":999,"final":999,"discount_percent":0,"final_formatted":"$9.99"}`（2026-12-20 已无折扣）。
  - `supported_languages`: **English, Simplified Chinese, French, Italian, German, Spanish - Spain, Japanese, Korean, Portuguese - Brazil, Russian**（10 种）。
  - `platforms`: windows **true**, mac false, linux false。
  - `genres`: Action / Casual / Indie / Simulation。
  - `categories`: Single-player(2), Multi-player(1), Co-op(9), **Online Co-op(38)**, Steam Achievements(22), **Full controller support(28)**, Custom Volume Controls(68), Stereo Sound(69), Steam Cloud(23), Family Sharing(62)。**无 Local Multi-Player / Shared/Split Screen、无 Cross-Platform Multiplayer、无 Steam Workshop 标签**。
  - `recommendations`: `total` **1845**。
  - `achievements`: `total` **27**；highlighted 10 条名称：Welcome to the Gang / Time to Clock In / A Rainy Robbery / Cut the Power / Working on the Farm / Campfire Capers / Back to School / Snow Day / Behind Enemy Lines / Belly of the Beast。
  - `pc_requirements.minimum`: "Requires a 64-bit processor and operating system" / Processor: **Intel Core i5-4670K (4 * 3400) AMD FX-8350 (4 * 4000)** / Memory: **8192 MB RAM** / Graphics: **GeForce GTX 1050 (2048 MB) Radeon RX 550 (4096 MB)** / DirectX: **Version 12**。
  - `pc_requirements.recommended`: 64-bit / **Intel Core i5-10600K (6 * 4100) AMD Ryzen 5 2600 (6 * 3400)** / **12288 MB RAM** / **GeForce GTX 1660 Ti (6144 MB) Radeon RX 5700 (8192 MB)** / **DirectX Version 12**。**无 Storage 字段**。
  - `website`: `https://playdumpstergang.com/`；`screenshots`: **9** 张；`movies`: **2** 个；`dlc`: 无返回。
  - `legal_notice`: "DUMPSTER GANG © 2026 Coyote House Games. All rights reserved. Developed by Coyote House Games. Published by Curve Games."

### O2：A 官方 — Steam 商店页 HTML
- URL：`https://store.steampowered.com/app/2870790/Dumpster_Gang/`
- 抓取日期：2026-12-20（HTTP 200，179 KB，`--resolve 23.207.194.103`）
- 关键字段（原文）：
  - 评测摘要：**"All Reviews: Very Positive (1,845) - 94% of the 1,845 user reviews for this game are positive."**
  - "Release Date: 3 Dec, 2026"；"Developer: Coyote House Games"；"Publisher: Curve Games"。
  - 标签：Multiplayer, Online Co-Op, Funny, Simulation, Physics, Co-op, Exploration, Adventure, Action, Loot, Sandbox, Character Customization, 3D, Cute, Casual, Platformer, Comedy, Colorful, Singleplayer, 3D Platformer。
  - Steam Deck：页面含 Verified 标记（`has Verified: true`，15 处 Steam Deck 提及），与 O3 12-15 公告一致。
  - "About This Game" 正文与 O1 `detailed_description` 一致。

### O3：A 官方 — Steam News API / 官方公告（14 条官方 + 3 条 PlayGround.ru 转载，2026-08-26 → 2026-12-18）
- URL：`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2870790&count=50&maxlength=0&format=json`
- 抓取日期：2026-12-20（HTTP 200；返回 17 条，其中 `feedname=steam_community_announcements` 14 条，作者 `curvedavid` / `Natalie_Curve`；另 3 条为 PlayGround.ru 转载俄语主机新闻，不计官方；**11-26 官方公告中未出现 11-26 之后的任何公告遗漏，最新为 12-18 v1.0.2.1**）
- 单条永久链接：`https://store.steampowered.com/news/app/2870790/view/<gid>`
- 公告清单（UTC 时间 / 标题 / gid）：
  1. **2026-08-26** 「Dumpster Gang is coming December 2026」（gid 1842212951297023）：Sam & Jake 自述开发者；"Grab up to four players or go solo as you play as mischievous raccoons"；首支预告；Discord。
  2. **2026-09-09** 「100,000 wishlists!!!」（gid 1843481262689892）：公布后约两周 Steam 愿望单 **100,000**；预告在 Gamescom 发布。
  3. **2026-10-12** 「Dumpster Gang DEMO releases October 19th!」（gid 1846018067940868）：免费 Demo 于 **Steam Next Fest（10-19 周一）** 上线；"the demo features online multiplayer for up to 4 players! But of course, it's super fun in single player too!"
  4. **2026-10-19** 「Dumpster Gang DEMO out now!!!」（gid 1846651706690146）：Demo 内容 — "Invade a suburban home. Ruin the garden, eat trash, make… coffee?!" / "Wreak havoc on a rural farm. Wondering whether you can milk cows or kidnap the chickens? That's weirdly specific but YES, YOU CAN." / "Sharpen your raccoon skills in the forest training grounds." / "Personalize your raccoon with a choice selection of dashing skins and evocative emotes from our cosmetic system."；正式版 **December 3rd**；Demo 免费；1–4 人。
  5. **2026-10-26** 「Dumpster Gang releases December 3rd!」（gid 1847286114045276）：Steam 2026-12-03 发售；愿望单 **200,000+**；"More maps, more content"。
  6. **2026-11-18** 「300,000 wishlists!」（gid 1849827110425394）：愿望单 **300,000**。
  7. **2026-11-26** 「Dumpster Gang releases in 1 WEEK!」（gid 1850460852986607）：1–4 人；"Climb walls, knock over everything, eat trash. There's even a dedicated button to bark whenever you like"；"Explore strange human environments like suburban homes, office buildings, high schools, forest campgrounds, and… the laundromat?!"；"Customize your raccoon with different colors, body types, hand-animated emotes, and even hats - from a Viking helmet to a traffic cone. **Each hat brings with it a special gameplay-enhancing ability**, so find your favorites"；"Return to base after every mission and decorate it with all the junk… uh, TREASURE you've stolen."
  8. **2026-12-01** 「400,000 wishlists! ALSO - price reveal?!」（gid 1850460853004502）：愿望单 **400,000**；Demo 仍可玩；**"the full game will be priced $9.99 USD/€9.99 EUR/£7.99 GBP with a limited time 15% discount for launch!"**；"a number of bundles at launch"。
  9. **2026-12-02** 「1 DAY TO GO!」（gid 1851095567569585）：愿望单 400,000+；明天发售。
  10. **2026-12-03** 「DUMPSTER GANG IS OUT NOW!」（gid 1851095567574320，18:00:45 UTC）：已发售；**15% 首发折扣**；"Commit tiny crimes with up to 4 friends"；"Outsmart a relentless Exterminator or FIGHT BACK"；"Customize your raccoon: goofy hats, body types, you name it!"；"Hoard stolen junk and build up your base of operations"；捆绑包合作游戏：Human Fall Flat / Escape the Backrooms / Goat Simulator 3 / YAPYAP / Super Battle Golf / Satisfactory。
  11. **2026-12-09 10:47 UTC** 「Patch Notes v1.0.1」（gid 1851729137109869）：见下「补丁全文」。
  12. **2026-12-15 18:00 UTC** 「Dumpster Gang is Steam Deck Verified!」（gid 1851729137134652）：**"Dumpster Gang is now officially Verified for Steam Deck!"**（Valve 绿标）；"Pick up the game by Dec 17th to snag a limited time 15% launch discount!"
  13. **2026-12-17 15:07 UTC** 「Patch Notes v1.0.2」（gid 1852363463730030）：见下。
  14. **2026-12-18 17:41 UTC** 「Patch Notes v1.0.2.1」（gid 1852363463738352）：全文仅 "**Fix to improve networking connections in some regions!** Sam & Jake"。

**官方补丁全文要点（O3，写作可直接引用）**

*Patch v1.0.1（2026-12-09）*
- The manager's portrait item should no longer clip through the floor when stepped on by the Exterminator
- Fixed a rare crash on some Windows 10 PCs without XBOX Game Bar
- The dog should no longer occasionally cause the raccoon to vanish when playing fetch
- Increased text size in settings menu and certain UI popups to improve Steam Deck experience
- Changed wording on **Jimothy body type unlock description** for better clarity
- Fixed spots where players could get out-of-bounds in "**The Front Spaces**" and "**Back to School**" missions
- Fixed an issue where a heavy co-op item could disappear if a raccoon holding the item leaves the mission
- Added additional collision checks to "**A Rainy Robbery**" and "**Time to Clock In**" missions to help fix large co-op items passing through the floor
- **Invite codes no longer fail if the copy paste contains a space character**
- Wooden stool collision fixed in "Back to School" mission (kitchen freezer)
- Added link to the official QQ group when Simplified Chinese language is active
- Added another TV in "A Rainy Robbery" mission
- Fixed text wrapping on bottom-center UI hints when in the burrow

*Patch v1.0.2（2026-12-17）*
- Fixed accepting a **Steam invite** while the game is closed occasionally failing with an unknown error in some regions
- **Invite code fixes**: should no longer stop you from using invite codes if you try to join a full lobby
- Updated online services SDK, may improve connections in some regions and network conditions
- The **crown hat** now stays on through certain explosions
- Raccoons carrying heavy items should no longer get stuck inside hollow walls and hidden gaps in "**Time to Clock In**", "**The Front Spaces**", "**Festive Felons**", and "**Cut the Power**"
- **Exterminator pathing fixes** on various maps
- Fixed several spots where players could get stuck on various maps
- Rejoining a mission no longer breaks one-way doors for that player on later missions
- Large stolen items now stay upright when moved with the edit tool; wall items like paintings hang on the wall
- The Bush, Leaf Pile, Chandelier, Fireplace, and DJ Booth decorations can now be selected and moved in edit mode
- **Adjusted rooster count in "Autumn Antics"**, moved rooster placements to be more evenly spread out
- **The dumpster shop prompt** now shows when another raccoon is in the way
- A lit campfire in the lobby now shows its fire for players who join after it was lit
- Resolution option fixes when switching to fullscreen
- Roll emote fixes: can no longer pick up items, float, or keep rolling after a knockout
- Spectating fixes; players can no longer move with the Items Journal open
- **The dog no longer shows its angry effects when it's friendly**
- Reduced size of the bush decoration mesh
- Small balance tweaks on various missions

*Patch v1.0.2.1（2026-12-18）*：Fix to improve networking connections in some regions!

### O4：A 官方 — 官网 playdumpstergang.com + Press Kit + Dev Blog
- URL：`https://playdumpstergang.com/`（HTTP 200，11.6 KB，2026-12-20 抓取）
  - "Available Now on PC!" / "Coming to Consoles March 2027!"
  - "Navigate detailed environments built for vertical traversal. Scale rooftops and turn everyday human infrastructure into your personal playground."
  - "Beware the Exterminator: You're public enemy number one. Avoid capture, dodge traps, and prove that the exterminator can't outsmart a master raccoon."
  - "Gather Around the Campfire: Every good heist starts with a plan and ends around the campfire. Unwind with your crew, share stolen snacks, and **roast marshmallows** after a hard night's forage."
  - "4 Player Co-Op Chaos: Play solo or team up in 4-player co-op. Work together with up to 3 friends to outsmart the exterminator, haul massive loot, and rule the streets."
  - 官方社交链接：Discord `https://discord.gg/dumpstergang`、Reddit `https://www.reddit.com/r/PlayDumpsterGang`、YouTube `@playdumpstergang`、X `@DumpsterGangHQ`、Bluesky、TikTok、Twitch、Instagram、Facebook；PS Store concept `https://store.playstation.com/en-us/concept/10021026`；Microsoft Store `https://www.microsoft.com/store/productid/9nt0wk0qg9p2`。
- Press Kit：`https://playdumpstergang.com/press-kit`（HTTP 200，2026-12-20）
  - Fact Sheet：**Developer: Coyote House Games** / **Publisher: Curve Games** / **Platforms: PC for Steam, Xbox/Xbox on PC, PlayStation 5, Nintendo Switch 2** / **Release Dates: PC December 3rd, 2026; Consoles March 2027** / **Price: $9.99 USD/€9.99 EUR/£7.99 GBP** / Website: playdumpstergang.com。
  - About the Developer："Coyote House is a new studio formed by two college friends united by a love of co-op gaming and raccoons. Sam has extensive experience in multiplayer games, shipped Midnight Ghost Hunt as game director, and worked in the VFX industry. Jake has entered the games industry after nearly a decade of working on animation projects for companies such as Marvel and Warner Music."
- Dev Blog 列表：`https://playdumpstergang.com/dev-blog`（HTTP 200，2026-12-20）；「Dumpster Gang Console Release Announced!」2026-10-28 全文 `https://playdumpstergang.com/dev-blog/console-release-announcement-10-28-2026`：
  - "🎮 **CONSOLES MARCH 2027** — Nintendo Switch 2 / Xbox Series X|S & Xbox Game Pass / PlayStation 5"
  - "💻 **PC DECEMBER 3, 2026** — Steam / Xbox on PC & PC Game Pass"
  - "Did you catch us during the Nintendo Indie World Showcase?"
  - 注：Dev Blog 列表里另有 2 条 `Lorem ipsum` 占位文章（News Post 2 / News Post 3），不要引用。

### O5：A 官方 — Xbox Wire 开发者专访（2026-12-18）
- URL：`https://news.xbox.com/en-us/2026/12/18/dumpster-gang-on-pc/`
- 标题："Dumpster Gang on PC: 'Trash Talking' With Creators of the Viral Raccoon Game"；作者 David Rattigan, Brand Marketing Executive, Curve Games；栏目 ID@XBOX；抓取日期 2026-12-20（curl 403 Cloudflare，WebFetch 成功）。
- 关键事实与原文引语：
  - "Available now for XBOX PC and with PC Game Pass."（文章未提 Xbox 主机版、未提 crossplay、未提手柄特性）
  - "the first release from their new studio Coyote House Games!"；开发者为 **Sam 与 Jake**。
  - Jake："We met back in college and worked on our thesis together, and we've stayed great friends ever since."
  - Sam："I was wrapping up my previous project, Midnight Ghost Hunt, when Jake and I caught up on a call"；"I immediately saw the potential in it. I proposed we should team up and make the ultimate raccoon game together!"
  - Jake："I actually made the original prototype back during Covid." 灵感来自 "a GIF of a raccoon stealing dog food and running away on its hind legs"；"What if they were stealing household appliances like toasters and TVs? That would be a fun game idea!"
  - Sam："Raccoons lend themselves really well to video games because they have these great built-in tropes" / "Everyone knows they steal stuff, have thumbs, and are basically little trash goblins."
  - 外观/帽子：Jake："I'm a sucker for the chunky red panda combination with the **jester hat that lets you do super-powered sprinting jumps**." Sam："The **umbrella hat** is probably my favorite hat – I love being able to jump off a high place and **glide down gracefully**." Sam："The blue panda would have to be my favorite skin."
  - 合作设计：Jake："From the beginning we wanted to make co-op front and center in the game."；Sam："I think a lot of the comedy and co-op appeal also comes from the physics." / "It's never not hilarious to see your friend get kicked by the Exterminator and go ragdolling across the map!"
  - 反击 Exterminator：Jake："Real raccoons can be pretty vicious sometimes, and we wanted to reflect that in the game." / "You can throw objects at the Exterminator, jump onto him and start biting and scratching him" / "set banana peel traps, and hit him in the shins with golf clubs."
  - 场景：Jake："Obviously you'll be robbing people's houses, but there's plenty of after-hours human establishments" — "schools, farms, and offices." / "We don't want to spoil too much, though – we'd prefer if you get to discover them yourselves!"
  - 基地与偷窃：Jake："everything you steal goes back to your home base permanently." / "if you steal 10 plastic flamingos, you now have 10 flamingos to use as decorations back at home!" / "It gets pretty chaotic pretty fast, especially once you start stealing animals like chickens and frogs."；Sam："you can unlock and place larger furniture and objects like **trampolines and pianos** by stealing specific items." / "you can make your home base as cozy or as ridiculous as you'd like!"

### O6：A 官方 — Steam 成就全局完成率 API + 成就统计页（27 个成就全表）
- URL：`https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=2870790`（HTTP 200，2026-12-20）+ `https://steamcommunity.com/stats/2870790/achievements`（HTTP 200，含成就官方名称/描述 JSON）
- 全部 27 个成就（api_name / 官方名 / 官方描述 / 全局完成率）：

| api_name | 名称 | 描述 | 完成率 |
|---|---|---|---:|
| beat_house_1 | Welcome to the Gang | Beat Welcome to the Gang. | 88.3% |
| beat_farm_1 | Working on the Farm | Beat Working on the Farm. | 80.3% |
| beat_school_1 | Back to School | Beat Back to School. | 78.3% |
| beat_office_1 | Time to Clock In | Beat Time to Clock In. | 68.9% |
| beat_house_2 | A Rainy Robbery | Beat A Rainy Robbery. | 56.5% |
| beat_farm_2 | Campfire Capers | Beat Campfire Capers. | 48.4% |
| beat_school_2 | Snow Day | Beat Snow Day. | 39.8% |
| beat_office_2 | Cut the Power | Beat Cut the Power. | 31.8% |
| beat_hideout_1 | Behind Enemy Lines | Beat Behind Enemy Lines. | 25.1% |
| beat_hideout_2 | Belly of the Beast | Beat Belly of the Beast. | 21.2% |
| perfect_house_1 | Welcome to the Gang - 100% | Complete every optional challenge in Welcome to the Gang. | 20.6% |
| perfect_farm_1 | Working on the Farm - 100% | Complete every optional challenge in Working on the Farm. | 14.2% |
| perfect_school_1 | Back to School - 100% | Complete every optional challenge in Back to School. | 10.4% |
| perfect_office_1 | Time to Clock In - 100% | Complete every optional challenge in Time to Clock In. | 8.2% |
| perfect_house_2 | A Rainy Robbery - 100% | Complete every optional challenge in A Rainy Robbery. | 7.8% |
| perfect_farm_2 | Campfire Capers - 100% | Complete every optional challenge in Campfire Capers. | 5.5% |
| perfect_school_2 | Snow Day - 100% | Complete every optional challenge in Snow Day. | 4.8% |
| perfect_office_2 | Cut the Power - 100% | Complete every optional challenge in Cut the Power. | 4.0% |
| perfect_hideout_1 | Behind Enemy Lines - 100% | Complete every optional challenge in Behind Enemy Lines. | 3.4% |
| perfect_hideout_2 | Belly of the Beast - 100% | Complete every optional challenge in Belly of the Beast. | 2.8% |
| all_hats | Every Hat | Unlock every hat. | 2.8% |
| all_skins | Every Coat | Unlock every raccoon coat. | 3.6% |
| all_emotes | Every Emote | Unlock every emote. | 3.0% |
| all_bonus | Every Bonus Mission | Beat every bonus mission. | 7.0% |
| steal_10_unique | 10 Unique Items | Steal 10 different items. | 65.8% |
| steal_50_unique | 50 Unique Items | Steal 50 different items. | 9.4% |
| crown_master | You (Didn't) Drop This, King（hidden） | Beat all 10 main missions without ever losing the crown. | 0.3% |

- 官方确认要点：**10 个主线任务**（10 个 beat_* + crown_master 描述 "Beat all 10 main missions"）；每关有 optional challenges（10 个 perfect_* "Complete every optional challenge in …"）；存在 bonus missions（all_bonus）；存在帽子/外套/emote 外观收集（all_hats / all_skins / all_emotes）；存在 crown（crown_master）。

### O7：A 官方 — Steam 讨论区开发者置顶帖「Troubleshooting/Common Issues!」
- URL：`https://steamcommunity.com/app/2870790/discussions/0/567052848806960463/`
- 作者：**[developer] Skedog**；发布 2026-12-03 20:09 PST；最后编辑 2026-12-09 06:01 PST；0 回复（置顶）；抓取日期 2026-12-20。
- 原文要点：
  - "Unable to join ANY lobby (invite codes AND Steam friend invites don't work)/"Online Services Limited"": ① "Ensure your system clock is set correctly/syncing correctly. Go to your "Date and Time" settings in windows, and make sure "Set time automatically" is turned on!" ② "Update your Steam client itself, go to Steam's website and download Steam again, which will force Steam to update".
  - "Game opens for a few seconds and then closes": Verify game files on Steam; reinstall/update Steam; "Ensure you don't have a file called steam.cfg in your Steam install folder (C:\Program Files (x86)\Steam), or anything added to your Steam shortcut like -noverifyfiles or -nobootstrapupdate".
  - "Failed to start process for this game: "An Application Control policy has blocked this file"": "This is due to your Windows Security settings. Windows Security > App & browser control > Smart App Control settings could fix it, depending on how your PC is configured!"
  - 反馈渠道：`https://discord.gg/dumpstergang`

### O8：A 官方 — Steam Demo appdetails（appid 4895870）
- URL：`https://store.steampowered.com/api/appdetails?appids=4895870&l=english&cc=us`
- 抓取日期：2026-12-20（HTTP 200，23 KB）
- 关键字段：
  - `name`: **Dumpster Gang Demo**；`steam_appid`: **4895870**；`type`: **demo**；`release_date`: `{"coming_soon":false,"date":"Oct 19, 2026"}`；`developers`: Coyote House Games；`publishers`: Curve Games；无 `price_overview`（免费）。
  - `categories`: Single-player(2), Multi-player(1), Co-op(9), Online Co-op(38), **Game demo(10)**, Full controller support(28)。
  - `detailed_description`（要点）："In this tantalizing sneak preview of Dumpster Gang, prepare for FULL RACCOON IMMERSION as you grab up to 3 friends (or go solo) in a chaotic co-op sandbox game where rowdy raccoons take on the human world in daring nighttime heists."；"Chaos guaranteed for 1-4 players."；"Invade a suburban home. Ruin the garden, eat trash, make… coffee?!"；"Wreak havoc on a rural farm. Wondering whether you can milk cows or kidnap the chickens? That's weirdly specific but YES, YOU CAN."；"Sharpen your raccoon skills in the forest training grounds."；"Personalize your raccoon with a choice selection of dashing skins and evocative emotes from our cosmetic system."

---

## 社区 / 媒体源（B/C 级）

### C1：B 社区 — Steam 讨论区玩家帖（2026-10-19 → 2026-12-19）
- 根 URL：`https://steamcommunity.com/app/2870790/discussions/`
- 两个版块：**General Discussions**（`discussions/0/`，3 页 45 帖）与 **Demo Feedback and Bug Reports**（`discussions/1/`，3 页 45 帖）。抓取日期 2026-12-20（`--resolve steamcommunity.com:443:23.200.180.209`；帖内回复由 JS 加载未抓到，以下为 OP 正文原文）。
- 关键帖（URL / 作者 / 时间 / 原文）：

| 主题 | URL | 作者 | 时间（Steam 页面显示 PST） | 原文摘录 |
|---|---|---|---|---|
| Fatal error. | https://steamcommunity.com/app/2870790/discussions/0/567052848807011300/ | Invictum Zekken | 2026-12-04 10:18 | "Game doesn't work. Win10. Latest Steam version. Visual C++ updated. Nvidia drivers updated. Overlays off. Demo works fine. Fix please. I wanted to play with friends, but ended up spending an hour just trying to get the game to launch."（23 回复） |
| Multiplayer works in the Demo but not in the Full Version :< | https://steamcommunity.com/app/2870790/discussions/0/567052848807034308/ | che2wica | 2026-12-04 15:21 | "Both of us can play together in the demo without any problems, but in the full version neither of us can join the other's lobby. The host stays in the game, while the joining player loads for a while and then gets sent back to the main menu without any error message." |
| Coop mode not available | https://steamcommunity.com/app/2870790/discussions/0/567053171230254391/ | Shake it Baby | 2026-12-05 06:56 | "When I try to pick Coop mode in game menu -> it says 'no connection to the services'" |
| 无法联机成功 | https://steamcommunity.com/app/2870790/discussions/0/743820496266735955/ | 76561198614263964 | 2026-12-18 05:35 | "联机一直失败，demo版明明还挺成功的"（英文意：online play keeps failing, demo worked fine） |
| AI = Annoying Idiot (exterminator) | https://steamcommunity.com/app/2870790/discussions/0/652621963509978268/ | Myoz | 2026-12-10 12:04 | "The exterminator is just annoying. Yes, this is one of the purpose of the game - but compared with Trash Day it's not so much fun. The exterminator block the free roam about 50-70%. And he is mostly exactly where you are... So you're hiding most of the time and have only a few seconds to do something." |
| Much fun, Exterminator a bit frustrating | https://steamcommunity.com/app/2870790/discussions/1/567050417882790539/ | Tiny Riiiick | 2026-11-07 15:59 | "I had some issues with Exterminator, it feels like he has been dialed up to 11... you barely have any time before the Exterminator arrives. And as soon as he arrives, it feels like you have a couple of seconds" |
| Second Exterminator - Suggestion | https://steamcommunity.com/app/2870790/discussions/0/562549882736424276/ | MrShersh | 2026-12-09 10:52 | "the game doesn't offer much of a challenge when playing with 3 or more players. Having a second Exterminator (maybe girl companion?) on the map would add some extra challenge for bigger groups" |
| Question about decorating the base | https://steamcommunity.com/app/2870790/discussions/0/652621963510205583/ | snflanigan44 | 2026-12-12 20:17 | "I can't figure out how to orient items lying flat to stand upright? Is there a way to do this and I'm just not figuring it out? All i've been able to do is rotate and raise/lower items." |
| Item Placement in Base | https://steamcommunity.com/app/2870790/discussions/0/561424617165562663/ | jessjs120 | 2026-12-15 17:45 | "It would be so nice if there was an option to rotate items 360 degrees. There are a lot of items that can't be placed in the base because they can only be horizontal." |
| item placement | https://steamcommunity.com/app/2870790/discussions/0/652622418750232740/ | KillianBones | 2026-12-14 20:34 | "is there a way to place raided items after they are in the burrow? maybe a future update?" |
| How can we save game in singleplayer? | https://steamcommunity.com/app/2870790/discussions/0/561424617165634258/ | Zavialdo | 2026-12-16 12:55 | "How can i do that? I can't find any option for it. If we quit game sooner, we loose everything then. Or maybe not?" |
| Split screen local co-op please! | https://steamcommunity.com/app/2870790/discussions/0/567052848806938280/ | el2barto | 2026-12-03 13:21 | "This would be so much fun played together in the same couch, and I want to play with my son! Please consider!" |
| Bad co-op connections | https://steamcommunity.com/app/2870790/discussions/1/567052724594618459/ | Not Trevor | 2026-12-01 01:44 | "The game seems to be fine for whoever is hosting, other plays glitch, rubber band, lose voice chat audio, lag horribly. Tried switching who was hosting..." |
| "Online Services Limited, Check your Internet Connection"? | https://steamcommunity.com/app/2870790/discussions/1/564797030489283363/ | [Epsi] | 2026-10-19 16:39 | "one of our players can't seem to connect, despite being in the same room and having the same game installed."（Demo 期） |
| This game studder for anyone else? | https://steamcommunity.com/app/2870790/discussions/1/652622279516173820/ | Stolen1st | 2026-12-13 19:16 | "I just bought the game and far exceed the min req... Studders really badly, it's unplayable. 9950x3d 5090 4tb ssd 64gb ram" |
| crown level completion bug in co-op | https://steamcommunity.com/app/2870790/discussions/1/652621963509896397/ | ◥▶xApolo ◀◤ | 2026-12-09 15:46 | "Starting at Snow Day, beaten crown levels dont count for me anymore but only for my co-op... So the last Achievement isnt obtainable for me." |
| Operation Jimothy missing the key or ??? | https://steamcommunity.com/app/2870790/discussions/0/743820496266814237/ | MouseTrapp | 2026-12-19 00:40 | "The blue key dropped when I took out joe but i cannot find the orange key for the life of me! I thought maybe it would drop from john..." |
| Locked Room in Bonus Level: Autumnal Antics | https://steamcommunity.com/app/2870790/discussions/0/652621963510012302/ | Aru | 2026-12-10 22:11 | "My friend and I busted into the locked room in the Autumnal Antics bonus level... two keys on the wall. We spent the next 40 minutes or so looking around too see if there was anything to unlock and could find nothing." |
| Item Journal stuck at 294/299 | https://steamcommunity.com/app/2870790/discussions/0/743820496266742129/ | ≺≼DiggeR≽≻ | 2026-12-18 06:55 | "Has anyone managed to collect all 299 items in Items Journal?... missing Guitar Case... Tennis Racket... and Tool Cabinet (found three but none could be interacted with in both solo or 2 player co-op)." |
| Does the captain's hat even do anything? | https://steamcommunity.com/app/2870790/discussions/0/652622418750230710/ | Proboscis | 2026-12-14 20:00 | "I couldn't notice a difference when I was barking at friends with it on. Didn't seem to function at all." |
| Serious oversight | https://steamcommunity.com/app/2870790/discussions/1/567053171230314422/ | Talon | 2026-12-05 23:22 | "mission critical items to just disappear from the map and not respawn or be unretrievable... if you're in multiplayer the host is the only one who can initiate a mission abort so you're essentially softlocked." |
| [Time to Clock In] Progression soft locked. | https://steamcommunity.com/app/2870790/discussions/1/562549882736367078/ | The Silent Type | 2026-12-08 21:18 | "couldn't find another key to unlock the cafeteria after unlocking the Manager's office..." |
| Feedback | https://steamcommunity.com/app/2870790/discussions/1/567053171230478497/ | zypressq | 2026-12-07 19:41 | "Some of us have been kicked out of the map by the exterminator... Bigger items glitching through the floor is also a problem... Hopes and wishes: - It would be nice to be able to put stuff in storage... - 6-8 multiplayer" |
| Love this game so far - feedback on demo | https://steamcommunity.com/app/2870790/discussions/1/567052214089239898/ | Just A Random Cat Girl | 2026-11-26 22:53 | "Finding the objects you need can be really difficult. I had to Google where to find the key for the barn at the farm. And then when I found the key, I accidentally ran over my burrow and it swallowed the key, so I was unable to complete the mission..." |
| AI? | https://steamcommunity.com/app/2870790/discussions/0/743820496266808322/ | GirlonFire | 2026-12-18 22:48 | "I would love to support your game as it looks fun as hell. However, in this day and age I must ask the unfortunate question to what extent does AI influence this game?" |
| Crashing on Linux | https://steamcommunity.com/app/2870790/discussions/0/652621963510210337/ | loof | 2026-12-12 21:35 | "Game worked fine two days ago but today I'm unable to launch the game in Ubuntu" |
| Voice chat issues | https://steamcommunity.com/app/2870790/discussions/0/652622418750232762/ | crash24689 | 2026-12-14 20:35 | "after a couple of rounds the voice chat no longer worked in the base camp. When in a level it was still working fine though." |
| snow day fire alarms missing | https://steamcommunity.com/app/2870790/discussions/0/743820496266683043/ | Red_Stag_07 | 2026-12-17 14:38 | "i could not complete mission because the was only one fire alarm in the whole school I triple checked everywhere." |
| Player Exterminator, Custom Maps, Local Co-Op | https://steamcommunity.com/app/2870790/discussions/1/567052848806871652/ | Blep | 2026-12-02 20:08 | "a game mode where one of the players is the exterminator... some sort of workshop maps or custom missions... Local split screen co-op for the main story missions would be a lot of fun..." |
| [BUG] Heavy objects can be carried solo by repeatedly clicking | https://steamcommunity.com/app/2870790/discussions/0/652622279516187612/ | Spellindger | 2026-12-14 00:01 | "If you repeatedly press and release the left mouse button while moving forward, the object slowly shifts towards you... it kind of defeats the purpose of the co-op mechanic." |
| Game Error since Update | https://steamcommunity.com/app/2870790/discussions/1/562549882736415675/ | Caizananr | 2026-12-09 09:11 | "Since the update today I am no longer able to play the game. I am receiving error code An application control policy has blocked this file." |
| 其他标题（未逐帖抓取） | board 列表 | — | 2026-12-10 → 12-19 | `Second Exterminator - Suggestion`、`Question about decorating the base`、`Game Error since Update`、`crown level completion bug in co-op`、`Audio Glitch With Controller Joystick`、`can't interact with Tool cabinet`、`Frog glitched inside/behind locker`、`Missing items from item journal`、`Behind Enemy Lines: Mouse traps not being placed`、`Exterminator keeps walking over the Van hood`、`PC powers off completely during gameplay on RX 6900 XT`、`Game and PC crashes`、`AMD FreeSync`、`skin ideas`、`put SOME items away??`、`Does the captain's hat even do anything?`、`Voice chat issues`、`Multiplayer works in the Demo but not in the Full Version :<`、`Crashing on Linux`、`Game Error since Update` 等 |

### C2：B 社区 — Steam 用户评测
- URL：`https://steamcommunity.com/app/2870790/reviews/?browsefilter=toprated&p=1` 与 `?browsefilter=mostrecent&p=1`（HTTP 200，2026-12-20 抓取；每页 10 条，翻页为 AJAX 未取更多；另见 O2 商店摘要 1,845 条 94% Very Positive）
- 关键评测（作者 / 游戏时长 / 日期 / 赞数 / 链接 / 原文）：
  - **Feena**（15.4 hrs，2026-12-18，31 helpful，https://steamcommunity.com/profiles/76561198071375554/recommended/2870790/）："There are **10 main missions** with various tasks and extra challenges; each mission has a different difficulty, and I've noticed that the more players there are, the tougher the challenge gets. After you beat the game, **bonus missions are added**, and they are extremely challenging; I almost rage-quit a couple of times because of how smart and fast the Extraminator has become. ... When you finish each challenge and extra task, you'll earn **shinies**, which you can exchange with another raccoon in your base. They'll **dumpster dive**, and you'll randomly earn a cosmetic, either a hat that gives you a different boost, a body shape, coat color and pattern, or a cute emote. When you dive **6 times**, you'll earn a **free voucher** that lets you unlock any cosmetic of your choice. ... whatever you bring with you to your base will stay there forever... You can also exchange those for furniture and start decorating your place."
  - **Raccosmo狸星**（79.6 hrs，2026-12-03，60 helpful，https://steamcommunity.com/id/Raccosmo/recommended/2870790/）："The content is rich and engaging, but playing solo can be a bit challenging at times. I hope there could be a public room or **matchmaking system** where players can team up with others to complete missions together. Also, some quest items and interactive objects are difficult to interact with. It often takes several attempts and a lot of repositioning before the 'E' interaction prompt finally appears."
  - **WarlockEngineer**（14.1 hrs，2026-12-04，34 helpful）："**No matchmaking/ability to play with randoms yet**, so I've only played solo but I really like it. Some things are clunky but the core of the game is very fun, I like the silly objectives, **the hats, defending myself from the exterminator**, it is all enjoyable."
  - **Zē Sēthis**（12.9 hrs，2026-12-04，58 helpful）："... intuitive controls, great sound design, jump in and play type gameplay, incredibly well optimized. For long term, **PLEASE add Workshop support! Mods would extend this game's life and potential exponentially!**"
  - **Kasybara**（18.9 hrs，2026-12-14，63 helpful）："The sheer amount of chaos that unfolds when you're trying to work together, steal ♥♥♥♥, complete objectives and not get caught is ♥♥♥♥♥♥♥ hilarious... I also love that the **additional challenges give you a reason to go back and replay levels**."
  - **Beardyn**（12.4 hrs，2026-12-03，81 helpful）："Ocean's Eleven, but it's four raccoons and the vault is a dumpster. 10/10, would resist pest control again, and again..."
  - **JusSomeSammy**（2.7 hrs，2026-12-07，188 helpful）："See raccoons, get game, play as raccoon in raccoon game, love raccoon, love game."
  - **Dark Walmart**（4.5 hrs，2026-12-03，82 helpful）："This game really makes you feeeel like a racoon. 9.8/10, very immersive experience."
  - **{kck} her3tic**（4.6 hrs，2026-12-08，64 helpful）："Perfect game to play with my 7yo daughter. Easily worth both copies I had to buy. Hopefully they add more content."
  - **Shaving Cream**（7.4 hrs，2026-12-03，37 helpful）："The wife and i played the demo of this game before release and we COULD NOT WAIT for release day... It's super well made, **little to no bugs**..."
  - **Nebbie**（11.0 hrs，2026-12-19）："This game is an absolute blast alongside my friends... there are **bonus objectives that make a second go around a blast**, and there's of great amount of cosmetics and tools that are a delight to use."
  - **-HanaShy-**（18.4 hrs，2026-12-19）："Nice game to play with friend or play solo. It gonna be **better if add more new map and item**. I can't wait to see more update and new content."
  - **Wet Dog Smell**（2.6 hrs，2026-12-19）："Don't buy into it expecting some pinnacle of gameplay, for the price tag it's perfectly worth it. You can go around causing mayhem as a little trashpanda..."
  - **CallMeToy**（9.0 hrs，2026-12-19）："This game is a blast! Hilarious to play with friends or Solo. The levels get harder, which is awesome!"

### C3：B 社区 — 第三方 Wiki `dumpstergang.wiki`
- URL：`https://dumpstergang.wiki/`（HTTP 200，262 KB，2026-12-20 抓取；serp-verdicts 记 67 URL 厚站）
- 仅作**覆盖范围 awareness / 交叉核对**，**不引用其正文**。标题 "Dumpster Gang Wiki - Release Date, Co-op Guides & Raccoon Heists"。
- 已见页面路径：`/guide/dumpster-gang-beginner-guide`, `/guide/dumpster-gang-solo-guide`, `/coop/dumpster-gang-crossplay`（写 "Not confirmed yet"）, `/coop/dumpster-gang-couch-coop`, `/coop/dumpster-gang-local-coop`, `/coop/dumpster-gang-split-screen`, `/missions/dumpster-gang-exterminator-guide`, `/missions/dumpster-gang-stealth-guide`, `/missions/dumpster-gang-rescue-teammates-guide`, `/raccoons/dumpster-gang-hats-guide`, `/raccoons/dumpster-gang-hideout-guide`, `/platforms/dumpster-gang-switch`, `/platforms/dumpster-gang-ps5`, `/price/dumpster-gang-game-pass`, `/release/dumpster-gang-demo` 等。
- 页面自称 Console 3 月 2027、PC 12 月 3 日、PC Game Pass day one、Steam PC / Xbox on PC；这些与官方一致；其 crossplay 仍标未确认，与我们的 [Unconfirmed] 口径一致。

### C4：B 社区 — 第三方 Wiki `dumpstergangs.wiki`
- URL：`https://dumpstergangs.wiki/`（HTTP 200，62 KB，2026-12-20 抓取；serp-verdicts 记 22 英文 URL 厚站）
- 仅作 awareness；标题 "Dumpster Gang Wiki: Co-op · Demo · Guides (Nov 2026)"（最后更新 11 月，**早于发售**，部分信息过时，如 system-requirements 写 Steam Deck unverified — 官方 12-15 已 Verified）。
- 已见页面路径：`/guides/getting-started/`, `/guides/demo-walkthrough/`, `/guides/solo-guide/`, `/guides/coop-guide/`, `/guides/escape-exterminator/`, `/guides/hideout-and-hats/`, `/guides/how-to-invite-friends/`, `/guides/tips-and-tricks/`, `/tools/controls/`, `/tools/system-requirements/`, `/tier-list/`, `/updates/release-date/`, `/updates/demo/`, `/updates/game-pass/`。

### C5：B 社区 — `wikily.gg` 的 Dumpster Gang hub（仅搜索索引可见）
- URL：`https://wikily.gg/zh-cn/dumpster-gang`（页面在 serp-verdicts 探测中 403 不可读；未直读）
- 搜索索引显示它有 hats / unlocks / coats-and-emotes / achievements / completion-tracker 等页。仅作 awareness；正文不引用。

### C6：C 社区/第三方攻略站（低可信度，内容互相冲突，**不作为事实来源直接引用**）
- 搜索摘要中出现大量 12 月新建攻略站，内容高度 AI 生成/互相矛盾，仅可用于 awareness：
  - whisperofthehouse.com/dumpster-gang（hats / missions / 每关 walkthrough）
  - checkpointguides.com/dumpster-gang-hats/（"All 26 Hat Abilities and Best Picks"）
  - gamesstarter.com/dumpster-gang-...（characters guide / mission guide / steam deck）
  - gamesomg.com/dumpster-gang-items/、dumpster-gang-map/（unlocks / map）
  - ninewiki.com、ggguides.com、intoindiegames.com、showgamer.com、9to5gaming.com、prodigygamers.com、tposegaming.com、grindnstrat.com、neonlightsmedia.com、gametips.io
- 常见**未官方验证**说法（写作时一律标 `[Community-reported, 未官方复核]`）：
  - 26 顶帽子 = 25 顶 Dumpster Dive + Royal Crown；每帽具体效果表（Detective 隔墙标 Exterminator、Viking 秒投、Sailor 加速搬运等）
  - 45 Shinies 总量、1 Shiny/首次通关+每挑战、6 stamps→Golden Voucher、52 cosmetics（25 hats + 11 coats + 16 emotes）
  - 帽子在关卡里捡到可暂穿、需 Dive/Voucher 才永久解锁；被击倒会掉帽子
  - 5 个 bonus missions（Autumn Antics、Festive Felons、Prom Night Panic 等）；10 主线顺序（Welcome to the Gang → Time to Clock In → A Rainy Robbery → Cut the Power → Working on the Farm → Campfire Capers → Back to School → Snow Day → Behind Enemy Lines → Belly of the Beast）
  - Jimothy 解锁步骤（Behind Enemy Lines：洗衣房洗衣机金钥匙 → 总部地下室黄色挂锁白门 → 纸箱储藏室通风口 → 与 Jimothy 对话选 "I'll see you back home, new friend!" → 回营地再对话 → cosmetics stand 第 4 个 body 槽）
  - 各关目标细节：Mission 1 basketball hoop；Working on the Farm horseshoes（4 个不同马蹄铁扔进目标）；Campfire Capers 用 bean can/corn/marshmallow 喂狗、烤棉花糖（basement 棉花糖袋 + gas lighter + 柴火）；Festive Felons 偷 Santa's hat（等 Exterminator 掉的时机）
  - "rodeo ride" = 骑在 Exterminator 背上，Cowboy Hat 减半体力消耗
  - 键位（WASD/Space/Shift/Ctrl/E/G/LMB/RMB/Q 等）、系统需求 "storage ~3.3 GB"（Microsoft Store 口径）
- **`dumpster gang how to make apple cider`：在所有搜索、官网、Steam 公告/讨论/评测、第三方站点中均未找到任何对应内容 → 写稿必须标 [Unconfirmed] / 未找到来源，不得编造步骤。**

### C7：C 媒体 — 发售与口碑报道
- Gamemeca（2026-12-07）「[Today's steam] Co-op raccoon chaos, Dumpster Gang earns Very Positive reviews」：`https://www.gamemeca.com/en/view.php?gid=1785023`（WebSearch 摘要：当时 724 条 95% 好评 Overwhelmingly Positive）。
- Notebookcheck（2026-12-04）「GTA with raccoons: New sandbox game launches with 99% positive reviews on Steam」：`https://www.notebookcheck.net/GTA-with-raccoons-New-sandbox-game-launches-with-99-positive-reviews-on-Steam.1467892.0.html`（WebSearch 摘要：首发 130+ 评测 99% 好评）。
- TheBigBois「Dumpster Gang Is Out Now on Steam, Xbox PC and PC Game Pass, With Consoles Coming in March 2027」：`https://thebigbois.com/news/dumpster-gang-out-now-pc-game-pass/`（WebSearch 摘要）。
- WindowsForum「Dumpster Gang on PC Game Pass: Co-op Raccoon Raids and March 2027 Console Plans」：`https://windowsforum.com/news/dumpster-gang-on-pc-game-pass-co-op-raccoon-raids-and-march-2027-console-plans.457640/`（WebSearch 摘要）。
- CDKeyPrices「Dumpster Gang: Dev Interview & PC Game Pass」：`https://cdkeyprices.com/news/dumpster-gang-devs-reveal-how-a-raccoon-gif-became-a-hit-pc-co-op`（WebSearch 摘要；转载 O5）。
- **可信度说明**：这些媒体多为聚合/二手转述，除 Gamemeca / Notebookcheck 外权威性有限；核心事实一律回 O1–O8 复核。

### C8：B 社区 — Reddit `r/PlayDumpsterGang`
- URL：`https://www.reddit.com/r/PlayDumpsterGang/`（官网 O4 列出的官方社区；2026-12-20 直接访问 `hot.json` 被 Reddit 403 Blocked，未能读取帖子内容）
- 状态：**未抓到具体帖子**；本素材文档不引用任何 Reddit 原话。WebSearch 亦未返回该 subreddit 的具体帖子。

### C9：C 第三方 — Steam 在线数据追踪（非官方）
- SteamDB `https://steamdb.info/app/2870790/charts/` / steamplayerstats / VaporLens（WebSearch 摘要：峰值约 12,216–12,659 CCU，2026-12-06 前后；不同站口径不一）
- 状态：**未直接抓取数字验证**，写作中标 `[Unconfirmed, third-party]`；官方 Steam API 不提供并发人数。

### C10：A 官方（对比对象 Trash Day 自己的官方源）— Steam appdetails（appid 3314580）
- URL：`https://store.steampowered.com/api/appdetails?appids=3314580&l=english&cc=us`
- 抓取日期：2026-12-20（HTTP 200）
- 关键字段：`name`: **Trash Day**；`developers`/`publishers`: **Off by One Games**；`release_date`: **Oct 13, 2026**；`price_overview`: initial 799, final 639, discount 20%（$7.99 / $6.39）；`short_description`: "Team up with your raccoon squad in this physics-based co-op adventure for up to 6 players. Scavenge trash, fill your stolen wagon, and haul it to Raccoon Paradise. Live your best raccoon life."；`categories`: Single-player, Multi-player, Co-op, Online Co-op, Steam Achievements, Steam Cloud, Family Sharing 等（注：Trash Day 也没有 Local Co-op 分类）；`recommendations.total`: **1412**。

---

## 每页素材源映射（≥2 独立来源 + ≥1 官方）

| 页面 | 官方源（≥1） | 社区/媒体源（≥1） | 独立源数 |
|---|---|---|---:|
| release-date-platforms | O1, O3, O4, O5 | C1, C7 | 6 |
| demo-guide | O3, O8 | C1, C3 | 4 |
| pc-requirements-steam-deck | O1, O2, O3 | C1, C9 | 5 |
| beginner-guide | O1, O3, O5 | C1, C2 | 5 |
| multiplayer-crossplay | O1, O3, O4, O7 | C1, C2 | 6 |
| missions-walkthrough | O1, O3, O4, O6 | C1, C2, C6 | 7 |
| hats-and-unlocks | O1, O3, O5, O6 | C1, C2, C3, C6 | 8 |
| exterminator-guide | O1, O3, O5, O6 | C1, C2, C6 | 7 |
| `/faq` | O1, O2, O3, O4, O5, O6, O7, O8 | C1, C2, C8, C9 | 10+ |
| `/tier-list` | O1, O3, O5, O6 | C1, C2 | 6 |
| dumpster-gang-vs-trash-day（P1） | O1, C10 | C1, C7 | 4 |
| updates-patch-notes（P1） | O3, O4 | C1 | 3 |

---

## 事实缺口清单（[Unconfirmed]）

| 项 | 状态 | 说明 |
|---|---|---|
| Steam ↔ PC Game Pass 交叉联机 | **[Unconfirmed]** | O1 Steam 分类无 Cross-Platform Multiplayer；O3/O4/O5 均未提；第三方 xpjournal 称开发者 12-03 在论坛确认，但未找到原帖；其他第三方站点多写未确认。写作只能写「官方未确认；可用游戏内 invite code 尝试」 |
| 主机跨平台联机（PS5 / Xbox Series / Switch 2） | **[Unconfirmed]** | 主机 2027-03 才发售；官方未提 |
| 本地分屏 / 同屏合作 | **官方商店未列 Local Multi-Player / Shared/Split Screen** | Steam 只列 Online Co-op；可写「Steam 页面只列在线合作，未列本地/分屏」；社区在请求 split screen（C1） |
| 匹配 / 随机野排（matchmaking） | **无官方功能**（社区评测与讨论多次称没有） | 只可 Steam 好友邀请或 invite code；官方未宣布匹配 |
| Mod / Steam Workshop / 更多玩家 | **[Unconfirmed]** | Steam 分类无 Workshop；社区评测请求 Workshop；projectmods.io 的 "More Players"（4–10）未证实、疑自动生成 |
| 帽子完整名单与数量（第三方称 26 顶：25+Royal Crown） | **[Unconfirmed]** | 官方仅点名 Viking helmet、traffic cone（O3 11-26）、jester hat、umbrella hat（O5）、crown hat（O3 v1.0.2 + O6）；具体 26 顶表全部来自低可信第三方 |
| 各帽子具体能力数值 | **[Unconfirmed]** | 官方只说 "Each hat brings with it a special gameplay-enhancing ability"；除 jester（super-powered sprinting jumps）、umbrella（glide）外均为第三方 |
| 货币名 "Shinies"、Dumpster Dive、6 次换 Voucher、45 Shinies、52 cosmetics | **Community-reported** | 官方只确认存在 dumpster shop（O3 v1.0.2 "The dumpster shop prompt"）；Shinies/Dive/Voucher 来自 Steam 评测 Feena 与第三方 |
| Jimothy 解锁具体步骤 | **Community-reported** | 官方确认 Jimothy 是 body type（O3 v1.0.1 "Jimothy body type unlock description"）；步骤（Behind Enemy Lines / 洗衣房金钥匙 / 黄色挂锁门 / 通风口）仅第三方 + 讨论帖 "Operation Jimothy missing the key or ???" 暗示双钥匙 |
| Santa's hat / Festive Felons 目标 | **部分** | "Festive Felons" 是官方任务名（O3 v1.0.2）；"steal Santa's hat" 仅第三方；官方未提 |
| `how to make apple cider` | **[Unconfirmed] / 无来源** | 官方与第三方均未找到任何 apple cider 内容；不得编造 |
| `how to rodeo ride` | **Community-reported** | 第三方称指骑 Exterminator 背、Cowboy Hat 减半体力；官方无 "rodeo" 字样 |
| guard dog 喂食/安抚步骤 | **Community-reported** | 官方确认狗可 friendly（O3 v1.0.2）、有 fetch 行为（O3 v1.0.1）；喂什么（bean can/corn/marshmallow）仅第三方且互相不同 |
| 10 个主线具体解锁顺序 | **Community-reported** | 官方成就名/百分比确定 10 个任务；顺序按第三方与 internal_key 推断 |
| Bonus mission 数量（第三方称 5 个）与全部名称 | **部分** | 官方点名 Autumn Antics、Festive Felons、The Front Spaces（公告称 mission），achievement "Every Bonus Mission"；完整清单未公布 |
| "The Front Spaces" 是主线还是 hub/大厅 | **[Unconfirmed]** | O3 v1.0.1 称 "missions"，与 Back to School / Time to Clock In / Festive Felons / Cut the Power 并列表述 |
| Demo 时长与 Demo→正式版存档是否继承 | **[Unconfirmed]** | 官方未公布；有俄语玩家帖问「Сохранения из ДЕмо в полную версию」（2026-12-17）说明玩家关心；无官方答复 |
| PC 存储占用 | **[Unconfirmed]** | O1 无 Storage 字段；第三方称 ~3.3 GB（Microsoft Store） |
| 主机版具体发售日与价格 | **[Unconfirmed]** | 官方只说 "March 2027"，价格 "TBA" |
| 是否存在生成式 AI 参与开发 | **[Unconfirmed]** | 讨论帖 "AI?"（2026-12-18）无官方回复；官方公告未提 |
| 主线通关时长 | **[Unconfirmed]** | 官方未给数字；评测提到 10 主线 + bonus、时长因人而异 |
| 并发玩家峰值（Steam charts / SteamDB） | **[Unconfirmed, third-party]** | 第三方称 ~12,200–12,700 峰值（12-06 前后）；未直接验证数字 |
| 官方周边/玩具（dumpster gang toys） | **无证据** | 未发现官方玩具/周边；只看到游戏内 cosmetics 与基地装饰 |
| Reddit 讨论内容 | **[Unconfirmed]** | r/PlayDumpsterGang 存在（官网链接）但 reddit.com 403，未读到帖子 |
| Snapshot 评测数/好评率会变动 | 日戳 | 1,845 条 94% Very Positive 为 2026-12-20 抓取；写稿当日需复核 |
