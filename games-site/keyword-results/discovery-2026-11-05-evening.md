# 发现轮报告 — 2026-11-05 晚轮（美东上午轮）

> 执行：游戏侦察员（`docs/agents/11` / `12`）
> 下游：候选分析员（`22` / `23`）
> 任务编号：SCOUT-2026-11-05-evening（材料版本：仓库工作区 HEAD `869b89f`）
> 本报告只做「多源发现 + 硬筛 + 证据」，**不含四维评分、不含 wiki 竞争检查、不含采词、不含建站建议**。

## 0. 本轮口径

- 扫描窗口：**2026-11-05 21:06 – 21:30 CST（UTC+8）**；对应美东 **2026-11-05 08:06 – 08:30 EST**，落在美东上午轮（08:00–09:00）窗口内。
- 上一轮（`discovery-2026-11-05.md`，DISCOVERY-1105）抓取时美东仍是 **11-04 下午**，**11-05 尚无任何上架**；本轮首要目标即补 **11-05（美东）当日新上架**，结果确已抓到 **120 条**。
- 硬筛（MUST）：跳过 AAA / 大厂成熟生态 / 强竞技·纯体育 / 超休闲·增量·整理 / 视觉小说·文字 AVG / 已停服 / 发售超 6 个月且无重大更新。
- 优先口径：**已发售 ≤30 天（≥ 2026-10-06）且 Steam 评测 ≥300**；未发售优先 **Popular Upcoming 有可复现排名**。
- 侦察员只填候选池的 `# / 游戏 / 类型 / 上线日 / 发现日 / 证据`，结论一律 `待分析`；四维分、总分、Wiki 列留 `—`。
- 候选池原有最大编号 **#257**，本轮自 **#258** 起连续编号，新增 **30 个**（**#258–#287**）。

### 证据可信度分级

| 级别 | 含义 |
|---|---|
| **一手** | 本轮直接读 `store.steampowered.com` 的 `search/results`、`api/featuredcategories`、`api/appdetails`、商店页 `All Reviews` 区块 |
| **三方** | SteamDB / SteamCharts；本轮两者均取不到可用数据（见 §1），未作任何入池依据 |
| **待确认 / 不可判定** | 取不到或只有弱来源，MUST NOT 写成确定值 |

## 一、搜索日志（4 主源 + 3 补充源）

采集通道：本机 DNS 对 `store.steampowered.com` 仍为投毒状态，裸 `curl` 超时（实测 `HTTP=000 exit=28`，而 `example.com` 同时 200，排除断网）。本轮先 `dig @1.1.1.1` 拿到 A 记录 `104.119.106.101` / `184.31.114.119`，两者 **均超时**；改用上一轮验证过的 `23.36.254.11` 与 `104.83.198.104` 轮换 + `--http1.1` 才稳定 200。**投毒是逐域名且会变的**，不能因「example.com 通」推断 Steam 通。

