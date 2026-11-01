# 选词分析报告 — 2026-11-02

> 岗位：候选分析员（`docs/agents/22` / `23`）
> 规则：`docs/STRATEGY-选词与评分.md`（§2.2 需求 / §2.3 竞争 `P = T + 0.5t` / §2.4 内容扩展 / §2.5 生命周期 + §2.5.1 Trends 四项 / §2.6 分级：先硬否决再总分 / §3.2 六条固定查询 / §3.3 域名探测 / §6 成本）
> 范围：`CANDIDATE-POOL.md` 中 `待分析` 的 **#184–#196（13 个）**，全部采词、全部 6 条 SERP、全部域名探测，无跳过
> 数据日期：2026-11-02

## 一、方法与数据源

| 数据 | 来源 | 取法 |
|---|---|---|
| 发售日 / 价格 / 标签 / `coming_soon` | Steam `appdetails`（一手） | 本机 DNS 污染 `store.steampowered.com`，用 `dig @1.1.1.1` 取真实 IP + `curl --resolve` 直连 |
| 好评数 / 好评率 | Steam 商店页 `userReviews`（一手，侦察轮快照） | 池内 #194/#195/#196 记录 |
| 关键词 | `node scripts/harvest-keywords.mjs`（`hl=en&gl=us`，锚定词带空格，裸词优先） | 13/13 全部采完，失败 0；报告 `keyword-results/{slug}.md` |
| 低锚定率别名复核 | 同上脚本，`--game "<别名>"` 干跑（不写盘） | 6 个候选各 1 轮 |
| SERP | 6 条固定查询 × 13（EN wiki/guide/codes + ZH 攻略/wiki + JA 攻略） | 11-02 已跑完 |
| 域名探测 | `dig @1.1.1.1` + `curl --resolve` + `robots.txt` → `sitemap(-index).xml` 数 `<loc>` | 每个候选 ≥6 个候选域名 |
| Trends | `trends.google.com` explore / widgetdata | **本机出口 429**（见 §四） |

**关键事实：10 个候选在 11-02 仍未发售。** 其中 #186 Bravemech、#190 Obolus、#191 Reveria、#192 Deadly Match、#193 Southern Lights 的 Steam 页标 2026-11-01，但 `appdetails` 返回 `coming_soon=true` —— 发售日已跳票或当日未解锁，一律按**未发售**处理。

## 二、结论总表

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 |
|---|---|---|:--:|:--:|:--:|:--:|---|
| 184 | Warhammer Survivors | 3 | 0 | 5 | 4 | 12 | ❌ 硬否决（竞争 ≤1，P=3.0） |
| 185 | Dungeon Munchies 2 | — | — | — | — | — | ❌ 需求门禁（有效词 0） |
| 186 | Bravemech: The Century War | — | — | — | — | — | ❌ 需求门禁（有效词 0，裸词别名仍 0） |
| 187 | Theos: Cities Of Myth | — | — | — | — | — | ❌ 需求门禁（有效词 7） |
| 188 | Wall World Strategy | — | — | — | — | — | ❌ 需求门禁（有效词 6） |
| 189 | Meadgard | — | — | — | — | — | ❌ 需求门禁（有效词 16） |
| 190 | Obolus | — | — | — | — | — | ❌ 需求门禁（34 条去污后 ≈0） |
| 191 | Reveria: Act 1 | — | — | — | — | — | ❌ 需求门禁（有效词 0） |
| 192 | Deadly Match | — | — | — | — | — | ❌ 需求门禁（13 条去污后 0） |
| 193 | Southern Lights: Broken Frequency | — | — | — | — | — | ❌ 需求门禁（有效词 1） |
| 194 | **Lacey's Flash Games** | **3** | **4** | **4** | **4** | **15** | ✅ **可建（本批唯一）** |
| 195 | REDSHIFT | — | — | — | — | — | ❌ 需求门禁（165 条去污后 ≈0） |
| 196 | Aniimo | 4 | 0 | 5 | 4 | 13 | ❌ 硬否决（竞争 ≤1，T=5 / P≥5） |

**可建 1 个：Lacey's Flash Games（15 分）。** 硬否决 2 个、需求门禁 10 个。

---

## 三、逐候选

### 3.1 #184 Warhammer Survivors — ❌ 竞争硬否决

