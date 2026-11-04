# 发现轮报告 — 2026-11-05

> 执行：游戏侦察员（`docs/agents/11` / `12`）
> 下游：候选分析员（`22` / `23`）
> 任务编号：DISCOVERY-1105（材料版本 2026-11-05 04:05 轮 / 对应美东 2026-11-04 下午轮）
> 本报告只做「多源发现 + 硬筛 + 证据」，**不含四维评分、不含 wiki 竞争检查、不含采词、不含建站建议**。

## 0. 本轮口径

- 扫描窗口：**2026-11-05 04:05 – 04:55 CST（UTC+8）**；对应美东 **2026-11-04 15:05 – 15:55 EST**，落在美东下午轮（15:00–16:00）窗口内。
- 硬筛（MUST）：跳过 AAA / 强竞技·纯体育 / 超休闲·增量 / 视觉小说·文字 AVG / 已停服 / 发售超 6 个月且无重大更新 / 明显撞名泛词。
- 优先口径：**已发售 ≤30 天（≥ 2026-10-05）且 Steam 评测 ≥300**；未发售优先 **Popular Upcoming 有可复现排名**的候选。
- 侦察员只填候选池的 `# / 游戏 / 类型 / 上线日 / 发现日 / 证据`，结论一律 `待分析`；四维分、总分、Wiki 列留 `—`。
- 候选池原有最大编号 #230，本轮自 **#231** 起连续编号，新增 **27 个**（#231–#257）。
- **抓取时美东仍为 11-04 下午，11-05 尚无新上架条目**；S2 新发售窗口实际覆盖 11-04（239 条）、11-03（260 条），另有 1 条 Oct 9（非新作），已在报告中注明。

### 证据可信度分级

| 级别 | 含义 |
|---|---|
| **一手** | 本轮直接读 `store.steampowered.com` 的 `search/results`、`api/featuredcategories`、`api/appdetails`、商店页 `All Reviews` / `English Reviews` |
| **三方** | SteamCharts；仅作趋势背景，本轮未用三方数据入池 |
| **待确认 / 不可判定** | 取不到或只有弱来源，MUST NOT 写成确定值 |

## 一、搜索日志（4 主源 + 3 补充源）

采集通道：本机 DNS 对 `store.steampowered.com` 有投毒，裸 curl 会超时/失败。本轮先 `dig @1.1.1.1 / @8.8.8.8 / @9.9.9.9 / @223.5.5.5 / @114.114.114.114 / @8.8.4.4` 取到真实 A 记录（`23.36.254.11` / `23.45.138.131` / `23.210.18.110` / `104.83.198.104`），再 `curl --resolve store.steampowered.com:443:<IP>`；单 IP 连续请求会超时，靠 4 IP 轮换 + 重试完成。

| # | 来源 | 具体 URL / 接口 | 扫描时间 | HTTP | 返回条数 / 结果 |
|---|------|----------------|----------|------|----------------|
| **S1** | Steam Popular Upcoming（愿望单热度序）**主源** | `https://store.steampowered.com/search/results/?query&start=0&count=100&dynamic_data=&sort_by=_ASC&snr=1_7_7_popularcomingsoon_7&filter=popularcomingsoon&infinite=1&cc=us&l=english` | 04:06 CST | **200**（184,036 B） | **100 行**（rank 1–100），`total_count=65,142`。rank 1–10：Find The Needle / DREADMOOR / Football Manager 27 / Cozy Game Restoration / Worst Class Ever / DreamWorks Shrek 2 Remastered / County of Fortune / Carry On Together / Drawquarium / Underkeep |
| **S2** | Steam 新发售 `Released_DESC`（11-03～11-05）**主源** | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&cc=us&l=english&infinite=1` | 04:08–04:14 CST | **200 ×5**（214,228 / 214,281 / 209,141 / 210,019 / 211,695 B） | **500 行**：11-04 **239** / 11-03 **260** / Oct 9 **1**。**11-05 尚无条目**（美东仍 11-04 下午）；500 行边界停在 11-03，未再下探 |
| **S3** | Steam 官方 `featuredcategories` **主源** | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 04:07 CST | **200**（51,416 B） | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** / `specials` 10。`coming_soon` 首条 Compactor Baron，末条 Floorball Manager |
| **S4** | Steam `popularnewreleases`（补充主源，捞近 30 天已发售） | `https://store.steampowered.com/search/results/?query&start=0&count=100&filter=popularnewreleases&infinite=1&cc=us&l=english` | 04:15 CST | **200**（235,742 B） | **100 行**，`total_count=304,337`；榜内混有大量老游戏 / AAA（CS2 / Dota 2 / PUBG / Cyberpunk 2077 / Warframe / Baldur's Gate 3），近 30 天条目几乎全为池内已建/已分析（Probably Stolen / Moon Sweepers / Dressmaker / Queen's Domain / CRACK / over the hill / How to Fish / Aniimo / Scam With Your Friends / Loftia），**本轮零新增** |
| **S5** | SteamDB 趋势（第三方）**补充源** | `https://steamdb.info/` | 04:16 CST | **403 ×2**（10,516 B ×2） | 两个 A 记录 `104.20.34.212` / `172.66.175.250` 均 **HTTP 403**（Cloudflare 挑战页，无可解析榜单）→ **不可判定**，未编造任何趋势数据 |
| **S6** | SteamCharts 总榜（S5 的等价第三方趋势源） | `https://steamcharts.com/top`（`-L` 跟随跳转） | 04:17 CST | **200**（43,437 B） | **25 行**，全部为老游戏 / AAA（CS2 / Dota 2 / PUBG / Phantom Blade Zero / Rust / WARDOGS / ARC Raiders / Valheim / Enshrouded / R.E.P.O. …），**无近 30 天新作 → 本轮零候选**；仅证明第三方趋势通道可用 |
| **S7** | Steam Next Fest（补充源） | `https://store.steampowered.com/sale/nextfest`（`-L`） | 04:18 CST | **200**（3,083,506 B） | 页内日期仍为 **October 19–26**，页头 `Next Fest October 2026 - LIVE NOW` 为未撤文案；页面内无新届次日期（`2027` 命中均为 appid 数字巧合）→ **无新届次，不可判定**，不产出候选 |
| **S8** | Steam `appdetails`（定档/品类/价格复核） | `https://store.steampowered.com/api/appdetails?appids={id}&cc=us&l=english` | 04:10–04:40 CST | **200**（**48 个 appid** 逐个复核，4 IP 轮换） | 48/48 `success=true`；发售日、`coming_soon`、genres、developers/publishers、`is_free`、`price_overview` 均一手 |
| **S9** | Steam 商店页（评测数复核） | `https://store.steampowered.com/app/{id}/?cc=us&l=english` | 04:20–04:55 CST | **200**（**29 个**候选/边界店页） | 直接读 `All Reviews` / `English Reviews` 区块；无评测的读 `No user reviews` / `N user reviews - Need more user reviews to generate a score` |