| # | 来源 | 具体 URL / 接口 | 扫描时间 | HTTP | 返回条数 / 结果 |
|---|------|----------------|----------|------|----------------|
| **S1** | Steam Popular Upcoming（愿望单热度序）**主源** | `https://store.steampowered.com/search/results/?query&start=0&count=100&dynamic_data=&sort_by=_ASC&snr=1_7_7_popularcomingsoon_7&filter=popularcomingsoon&infinite=1&cc=us&l=english` | 21:11 CST | **200**（183,767 B） | **100 行**（rank 1–100），`total_count=65,090`。rank 1–10：Find The Needle / DREADMOOR / Football Manager 27 / Worst Class Ever / DreamWorks Shrek 2 Remastered / County of Fortune / Carry On Together / Underkeep / Drawquarium / Warhammer Survivors |
| **S2** | Steam 新发售 `Released_DESC`（11-03～11-05）**主源** | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&cc=us&l=english&infinite=1` | 21:08–21:10 CST | **200 ×5**（210,038 / 207,103 / 211,967 / 214,897 / 214,378 B） | **498 去重行**：**11-05 = 120** / **11-04 = 372** / **11-03 = 5** / Mar 12 = 1（`Victoria 3` 沉浸包，非新作）。**11-05 已完整覆盖**；11-04 由上一轮的 239 条增至 372 条（上一轮是当日盘中抓取，本次为完整日） |
| **S3** | Steam 官方 `featuredcategories` **主源** | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 21:11 CST | **200**（51,208 B） | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10**。`coming_soon` 首条 Tzelem，末条 Wall Punch |
| **S4** | Steam `popularnewreleases`（补充主源，捞近 30 天已发售） | `https://store.steampowered.com/search/results/?query&start=0&count=100&filter=popularnewreleases&infinite=1&cc=us&l=english` | 21:11 CST | **200**（235,395 B） | **100 行**，`total_count=304,502`；榜内近 30 天条目几乎全为池内已分析/已建站（Probably Stolen / Moon Sweepers / Aniimo / Queen's Domain / Enshrouded / Dressmaker / Scam With Your Friends / Loftia / How to Fish / over the hill / CRACK / 4312190），其余为老游戏与 AAA → **S4 本轮零新增** |
| **S5** | SteamDB 趋势（第三方）**补充源** | `https://steamdb.info/` | 21:24 CST | **403**（10,260 B） | 两个 A 记录 `104.20.34.212` / `172.66.175.250`（Cloudflare 挑战页，无可解析榜单）→ **不可判定**，未编造任何趋势数 |
| **S6** | SteamCharts 总榜（S5 的等价第三方趋势源） | `https://steamcharts.com/top`（`-L`）/ `https://steamcharts.com/charts/` | 21:25 CST | `/top` **200**（43,487 B）但 **0 行可解析**；`/charts/` **404** | `/top` 已改为客户端渲染外壳，HTML 内 `steamcharts.com/app` 命中 **0**、`<tr>` 命中 **1**（仅表头骨架）→ **不可判定**（与上一轮「25 行」不同，站点结构已变） |
| **S7** | Steam Next Fest（补充源） | `https://store.steampowered.com/sale/nextfest`（`-L`） | 21:26 CST | **200**（3,083,534 B） | 页内 `October|November|December ?–?` 日期正则 **0 命中**，`LIVE NOW` 仍为未撤文案 → **无新届次，不可判定**，不产出候选 |
| **S8** | Steam `appdetails`（定档/品类/价格复核） | `https://store.steampowered.com/api/appdetails?appids={id}&cc=us&l=english` | 21:12–21:20 CST | **200**（**407 个唯一 appid**，`-P 6` 并发 + 双 IP 轮换） | 全部 `success=true`；发售日、`coming_soon`、genres、developers/publishers、`is_free`、`price_overview` 均一手。多 appid 逗号拼接已 **HTTP 400 不支持**，只能逐个取 |
| **S9** | Steam 商店页（评测数复核） | `https://store.steampowered.com/app/{id}/?cc=us&l=english` | 21:14–21:28 CST | **200**（**47 个**候选/边界店页） | 直接读 `#userReviews` 区块的 `All Reviews:` 原文；无评测的读 `No user reviews` / `N user reviews - Need more user reviews to generate a score` |
| **S10** | Steam 搜索页内嵌评测摘要（交叉复核） | 同 S2 的 `results_html` | 21:10 CST | 200 | 498 行中 **35 行**带 `search_review_summary` tooltip（含评测数与好评率），用于快速定位「有热度但上轮漏采」的 11-04 条目 |

> **S10 的关键发现**：`Horses of Hoofprint Bay`（池内 #242）评测已从上一轮的 **226 条** 涨到 **587 条 / 99% Overwhelmingly Positive**；`VOID/BREAKER`（#231）2,086 条 93%；`Sushiamo`（#234）31 条 100%；`Worship`（#233）221 条 78%。**这些均已在池，未重复入池**，仅作热度参考记录。

## 二、硬筛记录

### 2.1 保留（30 个，全部 `待分析`）