**基本信息**：`appid 3669620`，**未发售**（`coming_soon=true`，定档 2026-11-10，D-8）；价格 `[待确认]`（Steam 未定价；新闻称 $7.99）；Popular Upcoming 第 12 位（一手）；单机；标签 Action/Bullet Heaven/Roguelike/Pixel Graphics；Auroch Digital（Boltgun 团队）+ poncle 引擎授权。

**硬门槛**：40+ 冠军 / 75+ 武器 / 15+ 关卡 / Extremis Boss（Ghazghkull Thraka、Vizzik Skour）/ 40K + AoS 双战役 —— 内容可写性满足。

**需求 3**：有效词 **79**（原始 176 / 去重 138 / 噪声 59 = 42.8% / 锚定率 57.3%，`warhammersurvivors.md`）。≥60 桶本应 5 分，但 **攻略型仅 19/79 = 24.1% < 30%** → 发售日陷阱封顶 3；且仅 Suggest 单源 → 双源规则再封顶 3。79 条里 50 条是 `release date / ps5 / xbox / demo / steam deck` 类 Info 词，`demo` 单独占 22 条。
> 去污说明：噪声 59 条全是 `warhammer 40k …` / `vampire survivors …` / `warhammer age of sigmar …` 同名与系列词，已剔除；保留的 79 条均含本作全名。

**竞争 0（SERP P=0 → 探测 P=3.0）**：

6 条查询（11-02）结果里**没有一家专门攻略站**，前排是 namu.wiki、Gematsu、G2A News、Gamepressure、gamewith、IGN 中国、gry-online、playground.ru —— 全部是大站单篇 / 数据库条目 / 综合 wiki，按口径不计。

域名探测**推翻 SERP**：

| 域名 | HTTP | URL 数 | 分类 | lastmod | 判定 |
|---|---:|---:|---|---|---|
| `warhammersurvivors.wiki`（301 → `www.`） | 200 | **294** | 多语 | 近期 | 厚 |
| `warhammer-survivors.wiki` | 200 | **140** | battlefields / champions / foes / weapons / progression / status-effects / demo / news / platforms，含 es/fr/id 等 6+ 语言 | 近期 | 厚 |
| `warhammersurvivors.com` | 200 | **25** | codex / evolutions（6 页）/ enemies / power-ups / squad-system / faq / glossary / news | 近期 | 厚 |
| `warhammersurvivors.wiki.gg` | 401 | — | — | — | 未认领，不计 |

`T=3`、`t=0` → **探测 P = 3.0 ≥ 3 → 硬否决**。（SERP P=0 是 §3.3 的典型低报案例：三家厚站在发售前 8 天已铺满，却一条都没排进前 10。）

**内容 5**：40+ 冠军 × 75+ 武器 × 进化链 + 15+ 关卡 + 双战役 + Boss 图鉴，≥30 页可核验（Gematsu 官方概述 + G2A 特性拆解 + 三家竞品站的分类结构）。

**生命周期 4（Trends 未见）**：未发售 D-8、Popular Upcoming 第 12、demo 已上线；表 4 项见 §四。

**成本**：域名 0（`*.vercel.app`）/ 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 3 / 竞争 0 / 内容 5 / 生命周期 4 = 12 → 否决判定（竞争 ≤1）→ 放弃。** 不看总分。复采条件：不设（三家厚站 + 单源 24% 攻略型，结构性不利）。

---

### 3.2 #185 Dungeon Munchies 2 — ❌ 需求门禁

**基本信息**：`appid 1460810`，未发售（2026-11-05 EA，D-3）；价格 `[待确认]`；Popular Upcoming 第 63；单机；Action RPG/Loot/Side Scroller/EA。

**需求 0**：原始 12 / 去重 6 / **有效 0** / 噪声 100% / 锚定率 0%。
> 去污：6 条全是**前作** `Dungeon Munchies`（guide / walkthrough / weapons / trophy guide / food / grill）。本作 21 个锚定批次里 17 个返回 0 条。
> 别名复核（干跑，`Dungeon Munchies II`）：原始 29 / 去重 22 / 有效 0 / 锚定率 0% —— 换写法仍无本作需求。

**竞争（不进评分，仅记探测）**：`dungeonmunchies2.wiki` NXDOMAIN、`.wiki.gg` 401 未认领。

**结论：需求门禁（0 < 20）→ 放弃。** 复采条件：EA 后 D+7 = **2026-11-12**；若本作词仍 <20 且仍被前作吃掉，判「结构性撞名」不再复采。

