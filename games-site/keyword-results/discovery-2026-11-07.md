# 发现报告 — 2026-11-07 美东下午轮

> 岗位：游戏侦察员（`docs/agents/11` / `12`）
> 产物：本报告 + `CANDIDATE-POOL.md` 新增 `#318–#342`
> 边界：**只发现 + 硬筛 + 入池**。本轮不评分、不填四维、不查 wiki 竞争、不采词、不建站、不 commit。

## 0. 本轮范围与时刻说明

- **任务编号**：DISCOVERY-2026-11-07（任务指定「2026-11-07 美东下午轮」）。
- **实际开抓时刻**：本机 `CST 2026-11-07 04:02`；`America/New_York 2026-11-06 15:02 EST`。
  该时刻正好落在**美东下午轮 15:00–16:00 窗口内**（EST，2026-11-01 起已转冬令时）。
- **影响**：抓到的最新一批 `Released_DESC` 是 **2026-11-06（美东）上架** 263 个，
  其次 11-05 235 个。与 11-06 轮（最新为 11-04/11-05 批次，11-06 当日尚未上架）互补，
  **本轮首次覆盖 11-06 当日上架**。
- **网络**：本机 `store.steampowered.com` DNS 被投毒。本轮 `dig @1.1.1.1` 得 `23.41.38.92`，
  `dig @8.8.8.8` 得 `23.45.138.131`。实测：
  - `23.41.38.92`：`search/results`、`api/featuredcategories`、`api/appdetails` 均可达；连续抓取后 `appreviews` 与部分 store 页返回 **403**（Akamai 限流）。
  - `23.45.138.131`：`store.steampowered.com/app/<id>` 商店页稳定 **HTTP 200**，本轮 124 个候选商店页全部用该 IP + `--resolve` 直取。
  - 全程 `curl --http1.1 --resolve`，**未使用代理**。

## 1. 搜索日志（逐源 URL / HTTP / 响应大小 / 解析结果）

| # | 来源 | URL | HTTP | 响应大小 | 解析结果 |
|---|------|-----|------|----------|----------|
| S1 | Steam Popular Upcoming | `https://store.steampowered.com/search/results/?query&start=0&count=100&dynamic_data=&sort_by=Released_DESC&snr=1_7_7_popularcomingsoon_7&filter=popularcomingsoon&infinite=1` | 200 | 184,744 B | `total_count=1879`，**100 行**（未发售，按发售日排序） |
| S2 | Steam 新发售 `Released_DESC` | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&infinite=1` | 200 ×5 | 213,891 / 214,841 / 212,413 / 213,018 / 216,818 B | `total_count=238,496`，**500 去重 appid**：**11-06 当日 263** / 11-05 235 / `Coming soon` 2 |
| S3 | Steam 官方 `featuredcategories` | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 200 | 50,829 B | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** |
| S4 | Steam `popularnewreleases` | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&filter=popularnewreleases&infinite=1` | 200 | 213,891 B | **与 S2 第 1 页逐字节相同**（`cmp` 一致，`filter=popularnewreleases` 本轮被服务端忽略）→ **本轮零新增** |
| S5 | **EA 在营扫描带**（Profile 2026-11-06 规则） | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&tags=493&filter=popularnewreleases&infinite=1` | 200 | 215,472 B | `total_count=14,532`，**100 行**，全部为 11-06 新上 EA；顶部混入 2 个 Demo 独立 appid（已剔除） |
| S6 | SteamDB（第三方趋势） | `https://steamdb.info/` + `https://steamdb.info/tag/493/`（`dig` 得 172.66.175.250） | **403** ×2 | 10,260 / 10,305 B（Cloudflare 挑战页） | **不可判定** |
| S7 | SteamCharts（第三方趋势） | `https://steamcharts.com/top` | 200 | 43,534 B | 页内 **26 个 `<tr>`、0 个 app 链接** → **不可判定** |
| S8 | Steam Next Fest | `https://store.steampowered.com/sale/nextfest` | **000**（40s 超时） | 0 B | **不可判定** |
| S9 | Steam `appdetails`（一手字段） | `https://store.steampowered.com/api/appdetails?appids=<id>&cc=us&l=english` | 200 ×301 / **403 ×307 / 429 ×34** | 24 KB/个 | **642 个目标：301 成功**（其中 `type=game` 285）；403 = 区域限制/不可见，429 = 限流（重试 3 次仍失败） |
| S10 | Steam 商店页（一手评测/价格/阶段） | `https://store.steampowered.com/app/<id>/?cc=us&l=english` | 200 ×123 / 302 ×1 | 114–185 KB | **123/124 解析成功**（`All Reviews` / `Recent Reviews` 行 + 价格 + Early Access 标识） |
| S11 | Steam 新闻 / ISteamNews（EA 更新复核） | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=<id>&count=3&maxlength=1&format=json` | 200 ×4 / **000 ×4**（20s 超时） | — | 4 个成功（TFC2 / Timberline / Crowns / Resonance，均 2026-10-24 后有公告）；4 个超时改抓 News Hub HTML，页面为 JS 渲染、**无服务端时间戳** → 标 `[待确认]` |

> S4 说明：`filter=popularnewreleases` 与裸 `sort_by=Released_DESC` 返回完全相同的 HTML（`cmp` 无差异），
> 按「同源同结果」处理，**不把它当第二个独立榜单**记新增。

## 2. 硬筛记录

### 2.1 漏斗

| 阶段 | 数量 | 说明 |
|------|------|------|
| 五源去重后 universe | **655** appid | S1/S2/S3/S4/S5 合并 |
| 与池内/已建站重复 | **59** | appid 或名称命中，未入池（见 §4） |
| 待评估 fresh | **596** | |
| appdetails 403/429 无法核实 | **341** | 307 个 403（区域限制/商店页 US 不可见）+ 34 个 429；MUST NOT 凭猜测入池 |
| appdetails 成功 | **301**（game 类型 **285**） | 取得类型/价格/发售日/EA 标识 |
| 进商店页复核（价格 ≥$4、有系统类目） | **124** | 123 页成功 |
| **最终入池** | **25** | `#318–#342` |