| # | 游戏 | appid | 类型（开发 / 发行） | 上线日 | 评测（一手·商店页） | 价格 | 来源 | 硬筛结论 / 疑点 |
|---|------|-------|--------------------|--------|--------------------|------|------|----------------|
| 258 | **Worldkampf '72** | 4753740 | 4X 实时大战略（Ubben Ubben Studios / 同） | 2026-11-05 | **0 条 `No user reviews`** | $12.74 | S2 11-05 | 留下：1970 年代星际帝国继位，星区/舰队/外交可拆。疑点：0 评测，热度不可判定 |
| 259 | **Bulwark** | 3250720 | 2D 塔防 + 逐块自建堡垒（The Feature Creep / 同） | 2026-11-05 | **2 条（无好评率）** | $6.99 | S2 11-05 | 留下：堡垒方块 / 塔系 / 1–4 人 co-op。疑点：首日评测不足 |
| 260 | **ASTERIS** | 5365410 | 1–4 人动作 Roguelite + MMO 式养成（ARCENCIEL / 同） | 2026-11-05 | **2 条（无好评率）** | $16.99 | S2 11-05 | 留下：build / 技能联动 / 队伍协同。疑点：首日评测不足 |
| 261 | **Grim Guild** | 5381250 | 冒险者公会经营（PocketStudio / 同） | 2026-11-05 | **0 条** | $10.39 | S2 11-05 | 留下：派单/委托/公会升级。疑点：0 评测 |
| 262 | **Novalex Project Zero** | 4865360 | 回合制汽车公司经营（Novalex Studios / 同） | 2026-11-05 | **0 条** | $7.99 | S2 11-05 | 留下：底盘研发 / 工厂 / 定价。疑点：0 评测 |
| 263 | **Retail Nation: My Supermarket** | 5042190 | 第一人称超市经营（PerforMetric / 同） | 2026-11-05 | **0 条** | $14.99 | S2 11-05 | 留下：订货 / 上架 / 客流。疑点：0 评测；第一人称经营供给密集（本岗不查 wiki） |
| 264 | **Holdopolis** | 5411480 | 城市建造 / 排队与垃圾物流 **EA**（RODRIK LTD / 同） | 2026-11-05 | **0 条** | $6.79 | S2 11-05 | 留下：分区 / 队列 / 罢工与选举事件。疑点：EA 首发内容量未知 |
| 265 | **Soulstack** | 4599480 | 卡牌堆叠 RPG（sshulin / 同） | 2026-11-05 | **0 条** | $6.03 | S2 11-05 | 留下：48 职业（9 诅咒）/ 140 宠物 / 进化分支。疑点：0 评测 |
| 266 | **Wretched** | 5058160 | 回合制战术走位（Spellcraft Publishing / 同） | 2026-11-05 | **0 条** | $8.90 | S2 11-05 | 留下：站位 / 技能组合。疑点：战棋品类竞争密集（交分析员判） |
| 267 | **ZERO VISIBILITY** | 5315570 | 迷雾小镇丧尸搜刮生存 **EA**（Abejo Games / 同） | 2026-11-05 | **0 条** | $6.99 | S2 11-05 | 留下：搜刮 / 白天回基地 / 收容幸存者。疑点：EA 首发；生存品类竞争密集 |
| 268 | **Endless Loot** | 5396960 | 第一人称回合制刷宝 RPG（TRUGOY / 同） | 2026-11-05 | **0 条** | $6.29 | S2 11-05 | 留下：技能书 / 装备合并。疑点：0 评测 |
| 269 | **Stamperor! The Jester's Decree** | 4551150 | 盖章决策式城市建造（Moon Mind Studio / Vsoo Games） | 2026-11-05 | **0 条** | **`[待确认]`** | S2 11-05 | 留下：决策 / 建筑 / 事件。疑点：`appdetails` 未返回 `price_overview` |
| 270 | **緋修羅 HIJURA SCARLET GEAR** | 5004790 | 横版跑打（HUGA Inc. / 同） | 2026-11-05 | **0 条** | $8.99 | S2 11-05 | 留下：连跳 / 冲刺 / 武器。疑点：日文标题，锚定词需清洗 |
| 271 | **魔女牌Witch Card** | 5433260 | 卡牌对决 / 魔女见习考核（Ldk / 同） | 2026-11-05 | **0 条** | $3.99 | S2 11-05 | 留下：卡组 / 考官战。疑点：中英混排标题，锚定词需清洗 |
| 272 | **Land Of Mazzate** | 5447350 | 像素竞技场砍杀 / 无尽波次（Spaghetti Wasted / 同） | 2026-11-05 | **0 条** | $4.99 | S2 11-05 | 留下：波次 / 敌人 / 装备。疑点：0 评测 |
| 273 | **Civitas: World Simulator** | 4904200 | 历史奇幻国家兴衰模拟（3-Storm Studios、MasoMate / Wrenchy Productions） | 2026-11-04 | **11 条 / 90% Positive** | $10.87 | S3 `new_releases` + S2 11-04 | 留下：本轮**唯一有非零评测的新候选**。疑点：11 条仍不足，需求不可判定 |
| 274 | **SEEDS - Echoes Beneath the Sands** | 5186640 | 星球地貌改造沙盒 **EA**（Against All Odds Limited / 同） | 2026-11-04 | **0 条** | $14.99 | S2 11-04 | 留下：地形 / 水系 / 植被 / 机械。疑点：EA 首发；0 评测 |
| 275 | **Raid Lead - Echoes of Gaia** | 5010000 | 团本站位与治疗策略 **EA**（AMK Games / 同） | 2026-11-04 | **1 条（无好评率）** | $7.99 | S2 11-04 | 留下：Boss / 站位 / 天赋。疑点：EA 首发；评测不足 |
| 276 | **Barbarians: The Free Tribes** | 5462430 | 部落对抗帝国的剧情策略（Camis Publishers / 同） | 2026-11-04 | **0 条** | $4.49 | S2 11-04 | 留下：潜行 / 劫掠 / 部族。疑点：0 评测 |
| 277 | **CrossVeil** | 5348470 | 四世界卡牌战斗（Paulie Productions / 同） | 2026-11-04 | **0 条** | $7.99 | S2 11-04 | 留下：分世界牌组 / 守护者雇佣。疑点：卡牌供给密集 |
| 278 | **Caesar: The Gallic Campaign** | 5194660 | 高卢战役动作 RPG（ilbeol / 同） | 2026-11-04 | **0 条** | $10.39 | S2 11-04 | 留下：单键战斗 / 战役章节。疑点：玩法偏浅，攻略深度待核 |
| 279 | **Potion-making: Path of the Alchemist** | 3710120 | 炼金配药 / 桌游改编（Oduvan Games / Beverlor） | 2026-11-10 | **0 条（未发售）** | **`[待确认]`** | S1 **第 82 位** | 留下：配方 / 对决。疑点：桌游改编，可写页数待核 |
| 280 | **Salt and Soil: A Frontier Family Sim** | 4551060 | 回合制殖民地模拟 / 家族世代 **EA**（DelosX / 同） | 2026-11-09 | **0 条（未发售）** | **`[待确认]`** | S1 **第 92 位** | 留下：世代 / 贸易 / 城镇。疑点：EA 首发 |
| 281 | **Fleets of Valor** | 5222940 | 二战海战 RTT（Frontmark Games LLC / 同） | 2026-11-06 | **0 条（未发售）** | **`[待确认]`** | S1 **第 70 位** | 留下：舰艇 / 飞机 / 潜艇。疑点：军事 RTT，攻略型词结构待分析员判 |
| 282 | **Pre-Warp Age** | 4349320 | 回合制太空经济策略（Clarus Victoria / 同） | 2026-11-05（抓取时未解锁） | **0 条（未解锁）** | **`[待确认]`** | S1 **第 91 位** | 留下：殖民规划 / 攀科技。疑点：抓取时（美东 08:00）尚未解锁 |
| 283 | **Cinema Manager Simulator** | 2983480 | 影院经营（Revolt Games / PlayWay S.A.） | 2026-11-06 | **0 条（未发售）** | **`[待确认]`** | S1 **第 83 位** | 留下：排片 / 卖品 / 装修。疑点：PlayWay 流水线发行，同质化风险 |
| 284 | **Ashen Legacy** | 5164260 | 2D 动作 RPG（Ver Studio / 同） | 2026-11-05（抓取时未解锁） | **0 条（未解锁）** | **`[待确认]`** | S1 **第 99 位** | 留下：战斗 / 技能 / 装备。疑点：小体量，可写页数待核 |
| 285 | **Chivalware** | 3591900 | 方块匹配动作 Roguelite（Regal Pigeon / The Arcade Crew、Imperfect Games、Dotemu） | 2026-11-05（抓取时未解锁） | **0 条（未解锁）** | **`[待确认]`** | S1 **第 81 位** | 留下：技巧型玩法。疑点：攻略型词可能偏少（交分析员判） |
| 286 | **Maria IV: A Cozy Botanical Sim** | 4887370 | 花店经营 / 15 世纪巴黎（DoubleShot Games / 同） | 2026-11-05（抓取时未解锁） | **0 条（未解锁）** | **`[待确认]`** | S1 **第 84 位** | 留下：花艺 / 店铺经营。疑点：系统偏浅，可写页数待核 |
| 287 | **Continuum** | 5051540 | 世代飞船 Roguelite（Interstitial Games / 同） | 2026-11-05 | **0 条** | $5.99 | S3 `new_releases` + S2 11-05 | 留下：每代重塑航线 / 资源 / 事件。疑点：0 评测 |

