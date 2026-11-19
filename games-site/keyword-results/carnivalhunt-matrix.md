# Carnival Hunt — 页面矩阵（词 → 页 → 意图 → 素材源 → 优先级）

> 生成日期：2026-11-20 ｜ 来源：`keyword-results/carnivalhunt.md`（2026-11-20 采集，独立词 181 / 攻略型 35）
> 素材源编号见 `keyword-results/carnivalhunt-sources.md`。一个搜索意图 = 一个内页；页型是候选池，不是必建清单。
> 闸门 3（可写）：每页 ≥2 独立来源且 ≥1 官方，见 sources 文件。

## P0 — 首批必建（8 页）

| # | 页面 slug | 目标意图 | 代表词（来自 harvest） | 页型 | 素材源 | 优先级 |
|---|---|---|---|---|---|---|
| 1 | `beginner-guide` | 新手怎么玩：5v1 规则、Bunny 与 Monster 各自目标、钥匙/上弦、装死 | carnival hunt game explained / gameplay / how to play bunny / walkthrough | 新手 | O1 O5 C6 | P0 |
| 2 | `bunny-survival-guide` | Bunny 生存技巧：上弦管理、噪音、装死、Mentality/Health、队友互救 | carnival hunt bunny guide / bunny tips / bunny abilities / imposter bunny | 核心机制 | O1 O3 O4 C1 C8 | P0 |
| 3 | `hunters-guide` | 猎人/怪物：Magician、Sisters、Ticketman、Contortionist 的定位与能力 | carnival hunt hunters / killers / monsters / magician / sisters / siamese sisters / mannequins | 角色 | O1 O2 O3 O5 C3 C7 C10 | P0 |
| 4 | `maps-guide` | 地图：32 个模块房间、主题、楼层与随机布局，怎么记图 | carnival hunt map / maps / map layout / how many maps / mapa carnival hunt | 核心机制 | O1 O4 C7 C9 | P0 |
| 5 | `gears-progression-guide` | Gears 与成长：里程碑奖励、Gear Selection Chest、Carnival Pass、等级门槛 | carnival hunt gear guide / gears / crafting guide / bunny gears / magician gears | 成长 | O1 O2 C4 C8 C13 | P0 |
| 6 | `multiplayer-crossplay-guide` | 联机：5v1、最多几人、跨平台、语音、匹配时间、单人/自定义局 | carnival hunt how many players / max players / crossplay / multiplayer / solo / single player | FAQ | O1 C1 C5 C6 C12 | P0 |
| 7 | `release-price-platform-guide` | 发售与购买：发售日、价格、平台、配置、有没有 demo、主机版 | carnival hunt release date / price / ps5 / xbox / console / steam deck / demo | FAQ | O1 O8 O9 O10 O11 C2 | P0 |
| 8 | `updates-roadmap-guide` | 更新史与路线图：EA 状态、补丁节奏、11-05 大更、新猎人、玩家数趋势 | carnival hunt update / roadmap / patch notes / news / what happened | 深度 | O2 O3 O4 O5 O6 O7 O8 O9 O11 C2 C5 | P0 |

## P1 — 第二批（建站后 4 周内）

| # | 页面 slug | 目标意图 | 代表词 | 素材源 | 为什么现在不建 |
|---|---|---|---|---|---|
| 9 | `magician-guide` | Magician 单角色深页：Hat Trick、隐身、资源结算 | magician abilities / magician cards / magician hat / magician new ability | O2 C10 | 先由 `hunters-guide` 覆盖，单独成页需更多官方能力描述 |
| 10 | `sisters-guide` | Sisters 单角色深页：Nice/Evil、mannequin、scream、语音 | sisters abilities / sisters power / sisters mannequins / siamese sisters / twin sisters | O4 C3 C7 C11 | 同上；官方只确认存在与局部改动 |
| 11 | `achievements-guide` | 成就：12 个成就与解锁条件 | carnival hunt achievements / get all achievements | O1 C | 官方只给名称，具体条件需玩家数据，先积累 |
| 12 | `player-count-guide` | 在线人数与「死没死」：Steam API 实时数、匹配时间、社区情绪 | player count / active players / concurrent players / steam charts / is it dead | O11 C1 C2 C5 | 与 pages 6/8 有交集，先内嵌在联机页与更新页，观察 PV 再拆 |

## 不建（并记录原因）

| 词簇 | 代表词 | 不建原因 |
|---|---|---|
| codes / promo code | carnival hunt codes / promo code / redeem code（7 条） | 官方商店页、30 条公告、社区帖均无兑换码机制；写「无码」页只能注水，违反「不编造」。等官方出码再建 |
| cheats | carnival hunt cheats | 无一手来源，且属外挂意图，不做 |
| lore / plot / fanart | carnival hunt lore / plot / fanart / rabbit hole | 官方只有世界观包装（Puppetmaster / carnival），无角色背景文本；可写但撑不起独立页，先并入 `hunters-guide` |
| game engine | carnival hunt game engine | 官方未公开引擎；无可靠来源 |
| voice actor / model / skins | magician voice actor / model / skins / cosmetics | 官方未公布配音与模型信息；社区只有外观讨论，无可核实名单 |
| 撞名词 | carnival cruise codes / carnival games for hire 等 10 条 | 已在 harvest 噪声表剔除，非本作 |

## 覆盖检查（MECE）

- **玩法规则** → beginner（总）/ bunny-survival（兔子侧）/ hunters（猎人侧）
- **系统** → gears-progression（成长）/ maps（场景）
- **购买决策** → release-price-platform（买不买、在哪买）/ multiplayer-crossplay（能不能和朋友玩）
- **时间线** → updates-roadmap（现在是什么状态）
- 无 `gameplay` / `general` 这类大空类；每页一个意图，互不重叠，内链互通。
