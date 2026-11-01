# 发现轮报告 — 2026-11-01

> 执行：游戏侦察员（`docs/agents/11` / `12`）
> 下游：候选分析员（`22` / `23`）
> 任务编号：SCOUT-2026-11-01 / DISCOVERY-2026-11-01
> 本报告只做「多源发现 + 硬筛 + 证据」，**不含四维评分、不含 wiki 竞争检查、不含采词、不含建站建议**。

## 0. 本轮口径

- 扫描窗口：**2026-11-01 04:06 – 04:40 CST（UTC+8）**；对应美东 **2026-10-31 16:06 – 16:40 EDT**。
  ⚠️ 美东仍是 10-31，Steam `Released_DESC` 最新一批上架日就是 **Oct 31, 2026**，不存在 Nov 1 的上架批次（除个别预载解锁）。
- 硬筛（MUST）：跳过 AAA / 强竞技 / 超休闲·增量 / 视觉小说 / 已停服 / 上线超 6 个月且无重大更新。
- 优先口径：**已发售 ≤30 天（≥ 2026-10-02）且 Steam 评测 ≥300** 的独立/中小体量游戏；未发售只收**有明确档期（≤ 2026-12-26）+ 热度可核验**的。
- 侦察员只填候选池的 `# / 游戏 / 类型 / 上线日 / 发现日 / 证据`，结论一律 `待分析`；四维分、总分、Wiki 列留 `—`。

### 证据可信度分级

| 级别 | 含义 |
|---|---|
| **一手** | 本轮直接调 `store.steampowered.com/api/appdetails`、`search/results`、商店页 `userReviews` 区块读到的字段（发售日 / 评测数 / 好评率 / 类型 / 价格 / 联机） |
| **三方** | 媒体、榜单站、SteamDB 快照；标注站点名与日期 |
| **待确认** | 多源冲突或只有单一弱来源，未写成确定值 |

## 一、搜索日志（7 个来源，4 主源 + 3 补充源）

采集通道（沿用 10-31 手法）：`dig @1.1.1.1 store.steampowered.com +short` 现取 IP（本轮拿到 `104.83.198.104` / `104.119.106.101` / `23.36.254.11`），再 `curl --resolve store.steampowered.com:443:<IP>`。裸 curl 会超时，非被墙。

| # | 来源 | 具体 URL / 接口 | 扫描时间 | 命中数 |
|---|------|----------------|----------|--------|
| **S1** | Steam Popular Upcoming（愿望单热度序） | `https://store.steampowered.com/search/results/?filter=popularcomingsoon&start=0&count=100&infinite=1&cc=us&l=english` | 04:10 CST | **100 行**（rank 1–100），全部有明确档期或 `2026` 泛档 |
| **S2** | SteamDB 趋势 | `https://steamdb.info/upcoming/` | 04:11 CST | **HTTP 403（Cloudflare 拦截），直连不可用**；`r.jina.ai` 读取代理亦超时 → 仅三方转引，见 §1.1 |
| **S3** | Steam 新发售 `Released_DESC` | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400,500,600}&count=100&sort_by=Released_DESC&infinite=1&cc=us&l=english` | 04:08–04:09 CST | **700 行 / 699 去重**：10-30 上架 **587**、10-31 上架 **110**、`Coming soon` 2。⚠️ 翻到 `start=600` 仍停在 10-30，**10-29 及更早无法由该接口继续下探**（接口深度上限） |
| **S4** | 即将发售 / Next Fest | `https://store.steampowered.com/sale/nextfest` | 04:12 CST | Next Fest **October 2026 = 2026-10-19 ~ 10-26 @10:00AM PT**（Steam 页内原文，一手）；页面顶部仍挂 `LIVE NOW` 文案（未撤）→ **下一届为 2027-02，本轮无新 Next Fest 可扫** |
| **S5** | Steam 官方榜单总览 | `https://store.steampowered.com/charts/`（`/charts/newreleases/US`、`/charts/topreleases/US/2026-10-20` 均 302 回 `/charts/`，周榜由前端拉取，服务端不返回单周列表） | 04:13 CST | 页面 SSR 内取到 **179 个条目**（周榜 `rtCurrentWeek=2026-10-20` + 月榜 `september_2026` + Most Played 混合） |
| **S6** | Steam Popular New Releases（补充主源） | `https://store.steampowered.com/search/results/?query&start={0,100}&count=100&filter=popularnew&infinite=1&cc=us&l=english` | 04:14 CST | **200 行**（含大量常年在线服务型，需按发售日剔除）→ **本轮的「≤30 天 + ≥300 评测」候选主要来自这个源** |
| **S7** | Reddit | `https://www.reddit.com/r/IndieGaming/top.json?t=week&limit=30` | 04:16 CST | **HTTP 403**（Reddit 对无 OAuth 请求全面拦截，返回 HTML 挑战页）→ **不可判定**，不参与本轮判断 |