> 统计：**已发售 22 个**（11-05 上架 16 个 = #258–#272 + #287；11-04 上轮漏采 6 个 = #273–#278），其中**仅 #273 Civitas 有 ≥10 条评测**，其余 21 个评测 0–2 条 → **需求不可判定**，不是「需求差」。**未发售/未解锁 8 个**（#279–#286），**全部**有 Popular Upcoming 可复现排名（第 70/81/82/83/84/91/92/99 位）。

### 2.2 剔除（按硬筛条款）

| 条款 | 被剔除的条目（来源） |
|---|---|
| AAA / 大厂成熟生态 / 既有大 IP | Football Manager 27、DreamWorks Shrek 2 Remastered、Pool of Radiance: Ruins of Myth Drannor、PAYDAY: Aces High、Escape Academy 2: Back 2 School、Ashes of the Singularity II、Monster Train 2: The Punished、Warhammer 40,000: Dawn of War IV、Anno 117: Pax Romana - Dawn of the Delta（S1）/ Call of Duty: Modern Warfare 4、Phantom Blade Zero、AION 2、CONTROL Resonant、FINAL FANTASY RESONANCE、Godzilla: Destroy All Monsters Melee Remastered、Crimson Desert Enhanced、EA SPORTS FC 27、NBA 2K27、ACE COMBAT 8、Gears of War: E-Day、Borderlands 4、Baldur's Gate 3、Cyberpunk 2077、ArcheAge Chronicles、Planet Zoo 2、Assassin's Creed Black Flag Resynced、Forza Horizon 6、Slay the Spire 2、The Blood of Dawnwalker（S4） |
| 纯竞技 / 电竞 / PvP 对抗 / 派对对抗 | just volleyball、PeeVPee（S1）/ SONIC PICO PARK（S1，派对对抗）/ Gun a Rat（S1，2–20 人非对称 PvP）/ PUCKVPUCK、Blood & Canvas: Bareknuckle Boxing、ROB RUN（1,231 条 54% Mixed，PvP）/ Football Life Simulator（1,611 条 67%，体育经营且与 FM 生态重合）/ Table Of Truth（派对投票）/ Don Bradman Cricket Jr、Bit Footballer、Slammer Soccer、My Hockey Story、First Person Basketball（体育经营/竞技） |
| 超休闲 / 增量 / 放置 / 整理 | Find The Needle、Worst Class Ever、Clean Start、Never Sort By Color、One More Lawn、Dice Hoarder、Unharvest、Reshine、Booster Pack Heroes、Silk Collector、Gildoria、King in the Mountain、We March as One、Number Machine: Math Factory、Melvor Idle 2、MUPO（S1）/ 100 Hidden Relics、Halloween: Tidy Up、Peel The F*king Banana、101 Cats: Washington、Flow Water 3D Puzzle、Kitty Cat Match!、Pop An Old Man、Sort Them Fish（S2 11-05）/ **Playrooms（S2 11-04，89 条 97% —— 评测数够，但玩法是「把散落的球收进箱子」的整理类，按超休闲/整理条款跳过）** / Dirt Clicker、Lazy Drawer: Line Survivors、Endless Void: Idle Tower Defence、Idle Garden、Axomorph Idle、Prigod Idle、Magic Clicker、Idle Swimmers、Spincremental、Multi Purpose Wheel Incremental、Desktop Slime Graveyard: Tap Reaper、Desktop Gugu、Just Keep Defending And Mining、100K ZOMBIES、Swarmslam、Townlet、FEED ME MORE BRAINS（S2 11-04/11-05） |
| 视觉小说 / 文字 AVG / 互动影像 | Warota: I Live Next to The Demon King's Castle LOL、Waifu Curator（S1）/ 問題偶像的養成計劃、Love n Life: Happy Student - Winter Embrace、Seleka-san who Exposes unnoticed with Naked Coat、Pretty girls don't want you to die、Yukizuki no Seisou、Eternal Palace Sakura（S2）/ DAWN AEROWAR（互动影像）/ 精神侦查β（文字向 RPG） |
| DLC / 硬件 / 原声 / 非游戏工具 | Immerse Gamepack Dying Light 2 / Dying Light、Puzzling Places - World Tour - Premium Pack、Becastled - Traits and Some Magic、007 First Light Free Starter Pack、Arma Reforger - Rally、**The Ash Remembers 系列 19 条 Hero Background / Campfire / Skin**、Anno 117 - Dawn of the Delta、Tower! Simulator 3 - RJAA Airport、Makehuman 2 - Halloween Patron Pack、Riggin Farm Soundtrack、HIJURA Soundtrack / 特別版（S2 11-05）/ Victoria 3: State and Revolution、Euro Truck Simulator 2 - Coaches / Iceland（S1）/ FINAL FANTASY XIV: Evercold、Steam Frame、Steam Machine、Steam Controller、Steam Deck（S3/S4）/ **非游戏工具**：RealMandelRender - Fractal Visualizer、PlayASM、Edify Non-linear editing system、yoruneko - Living Soundscape、Hex Composer（S2/S3）/ 各 `Demo` 条目（XGA / Ashe & Granite / Defend Your Land / Cosmic Odds / Keystrike / CAPITALIUM / Too Many Roaches / Doomed Dwarves 等 8 条） |
| 已停服 / 无重大更新的老游戏 | S4 100 行绝大多数为老游戏（CS2 / Dota 2 / PUBG / Rust / Warframe / Cyberpunk 2077 / Baldur's Gate 3 / ELDEN RING / Team Fortress 2 / Apex Legends / MapleStory / War Thunder …），发售 ≥1 年且本轮无可见重大更新 → 全列剔除；S6 SteamCharts 本轮无可用榜单 |
| 已在池 / 已建站（去重） | **PHUY（#227）**、**Dungeon Munchies 2**、**The Winery（#253）**、**WORKS（#226）**、**SpellChain（#183）**（均为 11-05 上架，池内已有）；S1 内池内条目：DREADMOOR（#43）、County of Fortune、Carry On Together（#210）、Underkeep、Drawquarium（#223）、Warhammer Survivors（#184）、Dominus Gladiatus、Casualties: Unknown、HANDS OVER（#79）、Annihilated（#80）、Safari-TV（#178）、Elven Huntress: Sunveil（#179）、Wall World Strategy、Dumpster Gang（#83）、Meadgard、Metro Anomaly（#206）、Dear Passengers、Airframe Ultra（#200）、Oboro no Ichi（#247）、Main Sequence（#201）、Drunken Goddess Reflux（#52）、Emberville（#42）、Spirit Crossing（#199）、Stormforge（#56）、It's About Pirates（#251）、DERELIKT（#204）、Farm & Feast（#252）、Malignus（#81）、Wielders of the Essence（#228）、Frostrail（#85）、Slotbound（#257）、Trafficity（#254）、Neo Junk City（#249）、PITH（#250）、Mortuus（#203）、Never Be Alone（#84）、Tenebrarium（#255）、Hillthorn（#256）、Emberville（#42）/ 其余 S1 条目均为池外但已被上面各条款剔除 |