### 1.1 已发售候选的评测数复核（一手口径说明）

评测数一律取**商店页评测区块**；未使用 `appreviews` JSON 接口，未做任何估算。`English Reviews` 表示商店页当前显示 English 口径，已在证据列注明。

| 候选 | appid | 商店页原文 | 发售日 |
|---|---|---|---|
| VOID/BREAKER | 2615540 | `English Reviews: Very Positive (2,046) - 93% of the 2,046 user reviews ...` | Nov 4, 2026 |
| Lightyear Frontier | 1677110 | `English Reviews: Very Positive (2,549) - 82% of the 2,549 user reviews ...` | Nov 4, 2026 |
| Worship | 1548180 | `All Reviews: Mostly Positive (215) - 78% of the 215 user reviews ...` | Nov 4, 2026 |
| Snow Resort Simulator | 3299080 | `All Reviews: Very Positive (143) - 95% of the 143 user reviews ...` | Nov 4, 2026 |
| Horses of Hoofprint Bay | 3727090 | `All Reviews: Very Positive (226) - 100% of the 226 user reviews ...` | Nov 4, 2026 |
| Sushiamo | 4555040 | `All Reviews: 2 user reviews - Need more user reviews to generate a score` | Nov 4, 2026 |
| Diskette Dungeon | 4280450 | `All Reviews: 2 user reviews - Need more user reviews to generate a score` | Nov 4, 2026 |
| Fjordal | 5105360 | `All Reviews: 1 user reviews - Need more user reviews to generate a score` | Nov 4, 2026 |
| Wardspire | 5047110 | `All Reviews: No user reviews` | Nov 4, 2026 |
| Souterrain | 5072070 | `All Reviews: No user reviews` | Nov 4, 2026 |
| Lost Liminal | 3491960 | `All Reviews: No user reviews` | Nov 4, 2026 |
| Greedy Little Kingdoms | 4414460 | `All Reviews: No user reviews` | Nov 4, 2026 |
| Frontier Planetfall | 5451230 | `All Reviews: No user reviews` | Nov 4, 2026 |
| Wildixir | 5233410 | `All Reviews: No user reviews` | Nov 4, 2026 |

> 未发售候选的「0 条」= 抓取时未解锁/未发售，不是「评测差」。The Curator / The Smiling Flesh 的 `appdetails` 标 Nov 4 但 `coming_soon=true`，商店页无评测，日期记 `[待确认]`。

## 二、硬筛记录

### 2.1 保留（27 个，全部 `待分析`）

