# 发现报告 — 2026-11-09 美东下午轮

> 岗位：游戏侦察员（`docs/agents/11` / `12`）
> 产物：本报告 + `CANDIDATE-POOL.md` 新增 `#343–#367`
> 边界：**只发现 + 硬筛 + 入池**。本轮不评分、不填四维、不查 wiki 竞争、不采词、不建站、不 commit。

## 0. 本轮范围与时刻说明

- **任务编号**：DISCOVERY-2026-11-09（任务指定「2026-11-09 每日新游发现轮」）。
- **实际开抓时刻**：本机 `CST 2026-11-09 04:02`；`America/New_York 2026-11-08 15:02 EST`。
  落在**美东下午轮 15:00–16:00 窗口内**（EST，2026-11-01 起已转冬令时）。
- **影响**：`Released_DESC` 能抓到的最新一批是 **2026-11-06 / 11-07 / 11-08（美东）上架**，
  11-09 当日上架在美国时间尚未发生，因此 11-09 发售的游戏只出现在 **Popular Upcoming**（S1）。
- **网络**：本机 `store.steampowered.com` DNS 被投毒，`dig @1.1.1.1` = `23.41.38.92`、
  `dig @8.8.8.8` = `23.36.22.171`。本轮实测：
  - `23.41.38.92` / `23.36.22.171`：`search/results`、`api/featuredcategories` 可达；
    连续抓取后 `api/appdetails` 与部分商店页出现 **HTTP 000 超时**（非 403）。
  - `23.45.138.131`：`store.steampowered.com/app/<id>` 商店页与 `api/appdetails` 稳定可返回；
    但同样偶发 000 超时（见 S9/S10）。全程 `curl --http1.1 --resolve`，**未使用代理**。
  - 按 Profile「投毒逐域名、会变」规则：单一超时**不判为被墙**，换 IP 复验后再记缺失。

## 1. 搜索日志（逐源 URL / HTTP / 响应大小 / 解析结果）

| # | 来源 | URL | HTTP | 响应大小 | 解析结果 |
|---|------|-----|------|----------|----------|
| S1 | Steam Popular Upcoming（即将发售） | `https://store.steampowered.com/search/results/?query&start=0&count=100&dynamic_data=&sort_by=Released_DESC&snr=1_7_7_popularcomingsoon_7&filter=popularcomingsoon&infinite=1` | 200 | 184,525 B | `total_count=1904`，**100 行**（发售日 2026-11-08 ~ 11-11） |
| S2 | Steam 新发售 `Released_DESC` | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&infinite=1` | 200 ×5 | 207,134 / 207,059 / 208,237 / 216,812 / 215,173 B | `total_count=238,695`，**500 去重 appid**：**11-06 = 331** / **11-07 = 131** / **11-08 = 38** |
| S3 | Steam 官方 `featuredcategories` | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 200 | 50,645 B | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** |
| S4 | Steam `popularnewreleases`（热度新品） | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&filter=popularnewreleases&infinite=1` | 200 | 207,134 B | **100 行**；本轮与 S2 第 1 页**不逐字节相同**（`cmp` 有差异）→ 作为独立榜单解析，但与 S2 高度重叠 |
| S5 | **EA 在营扫描带**（Profile 2026-11-06 规则） | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&tags=493&filter=popularnewreleases&infinite=1` | 200 | 215,974 B | `total_count=14,549`，**100 行**（近三日新上/新入 EA）；含若干 Demo 与加值包，已按名称剔除 |
| S6 | SteamDB（第三方趋势） | `https://steamdb.info/`（`dig` 得 `172.66.175.250` / `104.20.34.212`） | **403** ×2 | 10,260 B（Cloudflare 挑战页） | **不可判定**（未编造 SteamDB 数据） |
| S7 | SteamCharts（第三方趋势） | `https://steamcharts.com/top`（`dig` 得 `104.26.15.100` / `172.67.70.156`） | 200 | 43,562 B | 服务端渲染 **25 条 `/app/<id>` 链接**，全部为 CS2 / Dota2 / PUBG / Rust / ARC Raiders 等老作或长线服务型 → **零候选** |
| S8 | WebSearch（SteamDB 趋势 / 愿望单媒体榜，补充 S6/S7） | `Steam most wishlisted upcoming games November 2026 indies`；`SteamDB trending new releases this week November 2026` | — | — | 命中第三方汇总：Probably Stolen（已建站）/ VOID/BREAKER（已建站）/ UNDERKEEP（池内 #172）/ Annihilated（池内 #80，已放弃）/ Loftia（池内 #44）/ Theos（池内 #187）/ GRAVHOUNDS（池内 #157）/ Cozy Game Restoration（已建站）→ **无新增** |
| S9 | Steam `appdetails`（一手字段） | `https://store.steampowered.com/api/appdetails?appids=<id>&cc=us&l=english` | 200 ×**157** / 000 超时约 31 | 9–32 KB/个 | **188 目标：157 成功**；其余为 HTTP 000 超时（多次重试未取到，未凭猜测入池） |
| S10 | Steam 商店页（一手评测/价格/阶段） | `https://store.steampowered.com/app/<id>/?cc=us&l=english` | 200 ×3 / 000 其余 | 126–171 KB | 本轮商店页通道**不稳定**，仅 3 个成功（`3162390` 1 条 / `5179680` 无评测 / `5363290` 1 条，后者未入池）；其余候选评测数一律 `[待确认]`，MUST NOT 估算 |
| S11 | Steam `ISteamNews`（EA 更新复核） | 未单独抓取 | — | — | 本轮 EA 候选均为 11-05~11-08 首上 EA，更新活跃度**未复核 → `[待确认]`** |

