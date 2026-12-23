# A GAME ABOUT DIGGING A HOLE™ TOGETHER — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-23**（除另注）。层级：**A 官方**（O1–O7） / **B 社区**（C1–C7）。
> 对应矩阵：`keyword-results/agameaboutdiggingaholetogether-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述；Steam 商店页 HTML 抓评测汇总、tag、配置；Steam News 用 ISteamNews API（appid 4018610 近 10 条，2026-09-29 → 2026-12-18）；Steam 成就页抓 20 条成就名与描述；**官方帮助中心 helpdesk.rokaplay.com/help（31 条 FAQ）已抓到全文**。
> 竞品/攻略站正文不作为事实来源（`docs/STRATEGY-内容生产.md` 3.1）：社区攻略站（C1/C2/C3）只用于「社区口径交叉核验」，与官方冲突时以官方为准；官方没有的精确数字在正文标 community-reported 或 [Unconfirmed]。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API
- URL：https://store.steampowered.com/api/appdetails?appids=4018610&l=english&cc=us ；https://store.steampowered.com/app/4018610/
- 抓取日期：2026-12-23（curl exit 0，HTTP 200；API `success: true`）
- 关键内容（字段原样摘录）：
  - `name`: **A Game About Digging A Hole™ Together**；`steam_appid`: **4018610**；`type`: game；`is_free`: false；`coming_soon`: false。
  - `developers`: ["**Mi'pu'mi Games GmbH**"]；`publishers`: ["**rokaplay Select**", "**Shochiku**"]；`website`: https://www.rokaplay.com/。
  - `release_date`: {"coming_soon": false, "date": "**Dec 4, 2026**"}；genres: Simulation。
  - `price_overview`（US）：initial **$5.99**（599）/ final **$5.99** / discount_percent **0**。
  - `platforms`: Windows only（mac false / linux false）。
  - `categories`: Single-player; Multi-player; Co-op; Online Co-op; **Cross-Platform Multiplayer**; Steam Achievements; Full controller support; Steam Cloud; Family Sharing。
  - `supported_languages`: English, French, Italian, German, Spanish - Spain, Japanese, Korean, Polish, Portuguese - Brazil, Russian, Simplified Chinese, Traditional Chinese, Ukrainian（**13 种**）。
  - `recommendations.total`: **285**；商店页 HTML：**All Reviews: Mixed (285) — 60% of the 285 user reviews are positive**。
  - `achievements.total`: **20**；`screenshots`: 9；`movies`: 2；`dlc`: [5366960, 5660710]。
  - `short_description`: "A minimalist game about digging a hole at the beach, now with friends. Dig together, collect resources, sell them, upgrade your equipment and search for a promised treasure buried deep beneath the sand. Play solo or with friends (1 to 4 players), with crossplay."
  - 商店页「About This Game」：Dig deep into the sand, sell what you find, upgrade your equipment and keep digging further and further together (1 to 4 players). Somewhere beneath the beach, a promised treasure is waiting for you.
  - 商店页「Before You Buy」：just like the original, intentionally a small and simple game. **Around 2 to 4 hours of gameplay for your first run**, depending on your playstyle. Play solo or together with up to 3 friends. Simple digging mechanics and a handful of upgrades. **Multiple runs are required to discover the true ending and unlock all achievements. A defined ending. Once you reach the final ending, you can no longer continue digging in that save.**
  - 商店页 popular tags（2026-12-23）：Job Simulator、Online Co-Op、Mining、Incremental、Economy、Simulation、Resource Management、Underground、Co-op。
  - `pc_requirements`：Minimum — OS Windows 10/11 64-bit；Processor Intel Core i5-8300H / AMD Ryzen 7 3750H；Memory 8 GB RAM；Graphics NVIDIA GeForce GTX 1050 Ti / AMD Radeon RX 560；Storage 5 GB。Recommended — OS Windows 11 64-bit；Processor Intel Core i5-9400F / AMD Ryzen 5 2600；Memory 8 GB RAM；Graphics NVIDIA GeForce RTX 3060 / AMD Radeon RX 5700 XT；Storage 5 GB。

### O2：A 官方 — Steam News（ISteamNews API，appid 4018610，近 10 条，2026-09-29 → 2026-12-18）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4018610&count=15&maxlength=3000&format=json
- 抓取日期：2026-12-23（HTTP 200）
- 关键条目与原文摘录：
  - **Patch 1.0.4: Key Failsafe, Achievement Fixes & Holiday Thanks（2026-12-18；含 12-22 更新）** — 文字原文：Key Failsafe: "If a key doesn't spawn correctly, you'll now get it anyway."；"Moles and Archaeological Sets now show up more often. You can now collect all sets within three runs."；"New tutorial posters on the board! They explain the Radar, which tool works best on which soil, the Sticky Steps, and how to share items and money with your friends."；"Achievements like 'Collector' now unlock in multiplayer too."；更新："The Xbox saving fix is here! ... crossplay with all other platforms still works (except Nintendo Switch 2, we need to wait on Nintendo for this.)"；Known Issues：Some players still lose progress on Xbox；save files too big；Steam Deck disconnect。**Patch 1.0.4** 为官方版本号。
  - **Second Quick Update（2026-12-12）** — "Increased backpack capacity across all upgrade levels (**3, 6, 12, 20, 30, 50, 75**)"；"Improved jetpack synchronization in multiplayer"；"Fixed a freezing issue related to autosaving"；"Adjusted Steam achievements"；"Crossplay with Nintendo Switch 2 players is currently unavailable"。
  - **First Quick Update（2026-12-07）** — 自动存档：**every 5 minutes**（可在设置关闭）；存档图标置 postcards 上方；"Adjusted tool cooldowns to recover faster at first and more gradually towards the end"；"Improved Steam Deck performance"；dynamite/water balloon 视觉；死亡/晕？
  - **Launch Weekend: Thanks for Digging In!（2026-12-06）** — 官方承认的四个待改进方向：Multiplayer stability；"Together should mean together"；"More digging, less commuting"；"Upgrades worth chasing"。
  - **OUT NOW（2026-12-04）** — 1 to 4 Players；CROSSPLAY；Dig, Sell, Upgrade；Secrets Underground；老玩家 Steam bundle；Chop Chop Inc. 联动 bundle。
  - **RELEASE DATE REVEALED!（2026-10-20）** — 2026-12-04 发售；Xbox Game Pass day one；Xbox 展示会 IGN x ID@Xbox。
  - **REVEAL（2026-09-29）** — 原作作者 Ben 把开发交给 Mi'pu'mi Games；从零重写以支持多人/跨平台；**Online co-op up to 4 players**；**Crossplay**；bigger world；**Multiple terrain types**；**Four tool categories with more upgrades**；**Collectibles**；**Complete collection back at the beach**；new beach setting。

### O3：A 官方 — rokaplay 帮助中心（官方 FAQ，31 条，2026-12-23 抓取）
- URL：https://helpdesk.rokaplay.com/help/a-game-about-digging-a-hole-together ；索引 https://helpdesk.rokaplay.com/help
- 关键问答（原文要点，逐条）：
  - 发售：**full release**，2026-12-04（**非 Early Access**）。
  - **How long is a run?** "About **2 to 3 hours**, depending on how fast you dig. The game is run-based: you can go down again on the same save, and there is more to find in later runs."（注意与商店页「2 to 4 hours」略有出入，两处均官方口径）
  - 人数：**1 to 4 players**；更多不可；**无本地/分屏**（online only）。
  - **How do I play with friends?** host starts or loads a game and gets a **code** in the game；朋友输入该 code 加入。
  - **Is there crossplay?** Yes；遇到 "incompatible game version" 时确保所有人装最新更新、重启游戏或 Steam。
  - **Who should host?** 网络最好的人；离 host 远的客人在用 jetpack 时更可能 lag。
  - **Do we share money?** "No. Every player has their own money. You can drop money or items for your friends to pick up."
  - **How do I kick a player?** Press **Q** on keyboard or **Y** on controller。
  - **Something feels off in multiplayer?** Leave the game, restart it and join again。
  - **How do I save my progress?** "Walk to the shop on the left and interact with the **Greeting Cards**. A save icon above the cards shows you where to save. You can save at any time. The game also saves **automatically every 5 minutes**. You can turn autosave off in the settings. Save often, especially before quitting the game or trying something risky."
  - 可玩测试存档不带入正式版。
  - **I lost my progress?** 官方正在调查；提交 bug 表单并附 `C:\Users\USERNAME\AppData\Local\A Game About Digging A Hole Together\Saved\SaveGames` 与 `...\Saved\Logs`。
  - **My shovel overheats all the time?** "Cool down at the **kiddie pool** on the surface, take **cold drinks** with you and upgrade your **heat capacity** in the shop."
  - **Which tool is best for which ground?** 看商店里铲子升级上方的图表；"The first shovel stays useful for sand for quite a while."
  - **I can't get through a big rock?** "Use **dynamite**. The **hammer** is for the deepest dirt, not for rocks."
  - **Some walls can't be dug at all?** 故意的；如 small mineshafts 不能挖穿，找别的路。
  - **How do the Sticky Steps work?** "Place them in the wall and stand on them. You can't climb them like a ladder."
  - **How does the scanner work?** "It works on its own and lights up when something is close."
  - **How do the keys work?** "There is **one key per run**. Keep playing on the same save to collect **all three**. Players found them **deep down, in the rock layer and further below**."
  - **I can't find the key anywhere?** known bug：有时钥匙找不到；先 "start a new or another run"（1.0.4 已加 failsafe）。
  - **崩溃/无法启动**：重启游戏与 Steam → 重启 PC → 更新显卡驱动 → Steam 验证文件完整性 → 重装；笔记本低 FPS：Windows 设置 → 系统 → 显示 → 图形 → 选择游戏 → 高性能。
  - **当前 Known Issues（官方列表）**：Saves not working or progress lost；Multiplayer: upgrades or progress from friends don't carry over to a new session；Keys sometimes can't be found；Crossplay connection problems；Falling through the world, open voids, teleporting in multiplayer。
  - 语言：English, German, French, Italian, Spanish (Spain), Brazilian Portuguese, Polish, Russian, Ukrainian, Japanese, Korean, Simplified Chinese, Traditional Chinese（13 种）。
  - 手柄：full controller support；是否用 AI 制作：No；steam 成就是：Yes。
  - 组队找人：Steam "Looking for Group" 子论坛 或 Discord https://discord.com/invite/rokaplay 。
  - 开发者博客（1.0.4 公告原文）："Check out our FAQ and help center [url=https://helpdesk.rokaplay.com/help/a-game-about-digging-a-hole-together]"。

### O4：A 官方 — Steam 成就页（20 条，含官方描述；2026-12-23 抓取）
- URL：https://steamcommunity.com/stats/4018610/achievements/
- 全 20 条（api_name / 名称 / 官方描述）：
  1. ACH_ACHIEVEMENT — Achievement unlocked — Unlock any other achievement
  2. ACH_ASSEMBLY_REQ — Some Assembly Required — Complete a collection set
  3. ACH_WINNER — A Winner is You — Get the good ending
  4. ACH_BLINGKING — Bling King — Complete a run wearing the Bling outfit
  5. ACH_SEEN_THINGS — Can't Unsee — I can see that you can see me
  6. ACH_COLLECTOR — Collector — Fill the exhibition space by finding all collectibles
  7. ACH_DEMOLITION_DEMON — Demolition Demon — Throw 100 bombs (dynamite or pineapple)
  8. ACH_DESTROYER_OF_WORLDS — Destroyer of Worlds — Destroy 100 ores
  9. ACH_GO_GETTER — Go-Getter — You started the game!
  10. ACH_LIFE_WORK_BALANCE — Work-Life Balance — Stay idle for 5 minutes
  11. ACH_MAX_EFFICIENCY — Maximum Efficiency — Fully upgrade all Tools, Jetpack, Backpack and Heat Capacity
  12. ACH_MICROTRANSACTION — Microtransactions — Dropped $1
  13. ACH_MINTED — Minted — Hold at least $5.000 on your person
  14. ACH_ON_YOUR_WAY — On your way — Dig a very deep hole
  15. ACH_OVERACHIEVER — Overachiever — Unlock all other achievements
  16. ACH_GANS_OUT — Sun's out, Gans out — Equip the Goose outfit
  17. ACH_SENSITIVE — Sensitive — Change your look sensitivity
  18. ACH_SMELL_OF_SUCCESS — The Smell of Success — Dig 13.37 meters deep
  19. ACH_SPLASH_DMG — Splash Damage — Throw 100 water balloons
  20. ACH_TRIED_AND_DIED — Tried and Died — You died!

### O5：A 官方 — Shochiku Games 发售公告（2026-12-04）
- URL：https://game.shochiku.co.jp/news/dig-deeper-together-a-game-about-digging-a-hole-together-launches-today/
- 抓取日期：2026-12-23（HTTP 200）
- 原文要点：officially launch on **Friday, December 4, 2026, at 11:00 PM JST**；available on **PC (Steam / Epic Games Store / Xbox on PC), PlayStation 5, Xbox Series X|S, and Nintendo Switch 2** for **$5.99**, and playable on **Xbox Game Pass from day one**；online co-op for up to 4 players；developed by Mi'pu'mi Games, co-published with rokaplay select。

### O6：A 官方 — rokaplay 发售日新闻稿（2026-12-04，Games Press）
- URL：https://www.gamespress.com/nl/A-Game-About-Digging-A-Hole-Together-releases-today
- 抓取日期：2026-12-23（HTTP 200）
- 原文要点：Darmstadt, GERMANY – December 4th, 2026；up to four players；**$/€ 5.99 via Steam, the Epic Games Store, and PC XBOX, as well as for PlayStation 5 and XBOX Series X|S**；"The game will release on **Nintendo Switch 2 in early 2027**."；also available on the Xbox Game Pass。

### O7：A 官方 — 开发者公告引用的 FAQ（含 1.0.4 原文）
- URL：https://store.steampowered.com/news/app/4018610 （Patch 1.0.4 公告文本，见 O2）；帮助中心见 O3。
- 关键：Patch 1.0.4 明确说 "Nintendo Switch 2 ... on a different game version ... Patches always take a lot longer to get approved on Nintendo"；"crossplay ... except Nintendo Switch 2"（截至 2026-12-18；12-22 更新仍在等 Nintendo）。

---

## 官方未公布 / 待验证（正文必须标 [Unconfirmed]）

- 矿石/物品的官方价格表、固定升级价格（商店不公布）。
- 各层（sand / packed sand / gravel / rock …）官方深度数值。
- 隐藏成就「Can't Unsee」触发点精确位置（官方描述只有 "I can see that you can see me"；社区称在一棵树后/相机）。
- 完整结局流程细节、第三把钥匙精确位置（官方只说「在 rock layer 及更深处」）。
- 猪 piggy bank、bedroom items 5 个、1.0.4 前背包数值等社区口径数字。

---

## 社区源（B 级，仅作交叉核验，不作事实来源）

### C1：digging-a-hole-together.wiki（社区专属 wiki，83 URL sitemap，2026-12-23 抓取）
- https://digging-a-hole-together.wiki/guides/digging-a-hole-together-money-guide — 社区口径：钱 = 卖矿石/发现物 + 完成 run 的 starting bonus；价值/格优先；湿沙→金/银；深处铂/宝石；green teleporter 约 100 m；piggy bank 只有打碎它的玩家拿到钱；卖 collectibles。
- https://digging-a-hole-together.wiki/guides/a-game-about-digging-a-hole-together-how-to-find-keys — 社区口径：scanner 方块=距离、光环=方向，三环=正对；红色=钥匙或其他重要物体；**每 run 一把钥匙**；钥匙在 rock layer 或更深；钥匙不出现的 bug 官方 workaround 是开新 run。
- https://digging-a-hole-together.wiki/guides/a-game-about-digging-a-hole-together-how-to-complete-a-run — 社区口径：到达底部房间、三把锁门；0–2 把钥匙 = standard ending（beach 重置、下一 run bonus）；**3 把钥匙同存档 = good ending**；收集品 set 在 1.0.4 后 3 run 内可集齐；bedroom items 5 个、每 run 1 个（社区报告，官方未确认）。
- https://digging-a-hole-together.wiki/guides/digging-a-hole-together-best-upgrades — 社区口径：backpack 与 jetpack 最优先，heat capacity 次之；工具阶梯 shovel → drill（gravel+）→ hammer（deepest dirt）→ jackhammer；dynamite 开石头；lamps 一次性；cold drinks 急降温；water balloons 灭 lava；Sticky Steps 非梯子。
- https://digging-a-hole-together.wiki/guides/digging-a-hole-together-vs-original — 社区口径：原作 2025-02-07、$4.99、单机、花园、10 成就；Together 2026-12-04、$5.99、1–4 人 online only、海滩、repeatable runs、21 成就（Steam/Xbox）。
- https://digging-a-hole-together.wiki/guides/digging-a-hole-together-tips — 社区 15 条提示（读前注意：该站为 AI 辅助生成风格，数字仅社区口径）。
- https://digging-a-hole-together.wiki/guides/a-game-about-digging-a-hole-together-goose-outfit — 社区口径：完成 3 次 run 后池子后面出现蛋 → 第 4 run 拿 Goose 装 → "Sun's out, Gans out"。

### C2：Steam 社区指南（5 篇，2026-12-23 抓取）
- https://steamcommunity.com/sharedfiles/filedetails/?id=3850760025 — "how to get rich"（step 1 mining — 玩梗帖）
- https://steamcommunity.com/sharedfiles/filedetails/?id=3858088982 — "How to get GOOSE outfit"：第三 run 完成后，泳池后方出现蛋；需 jetpack 飞到破蛋上方拿 nest 的小蛋 → $500；之后完成该 run 才解锁 Goose outfit 与成就 **Sun's out, Gans out**（作者称 "this game is glitched as hell"）。
- https://steamcommunity.com/sharedfiles/filedetails/?id=3851214041 — "FRIED EGG"；https://steamcommunity.com/sharedfiles/filedetails/?id=3852359272 — "Teleporter"（洞穴地图截图）；https://steamcommunity.com/sharedfiles/filedetails/?id=3853766892 — "can't unsee"：树后相机，用 jetpack 飞到镜头前触发。

### C3：Steam 商店页评测汇总（同一来源 O1，作社区口径引用）
- All Reviews Mixed (285)，60% positive（2026-12-23）。无需另列 URL。

### C4：warpnav.com — 游戏中译攻略（社区，2026-12-23 搜索结果，未作事实依据）
- https://warpnav.com/digging-hole-together-guide — 21 项成就 / 三把钥匙好结局 / 升级顺序（社区口径）。

### C5：gametruth.com — Beginner Guide（社区，2026-12-23 搜索结果）
- https://www.gametruth.com/guides/digging-a-hole-together-save-tools-cooling-guide/ — save/tools/cooling。

### C6：tahalog.com — 日文序盤攻略（社区，2026-12-23 搜索结果）
- https://tahalog.com/blog/digging-a-hole-together-beginner/ — セーブ場所・シャベルの過熱。

### C7：psnprofiles / truetrophies（ trophy 聚合，2026-12-23 搜索结果；Cloudflare 403 未直抓）
- 社区搜索摘要：PS5 19 奖杯（1 plat / 8 gold / 6 silver / 4 bronze），含 "Didn't refund the game"、"Overachiever" 等名；**与 Steam 成就页的 20 条不完全一致**（Steam 无 "Didn't refund the game" 等名），所以正文只写 Steam 官方 20 条，PS/Xbox 奖杯数标社区口径。

---

## 事实缺口清单

| 缺口 | 现状 | 处理 |
|---|---|---|
| 官方价格表/升级数值 | 未公布（O3、社区 C1 都说商店不显示价格） | 正文写「价格随 run 变化/官方未公布」，不编 |
| 各土质层深度 | 无官方数值 | 只写官方「工具选对土质」「rock layer 以下」 |
| Switch 2 发售日 | O5 说同日发售；O6 说 early 2027；O1/O2 的 1.0.4 说 Switch 2 版本不同步 | 正文如实写冲突与最新状态（截至 2026-12-23 官方仍在等 Nintendo） |
| 全部 21 项成就 vs 20 条 Steam | Steam 成就页 20 条 | 只列 20 条官方；社区说 21 项（含 Xbox/PS 差异）标社区口径 |
| 时间线 | 官方 news 10 条已抓到 | 已够 |