| # | 游戏 | appid | 类型 | 上线日 | 硬筛理由 / 证据摘要 |
|---|------|-------|------|--------|--------------------|
| 231 | VOID/BREAKER | 2615540 | 子弹地狱 Roguelite FPS / 枪械改装 | 2026-11-04 | 已发售、**2,046 条 / 93%**（一手·商店页 English 口径）；Stubby Games 开发、Playstack 发行；单机 |
| 232 | Lightyear Frontier | 1677110 | 开放世界机甲农场 / 1–4 人 Co-op | 2026-11-04 | 已发售、**2,549 条 / 82%**（一手·English 口径）；FRAME BREAK 开发、Coffee Stain 发行 |
| 233 | Worship | 1548180 | Pikmin 式邪教 Roguelike | 2026-11-04 | 已发售、**215 条 / 78%**（一手）；血绘仪式 + 信徒军队；单机 |
| 234 | Sushiamo | 4555040 | 寿司 Roguelike 卡组构筑 | 2026-11-04 | 已发售、**2 条（无好评率）**（一手）；Balatro 式食材/工具/酱料组合 |
| 235 | Wardspire | 5047110 | 北欧神话塔防 / 五伤害类型克制 | 2026-11-04 | 已发售、**0 条**（一手）；S2 `Released_DESC`（11-04） |
| 236 | Souterrain | 5072070 | Occult 骰子 + 卡组 Roguelike | 2026-11-04 | 已发售、**0 条**（一手）；S2 `Released_DESC`（11-04） |
| 237 | Fjordal | 5105360 | 维京村庄建造 / 资源与王命 | 2026-11-04 | 已发售、**1 条（无好评率）**（一手）；955 年挪威峡湾背景 |
| 238 | Lost Liminal | 3491960 | Liminal 恐怖冒险 / 记忆碎片 | 2026-11-04 | 已发售、**0 条**（一手）；商店页名称带前导空格，需清洗 |
| 239 | Diskette Dungeon | 4280450 | 办公室传送门地牢爬行 / 复古 | 2026-11-04 | 已发售、**2 条（无好评率）**（一手）；S3 `new_releases` 第 9 条 |
| 240 | Greedy Little Kingdoms | 4414460 | Roguelike 城市建造 / 六边形地图 | 2026-11-04 | 已发售、**0 条**（一手）；短局城建 + 资源/神器 |
| 241 | Snow Resort Simulator | 3299080 | 第一人称雪场经营 | 2026-11-04 | 已发售、**143 条 / 95%**（一手）；S3 `new_releases` 第 21 条 |
| 242 | Horses of Hoofprint Bay | 3727090 | 马匹训练与育马场模拟 | 2026-11-04 | 已发售、**226 条 / 100%**（一手）；The Mane Quest / FinPlay 发行 |
| 243 | Frontier Planetfall | 5451230 | 第一人称外星生存建造 / EA | 2026-11-04 | 已发售、**0 条**（一手）；恐龙 frontier + 采集/建造 |
| 244 | Wildixir | 5233410 | 炼金 Survivor Roguelite | 2026-11-04 | 已发售、**0 条**（一手）；$4.24 低价小体量 |
| 245 | The Curator | 4321120 | Roguelite 画廊经营 / EA | 2026-11-04（`coming_soon=true`，`[待确认]`） | 未解锁；S3 `coming_soon` 第 9 条；仅货架，无 Popular Upcoming 排名 |
| 246 | The Smiling Flesh | 4969050 | 第一人称生存恐怖 / 潜行盗窃 | 2026-11-04（`coming_soon=true`，`[待确认]`） | 未解锁；S3 `coming_soon` 第 7 条；仅货架，无 Popular Upcoming 排名 |
| 247 | Oboro no Ichi | 4559930 | 日式灵魂集市经营 / EA | 2026-11-09 | 未发售；**Popular Upcoming 第 48 位**；和风集市建造/经营 |
| 248 | Where the Seeds Fall | 4139580 | 动作冒险 / 护送「Fell Child」 | 2026-11-05 | 未发售；**Popular Upcoming 第 73 位**；Cygames 发行 |
| 249 | Neo Junk City | 2378230 | 动作冒险 RPG / 赛博垃圾都市 | 2026-11-09 | 未发售；**Popular Upcoming 第 78 位**；demo 已上线 |
| 250 | PITH | 4775660 | Metroidbrainia 解谜平台 | 2026-11-06 | 未发售；**Popular Upcoming 第 76 位**；非线性互联小世界 |
| 251 | It's About Pirates | 4468540 | 海上 Survivors-like / 船只升级 | 2026-11-06 | 未发售；**Popular Upcoming 第 59 位**；海浪/海怪/船舱升级 |
| 252 | Farm & Feast | 4521650 | 农场 + 餐厅经营 / EA | 2026-11-11 | 未发售；**Popular Upcoming 第 61 位**；种植 + 餐厅服务双循环 |
| 253 | The Winery - Winemaking Simulator | 4914970 | 酿酒模拟 / EA | 2026-11-05 | 未发售；**Popular Upcoming 第 65 位**；配方/生产/季候事件 |
| 254 | Trafficity | 5185750 | 交通导向城市建造 | 2026-11-16 | 未发售；**Popular Upcoming 第 81 位**；道路/车道/路口工具 |
| 255 | Tenebrarium | 4880410 | 外星殖民模拟 | 2026-11-06 | 未发售；**Popular Upcoming 第 92 位**；Teno 物种/资源/融合 |
| 256 | Hillthorn | 3504050 | 山地悬疑冒险 | 2026-11-10 | 未发售；**Popular Upcoming 第 91 位**；Raw Fury 发行 |
| 257 | Slotbound | 4459590 | Roguelike 自动战斗塔防 / 老虎机召唤 | 2026-11-09 | 未发售；**Popular Upcoming 第 71 位**；老虎机仅战斗机制，非赌博/放置 |

