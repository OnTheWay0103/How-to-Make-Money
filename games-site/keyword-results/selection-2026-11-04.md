# 选词分析报告 — 2026-11-04

> 岗位：候选分析员（`docs/agents/22` / `23`）
> 规则：`docs/STRATEGY-选词与评分.md`（§2.2 需求 / §2.3 竞争 `P = T + 0.5t` / §2.4 内容扩展 / §2.5 生命周期 + §2.5.1 Trends 四项 / §2.6 先硬否决再总分 / §3.2 六条固定查询 / §3.3 域名实测 / §6 成本）
> 范围：`CANDIDATE-POOL.md` 中 `待分析` 的 **#212–#230（19 个）**。其中 2 个过需求门禁（#213 / #230）做完整评分；17 个有效词 <20，按 `需求 ≤2` 硬否决处理，不评分。
> 数据日期：2026-11-04（美东 2026-11-03 下午轮）
> 采词报告：`keyword-results/{slug}.md`；本轮 19/19 采词完成、失败 0（侦察/研究员口径，见候选池头部）

## 一、方法与数据源

| 数据 | 来源 | 取法 |
|---|---|---|
| 发售日 / 价格 / 评测 | Steam 商店页（一手，侦察轮 2026-11-03/04 复核） | #213 949 条 / 84% / $4.19；#230 3,627 条 / 76% / $24.99 |
| 关键词 | `keyword-results/pitofgoblin.md`、`keyword-results/silica.md` | #213 有效词 31 / 攻略型 22.6%；#230 脚本 168、**人工可归因 ≈52** / 攻略型 ≈23% |
| SERP | 6 条固定查询（EN wiki / EN guide / EN codes / ZH 攻略 / ZH wiki / JA 攻略） | 本岗 WebSearch 直接执行（US 区）。Silica 因单词品牌污染，6 条均加 `game` / `RTS` / `Bohemia` 限定，理由见 §3.2 |
| 域名探测 | `dig @1.1.1.1` 取 IP + `curl --resolve` + `sitemap.xml` 数 `<loc>` / `lastmod` | 每候选 7 个域名（`.wiki` / `.wiki.gg` / `guide.com` / `wiki.com` / `.guide` / `.game` / `game.com`） |
| Trends | `trends.google.com/trends/api/explore`（US / 28 天） | **4 次查询全部 HTTP 400**（缺有效会话 cookie），见 §五 |
| CCU | SteamCharts `app/1494420`、`app/3253530` | #213 当前 179 / 24h 峰 190 / 历史峰 1,867；#230 当前 275 / 24h 峰 278 / 历史峰 1,421 |
| 成本 | RPM $1–5 / 千次浏览（第三方基准，检索日期 2026-08，组合口径） | 回本 PV = 成本 ÷ (RPM/1000)；域名与托管当前均为 0 |

## 二、结论总表

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 |
|---|---|:--:|:--:|:--:|:--:|:--:|---|
| **213** | **PIT OF GOBLIN** | **3** | **5** | **3** | **5** | **16** | ✅ **可建**（零竞争 + 1.0 窗口；小站 5–8 页） |
| **230** | **Silica** | **3** | **3** | **5** | **5** | **16** | ✅ **可建**（1.0 窗口；标题必须带 `game` / `RTS` 限定） |
| 212 | Dungeon Rampage Remastered | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 10） |
| 214 | Dead Sector | 0 | — | — | — | — | ❌ 放弃（需求门禁：可归因 ≈2） |
| 215 | Final Depth | 0 | — | — | — | — | ❌ 放弃（需求门禁：可归因 0） |
| 216 | Outposters | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 0） |
| 217 | RIFTFALL | 0 | — | — | — | — | ❌ 放弃（需求门禁：可归因 ≈3） |
| 218 | Moonshiner Simulator | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 13） |
| 219 | Project Afterfall | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 0） |
| 220 | DelveWright | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 0） |
| 221 | Fathom Reach | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 2） |
| 222 | Pathos | 0 | — | — | — | — | ❌ 放弃（需求门禁：脚本 149 全撞名，可归因 0） |
| 223 | Drawquarium | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 14、攻略型 0%） |
| 224 | WendyQuest | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 0） |
| 225 | Total Blade: Mythology | 0 | — | — | — | — | ❌ 放弃（需求门禁：可归因 3） |
| 226 | WORKS: Motorsport Factory | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 0，撞真实车队） |
| 227 | PHUY | 0 | — | — | — | — | ❌ 放弃（需求门禁：可归因 ≈3） |
| 228 | Wielders of the Essence | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 14、攻略型 0%） |
| 229 | Camping Resort Simulator | 0 | — | — | — | — | ❌ 放弃（需求门禁：有效词 0） |

**可建 2 个（均 16 分）：PIT OF GOBLIN / Silica。** 无竞争硬否决；17 个需求门禁。

**排队建议**：

| 顺序 | 候选 | 分 | 发售 | 理由 |
|:--:|---|:--:|---|---|
| 1 | **Silica** | 16 | 2026-11-03 1.0（D+1） | 可归因词 ≈52、内容 5（≥30 页）、1.0 当天开窗；竞争只有 1 家 Fandom + 1 个停更官网，Fandom 缺 tier list / codes，中文 BWIKI 停更近 2 年、日文空白 → 差异化空间明确 |
| 2 | **PIT OF GOBLIN** | 16 | 2026-11-03 1.0（D+1） | SERP 与域名实测**零专门站**，抢词窗口最干净；但内容只够 12–19 页、攻略型词仅 22.6%，按 5–8 页小站做，不投大成本 |

