# 发现轮报告 — 2026-11-04

> 执行：游戏侦察员（`docs/agents/11` / `12`）
> 下游：候选分析员（`22` / `23`）
> 任务编号：DISCOVERY-1104（材料版本 2026-11-04 04:00 轮 / 对应美东 2026-11-03 下午轮）
> 本报告只做「多源发现 + 硬筛 + 证据」，**不含四维评分、不含 wiki 竞争检查、不含采词、不含建站建议**。

## 0. 本轮口径

- 扫描窗口：**2026-11-04 03:55 – 04:45 CST（UTC+8）**；对应美东 **2026-11-03 15:55 – 16:45 EST**，落在美东下午轮（15:00–16:00）窗口内。
- 硬筛（MUST）：跳过 AAA / 强竞技·纯体育 / 超休闲·增量 / 视觉小说·文字 AVG / 已停服 / 发售超 6 个月且无重大更新。
- 优先口径：**已发售 ≤30 天（≥ 2026-10-04）且 Steam 评测 ≥300**；未发售优先 **Popular Upcoming 有可复现排名**的候选。
- 侦察员只填候选池的 `# / 游戏 / 类型 / 上线日 / 发现日 / 证据`，结论一律 `待分析`；四维分、总分、Wiki 列留 `—`。
- 候选池原有最大编号 #211，本轮自 **#212** 起连续编号，新增 **19 个**（#212–#230）。
- **美东时间仍为 11-03 下午，11-04 尚无新上架条目**；S2 新发售窗口实际覆盖 11-02～11-03，已在报告中注明。

### 证据可信度分级

| 级别 | 含义 |
|---|---|
| **一手** | 本轮直接读 `store.steampowered.com` 的 `search/results`、`api/featuredcategories`、`api/appdetails`、商店页 `release_date` / `All Reviews` |
| **三方** | SteamCharts 等第三方榜单；仅作趋势背景，本轮未用三方数据入池 |
| **待确认 / 不可判定** | 取不到或只有弱来源，MUST NOT 写成确定值 |

## 一、搜索日志（4 主源 + 3 补充源）

采集通道：本机 DNS 对 `store.steampowered.com` 有投毒，裸 curl 会超时。本轮先 `dig @1.1.1.1 / @8.8.8.8 / @9.9.9.9 / @223.5.5.5 / @114.114.114.114` 取到 5 个真实 A 记录（`104.83.198.104` / `2.21.165.187` / `23.210.18.110` / `125.252.237.231` / `23.45.138.131`），再 `curl --resolve store.steampowered.com:443:<IP>`；单 IP 连续请求约 2–3 次后开始超时，靠 5 IP 轮换 + 失败重试完成，本轮 90 个 `appdetails` 请求全部 200。