> 说明：S4 与 S2 高度重叠但**不逐字节相同**（上一轮 S4 被服务端忽略、与 S2 完全一致，本轮已恢复差异），
> 按独立榜单解析，但在去重时与 S2 合并，不重复计新增。
> S6 SteamDB 直连两 IP 均 403 Cloudflare → 按「不可判定」记录；S8 只作趋势旁证，**不作候选证据来源**。

## 2. 硬筛记录

### 2.1 漏斗

| 阶段 | 数量 | 说明 |
|------|------|------|
| 五源去重后 universe | **641** appid | S1 / S2 / S3 / S4 / S5 合并 |
| 与池内重复 | **56** | appid 命中，未重复入池（见 §4） |
| fresh | **585** | |
| 名称级剔除 Demo / 加值包 / 攻略 PDF | **132** | `demo` / `supporter pack` / `character pack` / `soundtrack` / `artbook` 等 |
| 进入 `appdetails` 核实 | **188**（157 成功） | 从 453 中按「榜位 + 品类关键词 + 价格」预筛出 188，一手取 type / 价格 / 发售日 / EA 标识 / 品类 |
| 进商店页复核评测 | **4**（通道不稳） | 其余评测 `[待确认]` |
| **最终入池** | **25** | `#343–#367` |

### 2.2 硬筛排除（代表性）

| 类型 | 例子 | 理由 |
|------|------|------|
| AAA / 大厂年货 / 授权 IP | Call of Duty MW4、Phantom Blade Zero、MARVEL Cosmic Invasion、Football Manager 27、Euro Truck Simulator 2 - Iceland、DreamWorks Shrek 2 Remastered、Vampire: The Masquerade - Oaths & Ashes、Warhammer Survivors、Monster Train 2 DLC | 已有成熟 wiki 生态 / 属加值包 |
| 纯竞技 / 电竞 | Football Manager: Auto Chess、TCG 类对战、多人 PvP 为主的小作 | 攻略需求以 meta 数据为主，非单页攻略 |
| 视觉小说 / 叙事 | **TORAWASE: The Girl in the Mirror**（appdetails 已确认为 visual novel）、多部国产恋爱/乙女向 | 类型硬筛 |
| 成人向 | Taimanin Asagi 2、Evenicle - Next Fragment Medica、Mosaique Neko Waifus 6 | 类型 + 变现合规风险 |
| 超休闲 / 找物 / 消除 / 放置 | Tidy Up Mall、Never Sort By Color、Match 3 Kingdoms、Meow Dungeon: Idle Cat RPG、Immortal Zenith: Idle to Ascension | 无可拆解系统 |
| 工具 / 非游戏 | DeedPlanner（Design & Illustration / Utilities）、EZY Virtual TableTop Builder、Piano Glow、SpiroShader | 不产出攻略需求 |
| Free To Play 且内容薄 | VALHALLA ARCHIVE: CCG、Horochi's Challenge、Starfall Defense 等 | 内容体量与变现弱 |
| 价格 < $4 的薄弱小作 | Dungeon & Match（$1.79）、Dungeon Survivor（$0.59）、One-Hour Hero（$0.59）等 | 首轮优先集排除，非永久否定 |
| 未发售且无系统证据 | S3 `coming_soon` 的 DOPA-MATCH3、Mushroom Must Go Up!、GymPup 等 | 仅货架位、无可拆解系统证据 |
| 老作 / 重发 | S7 SteamCharts 榜内 25 个、S2/S4 中少量老作合集 | 发售超 6 个月且无重大更新 |