---

## 三、逐候选

### 3.1 #213 PIT OF GOBLIN — ✅ 可建（16，压线）

**基本信息**：`appid 3253530`；1.0 2026-11-03（EA 自 2024-12-17，EA 期间 20+ 次更新）；$4.19；949 条 / 84% Very Positive（English 口径）；1–6 人在线 Co-op（1.0 扩到 6 人 + crossplay）；Friendly Foe（瑞典 4 人团队）/ Bright Gambit；Xbox Game Pass 首日；官方称销量 20 万+。类型：第一人称 Co-op 恐怖 / 拾荒撤离，地精下地牢搜食物喂「King Queen」。

**硬门槛**：可写性满足。1.0 新增 2 个生态区（Undergrowth / Great Library）+ 法术书系统；已有 4 类地牢（crypts / caverns / mines / ruins）、敌人（骷髅、Hunter 等）、陷阱（毒气蘑菇、坠落陷阱）、商店经济（14 金币起、火把 22 / 钥匙 26）、武器（重武器硬直）、食物三重用途（吃 / 扔 / 卖）、43 个成就、Boss 式「喂食计量表」。**但实体数量偏少、单价 $4.19，独立页上限约 12–19。**

**需求 3**（`pitofgoblin.md`）：有效词 **31**（原始 117 / 去重 90 / 噪声率 65.6% / 锚定率 34.4%）。
- 词数落在 25–39 档 → 基准 3；
- 攻略型 7/31 = **22.6% < 30%** → 触发「发售日陷阱」，**封顶 3**（与基准同值，不额外降分）；
- 页型构成：Guide/Beginner 4、FAQs（steam/xbox/price/release/crossplay）15、Boss/Characters 1、Co-op 2、Other 11 —— **只有 Guide 与 FAQ 两类各 ≥3 词，Boss/Co-op 不足 3**，严格读法下 §2.2 的「≥3 类页型各 ≥3 词」不成立；
- ⚠️ **口径缺口留档**：严格读法可判 2（→ 硬否决），宽松读法按词数桶判 3。本报告取 **3**，与 2026-10-26 #63（34 词、攻略型 11.8%）的先例一致；请主 Agent 复核此边界。
- 第二来源：Steam 949 条评测 + 20 万销量 + Game Pass，不是单源，不触发单源封顶。

**竞争 5（P = 0）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `PIT OF GOBLIN game wiki` | gamerant.com（DB 页）/ digitalfoundry.net / dl.3dmgame.com / pcgamingwiki.com ×2 / thexboxhub.com / xbox.com / deals.razer.com / vorythic.com / steamdb.info | 全为非专门：大站 DB / 商店 / 技术 wiki（PCGamingWiki 按规则不计） |
| 2 | `PIT OF GOBLIN game guide` | steamcommunity.com ×3 / itch.io / dl.3dmgame.com / player.gg / spiderwebforums（他游）/ checkmydeck / weloveit.io / thexboxhub.com | 社区帖、聚合站；无专门攻略站 |
| 3 | `PIT OF GOBLIN codes` | trainersbase.com / wemod.com / keymailer.co / megagames.com / cheats.co / gamebuff.cn / wikidata.org / gamenub.ir / slopranks.com / gaaming.net | 修改器/作弊站（多游戏单页），非 codes 攻略站；游戏本身无兑换码 |
| 4 | `PIT OF GOBLIN 攻略` | playa-games.helpshift.com（他游）/ youyinli.com / steamcommunity / 3g.ali213.net / block-story.fandom.com（他游）/ truetrophies.com ×2 / ku.gamersky.com | 中文下载/门户/奖杯站，无中文攻略站 |
| 5 | `PIT OF GOBLIN wiki 中文 游戏` | gamersky / 3dmgame / xbox.com zh-CN / youyinli ×2 / aaaplayer.com / xdgameu.com / indiegame.com / steamcommunity / lxgame.cc | 下载站/资讯站，无中文 wiki |
| 6 | `PIT OF GOBLIN 攻略 ゲーム` | egameinsider.com / youyinli / steamcommunity / 3g.ali213.net / gamersky / 3dmgame / truetrophies | 日文仅 1 篇预览，无日文攻略站 |

逐条 URL 见 §3.1.1。

**域名探测（§3.3 强制）**：

| 域名 | HTTP | 结果 | 判定 |
|---|---:|---|---|
| `pitofgoblin.wiki` | — | NXDOMAIN | 不计 |
| `pitofgoblin.wiki.gg` | 401 | wiki.gg 未认领 | 不计 |
| `pitofgoblinguide.com` | — | NXDOMAIN | 不计 |
| `pitofgoblinwiki.com` | — | NXDOMAIN | 不计 |
| `pitofgoblin.guide` | — | NXDOMAIN | 不计 |
| `pitofgoblin.game` | — | NXDOMAIN | 不计 |
| `pitofgoblingame.com` | — | NXDOMAIN | 不计 |
| `pitofgoblin.fandom.com` | 解析不可靠 | WebSearch 无索引页；唯一 wiki 形态是 PCGamingWiki stub | 不计 |