| # | 来源 | 具体 URL / 接口 | 扫描时间 | HTTP | 返回条数 / 结果 |
|---|------|----------------|----------|------|----------------|
| **S1** | Steam Popular Upcoming（愿望单热度序）**主源** | `https://store.steampowered.com/search/results/?filter=popularcomingsoon&start=0&count=100&infinite=1&cc=us&l=english` | 04:00 CST | **200**（184,104 B） | **100 行**（rank 1–100），`total_count=65151`。rank 1–10：ArcheAge Chronicles / just volleyball / Find The Needle / DREADMOOR / Football Manager 27 / ROB RUN / DreamWorks Shrek 2 Remastered / Cozy Game Restoration / Worst Class Ever / Drawquarium |
| **S2** | Steam 新发售 `Released_DESC`（11-03～11-04）**主源** | `https://store.steampowered.com/search/results/?query&start={0,100,200,300}&count=100&sort_by=Released_DESC&cc=us&l=english&infinite=1` | 04:01–04:03 CST | **200 ×4**（209,931 / 212,519 / 214,177 / 210,721 B） | **400 行**：11-03 **307** / 11-02 **91** / `November 2026` 1 / `Oct 1, 2026` 1。**11-04 尚无条目**（美东仍 11-03 下午）；400 行边界仍停在 11-02，未再下探 |
| **S3** | Steam 官方 `featuredcategories` **主源** | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 04:02 CST | **200**（51,771 B） | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** / `specials` 10。`coming_soon` 首条 Soul Strip，末条 No Sleep Tonight |
| **S4** | SteamDB 趋势（第三方）**主源** | `https://steamdb.info/` | 04:03 CST | **403 ×2**（10,516 B ×2） | 两个 A 记录 `104.20.34.212` / `172.66.175.250` 均 **HTTP 403**（Cloudflare 挑战页，`<title>SteamDB</title>`，无可解析榜单）→ **不可判定**，未编造任何趋势数据 |
| **S4b** | SteamCharts 总榜（S4 的等价第三方趋势源） | `https://steamcharts.com/top`（`-L` 跟随跳转） | 04:04 CST | **200**（43,388 B） | **25 行**，全部为老游戏 / AAA（CS2 / Dota 2 / PUBG / Phantom Blade Zero / FiveM / Rust / WARDOGS / ARC Raiders / Valheim / Enshrouded / R.E.P.O. …），**无近 30 天新作 → 本轮零候选**；仅证明第三方趋势通道可用 |
| **S5** | Steam `popularnewreleases`（补充源，捞近 30 天已发售） | `https://store.steampowered.com/search/results/?filter=popularnewreleases&start=0&count=100&infinite=1&cc=us&l=english` | 04:02 CST | **200**（234,857 B） | **100 行**；榜内混有大量老游戏（CS2 / Warframe / Cyberpunk 2077），近 30 天条目几乎全为池内已建/已分析（Probably Stolen / Moon Sweepers / Enshrouded / Queen's Domain / CRACK / over the hill / How to Fish / Aniimo / Scam With Your Friends），**本轮零新增** |
| **S6** | Steam Next Fest（补充源） | `https://store.steampowered.com/sale/nextfest`（`-L`） | 04:20 CST | **000 ×2**（`curl (28)` 两次 30s 超时，两个 IP） | **不可判定**（本轮两次均未取到页面，无 Fest 文案可核），不产出候选 |
| **S7** | Steam `appdetails`（定档/品类/价格复核） | `https://store.steampowered.com/api/appdetails?appids={id}&cc=us&l=english` | 04:04–04:14 CST | **200**（**90 个首批 appid** 逐个复核 + **14 个 S3 补充**，5 IP 轮换） | 首批 90/90 `success=true`；S3 补充 10/14 成功（4 个多次重试后仍超时，未用于入池）；发售日、`coming_soon`、genres、developers/publishers、`is_free`、`price_overview` 均一手 |
| **S8** | Steam 商店页（评测数复核） | `https://store.steampowered.com/app/{id}/?cc=us&l=english` | 04:15–04:22 CST | **200**（15 个已发售/边界候选店页） | 直接读 `data-tooltip-html` 的 `All Reviews` / `No user reviews` |

### 1.1 已发售候选的评测数复核（一手口径说明）

Steam `appreviews` JSON 接口本轮未使用；评测数一律取**商店页 `All Reviews` 区块**（`84% of the 949 user reviews ...` 形式）。部分页面为 `in your language`（English）口径，已在候选证据列注明；未做任何估算。

| 候选 | appid | 商店页原文 | 发售日 |
|---|---|---|---|
| Dungeon Rampage Remastered | 3053950 | `87% of the 847 user reviews in your language are positive` | Nov 3, 2026 |
| PIT OF GOBLIN | 3253530 | `84% of the 949 user reviews for this game are positive` | Nov 3, 2026 |
| Moonshiner Simulator | 4179280 | `86% of the 146 user reviews for this game are positive` | Nov 3, 2026 |
| Project Afterfall | 3360890 | `74% of the 85 user reviews for this game are positive` | Nov 3, 2026 |
| Dead Sector | 4736470 | `No user reviews` | Nov 3, 2026 |
| Final Depth | 5300840 | `No user reviews` | Nov 3, 2026 |
| Outposters | 4519480 | `No user reviews` | Nov 3, 2026 |
| RIFTFALL | 4965490 | `No user reviews` | Nov 3, 2026 |
| Silica | 1494420 | `76% of the 3,627 user reviews in your language are positive` | Nov 3, 2026（1.0） |

## 二、硬筛记录

### 2.1 保留（19 个，全部 `待分析`）