### 1.1 S2 三方转引（SteamDB 403 的替代证据）

- 搜索「SteamDB 趋势 / Steam 销量榜 2026 年 10 月」得到下列媒体转引（**均为三方，未经 SteamDB 一手复核**）：
  - `gamebiz.jp/news/434870`（10/24–10/30 销量榜回顾）：AION 2 六连冠；新进 top20 含 **Phantom Blade Zero / Culdcept Begins / Project Exhibitionist / ANOMALITH / Probably Stolen**。
  - `muropaketti.com`、`esport1.hu`、`spidersweb.pl`（10-29）：Phantom Blade Zero 峰值 CCU ~723,876，SteamDB #2 most-played。
  - `app.playrecon.com` 周历（KW42 / KW43）：10-14 周含 **over the hill / Valor Mortis / Planet Zoo 2**；10-22 周含 **CoD MW4 / FF Resonance / Moon Sweepers / We Were Here Tomorrow**。
- 结论：**SteamDB 一手的「趋势榜排名」本轮不可判定**；上列名字全部已在候选池或被硬筛，**未据此单独入池**。

### 1.2 一手取数规模

- `api/appdetails` 单 appid 逐个请求，本轮共取 **276 个 appid**（276/276 HTTP 200，0 失败），用于核对发售日 / 评测数 / 类型 / 价格 / 联机标签。
- `appreviews` JSON 接口仍不可用（重定向到 Steam 首页，与 10-30/10-31 一致）→ 好评率改由商店页 `userReviews` 区块解析。
- 7 个已发售候选的商店页 `userReviews` 区块 **7/7 取到**评测数与好评率。

## 二、硬筛统计

| 阶段 | 数量 |
|---|---|
| 原始扫到条目（7 源合计，含重复） | ~1,280 |
| 去重后 appid（S1 100 + S3 699 + S6 200 + S5 179） | 约 1,100 |
| 拉 `appdetails` 逐条核对 | 276 |
| 落在优先窗口（≥2026-10-02 且有评测） | 29 |
| ≥300 评测且非 AAA/非已在池 | **7**（另有 Terrible Lizards 302 条，已在池 #124） |
| 未发售、档期 ≤2026-12-26、在 Popular Upcoming 前 100 | **约 40** |
| **最终入池** | **21** |

淘汰主因（Top 5）：① 已发售 >30 天（9 月批次，虽在 6 个月内但不在优先窗口）② AAA / 大厂（Phantom Blade Zero、AION 2、Gears of War: E-Day、CoD MW4、Castlevania: Belmont's Curse、STAR WARS: Galactic Racer、Planet Zoo 2、FF Resonance、Minecraft Dungeons II）③ 已在池/已建站（Dressmaker、Loftia、Chained Beasts、Valor Mortis、over the hill、ANOMALITH、Escape from Playtime、Mycopunk、Frostrail、Haunted Paws、We Were Here Tomorrow、DREADMOOR、Invokyr、HANDS OVER、Dumpster Gang、Never Be Alone、Stormforge、Malignus、FailRooms、Moon Sweepers、Probably Stolen、REKA、Tape to Tape、Silver Pines、Terrible Lizards、Nomad Drive）④ 强竞技 / 派对（Hood Warfare 2、Batomon Showdown、Lyssa、Figure Me Out、Worst Class Ever、just volleyball、BOOST VECTOR EX、Beat For Speed）⑤ 超休闲 / 增量 / 挂机（Potato Please、Mycelarium、Unharvest、Legend of Defenders、Feed The Forest、PeeVPee）⑥ 重制/复刻（Godzilla Remastered、Shrek 2 Remastered、Happy Wheels、Pool of Radiance）。