`T=0`、`t=0` → **P = 0 → 竞争 5**。SERP 与域名实测双向一致：1.0 上线 D+1 仍无任何专门站，属本项目少见的最干净窗口。

**内容 3**：可核验页数 12–19、≥3 类（新手/核心机制/敌人/经济/成就/联机）。来源：Steam 商店页、1.0 更新公告、truetrophies 43 奖杯、Steam 评测与指南。**上不到 20–29（4 分档）**：敌人/食物/武器缺少成体系的官方或社区 wiki 可逐条核验，`wikidata` 只有条目、GameRant 只有 DB 页。中/日文攻略明显空缺，但页数不足 20，按 §2.4 不额外 +1（多语言只换语言、不增加页数）。

**生命周期 5（Trends 四项同段）**：1.0 于 **2026-11-03** 发售（D+1），EA 两年、20+ 次更新、20 万销量、Game Pass 首日 → 「已发售 ≤8 周」→ 5。
① 曲线形状 **未见**；② 28 天方向 **未见**；③ 对比基准词 `minecraft codes`（codes 查询）/ `palworld wiki`（wiki 查询）；④ 取不到原因 **未取（Trends API 4 次 HTTP 400，缺有效会话 cookie）**。
> 未用 CCU 冒充 Trends：SteamCharts 当前 179 / 24h 峰 190 / 历史峰 1,867 仅作发售窗口的旁证。

**成本**：域名 0（`*.vercel.app`）/ 托管 0（Vercel Hobby）/ token `[待确认]`（建站后回填）/ 人工 `[待确认]`（目标 ≤6h）。回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，**组合回本**）。示例（非台账值）：若人工折算 ¥300≈$42、token 忽略 → RPM $5 需 ≈8,400 PV、RPM $1 需 ≈42,000 PV。

**结论：需求 3 / 竞争 5 / 内容 3 / 生命周期 5 = 16 → 无硬否决 → ≥14 → 可建。** 建议按 5–8 页小站做（新手/喂食机制/敌人/陷阱/经济/crossplay/成就），不做 20 页。**边界提示**：若主 Agent 采用「页型覆盖不足 → 需求 2」的严格读法，则触发硬否决；本报告取宽松读法，理由是有效词 31 不属「20–24 刚过线」区间。

#### 3.1.1 PIT OF GOBLIN — 6 条查询逐条 URL（前 10）

| # | 查询 | 域名 | URL |
|---|---|---|---|
| 1 | game wiki | gamerant.com | https://gamerant.com/db/video-game/pit-of-goblin/ |
| 1 | | digitalfoundry.net | https://www.digitalfoundry.net/games/xbox-series-x/pit_of_goblin |
| 1 | | dl.3dmgame.com | https://dl.3dmgame.com/pc/149140.html |
| 1 | | pcgamingwiki.com | https://www.pcgamingwiki.com/wiki/PIT_OF_GOBLIN |
| 1 | | pcgamingwiki.com | https://www.pcgamingwiki.com/w/index.php?title=PIT_OF_GOBLIN&diff=1768570 |
| 1 | | thexboxhub.com | https://www.thexboxhub.com/pit-of-goblin-is-a-grubby-new-game-pass-adventure-best-played-with-friends/ |
| 1 | | xbox.com | https://www.xbox.com/en-US/games/store/PIT-OF-GOBLIN/9MW4MFG0192L |
| 1 | | deals.razer.com | https://deals.razer.com/games/pit-of-goblin |
| 1 | | vorythic.com | https://vorythic.com/games/5449/pit-of-goblin |
| 1 | | steamdb.info | https://steamdb.info/app/3253530/history/ |
| 2 | game guide | steamcommunity.com | https://steamcommunity.com/profiles/76561198165387177/recommended/3253530/ |
| 2 | | itch.io | https://itch.io/post/14937484 |
| 2 | | dl.3dmgame.com | https://dl.3dmgame.com/pc/149140.html |
| 2 | | player.gg | https://player.gg/explore/games/321166-pit-of-goblin |
| 2 | | spiderwebforums.ipbhost.com | https://spiderwebforums.ipbhost.com/topic/24555-key-3-goblin-pits/ |
| 2 | | checkmydeck.ofdgn.com | https://checkmydeck.ofdgn.com/users/76561198045975804/apps/3253530 |
| 2 | | weloveit.io | https://weloveit.io/game/3253530/ |
| 2 | | thexboxhub.com | https://www.thexboxhub.com/pit-of-goblin-is-a-grubby-new-game-pass-adventure-best-played-with-friends/ |
| 3 | codes | trainersbase.com | https://trainersbase.com/en/other/pit_of_goblin/pit_of_goblin_trainer/ |
| 3 | | wemod.com | https://www.wemod.com/de/cheats/pit-of-goblin-trainers |
| 3 | | keymailer.co | https://www.keymailer.co/g/games/a02de253 |
| 3 | | megagames.com | https://megagames.com/es/trainers/pit-of-goblin-4-trainer-mafioznik |
| 3 | | cheats.co | https://www.cheats.co/de/game/pit-of-goblin |
| 3 | | gamebuff.cn | https://gamebuff.cn/it/game/standard/pit-of-goblin.html |
| 3 | | wikidata.org | https://www.wikidata.org/wiki/Q135063598 |
| 3 | | gamenub.ir | https://gamenub.ir/tag/pit-of-goblin/ |
| 3 | | slopranks.com | https://slopranks.com/game/pit-of-goblin |
| 3 | | gaaming.net | https://gaaming.net/subsequent-week-on-xbox-new-video-games-for-november-2-to-six/ |
| 4 | 攻略 | playa-games.helpshift.com | https://playa-games.helpshift.com/hc/en/4-shakes-fidget-1653988985/faq/182-goblin-pit-1664379319/ |
| 4 | | youyinli.com | https://www.youyinli.com/game/17_11649/ |
| 4 | | 3g.ali213.net | https://3g.ali213.net/down/pitofgoblin.html |
| 4 | | block-story.fandom.com | https://block-story.fandom.com/wiki/Goblin_Fire_Pit |
| 4 | | truetrophies.com | https://www.truetrophies.com/game/PIT-OF-GOBLIN/trophies |
| 4 | | ku.gamersky.com | https://ku.gamersky.com/2024/pit-of-goblin/ |
| 5 | wiki 中文 | ku.gamersky.com | https://ku.gamersky.com/2024/pit-of-goblin/ |
| 5 | | dl.3dmgame.com | https://dl.3dmgame.com/pc/149140.html |
| 5 | | xbox.com | https://www.xbox.com/zh-CN/games/store/pit-of-goblin/9mw4mfg0192l |
| 5 | | youyinli.com | https://www.youyinli.com/game/17_11649/ |
| 5 | | aaaplayer.com | https://www.aaaplayer.com/23114.html |
| 5 | | youyinli.com | https://www.youyinli.com/game/19_13563/ |
| 5 | | xdgameu.com | https://xdgameu.com/dnyx/207.html |
| 5 | | indiegame.com | https://indiegame.com/zh/archives/35835 |
| 5 | | lxgame.cc | https://www.lxgame.cc/13307.html |
| 6 | 攻略 ゲーム | egameinsider.com | https://egameinsider.com/p/e1aybm1e1234/ |
| 6 | | youyinli.com | https://www.youyinli.com/game/17_11649/ |
| 6 | | steamcommunity.com | https://steamcommunity.com/profiles/76561198165387177/recommended/3253530/?l=japanese |
| 6 | | 3g.ali213.net | https://3g.ali213.net/down/pitofgoblin.html |
| 6 | | ku.gamersky.com | https://ku.gamersky.com/2024/pit-of-goblin/ |
| 6 | | dl.3dmgame.com | https://dl.3dmgame.com/pc/149140.html |
| 6 | | truetrophies.com | https://www.truetrophies.com/game/PIT-OF-GOBLIN/trophies |