| # | 游戏 | appid | 类型 | 上线日 | 硬筛理由 / 证据摘要 |
|---|------|-------|------|--------|--------------------|
| 212 | Dungeon Rampage Remastered | 3053950 | 1–4 人 Co-op 砍杀地牢 / 重制版 | 2026-11-03 | 已发售、**847 条 / 87%**（一手·商店页）；S3 `new_releases` 第 1 条；独立团队 Gamebreaking Studios |
| 213 | PIT OF GOBLIN | 3253530 | 在线 Co-op 恐怖 / 地精拾荒 | 2026-11-03 | 已发售、**949 条 / 84%**（一手）；1–4 人 Co-op；独立团队 Friendly Foe |
| 214 | Dead Sector | 4736470 | 数据中心经营管理 / EA | 2026-11-03 | 已发售、**0 条**（一手）；S3 `coming_soon` 第 3 条；服务器板卡/供电/网络/集群，系统深度足 |
| 215 | Final Depth | 5300840 | 传统 Roguelike / 地牢爬行 | 2026-11-03 | 已发售、**0 条**（一手）；S3 `new_releases` 第 24 条；$7.19 |
| 216 | Outposters | 4519480 | 1–4 人 Co-op 僵尸射击 + Roguelite | 2026-11-03 | 已发售、**0 条**（一手）；$12.74；波次防守 + 进城搜刮 |
| 217 | RIFTFALL | 4965490 | 复古 Co-op FPS / 20 关战役 | 2026-11-03 | 已发售、**0 条**（一手）；$9.99；6 武器 + 60+ 敌人 + Boss 竞技场 + 永久升级 |
| 218 | Moonshiner Simulator | 4179280 | 私酒酿造 / 生产模拟 + Co-op | 2026-11-03 | 已发售、**146 条 / 86%**（一手）；$10.79；配方/蒸馏/经营可拆 |
| 219 | Project Afterfall | 3360890 | 黑暗策略生存 RPG / 卡牌战术战斗 + Co-op | 2026-11-03 | 已发售、**85 条 / 74%**（一手）；$15.99；MuHa Games（Thea 系列） |
| 220 | DelveWright | 5004380 | 第一人称地牢爬行 + 回合制 JRPG 战斗 | Steam 标 2026-11-03（抓取时 `coming_soon=true`） | 未解锁；S3 `coming_soon` 第 8 条；实时探索 + 菜单战斗 + 重建城镇 |
| 221 | Fathom Reach | 4840010 | 水下 Roguelike 卡组构筑 / EA | 商店页 `Coming soon`（appdetails 标 2026-11-03，冲突） | 未发售；S3 `coming_soon` 第 7 条；卡组 Combo + 基地升级 + 被其他玩家 raid |
| 222 | Pathos | 5062560 | 回合制复古地牢爬行 RPG / Co-op + 关卡编辑器 | Steam 标 2026-11-03（抓取时 `coming_soon=true`） | 未解锁；**Popular Upcoming 第 95 位**；Steam Workshop + 程序生成战役 |
| 223 | Drawquarium | 4045480 | 画鱼养鱼 / 治愈水族箱模拟 | 2026-11-13 | 未发售；**Popular Upcoming 第 10 位**；可当动态壁纸 |
| 224 | WendyQuest: Legend of the Four Corner Stones | 3339970 | 2D 冒险 RPG / 像素战斗 | 2026-11-04 | 未发售；**Popular Upcoming 第 23 位**；**Free To Play** |
| 225 | Total Blade: Mythology | 4427790 | 沙盒 RPG + 大规模实时战场（3400 士兵） | 2026-11-04 | 未发售；**Popular Upcoming 第 31 位**；16 世纪欧亚、招募历史人物 |
| 226 | WORKS: Motorsport Factory | 5119400 | 赛车工厂经营 / 车队 Tycoon EA | 2026-11-05 | 未发售；**Popular Upcoming 第 66 位**；零件设计/修车/财务/债务 |
| 227 | PHUY | 4132280 | 1–4 人 Co-op 恐怖 / 博物馆盗窃 | 2026-11-05 | 未发售；**Popular Upcoming 第 81 位**；EA；解谜 + 潜行 + 生存 |
| 228 | Wielders of the Essence | 3546610 | 单机 Horde Survival + 基地建造 | 2026-11-05 | 未发售；**Popular Upcoming 第 88 位**；Lavapotion（Songs of Conquest 团队）；8 分钟一局 |
| 229 | Camping Resort Simulator | 4952320 | 露营地经营管理 / EA | 2026-11-04 | 未发售；**Popular Upcoming 第 91 位**；地形/营位/客房/客人假期 |
| 230 | Silica | 1494420 | RTS/FPS 混合 / 1–4 人 Co-op（1.0） | 2026-11-03 1.0 | 已发售、**3,627 条 / 76%**（一手·商店页）；独立团队 Martin 'Dram' Melichár，Bohemia Interactive 发行；EA 2023 起，11-03 转 1.0 |