---

### 3.3 #186 Bravemech: The Century War — ❌ 需求门禁

**基本信息**：`appid 4863090`，未发售（Steam 标 2026-11-01 EA 但 11-02 仍 `coming_soon`）；1–4 人本地 Co-op；Mechs/Action RPG/Tactical RPG/Roguelite。

**需求 0**：原始 104 / 去重 73 / **有效 0** / 噪声 100% / 锚定率 0%。
> 去污：73 条全是 `battletech` / `mechwarrior` / `brave …` / `century …` 近音与同名词。
> 别名复核（干跑，裸词 `Bravemech`）：原始 90 / 去重 61 / **有效 0** / 锚定率 0% —— **连裸词都提不出建议**，是本批最干净的「无需求」信号。

**竞争**：`bravemech.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁 → 放弃。** 复采条件：EA 实际解锁后 D+7（当前发售日不可信，标 `[待确认]`）。

---

### 3.4 #187 Theos: Cities Of Myth — ❌ 需求门禁

**基本信息**：`appid 3002130`，未发售（2026-11-04，D-2）；单机；Strategy/Simulation/City Builder/Colony Sim/Grand Strategy；Triskell（Pharaoh 系）/ Dotemu。

**需求 0（原始有效 7，但全部是 Info）**：原始 103 / 去重 44 / 有效 7 / 噪声 84.1% / 锚定率 15.9%。
> 7 条 = demo / platforms / reddit / release / release date / steam / 裸词，**攻略型 0**。
> 别名复核（干跑，去掉冒号 `Theos Cities of Myth`）：原始 98 / 去重 43 / 有效 6 / 锚定率 14.0% —— 换写法不改变结论。

**竞争**：`theoscitiesofmyth.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁（7 < 20）→ 放弃。** 复采条件：发售 D+7 = 2026-11-11。

---

### 3.5 #188 Wall World Strategy — ❌ 需求门禁（附：唯一「已有专门站」的未发售候选）

**基本信息**：`appid 4218360`，未发售（2026-11-11，D-9）；Alawar；Simulation/Strategy；巨墙殖民地模拟 + 塔防 + 机器人远征。

**需求 0（有效 6）**：原始 50 / 去重 37 / 有效 6 / 噪声 83.8% / 锚定率 16.2%，**攻略型 0**。
> 去污：噪声 31 条全是**前作** `Wall World`（2023）与**同厂续作 `Wall World 2`**（2025-11-11 已发售，appid 3467710，已核实为**另一款游戏**）的词。
> 别名复核（干跑，`Wall World 2`）：有效 52 —— 但该 52 条属于 2025 年那款续作，**不是本作**，按规则不计入本候选需求。

**竞争（不进评分，但必须记）**：`wallworldstrategy.wiki` = **HTTP 200**，`sitemap-index.xml` 22 URL，已建 database（biomes/buildings/enemies/resources/tech-tree/weapons）+ guides（4 篇）+ tools（colony-planner / expedition-calculator / countdown）+ editorial-policy/sources 页 —— **发售前 9 天已铺满，且是「同模板同套路」的竞品**。若需求过线，此处即为 `P=1.0`。

**结论：需求门禁（6 < 20）→ 放弃。** 复采条件：发售 D+7 = **2026-11-18**；若届时本作词 ≥20 需重开，并直接按 `P=1.0` 起算竞争。

---

### 3.6 #189 Meadgard — ❌ 需求门禁

**基本信息**：`appid 2433560`，未发售（2026-11-05 EA，D-3）；1–4 人 Online Co-op；Co-op/Cooking/Management/Roguelite；Oddiko。

**需求 0（有效 16）**：原始 162 / 去重 157 / 有效 16 / 噪声 89.8% / 锚定率 **10.2%**，**攻略型 0**（11 条 Info + 5 条 Other）。
> 去污：141 条噪声里 `midgard` 系（Tribes of Midgard / Wolves of Midgard / God of War / D&D Midgard / Valheim modpack）占 ≈90 条，`mead` 系（酿酒 / 斯陶谷）与 `meadow` / `medgar evers` 占其余 —— **`Meadgard` 自造词只有 16 条真实建议，且全是平台/发售日**。
> 别名复核：无可用别名（单词品牌已是最短写法）。