### 2.2 保留（25 个，全部已入池 `#318–#342`）

优先级口径：**已发售/已 EA 可玩 → 有评测热度 → 系统可拆解**；未发售只保留 S1 榜内且系统明确者。

| # | 游戏 | 类型 | 上线日 | 评测（一手） | 价格 | stage | 来源 |
|---|------|------|--------|--------------|------|-------|------|
| 318 | Saloon Simulator | 西部酒馆经营模拟 | 2026-11-06 | **882 条 / 89% Very Positive**（近 30 天 14 条 / 78%） | $11.39 | 已发售（1.0） | S2 + S3 `new_releases` + S4 |
| 319 | Cheater's Table | 桌游式出千对战 / 卡牌策略 | 2026-11-05 | **88 条 / 94% Very Positive**（近期 18 / 88%） | $5.94 | 已发售 | S2 + S5 |
| 320 | TFC2: The Fertile Crescent 2 | 故事驱动基地建造 RTS/策略（MicroProse） | 2026-11-06 | **45 条 / 84% Positive** | $14.39 | EA | S2 + ISteamNews |
| 321 | Realm of Advent | 卡牌构筑 Roguelite（300+ 卡） | 2026-11-05 | **30 条 / 93% Positive** | $10.39 | 已发售 | S2 |
| 322 | Noa and the Bandits' Den | 越狱恐怖 RPG / 基地逃脱 | 2026-11-06 | **22 条 / 90% Positive** | $8.99 | 已发售 | S2 |
| 323 | PIX Football Manager | 在线足球经理 / 球探经营 | 2026-11-05 | **19 条 / 84% Positive** | $13.49 | EA | S5 |
| 324 | Crystalyn | 俯视弹幕刷宝射击（build/boss） | 2026-11-06 | **18 条 / 100% Positive** | $5.59 | 已发售 | S2 + S3 + S4 |
| 325 | Amber of The End | 卡牌战斗 RPG / 时间循环 | 2026-11-05 | **15 条 / 100% Positive** | $11.99 | 已发售 | S2 |
| 326 | 20 Floors Down | 俯视恐怖 Roguelite（道具/升级管理） | 2026-11-06 | 0 条（No user reviews） | $8.49 | 已发售 | S2 |
| 327 | Timberline Factory | 锯木厂物理自动化经营 | 2026-11-06 | 0 条（No user reviews） | $8.49 | EA | S2 + S4 + S5 |
| 328 | Crowns of Medieval Europe | 回合制中世纪大战略 | 2026-11-06 | 0 条（No user reviews） | $5.59 | EA | S2 + S5 |
| 329 | Hero Slayers | 回合制 Roguelite 策略 RPG | 2026-11-06 | 0 条（No user reviews） | $7.19 | EA | S2 + S5 |
| 330 | Ragnarok Roads | 末日车队 Roguelike / 车辆战术战斗 | 2026-11-06 | 0 条（No user reviews） | $9.99 | 已发售 | S2 + S4 |
| 331 | Grimoire of Blanks | 造句式牌组构筑 Roguelite（1–4 人） | 2026-11-06 | 0 条（No user reviews） | $11.04 | 已发售 | S2 + S3 + S4 |
| 332 | The Resonance Initiative | 开放世界工厂沙盒 | 2026-11-06 | 0 条（No user reviews） | $6.79 | EA | S2 + S5 |
| 333 | Rogue Braver / 勇者ローグ | 经典回合制 Roguelike RPG | 2026-11-06 | 0 条（No user reviews） | $11.19 | 已发售 | S2 |
| 334 | Italian Street Food Simulator | 街头小吃经营模拟（Genco） | 2026-11-06 | 0 条（No user reviews） | $7.99 | EA | S2 + S5 |
| 335 | HEAVENBREAK | 第三人称 Roguelite 射击 | 2026-11-06 | 0 条（No user reviews） | $8.99 | 已发售 | S2 |
| 336 | Relicta In Memoriam | 2.5D 像素黑色侦探 / 回合战斗 | 2026-11-06 | 0 条（No user reviews） | $9.87 | 已发售 | S2 + S4 |
| 337 | Arcane Whispers: The Last Stand | 第三人称元素动作冒险 | 2026-11-06 | 0 条（No user reviews） | $9.59 | 已发售 | S2 + S4 |
| 338 | Cinema Theater Tycoon | 影院经营 Tycoon（百年时间线） | 2026-11-08 | 0 条（未发售） | `[待确认]` | 未发售 | S1 第 4 位 |
| 339 | Wild Hive | 蜂巢经营 Roguelite + 蜂蜜股市 | 2026-11-09 | 0 条（未发售） | `[待确认]` | 未发售 | S1 第 7 位 |
| 340 | Music Manager | 音乐产业经营模拟（1952–2026） | 2026-11-09 | 0 条（未发售） | `[待确认]` | 未发售 | S1 第 9 位 |
| 341 | ONE FENIX DOWN | 复古回合制 JRPG（14 可玩角色） | 2026-11-09 | 0 条（未发售） | `[待确认]` | 未发售 | S1 第 19 位 |
| 342 | Void Reaver | 背包网格管理 bullet heaven（300+ 武器） | 2026-11-11 | 0 条（未发售） | `[待确认]` | 未发售 | S1 第 89 位 |