### 2.2 剔除（按硬筛条款）

| 条款 | 被剔除的条目（来源） |
|---|---|
| AAA / 大厂成熟生态 | ArcheAge Chronicles（S1 #1）/ Football Manager 27（S1 #5）/ DreamWorks Shrek 2 Remastered（S1 #7）/ Pool of Radiance: Ruins of Myth Drannor（S1 #20）/ PAYDAY: Aces High（S1 #27）/ Warhammer 40,000: Dawn of War IV（S1 #85）/ Godzilla: Destroy All Monsters Melee Remastered（S2/S3）/ Ashes of the Singularity II（S1 #50，Stardock）/ Escape Academy 2: Back 2 School（S1 #52，前作已有成熟攻略生态）/ Plague Inc: The Board Game（S1 #82，既有 IP 桌游改编）/ Call of Duty: Modern Warfare 4、AION 2、Phantom Blade Zero、STAR WARS: Galactic Racer、Planet Zoo 2、CONTROL Resonant、WARDOGS、Resident Evil Requiem、Crimson Desert Enhanced、ACE COMBAT 8、Gears of War: E-Day（S5） |
| 纯竞技 / 电竞 / PvP 对抗 / 派对对抗 | **Scam Line（S2，1,147 条 84%，11-03；4–8 人社交欺骗 PvP，纯对抗，按条款跳过）** / ROB RUN（S1 #6，真人警察 vs 罪犯 PvP）/ just volleyball（S1 #2）/ PeeVPee（S1 #21）/ LYSSA: Goddess of Rage（S1 #29）/ Blood & Canvas: Bareknuckle Boxing（S1 #86）/ Potion-making: Path of the Alchemist（S1 #78，桌游改编 PvP） |
| 超休闲 / 增量 / 放置 / 整理 | Find The Needle（S1 #3）/ Worst Class Ever（S1 #9）/ Melvor Idle 2（S1 #60）/ Dirt Clicker（S1 #53）/ Reshine（S1 #68）/ Unharvest（S1 #47）/ Booster Pack Heroes（S1 #84）/ Never Sort By Color（S1 #44）/ One More Lawn（S1 #51）/ Silk Collector（S1 #90）/ We March as One（S1 #80，incremental auto battler）/ No Sleep Tonight（S3）/ In Triplicate（S3）/ Clean Start（S1 #24，休闲整理拼图）/ Gildoria（S1 #93，整理类）/ Dice Hoarder（S1 #75，整理类）/ Have you seen my knife?（S3，整理类）/ 各 `Desktop Pet Aquarium` 变体（S2） |
| 视觉小说 / 文字 AVG / 成人 | 妹調教日記（S1 #26）/ Warota: I Live Next to The Demon King's Castle LOL（S1 #70）/ Eternal Palace Sakura（S1 #33）/ Soul Strip: Waifu Card Battler（S3 `coming_soon` #1） |
| DLC / 硬件 / 非游戏条目 | Euro Truck Simulator 2 - Iceland / Coaches（S1 #45/#48）/ The Division 2 DLC 两条（S2/S3）/ Godzilla Digital Deluxe Upgrade（S2）/ Fantasy Grounds 模块 ×3（S2）/ Tessera 艺术包 ×13（S2）/ Steam Frame、Steam Machine、Steam Controller、Steam Deck（S3/S5）/ Astra Bestiary Soundtrack（S3）/ PixaMixa Pro Upgrade（S2） |
| 已停服 / 无重大更新的老游戏 | S4b 25 行全部老游戏（CS2 / Dota 2 / PUBG / Rust / Warframe / Cyberpunk 2077 / Valheim / R.E.P.O. …）；S5 榜内 Dota 2、Team Fortress 2、PUBG、Warframe、Cyberpunk 2077、Baldur's Gate 3 等（发售 ≥1 年且本轮无可见重大更新） |
| 已在池 / 已建站（去重） | DREADMOOR（#43）/ Cozy Game Restoration（#46）/ Carry On Together（#210）/ County of Fortune / Warhammer Survivors（#184）/ Underkeep / Dominus Gladiatus / Casualties: Unknown / HANDS OVER（#79）/ ALTEREDBLOOD+ / CRYMELIGHT / Hull Rupture / Dumpster Gang（#83）/ Annihilated（#80）/ Wall World Strategy / Theos: Cities Of Myth / Dear Passengers / Dungeon Munchies 2 / Emberville（#42）/ ZONE L.O.S.T. / Dungeonbound / Drunken Goddess Reflux（#52）/ Meadgard / Frostrail（#85）/ Spirit Crossing（#199）/ Airframe Ultra（#200）/ Main Sequence（#201）/ Astra Bestiary（#202）/ Mortuus（#203）/ DERELIKT（#204）/ Echo Mates（#205）/ Metro Anomaly（#206）/ Backdraft（#207）/ Undead Development 2（#208）/ Psycho-Sleuth（#209）/ Malignus（#81）/ Never Be Alone（#84）/ Stormforge（#56）/ Loftia（#44）/ Hivetide（#211）/ Ramen Shop Simulator / Death at Fleming Manor / Dungeons & Dynasties / Traffic Architect / Probably Stolen（#77）/ Moon Sweepers（#76）/ Queen's Domain（#169）/ CRACK（#166）/ over the hill（#49）/ How to Fish（#197）/ Scam With Your Friends（#198）/ Aniimo（#196）/ Enshrouded（#163） |