**竞争**：`meadgard.wiki` NXDOMAIN；`meadgardgame.com` = HTTP 200 但为 **"Coming Soon" 停放页**（不计站）；`.wiki.gg` 401。

**结论：需求门禁（16 < 20）→ 放弃。** 复采条件：EA D+7 = 2026-11-12。

---

### 3.7 #190 Obolus — ❌ 需求门禁（去污后 ≈0）

**基本信息**：`appid 5100760`，未发售（Steam 标 2026-11-01，11-02 仍 `coming_soon`）；Steam `coming_soon` 货架第 7；单机；Strategy/Card Battler/RPG/Deckbuilding；22 英雄 / 787 卡 / 6 地区。

**需求 0**：脚本报 34 条「有效」（原始 114 / 去重 88 / 锚定率 38.6%），**但 34 条全部与游戏无关**：
- 希腊钱币/词源：`obolus coin / meaning / definition / pronunciation / mythology / charon / statue / scale / shape`
- 其他游戏：`obolus arcane odyssey`、`obolus wynncraft`、`obolus conan`
- 无关同名：`obolus band / kiel / room / reel`
→ **本作词 0 条**。脚本 34 是「token 相等」的假阳性，与 #166 CRACK 同类。

**竞争**：`obolus.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁（去污后 0）→ 放弃。** 复采条件：发售 D+7；若实测仍被钱币/Arcane Odyssey 占据，判结构性撞名不再复采。

---

### 3.8 #191 Reveria: Act 1 — ❌ 需求门禁

**基本信息**：`appid 5091340`，未发售（Steam 标 2026-11-01，仍 `coming_soon`）；Steam `coming_soon` 货架第 8；单机；RPG/Old School/Party-Based/Dungeon Crawler。

**需求 0**：原始 10 / 去重 10 / **有效 0** / 锚定率 0%（21 个批次里 18 个返回 0 条）。
> 去污：全部是 `riviera`（Hotel Riviera / Riviera casino / Riviera RPG）近音词。
> 别名复核（干跑，裸词 `Reveria`）：原始 226 / 去重 222 / **有效 2** / 锚定率 0.9% —— 仍不过门禁。

**竞争**：`reveria.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁 → 放弃。** 复采条件：发售 D+7；`Act 1` 分章结构本身也会稀释品牌词，预期低。

---

### 3.9 #192 Deadly Match — ❌ 需求门禁（去污后 0）

**基本信息**：`appid 4781790`，未发售（Steam 标 2026-11-01 EA，仍 `coming_soon`）；单机；Adventure/Indie/EA/Mystery。

**需求 0**：脚本报 13 条「有效」（原始 45 / 去重 32 / 锚定率 40.6%），去污后 **13 条全部非本作**：
`deadly match 2019`、`… lifetime`、`… lifetime movie`、`… movie`、`… cast`、`… trailer`、`… ending`、`… jikook`（同人）、`rey mysterio deadly match`（摔角）、`… ao3`、`… wikipedia` → **本作词 0**。
> 21 个批次里 `codes / tier list / guide / best build / boss / beginner guide / tips / multiplayer / co op / price / characters / reddit / ps5 / skills` **14 个返回 0 条**。

**竞争**：`deadlymatch.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁 → 放弃。**（另：本作题材接近叙事冒险，硬筛本就存疑。）复采条件：EA D+7；若仍被 Lifetime 电影吃掉，不再复采。

---

### 3.10 #193 Southern Lights: Broken Frequency — ❌ 需求门禁

**基本信息**：`appid 4536760`，未发售（Steam 标 2026-11-01，仍 `coming_soon`）；单机；Indie/Strategy/Resource Management/Survival；南极科考站。

**需求 0（有效 1）**：原始 71 / 去重 31 / 有效 1 / 锚定率 3.2%。
> 去污：30 条噪声全是极光（`southern lights tonight / schedule / florida / oklahoma`）与商业实体（`southern lights coupon / traffic / cabin broken bow`）。
> 别名复核（干跑，`Broken Frequency`）：原始 38 / 去重 29 / 有效 4 / 锚定率 13.8% —— 仍远低于 20。

**竞争**：`southernlights.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁 → 放弃。** 复采条件：发售 D+7；主标题被自然现象完全占用，预期低。

---

### 3.11 #194 Lacey's Flash Games — ✅ 可建（本批唯一）