### 2.2 剔除（按硬筛条款）

| 条款 | 被剔除的条目（来源） |
|---|---|
| AAA / 大厂成熟生态 / 既有大 IP | ArcheAge Chronicles（S4，1,830 条 57%）/ Football Manager 27、DreamWorks Shrek 2 Remastered、Pool of Radiance: Ruins of Myth Drannor、PAYDAY: Aces High、Escape Academy 2: Back 2 School、Ashes of the Singularity II、Warhammer 40,000: Dawn of War IV、Monster Train 2: The Punished（S1，既有 IP 扩展）/ Call of Duty: Modern Warfare 4、Phantom Blade Zero、AION 2、CONTROL Resonant、FINAL FANTASY RESONANCE、Godzilla: Destroy All Monsters Melee Remastered、Crimson Desert Enhanced、EA SPORTS FC 27、NBA 2K27、ACE COMBAT 8、Gears of War: E-Day、Borderlands 4、Baldur's Gate 3、Cyberpunk 2077（S4） |
| 纯竞技 / 电竞 / PvP 对抗 / 派对对抗 | ROB RUN（S2，137 条 43% 的 PvP）/ just volleyball、PeeVPee、LYSSA: Goddess of Rage（S1）/ Blood & Canvas: Bareknuckle Boxing（S2）/ SONIC PICO PARK（S1，派对对抗）/ Gun a Rat（S1，2–20 人非对称 PvP）/ PUCKVPUCK、Pogo Together（S2）/ Football Life Simulator（S2，1,605 条 67%，体育经营且与 FM 生态重合） |
| 超休闲 / 增量 / 放置 / 整理 | Find The Needle、Worst Class Ever、Clean Start、Never Sort By Color、Dirt Clicker、Melvor Idle 2、Dice Hoarder、One More Lawn、Unharvest、Reshine、Booster Pack Heroes、Silk Collector、Gildoria、King in the Mountain（S1，incremental mining）/ We March as One（S1，incremental auto battler）/ Number Machine: Math Factory（S1）/ Idle Garden、Axomorph Idle、Endless Void: Idle Tower Defence、Prigod Idle、Spincremental、Magic Clicker、Idle Swimmers、Desktop Slime Graveyard: Tap Reaper、Multi Purpose Wheel Incremental、Desktop Gugu、Just Keep Defending And Mining（S2，增量防守）/ MUPO（S1，音乐节奏/排行榜类，非攻略型） |
| 视觉小说 / 文字 AVG / 互动影像 | Warota: I Live Next to The Demon King's Castle LOL（S1）/ Eternal Palace Sakura（S2，12 条 83%）/ Yukizuki no Seisou（S2）/ Waifu Curator（S1）/ Pretty girls don't want you to die（S2）/ Can Love Save Me? Demo（S2）/ DAWN AEROWAR（S1 #84，`interactive animated film`，按互动影像跳过） |
| DLC / 硬件 / 原声 / 非游戏条目 | Cubus Tower Soundtrack、VOID/BREAKER Soundtrack、IRON SOL Soundtrack、Wardspire Soundtrack、Starshapes OST、Mancalero Soundtrack、ERLIK Soundtrack、HerbTeaMan soundtrack、Far Far West OST（S2）/ Plague Inc: The Board Game DLC ×4、Playrooms - Support DLC、Sushiamo Supporter Pack、VOID/BREAKER Supporter's Pack、Nozile 武器 DLC ×5、Horses of Hoofprint Bay Supporter Pack、Fantasy Grounds - Pathfinder 2 RPG（S2）/ Victoria 3: State and Revolution、Euro Truck Simulator 2 - Coaches / Iceland（S1）/ FINAL FANTASY XIV: Evercold（S3）/ Steam Frame、Steam Machine、Steam Controller、Steam Deck（S3/S4）/ 各 `Demo` 条目（S2 Nori2 / 萌塔物语 / Roof by Roof / Jar of Gnomes / Hellobnb 等） |
| 已停服 / 无重大更新的老游戏 | S4 100 行绝大多数为老游戏（CS2 / Dota 2 / PUBG / Rust / Warframe / Cyberpunk 2077 / Baldur's Gate 3 / ELDEN RING / Team Fortress 2 / Apex Legends …）；S6 SteamCharts 25 行全部老游戏。以上发售 ≥1 年且本轮无可见重大更新 |
| 已在池 / 已建站（去重） | SpellChain（#183）/ Safari-TV（#178）/ Elven Huntress: Sunveil（#179）/ DREADMOOR（#43）/ Cozy Game Restoration / County of Fortune / Carry On Together（#210）/ Drawquarium（#223）/ Underkeep / Warhammer Survivors（#184）/ Dominus Gladiatus / Casualties: Unknown / HANDS OVER（#79）/ ALTEREDBLOOD+ / Annihilated（#80）/ Dumpster Gang（#83）/ Wall World Strategy / Dungeon Munchies 2 / ZONE L.O.S.T. / Dungeonbound / Meadgard / Metro Anomaly（#206）/ Dear Passengers / Airframe Ultra（#200）/ Drunken Goddess Reflux（#52）/ Emberville（#42）/ Main Sequence（#201）/ WORKS（#226）/ Psycho-Sleuth（#209）/ Stormforge（#56）/ Frostrail（#85）/ Spirit Crossing（#199）/ PHUY（#227）/ DERELIKT（#204）/ Never Be Alone（#84）/ Malignus（#81）/ Mortuus（#203）/ Wielders of the Essence（#228）/ Potion-making: Path of the Alchemist / Fathom Reach（#221）/ Echo Mates（#205）/ Total Blade: Mythology（#225）/ Camping Resort Simulator（#229）/ Hull Rupture（#177）/ Theos: Cities Of Myth（#187） |