> 说明：**Scam Line（1,147 条 84%）命中「≤30 天且评测 ≥300」的数字口径，但被「纯竞技 PvP」条款硬筛掉**，未入池；**Silica（3,627 条 76%）同样命中并已入池 #230** —— 独立团队开发、Bohemia 发行，按 AAA 条款不构成硬否决，是否属「大厂成熟生态」交分析员判。
> RuneScape: Dragonwilds（9-15，26,754 条 81%）按「AAA 已有成熟 wiki 生态」跳过，不入池。

## 三、每个新候选的一手证据

> 通用说明：未发售候选的「评测 0 条」= 抓取时 `coming_soon=true`，不是「评测差」；价格未在 `appdetails` 返回 `price_overview` 的一律 `[待确认]`；**愿望单数字全部不可判定**（Steam 不公开，本轮无任何可信三方估算，MUST NOT 编造）。

### 212 Dungeon Rampage Remastered
- 商店页：https://store.steampowered.com/app/3053950/
- 开发/发行：Gamebreaking Studios；发售：Nov 3, 2026（`appdetails`，`coming_soon=false`）
- 类型：Action / Casual / Indie / RPG；1–4 人在线 Co-op
- 评测：**847 条 / 87% Very Positive**（一手，商店页 `All Reviews`，English 口径）；近 30 天 84 条 / 90%；$9.74
- 发现渠道：S2 `Released_DESC`（11-03）+ S3 `new_releases` 第 1 条
- 硬筛结论：留下。1–4 人合作砍杀地牢，英雄/武器/掉落/关卡页型可拆
- 疑点：Flash 时代老游戏重制，首发内容量与原版差异未知

### 213 PIT OF GOBLIN
- 商店页：https://store.steampowered.com/app/3253530/
- 开发/发行：Friendly Foe；发售：Nov 3, 2026
- 类型：Action / Adventure / Indie；在线 Co-op
- 评测：**949 条 / 84% Very Positive**（一手，商店页 `All Reviews`）；近 30 天 28 条 / 78%；$4.19
- 发现渠道：S2 `Released_DESC`（11-03）
- 硬筛结论：留下。在线 Co-op 恐怖 + 地精拾荒，地牢/陷阱/怪物/喂养机制可拆
- 疑点：低价小体量，可写独立页数量待核