---

### 3.2 #230 Silica — ✅ 可建（16）

**基本信息**：`appid 1494420`；**1.0 于 2026-11-03**（EA 自 2023-05-03，EA 3 年半）；$24.99；3,627 条 / 76% Mostly Positive（English 口径，近 30 天 68%）；1–4 人 Co-op；Martin "Dram" Melichárek 开发 / Bohemia Interactive 发行；RTS + FPS 混合，沙漠行星 Baltarus，三方（Sol / Centauri / Aliens）争 Balterium。1.0 新增 Centauri 单人战役、1v1 匹配、Steam Workshop 支持。

**硬门槛**：可写性充足且可核验。3 阵营、人类 2 阵营各 5 步兵职业（共 10）、11 辆载具、8 种异形生物、13+ 建筑/防御、5 种模式（Strategy / Prospector / Arena / Siege / Sandbox）、6 张地图、科技 Mark I–V；V0.9 一次性加 21 个单位 + 13 个建筑。来源：官网 news（humanunits / alienunits / gamemodes / update_09）、Fandom 114 篇、Wikipedia、Shockbyte 指南、Steam 商店页。

**需求 3**（`silica.md`，**必须用可归因词，不用 168**）：
- 脚本 168 条里，硅材料/化工（silica gel / sand / price per ton）、OSHA/MSHA 粉尘、Pax Silica（菲律宾项目）、SAO 角色 Silica 等噪声占大头；人工逐条复核 **可归因 ≈52 条**（game / gameplay / steam charts / crossplay / co-op / how to play / aliens / factions / units / trainer / mods / bohemia / 1.0 release date / console commands 等）；
- 52 落在 40–59 档 → 基准 4；
- 攻略型 ≈12/52 ≈ **23% < 30%** → 「发售日陷阱」**封顶 3**；
- 第二来源：Steam 3,627 条评测 + SteamCharts 275 CCU，不是单源；
- ⚠️ **品牌锚定率 ≈25% < 30%**（§四「污染」阈值）。可归因词真实存在（52 ≥ 20），但 `Silica` 是通用词，全站标题/URL **MUST** 带 `game` / `RTS` / `Bohemia` 限定，否则意图会跑向材料/健康内容。这是本候选最大的结构风险，也是需求只给 3 的原因之一。

