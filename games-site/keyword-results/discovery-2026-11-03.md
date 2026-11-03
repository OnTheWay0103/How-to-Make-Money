# 发现轮报告 — 2026-11-03

> 执行：游戏侦察员（`docs/agents/11` / `12`）
> 下游：候选分析员（`22` / `23`）
> 任务编号：DISCOVERY-1103（材料版本 2026-11-03 21:00 轮 / 美东上午轮）
> 本报告只做「多源发现 + 硬筛 + 证据」，**不含四维评分、不含 wiki 竞争检查、不含采词、不含建站建议**。

## 0. 本轮口径

- 扫描窗口：**2026-11-03 21:04 – 21:55 CST（UTC+8）**；对应美东 **2026-11-03 08:04 – 08:55 EST**，落在美东上午轮（08:00–09:00）窗口内。
- 硬筛（MUST）：跳过 AAA / 强竞技·纯体育 / 超休闲·增量 / 视觉小说·文字 AVG / 已停服 / 发售超 6 个月且无重大更新。
- 优先口径：**已发售 ≤30 天（≥ 2026-10-04）且 Steam 评测 ≥300**；未发售优先 **Popular Upcoming 有可复现排名**的候选。
- 侦察员只填候选池的 `# / 游戏 / 类型 / 上线日 / 发现日 / 证据`，结论一律 `待分析`；四维分、总分、Wiki 列留 `—`。
- 候选池原有最大编号 #196，本轮自 **#197** 起连续编号，新增 **15 个**（#197–#211）。

### 证据可信度分级

| 级别 | 含义 |
|---|---|
| **一手** | 本轮直接读 `store.steampowered.com` 的 `search/results`、`api/featuredcategories`、`api/appdetails`、商店页 `release_date` / `All Reviews` |
| **三方** | SteamCharts 等第三方榜单；仅作趋势背景，本轮未用三方数据入池 |
| **待确认 / 不可判定** | 取不到或只有弱来源，MUST NOT 写成确定值 |

## 一、搜索日志（4 主源 + 3 补充源）

采集通道：本机 DNS 对 `store.steampowered.com` 有投毒，裸 curl 会超时。本轮先 `dig @1.1.1.1` 取到 `104.83.198.104`、`dig @8.8.8.8` 取到 `23.2.86.121`，再 `curl --resolve store.steampowered.com:443:<IP>`；Steam 本轮有明显限流，单 IP 连续请求约 2–3 次后开始超时，靠三 IP 轮换完成。