### 214 Dead Sector
- 商店页：https://store.steampowered.com/app/4736470/
- 开发/发行：Lonely Cloud；发售：Nov 3, 2026；**Early Access**
- 类型：Indie / Simulation / Strategy
- 评测：**No user reviews**（一手，商店页）；$16.99
- 发现渠道：S3 `coming_soon` 第 3 条（现已上架）
- 硬筛结论：留下。数据中心经营管理，服务器板卡/供电/网络/集群/合约页型丰富
- 疑点：EA 首发；硬核运维题材，搜索需求结构未知

### 215 Final Depth
- 商店页：https://store.steampowered.com/app/5300840/
- 开发/发行：QuickBigly；发售：Nov 3, 2026
- 类型：Action / RPG / Strategy（传统 Roguelike）
- 评测：**No user reviews**（一手）；$7.19
- 发现渠道：S3 `new_releases` 第 24 条
- 硬筛结论：留下。职业/技能/装备/地牢层数等传统 roguelike 页型可拆
- 疑点：小团队、首发评测 0，实际内容量待核

### 216 Outposters
- 商店页：https://store.steampowered.com/app/4519480/
- 开发/发行：Capuchin Games；发售：Nov 3, 2026
- 类型：Action；1–4 人在线 Co-op
- 评测：**No user reviews**（一手）；$12.74
- 发现渠道：S2 `Released_DESC`（11-03）
- 硬筛结论：留下。波次防守 + 进城搜刮的僵尸 Roguelite，武器/升级/波次页可拆
- 疑点：0 评测，热度不可判定

### 217 RIFTFALL
- 商店页：https://store.steampowered.com/app/4965490/
- 开发/发行：GameEra Studios；发售：Nov 3, 2026
- 类型：Action / Indie；Co-op
- 评测：**No user reviews**（一手）；$9.99
- 发现渠道：S2 `Released_DESC`（11-03）
- 硬筛结论：留下。20 关战役 / 6 武器 + 副开火 / 60+ 敌人 / Boss 竞技场 / 永久升级，内容面宽
- 疑点：复古 FPS 品类竞争密集，需求侧由分析员判；0 评测

### 218 Moonshiner Simulator
- 商店页：https://store.steampowered.com/app/4179280/
- 开发/发行：Goosix Games；发售：Nov 3, 2026
- 类型：Action / Simulation / Strategy；Co-op
- 评测：**146 条 / 86% Very Positive**（一手）；$10.79
- 发现渠道：S2 `Released_DESC`（11-03）
- 硬筛结论：留下。私酒配方/蒸馏/原料/经营/联机页型可拆
- 疑点：评测 <300，未命中本轮优先口径

### 219 Project Afterfall
- 商店页：https://store.steampowered.com/app/3360890/
- 开发/发行：MuHa Games（Thea 系列）；发售：Nov 3, 2026
- 类型：RPG / Simulation / Strategy；Co-op；卡牌战术战斗
- 评测：**85 条 / 74% Mostly Positive**（一手）；$15.99
- 发现渠道：S2 `Released_DESC`（11-03）
- 硬筛结论：留下。Thea 世界观、殖民地重建/资源/卡牌战斗，系统深度足
- 疑点：好评率 74% 偏低、评测 <300；续作/同世界观，已有社区资料

### 220 DelveWright
- 商店页：https://store.steampowered.com/app/5004380/
- 开发/发行：CindieForge；发售：Steam 标 **Nov 3, 2026**，抓取时 `coming_soon=true`（**未解锁，日期 [待确认]**）
- 类型：Action / Adventure / RPG
- 评测：0 条（未解锁）；价格 `[待确认]`
- 热度：**仅 S3 `coming_soon` 第 8 条，无 Popular Upcoming 排名 → 热度不可判定**
- 硬筛结论：留下。第一人称实时探索 + 回合制菜单战斗 + 战利品银行 + 城镇重建
- 疑点：抓取时未解锁；小团队

