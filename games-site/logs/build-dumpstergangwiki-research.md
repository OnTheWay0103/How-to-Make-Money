# Dumpster Gang Wiki — 建站前事实包（research packet）

> 站点：`dumpstergangwiki/`（https://dumpstergangwiki.vercel.app）｜任务：建站前研究（不写攻略、不改代码、不部署）
> 事实基准日：**2026-12-20**｜对应交付：`keyword-results/dumpstergang-matrix.md`、`keyword-results/dumpstergang-sources.md`
> 层级：**[Official]** = A 级官方（Steam 接口/商店页/官方公告/官网/开发者访谈）；**[Community]** = 玩家评测/讨论/第三方 wiki；**[Media]** = 媒体报道；**[Editorial]** = 编辑判断；**[Unconfirmed]** = 未核实/未公布。
> **写作红线**：每条事实必须能指回本文件里的 URL + tier；标 [Unconfirmed] 的不许写成事实；第三方攻略站（C6）多为自动生成且互相冲突，只能标 Community-reported，不能当官方事实。

## 0. 源速查（完整版见 `keyword-results/dumpstergang-sources.md`）

| 编号 | 层级 | 内容 / URL |
|---|---|---|
| O1 | Official | Steam appdetails appid 2870790 — `https://store.steampowered.com/api/appdetails?appids=2870790&l=english&cc=us` |
| O2 | Official | Steam 商店页 — `https://store.steampowered.com/app/2870790/Dumpster_Gang/` |
| O3 | Official | Steam News API 14 条官方公告 — `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2870790&count=50&maxlength=0&format=json`；单条 `https://store.steampowered.com/news/app/2870790/view/<gid>` |
| O4 | Official | 官网 `https://playdumpstergang.com/`；Press Kit `https://playdumpstergang.com/press-kit`；主机公告 `https://playdumpstergang.com/dev-blog/console-release-announcement-10-28-2026`（2026-10-28） |
| O5 | Official | Xbox Wire 开发者专访（2026-12-18）`https://news.xbox.com/en-us/2026/12/18/dumpster-gang-on-pc/` |
| O6 | Official | 成就全局完成率 `https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=2870790` + `https://steamcommunity.com/stats/2870790/achievements` |
| O7 | Official | 开发者置顶帖（Skedog [developer]，2026-12-03，updated 12-09）`https://steamcommunity.com/app/2870790/discussions/0/567052848806960463/` |
| O8 | Official | Demo appdetails appid 4895870 — `https://store.steampowered.com/api/appdetails?appids=4895870&l=english&cc=us` |
| C1 | Community | Steam 讨论区玩家帖 — `https://steamcommunity.com/app/2870790/discussions/` |
| C2 | Community | Steam 用户评测 — `https://steamcommunity.com/app/2870790/reviews/?browsefilter=toprated` / `?browsefilter=mostrecent`；摘要见 O2 |
| C3/C4/C5/C6 | Community | dumpstergang.wiki / dumpstergangs.wiki / wikily.gg / 第三方攻略站（仅 awareness） |
| C7 | Media | Gamemeca / Notebookcheck / TheBigBois 等 |
| C9 | Community（第三方） | SteamDB / steamplayerstats 等并发数据 |
| C10 | Official（Trash Day 自己的官方） | Trash Day appdetails appid 3314580 — `https://store.steampowered.com/api/appdetails?appids=3314580&l=english&cc=us` |

---

## 1. 游戏基础（全部 [Official]，O1/O2/O4）

- 名称 **Dumpster Gang**；Steam appid **2870790**；类型 game；非免费；**$9.99 USD**（O1 `price_overview.final=999`, `discount_percent=0`，2026-12-20 已无折扣）。O1。
- 开发者 **Coyote House Games**；发行商 **Curve Games**（O1 `developers`/`publishers`；O4 press kit）。团队两名开发者 **Sam 与 Jake**，大学同学；Sam 曾任 *Midnight Ghost Hunt* game director 并做过 VFX；Jake 做过近十年动画项目（Marvel、Warner Music 等客户）。O4 press kit、O5。
- 类型标签（O1 `genres`）：Action, Casual, Indie, Simulation。玩家标签（O2）：Multiplayer, Online Co-Op, Funny, Simulation, Physics, Co-op, Exploration, Adventure, Action, Loot, Sandbox, Character Customization, 3D, Cute, Casual, Platformer, Comedy, Colorful, Singleplayer, 3D Platformer。
- 简述原文（O1 `short_description`）："Play as a gang of mischievous raccoons in this chaotic co-op sandbox for 1-4 players. Complete ridiculous missions, steal everything you can carry, and outsmart a relentless Exterminator determined to throw your gang behind bars."
- 商店长描述要点（O1 detailed_description）：knock over trash cans / steal shiny junk / raid snacks / commit tiny crimes；**Sprint, climb walls, crawl through vents**；"Pick up, throw, steal, or smash nearly everything you find"；1–4 人合作，可 solo；合作抬重物、解谜、**rescue captured teammates**；"Cause enough chaos and the Exterminator will hunt you down. Outsmart his traps, escape capture, and rescue your friends"；"Return home after every mission to customize your raccoon, **unlock hats with unique abilities**, and decorate your hideout with every ridiculous item you've stolen."
- 特色表述（O3 2026-12-03 发售公告）："Commit tiny crimes with up to 4 friends / Scurry, sprint, climb, and steal everything in sight / Outsmart a relentless Exterminator or FIGHT BACK / Customize your raccoon: goofy hats, body types, you name it! / Hoard stolen junk and build up your base of operations"。
- 首发捆绑包合作游戏（O3 2026-12-03）：Human Fall Flat、Escape the Backrooms、Goat Simulator 3、YAPYAP、Super Battle Golf、Satisfactory。
- 语言（O1 `supported_languages`，10 种）：English, Simplified Chinese, French, Italian, German, Spanish - Spain, Japanese, Korean, Portuguese - Brazil, Russian。v1.0.1 为简体中文加了官方 QQ 群链接（O3 v1.0.1）。
- 商店媒体（O1）：**9 张截图、2 个视频**；官网有 5 张截图 + 截图 zip（O4 press kit 链接）。
- 版权行（O1 `legal_notice`）："DUMPSTER GANG © 2026 Coyote House Games... Developed by Coyote House Games. Published by Curve Games."
- 官网社交（O4）：Discord `https://discord.gg/dumpstergang`、Reddit `r/PlayDumpsterGang`、YouTube `@playdumpstergang`、X `@DumpsterGangHQ`、Bluesky、TikTok、Twitch、Instagram、Facebook。
- 评测（O2，2026-12-20 抓取）：**"All Reviews: Very Positive (1,845) - 94% of the 1,845 user reviews for this game are positive."** O1 `recommendations.total=1845`。