**竞争 3（P = 1.5）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `"Silica" Bohemia game wiki RTS FPS` | bohemia.net ×2 / support.bohemia.net / en.wikipedia.org / rockpapershotgun.com / steamdb.info ×2 / gematsu.com / launchbox-app.com | 官方+百科+媒体，无攻略站 |
| 2 | `"Silica" game guide tips aliens factions` | steamcommunity.com ×2 / **silicagame.com**（gamemodes、alienunits）/ **silica.fandom.com**（Game_modes、Aliens）/ shockbyte.com / cheatbook.de / ggmania.com | **Fandom 厚站 + 官网**；其余为单篇/作弊站 |
| 3 | `"Silica" game codes redeem` | plitch.com ×2 / gamepp.fhyx.hk / m.fhyx.hk / dlcompare.com / rykoszet.info / apocanow.es / sector.sk / cz.ign.com / store.steampowered.com | 修改器/卖 key/媒体；**游戏无兑换码** |
| 4 | `Silica 游戏 攻略 RTS` | bohemia.net ×2 / silicagame.com / shockbyte.com / **3g.ali213.net/gl/z/81537**（攻略专辑）/ silica.fandom.com / gl.ali213.net / wikipedia / 18183 / games.tiscali.cz | 中文只有游侠网攻略专辑（1 家门户 hub），无中文专门站 |
| 5 | `Silica 游戏 wiki 中文` | **wiki.biligame.com/silica**（64 页）/ bilibili.com / gamelode.vercel.app / 18183 / gl.ali213.net / xiaohongshu.com / brvinc.com / gamesauce.cn | **中文 BWIKI 存在但停更**（首页最后编辑 2024-09-12） |
| 6 | `Silica 攻略 ゲーム RTS` | bohemia.net ×2 / shockbyte.com / wikipedia / silicagame.com/news/welcome / gl.ali213.net / games.tiscali.cz / 3g.ali213.net / bohemia.net blog | **日文完全空白**（仅媒体稿与英文页） |

> 说明：固定模板 `{Game} wiki` / `{Game} guide` 对 `Silica` 会返回硅材料/OSHA 结果（意图错位），因此 6 条均加游戏限定词；这是 §2.3「意图错位不计」的直接应用，不是跳过查询。

**域名探测（§3.3 强制）**：

| 域名 | HTTP | 规模 / lastmod | 判定 |
|---|---:|---|---|
| `silica.wiki` | — | NXDOMAIN | 不计 |
| `silica.wiki.gg` | 401 | wiki.gg 未认领 | 不计 |
| `silicaguide.com` | — | NXDOMAIN | 不计 |
| `silicawiki.com` | — | NXDOMAIN | 不计 |
| `silica.guide` | — | NXDOMAIN | 不计 |
| `silica.game` | — | NXDOMAIN | 不计 |
| `silicagame.com` | 200 | 官网：sitemap 8 条，`lastmod 2026-05-18`（>8 周）；有 gamemodes / alienunits 等 news | **薄（t）** |
| `silica.fandom.com` | 200（SERP 可见） | ≈114 篇、1,618 次编辑；单位/建筑/武器/阵营等 ≥3 类；数据库型站按规模判 | **厚（T）** |
| `wiki.biligame.com/silica` | 200 | 64 页，首页最后编辑 2024-09-12；中文 → 不计入英文 `P` | 不计（记生态成熟度） |

`T=1`、`t=1` → **P = 1.5 → 竞争 3**（1 家厚站 + 1 个停更官网）。
> 判断依据：Fandom 无 `lastmod`，按 §3.3「URL ≥20 且 ≥3 类页面 → 厚」；官网虽 200 但 sitemap 仅 8 条且 5 个多月未更新 → 薄。

**内容 5**：≥30 可写独立页、≥5 类各 ≥5 条实体 —— 人类步兵 10（Sol 5 + Centauri 5）、载具 11、异形 8、建筑/防御 13+、地图 6、模式 5、科技 Mark I–V、经济/指挥/新手/联机。可核验来源见硬门槛。中/日文：中文有 64 页 BWIKI 但停更近 2 年、日文空白 → 有空间，但内容已按 5 分封顶，不再 +1。

**生命周期 5（Trends 四项同段）**：1.0 于 **2026-11-03** 发售（D+1）→ 「已发售 ≤8 周」→ 5。旁证：SteamCharts 当前 275 / 24h 峰 278 / 历史峰 1,421，1.0 当天在线明显高于 2026 年 10 月均值（≈18）。
① 曲线形状 **未见**；② 28 天方向 **未见**；③ 对比基准词 `minecraft codes`（codes 查询）/ `palworld wiki`（wiki 查询）；④ 取不到原因 **未取（Trends API 4 次 HTTP 400，缺有效会话 cookie）**。

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）。回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，**组合回本**）。示例（非台账值）：人工折算 ¥300≈$42 → RPM $5 需 ≈8,400 PV、RPM $1 需 ≈42,000 PV。**内容 5 意味着首批页数多、token 成本高于 PIT OF GOBLIN，回本 PV 需按实测回填后重算。**

**结论：需求 3 / 竞争 3 / 内容 5 / 生命周期 5 = 16 → 无硬否决 → ≥14 → 可建。** 差异化必须落在 Fandom 的缺口：tier list / 兵种强度、1.0 战役与 1v1 匹配、Workshop、中文补全（BWIKI 已停更）、日文空位。品牌词污染要求全站标题带 `Silica game` / `Silica RTS`。

#### 3.2.1 Silica — 6 条查询逐条 URL（前 10）