**分布**：已发售/可玩 **20**（其中 **EA 7**：TFC2 / PIX Football Manager / Timberline / Crowns / Hero Slayers / Resonance / Italian Street Food），未发售 **5**。
**评测门槛提示**：25 个里 **8 个 ≥10 条**（318–325），**12 个 0 条**是 11-06 上架首日或刚 EA，按 11-05/11-06 轮同因口径记「**需求不可判定**」，MUST NOT 当「无需求」定论——Suggest 收录滞后于上架。

### 2.3 排除（代表性）

| 类型 | 例子 | 数量/理由 |
|------|------|-----------|
| 池内已有 | 见 §4 | **59** 个 appid/名称命中，不重复入池 |
| 区域限制/商店页不可见 | appdetails 403 的 307 个（多为 CN-only 或 US 区不上架） | **307**，无法核实类型与价格，MUST NOT 猜 |
| 限流未取到 | appdetails 429 的 34 个（重试 3 次仍 429） | **34**，同上 |
| 老作 / 重发合集 | Wing Commander 35 周年（8 个）、Ultima 系列（11 个）、Theme Hospital、Crusader 1/2、Privateer 2 | **23**，发售超 6 个月且无新版本内容 |
| 非游戏 / 工具软件 | Phroller VTT、Piano Glow、Desktop Fireworks Festival | **3**，不产出攻略需求 |
| 超休闲 / 找物 / 消消乐 | Hidden Cats in Beijing、Find & Collect: Cats Edition、Cube Sweeper、Tidy Up Mall 等 | **7**（名称级识别），无可拆解系统 |
| 纯赛车 / 音乐 / 体育年货 | Motorcycle Ride: Infinity、Fast Lap Racing、Football Manager 27 | 竞技/年货类，已有成熟 wiki 生态 |
| 视觉小说 / 成人向 | Taimanin Asagi 2、恋爱我就借走咯、My Yokai Boyfriend、Oniyama Academy | 类型硬筛 + 变现合规风险 |
| 免费 + 低价氪金向 | 10 个 Free To Play（含 1 个放置 MMO）、61 个 <$4 | 内容体量与变现弱，不进本轮优先集 |
| 0 评测且无系统证据 | 大量 11-06 首日上架的 Casual/Simulation 小作 | 保留系统明确的 12 个（326–337），其余不占池位 |