---

## 2. 发售、价格、平台与 Game Pass [Official]

- **PC 发售日 2026-12-03**（O1 `release_date: Dec 3, 2026`；O2 "Release Date: 3 Dec, 2026"；O3 发售公告时间戳 **2026-12-03 18:00:45 UTC** = 10:00 AM PST，可作为「release time」锚点）。O4 press kit："PC December 3rd, 2026; Consoles March 2027"。
- **价格**：$9.99 USD / €9.99 EUR / £7.99 GBP（O3 2026-12-01 公告原文；O4 press kit；O1 USD 当前 $9.99）。**首发 15% 折扣到 2026-12-17**（O3 12-15 Steam Deck 公告原文 "Pick up the game by Dec 17th to snag a limited time 15% launch discount!"；O3 12-01 公告 "limited time 15% discount for launch!"）。折扣后价格在 O1 当前已恢复原价（`discount_percent: 0`）。
- **PC 平台**：**Steam**、**Xbox on PC**（Xbox app）、**PC Game Pass** 首发（O4 10-28 公告："💻 PC DECEMBER 3, 2026 — Steam / Xbox on PC & PC Game Pass"；O5 2026-12-18："Available now for XBOX PC and with PC Game Pass."）。O5 标题称 PC Game Pass 可用。
- **主机平台（2027 年 3 月，无具体日）**：**PlayStation 5**、**Xbox Series X|S & Xbox Game Pass**、**Nintendo Switch 2**（O4 10-28 公告；O4 press kit 列 "PlayStation 5, Nintendo Switch 2, Xbox/Xbox on PC"；O4 首页 "Coming to Consoles March 2027!"）。官方在 **Nintendo Indie World Showcase** 公布主机版（O4 10-28 公告）。
- **未公布**：Switch 1 / Xbox One 版本；主机版价格；主机版具体发售日；实体版 [Unconfirmed]。O1 `platforms` 只有 windows true，mac/linux false。
- **愿望单里程碑**（O3）：100,000（2026-09-09）→ 200,000+（2026-10-26）→ 300,000（2026-11-18）→ 400,000（2026-12-01、12-02/12-03 称 over 400,000 wishlisted）。
- **公告最早就发售日**：2026-08-26 "Dumpster Gang is coming December 2026" → 2026-10-19 demo 公告确认 "Our full game releases on December 3rd!!!" → 2026-10-26 "Dumpster Gang releases December 3rd!"。O3。
- **Xbox Game Pass 层级**：O4 仅写 "Xbox Game Pass"（主机 2027-03）；具体档位/是否含 Ultimate 官方未细说 [Unconfirmed]。

---

## 3. 联机、跨平台、邀请、Mod、匹配 [Official + Community]

**官方可确认（O1 categories）**：
- Single-player(2)、Multi-player(1)、Co-op(9)、**Online Co-op(38)**、Steam Achievements(22)、**Full controller support(28)**、Custom Volume Controls(68)、Stereo Sound(69)、Steam Cloud(23)、Family Sharing(62)。
- **没有** Local Multi-Player(49) / Shared/Split Screen(24/37/44) → Steam 页面只列 **在线合作**（无本地分屏）；**没有** Cross-Platform Multiplayer(27)；**没有** Steam Workshop。
- 人数：**1–4 人**（O1/O4/O8 均写 1–4；O3 12-03 "up to 4 friends"；O3 10-19 Demo 公告 "Play with up to 3 friends online"）。
- 邀请方式：**Steam 好友邀请** + **游戏内 invite code**（O3 v1.0.1 修了 invite code 粘贴带空格失败；v1.0.2 修了满房 lobby 时 invite code 失效、关了游戏接 Steam invite 偶发 unknown error；O7 开发者置顶帖把 "invite codes AND Steam friend invites don't work" 列为可排查问题）。
- 联机报错官方排查（O7，[developer] Skedog）：
  - "Unable to join ANY lobby (invite codes AND Steam friend invites don't work)/"Online Services Limited"" → ① 系统时钟同步（Windows Date & Time 开 "Set time automatically"）；② 更新 Steam 客户端（去 Steam 官网重下安装包强制更新）。
  - "Game opens for a few seconds and then closes" → Steam 校验游戏文件；更新 Steam；确认 Steam 安装目录无 `steam.cfg`、快捷方式无 `-noverifyfiles`/`-nobootstrapupdate`。
  - "Failed to start process for this game: "An Application Control policy has blocked this file"" → Windows Security > App & browser control > Smart App Control settings。