| # | 查询 | 域名 | URL |
|---|---|---|---|
| 1 | Bohemia game wiki | bohemia.net | https://www.bohemia.net/en/support/silica/uncategorized |
| 1 | | support.bohemia.net | https://support.bohemia.net/silica/uncategorized?project=Arma3&display=y |
| 1 | | bohemia.net | https://www.bohemia.net/cs/support/silica |
| 1 | | en.wikipedia.org | https://en.wikipedia.org/wiki/Silica_(video_game) |
| 1 | | rockpapershotgun.com | https://www.rockpapershotgun.com/silica-an-fps-and-rts-hybrid-that-mixes-a-smidge-of-dune-and-helldivers-together-has-left-early-access-and-entered-10 |
| 1 | | steamdb.info | https://steamdb.info/app/1494420/info/ |
| 1 | | gematsu.com | https://www.gematsu.com/games/silica |
| 1 | | launchbox-app.com | https://gamesdb.launchbox-app.com/games/details/385392-silica |
| 1 | | steamdb.info | https://steamdb.info/app/1494420/linked/ |
| 2 | game guide tips | silicagame.com | https://silicagame.com/news/gamemodes |
| 2 | | silicagame.com | https://silicagame.com/news/alienunits |
| 2 | | silica.fandom.com | https://silica.fandom.com/wiki/Game_modes |
| 2 | | silica.fandom.com | https://silica.fandom.com/wiki/Aliens |
| 2 | | shockbyte.com | https://shockbyte.com/tr/blog/silica-beginners-guide-commander-or-infantry |
| 2 | | steamcommunity.com | https://steamcommunity.com/app/1494420/discussions/0/596286289747330620 |
| 2 | | cheatbook.de | https://www.cheatbook.de/files/silica.htm |
| 2 | | ggmania.com | https://ggmania.com/cheatprint.php3?cheat=27529 |
| 2 | | steamcommunity.com | https://steamcommunity.com/app/1494420/discussions/0/4766585021986079119 |
| 3 | codes redeem | plitch.com | https://www.plitch.com/pl/games/silica-4090 |
| 3 | | plitch.com | https://www.plitch.com/pt/games/silica-4090 |
| 3 | | gamepp.fhyx.hk | https://gamepp.fhyx.hk/item/10264.html |
| 3 | | m.fhyx.hk | https://m.fhyx.hk/item/10264.html |
| 3 | | dlcompare.com | https://www.dlcompare.com/games/100018941/buy-silica-steam-key |
| 3 | | rykoszet.info | https://rykoszet.info/2023/11/04/silica-recenzja-i-konkurs/ |
| 3 | | apocanow.es | https://www.apocanow.es/trainers/1713/silica |
| 3 | | sector.sk | https://www.sector.sk/novinka/333932/sci-fi-titul-silica-od-bohemia-interactive-vysiel-v-plnej-verzii.htm |
| 3 | | cz.ign.com | https://cz.ign.com/silica/27275/silica-oficialne-opousti-predbezny-pristup-a-prinasi-novou-kampan |
| 3 | | store.steampowered.com | https://store.steampowered.com/oldnews/ |
| 4 | 攻略 RTS | 3g.ali213.net | https://3g.ali213.net/gl/z/81537/ |
| 4 | | gl.ali213.net | https://gl.ali213.net/html/2024-4/1386353_2.html |
| 4 | | silicagame.com | https://silicagame.com/news/gamemodes |
| 4 | | shockbyte.com | https://shockbyte.com/tr/blog/silica-beginners-guide-commander-or-infantry |
| 4 | | silica.fandom.com | https://silica.fandom.com/wiki/Game_modes |
| 4 | | bohemia.net | https://www.bohemia.net/en/support/silica/uncategorized |
| 4 | | en.wikipedia.org | https://en.wikipedia.org/wiki/Silica_(video_game) |
| 4 | | m.18183.com | https://m.18183.com/xiazai/yx_403738.html |
| 4 | | games.tiscali.cz | https://games.tiscali.cz/novinky/vychazi-netradicni-kombinace-strilecky-a-strategie-silica-798616 |
| 5 | wiki 中文 | wiki.biligame.com | https://wiki.biligame.com/silica/ |
| 5 | | bilibili.com | https://www.bilibili.com/opus/794658401295532083 |
| 5 | | gamelode.vercel.app | https://gamelode.vercel.app/post/747998b2-8bd9-49a6-8a34-72c0624a2dc9 |
| 5 | | m.18183.com | https://m.18183.com/xiazai/yx_403983.html |
| 5 | | gl.ali213.net | https://gl.ali213.net/html/2024-4/1386353_2.html |
| 5 | | xiaohongshu.com | https://www.xiaohongshu.com/discovery/item/642ff2a10000000007038ff2 |
| 5 | | brvinc.com | https://www.brvinc.com/gl/html/1386353.html |
| 5 | | gamesauce.cn | https://gamesauce.cn/games/48069 |
| 6 | 攻略 ゲーム | bohemia.net | https://www.bohemia.net/en/blog/silica-out-now |
| 6 | | support.bohemia.net | https://support.bohemia.net/silica/uncategorized?project=Arma3&display=y |
| 6 | | shockbyte.com | https://shockbyte.com/tr/blog/silica-beginners-guide-commander-or-infantry |
| 6 | | en.wikipedia.org | https://en.wikipedia.org/wiki/Silica_(video_game) |
| 6 | | silicagame.com | https://silicagame.com/news/welcome |
| 6 | | gl.ali213.net | https://gl.ali213.net/html/2024-4/1386353_2.html |
| 6 | | games.tiscali.cz | https://games.tiscali.cz/novinky/vychazi-netradicni-kombinace-strilecky-a-strategie-silica-798616 |
| 6 | | 3g.ali213.net | https://3g.ali213.net/gl/z/81537/ |