**基本信息**：`appid 3459340`，**已发售 2026-10-31（D+2）**；$21.24（原价 $24.99，-15% 至 11-07）；**183 条 / 48% Mixed**（一手，侦察轮快照）；单机；Psychological Horror / Point & Click / Puzzle / Story Rich / Female Protagonist；ghosttundra 开发，Euroclipse / Brand New Groove 发行；巴西团队、英语为主（Steam 无繁中）。

**硬门槛**：满足。11 个 Flash 小游戏（Wardrobe / Petshop / Love Meter / Slacking / Nail Salon / The House / Diner / Sticker Quiz / Hiphop Class / Jammers / Magic Potions）+ 具名角色 + 多结局 + ARG —— 机制、角色、结局、解谜均有可核验来源（Steam 商店页 + Steam 社区全流程 + ggames.com.br 进度指南 + Speedrun.com）。

**需求 3**：有效词 **55**（原始 101 / 去重 64 / 噪声 9 = 14.1% / 锚定率 **85.9%**，`laceysflashgames.md`）。
- 攻略型 = Codes 1 + Boss/Characters 1 + How-to 2 + Guide/Beginner 5 = **9/55 = 16.4% < 30%** → 发售日陷阱**封顶 3**。
- 40–59 桶本应 4，但单源（仅 Suggest）也封顶 3 → **需求 3**。
- 结构：Info 15（demo 8 条、release date、review、steam）+ Other 31（`all games`、`in order`、`petshop`、`love meter`、`good ending`、`fandom`、`series`、`story`、`remake`、`roblox`）+ 攻略型 9。
> 去污：噪声 9 条为 `flash games on steam` / `lacey's games wiki`（漏撇号写法）等，已剔除；保留 55 条均含 `lacey`。

**竞争 4（SERP P≈0.5 → 探测 P=1.5）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Lacey's Flash Games wiki` | digitalfoundry.net / en.namu.wiki / pushsquare.com / donmai.moe / weloveit.io / kotaku.com / dubdb.fandom.com / soketgames.com | 大站单篇 + 综合 wiki；**无专门站** |
| 2 | `Lacey's Flash Games guide walkthrough` | steamcommunity.com（全流程帖）/ speedrun.com（skips 指南）/ ggames.com.br（葡语进度指南）/ namu.wiki / soflowheelie.life / horrorgames.io | `ggames.com.br` 单篇 + `speedrun.com` 单指南 → 各计 **0.5 薄** |
| 3 | `Lacey's Flash Games codes` | steamcommunity.com ×3 / namu.wiki / ggames.com.br / revuo.gg / soketgames.com / dekudeals.com | 无专门站 |
| 4 | `Lacey's Flash Games 攻略` | steamcommunity.com / namu.wiki / speedrun.com / ggames.com.br / 66game.cn（中文全结局单篇） | 无中文专门站 |
| 5 | `Lacey's Flash Games 蕾西 wiki 中文` | pttcomics / play-games.com / douban.com / steamlease.cn / bilibili.com | 论坛/聚合，无 wiki |
| 6 | `Lacey's Flash Games 攻略 レイシー` | steamcommunity.com / ja.namu.wiki / speedrun.com / lacey-games-series.fandom.com / janitorai.me | Fandom 见下 |

**域名探测（§3.3 强制）**：

| 域名 | HTTP | URL 数 | 分类 | lastmod | 判定 |
|---|---:|---:|---|---|---|
| `laceysflashgames.wiki` | 200 | **312** | characters / endings / gameplay / guides / lore / media / mini-games / news / reviews（9 类），**en/es/pt/ru 四语** | **2026-11-01** | **厚（T=1）** |
| `laceysflashgames.wiki.gg` | 401 | — | — | — | 未认领，不计 |
| `lacey-games-series.fandom.com` | 连接失败（ECONNREFUSED，本机可达性） | — | — | — | **不可读，不计分**（按 Profile 记入报告） |

`T=1`（`laceysflashgames.wiki` 312 URL × 9 类 × 4 语 × 发售次日更新）+ `t=2 × 0.5`（ggames.com.br、speedrun.com）→ **探测 P = 1.5**；SERP P = 1.0（只算 ggames + speedrun 两家薄站，0.5+0.5）。
→ 竞争 = **4**（不是 5：SERP P=0 也不给 5，且已有一家 312 页四语厚站）。