> 说明：**Hull Rupture（S2，33 条 84%）** 与 **Theos: Cities Of Myth（S2，10 条 60%）** 已在池，未重复入池；**Godzilla: Destroy All Monsters Melee Remastered（S4，575 条 96%）** 命中数字口径但按 AAA 重制跳过；**Lightyear Frontier** 虽由 Coffee Stain 发行、评测量大，但为独立团队 FRAME BREAK 开发，按 AAA 条款不构成硬否决，入池交分析员判。

## 三、每个新候选的一手证据

> 通用说明：未发售候选的「0 条」= 抓取时未解锁/未发售，不是「评测差」；价格未在 `appdetails` 返回 `price_overview` 的一律 `[待确认]`；**愿望单数字全部不可判定**（Steam 不公开，本轮无任何可信三方估算，MUST NOT 编造）。

### 231 VOID/BREAKER
- 商店页：https://store.steampowered.com/app/2615540/
- 开发/发行：Stubby Games / Playstack；发售：Nov 4, 2026（`appdetails`，`coming_soon=false`）
- 类型：Action / Adventure / Indie；子弹地狱 Roguelite FPS；单机
- 评测：**2,046 条 / 93% Very Positive**（一手，商店页 `English Reviews` 口径）；近 30 天 41 条 / 92%；$17.99
- 发现渠道：S2 `Released_DESC`（11-04）+ S3 `new_releases` 第 27 条
- 硬筛结论：留下。枪械改装 / 词缀 / 敌人 / Boss / 关卡构筑可拆
- 疑点：FPS 品类竞争密集（本岗不查 wiki，交分析员判）；可写页数待核

### 232 Lightyear Frontier
- 商店页：https://store.steampowered.com/app/1677110/
- 开发/发行：FRAME BREAK / Coffee Stain Publishing；发售：Nov 4, 2026（`appdetails`，`coming_soon=false`）
- 类型：开放世界机甲农场；单机 + 在线 Co-op（1–4 人）
- 评测：**2,549 条 / 82% Very Positive**（一手，商店页 `English Reviews` 口径）；近 30 天 68 条 / 79%；$23.99
- 发现渠道：S2 `Released_DESC`（11-04）+ S4 `popularnewreleases`
- 硬筛结论：留下。作物 / 机甲模块 / 自动化 / 区域资源 / 多人协作可拆
- 疑点：商店页标 Nov 4, 2026 且评测量大，疑为 EA 转 1.0（具体阶段待分析员核）；已有社区资料可能较多（本岗不查 wiki）

### 233 Worship
- 商店页：https://store.steampowered.com/app/1548180/
- 开发/发行：Chasing Rats Games；发售：Nov 4, 2026（`appdetails`，`coming_soon=false`）
- 类型：Action / Adventure / Indie / Strategy；Pikmin 式邪教 Roguelike；单机
- 评测：**215 条 / 78% Mostly Positive**（一手，商店页 `All Reviews`）；近 30 天 14 条 / 85%；$14.99
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。血绘仪式 / 信徒兵种 / 神祇祝福 / 地图腐化可拆
- 疑点：评测 <300；78% 好评率一般

### 234 Sushiamo
- 商店页：https://store.steampowered.com/app/4555040/
- 开发/发行：Panello Games；发售：Nov 4, 2026
- 类型：Casual / Indie / Strategy；寿司 Roguelike 卡组构筑；单机
- 评测：**2 条（`Need more user reviews to generate a score`，无好评率）**（一手，商店页）；$11.99
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。31 食材 / 98 工具 / 46 酱料 / 25 精英客 / 7 难度可拆
- 疑点：上线首日评测不足；「sushi」泛词撞名风险待分析员判

### 235 Wardspire
- 商店页：https://store.steampowered.com/app/5047110/
- 开发/发行：SoftForge IT Kft.；发售：Nov 4, 2026
- 类型：Indie / Strategy；北欧神话塔防；单机
- 评测：**0 条（`No user reviews`）**（一手，商店页）；$9.99
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。五伤害类型 / 抗性 / 飞行单位 / 九界 Boss / 防御塔可拆
- 疑点：0 评测，热度不可判定