---

## 四、需求门禁淘汰（17 个）

> 规则：有效词 <20 → §2.2 记 0 分、§2.6 硬否决，不进四维评分。锚定率/可归因词以 `keyword-results/{slug}.md` 头部人工复核口径为准（脚本数字受撞名虚抬的，已单列）。

| # | 游戏 | 脚本有效词 | 人工可归因 | 淘汰原因 | 复采建议 |
|---|---|:--:|:--:|---|---|
| 212 | Dungeon Rampage Remastered | 10 | 10 | 有效词 <20（首轮全名 0，按别名 `Dungeon Rampage` 复采仅 10；攻略型 0%） | 2026-11-10（D+7）复采，别名 `Dungeon Rampage` 与全名分开统计 |
| 214 | Dead Sector | 11 | ≈2 | 锚定率 10.1%，其余为数据中心/安全词；可归因 2 | 2026-11-10（D+7）用 `Dead Sector game` / `Dead Sector data center` 复采 |
| 215 | Final Depth | 18 | 0 | 18 条全为 NFL / Melvor / 牙科撞名 | 2026-11-10 换 `Final Depth roguelike` 复采；仍 <20 则关闭 |
| 216 | Outposters | 0 | 0 | 有效词 0（dig 失败后重跑一次，结果一致） | 2026-11-10 复采；0 词则关闭 |
| 217 | RIFTFALL | 7 | ≈3 | 锚定率 7.9%，攻略型 0% | 2026-11-10 用 `RIFTFALL game` 复采 |
| 218 | Moonshiner Simulator | 13 | 13 | 锚定率 27.1%、攻略型 23.1%，仍 <20 | 2026-11-10（D+7）复采 |
| 219 | Project Afterfall | 0 | 0 | 锚定率 0% | 2026-11-10 用 `Project Afterfall RPG` 复采 |
| 220 | DelveWright | 0 | 0 | 建议词被 Deliveright 物流公司占据 | 发售日确定后 +7 天复采（当前 `[待确认]`） |
| 221 | Fathom Reach | 2 | 2 | 锚定率 6.9%，攻略型 0% | 发售日冲突解除后 +7 天复采 |
| 222 | Pathos | 149（脚本） | 0 | 149 条全为 Pathos: Nethack Codex / 修辞学 / 音频品牌 | 发售日确定后用 `Pathos game co-op` 复采；仍 0 则关闭 |
| 223 | Drawquarium | 14 | 14 | 锚定率 13.1%、攻略型 0%，<20 | 2026-11-20（发售 11-13 后 D+7）复采 |
| 224 | WendyQuest | 0 | 0 | 有效词 0；Wendy's 品牌联动，游戏侧搜索未起 | 2026-11-11（发售 11-04 后 D+7）复采 |
| 225 | Total Blade: Mythology | 6 | 3 | 锚定率 13.6%，可归因 3 | 2026-11-11（发售 11-04 后 D+7）用 `Total Blade Mythology game` 复采 |
| 226 | WORKS: Motorsport Factory | 0 | 0 | 与 Works Motorsports 真实车队撞名，锚定率 0% | 2026-11-12（发售 11-05 后 D+7）用 `WORKS Motorsport Factory game` 复采 |
| 227 | PHUY | 6 | ≈3 | 锚定率 2.7%，可归因 3 | 2026-11-12（发售 11-05 后 D+7）复采 |
| 228 | Wielders of the Essence | 14 | 14 | 锚定率 22.9%、攻略型 0%，<20 | 2026-11-12（发售 11-05 后 D+7）复采 |
| 229 | Camping Resort Simulator | 0 | 0 | 锚定率 0% | 2026-11-11（发售 11-04 后 D+7）复采 |

> 以上 17 个一律 `放弃`（需求门禁），但保留复采路径；复采需有效词 ≥20 才重新进评分。**MUST NOT** 因「三语零 wiki」翻案——需求门禁优先于竞争空位。

---

## 五、Trends 记录（MUST，§2.5.1）

| 候选 | ① 曲线形状 | ② 28 天方向 | ③ 对比基准词 | ④ 取不到原因 |
|---|---|---|---|---|
| #213 PIT OF GOBLIN | 未见 | 未见 | `minecraft codes` / `palworld wiki` | 未取（API HTTP 400，缺有效会话 cookie） |
| #230 Silica | 未见 | 未见 | `minecraft codes` / `palworld wiki` | 未取（API HTTP 400，缺有效会话 cookie） |

执行记录：`trends.google.com/trends/api/explore` 对 `Silica codes`、`PIT OF GOBLIN codes` 各请求 2 次（共 4 次），全部 HTTP 400；未取得 timelineData。按规则**当前不封顶**，写出「未见 + 原因」即算已记录，**未编造曲线或方向**。上一轮（2026-11-03）同类请求为 429，说明本机可达但无有效会话，不能作为数据缺失之外的解读。