- 跨平台：
  - Steam 页**无** Cross-Platform Multiplayer 标签（O1）；O3/O4/O5 全部公告/访谈**未提** crossplay。
  - **Steam ↔ PC Game Pass 交叉联机：[Unconfirmed]**（无官方来源；第三方 xpjournal 称开发者 12-03 在论坛确认但未找到原帖，其他多家第三方写未确认）。
  - **主机 ↔ 主机 / 主机 ↔ PC 跨平台：[Unconfirmed]**（主机 2027-03 才出）。
- 匹配/野排：**无公开匹配/服务器浏览器**；社区评测 Raccosmo（79.6h, 12-03, 60 helpful）与 WarlockEngineer（14.1h, 12-04, 34 helpful）称没有 matchmaking/randoms；玩家常去 Discord 组队。O2/C2。
- 本地分屏：**Steam 仅在线合作**（O1）；玩家在 Steam 讨论区请求 "Split screen local co-op please!"（el2barto, 2026-12-03）。[Community 需求，非官方功能]。
- Mod：无 Steam Workshop（O1）；评测 Zē Sēthis（12-04, 58 helpful）请求 Workshop；`dumpster gang mods more players` 的第三方 mod 页（projectmods.io 4–10 人）未证实、疑自动生成 [Unconfirmed]。`dumpster gang multiplayer mod` 无官方内容 [Unconfirmed]。
- 并发在线（steam charts/steamdb）：官方 API 无并发数据；第三方称峰值 ~12,200–12,700（12-06 前后）[Unconfirmed, third-party, C9]。

---

## 4. 试玩 Demo [Official]

- **Dumpster Gang Demo**，Steam appid **4895870**，type demo，**免费**，上线 **2026-10-19**（Steam Next Fest；O8 `release_date: Oct 19, 2026`；O3 10-12/10-19 公告）。
- 内容（O3 10-19 公告 / O8 detailed_description）：
  - **suburban home**（"Invade a suburban home. Ruin the garden, eat trash, make… coffee?!"）
  - **rural farm**（"Wreak havoc on a rural farm. Wondering whether you can milk cows or kidnap the chickens? That's weirdly specific but YES, YOU CAN."）
  - **forest training grounds**（"Sharpen your raccoon skills in the forest training grounds."）
  - 外观："a choice selection of dashing skins and evocative emotes from our cosmetic system"
  - 支持 **1–4 人在线合作**（O8 categories 含 Single-player/Multi-player/Co-op/Online Co-op/Full controller support；O3 10-12 "the demo features online multiplayer for up to 4 players!"）。
- 2026-12-01 公告仍说 "the demo is still available to play on our Steam page"（O3）；未宣布下架。
- Demo 时长：未公布 [Unconfirmed]。Demo→正式版存档继承：未公布 [Unconfirmed]（Steam 讨论区有俄语帖 "Сохранения из ДЕмо в полную версию" 2026-12-17 询问）；Demo 与正式版联机是否互通 [Unconfirmed]（讨论区 che2wica 2026-12-04 称 demo 能联机、正式版不能）。
- Demo 是否在 Xbox on PC / PC Game Pass 提供：O3 只提 Steam 页 demo；第三方称有 Xbox PC demo [Unconfirmed]。
- 官方 Demo 公告（O3 11-26 前身 10-26）说正式版 "More maps, more content, more… raccoons?"（未给完整清单）。

---

## 5. PC 配置与 Steam Deck [Official]

**PC 配置（O1 `pc_requirements`）**：
- 最低：64-bit OS；**Intel Core i5-4670K (4*3400) / AMD FX-8350 (4*4000)**；**8192 MB RAM**；**GeForce GTX 1050 (2048 MB) / Radeon RX 550 (4096 MB)**；**DirectX 12**。
- 推荐：64-bit OS；**Intel Core i5-10600K (6*4100) / AMD Ryzen 5 2600 (6*3400)**；**12288 MB RAM**；**GeForce GTX 1660 Ti (6144 MB) / Radeon RX 5700 (8192 MB)**；**DirectX 12**。
- 存储占用：O1 未列 Storage 字段 [Unconfirmed]（第三方称 ~3.3 GB，Microsoft Store 口径，未验证）。
- 手柄：**Full controller support**（O1）。Steam Deck Verified（见下）。Mac/Linux 无官方版本（O1 platforms mac/linux false）；玩家讨论区有 Linux/Ubuntu 崩溃帖（loof, 2026-12-12）与 Linux 运行反馈（demo board），但 Lua/Proton 兼容性属社区 [Community]。
- **Steam Deck Verified**：2026-12-15 官方公告（O3 gid 1851729137134652）："We're pleased to announce Dumpster Gang is now officially Verified for Steam Deck!"；"thank you Valve for blessing us with the green tick on our store page!"；v1.0.1 已 "Increased text size in settings menu and certain UI popups to improve Steam Deck experience"（O3）。O2 商店页含 Verified 标记。
- 性能讨论：Steam 讨论帖 "This game studder for anyone else?"（Stolen1st, 2026-12-13，9950X3D + 5090 仍卡顿）；"Fatal error."（Invictum Zekken, 2026-12-04，Win10 启动失败，Demo 正常）；"crashing during certain missions"（Berry, 2026-12-03，office 地图崩溃）；"Game Error since Update"（Caizananr, 2026-12-09，v1.0.1 后 Smart App Control 拦截）。[Community]