### 236 Souterrain
- 商店页：https://store.steampowered.com/app/5072070/
- 开发/发行：Elder Tree Games；发售：Nov 4, 2026
- 类型：Casual / Indie / Strategy；Occult 骰子 + 卡组 Roguelike；单机
- 评测：**0 条（`No user reviews`）**（一手，商店页）；$9.74
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。骰子操控 / 牌组 / 赌场机制 / 灵魂债务可拆
- 疑点：0 评测；骰子+牌组双系统，可写页数待核

### 237 Fjordal
- 商店页：https://store.steampowered.com/app/5105360/
- 开发/发行：Andreasintech；发售：Nov 4, 2026
- 类型：Indie / Simulation / Strategy；维京村庄建造；单机
- 评测：**1 条（`Need more user reviews to generate a score`，无好评率）**（一手，商店页）；$16.99
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。建筑 / 工人 / 资源精炼 / 王命可拆
- 疑点：上线首日评测不足

### 238 Lost Liminal
- 商店页：https://store.steampowered.com/app/3491960/
- 开发/发行：TuJi Game；发售：Nov 4, 2026
- 类型：Action / Adventure / Indie；Liminal 恐怖冒险；单机
- 评测：**0 条（`No user reviews`）**（一手，商店页）；$7.19
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。Liminal 空间 / 记忆碎片 / 追逐 / 谜题可拆
- 疑点：商店页名称为 ` Lost Liminal`（前导空格），锚定词需清洗；0 评测

### 239 Diskette Dungeon
- 商店页：https://store.steampowered.com/app/4280450/
- 开发/发行：MM88；发售：Nov 4, 2026
- 类型：Action / Casual / Indie / RPG；办公室传送门地牢爬行；单机
- 评测：**2 条（无好评率）**（一手，商店页）；$8.49
- 发现渠道：S2 `Released_DESC`（11-04）+ S3 `new_releases` 第 9 条
- 硬筛结论：留下。楼层 / 装备 / 敌人 / 复古地牢机制可拆
- 疑点：上线首日评测不足；复古地牢爬行竞争密集

### 240 Greedy Little Kingdoms
- 商店页：https://store.steampowered.com/app/4414460/
- 开发/发行：zlorky；发售：Nov 4, 2026
- 类型：Strategy；Roguelike 城市建造；单机
- 评测：**0 条（`No user reviews`）**（一手，商店页）；$9.99
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。六边形地图 / 资源 / 工坊 / 神器 / 国王心情可拆
- 疑点：0 评测；短局城建可写页数待核

### 241 Snow Resort Simulator
- 商店页：https://store.steampowered.com/app/3299080/
- 开发/发行：Vovel Games；发售：Nov 4, 2026
- 类型：Casual / Indie / Simulation；第一人称雪场经营；单机
- 评测：**143 条 / 95% Very Positive**（一手，商店页 `All Reviews`）；$17.99
- 发现渠道：S2 `Released_DESC`（11-04）+ S3 `new_releases` 第 21 条
- 硬筛结论：留下。设施 / 客群 / 雪道 / 手工维护 / 季节经营可拆
- 疑点：评测 <300；第一人称手工经营，系统深度待核

### 242 Horses of Hoofprint Bay
- 商店页：https://store.steampowered.com/app/3727090/
- 开发/发行：Thogli Studios / The Mane Quest、FinPlay (CN/JP)；发售：Nov 4, 2026
- 类型：Casual / Simulation / Sports；马匹训练与育马场模拟；单机
- 评测：**226 条 / 100% Very Positive**（一手，商店页 `All Reviews`）；$22.94
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。马匹护理 / 训练 / 赛事 / 育马 / 设施可拆
- 疑点：Sports 标签但非竞技，属育马经营；评测 <300

### 243 Frontier Planetfall
- 商店页：https://store.steampowered.com/app/5451230/
- 开发/发行：Flamingo Rampage Games；发售：Nov 4, 2026；**Early Access**
- 类型：Action / Adventure / Indie / Early Access；第一人称外星生存建造；单机
- 评测：**0 条（`No user reviews`）**（一手，商店页）；$7.99
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。采集 / 建造 / 工具 / 武器 / 区域 / 恐龙生态可拆
- 疑点：EA 首发内容量未知；生存建造品类竞争密集

### 244 Wildixir
- 商店页：https://store.steampowered.com/app/5233410/
- 开发/发行：Alexframe；发售：Nov 4, 2026
- 类型：Action / Indie；炼金 Survivor Roguelite；单机
- 评测：**0 条（`No user reviews`）**（一手，商店页）；$4.24
- 发现渠道：S2 `Released_DESC`（11-04）
- 硬筛结论：留下。双武器 / 炼金配方 / 自动攻击 / 波次可拆
- 疑点：survivor-like 供给密集；低价小体量，可写页数待核