## 3. 新增候选详表

> 字段口径：评测数/好评率均为**本轮商店页一手读取**（`All Reviews` 行）；愿望单 Steam 不公开，全部 `[待确认]`。
> 系统可拆解项来自商店页 `short_description` / 类目，仅作「留下理由」，**不是供给已核验**，下游需按双源规则复核。

| # | 游戏 | 系统可拆解点（侦察级） | 疑点 |
|---|------|------------------------|------|
| 318 | Saloon Simulator | 酒馆改造 / 雇工 / 顾客关系 / 西部事件 | 1.0 上线首日 882 条，热度真实 |
| 319 | Cheater's Table | 出千手法 / 陷阱牌 / 对手 AI / 赌桌规则 | 玩法偏桌游，页数待核 |
| 320 | TFC2 | 车队生存 / 基地建造 / 青铜时代科技 / 故事线 | EA 首日，MicroProse 发行 |
| 321 | Realm of Advent | 300+ 卡 / 遗物 / 连携 combo | 卡牌构筑同质化 |
| 322 | Noa and the Bandits' Den | 基地逃脱 / 恐怖追逐 / 资源 | 描述薄，机制待核 |
| 323 | PIX Football Manager | 350+ 俱乐部球探 / 拍卖 / 战术 / 联赛 | 在线服务型，单机攻略需求待核 |
| 324 | Crystalyn | 弹幕 / 掉落 / build / Boss | 首日 18 条 100% |
| 325 | Amber of The End | 卡组构筑 / 时间循环 / 角色关系 | 国产团队，英文本地化待核 |
| 326 | 20 Floors Down | 20 层 / 道具管理 / 升级 / 恐怖 | 0 评测 |
| 327 | Timberline Factory | 原木物理 / 传送带 / 产线 / 市场 / 废料发电 | 0 评测，EA 首日 |
| 328 | Crowns of Medieval Europe | 10 国 / 经济 / 军队 / 外交 | 0 评测，EA 首日 |
| 329 | Hero Slayers | 回合制 / 分支选择 / Roguelite 成长 | 0 评测，EA 首日 |
| 330 | Ragnarok Roads | 车队 / 搜刮 / 招募 / 车辆战术 / 可 mod | 0 评测 |
| 331 | Grimoire of Blanks | 填词造法术 / 牌组 / 1–4 人 | 0 评测，机制新颖 |
| 332 | The Resonance Initiative | 波形供能 / 工厂产线 / 开放世界探索 | 0 评测，EA 首日 |
| 333 | Rogue Braver | 随机地牢 / 回合制 / 职业成长 | 0 评测，日式命名 |
| 334 | Italian Street Food Simulator | 备料 / 设备 / 客流 / 扩张 | 0 评测，EA 首日 |
| 335 | HEAVENBREAK | 波次 / 武器升级 / build | 0 评测 |
| 336 | Relicta In Memoriam | 线索 / 民俗怪物 / 回合战斗 | 0 评测 |
| 337 | Arcane Whispers | 四元素切换 / 战斗 / 解谜 | 0 评测 |
| 338 | Cinema Theater Tycoon | 百年影史 / 排片 / 影院扩建 | 未发售，价格 `[待确认]` |
| 339 | Wild Hive | 蜂群 / 采蜜 / 蜂蜜股市 / 年度贡赋 | 未发售，价格 `[待确认]` |
| 340 | Music Manager | 签艺人 / 培养 / 发片 / 巡演 / 趋势 | 未发售，价格 `[待确认]` |
| 341 | ONE FENIX DOWN | 14 角色 / 回合制 / 世界探索 | 未发售，价格 `[待确认]` |
| 342 | Void Reaver | 300+ 武器 / 背包网格 / 协同 build | 未发售，价格 `[待确认]` |