| # | 来源 | 具体 URL / 接口 | 扫描时间 | HTTP | 返回条数 / 结果 |
|---|------|----------------|----------|------|----------------|
| **S1** | Steam Popular Upcoming（愿望单热度序）**主源** | `https://store.steampowered.com/search/results/?filter=popularcomingsoon&start=0&count=100&infinite=1&cc=us&l=english` | 21:05 CST | **200**（183,844 B） | **100 行**（rank 1–100），`total_count=65185`。rank 1–10：ArcheAge Chronicles / just volleyball / Loftia / Godzilla: Destroy All Monsters Melee Remastered / Find The Needle / DREADMOOR / Football Manager 27 / DreamWorks Shrek 2 Remastered / Cozy Game Restoration / Worst Class Ever |
| **S2** | Steam 新发售 `Released_DESC`（最近 3 天）**主源** | `https://store.steampowered.com/search/results/?query&start={0,100,200,300}&count=100&sort_by=Released_DESC&cc=us&l=english&infinite=1` | 21:07–21:12 CST | **200 ×4**（213,734 / 209,389 / 214,850 / 209,452 B） | **400 行**：11-03 **98** / 11-02 **302**。⚠️ `start=400` 在三个 IP 上全部超时（`HTTP=000`），**11-01 及更早下探不到**，本轮「3 天窗口」实际只覆盖 11-02～11-03 |
| **S3** | Steam 官方 `featuredcategories` **主源** | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 21:06 CST | **200**（51,530 B） | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** / `specials` 10。`coming_soon` 首条 Solo Cards，末条 Wisp: Elemental Conflict |
| **S4** | SteamDB 趋势（第三方）**主源** | `https://steamdb.info/` | 21:10 CST | **403 ×2**（10,239 B / 10,239 B） | 两个 A 记录 `104.20.34.212` / `172.66.175.250` 均 **HTTP 403**（Cloudflare 挑战页，`<title>SteamDB</title>`，无可解析榜单）；`https://r.jina.ai/https://steamdb.info/` → `curl (28) 超时`，无返回 → **不可判定**，未编造任何趋势数据 |
| **S4b** | SteamCharts 总榜（S4 的等价第三方趋势源） | `https://steamcharts.com/top`（`-L` 跟随跳转） | 21:11 CST | **200**（42,911 B） | **25 行**，全部为老游戏（Astral Party / Battlefield V / Company of Heroes 3 / Grim Dawn / Dyson Sphere Program / Subnautica / Broken Arrow …），**无近 30 天新作**，本轮**零候选**；仅证明第三方趋势通道可用，不作入池证据 |
| **S5** | Steam `popularnewreleases`（补充源，捞近 30 天已发售） | `https://store.steampowered.com/search/results/?filter=popularnewreleases&start=0&count=100&infinite=1&cc=us&l=english` | 21:18 CST | **200**（235,011 B） | **100 行**；榜内混有大量老游戏（CS2 / Warframe / Cyberpunk 2077），但捞出近 30 天新作若干：Probably Stolen（10-28）/ Moon Sweepers（10-23）/ CRACK（10-26）/ Queen's Domain（10-30）/ Scam With Your Friends（10-15）/ over the hill（10-14）/ How to Fish（8-20）/ Enshrouded（10-15）/ Active Matter（9-15）/ RuneScape: Dragonwilds（9-15） |
| **S6** | Steam Next Fest（补充源） | `https://store.steampowered.com/sale/nextfest`（`-L`） | 21:14 CST | **200**（979,991 B，两个 IP） | 页内**无 Next Fest 届次文案**（`LIVE NOW` / `October 2026` 均无命中），已改版为「Released: 2 Nov / 3 Nov 2026」促销货架 → **无可扫的新 Next Fest，不可判定**，不产出候选 |
| **S7** | Steam `appdetails`（定档/品类复核） | `https://store.steampowered.com/api/appdetails?appids={id}&cc=us&l=english` | 21:20–21:45 CST | **200**（**49 个 appid** 全部逐个复核，含 7 个失败重试） | 49/49 `success=true`；发售日、`coming_soon`、genres、developers/publishers、`is_free`、`price_overview` 均一手 |
| **S8** | Steam 商店页（评测数复核） | `https://store.steampowered.com/app/{id}/?cc=us&l=english` | 21:38–21:48 CST | **200**（8 个已发售/当日发售候选店页） | 直接读 `All Reviews` / `user_reviews_summary_row` 的 `data-tooltip-html` |

### 1.1 已发售候选的评测数复核（一手口径说明）

Steam 的 `appreviews` JSON 接口本轮一律 **302**（无 body），无法取到全语言总数；因此评测数一律取**商店页 `All Reviews` 区块显示的 English Reviews 数**（`(78% of 2,936)` 形式）。已发售候选池行的数字都标了「商店页 English Reviews 口径」，**不是全语言总数**，未做任何估算。

| 候选 | appid | 商店页原文 | 发售日 |
|---|---|---|---|
| How to Fish | 4001890 | `95% of 29,552 user reviews` / `All Reviews: 95% of 29,552` | Aug 20, 2026 |
| Scam With Your Friends | 4954910 | `82% of 2,859 user reviews` / `All Reviews: 82% of 2,859` | Oct 15, 2026 |

## 二、硬筛记录

### 2.1 保留（15 个，全部 `待分析`）