**内容 4**：可核验独立页 ≈21–26，落 20–29 档（≥4 类）：
- 小游戏 11 页（Wardrobe / Petshop / Love Meter / Slacking / Nail Salon / The House / Diner / Sticker Quiz / Hiphop Class / Jammers / Magic Potions）
- 角色 6–7 页（Lacey、Charlie/Charchar887、Rocio Yani、Grace Aisop、Jay、Maisie、Narrator/Stalker）
- 结局 2–3 页（Wardrobe 6 结局 + 主线 good ending / cover-Lacey / final）
- ARG & codes 1 页（Love Meter 配对码 + Base64 → `peneticed@euroclipse.com.br` + 网站 hidden ASCII）
- 入门/FAQ/demo/成就/发售信息 4–5 页
> 中文侧只有 66game.cn 单篇、日文侧只有 Steam 日文论坛帖 → **多语言 +1 的条件成立，但本报告保守未计入**（若要加，内容 5、总分 16，结论不变）。

**生命周期 4（Trends 未见）**：D+2（≤8 周档），无 Trends 数据 → 不能给 5。**风险**：好评率 48% Mixed（183 条）、$21.24 高于同类，短流程口碑两极。

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）。回本 PV（组合口径）：
- RPM $1：成本 ÷ 0.001 → 若人工按 6h、token `[待确认]`，**具体金额待建站后回填**
- 区间公式：**回本 PV = 成本 ÷ (RPM/1000)**，RPM 取 $1 与 $5 各算一次；口径为组合回本，非单站回本

**结论：需求 3 / 竞争 4 / 内容 4 / 生命周期 4 = 15 → 否决判定（需求 3 > 2、竞争 4 > 1，无否决）→ 总分 ≥14 → 可建。**

**首批 6–8 页页型分布（MECE，禁 `gameplay` / `general` 大空类）**：

| 优先级 | 页 | 页型 | 对应词 | 意图 |
|---|---|---|---|---|
| P0 | Codes & ARG Secrets | Codes | `administrator code`、`love meter` 配对、Base64 邮箱 | 找"输入什么能解锁" |
| P0 | Beginner Guide（小游戏顺序） | 新手 | `how to play`、`in order`、`which minigame first` | 第一次进游戏不知道怎么走 |
| P0 | Walkthrough & All Endings | 核心机制/结局 | `walkthrough`、`good ending`、`endings` | 走不通 / 想看全结局 |
| P0 | Characters | 角色 | `characters`、`lacey`、`rocio yani`、`jay` | 认人 / 剧情关系 |
| P0 | All Minigames List | 页型=清单 | `all games`、`minigames`、`series` | 想确认"一共几关" |
| P0 | FAQ（是不是真游戏 / 恐怖程度 / 时长 / 值不值） | FAQ | `is it a real game`、`horror`、`worth buying`、`how long` | 买前决策 |
| P1 | Lacey's Petshop 攻略 | 单小游戏 | `petshop`、`20 times on the dog` | 卡关 |
| P1 | Lacey's Love Meter 全组合 | 单小游戏 | `love meter`、`easter eggs` | 收集 |
| P1 | Lacey's Wardrobe 全结局 | 单小游戏 | `wardrobe`、`all endings` | 卡关 |
| P1 | Story Explained / Lore | 剧情 | `story`、`explained`、`lore`、`rocio yani` | 看完想搞懂 |

**风险（三条，按严重度）**：
1. **好评率 48% Mixed**：付费 $21、流程短的组合型游戏，口碑两极 → 需求会随首发折扣结束（11-07）回落；建议**只做 P0 六页**，D+30 用 PV 决定是否扩 P1。
2. **已有 312 页四语厚站（`laceysflashgames.wiki`，发售次日 lastmod）**：与本项目同套路，抢词会正面撞车 → 差异化走「ARG/codes + 中文」两条它没有的线（它无中文）。
3. **品牌词被前作/同人分流**：`Lacey's Wardrobe` 等单个小游戏有独立搜索量，且 `lacey's games`（漏撇号）是噪声写法 → 建站全程用 `Lacey's Flash Games` 全名锚定。

---

### 3.12 #195 REDSHIFT — ❌ 需求门禁（脚本 165 条全为假阳性）

**基本信息**：`appid 3851950`，**已发售 2026-10-30（D+3）**；**Free To Play**；110 条 / 80% Very Positive；单机；Horror/Investigation/Psychological Horror/Linear/Story Rich。