---

## 六、成本与回本口径

| 项 | 口径 | 当前值 |
|---|---|---|
| 域名 | `*.vercel.app` | 0 元 |
| 托管 | Vercel Hobby | 0 元（注意 100 次部署/UTC 日上限） |
| 内容生成 | token | `[待确认]`，建站后回填 |
| 人工 | 建站 + 验收 | `[待确认]`，目标 ≤6 小时/站，实测回填 |
| 合计 | — | **实测回填，不预估** |

```
回本 PV = 总成本 ÷ (RPM / 1000)
RPM = $1–5 / 千次页面浏览（第三方公开基准，检索日期 2026-08，非承诺）
口径 = 组合回本（多站里少数站覆盖整体成本），不是单站必须回本
```

示例（**非台账值**，仅说明量级）：若人工 6h 折算 ¥300≈$42、token 忽略 —— RPM $5 需 ≈8,400 PV，RPM $1 需 ≈42,000 PV。Silica 首批页数多（内容 5），token 高于 PIT OF GOBLIN，回本 PV 应待实测后重算。

---

## 七、建站建议（交主 Agent 决策）

1. **Silica 优先**，1.0 窗口 D+1，内容 5、可归因词 ≈52。首批页型建议：tier list（Fandom 缺）/ 三方阵营与单位 / 指挥官经济 / 1.0 战役与 1v1 / crossplay 与联机 FAQ / 新手。标题 MUST 带 `Silica game` 或 `Silica RTS`。
2. **PIT OF GOBLIN 次之**，零竞争窗口最干净，但按 **5–8 页小站**做，不投 20 页：新手与喂食机制 / 敌人与陷阱 / 经济与商店 / crossplay 与 6 人联机 / 43 成就。
3. 两个都是 1.0 D+1，**窗口以天计**；如需排队，Silica 在前。若今日建站名额只够 1 个，选 Silica（需求基数与内容上限更高）。
4. 两个候选均需在 D+30 过事后闸（PV30 <50 → 标 `观察`，不扩词）。

## 八、风险与待确认

- **PIT OF GOBLIN 需求边界**：31 词但只有 Guide/FAQ 两类各 ≥3 词，§2.2 三分档的页型附加条件不成立。本报告取 3（宽松读法），若主 Agent 取严格读法（2）则触发硬否决。已在 §3.1 留档。
- **Silica 品牌污染**：真实锚定率 ≈25% <30%，`Silica` 单词 SERP 被硅材料/OSHA/SAO 占据。必须靠 `game` / `RTS` 限定做长尾；若首批页面排名跑向材料意图，D+30 前应停止扩词。
- **Silica 评测量口径冲突**：候选池一手复核 3,627 条 / 76%（English），第三方快照有 4,850–4,950 条 / 76–77% 的口径；不影响 76% 结论，但绝对数按一手为准。
- **Trends 全缺**：两项均为「未见」，生命周期 5 的依据是 1.0 发售日 + CCU + 评测，不是 Trends 曲线；2026-11-30 复盘时按 §2.5.1 验证设计回看。
- **Fandom 厚度判断**：`silica.fandom.com` 无 `lastmod`，按 §3.3 数据库型站规则（≥20 URL + ≥3 类页面）判厚；若实际停更 >8 周，应降为薄（P=1.0 → 竞争 4，总分 17），不改变可建结论。

---

## 五、主 Agent 裁决 — PIT OF GOBLIN 需求边界（2026-11-05）

分析员在 §3.1 留了口径缺口：「需求 3」依赖两个条件 —— 有效词 25–39 **且** ≥3 类页型各 ≥3 词。本候选有效词 31 满足前件，但页型分布为 Guide/Beginner 4、Info/发售平台 13、Other 11、Co-op 2、Boss/Characters 1，**只有 2 类 ≥3 词**，后件不成立。

**裁决：需求按严格读法记 2 → 触发 §2.6 硬否决（需求 ≤2），不建站。**

依据：
1. `docs/STRATEGY-选词与评分.md` §2.2 表格里，3 分档是「有效词 25–39」**与**「≥3 类页型各 ≥3 词」两个条件同时成立；后件不成立即不能取 3，按下一档取 2。
2. §2.6（2026-10-28）明确「内容扩展与生命周期不能补偿需求/竞争」—— 本候选的 5 分竞争与 5 分生命周期正是被声明为不可补偿的两维，不能用它们把需求 2 拉回可建。
3. 攻略型占比 22.6% < 30%（发售日陷阱），31 个有效词里 15 个是 release date / steam / xbox / price 这类信息词 —— 与 `tearsofmetal`（164 词、攻略型 10.4%）同型，上线后流量随发售窗口衰减。
4. 该结论与 2026-10-26 #63「34 词、攻略型 11.8% 取 3」的旧先例不同：旧先例早于 2026-10-28 的非补偿否决规则，不再沿用。

**后续动作**：`CANDIDATE-POOL.md` #213 结论改为 `放弃（需求门禁：严格读法 2，页型仅 2 类 ≥3 词）`；不排建站，不采词。若 2027-01 口径校准后放宽页型条件，可从池中复活重评。