> **未入池但过硬筛的小体量条目**（本轮主动跳过，非硬筛否决，供后续复扫）：Coverage、Voxotron、Haunted Brazil: File 01、Another Cat`s Tale、MONO CHAMELEON、The Cat Protocol、Zombie BBQ House、World Estate: Property Tycoon、K-Pop Rising、Endless Dark Loot、Joker's Last Call、Who Earns More、The Super Seven、Lines We Draw、Minion's Revenge、Digging Up Together、STAMP DUTY: PAPERWORK ROGUELITE、Wickwood、Nine Provinces、Crossroads: Forgotten Paths、Phantom Solace。理由统一为「系统深度浅 / 与已入池条目同质（如 Endless Dark Loot ↔ #268 Endless Loot）」；**若分析员需要扩池，这批可直接二次入池**。

## 三、去重说明

- 去重键：**游戏名（含副标题/别名）+ Steam appid**，同时对照 `dashboard/lib/sites.ts`、`.agent/build-history.json` 与 `CANDIDATE-POOL.md`。
- 逐条比对了池内 **#1–#257 全部游戏名**（脚本提取 + 归一化匹配，非凭印象），命中 5 条 **11-05 上架**已在池的条目：PHUY（#227）、Dungeon Munchies 2、The Winery（#253）、WORKS（#226）、SpellChain（#183）→ 均**未重复入池**。
- 30 个新候选逐个 `grep -i` 复核 `sites.ts` / `build-history.json` / `CANDIDATE-POOL.md`，**全部 0 命中**（`SEEDS` 的唯一池内命中是 #248 `Where the Seeds Fall`，不同游戏）。
- ⚠️ **发现上一轮的一处去重记录错误**：`discovery-2026-11-05.md` §2.2 把 **`Potion-making: Path of the Alchemist`** 列进「已在池 / 已建站（去重）」，但该名在 `CANDIDATE-POOL.md` 中 **0 命中**；本轮已按「池外」处理并入池（**#279**）。上一轮结论不受影响（该条当时未进候选表），这里只做记录，不回改历史文件。

## 四、疑点与不可判定清单

| 项 | 状态 | 说明 |
|---|---|---|
| SteamDB 趋势榜 | **不可判定** | 两个 A 记录均 **403 Cloudflare**；未用任何三方转引数字 |
| SteamCharts 榜单 | **不可判定** | `/top` HTTP 200 但已是客户端渲染外壳，服务端 HTML 无榜单行（`/charts/` 404）；与上一轮「25 行」不同，站点结构变更 |
| Steam Next Fest 届次 | **不可判定** | 页面 HTTP 200（3.08 MB），页内无届次日期，`LIVE NOW` 为未撤文案 |
| 全部候选的 wishlist 数 | **不可判定** | Steam 不公开；本轮无可信三方估算，MUST NOT 编造 |
| 未发售 / 未解锁候选的价格 | **`[待确认]`** | `appdetails` 未返回 `price_overview`（#269 Stamperor 亦如此，已发售但无价格字段） |
| #282 / #284 / #285 / #286 是否已发售 | **`[待确认]`** | `appdetails` 标 Nov 5，但抓取时（美东 08:00）仍在 Popular Upcoming、商店页 `No user reviews` → 判为尚未解锁；发售日以商店页为准，解锁状态待复盘 |
| 20 个 0–2 评测候选的热度 | **不可判定** | 上线当日/数小时，评测尚未积累；不等于需求差 |
| 已发售候选的「全语言评测总数」 | **不可判定** | 商店页给的是 `All Reviews` 聚合口径，未拆分语言 |
| 「#287 Continuum」与同名作品 | 待清洗 | `Continuum` 是泛词（同名旧作/美剧），锚定词需带 `generation ship` / `roguelite` 限定，交分析员判 |
| 「#271 魔女牌Witch Card」「#270 緋修羅」 | 待清洗 | 中英/日英混排标题，采词前需确定锚定写法 |

## 五、交接说明

- 交接物 1：`keyword-results/CANDIDATE-POOL.md` — 新增 **#258–#287**（30 行，13 列齐全，四维分 `—`，Wiki `—`，结论 `待分析`，证据列均有可复现 Steam 链接 + 一手评测原文 + 价格 + 排名）
- 交接物 2：本报告
- 下游（候选分析员 `22` / `23`）下一步：对 `待分析` 行做硬门槛、6 条固定 SERP、域名实测、四维评分、成本回本
- 本轮**未**评分、**未**查 wiki 竞争、**未**采词、**未**建站、**未** commit / push