### 221 Fathom Reach
- 商店页：https://store.steampowered.com/app/4840010/
- 开发/发行：Feldsparc；发售：**商店页显示 `Coming soon`，`appdetails` 标 Nov 3, 2026 → 冲突，[待确认]**
- 类型：Indie / Strategy / **Early Access**
- 评测：0 条（未发售）；价格 `[待确认]`
- 热度：**仅 S3 `coming_soon` 第 7 条，无 Popular Upcoming 排名 → 热度不可判定**
- 硬筛结论：留下。水下 Roguelike 卡组构筑 + 基地升级 + 异步 raid
- 疑点：发售日冲突；EA 首发内容量未知

### 222 Pathos
- 商店页：https://store.steampowered.com/app/5062560/
- 开发/发行：Contrary Games；发售：Steam 标 **Nov 3, 2026**，抓取时 `coming_soon=true`（**未解锁，日期 [待确认]**）
- 类型：Adventure / RPG；单机 + 本地/在线 Co-op；关卡编辑器 + Steam Workshop
- 评测：0 条（未解锁）；价格 `[待确认]`；**Popular Upcoming 第 95 位**（一手）
- 硬筛结论：留下。回合制复古地牢爬行、程序生成战役、角色定制，内容面宽
- 疑点：抓取时未解锁；复古地牢爬行属小众

### 223 Drawquarium
- 商店页：https://store.steampowered.com/app/4045480/
- 开发/发行：byKaleb / rokaplay；发售：Nov 13, 2026（`coming_soon=true`）
- 类型：Simulation；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 10 位**（一手）
- 硬筛结论：留下。画鱼→养鱼→装饰水族箱，可当动态壁纸；治愈向
- 疑点：**硬筛边界**：玩法偏轻、可能接近休闲小工具，入池并标注，交分析员判

### 224 WendyQuest: Legend of the Four Corner Stones
- 商店页：https://store.steampowered.com/app/3339970/
- 开发/发行：81monkeys；发售：Nov 4, 2026（`coming_soon=true`）
- 类型：Adventure / Casual / Indie / RPG；单机
- 评测：0 条（未发售）；**Free To Play**；**Popular Upcoming 第 23 位**（一手）
- 硬筛结论：留下。Wendy's 品牌 2D 像素冒险 RPG，战斗/谜题/关卡可拆
- 疑点：品牌联动推广游戏，内容长度未知；免费游戏变现弱（由分析员判）

### 225 Total Blade: Mythology
- 商店页：https://store.steampowered.com/app/4427790/
- 开发/发行：Moondolino；发售：Nov 4, 2026（`coming_soon=true`）
- 类型：Action / RPG / Simulation / Strategy；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 31 位**（一手）
- 硬筛结论：留下。3400 士兵大规模实时战场 + 沙盒 RPG + 城市征服 + 历史人物招募
- 疑点：小团队做大规模战场，成品完成度未知

### 226 WORKS: Motorsport Factory
- 商店页：https://store.steampowered.com/app/5119400/
- 开发/发行：River Rock Games；发售：Nov 5, 2026（`coming_soon=true`）；**Early Access**
- 类型：Casual / Racing / Sports / Strategy
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 66 位**（一手）
- 硬筛结论：留下。赛车工厂 Tycoon：零件设计/采购/修车/财务/债务
- 疑点：EA 首发；Racing 词可能偏「配置/赛事」

### 227 PHUY
- 商店页：https://store.steampowered.com/app/4132280/
- 开发/发行：Viridian St.；发售：Nov 5, 2026（`coming_soon=true`）；**Early Access**
- 类型：Action / Indie；1–4 人 Co-op
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 81 位**（一手）
- 硬筛结论：留下。博物馆盗窃 Co-op 恐怖：搜刮/解谜/潜行/逃生
- 疑点：EA 首发内容量未知

### 228 Wielders of the Essence
- 商店页：https://store.steampowered.com/app/3546610/
- 开发/发行：Lavapotion（Songs of Conquest 团队）；发售：Nov 5, 2026（`coming_soon=true`）
- 类型：Action / Indie；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 88 位**（一手）
- 硬筛结论：留下。Horde Survival + 基地建造：法术/兵种/城镇升级，8 分钟一局
- 疑点：**硬筛边界**：含 incremental 基地建造元素，但不是 idle/clicker；按 action horde survival 保留，交分析员判