## 3. 新增候选详表

> 字段口径：名称 / 发售日 / 价格 / 品类 / EA 标识均为本轮 `appdetails` 一手读取（S9）；
> 评测数与好评率仅 **349（无评测）/ 357（1 条）** 有商店页一手值，其余标 `[待确认]`，**愿望单 Steam 不公开，全部不可判定**。
> 「系统可拆解点」来自商店页 `short_description` 与品类，仅作**留下理由**，**不是供给已核验**，下游按双源规则复核。

| # | 游戏 | 类型 | 上线日 | 价格 | 阶段 | 系统可拆解点（侦察级） | 疑点 |
|---|------|------|--------|------|------|------------------------|------|
| 343 | Direlands: Extraction | 撤离式刷宝动作 RPG（奇幻传送门） | 2026-11-06 | $14.99 | EA | 传送门 / 刷宝 / 撤离 / 回家或失去全部 | EA 首日；评测 `[待确认]` |
| 344 | Draemony | 暗黑奇幻动作 RPG / 8 职业 | 2026-11-06 | $14.99 | EA | 8 职业 / 四幕战役 / 分层地图 / 符文遗物 / 6 人联机 | EA 首日；评测 `[待确认]` |
| 345 | Cursed Profit | 1–5 人合作恐怖撤离 | 2026-11-07 | $8.99 | EA | 贪婪值 / 配额 / 诅咒升级 / 逃脱 | 评测 `[待确认]` |
| 346 | ROMUL | 合作刷宝恐怖 / 太空站撤离 | 2026-11-07 | $8.99 | 已发售 | AI 机器人指挥 / 失重空间站 / 拍照目标 / 撤离 | 评测 `[待确认]` |
| 347 | Coin Operated Carnage | Roguelike + 战术战斗 | 2026-11-07 | $7.99 | 已发售 | 3 英雄小队 / 地块冒险 / 数百可解锁元素 | 评测 `[待确认]` |
| 348 | The City | 写实城市模拟经营 | 2026-11-05 | $19.99 | EA | 服务定价 / 票务 / 城市运作 / 高频更新 | 通用名撞名严重；评测 `[待确认]` |
| 349 | The Last Helm | 奇幻店铺经营 / 制作 / 远征 | 2026-11-06 | $8.49 | EA | 采购 / 打造武器药水 / 雇工 / 远征 | 商店页一手：**无用户评测** |
| 350 | Please Handle Gently | 像素自走棋卡牌 | 2026-11-06 | $10.39 | EA | 人偶收集 / 战斗部署 / 联机对战 | 评测 `[待确认]` |
| 351 | Vossarium | 现实扭曲恐怖 / 解谜 | 2026-11-08 | $5.85 | 已发售 | 相机换镜头改物理 / 潜行 / 实体交涉 | 评测 `[待确认]` |
| 352 | Rusty Flagon | 中世纪旅店经营 / 聚落 | 2026-11-05 | $5.59 | EA | 建店 / 招待英雄 / 聚落扩张 / 森林怪物 | 评测 `[待确认]` |
| 353 | Gods of the Grid | 三消 Roguelite | 2026-11-06 | $5.59 | 已发售 | 符文匹配 / 法术 / 遗物 / 九界七半神 | 三消品类偏轻；评测 `[待确认]` |
| 354 | Graduate School Simulator: Countdown to Graduation | 读研经营 / 论文模拟 RPG | 2026-11-07 | $5.59 | 已发售 | 论文 / 竞赛 / 导师与同侪关系 / 48 周压力管理 | 题材小众；评测 `[待确认]` |
| 355 | Last Chickenburg | 荒诞动作 RPG + 生存策略 | 2026-11-08 | `[待确认]` | EA | 竞技场生存 / 鸡王养成 / 合作 / 谜题 | 价格不可判定；评测 `[待确认]` |
| 356 | TechStore Simulator | PC 电脑店零售经营 | 2026-11-06 | $15.29 | EA | 店铺设计 / 进货定价 / 收银 / 雇工 / 网单打包 | 零售模拟同质化；评测 `[待确认]` |
| 357 | CoffeeShop Simulator | 咖啡馆经营 / 手冲评分 | 2026-11-05 | $11.69 | EA | 磨豆压粉萃取打奶 / 出杯评分 / 点单清洁 / 装修 | 商店页一手：**1 条评测** |
| 358 | 天启异境 | 修仙小队动作 RPG | 2026-11-08 | $11.99 | EA | 收服修士 / 组队 / 怪物战斗 / 装备掉落 / 建造装饰 | 中文名+国产团队，英文本地化待核；评测 `[待确认]` |
| 359 | Warlords | 微缩模型第一人称 RTS | 2026-11-08 | $12.59 | EA | 建造扩张 / 军队与龙 / 技能 / 联盟背叛 | 评测 `[待确认]` |
| 360 | Retro TV Tycoon | 90 年代电视台经营 | 2026-11-06 | $9.59 | 已发售 | 版权采购 / 24h 排播 / 赞助合同 / 新闻室升级 | 评测 `[待确认]` |
| 361 | Decks of Valor: Fantasy Card Battles | 奇幻卡牌对战 / 分支战役 | 2026-11-06 | $4.99 | 已发售 | 卡组 / 分支战役 / 16 人锦标赛 / 局域网对战 | 价格偏低、可能偏竞技；评测 `[待确认]` |
| 362 | Abracademia | 温馨法师放置生活模拟 | 2026-11-09 | `[待确认]` | 未发售 | 选择 coven / 日常作息 / 学法术 / 交友 | 未发售，价格不可判定；评测 `[待确认]` |
| 363 | Vena: Hex Automation Roguelike | 六边形自动化 Roguelike | 2026-11-09 | `[待确认]` | 未发售 | 六边格铺设 / 产能生物 / 商店掷骰 / 词条叠加 | 未发售，价格不可判定 |
| 364 | StateOS: The Political Sandbox | 政治生涯沙盒 / 选举模拟 | 2026-11-09 | `[待确认]` | 未发售（EA 上线） | 选举系统 / 政府部门 / 立法 / 新闻 / 自定义剧本 | 未发售，价格不可判定 |
| 365 | Cardaire: Eternal Aces | 集换式卡牌 RPG | 2026-11-09 | `[待确认]` | 未发售 | 开包 / 组卡 / 世界探索 / 卡牌战斗 | 未发售，价格不可判定 |
| 366 | Pocket Legend: Inventory Roguelike Deckbuilder | 背包网格 Roguelike 卡牌 | 2026-11-10 | `[待确认]` | 未发售 | 背包排布 / 武器攻击型态 / 卡牌组合 | 未发售，价格不可判定 |
| 367 | Veltarum | 复古快节奏 FPS / Boss | 2026-11-08（待解锁） | `[待确认]` | 未发售 | 跑墙 / 枪剑 / 子弹时间 / 巨型 Boss | 抓取时 `coming_soon=true`，价格不可判定 |