## 三、新候选（21 个，#163–#183）

> 每条：开发/发行 · 发售日 · 类型 · 平台/联机 · 一手证据链接 · 硬筛结论 · `[待确认]` / 疑点。
> 评测数口径：`appdetails.recommendations.total` = 全语言评测总数；括号内为商店页 `userReviews` 的英文评测数与好评率。

### A. 已发售（7 个，全部 ≥2026-10-02 且评测 ≥300）

#### #163 Enshrouded
- 开发/发行：Keen Games GmbH（自研自发）· **2026-10-15（1.0 正式版）** · 开放世界生存建造 ARPG · 单机 / 1–16 人 Online Co-op
- 证据：https://store.steampowered.com/app/1203620/ ；**98,708 条**（一手；EN 52,188 / **87% Very Positive**，近 30 天 5,054 / 81%）；$39.99
- 硬筛结论：**留下**。非 AAA（独立工作室），1.0 属「上线超 6 个月但有重大更新」的例外条款。
- 疑点：2024-01 起 EA，本轮是 1.0 而非首发；公开攻略生态大概率已成熟（**本岗不查 wiki，未核实**）→ 交分析员判。

#### #164 SULFUR
- 开发/发行：Perfect Random · **2026-10-28** · 现代复古风动作冒险 / Roguelite 射击 · 单机
- 证据：https://store.steampowered.com/app/2124120/ ；**10,667 条**（一手；EN 6,586 / **90% Very Positive**，近 30 天 925 / 82%）；$29.99
- 硬筛结论：**留下**。独立体量、发售 D+4、评测量充足。
- `[待确认]`：武器/敌人/关卡的可写来源规模（未核）。

#### #165 Warhammer 40,000: Boltgun 2
- 开发/发行：Auroch Digital / Big Fan Games（Devolver）· **2026-10-14** · 复古 FPS · 单机
- 证据：https://store.steampowered.com/app/3115160/ ；**961 条 / 95% Overwhelmingly Positive**（一手，商店页 `All Reviews`）；$24.99
- 硬筛结论：**留下**。中型独立 + 授权 IP，非 AAA。
- 疑点：Warhammer 40K 属超成熟 IP，攻略生态集中在 franchise wiki（**未核实**）。

#### #166 CRACK
- 开发/发行：Rafoli（自研自发）· **2026-10-26** · 第一人称荒诞解谜 / 1–4 人 Co-op · 单机 / Online Co-op
- 证据：https://store.steampowered.com/app/4312190/ ；**1,116 条 / 89% Very Positive**（一手）；$6.79
- 硬筛结论：**留下**。独立小体量、D+6 评测破千。
- 疑点：**`CRACK` 是极高频通用词**（破解/毒品/软件），裸词采词必然污染，需 `game` 锚定。

#### #167 Groundwork Simulator
- 开发/发行：XYZ STUDIO · **2026-10-22（Early Access）** · 开放世界重型机械 / 淘金模拟 · 单机 / Online Co-op
- 证据：https://store.steampowered.com/app/5306540/ ；**883 条 / 71% Mostly Positive**（一手）；$24.99
- 硬筛结论：**留下**。模拟经营/载具类，非超休闲。
- `[待确认]`：EA 路线图与更新频率。

#### #168 Brick by Brick: Tidy Up the Small Town!
- 开发/发行：PaperPixel Games · **2026-10-15** · 整理/清洁模拟 · 单机 / 最多 5 人 Co-op
- 证据：https://store.steampowered.com/app/5228920/ ；**713 条 / 87% Very Positive**（一手）；$7.99
- 硬筛结论：**留下**（边界）。属「整理模拟」而非超休闲。
- 疑点：玩法深度可能不足（$7.99 小体量），页型面窄。

#### #169 Queen's Domain
- 开发/发行：Freshly Baked Games / Future Friends Games · **2026-10-30** · 复古奇幻动作 RPG / 硬核战斗 · 单机
- 证据：https://store.steampowered.com/app/1799840/ ；**481 条 / 94% Very Positive**（一手）；$16.99
- 硬筛结论：**留下**。D+2 即 481 条且 94%，属典型「小而高口碑」。

### B. 未发售（14 个，档期均 ≤2026-12-26，热度 = Steam Popular Upcoming 排名）