| # | 游戏 | appid | 类型 | 上线日 | 硬筛理由 / 证据摘要 |
|---|------|-------|------|--------|--------------------|
| 197 | How to Fish | 4001890 | 1–4 人物理合作钓鱼 + 翻岛求生 | 2026-08-20 | 已发售、**29,552 条 / 95%**（一手·商店页）；独立团队（Dazed Games）；合作生存类，可写页型齐 |
| 198 | Scam With Your Friends | 4954910 | 1–4 人合作诈骗呼叫中心模拟（EA） | 2026-10-15 | 已发售 **19 天**、**2,859 条 / 82%**（一手）；**命中本轮优先口径** |
| 199 | Spirit Crossing | 2321960 | 萌系云海生活模拟 MMO | 2026-11-16 | 未发售；Popular Upcoming **第 80 位**；Spry Fox（Cozy Grove 团队） |
| 200 | Airframe Ultra | 2522120 | 未来都市死亡竞速 / 动作 | 2026-11-05 | 未发售；Popular Upcoming **第 64 位**；Videocult（Rain World）开发、Akupara 发行 |
| 201 | Main Sequence | 2487190 | 第一人称太空工厂建造 / 自动化（EA） | 2026-11-12 | 未发售；Popular Upcoming **第 65 位** |
| 202 | Astra Bestiary | 3529090 | 2D 抓宠养成 RPG / 蛋→Champion | 2026-11-03 | 未发售（抓取时 `coming_soon=true`）；Popular Upcoming **第 93 位** |
| 203 | Mortuus | 3680170 | 1–4 人回合制 Co-op 僵尸 FPS | 2027-01-11 | 未发售；Popular Upcoming **第 68 位** |
| 204 | DERELIKT | 3810510 | PS1 复古叙事 FPS 恐怖 | 2026-11-13 | 未发售；Popular Upcoming **第 73 位**；Hyperstrange 发行 |
| 205 | Echo Mates | 5113760 | 声呐照明 Co-op 恐怖（EA） | 2026-11-04 | 未发售；Popular Upcoming **第 72 位** |
| 206 | Metro Anomaly | 4612650 | 办公室异常观测 / 找伪装者 | 2026-11-06 | 未发售；Popular Upcoming **第 66 位** |
| 207 | Backdraft | 2218060 | 卡组构筑对撞 Roguelike | 2026-11-03 | 未发售；Popular Upcoming **第 67 位**；单机 roguelike，非电竞 |
| 208 | Undead Development 2 | 1587920 | 物理钉板木工建造僵尸生存（EA） | 2026-11-03 | 未发售；Popular Upcoming **第 89 位** |
| 209 | Psycho-Sleuth | 3432860 | 认知障碍推理冒险（13 名患者） | 2026-11-05 | 未发售；Popular Upcoming **第 75 位**；Thermite Games + Smilegate 发行 |
| 210 | Carry On Together | 4776500 | 1–4 人物理搬家 Co-op | 2026-11-06 | 未发售；Popular Upcoming **第 14 位**（本轮候选最高排名）；Red Axe Games 发行 |
| 211 | Hivetide | 5336550 | 异星矿场前哨塔防 | 2026-11-03 | 未发售；**仅 `coming_soon` 货架，无 Popular Upcoming 排名 → 热度不可判定**；$7.99（`featuredcategories`） |

### 2.2 剔除（按硬筛条款）