---

## 6. 操作与核心玩法 [Official]

- 移动/探索：**Sprint, climb walls, crawl through vents**；"reach places only a raccoon could"（O1/O3）。官网："Navigate detailed environments built for vertical traversal. Scale rooftops and turn everyday human infrastructure into your personal playground."（O4）。
- 互动："Pick up, throw, steal, or smash nearly everything you find"（O1）；"Knock over trash cans, steal shiny junk, raid snacks, commit tiny crimes"（O1）。
- 合作：一起搬重物（heavy loot）、解谜、救被抓队友（O1/O4/O5）；互相背叛/意外喜剧（O1 "Betrayals, disasters, and hilarious accidents are all part of the job"）。
- **bark 键**："There's even a dedicated button to bark whenever you like"（O3 11-26）。bark 的具体作用含帽子联动（如 Captain Hat 社区说法，官方未证实）。
- 新增官方动作（O5 开发者访谈）：可以 **throw objects at the Exterminator, jump onto him and start biting and scratching him**；**set banana peel traps**；**hit him in the shins with golf clubs**。
- 任务后返回基地：装饰基地（"Return to base after every mission and decorate it with all the junk… uh, TREASURE you've stolen" O3 11-26）；偷来的物品**永久**回到基地（O5："everything you steal goes back to your home base permanently"）；"if you steal 10 plastic flamingos, you now have 10 flamingos to use as decorations back at home!"；偷 specific items 解锁较大件家具如 **trampolines and pianos**（O5）。
- 精确键位（WASD/Space/Shift/Ctrl/E/G/LMB/RMB/Q 等）来自第三方攻略站 [Community-reported, 未官方复核]；官方只确认 "dedicated button to bark" 与 "Full controller support"。写作时如需键位表，必须标 Community-reported 并建议游戏内查看，或写「以游戏内设置/教程为准」。

---

## 7. 任务/地图（官方名称来自 O3/O6/O1；细节层级已标）

### 7.1 10 个主线任务（[Official] 名称来自 O6 成就；完成率来自 O6 全局统计，2026-12-20）

| 官方任务名 | 成就 api_name | 通关完成率 | 100% 挑战完成率 | 地图类型（api_name 前缀） |
|---|---|---:|---:|---|
| **Welcome to the Gang** | beat_house_1 | 88.3% | 20.6% | house |
| **Time to Clock In** | beat_office_1 | 68.9% | 8.2% | office |
| **A Rainy Robbery** | beat_house_2 | 56.5% | 7.8% | house |
| **Cut the Power** | beat_office_2 | 31.8% | 4.0% | office |
| **Working on the Farm** | beat_farm_1 | 80.3% | 14.2% | farm |
| **Campfire Capers** | beat_farm_2 | 48.4% | 5.5% | farm |
| **Back to School** | beat_school_1 | 78.3% | 10.4% | school |
| **Snow Day** | beat_school_2 | 39.8% | 4.8% | school |
| **Behind Enemy Lines** | beat_hideout_1 | 25.1% | 3.4% | hideout |
| **Belly of the Beast** | beat_hideout_2 | 21.2% | 2.8% | hideout |