**需求 0**：脚本报 165 条「有效」（原始 169 / 去重 167 / 锚定率 98.8%，`redshift.md`），**去污后本作词 ≈0**：
- **AWS Redshift**（`amazon redshift price/wiki/release date`、`redshift sql guide`、`redshift update password`、`redshift character set`、`redshift query guide`）占绝大多数
- **Maxon Redshift**（3D 渲染器，`redshift demo / price`）
- **天体物理**（`gravitational redshift wikipedia`）
- **其他游戏**（`redshift games the quest`、`quantum redshift`、`exapunks redshift`）
- 唯一可能沾边的是 `redshift game steam` / `redshift gameplay`，各 1 条且无法确认指向本作
→ 脚本 98.8% 锚定率是**单词牌名 + token 相等的假阳性**，与 #166 CRACK / #180 Dungeonbound 同类。

**竞争**：`redshift.wiki` NXDOMAIN；`.wiki.gg` 401。

**结论：需求门禁（去污后 ≈0）→ 放弃。** 复采条件：F2P 上线 D+7 后复采一次；若仍被 AWS/Maxon 完全占据，判**结构性撞名**（`REDSHIFT` 是科技/物理高频词），不再复采。

---

### 3.13 #196 Aniimo — ❌ 竞争硬否决

**基本信息**：`appid 4126040`，**已发售 2026-09-15（D+48）**；**Free To Play**；**14,074 条 / 71% Mostly Positive**（一手；其中近 30 天 6,799 条 / 71%）；Single-player/Online Co-op/PvP/PvE；Open World / Creature Collector / Collectathon；Season 1 Part 2 运营中。

**硬门槛**：满足（生物图鉴 + 属性 + 潜能 + 进化 + 技能 + 任务 + 赛季）。

**需求 4**：有效词 **275**（原始 297 / 去重 296 / 噪声 21 = 7.1% / 锚定率 92.9%，`aniimo.md`）。
- 攻略型 = Codes 19 + Tier List 19 + Best/Ranking 16 + Boss/Characters 30 + Build/Class 14 + Weapons/Gear 13 + Guide/Beginner 8 + Co-op 18 = **137/275 = 49.8%**
- ≥60 桶 = 5，但攻略型 49.8% **差 0.2 个百分点没到 50%** → 严格读法取 **4**（宽松读法 5，总分 14，结论不变）
- 去污：21 条噪声为 `animal crossing` / `anime` 近音词，已剔除。

**竞争 0**：

6 条查询前排：Game8（Aniimo 大 hub + 逐篇指南）、Mobalytics（Potential/Dewple 指南）、VGtimes（hub）、GameRant（多篇 capture guide）、TheGamer（stats 指南）—— 大站 hub 与单篇，按口径各计薄站。

域名探测**量级碾压**：

| 域名 | HTTP | URL 数 | 分类 / lastmod | 判定 |
|---|---:|---:|---|---|
| `aniimo.guide` | 200 | **2,241** | guides 136 / quests 58 / news 36 / aniimo 174 / world 74 / tier-list 34 / **items 1,060 / skills 502 / traits 100** / pages 67；lastmod 2026-09-30 | 厚 |
| `aniimoguide.com` | 200 | **2,087** | 同类结构 | 厚 |
| `aniimo.wiki` | 200 | **788** | creatures 数百条 + catching + list；lastmod 2026-09-05 | 厚 |
| `aniimowiki.com` | 200 | **754** | 同类 | 厚 |
| `aniimogame.com` | 200 | **26** | 站点 | 厚（≥20） |
| `aniimo.wiki.gg` | 401 | — | 未认领 | 不计 |

`T=5` → **探测 P ≥ 5 ≥ 3 → 硬否决**。（SERP 里这五家**一家都没进前 10**，再次证明 §3.3 探测的必要性。）

**内容 5**：生物图鉴数百条 × 属性/潜能/进化 + 1060 物品 + 502 技能 + 任务 + 赛季 —— ≥30 页，且已被竞品验证成规模。