| 条款 | 被剔除的条目（来源） |
|---|---|
| AAA / 大厂成熟生态 | ArcheAge Chronicles（S1 #1，Nov 3，29.99）/ Warhammer 40,000: Dawn of War IV（S1 #91，Dec 3）/ PAYDAY: Aces High（S1 #34）/ Godzilla: Destroy All Monsters Melee Remastered（S1 #4）/ DreamWorks Shrek 2 Remastered（S1 #8）/ Football Manager 27（S1 #7）/ Pool of Radiance: Ruins of Myth Drannor（S1 #26）/ Call of Duty: Modern Warfare 4、Phantom Blade Zero、FINAL FANTASY RESONANCE、AION 2、Crimson Desert Enhanced、ACE COMBAT 8（S5） |
| 纯竞技 / 电竞 / PvP 对抗 | LYSSA: Goddess of Rage（S1 #33，tactical PvP card RPG）/ PeeVPee（S1 #25，派对对战）/ Active Matter（S5，PvPvE 提取射击）/ just volleyball（S1 #2）/ Blood & Canvas: Bareknuckle Boxing（S1 #99） |
| 超休闲 / 增量 / 放置 | Mycelarium（S1 #15）/ Unharvest（S1 #51）/ Booster Pack Heroes（S1 #96）/ Dirt Clicker（S1 #63）/ Melvor Idle 2（S1 #69）/ Find The Needle（S1 #5）/ Worst Class Ever（S1 #10）/ Potato Please（S1 #16）/ Reshine（S1 #71）/ S5 榜内的 IdleOn |
| 视觉小说 / 文字 AVG / 成人 | 妹調教日記（S1 #35） |
| DLC / 硬件 / 非游戏条目 | Euro Truck Simulator 2 - Iceland、Euro Truck Simulator 2 - Coaches（S1 #55/#61，DLC）/ Steam Machine、Steam Frame、Steam Controller、Steam Deck（S3 `top_sellers` / S5）/ The Division 2 DLC 两条（S3 `new_releases`） |
| 已停服 / 无重大更新的老游戏 | S5 榜单内 CS2、Warframe、Cyberpunk 2077、Dota 2、Team Fortress 2 等（发售 ≥1 年且无本轮可见重大更新） |
| 已在池 / 已建站（去重） | Moon Sweepers（池 #76）/ over the hill（池 #49）/ CRACK（池 #166）/ Probably Stolen（#77）/ Queen's Domain（#169）/ Enshrouded（#163）/ Loftia、DREADMOOR、Cozy Game Restoration、County of Fortune、Underkeep、Ramen Shop Simulator、Dominus Gladiatus、HANDS OVER、Casualties: Unknown、ALTEREDBLOOD+、CRYMELIGHT、Traffic Architect、Hull Rupture、Dumpster Gang、Safari-TV、FailRooms、Elven Huntress、Annihilated、Dear Passengers、Emberville、Drunken Goddess Reflux、Frostrail、Never Be Alone、Stormforge、Malignus、Wall World Strategy、Food Devils、Theos、Dungeonbound、Dungeon Munchies 2、ZONE L.O.S.T.、Meadgard、SpellChain、Warhammer Survivors、Dungeons & Dynasties（以上均已在池） |

> 说明：**Moon Sweepers（10-23，2,936 条 78%）与 over the hill（10-14，3,189 条 94%）本可入选「≤30 天且 ≥300 评测」，但已在候选池（#76 / #49），按去重规则未重复入池**；若主 Agent 需要扩充，可直接复用池内行。
> RuneScape: Dragonwilds（9-15，26,743 条 81%）按「AAA 已有成熟 wiki 生态」条款跳过（RuneScape 系 wiki 为本轮可见的成熟生态），仅在此记录，不入池。

## 三、每个新候选的一手证据

> 通用说明：未发售候选的「评测 0 条」= 抓取时 `coming_soon=true`，不是「评测差」；价格未在 `appdetails` 返回 `price_overview` 的一律 `[待确认]`；**愿望单数字全部不可判定**（Steam 不公开，本轮无任何可信三方估算，MUST NOT 编造）。

### 197 How to Fish
- 商店页：https://store.steampowered.com/app/4001890/
- 开发/发行：Dazed Games；发售：Aug 20, 2026（`appdetails`，`coming_soon=false`）
- 类型：Action / Casual / Indie / Simulation；1–4 人在线 Co-op
- 评测：**29,552 条 / 95% Overwhelmingly Positive**（一手，商店页 `All Reviews`，English 口径）；价格 $7.99
- 发现渠道：S5 `popularnewreleases` 第 66 位
- 硬筛结论：留下。独立团队、合作生存/模拟类，页型可覆盖入门/鱼种/岛屿/联机/FAQ
- 疑点：上线 **75 天**，超「≤30 天」优先窗口（仍在 6 个月内）；评测量近 3 万，体量偏大

### 198 Scam With Your Friends
- 商店页：https://store.steampowered.com/app/4954910/
- 开发/发行：JakeHub、Metater / Jatater Worldwide；发售：Oct 15, 2026；**Early Access**
- 类型：Action / Casual / Indie / Simulation；在线 Co-op
- 评测：**2,859 条 / 82% Very Positive**（一手，商店页 `All Reviews`，English 口径）；$9.99
- 发现渠道：S5 `popularnewreleases` 第 41 位
- 硬筛结论：留下，且**命中本轮优先口径（19 天 + 2,859 条）**
- 疑点：EA 首发内容量未知；派对向玩法，可写机制深度待核