- 官方确认 **10 个主线任务**（O6 `crown_master` 描述 "Beat all 10 main missions without ever losing the crown."）与**每关 optional challenges**（10 个 "… - 100%" 成就描述 "Complete every optional challenge in …"）。O6。
- **主线顺序**：官方成就表未明示通关顺序；社区攻略站多按 Welcome to the Gang → Time to Clock In → A Rainy Robbery → Cut the Power → Working on the Farm → Campfire Capers → Back to School → Snow Day → Behind Enemy Lines → Belly of the Beast（与 internal_key 顺序一致）[Community-reported]；写作可按该顺序但标 Community。
- 官方公告里提到的任务/地图名（O3）：**"The Front Spaces"**（v1.0.1 与 v1.0.2 称 "missions"）、**"Back to School"**、**"A Rainy Robbery"**、**"Time to Clock In"**、**"Cut the Power"**、**"Festive Felons"**（v1.0.2）、**"Autumn Antics"**（v1.0.2 "Adjusted rooster count in 'Autumn Antics'"）。"Snow Day" 另有讨论帖。
- **Bonus missions**：官方成就 `all_bonus` "Every Bonus Mission" — "Beat every bonus mission."（7.0%）；玩家评测 Feena（2026-12-18）称通关主线后追加 bonus missions 且 "extremely challenging"；讨论帖 Aru（2026-12-10）称 "Autumnal Antics bonus level"。官方公告点名 **Autumn Antics** 与 **Festive Felons**；第三个 **The Front Spaces** 被 v1.0.1 称为 mission。**Bonus 总数（第三方称 5 个）与完整清单 [Unconfirmed]**。
- 关卡/目标细节（来自 C6 第三方攻略站 & C1 讨论，**全部标 Community-reported，未官方复核**）：
  - **Welcome to the Gang**：敲翻垃圾桶、篮球投进篮筐（"play basketball"；一说需 3 球，一说任意可投物）、吃花园作物、堵马桶、煮咖啡、偷割草机（多人）等；可选挑战含限时。
  - **Working on the Farm**：给奶牛挤奶到桶、抓鸡、砸蛋、搜农舍厨房；可选挑战有 12 分钟内完成、**horseshoes**（把 4 个不同马蹄铁扔进谷仓后目标）、破坏 4 个 Exterminator 捕鼠夹。
  - **Campfire Capers**：喂 guard dog 变友好（bean can / corn / marshmallow 各攻略说法不一）、**roast marshmallows**（地下室拿棉花糖袋 + 屋外树枝 + 小屋 gas lighter，在拖拉机旁的 campfire 烤并吃）、打 propane tank 5 下再点火、吃罐头等。官方只确认 campfire/烤棉花糖活动（O4 首页）与狗可 friendly（O3 v1.0.2）。
  - **Time to Clock In**：社区讨论提到 Manager's office / cafeteria 钥匙与 ID 卡（The Silent Type 2026-12-08 称可能 soft lock）；v1.0.1/v1.0.2 修该关碰撞。
  - **Snow Day**：玩家帖提到 fire alarms（Red_Stag_07 2026-12-17 称只找到一个火警无法完成）与 crown 进度 bug（xApolo 2026-12-09）。
  - **Behind Enemy Lines**：Jimothy 相关（见 §9）；讨论帖 MouseTrapp（2026-12-19）称 "blue key dropped when I took out joe but i cannot find the orange key"。
  - **Festive Felons**（圣诞 bonus）：社区称目标含烤/吃火鸡、提前拆礼物、收集拐杖糖、偷 **Santa's hat**（等 Exterminator 掉帽时机）；戴 Rudolph 鼻子的 guard dog 守狗屋钥匙。**Santa's hat 目标仅 Community [Unconfirmed]**。
  - **`how to make apple cider`**：**未找到任何官方或社区来源** → 写稿 MUST 标 [Unconfirmed] / 无可核实步骤，不得编造。
  - **`rodeo ride`**：第三方称指骑到 Exterminator 背上（Cowboy Hat 减半体力消耗）；官方无 "rodeo" 字样 → [Community-reported, Unconfirmed]。

---

## 8. Exterminator、chaos 与对抗 [Official + Community]

- 触发：**"Cause enough chaos and the Exterminator will hunt you down."**（O1）；官网 "You're public enemy number one. Avoid capture, dodge traps, and prove that the exterminator can't outsmart a master raccoon."（O4）。
- 玩家被抓可被关押，队友可营救；全员被抓可能失败（O1 "rescue captured teammates"；O6 成就描述 "without ever losing the crown"；C2 Feena："If all of you get caught, you'll lose the game"）。
- 反击（O5，开发者 Jake 原话）："You can throw objects at the Exterminator, jump onto him and start biting and scratching him"；"set banana peel traps, and hit him in the shins with golf clubs." O3 发售公告："Outsmart a relentless Exterminator or FIGHT BACK"。
- 官方说法 Exterminator 名字：v1.0.1 公告称 "Exterminator"（"The manager's portrait item should no longer clip through the floor when stepped on by the Exterminator"）；社区称 **John Exterminator** / **John**（O3 引用玩家评论 "bullying poor John Exterminator" 出现在 12-09 公告正文里——官方公告自己复述了 "bullying poor John Exterminator"！；C1 MouseTrapp 称 "joe"/"john"；第三方称 John）。可用 "John Exterminator" 并标 Community/公告复述。
- 平衡/修复（O3）：v1.0.2 "Exterminator pathing fixes on various maps"；"The crown hat now stays on through certain explosions"；"The dog no longer shows its angry effects when it's friendly"；v1.0.1 "The dog should no longer occasionally cause the raccoon to vanish when playing fetch"；"Fixed a rare crash on some Windows 10 PCs without XBOX Game Bar"；"Wooden stool collision fixed… (kitchen freezer)"。
- 社区反馈：Exterminator 太粘人/压力大 —— Myoz（2026-12-10）："The exterminator block the free roam about 50-70%. And he is mostly exactly where you are... So you're hiding most of the time..."；Tiny Riiiick（2026-11-07）："it feels like he has been dialed up to 11... you barely have any time before the Exterminator arrives."；玩家建议加第二只 Exterminator（MrShersh, 2026-12-09）。也有人嫌 3–4 人太简单（同帖）。C1。
- **AI 相关**：`dumpster gang game ai` 可指游戏内 Exterminator AI（官方 patch 提 pathing），也可指生成式 AI 争议（C1 帖子 "AI?" by GirlonFire 2026-12-18 问 "to what extent does AI influence this game?"——官方无回复 [Unconfirmed]）。写作时两个含义都覆盖，但不要断言开发者使用/未使用生成式 AI。
- **guard dog**：官方确认存在狗：v1.0.1 "The dog should no longer occasionally cause the raccoon to vanish when playing fetch"；v1.0.2 "The dog no longer shows its angry effects when it's friendly"（说明狗可被变友好）。具体喂食/安抚步骤仅在第三方（喂 bean can/corn/marshmallow 等，说法不一）[Community-reported]。
- **rodeo ride**：见 §7 末尾 [Community-reported, Unconfirmed]。

---

## 9. 帽子、外观与解锁进度 [Official 有边界 + Community 有细节]