### 245 The Curator
- 商店页：https://store.steampowered.com/app/4321120/
- 开发/发行：dogandemir；发售：Steam 标 **Nov 4, 2026**，抓取时 `coming_soon=true`（**未解锁，日期 [待确认]**）
- 类型：Casual / Indie / Strategy / Early Access；Roguelite 画廊经营；单机
- 评测：0 条（未解锁）；价格 `[待确认]`
- 热度：**仅 S3 `coming_soon` 第 9 条，无 Popular Upcoming 排名 → 热度不可判定**
- 硬筛结论：留下。艺术品技能 / 每日布展 / 收藏组合 / 巡展路线可拆
- 疑点：抓取时未解锁；EA 首发内容量未知

### 246 The Smiling Flesh
- 商店页：https://store.steampowered.com/app/4969050/
- 开发/发行：Dinomore Games；发售：Steam 标 **Nov 4, 2026**，抓取时 `coming_soon=true`（**未解锁，日期 [待确认]**）
- 类型：Action / Adventure / Indie；第一人称生存恐怖 / 潜行盗窃；单机
- 评测：0 条（未解锁）；价格 `[待确认]`
- 热度：**仅 S3 `coming_soon` 第 7 条，无 Popular Upcoming 排名 → 热度不可判定**
- 硬筛结论：留下。潜行路线 / 保险箱 / 猎人 AI / 机关解谜可拆
- 疑点：抓取时未解锁；发售日与 `coming_soon` 冲突

### 247 Oboro no Ichi
- 商店页：https://store.steampowered.com/app/4559930/
- 开发/发行：TheLaba；发售：Nov 9, 2026（`coming_soon=true`）；**Early Access**
- 类型：Casual / Indie / Simulation / Early Access；日式灵魂集市经营；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 48 位**（一手）
- 硬筛结论：留下。摊位 / 灵魂客群 / 记忆主题 / 集市扩建可拆
- 疑点：EA 首发；和风集市经营，可写页数待核

### 248 Where the Seeds Fall
- 商店页：https://store.steampowered.com/app/4139580/
- 开发/发行：CygamesEdge、ZEREO Inc. / Cygames, Inc.；发售：Nov 5, 2026（`coming_soon=true`）
- 类型：Action / Adventure / Casual / Indie；动作冒险 / 护送「Fell Child」；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 73 位**（一手）
- 硬筛结论：留下。世界树家园 / Blight / 护送 / 战斗 / 区域可拆
- 疑点：Cygames 发行，IP 生态规模待核（本岗不查 wiki）

### 249 Neo Junk City
- 商店页：https://store.steampowered.com/app/2378230/
- 开发/发行：Starblade Games；发售：Nov 9, 2026（`coming_soon=true`）
- 类型：Action / Adventure / Indie / RPG；动作冒险 RPG；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 78 位**（一手）；demo 已上线
- 硬筛结论：留下。赛博都市 / 变异生物 / 载具 / 任务 / 战斗可拆
- 疑点：RPG 系统深度待核

### 250 PITH
- 商店页：https://store.steampowered.com/app/4775660/
- 开发/发行：ItllBeFunTheySaid；发售：Nov 6, 2026（`coming_soon=true`）
- 类型：Indie；Metroidbrainia 解谜平台；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 76 位**（一手）
- 硬筛结论：留下。互联小世界 / 工具 / 秘密 / 非线性探索可拆
- 疑点：非线性解谜，攻略型词结构待分析员判

### 251 It's About Pirates
- 商店页：https://store.steampowered.com/app/4468540/
- 开发/发行：Elderwoof Games；发售：Nov 6, 2026（`coming_soon=true`）
- 类型：Action；海上 Survivors-like / 船只升级；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 59 位**（一手）
- 硬筛结论：留下。船只 / 火炮 / 船员 / 海怪 / 风暴事件可拆
- 疑点：survivor-like 供给密集；可写页数待核

### 252 Farm & Feast
- 商店页：https://store.steampowered.com/app/4521650/
- 开发/发行：dummy dino；发售：Nov 11, 2026（`coming_soon=true`）；**Early Access**
- 类型：Casual / Indie / Simulation / Early Access；农场 + 餐厅经营；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 61 位**（一手）
- 硬筛结论：留下。作物 / 菜谱 / 餐厅服务 / 装饰 / 客群可拆
- 疑点：EA 首发；cosy 模拟经营竞争密集

### 253 The Winery - Winemaking Simulator
- 商店页：https://store.steampowered.com/app/4914970/
- 开发/发行：Quasar Studio；发售：Nov 5, 2026（`coming_soon=true`）；**Early Access**
- 类型：Indie / Simulation / Early Access；酿酒模拟；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 65 位**（一手）
- 硬筛结论：留下。葡萄 / 配方 / 发酵 / 客户 / 季候事件可拆
- 疑点：EA 首发；与既有 Winemaking Simulator 撞名风险待分析员判

### 254 Trafficity
- 商店页：https://store.steampowered.com/app/5185750/
- 开发/发行：Onramp Games；发售：Nov 16, 2026（`coming_soon=true`）
- 类型：Indie / Simulation；交通导向城市建造；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 81 位**（一手）
- 硬筛结论：留下。道路 / 车道 / 路口 / 交通流 / 城市规划可拆
- 疑点：交通/道路工具类内容，攻略型词偏少（由分析员判）