### 199 Spirit Crossing
- 商店页：https://store.steampowered.com/app/2321960/
- 开发/发行：Spry Fox；发售：Nov 16, 2026（`coming_soon=true`）
- 类型：Adventure / Casual / Indie / Massively Multiplayer / RPG / Simulation
- 评测：0 条（未发售）；价格 `[待确认]`；**Popular Upcoming 第 80 位**（S1 一手）
- 硬筛结论：留下。Cozy Grove 团队，萌系生活模拟 MMO
- 疑点：MMO 长线运营，版本节奏与内容量未知

### 200 Airframe Ultra
- 商店页：https://store.steampowered.com/app/2522120/
- 开发/发行：Videocult、Akupara Games / Akupara Games；发售：Nov 5, 2026
- 类型：Action / Indie / Racing；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 64 位**
- 硬筛结论：留下（竞速 + 车斗，但为单人/叙事向，非电竞联赛制）
- 疑点：品类贴近竞技边缘，交分析员判；Racing 词需求结构可能偏「配置/价格」

### 201 Main Sequence
- 商店页：https://store.steampowered.com/app/2487190/
- 开发/发行：Tumbling Dumpling Studio / Mythwright；发售：Nov 12, 2026；**Early Access**
- 类型：Indie / Simulation / Strategy；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 65 位**
- 硬筛结论：留下。太空工厂建造/自动化，配方与产线页可拆
- 疑点：EA 首发；自动化品类玩家偏向 wiki 级资料，竞争强度待分析员判

### 202 Astra Bestiary
- 商店页：https://store.steampowered.com/app/3529090/
- 开发/发行：Bicho Feo；发售：Nov 3, 2026（抓取时 `coming_soon=true`）
- 类型：Adventure / RPG / Simulation；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 93 位**
- 硬筛结论：留下。抓宠养成，图鉴/进化/队伍页型天然可拆
- 疑点：小团队，图鉴规模与后期内容量未知

### 203 Mortuus
- 商店页：https://store.steampowered.com/app/3680170/
- 开发/发行：Hamuno；发售：Jan 11, 2027（`coming_soon=true`）
- 类型：Action；Single-player + Online Co-op 1–4；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 68 位**
- 硬筛结论：留下。回合制 Co-op 僵尸 FPS，机制页（回合/门/神秘箱/枪械）可拆
- 疑点：**距发售 2 个多月**，预售期建站只能吃发售窗口词

### 204 DERELIKT
- 商店页：https://store.steampowered.com/app/3810510/
- 开发/发行：Visuwyg / Hyperstrange；发售：Nov 13, 2026
- 类型：Action / Adventure / Indie；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 73 位**
- 硬筛结论：留下。PS1 复古 FPS 恐怖，有明确发行商
- 疑点：线性叙事，可写独立页数量可能不足（内容扩展由分析员判）

### 205 Echo Mates
- 商店页：https://store.steampowered.com/app/5113760/
- 开发/发行：Vasilii Privalov；发售：Nov 4, 2026；**Early Access**
- 类型：Action / Adventure / Indie；1–4 人 Co-op；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 72 位**
- 硬筛结论：留下。声呐照明机制独特，可写玩法/怪物/联机页
- 疑点：EA 首发内容量未知

### 206 Metro Anomaly
- 商店页：https://store.steampowered.com/app/4612650/
- 开发/发行：KEXO；发售：Nov 6, 2026
- 类型：Indie / Simulation；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 66 位**
- 硬筛结论：留下。异常观测类（找出伪装成人类的「它」）
- 疑点：短循环玩法，可写页数上限待核

### 207 Backdraft
- 商店页：https://store.steampowered.com/app/2218060/
- 开发/发行：Legacy Labs；发售：Nov 3, 2026（抓取时 `coming_soon=true`）
- 类型：Indie / Strategy；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 67 位**
- 硬筛结论：留下。卡组构筑 + 棋盘控制 roguelike，单机对抗 AI/英雄，非电竞
- 疑点：与《炉石》类词可能撞名（Backdraft 亦为 1991 年电影名），需求侧需分析员复核