**生命周期 4（Trends 未见）**：D+48（≈6.9 周，≤8 周档）；F2P 持续运营（Season 1 Part 2）、近 30 天 6,799 条评测仍活跃 → 本可给 5，但 Trends 四项目前取不到 → **按规则压到 4**。

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`（F2P 长线运营，内容追更成本远高于静态攻略，实际人工会超 6h）。

**结论：需求 4 / 竞争 0 / 内容 5 / 生命周期 4 = 13 → 否决判定（竞争 ≤1）→ 放弃。** 不看总分。理由：五家专门站已把 items/skills/creatures 数据库铺满，且是 F2P 长线运营需持续追更 —— 单站追不上。

---

## 四、Trends 四项记录（13/13）

**取数结论：本机出口访问 Google Trends 被限流**。实测两次（`aniimo wiki`、`lacey's flash games wiki`，US / 28 天窗口）均返回 **HTTP 429 Too Many Requests**；后一次带 cookie jar 重试仍 429，页面无 `timelineData`。按 2026-10-30 决定「取不到不封顶」，四项照记，不编造曲线。

基准词只取 `docs/STRATEGY-选词与评分.md` §2.5.1 表内词：`{game} codes` → **`minecraft codes`**；`{game} wiki` → **`palworld wiki`**。

| # | 游戏 | ① 曲线形状 | ② 28 天方向 | ③ 基准词 | ④ 取不到的原因 |
|---|---|---|---|---|---|
| 184 | Warhammer Survivors | 未见 | 未见 | minecraft codes / palworld wiki | 未取（Trends 429，缺 cookie） |
| 185 | Dungeon Munchies 2 | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；且词太新 |
| 186 | Bravemech | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；且词太新 |
| 187 | Theos: Cities Of Myth | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429） |
| 188 | Wall World Strategy | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429） |
| 189 | Meadgard | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429） |
| 190 | Obolus | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；品牌被钱币词覆盖，无本作序列 |
| 191 | Reveria: Act 1 | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；且词太新 |
| 192 | Deadly Match | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；品牌被 Lifetime 电影覆盖 |
| 193 | Southern Lights | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；主标题被自然现象覆盖 |
| 194 | Lacey's Flash Games | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429） |
| 195 | REDSHIFT | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429）；品牌被 AWS/Maxon 覆盖 |
| 196 | Aniimo | 未见 | 未见 | minecraft codes / palworld wiki | 未取（429） |

> 交接口径：上线 D+2～D+3 的 Trends 复检由建站协调员 / 主 Agent 负责（`SOP-游戏攻略站上线.md` 7.0b），分析员不跟进。

## 五、不可判定项

| 项 | 涉及候选 | 状态 |
|---|---|---|
| Google Trends 曲线 / 28 天方向 | 13/13 | **不可判定**（429 限流），已按「未见 + 原因」记录，未编造 |
| 愿望单数量 / 排名 | #184–#193（全部未发售） | **不可判定**（无一手接口；仅 Popular Upcoming 名次可用） |
| 价格 | #184–#193 | **不可判定**（Steam `price_overview` 未返回；新闻/第三方报价不算一手） |
| `lacey-games-series.fandom.com` 规模 | #194 | **不可读**（ECONNREFUSED），未计分但已记录 |
| 建站 token / 人工小时 | 全部 | `[待确认]`，建站后回填台账 |
| #188 是否可继承 `Wall World 2` 系列词 | #188 | 已核实 `Wall World 2`（appid 3467710）是 2025 年另一款游戏 → **不计入**；若主管另有判断需人工决策 |

## 六、交接与下一步

1. **可建队列（本批）**：`Lacey's Flash Games`（15 分）→ 建议按 §3.11 的 **P0 六页**先做透单页，再接 P1。
2. **需主管决策**：无（本批无 2.5–3 的临界 P；#188 已按规则判门禁，仅备注系列词问题）。
3. **复采日历**：
   - 2026-11-11 #187 Theos（D+7）、#196 外的 #184–#186 视实际解锁
   - 2026-11-12 #185 Dungeon Munchies 2、#189 Meadgard（EA D+7）
   - 2026-11-18 #188 Wall World Strategy（D+7，注意已有 `wallworldstrategy.wiki`）
   - #190 / #191 / #192 / #193 / #195 发售 D+7 各复采一次，若仍结构性撞名则不再复采
4. **规则闭环建议**（写进 Profile 前先报主管）：
   - 单词牌名（`REDSHIFT` / `Obolus`）的脚本「锚定率」不可信，需人工去污后再判需求 —— 本批出现 2 例（#190 34 条、#195 165 条），建议在 Profile「需求评分规则」加一条：**单词牌名候选默认做人工去污，去污后 <20 即门禁**。
