# QUADRILLION CARROTS — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-25**（除另注）。层级：**A 官方**（O1–O5） / **B 社区**（C1–C5）。
> 对应矩阵：`keyword-results/quadrillioncarrots-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述；Steam 商店页 HTML 抓评测汇总、tag；Steam News 用 ISteamNews API（appid 5152560，共 14 条，2026-10-19 → 2026-12-18）；Steam 成就页 HTML 内嵌 JSON 抓 32 条成就名/描述/hidden；GetGlobalAchievementPercentagesForApp 抓全球完成率；Steam 社区指南列表与讨论区是玩家内容（B 级）。
> `quadcarrots.wiki`（C1）自述其数据来自「demo 导出的 JSON + 二进制 GameAssembly/UnityPlayer/global-metadata 检查 + Steam build 27552034（文件日期 2026-12-21）」，属于**数据挖掘/社区口径**；官方只确认系统与工具名称（Steam 商店页）及补丁条目（Steam News）。正文凡引用 C1 的数值一律标 `[Community]`；数值缺失/未核的标 `[Unconfirmed]`。**社区正文不抄**。
> 抓取备注：本机 `api.steampowered.com` 偶发超时，重试后成功；`store.steampowered.com/appreviews` 返回 302 无法取全语言汇总，全局评测数取自商店页 HTML 内嵌 summary（3,187 条 / 2,944 好评）。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API
- URL：https://store.steampowered.com/api/appdetails?appids=5152560&l=english&cc=us ；https://store.steampowered.com/app/5152560/Quadrillion_Carrots/
- 抓取日期：2026-12-25（appdetails `success: true`；商店页 HTML 166,703 字节）
- 关键内容（字段原样 / 原文摘录）：
  - `name`: **Quadrillion Carrots**；`steam_appid`: **5152560**；`type`: game；`is_free`: false；`coming_soon`: false。
  - `developers`: ["**TryMyGames**"]；`publishers`: ["**Own It Interactive**"]；`website`: null。
  - `release_date`: {"coming_soon": false, "date": "**Dec 3, 2026**"}；`genres`: Casual, Indie, Simulation。
  - `price_overview`（US）：initial **599** / final **599** / discount_percent **0** → **$5.99 USD**（2026-12-25 抓取时无折扣）。
  - `platforms`: **Windows true / mac false / linux true**。
  - `categories`: Single-player; Steam Achievements; Adjustable Text Size; Camera Comfort; Custom Volume Controls; Playable at Your Own Pace; Playable without Timed Input; DualShock Controller Support; DualSense Controller Support; Save Anytime; Stereo Sound; **Partial Controller Support**; **Steam Cloud**; Family Sharing。（**无 Multi-player / Co-op / Workshop**）
  - `supported_languages`: **13 种** — English, French, Italian, German, Spanish - Spain, Japanese, Korean, Polish, Portuguese - Brazil, Russian, Simplified Chinese, Turkish, Ukrainian。
  - `recommendations.total`: **3185**；商店页 HTML：`All Reviews: Very Positive (89% of 1,468)`，tooltip "89% of the 1,468 user reviews for this game are positive"；内嵌 summary：`summary_num_reviews: 1468 / summary_num_positive_reviews: 1318`（英语语言过滤后），`summaryGlobalNoOutliers: nReviews 3187 / nReviewsPositive 2944`，`filter_options: nReviewsPositive 3048 / nReviewsNegative 249 / nReviewsSteamPurchase 3187 / nReviewsNonSteamPurchase 110`。
  - `achievements.total`: **32**（`highlighted` 10）。
  - `short_description`: "🥕Harvest an absurd number of carrots in a first-person incremental game. Start with hands, unlock tools and buy robots. Explore huge carrot fields, catch Mandrakes, and turn manual labor into harvesting automated system 🤖"
  - About the Game（原文要点）："Welcome to the land of Quadrillion Carrots. Just keep in mind that the number in the title is a figure of speech. The actual carrot count is lower." — **UPGRADE YOUR HARVESTING ARSENAL**："Work your way from simple manual labor to the complete harvesting automation. Pull multiple carrots from the soil with a pitchfork, grab them with a rake, collect them with a powerful vacuum or fire a grenade launcher to dig up everything caught in the blast. Upgrade each tool to make it faster, stronger, and far more effective." — **PUT A ROBOT TO WORK**："Activate different helper robots to pull the carrot, collect them and to transport packed boxes to the selling point. Upgrade its movement speed and carrying capacity…" — **EXPLORE MULTIPLE FARMING ZONES**："Travel between large zones connected to a central hub. Clear a field to earn a key, then decide which zone to unlock next. Every field offers a unique bonus. Clear a field completely, and its bonus becomes global across the entire farm." — **STEP INTO THE FIELDS WITH COUNTLESS CARROTS**："Start with nothing but your bare hands. Pull carrots from the ground one by one, carry them to the selling point, and spend your earnings on better tools and upgrades." — **BUILD THE ULTIMATE HARVESTING SYSTEM**。
  - KEY FEATURES：Explore large farming zones / Harvest enormous quantities of carrots / Start with your hands and unlock a lot of fun stuff / Upgrade the tools and enjoy the result / Use and upgrade helper robots / Keep harvesting while your growing farming system handles the rest / Earn permanent bonuses by completely clearing each field / **Catch rare Mandrakes and solve the mystery** / **Watch out for explosive carrots. Maybe you can use them for a little help?** / Turn slow manual work into fast and powerful harvesting chaos。
  - `pc_requirements`：Minimum — OS **Windows 10 64bit or later**；Processor **AMD R5 1600 or equivalent**；Memory **8 GB RAM**；Graphics **NVIDIA GeForce GTX 1050 or equivalent**；DirectX **Version 11**；Storage **5 GB**。Recommended — OS Windows 10 64bit or later；Processor **AMD R5 3600X or equivalent**；Memory **16 GB RAM**；Graphics **NVIDIA GeForce RTX 2060 or equivalent**；DirectX 11；Storage 5 GB。
  - popular tags（商店页 HTML，2026-12-25）：Incremental, Collectathon, First-Person, Cleaning, Relaxing, Simulation, Casual, Physics, Automation, Cozy（另有更多 tag 被截断）。
  - FAQ（商店页常见问题块）：无独立 FAQ 条目可读 [Unconfirmed]。

### O2：A 官方 — Steam News（ISteamNews API，appid 5152560，14 条，2026-10-19 → 2026-12-18）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560&count=20&maxlength=0&format=json ；Steam 公告页 https://store.steampowered.com/news/app/5152560
- 抓取日期：2026-12-25（HTTP 200，共 14 条）
- 关键条目与原文摘录：
  - **Quadrillion Carrots Update Out Now!（2026-12-18）** — New Features & Improvements：Added fireworks and celebrations for completing zones；Added separate Hold and Toggle sprint options for keyboard and controller；Added controller vibration support across all platforms；**Knocked-out robots now flash red and emit an SOS sound**；Improved beacon visibility on the map；Upgrade cards now display all stats, including unchanged ones；Improved camera smoothness。Performance & Graphics：**Added AMD FSR upscaling support**；Improved performance when harvesting large amounts of carrots；Optimized robot performance and reduced gameplay stutters；Improved shadows, lighting and distant visuals；Improved handheld device support and text readability。Bug Fixes：Improved autosaving and added automatic save recovery on PC；**Fixed issues with robots failing to collect carrots**；Improved recovery of lost and inaccessible carrots；**Fixed collision and health bar issues during the boss fight**；Fixed various UI, audio and visual issues。
  - **Free Expansion Update Out Now!（2026-12-12）** — "Our free expansion for Quadrillion Carrots is live! There's a new island to explore" — NEW ZONE / NEW ENDING：Added a new island to explore；**Added a new opening cutscene and an alternate ending**；Updated rendering for smoother gameplay；Flying Collectors can now pick up carrots from lamp posts；**Jump damage now triggers explosive carrots**；Explosive carrots no longer die on the first grenade launcher hit when underground；Robots no longer get summoned inside walls；Robots can now be damaged by explosive carrots；Flying collectors can now travel between any zone；Added animations for collectors and drones dropping carrot boxes；Pluckers now try to avoid each other when working；Haulers now pick the closest sell point by travel distance；Added new challenges and rewards on the island；Added a new map layer for the island；**Added the ability to skip cutscenes**；Damaged robots are now visible on the map and can be reactivated for free；Improved beacon placement and added warnings for invalid locations；Carrot boxes can no longer be thrown through walls；Improved visibility of Sell Point signs；Fixed an issue where loading a save could spawn players underwater or beneath the map；Fixed several elevator issues。
  - **Quadrillion Carrots: Day One Patch（2026-12-04）** — Gameplay：**Use the new Unstuck button in the pause menu to return to the tutorial field**；**Added a special reward for destroying all targets in the game**；Press Z or X to switch between map levels。Balance：Reduced the cost of Sell Point radius upgrades；Removed the final Carrot Price upgrade。Fixes：**Gates between two locked areas no longer consume keys**（loading your save returns any keys previously spent on those gates）；Fixed all found cases where player could get stuck；**The Replant Lost Carrots lever now also recovers Mandrakes that end up out of reach**；Fixed robots getting stuck；The cave elevator no longer pushes down on players beneath it；Fixed a spot where players could fall through the stairs。
  - **Quadrillion Carrots Is Now Available!（2026-12-04）** — 发售致谢："We've been reading your comments and reports about bugs, crashes…"
  - **50,000 Wishlists! Thank You!（2026-12-01）** — "See you on December 3!"
  - **Quadrillion Carrots Is Steam Deck & Steam Machine Verified!（2026-11-30）** — "Quadrillion Carrots is officially Steam Deck and Steam Machine Verified! Starting December 3, you'll be able to enjoy the game on both devices."
  - **25,000 WISHLISTS! THANK YOU!（2026-11-04）**
  - **Quadrillion Carrots - Gameplay Improvements & Bug Fixes（2026-10-29）** — Carrot Selling Points: when opened, selling points now collect all nearby carrots for 30 seconds；**New Pitchfork Upgrade: Replaced the Reach upgrade with Toss**；Adjustable Crosshair（lower）；**Mandrakes are now easier to catch**；Explosive Carrots Rebalanced（longer to awaken, shorter lifespan, easier to kill）；Map shows harvested fields。
  - **Quadrillion Carrots Launches December 3!（2026-10-28）** — "Quadrillion Carrots is officially launching on December 3 on **Steam and PS5**!"；over 15,000 Steam wishlists；demo still available。
  - **10,000 Wishlists — Thank You!（2026-10-25）** — "gained 10,000 wishlists during Steam Next Fest"
  - **Quadrillion Carrots: Demo Now Localized（2026-10-23）** — Robot Rework（collects carrots already pulled out and lying on the ground；moved near the tree）；Added a lever that replants carrots lying on the ground；new cursor；robot marker on map；selling point on first Terraces field moved to center。
  - **New Demo Update!（2026-10-21）** — Added a new helper robot；Map now only shows demo content；Pitchforks cheaper。
  - **Demo Update! New Upgrades, Music & More（2026-10-20）** — new upgrade levels for Hand and Pitchfork；**Carrot Vision now has a limited duration, with updated UI information and a new cost of 100 coins**；**Renamed the starting area from Skylight Cave to Skylight Field**；Hand abilities reordered in Upgrades tab。
  - **2,000+ Wishlists!（2026-10-19）** — "Start by picking carrots by hand, then upgrade your tools and find new ways to get the job done."

### O3：A 官方 — Steam 商店页评测汇总（同 O1）
- URL：https://store.steampowered.com/app/5152560/Quadrillion_Carrots/
- 抓取日期：2026-12-25
- 关键内容：`All Reviews: Very Positive (89% of 1,468)`（英语语言）；全局 3,187 条（2,944 好评）；`recommendations.total 3185`；$5.99；32 achievements。

### O4：A 官方 — Steam 成就页（32 条，含官方描述；2026-12-20 抓取）
- URL：https://steamcommunity.com/stats/5152560/achievements/ （HTML 内嵌 JSON：api_name / name / description / hidden）；全球完成率：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5152560
- 全 32 条（名称 | 官方描述 | hidden | global %，按完成率降序）：
  1. **It Ain't Much But It's Honest Work** | Collect your first carrot | false | 99.0% (ACH_COLLECT_FIRST_CARROT)
  2. **Sky-High Sales, Rock-Bottom Stock** | Sell all the carrots from Skylight Cave | false | 98.1% (ACH_SELL_ALL_CARROTS_SKYLIGHT_CAVE)
  3. **Your Carrots Are in Another Castle** | Buy a sales point | false | 97.7% (ACH_BUY_SALES_POINT)
  4. **Sip Happens** | Drink from the fountain | false | 96.7% (ACH_DRINK_FROM_FOUNTAIN)
  5. **A Little Carrot-ature** | Find your first carrot figurine | false | 93.9% (ACH_FIND_FIRST_CARROT_FIGURINE)
  6. **Open Sesame!** | Open a chest | false | 92.7% (ACH_OPEN_CHEST)
  7. **Have You Tried Rebooting?** | Repair a robot | false | 92.0% (ACH_REPAIR_ROBOT)
  8. **Carrot Attack!** | Get blown up by a carrot | false | 89.2% (ACH_GET_BLOWN_UP_BY_CARROT)
  9. **You can run, but you cannot hide** | Catch a mandrake | false | 88.7% (ACH_CATCH_MANDRAKE)
  10. **Rooted in Magic** | Activate the first stone | false | 87.6% (ACH_ACTIVATE_FIRST_STONE)
  11. **Mine Your Step** | Unlock the mining elevator | false | 85.5% (ACH_UNLOCK_MINING_ELEVATOR)
  12. **Oops! I Did It Again** | Step on a rake twice | false | 84.4% (ACH_STEP_ON_RAKE_TWICE)
  13. **The Hills Have Carrots** | Sell all the carrots from Terraced Hills | false | 84.3% (ACH_SELL_ALL_CARROTS_TERRACED_HILLS)
  14. **Root Neutralized** | Neutralize an explosive carrot before it explodes | false | 83.2% (ACH_NEUTRALIZE_EXPLOSIVE_CARROT)
  15. **Clearly Sold Out** | Sell all the carrots from The Clearing | false | 81.5% (ACH_SELL_ALL_CARROTS_CLEARING)
  16. **The Center of A-Maze-ment** | Reach the center of the maze | false | 81.0% (ACH_REACH_MAZE_CENTER)
  17. **A-Maze-ing Sales** | Sell all the carrots from The Maze | false | 77.3% (ACH_SELL_ALL_CARROTS_MAZE)
  18. **Iron Perfection** | Fully upgrade all robot types | false | 76.7% (ACH_FULLY_UPGRADE_ALL_ROBOT_TYPES)
  19. **High Hops, High Profits** | Sell all the carrots from Leaping Heights | false | 76.6% (ACH_SELL_ALL_CARROTS_LEAPING_HEIGHTS)
  20. **Cave, Sell, Conquer** | Sell all the carrots from Cave | false | 75.4% (ACH_SELL_ALL_CARROTS_CAVE)
  21. **All Roots Connected** | Activate the portal | false | 74.6% (ACH_ACTIVATE_PORTAL)
  22. **The Gate Escape** | Open the final gate | false | 72.5% (ACH_OPEN_FINAL_GATE)
  23. **The Great Carrot Clearance** | Sell all the carrots from The Great Gate | false | 67.9% (ACH_SELL_ALL_CARROTS_GREAT_GATE)
  24. **Living on a Carrot** | Collect half of the carrot collection | false | 66.7% (ACH_COLLECT_HALF_CARROT_COLLECTION)
  25. **Peak Carrot Performance** | Fully upgrade character | false | 54.8% (ACH_FULLY_UPGRADE_CHARACTER)
  26. **Call Air Support** | Use airstrike for the first time | false | 50.2% (ACH_USE_FIRST_AIRSTRIKE)
  27. **Armed to the Teeth** | Obtain all tools | false | 44.3% (ACH_OBTAIN_ALL_TOOLS)
  28. **Carrot Dunk** | Sell a box of carrots from 15 meters away | false | 42.6% (ACH_SELL_BOX_FROM_15_METERS)
  29. **Gone with the Carrots** | Sell all the carrots | false | 40.0% (ACH_SELL_ALL_CARROTS)
  30. **You Have Upset the Toaster** | Make a robot angry | false | 39.3% (ACH_MAKE_ROBOT_ANGRY)
  31. **Weapons of Mass Digging** | Fully upgrade all tools | false | 35.7% (ACH_FULLY_UPGRADE_ALL_TOOLS)
  32. **Gotta Carrot Them All!** | Complete the carrot collection | false | 29.2% (ACH_COMPLETE_CARROT_COLLECTION)
- 备注：32 条全部 `hidden: false`。区域名：Skylight Cave（=起始区；10-20 补丁改名 Skylight Field —— 成就名保留旧称 Sky-High Sales, Rock-Bottom Stock「from Skylight Cave」）、Terraced Hills、The Clearing、The Maze、Leaping Heights（注：此名在成就里对应「Sell all the carrots from Leaping Heights」，C1 的区表里没单列此区，可能对应 The Mesas 或 Cave 的旧名 [Unconfirmed]）、Cave、The Great Gate。

### O5：A 官方 — Steam 商店页「Key Features」+ 成就描述（同 O1/O4 摘录，用于工具名/系统名）
- 工具名（官方确认在商店页 About 里出现）：**pitchfork**、**rake**、**vacuum**（Carrot Vacuum）、**grenade launcher**、**helper robots**、**Mandrakes**、**explosive carrots**、**key**（earn a key）。
- 成就里确认的系统名：**sales point**、**fountain**、**carrot figurine**、**chest**、**mandrake**、**ancient stone**、**mining elevator**、**air strike**、**broomerang 无→boomerang 未在官方描述出现**、**robot types**、**portal**、**final gate**、**carrot collection**、**airstrike**。
- 名字冲突：成就里区名有 "Leaping Heights" 但无对应区域说明；C1 的区域表（Skylight Field/Barn/Terraced Hills/The Clearing/Cave/Hidden Pass/The Maze/The Mesas/The Great Gate/Forgotten Island）不含 Leaping Heights → 正文只使用官方成就里的原词并说明 [Unconfirmed]。

---

## 社区源（B 级）

### C1：B 社区 — quadcarrots.wiki（多语言 SEO 站；数据挖掘表，Steam build 27552034）
- URL：https://quadcarrots.wiki/ 主页 /safe-code/ /guides/beginner-tips-and-tricks/ /guides/mandrakes-and-carrot-souls/ /guides/how-to-make-robot-angry/ /guides/robot-locations-and-propeller/ /guides/best-upgrades-and-tool-order/ /guides/all-collectible-locations/ /guides/all-target-locations/ /guides/walkthrough-ending-and-new-game-plus/ /guides/platforms-price-multiplayer-and-mods-faq/ /guides/hidden-pass-chests-and-secrets/ /guides/field-rewards-and-fountain-buffs/ /guides/forgotten-island-and-elden-mandrake/ /guides/controls-and-keybinds/ /guides/100-percent-and-troubleshooting-tips/ /guides/alternate-ending-requirements/ /guides/sell-point-locations-and-prices/
- 抓取日期：2026-12-25（全部 HTTP 200）
- 关键内容（原文数字原样）：
  - **Safe**：4 符号码每存档随机（10 个 glyph，可重复）；4 个「safe-code zones」= The Maze、The Clearing、Terraced Hills、The Mesas；每个 zone 的蓝色卖点管子上刻一个符号，管子旁的 field number（Field 1–4）= 从左到右的拨盘槽位；打开给 **Air Strike**；10-glyph 拨盘顺序从 Symbol 10 开始循环；15 个候选卖点；没有通用码。
  - **道具/工具**：Hands（Pull Power 20→95，741 coins）；Pitchfork 333 coins；Rake 777 coins；Beacon 5,000 coins；Carrot Vacuum 6,000 coins；Grenade Launcher 9,000 coins；Air Strike（Barn safe，免费）；Boomerang（The Great Gate 免费；10,000 damage）。
  - **升级组**：14 组 51 项升级，全部打满 **240,572 coins**（290 paid levels）；Hands 3,254；Player 9,003（Inventory 5→1,000，level 8 2,000 coins 自动装箱；Sprint 15 coins；Jump 50→120 二段跳；Carrot Vision 100 coins）；Sell Point 69,320（Carrot Price 0.25→0.45 / 4 tier：1,500/10,500/18,000/30,000；Unlock Radius 3→6 m，9,320）；Fountain 4,490；Pitchfork 10,670；Rake 11,315；Beacon 12,680；Air Strike 16,370；Boomerang 18,000；Grenade Launcher 25,670；Carrot Vacuum 26,700；Hauler 8,550；Collector 8,870；Plucker 15,680。
  - **机器人**：3 类 Plucker / Collector / Hauler；首轮 14 台（6 Collector、5 Plucker、3 Hauler），全部修好 36,400 coins；价格阶梯 Plucker 450→5,000、Collector 450→7,500、Hauler 1,000→3,000；位置表（The Clearing 3、Terraced Hills 3、Hidden Pass 1、Cave 3、The Maze 6、The Mesas 6、The Great Gate 6，总 28 个 spot，首轮 14 台）；**Propeller Boxes 10 个**（安装在 Collector）；Beacon：Number of Robots 2→14、Arrival Speed 6→11 m/s、Work Speed；New Game+ 机器人上限 30；**连续摸（Interact）同一台修好的机器人 10 次** → 发怒 → You Have Upset the Toaster。
  - **区表**：10 区 40 田 737,777 carrots（含 Forgotten Island 30,000）；Skylight Field 1 田 200；Barn 0 田 5 门；Terraced Hills 8 田 88,500 + 1 Mandrake；The Clearing 8 田 42,000 + 1；Cave 5 田 64,800 + 1；Hidden Pass 1 田 7,777 + 0；The Maze 5 田 172,500 + 2；The Mesas 6 田 177,500 + 2；The Great Gate 5 田 154,500 + 15；Forgotten Island 1 田 30,000。
  - **Mandrakes / stones**：12 个 spawn 位共 22 个 Mandrake；每个 7 HP；14 颗 Teleport Stone（Barn 周围 7 颗 = portal，The Great Gate 7 颗无 portal 连接）+ 15 颗 Chain Stone（The Great Gate 内）；8 个工具终极技能共 22 Carrot Souls（Explosive Strikes 1、Carrot Stream 2、Instant Call 2、Harvest Wave 3、Boomerang Barrage 3、Cleanup Crew 3、Turbo Motor 4、Cluster Bombs 4；每个都要工具满级才行）。
  - **收集品**：**10 个胡萝卜雕像（carrot figurines）**（"Collectables" 菜单字）；成就 A Little Carrot-ature 93.9%→(此站标 91.2%，旧数)/ Living on a Carrot 66.7% (站标 48.5%) / Gotta Carrot Them All! 29.2% (站标 15.7%)——**以 API 2026-12-25 的数为准**；位置表见下文「collectibles」。
  - **靶子**：**25 个 targets**（free-standing + wall-mounted）；打完全部 → 「Golden Grenade Launcher Unlocked」（12-04 首日补丁「special reward for destroying all targets」）；**无成就**；Barn 2、Cave 3、Terraced Hills 1、The Mesas 2、The Maze 3、The Great Gate 3、borders 其余。
  - **宝箱/金币堆**：20 个 chest 共 7,300 coins（Barn 3：50/50/100；Terraced Hills 1：100；Cave 2：250/300；The Maze 2：400/500；Great Gate 1：1,000；Forgotten Island 2：500/500；其余在 zone 外）；23 堆 coins 共 414（Skylight Field 3、Terraced Hills 13、其余外围）；6 个 Key Pillar（Barn 1 免费 + 5 田：Skylight Field F1、The Clearing F4、Terraced Hills F7、The Maze F5、The Mesas F3）；8 道 gate。
  - **Fountain**：12 个，buff 基础 120 s / cooldown 120 s；12 个 temporary buff；22 个 permanent bonus 类型（Income / Pull Power / Harvest Speed / Movement Speed）。
  - **控制**：WASD/方向键移动、鼠标看、左键 harvest、E interact、Space jump、L Shift sprint、Ctrl crouch、V Carrot Vision、M map、Tab upgrades、J journal、Esc pause；手柄 RT harvest、West interact、South jump、LS press sprint、East crouch、D-Pad down Carrot Vision；1–9 切工具 / 滚轮。
  - **平台/价格**：Steam $5.99（发售 15% 折扣到 12-17 → $5.09）；PS5 $6.99（PS Plus 10% 到 12-16）；13 语言；无 Xbox/Switch；无 Workshop/mods；1 player；Steam Deck & Steam Machine 认证 category 3；Steam 版 64-bit Windows+Linux；Keymailer 新闻页 16:00 UTC 解锁；PS5 demo 11-27；Steam demo 2026-10-16。
  - **Hidden Pass**：从 Terraced Hills 第 3 田后方的藤蔓/树/崖壁进入；1 田 7,777 carrots → Income +15%；1 卖点、1 Collector、0 gate。
  - **Ending**：Barn portal 7 颗 Teleport Stone 全部激活 → portal 开 → The Great Gate；激活 The Great Gate 的 15 颗 Chain Stone → 最终大门可开 → The End；New Game+ 保留进度重置田地，机器人上限 30；是否要 100% 才出 alternate ending：C1 说是（含 Forgotten Island + Hidden Pass，全 100.00% 后走 gate 拿 carrot juice）；12-12 免费扩展加新岛 + 新结局 + 可跳过过场。
  - **Forgotten Island**：从 The Maze 侧（Field 3 附近）用 Grenade Launcher 打橙色气球 → 平台掉落 → 跳过去；岛上 3 个卖点 + 2 个 500-coin 宝箱；第 3 个卖点买完后 Elden Mandrake 战斗；打完 30,000 carrots → Income +15%。
  - **Elden Mandrake 打**：Grenade Launcher / Air Strike 持续输出；场地气球带炸药；Boss 扔 explosive carrots；12-18 补丁修了 boss 碰撞与血条。

### C2：B 社区 — whisperofthehouse.com「Quadrillion Carrots Walkthrough & Guide」（Last Updated: December 12, 2026）
- URL：https://whisperofthehouse.com/quadrillion-carrots
- 抓取日期：2026-12-25（HTTP 200）
- 关键内容：首 200 carrots 卖完 → Barn；Barn 里有工具、另一把 key、carrot figurine display、Targets counter、locked safe、Replant Lost Carrots lever；先买 **Hold to Pull**；Pitchfork 333 coins；第一条 Collector 450 coins；Rake 777 coins 只是 gather loose；Terraced Hills 88,500 carrots / 8 fields（F1 2,000 → Income +2.5%；F2 5,000 → Pull Power +5%；F3 3,000 → Movement Speed +10%）；Hidden Pass 进法「stone walls and vegetation」；Leaping Heights 是 elevated 区；The Maze 是 hay-bale 墙迷宫、F5 34,000 carrots → key；The Clearing 42,000 carrots、F4 11,000 → key + Pull Power +5%；Grenade Launcher 9,000；Carrot Vacuum 6,000 + Turbo Motor 4 Carrot Souls；Automatic Boxing 2,000；Beacon 5,000 + Instant Call 2 Carrot Souls；Safe 符号以蓝色卖点管上的编号匹配 Field 1–4；Air Strike 需要 open sky，Cave 里不能用；Cave mining elevator（Elevator is unstuck / Call Elevator）→ Mine Your Step；Barn 周围 circular stone platform 的 Ancient Stone 用 Mandrake 激活；The Great Gate 154,000 carrots（站内写的数，C1 为 154,500，官方未确认 → 正文用 C1 并标 [Community] / 或写约 15.4 万）；Boomerang 在 The Great Gate（花坛/低矮石墙/rock）；Forbidden Carrot Juice 触发结局；New Game+ 保留进度重置田地。
- 备注：此站写 "The Great Gate — 154,000 carrots" 与 C1 的 154,500 冲突 → 正文按 C1 的具体数并标 `[Community]`，同时标「社区数据有 154,000 / 154,500 两说 [Unconfirmed]」。

### C3：B 社区 — quadrillioncarrotswiki.wiki（薄站，多页 wiki）
- URL：https://quadrillioncarrotswiki.wiki/en （sitemap 见 https://quadrillioncarrotswiki.wiki/sitemap.xml：tools / robots / map / collectibles / achievements / codes / release 等页）
- 抓取日期：2026-12-25（HTTP 200，sitemap 39,270 字节）
- 关键内容：结构与页面名列表（tools: air-strike / pitchfork / rake / best-tool-upgrades；robots: beacon / propeller / robot-locations / robot-upgrades / robots；map: cave / hidden-pass / mandrake-locations / map；collectibles: all-targets-reward / chest-locations / collectibles；achievements: carrot-dunk / gotta-carrot-them-all；release: demo / price / ps5 / release-date；codes: safe-code；guide: beginner-guide / explosive-carrots / sell-points）。
- 备注：仅作结构线索，正文不引用其数值。

### C4：B 社区 — Steam 社区指南列表（appid 5152560）与 Steam 讨论区
- URL：https://steamcommunity.com/app/5152560/guides/ （browsefilter=trend，2026-12-25 抓取：19 条指南标题可见）；https://steamcommunity.com/app/5152560/discussions/
- 抓取日期：2026-12-25（HTTP 200）
- 指南标题（原文）：Complete Helper Robot Locations & Breakdown (14 Total in Run 1) / All 10 Collectible Carrots – Location Guide / 100% Walkthrough & All Achievements / ALL Zones, Field Bonuses, Collectible Locations | MAP GUIDE / 100% Достижений / All Coin Piles + Chests (UPDATED) / All Targets and Collectables / How to find the safe codes / 关于隐藏区域入口 / all chests and coin piles (updated) / figurine détective / Chest and Coin Pile locations / 25 мишеней / All 10 Collectible Locations — Video Guide / Savegame Editor – money, upgrades, tools, robots & in-game map / Safe Code / Boomerang Location / Quadrillion Carrots Guide to Collectibles, Upgrades, and Field Rewards / Pitchfork and Collector Route。
- 备注：列表用于确认真实玩家关注点（机器人 14 台、10 collectible、25 targets、safe code、boomerang），详情页正文未逐一读取（不作事实依据）。

### C5：B 社区 — quadrillioncarrotswiki.com（探测 200 / 56 URL / 67 天）/ showgamer.com / tposegaming.com（单篇）
- URL：https://quadrillioncarrotswiki.com/page/sources/ ；https://showgamer.com/en?s=quadrillion%20carrots ；https://tposegaming.com（403）
- 抓取日期：2026-12-25
- 关键内容：quadrillioncarrotswiki.com 自述数据来自「User-supplied Quadrillion Carrots Demo JSON export + GameAssembly/UnityPlayer/global-metadata 检查 + Steam store」；页面是 upgrade definition 字符串（未核数值）。tposegaming 403 不可读。showgamer 搜索页无直接匹配链接。

---

## 按关键词分节（每页 ≥2 源、≥1 官方）

## smart safe code
### 来源 1：A 官方 — https://store.steampowered.com/app/5152560/ （O1）
- 抓取日期：2026-12-25
- 关键内容：商店页 About：rake/vacuum/grenade launcher/pitchfork 名；Key Features：Mandrakes、explosive carrots；无「safe」字样（官方未写 safe 细节）。
### 来源 2：A 官方 — https://steamcommunity.com/stats/5152560/achievements/ （O4）
- 抓取日期：2026-12-25
- 关键内容：ACH_USE_FIRST_AIRSTRIKE「Call Air Support: Use airstrike for the first time」(50.2%)；ACH_OPEN_CHEST「Open Sesame!」(92.7%)。
### 来源 3：B 社区 — https://quadcarrots.wiki/safe-code/ （C1）
- 抓取日期：2026-12-25
- 关键内容：4 符号每存档随机 / 10 glyph / 4 zones / Field 1–4 槽位 / 保险箱在 Barn / 给 Air Strike / 15 个候选卖点 / 排查（重载、镜像字形、顺序错、抄别人的码）。
### 来源 4：B 社区 — https://steamcommunity.com/app/5152560/guides/ （C4）
- 抓取日期：2026-12-25
- 关键内容：指南列表含「How to find the safe codes」「Safe Code」。

## beginner guide / tips
### 来源 1：A 官方 — https://store.steampowered.com/app/5152560/ （O1）
- 抓取日期：2026-12-25
- 关键内容：Start with nothing but your bare hands. Pull carrots from the ground one by one, carry them to the selling point, and spend your earnings on better tools and upgrades.
### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560 （O2）
- 抓取日期：2026-12-25
- 关键内容：10-20 补丁：Renamed the starting area from Skylight Cave to Skylight Field；Carrot Vision 100 coins limited duration；12-04 补丁：Unstuck button；Z/X 切地图层。
### 来源 3：B 社区 — https://quadcarrots.wiki/guides/beginner-tips-and-tricks/ （C1）
- 抓取日期：2026-12-25
- 关键内容：Hold to Pull 1 coin；Jump 50 → 120 double jump → 365 landing blast；Rake/Vacuum collect loose carrots；Selling point 30 s；Inventory level 8 自动装箱；Skylight Field 3 coin piles；Barn 3 chests。
### 来源 4：B 社区 — https://whisperofthehouse.com/quadrillion-carrots （C2）
- 抓取日期：2026-12-25
- 关键内容：first 200 carrots → key pedestal → Barn；save 333 coins for Pitchfork；early Collector 450；Rake 777 gathers loose。

## great gate / portal / mandrake / carrot souls
### 来源 1：A 官方 — https://store.steampowered.com/app/5152560/ （O1）
- 抓取日期：2026-12-25
- 关键内容：Catch rare Mandrakes and solve the mystery；Clear a field to earn a key, then decide which zone to unlock next。
### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560 （O2）
- 抓取日期：2026-12-25
- 关键内容：12-12 免费扩展：new island + alternate ending + map layer；12-18：boss fight collision/health bar fix。
### 来源 3：A 官方 — https://steamcommunity.com/stats/5152560/achievements/ （O4）
- 抓取日期：2026-12-25
- 关键内容：ACH_CATCH_MANDRAKE 88.7% / ACH_ACTIVATE_FIRST_STONE 87.6% / ACH_ACTIVATE_PORTAL 74.6% / ACH_OPEN_FINAL_GATE 72.5% / ACH_SELL_ALL_CARROTS_GREAT_GATE 67.9%。
### 来源 4：B 社区 — https://quadcarrots.wiki/guides/mandrakes-and-carrot-souls/ （C1）
- 抓取日期：2026-12-25
- 关键内容：12 spawn / 22 Mandrake / 7 HP / 14 Teleport Stones / 15 Chain Stones / 8 ultimates 22 souls / 位置表 / 每区 Mandrake 数。
### 来源 5：B 社区 — https://whisperofthehouse.com/quadrillion-carrots （C2）
- 抓取日期：2026-12-25
- 关键内容：Barn 周围 circular stone platform → Ancient Stone；Cave mining elevator；The Great Gate Boomerang；Forbidden Carrot Juice 结局。

## robots / propeller / robot angry
### 来源 1：A 官方 — https://store.steampowered.com/app/5152560/ （O1）
- 抓取日期：2026-12-25
- 关键内容：PUT A ROBOT TO WORK：Activate different helper robots to pull the carrot, collect them and to transport packed boxes to the selling point. Upgrade its movement speed and carrying capacity。
### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560 （O2）
- 抓取日期：2026-12-25
- 关键内容：12-18：Knocked-out robots now flash red and emit an SOS sound；Fixed issues with robots failing to collect carrots；Optimized robot performance。12-12：Robots no longer get summoned inside walls；Robots can now be damaged by explosive carrots；Pluckers now try to avoid each other；Haulers now pick the closest sell point；Damaged robots are now visible on the map and can be reactivated for free。12-04：Fixed robots getting stuck。10-23：Robot Rework collects loose carrots。
### 来源 3：A 官方 — https://steamcommunity.com/stats/5152560/achievements/ （O4）
- 抓取日期：2026-12-25
- 关键内容：ACH_REPAIR_ROBOT 92.0% / ACH_FULLY_UPGRADE_ALL_ROBOT_TYPES 76.7% / ACH_MAKE_ROBOT_ANGRY 39.3%。
### 来源 4：B 社区 — https://quadcarrots.wiki/guides/robot-locations-and-propeller/ + /guides/how-to-make-robot-angry/ （C1）
- 抓取日期：2026-12-25
- 关键内容：3 类 / 首轮 14 台 / 价格阶梯 / 10 Propeller Boxes / Beacon / 摸 10 次发怒 / 每区 spot 表。

## tools / upgrades / tier list
### 来源 1：A 官方 — https://store.steampowered.com/app/5152560/ （O1）
- 抓取日期：2026-12-25
- 关键内容：UPGRADE YOUR HARVESTING ARSENAL：pitchfork, rake, vacuum, grenade launcher；Upgrade each tool。
### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560 （O2）
- 抓取日期：2026-12-25
- 关键内容：10-29：New Pitchfork Upgrade: Replaced the Reach upgrade with Toss；12-04：Reduced the cost of Sell Point radius upgrades；Removed the final Carrot Price upgrade。
### 来源 3：A 官方 — https://steamcommunity.com/statS/5152560/achievements/ （O4）
- 抓取日期：2026-12-25
- 关键内容：ACH_FULLY_UPGRADE_ALL_TOOLS 35.7% / ACH_OBTAIN_ALL_TOOLS 44.3% / ACH_FULLY_UPGRADE_CHARACTER 54.8%。
### 来源 4：B 社区 — https://quadcarrots.wiki/guides/best-upgrades-and-tool-order/ （C1）
- 抓取日期：2026-12-25
- 关键内容：14 组 51 项 240,572 coins；8 工具；Carrot Price 0.25→0.45；Rake vs Vacuum；8 个终极技能表；工具获取方式。

## collectibles / targets / chests
### 来源 1：A 官方 — https://steamcommunity.com/stats/5152560/achievements/ （O4）
- 抓取日期：2026-12-25
- 关键内容：ACH_FIND_FIRST_CARROT_FIGURINE 93.9% / ACH_COLLECT_HALF_CARROT_COLLECTION 66.7% / ACH_COMPLETE_CARROT_COLLECTION 29.2% / ACH_OPEN_CHEST 92.7%。
### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560 （O2）
- 抓取日期：2026-12-25
- 关键内容：12-04 补丁：Added a special reward for destroying all targets in the game。
### 来源 3：B 社区 — https://quadcarrots.wiki/guides/all-collectible-locations/ + /guides/all-target-locations/ + /guides/hidden-pass-chests-and-secrets/ （C1）
- 抓取日期：2026-12-25
- 关键内容：10 figurines 位置表；25 targets 按区计数与位置；20 chests 7,300 coins；23 coin piles 414 coins；Hidden Pass 1 田 7,777。

## release / price / platforms / multiplayer / FAQ
### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=5152560&l=english&cc=us + 商店页 （O1, O3）
- 抓取日期：2026-12-25
- 关键内容：$5.99；Dec 3, 2026；Windows+Linux；Single-player；13 languages；32 achievements；Very Positive 89% (1,468)；GTX 1050 / 8 GB / 5 GB；R5 1600。
### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560 （O2）
- 抓取日期：2026-12-25
- 关键内容：10-28 "launching on December 3 on Steam and PS5"；11-30 Steam Deck & Steam Machine Verified；12-12 Free Expansion；12-18 Update。
### 来源 3：B 社区 — https://quadcarrots.wiki/guides/platforms-price-multiplayer-and-mods-faq/ （C1）
- 抓取日期：2026-12-25
- 关键内容：PS5 $6.99 / PS Plus 10%；Steam 发售 15% 折扣到 12-17；demo 日期；无 mod/Workshop；13 语言列表；Steam Deck category 3。

---

## 冲突与未核（正文需标注）

| 项 | 官方 | 社区 | 正文处理 |
|---|---|---|---|
| 评测数 | 商店页 1,468（英语）/ 全局 3,187（12-25） | daily-scan 12-25 记 1,446 | 用商店页 1,468 + 89%；提及 recommend API 3,185 |
| Leaving Heights 区名 | 成就 ACH_SELL_ALL_CARROTS_LEAPING_HEIGHTS「Sell all the carrots from Leaping Heights」76.6% | C1 区表无此区名（疑为 The Mesas 或 Cave 旧名） | 引用成就名原样 + 标 [Unconfirmed] 对应关系 |
| The Great Gate 胡萝卜数 | 官方未写 | C1 154,500 / C2 154,000 | 用 C1 数并标 [Community] + 注明社区两说 |
| PS5 价格 | 官方 Steam 公告只说 Steam 和 PS5 同日发布 | C1 $6.99 / PS Plus 10% | 标 [Community] 或 [Unconfirmed] |
| 全成就所需是否 100% | 官方未写 | C1「alternate ending 需 100%」 | 标 [Community] |
| 成就完成率 | API 2026-12-25（例：Gotta Carrot Them All! 29.2%） | C1 旧数（15.7% / 48.5% / 91.2% / 20.4% / 56.6% / 27.6% 等） | **一律用 API 2026-12-25 数** |
| 机器人 angry 触发 | 成就描述只写 "Make a robot angry" 39.3% | C1「摸 10 次」 | 标 [Community] |
| Safe 码 | 官方未写 | C1 详细 | 标 [Community] |