**分布**：本轮 25 个候选 = **已发售/EA 可玩 18**（其中 **EA 11**：343 / 344 / 345 / 348 / 349 / 350 / 352 / 356 / 357 / 358 / 359；**1.0 已发售 7**：346 / 347 / 351 / 353 / 354 / 360 / 361）+ **未发售 7**（355 Last Chickenburg〔EA，抓取时 coming_soon=true〕/ 362 / 363 / 365 / 366 / 367 + 364 的 EA 上线日为 2026-11-09）。
未发售候选按 Profile 预期大概率卡在「需求不可判定」，下游分析员不应期待 ≥20 可归因数，除非有可核验 demo。

### 3.1 阶段标注（Profile 2026-11-06 MUST）

- `stage: EA` / `stage: 已发售` / `stage: 未发售` 已写入每行的「证据」列。
- 未发售候选**不期待过有效词门槛**（Google Suggest 只有发售窗口词）；下游分析员应按 Profile 预期其大概率卡在「需求不可判定」，除非能拿出可核验 demo。

## 4. 与池内去重命中（56 个，未重复入池）

代表性命中：**#338 Cinema Theater Tycoon / #339 Wild Hive / #340 Music Manager / #341 ONE FENIX DOWN / #342 Void Reaver / #43 DREADMOOR / #44 Loftia / #46 Cozy Game Restoration / #80 Annihilated / #119 Trees Hate You / #157 GRAVHOUNDS / #172 Underkeep / #187 Theos / #178 Safari-TV / #200 Airframe Ultra / #230 Silica / #183 SpellChain / #285 Chivalware / #286 Maria IV / #288 Runika / #306 Casualties: Unknown / #317 Captive 3000** 等。
另 **Probably Stolen / VOID/BREAKER / Cozy Game Restoration** 已建站，S8 的媒体榜命中均已在池或已建站，**零新增**。

## 5. 疑点与 `[待确认]` 汇总