**官方确认**：
- "**unlock hats with unique abilities**"（O1）。
- "Customize your raccoon with different colors, body types, hand-animated emotes, and even hats - **from a Viking helmet to a traffic cone**. **Each hat brings with it a special gameplay-enhancing ability**, so find your favorites"（O3 2026-11-26）。
- 官方点名的帽子：
  - **Viking helmet**、**traffic cone**（O3 11-26；未说具体能力）。
  - **jester hat** — Jake（O5）："the jester hat that lets you do **super-powered sprinting jumps**."
  - **umbrella hat** — Sam（O5）："The umbrella hat is probably my favorite hat – I love being able to **jump off a high place and glide down gracefully**."
  - **crown hat / crown** — O3 v1.0.2 "The **crown hat** now stays on through certain explosions"；O6 `crown_master`（hidden）"You (Didn't) Drop This, King" — "**Beat all 10 main missions without ever losing the crown.**"（0.3%）。暗示戴 crown 通关 10 主线且不能丢掉它（被击倒可能掉帽？——社区说法，官方只说不能 lose）。
- 外观种类（官方）：colors（毛色/coat）、body types（含 **Jimothy body type**，O3 v1.0.1 "Changed wording on Jimothy body type unlock description for better clarity"）、hand-animated emotes（O3 11-26）、hats。官方成就：`all_hats` "Every Hat" — "Unlock every hat."（2.8%）、`all_skins` "Every Coat" — "Unlock every raccoon coat."（3.6%）、`all_emotes` "Every Emote" — "Unlock every emote."（3.0%）。
- **dumpster shop** 存在：O3 v1.0.2 "The **dumpster shop prompt** now shows when another raccoon is in the way"（官方确认基地有 dumpster shop 交互）。
- **Jimothy** 存在且是 body type（O3 v1.0.1）。解锁步骤官方未公布。

**社区口径（[Community]，不要写成官方事实）**：
- Steam 评测 **Feena**（15.4h，2026-12-18，31 helpful，URL https://steamcommunity.com/profiles/76561198071375554/recommended/2870790/）："When you finish each challenge and extra task, you'll earn **shinies**, which you can exchange with another raccoon in your base. They'll **dumpster dive**, and you'll randomly earn a cosmetic, either a hat that gives you a different boost, a body shape, coat color and pattern, or a cute emote. When you dive **6 times**, you'll earn a **free voucher** that lets you unlock any cosmetic of your choice." + "whatever you bring with you to your base will stay there forever... You can also exchange those for furniture and start decorating your place."
- 第三方（C6）进一步（未复核）：1 Shiny/首次通关 + 1/挑战，总计约 45 Shinies；Dumpster Dive 1 Shiny/次，从不重复；6 stamps → 1 Golden Voucher（不可换 Royal Crown / 特殊 body types）；帽子池约 25 顶 + Royal Crown 合集 26 顶；coat 11、emote 16（52 件）；关卡内捡到的帽子可暂穿但需 Dive/Voucher 永久解锁；被击倒掉帽；Royal Crown 集齐 25 顶后自动解锁；Jimothy 在 Behind Enemy Lines（洗衣房洗衣机金钥匙 → 总部地下室黄挂锁白门 → 纸箱储藏室通风口 → 对话选 "I'll see you back home, new friend!" → 回营地篝火左侧石头再对话 → cosmetics stand 第 4 个 body 槽）。
- **未官方确认**：26 顶帽子的完整名单/能力数值、Shinies 总量、voucher 规则、Jimothy 具体步骤、Santa's hat 获取方式。写作均标 [Community-reported]（若有官方对照则加 Official）。

---

## 10. 补丁记录全文要点（[Official] O3）

### v1.0.1 — 2026-12-09 10:47 UTC（gid 1851729137109869）
- 修 Exterminator 踩 manager's portrait 穿地
- 修部分无 Xbox Game Bar 的 Windows 10 罕见崩溃
- 修狗玩 fetch 时偶尔让浣熊消失
- 放大设置菜单和部分弹窗文本（Steam Deck）
- 改写 Jimothy body type 解锁说明更清晰
- 修 "The Front Spaces" 和 "Back to School" 出界点
- 修合作重物在持物玩家离开任务时消失
- 为 "A Rainy Robbery" / "Time to Clock In" 加大型合作道具加碰撞检查防穿地
- invite code 复制粘贴含空格不再失败
- "Back to School" 厨房冷冻柜木凳碰撞修复
- 简体中文启用时加官方 QQ 群链接
- "A Rainy Robbery" 加了一台电视
- 修 burrow 内底部 UI 提示换行遮挡挑战文字

### v1.0.2 — 2026-12-17 15:07 UTC（gid 1852363463730030）
- 修游戏关闭时接受 Steam invite 偶发 unknown error
- invite code 修复（满房 lobby 不再阻断 invite code）
- 更新 online services SDK（改善部分区域/网络连接）
- crown hat 在特定爆炸中保持不丢
- 抬重物卡进空心墙/隐藏缝隙修复（"Time to Clock In"、"The Front Spaces"、"Festive Felons"、"Cut the Power"）
- Exterminator 寻路多地图修复；多处卡点修复
- 重进任务不再破坏该玩家后续任务中的单向门
- 大件赃物用 edit tool 移动时保持直立；墙饰（画）正确挂墙
- Bush / Leaf Pile / Chandelier / Fireplace / DJ Booth 装饰可在 edit mode 选中移动
- "Autumn Antics" 公鸡数量与分布调整
- dumpster shop prompt 在另一只浣熊挡路时也显示
- 大厅已点燃的 campfire 对新加入玩家显示火焰
- 全屏切换分辨率选项修复
- Roll emote 修复（不能捡东西/漂浮/被击倒后继续滚）
- 观战修复；打开 Items Journal 时不能移动
- 狗变友好后不再显示生气特效
- 缩小 bush 装饰网格；各任务小平衡调整