> 「Popular Upcoming 第 N 位」= 本轮 S1 抓取的 Steam 官方**愿望单热度序**列表名次（一手，可复现：同一 URL 重抓）。

#### #170 Death at Fleming Manor — 第 17 位
- SUPERTHUMb · **2026-11-03** · 1959 年英伦庄园死因调查 / 冒险解谜 · 单机
- 证据：https://store.steampowered.com/app/3758950/ ；未发售 → 0 条评测；价格 `[待确认]`
- 疑点：**接近视觉小说/点击解谜边界**（本岗拿不准，按 Profile「边界入池写疑点」处理）。

#### #171 Message From Aliens — 第 21 位
- Artless Games · **2026-11-01（今日）** · 外星表意文字破译（1,000+ 字形）/ 策略解谜 · 单机
- 证据：https://store.steampowered.com/app/1858720/ ；未发售 → 0 条；价格 `[待确认]`
- 疑点：题材极独特但玩家盘子小；「字形表」类内容可写性高、需求侧未验。

#### #172 Underkeep — 第 28 位
- Rake in Grass · **2026-11-05** · 回合制战术地牢爬行 RPG · 单机
- 证据：https://store.steampowered.com/app/2411200/ ；0 条；价格 `[待确认]`

#### #173 CRYMELIGHT — 第 29 位
- FURYU CORPORATION（Winning Entertainment Group 合作）· **2026-11-04** · Roguelike 动作（死后世界 / 少女赎罪）· 单机
- 证据：https://store.steampowered.com/app/3891160/ ；0 条；价格 `[待确认]`（页标 Free）
- 疑点：日厂发行，英/中/日三语需求分布未定；免费游戏的内容量待核。

#### #174 Dominus Gladiatus — 第 30 位
- Brain Seal Ltd / PlayWay S.A. · **2026-11-05** · 角斗士训练与经营模拟 · 单机
- 证据：https://store.steampowered.com/app/3572090/ ；0 条；价格 `[待确认]`
- 疑点：PlayWay 系模拟发行质量波动大（同厂作品攻略深度差异明显）。

#### #175 Dungeons & Dynasties — 第 32 位
- Bretticus82 / Surefire.Games · **2026-11-03（Early Access）** · 冒险者公会经营 + 世代传承 RPG · 单机
- 证据：https://store.steampowered.com/app/5101960/ ；0 条；价格 `[待确认]`
- 疑点：EA 首发内容量未知。

#### #176 Traffic Architect — 第 42 位
- Green Signal Games · **2026-11-03** · 交通基建 / 路口与信号优化模拟 · 单机
- 证据：https://store.steampowered.com/app/5028050/ ；0 条；价格 `[待确认]`
- 疑点：类 Mini Motorways / Cities Skylines 交通层，玩家盘子偏小。

#### #177 Hull Rupture — 第 48 位
- Konfa Games / tinyBuild · **2026-11-04** · 飞船管理 + 外星进攻防御（策略）· 单机
- 证据：https://store.steampowered.com/app/4358660/ ；0 条；价格 `[待确认]`

#### #178 Safari-TV — 第 50 位
- Mercy Games、stre1itzia / Blue Ocean Games · **2026-11-09（Early Access）** · 1–4 人 Co-op 野生动物园经营 + 拍摄 · Online Co-op
- 证据：https://store.steampowered.com/app/5118500/ ；0 条；价格 `[待确认]`

#### #179 Elven Huntress: Sunveil — 第 52 位
- Satur Entertainment · **2026-11-06** · 传送门穿越式动作 RPG / 收集装备 · 单机
- 证据：https://store.steampowered.com/app/4725170/ ；0 条；价格 `[待确认]`

#### #180 Dungeonbound — 第 56 位
- louidev · **2026-11-15** · 第一人称自动战斗地牢爬行（Warrior/Mage/Rogue）· 单机 + PvP/Co-op
- 证据：https://store.steampowered.com/app/5200620/ ；0 条；价格 `[待确认]`
- 疑点：**自动战斗**向，构筑深度与攻略页型面待判。

#### #181 ZONE L.O.S.T. — 第 59 位
- DAKA Production · **2026-11-05** · 4 人 Co-op 恐怖（研究设施首席科学家）· Online Co-op
- 证据：https://store.steampowered.com/app/4420660/ ；0 条；价格 `[待确认]`