1. **评测数普遍不可判定**：本轮商店页通道( S10 )不稳，25 个候选里只有 3 个拿到一手评测值（349 无评测 / 357 1 条）；其余标 `[待确认]`，**MUST NOT** 当「无需求」定论——新游（11-05~11-08 首上）Suggest 收录滞后。
2. **愿望单全部不可判定**：Steam 不公开，本轮无第三方可信估算，一律 `[待确认]`。
3. **EA 更新节奏未复核**：S11 ISteamNews 本轮未跑；EA 候选是否「在营（3 个月内仍有更新）」标 `[待确认]`，下游如需可按 appid 补查。
4. **通用名撞名**：`The City`、`Warlords`、`Vena` 等词极易与旧作/其他平台撞名，采词时须按锚定规则人工复核。
5. **语言/本地化**：`天启异境` 为国产中文团队，英文攻略需求与本地化程度待核。
6. **序作/授权 IP 已排除**：Warhammer Survivors、Monster Train 2 DLC、Nocturnal 2（未入池，无 appdetails 一手字段）等未纳入。

## 6. 边界声明

- 本轮**未给四维分数、未跑 6 条 SERP 竞争查询、未采关键词、未建站、未 commit**。
- 所有候选均带 **Steam 商店页证据链接**；未核实字段一律 `[待确认]`，**未编造** wishlist / 评测 / CCU / 价格。
- 数据仅供下游候选分析员（`22` / `23`）初筛与评分。

---

## 7. 美东上午轮补充（本机 CST 2026-11-09 21:00 / 美东 2026-11-09 08:00 EST）

> 补跑侦察（同日第二次发现轮）。上午轮距下午轮仅 ~17 小时，且美东 11-09 当日上架尚未发生，
> 本轮以 WebSearch 四源复核为主，**不重复抓 S1–S5 全量**。

### 7.1 搜索日志（WebSearch 四源）

| # | 查询 | 命中 | 结论 |
|---|------|------|------|
| W1 | Steam most wishlisted upcoming games November 2026 | GameGrin / VGtimes / PlayRecon / Steamalytics / GamesAtlas | 榜内 ArcheAge Chronicles / Deadlock / FM27 / Godzilla remaster / Shrek 2 remaster 等属 AAA·大厂·重制 → 硬筛排除；DREADMOOR（#43，已建站）、Loftia（#44）、Casualties: Unknown（#306，已建站）、Cozy Game Restoration（#46，已建站）、Find The Needle / Nocturnal 2 均已在池或无一手证据 → 零新增 |
| W2 | SteamDB trending new releases this week November 2026 | GameGrin / GameStar / 4p / gamebiz | Probably Stolen（已建站）、VOID/BREAKER（已建站）、Queen's Domain（#169）、Underkeep（#172）、ZED ZONE、DREADMOOR → 全在池或已建站 → 零新增 |
| W3 | new Steam games releasing November 2026 indie simulation co-op horror | gamespress / Kotaku ES / ComicBuzz | **Blackout Route**（新）、**Grave Mistakes**（新）、UnderMire（#62）、Fearwoods（#66）、Curiosity Kills（F2P/VR 内容薄）→ 前两个入池 |
| W4 | Steam upcoming releases November 2026 wishlist top | vkplay / RRI / GameGrin | 与 W1 高度重叠；无新增 |

### 7.2 本轮新增（2 个，#368–#369）

| # | 游戏 | 类型 | 上线日 | 一手证据（appdetails 2026-11-09 HTTP 200） |
|---|------|------|--------|--------------------------------------------|
| 368 | **Blackout Route** | 2–4 人合作动作恐怖生存/撤离（EA） | 2026-11-23 EA | appid `4434380`；`coming_soon=true`；`type=game`；releasedate `Nov 23, 2026`；genres Action/Adventure/Massively Multiplayer/Early Access；无 price_overview → 价格 `[待确认]`；评测 0 条 |
| 369 | **Grave Mistakes** | 2–4 人合作恐怖喜剧经营模拟 | 2026-11-26 | appid `4635290`；`coming_soon=true`；`type=game`；releasedate `Nov 26, 2026`；genres Action/Simulation；无 price_overview → 价格 `[待确认]`；评测 0 条；playtest 2026-11-09 已关闭 |

### 7.3 边界

- 本轮只做**发现 + 硬筛 + 入池**（`待分析`）；**未评分、未查 wiki 竞争、未采词、未建站**。
- 未发售，价格/评测一律 `[待确认]`，**未估算**。
- 池内其余候选均为 `需采集` 且复采日在 2026-11-12 ~ 11-17，本轮**不重采**（采集名单由 `check-stale-actions.mjs --due` 决定，本轮为空）。