### v1.0.2.1 — 2026-12-18 17:41 UTC（gid 1852363463738352）
- "Fix to improve networking connections in some regions!"（全文）

### 其他更新节点
- **Steam Deck Verified** — 2026-12-15 18:00 UTC（gid 1851729137134652，原文见 §5）
- **主机版 2027-03** — 2026-10-28 官网公告（O4）
- **后续内容/路线图**：官方未给时间表 [Unconfirmed]；玩家评测多次希望 "more maps/items/updates"（C2）。

---

## 11. 成就全局统计（[Official] O6，2026-12-20，27 个）

见 `keyword-results/dumpstergang-sources.md` O6 全表。要点：
- 主线通关：Welcome to the Gang **88.3%** → Belly of the Beast **21.2%**（10 个 beat_*）。
- 主线 100% 挑战：Welcome to the Gang - 100% **20.6%** → Belly of the Beast - 100% **2.8%**（10 个 perfect_*）。
- 收集/秘密：10 Unique Items **65.8%**、50 Unique Items **9.4%**、Every Bonus Mission **7.0%**、Every Coat **3.6%**、Every Emote **3.0%**、Every Hat **2.8%**、You (Didn't) Drop This, King **0.3%**（hidden）。
- 成就总数 **27**（O1 `achievements.total=27`）。

---

## 12. 玩家反馈：痛点、情绪、引语（[Community]，全部带 URL/作者/日期）

### 12.1 好评高频点（C2 评测摘要 + 原话摘录）
- 合作混乱/大笑（Kasybara 18.9h 12-14 63 helpful："Dumpster Gang had us up until 2 AM screaming like a pair of unsupervised teenagers on summer break..."；Beardyn 12-03 81 helpful："Ocean's Eleven, but it's four raccoons and the vault is a dumpster."）
- 可爱、便宜、适合家庭/亲子（{kck} her3tic 12-08 64 helpful："Perfect game to play with my 7yo daughter."；Wet Dog Smell 12-19："for the price tag it's perfectly worth it."）
- 重玩价值/额外挑战（Nebbie 12-19："bonus objectives that make a second go around a blast"；CallMeToy 12-19："The levels get harder, which is awesome!"）
- 操作/优化/声音（Zē Sēthis 12-04："intuitive controls, great sound design... incredibly well optimized."；但个别高配卡顿见 12-13 Stolen1st）

### 12.2 差评/吐槽高频点（C1 讨论 + C2 评测）
1. **联机连接问题**（最高频之一）："Multiplayer works in the Demo but not in the Full Version :<"（che2wica, 2026-12-04）；"Coop mode not available … 'no connection to the services'"（Shake it Baby, 2026-12-05）；"无法联机成功 联机一直失败，demo版明明还挺成功的"（76561198614263964, 2026-12-18）；"Bad co-op connections … other plays glitch, rubber band, lose voice chat audio, lag horribly"（Not Trevor, 2026-12-01, demo board）；"Online Services Limited"（[Epsi], 2026-10-19）。官方已连发 v1.0.1（空格）/v1.0.2（SDK、满房 invite）/v1.0.2.1（区域网络）与 O7 排障贴。
2. **Exterminator 太烦/太强（尤其单人）**：Myoz（2026-12-10）；Tiny Riiiick（2026-11-07）；Raccosmo（79.6h, 12-03）："playing solo can be a bit challenging at times."；WarlockEngineer：单人玩是因为没匹配。
3. **没有 matchmaking / 组队难**：Raccosmo（12-03, 60 helpful）希望 public room/matchmaking；WarlockEngineer（12-04, 34 helpful）"No matchmaking/ability to play with randoms yet"；讨论区多帖找队友（"Ищу напарников"、"anyone wanna play?"、"[EU] Looking for players"）。
4. **没有本地分屏 / 3 人以上太简单**：el2barto（2026-12-03）请求 split screen；MrShersh（12-09）称 3+ 玩家不够难；zypressq（12-07）希望 6–8 人。
5. **交互/寻物/软锁**：Raccosmo："some quest items and interactive objects are difficult to interact with... repositioning before the 'E' interaction prompt finally appears."；Just A Random Cat Girl（demo, 11-26）："Finding the objects you need can be really difficult. I had to Google where to find the key for the barn..."；Talon（12-05）"mission critical items to just disappear from the map... host is the only one who can initiate a mission abort so you're essentially softlocked"；[Time to Clock In] soft lock（The Silent Type 12-08）；snow day fire alarms（Red_Stag_07 12-17）；Item Journal 294/299（DiggeR 12-18）；crown co-op bug（xApolo 12-09）；Operation Jimothy 橙钥匙找不到（MouseTrapp 12-19）。
6. **基地装修操作不便**：无法竖直摆放/360 度旋转/收进储藏（snflanigan44 12-12；jessjs120 12-15；KillianBones 12-14）；官方 v1.0.2 修了部分物品直立与 edit mode。
7. **单机存档疑问**：Zavialdo（12-16）找不到单人存档选项（官方未说明自动存档机制 [Unconfirmed]）。
8. **卡顿/崩溃/兼容**：Stolen1st（12-13，高配卡顿）；Invictum Zekken（12-04，Win10 Fatal error，Demo 正常，23 回复）；Berry（12-03，office 地图崩溃）；Caizananr（12-09，v1.0.1 后 App Control policy 拦截，O7 有对应修复说明）。
9. **帽子/道具疑问与平衡**：Proboscis（12-14）"Does the captain's hat even do anything?"；Spellindger（12-14）发现单人狂点左键可挪重物（bug）；zypressq / 讨论区希望 storage 收纳。
10. **Misc**：语音聊天在基地失效（crash24689 12-14）；Linux/Ubuntu 启动失败（loof 12-14）；"AI?"（GirlonFire 12-18，无人回）；有人问是否加 Workshop（Zē Sēthis 评测）。
11. **希望更多内容**：-HanaShy-（12-19）"better if add more new map and item"；{kck} her3tic（12-08）"Hopefully they add more content."

### 12.3 玩家语言 → 搜索语言（矩阵对应）
| 玩家怎么说 | Google 在搜 |
|---|---|
| "neither of us can join each other's lobby" / "no connection to the services" | dumpster gang multiplayer not working / crossplay / multiplayer mod / player limit |
| "Exterminator is annoying / dialed up to 11" | dumpster gang exterminator guide / game ai / how to rodeo ride |
| "how to orient items" / "rotate items 360" / "place items in the base" | dumpster gang unlocks / base decoration（无直接搜索词，归 hats-and-unlocks / beginner） |
| "where is the barn key / orange key / Jimothy" | dumpster gang how to get jimothy / how to get jimothy body |
| "can't interact with X" / "mission soft locked" | dumpster gang walkthrough / missions |

---

## 13. 第三方覆盖 awareness（仅标题/路径，不引用正文）

- **dumpstergang.wiki**（HTTP 200，262 KB；67 URL；C3）：栏目 guide / release / price / coop / platforms / missions / raccoons / faq；覆盖 crossplay（标未确认）、couch co-op、beginner guide、exterminator guide、hats guide、hideout guide、PS5/Switch release、Game Pass、demo 等。
- **dumpstergangs.wiki**（HTTP 200，62 KB；22 URL；C4，标题仍写 Nov 2026）：getting-started / demo-walkthrough / solo / coop / escape-exterminator / hideout-and-hats / how-to-invite-friends / controls / system-requirements / tier-list / updates（release-date / demo / game-pass）。注意其 Steam Deck 信息早于 12-15 Verified，已过时。
- **wikily.gg/zh-cn/dumpster-gang**（C5，403 不可直读）：索引有 hats / unlocks / coats-and-emotes / achievements / completion-tracker。
- 其他内容农场（C6）：whisperofthehouse.com、checkpointguides.com、gamesstarter.com、gamesomg.com、ninewiki.com、ggguides.com、intoindiegames.com、showgamer.com、9to5gaming.com、prodigygamers.com、tposegaming.com、grindnstrat.com、neonlightsmedia.com、gametips.io 等——已见大量互相矛盾/无来源的「26 hats」「45 Shinies」「5 bonus missions」「controls 键位」等；**不得作为官方事实，引用必须标 Community-reported**。
- **Reddit r/PlayDumpsterGang**（C8）：官网链接存在，但 reddit.com 403，未读到任何帖子；WebSearch 未返回具体帖子。
- **媒体**（C7）：Gamemeca 12-07（724 评测 95%）、Notebookcheck 12-04（130+ 评测 99%）、TheBigBois、WindowsForum、CDKeyPrices（转载 Xbox Wire）等；说明评测数/好评随时间变化，写稿引用以 O2 当日为准。

---

## 14. 已核实 vs [Unconfirmed] 速查

**Verified Official**：名称/appid/开发者/发行商；$9.99/€9.99/£7.99 与 15% 折扣至 12-17；PC 12-03（新闻 18:00:45 UTC）发售；PS5 / Xbox Series X|S & Xbox Game Pass / Switch 2 于 2027-03；Steam/Xbox on PC/PC Game Pass 现已可玩；1–4 人在线合作（无本地/分屏/跨平台标签/Workshop 标签）；Steam 1,845 评测 94% Very Positive；27 成就（全表+完成率）；10 主线名 + 每关 100% 挑战 + bonus/hats/coats/emotes/crown 成就；Steam Deck Verified（12-15）；PC 最低/推荐配置；Demo appid 4895870 免费 10-19 上线，含 suburban home/farm/forest training + cosmetics；14 条官方公告全文（含 v1.0.1/v1.0.2/v1.0.2.1 全条目）；开发者置顶排障贴；Xbox Wire 访谈全部引语；官方点名 hats（Viking helmet、traffic cone、jester hat、umbrella hat、crown hat）；Jimothy 是 body type；dumpster shop 存在；campfire + roast marshmallows 活动；base 偷窃永久保留 + trampolines/pianos 解锁。

**[Unconfirmed] / 需标 Community**：crossplay（Steam↔PC Game Pass、主机间）；本地分屏；matchmaking；Workshop/mod/more players；完整帽子名单/能力数值（26 顶等）；Shinies/Dumpster Dive/6-voucher 经济数值；Jimothy 具体解锁步骤；Santa's hat 获取；`apple cider`（零来源）；`rodeo ride`；guard dog 喂食细节；主线顺序；bonus 总数与完整名单；The Front Spaces 定位；Demo 时长与存档继承；PC 存储；主机价/具体日/Game Pass 档位；生成式 AI；主线时长；并发峰值；官方周边/玩具；Reddit 内容；精确键位（第三方）。