#### #182 Food Devils — 第 60 位
- Studio Daimon · **2026-11-03** · 末世餐厅经营 + 契约 RPG · 单机
- 证据：https://store.steampowered.com/app/2861730/ ；0 条；价格 `[待确认]`

#### #183 SpellChain — 第 82 位
- Big Wiz · **2026-11-05** · 自组法术动作 RPG · 单机
- 证据：https://store.steampowered.com/app/3573120/ ；0 条；价格 `[待确认]`

## 四、值得记录但未入池（防止下轮重复劳动）

| 游戏 | 原因 |
|---|---|
| Phantom Blade Zero / AION 2 / Gears of War: E-Day / CoD MW4 / Castlevania: Belmont's Curse / STAR WARS: Galactic Racer / Planet Zoo 2 / FF Resonance / Minecraft Dungeons II / Clive Barker's Hellraiser: Revival | AAA / 大厂 IP，硬筛直接跳过 |
| Silver Pines / Dressmaker / Nivalis Nights / Crimson Moon / BOMBANANA! / Welcome to Elderfield / Tiny Eden / DREADMOOR / Terrible Lizards | 已建站 / 已预留 |
| over the hill / ANOMALITH / Mycopunk / Probably Stolen / Moon Sweepers / REKA / Tape to Tape / Valor Mortis / Chained Beasts / Loftia / Frostrail / Haunted Paws / We Were Here Tomorrow / Escape from Playtime / Invokyr / HANDS OVER / Dumpster Gang / Never Be Alone / Stormforge / Malignus / FailRooms / Nomad Drive / Airport Contraband / Deadly Days: Roadtrip | 已在候选池（#23–#162），本轮未重复入池 |
| Hood Warfare 2（10-08，3,822 条）/ Batomon Showdown（1,706）| 强竞技 / PvP 主导向 |
| CRACK 之外的 `Rocks to Riches / Blooby Idle / Water TD / Paper Physics / MATRYBALL` 等 Demo | Demo 条目，非正式发售 |
| Warhammer Survivors（11-10，第 12 位）/ ArcheAge Chronicles（11-03，第 1 位）| 前者 IP 续作、后者 AAA MMO；本轮不扩 IP 续作与大厂 MMO |
| Godzilla: Destroy All Monsters Melee Remastered / Shrek 2 Remastered / Happy Wheels / Pool of Radiance | 重制 / 复刻 |

## 五、不可判定与 `[待确认]` 清单

| 项 | 状态 | 原因 |
|---|---|---|
| SteamDB 趋势榜排名 | **不可判定** | `steamdb.info` 直连 403（Cloudflare），`r.jina.ai` 代理超时；仅有三方媒体转引，未据此入池 |
| Reddit 讨论热度 | **不可判定** | `reddit.com/.../top.json` 返回 403 挑战页 |
| 愿望单具体数字 | `[待确认]` | Steam 不公开；本轮热度统一用 **Popular Upcoming 排名** 表达（一手、可复现） |
| 未发售候选价格 | `[待确认]` | 14 个未发售标的均无 `price_overview`（未开预购） |
| Steam `Released_DESC` 深度 | **有限** | 翻到 `start=600` 仍停留在 10-30；**10-29 及更早无法由该接口下探**，本轮「新发售扫描」实际覆盖 10-30~10-31 两个上架日 |
| Steam 周榜单周明细 | **不可判定** | `/charts/newreleases/US`、`/charts/topreleases/US/2026-10-20` 均 302 回 `/charts/`，周榜由前端异步拉取，服务端不返回 |
| 已发售候选的「可写来源规模」 | 未核 | 属建站/内容可写性环节，不在侦察岗 |

## 六、交接说明

- 入池：21 条，编号 **#163–#183**，全部 `待分析`，四维分 / 总分 / Wiki 列留 `—`。
- 分析员下一步：按 `docs/agents/23` 跑硬门槛 → 6 条固定查询 → 四维评分；**#166 CRACK / #165 Boltgun 2 / #163 Enshrouded 的撞名与旧生态风险见各自疑点**。
- 本报告未做的事：未评分、未跑 6 条 SERP、未采词、未查 wiki、未建站、未 commit。