## 4. 去重

- **去重键**：Steam appid 优先；无 appid 时用规范化名称（小写、去标点、去 `Wiki` 后缀）。
- **对照对象**：`CANDIDATE-POOL.md` 全表（**251 个既有 appid** + 250 个名称）、`dashboard/lib/sites.ts`（61 站）、`.agent/build-history.json`。
- **命中 59 个，未重复入池**。代表性命中：
  - **#288 Runika**、**#289 Duat**、**#293 Dust & Diamonds**、**#294 Ironholm**、**#295 Baskets and Blooms**、**#296 till death ROLLS us apart**、**#298 Between Floors**、**#300 Chronicles of Veldoria**、**#302 Cruzado**、**#312 Shelterra**、**#317 Captive 3000**（上一轮 11-05 批次，本轮 S2/S5 仍出现）
  - **#179 Elven Huntress**、**#185 Dungeon Munchies 2**、**#162 ALTEREDBLOOD+**、**#181 ZONE L.O.S.T.**、**#227 PHUY**、**#116 Gear Up Einstein!**、**#251 It's About Pirates**、**#252 Farm & Feast**、**#280 Salt and Soil**
- **终检**：25 个新候选对上述三处均 `CLEAN`（appid + 名称双重比对）。

## 5. 不可判定项（MUST NOT 编造）

| 项 | 来源 | 原因 |
|----|------|------|
| SteamDB 趋势榜 / EA 标签榜 | S6 | HTTP **403 ×2**（Cloudflare 挑战页，172.66.175.250） |
| SteamCharts 榜单 | S7 | HTTP 200 但页面无服务端渲染榜单：**26 个 `<tr>`、0 个 app 链接** |
| Next Fest 届次/日期 | S8 | HTTP **000**（40s 超时） |
| 愿望单数字（全部候选） | — | Steam 不公开，**全部不可判定** |
| 未发售价格 | S1 | Cinema Theater Tycoon / Wild Hive / Music Manager / ONE FENIX DOWN / Void Reaver 均 `[待确认]` |
| 4 个 EA 候选的新闻时间戳 | S11 | ISteamNews 超时（000）；News Hub HTML 为 JS 渲染、无服务端时间戳 → `[待确认]`（Hero Slayers / Italian Street Food / PIX Football Manager / Saloon Simulator 均为 11-05–11-06 刚上线，更新活跃度以刚上线为准） |
| 307 个 appdetails 403 的候选 | S9 | US 区不可见/区域限制，类型与价格无法核实 |
| `appreviews` API | S9 备选 | 该 IP 返回 **403**，改走商店页 HTML 读 `All Reviews` 行（一手页面） |

## 6. 交接

- **下游**：候选分析员（`docs/agents/22` / `23`）。
- **入池状态**：`#318–#342` 全部 `待分析`，四维/总分/Wiki 均 `—`。
- **排序依据（不由侦察员定分）**：按 Profile「EA 在营 / 已可玩优先于未发售」，**318–325（≥10 条评测、已有真实玩家）优先复核**；326–337 为 11-06 首日上架，按 **D+7（2026-11-13）** 复采；338–342 未发售，按各自发售日 **D+7** 复采（339/340/341 → 2026-11-16，338 → 2026-11-15，342 → 2026-11-18）。
- **MUST NOT**：不得把本报告的一手评测数当作搜索需求证据（评测 ≠ 搜索量）；需求判定归采词轮；不得据本报告的「系统可拆解点」直接写稿，需按双源素材规则复核。