### 255 Tenebrarium
- 商店页：https://store.steampowered.com/app/4880410/
- 开发/发行：Whatdog；发售：Nov 6, 2026（`coming_soon=true`）
- 类型：Casual / Indie / Simulation；外星殖民模拟；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 92 位**（一手）
- 硬筛结论：留下。Teno 物种 / 资源 / 融合 / 殖民地扩张可拆
- 疑点：轻量殖民模拟，系统深度待核

### 256 Hillthorn
- 商店页：https://store.steampowered.com/app/3504050/
- 开发/发行：Fool Moon、Finnegan Motors / Raw Fury；发售：Nov 10, 2026（`coming_soon=true`）
- 类型：Adventure / Indie；山地悬疑冒险；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 91 位**（一手）
- 硬筛结论：留下。山地路线 / 村民 / 野生动物 / 失踪儿童谜题可拆
- 疑点：Raw Fury 发行；悬疑冒险内容量待核

### 257 Slotbound
- 商店页：https://store.steampowered.com/app/4459590/
- 开发/发行：Optima Arch；发售：Nov 9, 2026（`coming_soon=true`）
- 类型：Indie / Strategy；Roguelike 自动战斗塔防 / 老虎机召唤；单机
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 71 位**（一手）
- 硬筛结论：留下。3×3 老虎机 / 单位 / 吸收 / 道具 / Cores 可拆
- 疑点：**硬筛边界**：老虎机是战斗机制不是赌博/放置，交分析员判

## 四、疑点与不可判定清单

| 项 | 状态 | 说明 |
|---|---|---|
| SteamDB 趋势榜 | **不可判定** | 直连两个 IP 均 403 Cloudflare；未用任何三方转引数字 |
| Steam Next Fest 届次 | **不可判定** | 页面 HTTP 200，但页内日期仍为 October 19–26、页头 `LIVE NOW` 为未撤文案；无新届次日期 |
| 2026-11-05 新上架 | **本轮无数据** | 美东仍为 11-04 下午；S2 500 行只覆盖 11-03～11-04 |
| 全部候选的 wishlist 数 | **不可判定** | Steam 不公开；本轮无可信三方估算，MUST NOT 编造 |
| 未发售候选的价格 | **`[待确认]`** | `appdetails` 未返回 `price_overview`；EA/未定档条目尤其如此 |
| The Curator / The Smiling Flesh 是否已发售 | **`[待确认]`** | `appdetails` 标 Nov 4 但抓取时 `coming_soon=true`，商店页无评测 |
| Lightyear Frontier 的 EA/1.0 阶段 | **`[待确认]`** | 商店页 Release Date 为 Nov 4, 2026 且评测量大，疑为转正；未在新闻/公告中逐条核实 |
| Lost Liminal 商店名 | **待清洗** | 商店页名称为 ` Lost Liminal`（前导空格），采词前需 trim |
| 已发售候选的「全语言评测总数」 | **不可判定** | 部分页面显示 English 口径，已在证据列注明 |
| 0 评测候选的热度 | **不可判定** | 上线当日/数小时，评测尚未积累；不等于需求差 |
| 老虎机等题材边界 | **交分析员** | Slotbound 的老虎机是战斗机制；Sushiamo 的「sushi」泛词撞名风险，均需分析员判 |

## 五、去重说明

- 去重键：**游戏名（含副标题/别名）+ Steam appid**，同时对照 `dashboard/lib/sites.ts`、`.agent/build-history.json` 与 `CANDIDATE-POOL.md`。
- 本轮 27 个候选**均为池外新条目**；逐个执行 `grep -ril` 复核 `sites.ts` / `build-history.json` / `CANDIDATE-POOL.md`，除下列 3 个外全部 `none`：
  - **SpellChain** → 池内 #183（未重复入池）
  - **Safari-TV** → 池内 #178（未重复入池）
  - **Elven Huntress: Sunveil** → 池内 #179（未重复入池）
- 池内已有、本轮再次出现在榜单的条目未重复入池，已在 §2.2 列出（含 DREADMOOR、Carry On Together、Drawquarium、Metro Anomaly、Airframe Ultra、Main Sequence、Psycho-Sleuth、Stormforge、Spirit Crossing、PHUY、DERELIKT、Never Be Alone、Malignus、Mortuus、Wielders of the Essence、Fathom Reach、Echo Mates、Total Blade: Mythology、Camping Resort Simulator、WORKS、Hull Rupture、Theos: Cities Of Myth 等）。
- 已建站清单（`dashboard/lib/sites.ts`）中无本轮候选同名。

## 六、交接说明

- 交接物 1：`keyword-results/CANDIDATE-POOL.md` — 新增 **#231–#257**（27 行，13 列齐全，四维分 `—`，Wiki `—`，结论 `待分析`，证据列均有可复现 Steam 链接）
- 交接物 2：本报告
- 下游（候选分析员 `22` / `23`）下一步：对 `待分析` 行做硬门槛、6 条固定 SERP、域名实测、四维评分、成本回本
- 本轮**未**评分、**未**查 wiki 竞争、**未**采词、**未**建站、**未** commit / push