### 229 Camping Resort Simulator
- 商店页：https://store.steampowered.com/app/4952320/
- 开发/发行：Cottondream Studios；发售：Nov 4, 2026（`coming_soon=true`）；**Early Access**
- 类型：Simulation / Strategy
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 91 位**（一手）
- 硬筛结论：留下。露营地经营管理：地形/营位/客房/设施/客人假期
- 疑点：EA 首发；模拟经营品类竞争密集

### 230 Silica
- 商店页：https://store.steampowered.com/app/1494420/
- 开发/发行：Martin 'Dram' Melichár / Bohemia Interactive；发售：**Nov 3, 2026（1.0，EA 自 2023 起）**
- 类型：Action / Indie / Strategy（RTS + FPS 混合）；1–4 人 Co-op
- 评测：**3,627 条 / 76% Mostly Positive**（一手，商店页 `All Reviews`，English 口径）；近 30 天 32 条 / 68%；$24.99
- 发现渠道：S2 `Released_DESC`（11-03）
- 硬筛结论：留下。RTS 资源/单位/建筑 + FPS 步兵战斗，阵营/兵种/建筑页可拆；1.0 属重大更新，不触发「>6 个月无更新」条款
- 疑点：**Bohemia Interactive 发行属「大厂成熟生态」边界**；EA 已 3 年，社区资料可能已积累（本岗不查 wiki，交分析员判）；76% 好评率不算高

## 四、疑点与不可判定清单

| 项 | 状态 | 说明 |
|---|---|---|
| SteamDB 趋势榜 | **不可判定** | 直连两个 IP 均 403 Cloudflare；未用任何三方转引数字 |
| Steam Next Fest 届次 | **不可判定** | 两次 30s 直连超时（`curl (28)`），未取到页面 |
| 2026-11-04 新上架 | **本轮无数据** | 美东仍为 11-03 下午；S2 400 行只覆盖 11-02～11-03 |
| 全部候选的 wishlist 数 | **不可判定** | Steam 不公开；本轮无可信三方估算，MUST NOT 编造 |
| 未发售候选的价格 | **`[待确认]`** | `appdetails` 未返回 `price_overview`（WendyQuest 为 Free To Play） |
| DelveWright / Pathos 是否已发售 | **`[待确认]`** | Steam 标 Nov 3 但抓取时 `coming_soon=true`，商店页无评测 |
| Fathom Reach 发售日 | **`[待确认]`** | 商店页 `Coming soon`，`appdetails` 标 Nov 3，二者冲突 |
| 已发售候选的「全语言评测总数」 | **不可判定** | 商店页部分显示 English/your language 口径，已在证据列注明 |
| 0 评测候选的热度 | **不可判定** | 上线当日/数小时，评测尚未积累；不等于需求差 |
| Steam 限流 | 已知障碍 | 单 IP 连续请求 2–3 次后超时，本轮 5 IP 轮换完成 90/90 |

## 五、去重说明

- 去重键：**游戏名（含副标题/别名）+ Steam appid**，同时对照 `dashboard/lib/sites.ts`、`.agent/build-history.json` 与 `CANDIDATE-POOL.md`。
- 本轮 19 个候选**均为池外新条目**；逐个执行 `grep -ril` 复核 `sites.ts` / `build-history.json` / `CANDIDATE-POOL.md`，全部 `none`。
- 池内已有、本轮再次出现在榜单的条目未重复入池，已在 §2.2 列出（含 DREADMOOR、Loftia、Hivetide、Probably Stolen、Moon Sweepers、How to Fish、Scam With Your Friends 等）。
- 已建站清单（`dashboard/lib/sites.ts` 41 站）中无本轮候选同名。

## 六、交接说明

- 交接物 1：`keyword-results/CANDIDATE-POOL.md` — 新增 **#212–#230**（19 行，13 列齐全，四维分 `—`，Wiki `—`，结论 `待分析`，证据列均有可复现 Steam 链接）
- 交接物 2：本报告
- 下游（候选分析员 `22` / `23`）下一步：对 `待分析` 行做硬门槛、6 条固定 SERP、域名实测、四维评分、成本回本
- 本轮**未**评分、**未**查 wiki 竞争、**未**采词、**未**建站、**未** commit / push