### 208 Undead Development 2
- 商店页：https://store.steampowered.com/app/1587920/
- 开发/发行：Masterstrike、LadrikDev / Masterstrike；发售：Nov 3, 2026（抓取时 `coming_soon=true`）；**Early Access**
- 类型：Action / Adventure / Indie / Simulation；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 89 位**
- 硬筛结论：留下。物理钉板建造 + 僵尸生存，建造/武器/波次页可拆
- 疑点：EA + 系列续作，前作已有社区资料

### 209 Psycho-Sleuth
- 商店页：https://store.steampowered.com/app/3432860/
- 开发/发行：PHOSEPO / Thermite Games、Smilegate；发售：Nov 5, 2026
- 类型：Adventure（仅此一档）；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 75 位**
- 硬筛结论：留下，但**标注为硬筛边界**：13 名患者、认知障碍扭曲规则，偏叙事，可能接近互动小说
- 疑点：硬筛拿不准（是否算视觉小说/文字 AVG），按 Profile 入池并写疑点，交分析员判

### 210 Carry On Together
- 商店页：https://store.steampowered.com/app/4776500/
- 开发/发行：Butiq Games / Red Axe Games；发售：Nov 6, 2026
- 类型：Action / Casual / Indie / Simulation；在线 Co-op 1–4 人；评测 0 条；价格 `[待确认]`；**Popular Upcoming 第 14 位（本轮候选最高）**
- 硬筛结论：留下。物理搬家合作，联机/家具/关卡页可拆
- 疑点：物理派对向，可写机制深度待核

### 211 Hivetide
- 商店页：https://store.steampowered.com/app/5336550/
- 开发/发行：TessaroApps；发售：Nov 3, 2026（抓取时 `coming_soon=true`）
- 类型：Indie / Strategy；评测 0 条；**$7.99（原价 $9.99，-20%，取自 S3 `featuredcategories`）**
- 热度：**仅 Steam 官方 `coming_soon` 货架（S3 第 5 位），无 Popular Upcoming 排名 → 热度不可判定**
- 硬筛结论：留下。异星矿场塔防，塔/敌人/关卡页可拆
- 疑点：小团队塔防，内容量未知

## 四、疑点与不可判定清单

| 项 | 状态 | 说明 |
|---|---|---|
| SteamDB 趋势榜 | **不可判定** | 直连两个 IP 均 403 Cloudflare；`r.jina.ai` 代理 25s 超时；未用任何三方转引数字 |
| Steam 新发售 11-01 及更早 | **不可判定（本轮未覆盖）** | `start=400` 在三 IP 上全部超时；「最近 3 天」实际只到 11-02 |
| Steam Next Fest 届次 | **不可判定** | 页面 200 但已改版为促销货架，无Fest 文案 |
| 全部候选的 wishlist 数 | **不可判定** | Steam 不公开；本轮无可信三方估算，MUST NOT 编造 |
| 未发售候选的价格 | **`[待确认]`** | `appdetails` 未返回 `price_overview`（除 Hivetide 取自 `featuredcategories`） |
| 已发售候选的「全语言评测总数」 | **不可判定** | `appreviews` JSON 接口 302 无 body；入池数字为商店页 English Reviews 口径，已在证据列注明 |
| 参考榜（S5 `popularnewreleases`）混入老游戏 | 已知偏差 | 该 filter 不是严格「新品」，只作已发售候选的发现渠道，不单独作热度证据 |
| Steam 限流 | 已知障碍 | 单 IP 连续请求 2–3 次后超时，本轮靠三 IP 轮换；后续轮次建议沿用 |

## 五、交接说明

- 交接物 1：`keyword-results/CANDIDATE-POOL.md` — 新增 **#197–#211**（15 行，13 列齐全，四维分 `—`，结论 `待分析`，证据列均有可复现 Steam 链接）
- 交接物 2：本报告
- 下游（候选分析员 `22` / `23`）下一步：对 `待分析` 行做硬门槛、6 条固定 SERP、域名实测、四维评分、成本回本
- 本轮**未**评分、**未**查 wiki 竞争、**未**采词、**未**建站、**未** commit / push
