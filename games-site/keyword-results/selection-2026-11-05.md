# 选词分析报告 — 2026-11-05

> 岗位：候选分析员（`docs/agents/22` / `23`）
> 规则：`docs/STRATEGY-选词与评分.md`（§2.1 硬门槛 / §2.2 需求 / §2.3 竞争 `P = T + 0.5t` / §2.4 内容扩展 / §2.5 生命周期 + §2.5.1 Trends 四项 / §2.6 先硬否决再总分 / §3.2 六条固定查询 / §3.3 域名实测 / §6 成本）
> 任务编号：ANALYST-2026-11-05。范围：`CANDIDATE-POOL.md` 中 `#231`–`#257` 共 **27 个**，不触碰池内其他行。
> 数据日期：2026-11-05（对应美东 2026-11-04 下午轮）。上游：`keyword-results/discovery-2026-11-05.md`（侦察一手证据）。

## 一、方法与数据源

| 数据 | 来源 | 取法 |
|---|---|---|
| 发售日 / 评测数 / 好评率 / 价格 | Steam 商店页与 `appdetails`（侦察轮一手，2026-11-05 04:05–04:55 CST） | 直接引用 `discovery-2026-11-05.md` §1.1 / §三，未重抓、未估算 |
| 关键词 | `node scripts/harvest-keywords.mjs --game ... --slug ... --genre ... --write` | 5/5 成功、失败 0；锚定词带空格、`hl=en&gl=us`、先裸词。逐站报告 `keyword-results/{slug}.md` |
| SERP | 6 条固定查询（EN wiki / EN guide / EN codes / ZH 攻略 / ZH wiki / JA 攻略） | 本岗 WebSearch 直接执行（US 区）；品牌泛词（Worship / VOID/BREAKER / Horses）加游戏/开发商限定，见各节理由 |
| 域名实测 | `dig @1.1.1.1` 取 A 记录 + `curl --resolve` 探首页 / `sitemap.xml` / `robots.txt` | 每候选 6 个域名（`.wiki` / `.wiki.gg` / `guide.com` / `wiki.com` / `.guide` / `game.com`）；200 且读出内容的另记文章数 / 分类数 / 最后更新 |
| Trends | `trends.google.com/trends/api/explore`（US / `today 1-m` = 28 天） | **5 候选 × 2 查询（10/10）全部 HTTP 429**（缺有效会话 cookie），按「未见 + 429 限流」记录，未编造曲线 |
| 成本 | RPM $1–5 / 千次浏览（第三方基准，检索日期 2026-08，组合口径） | 回本 PV = 成本 ÷ (RPM/1000)；域名与托管当前均为 0 |

**硬门槛口径**：按任务指令，27 个先用已有 Steam 一手证据过门槛，只有 5 个（#231 / #232 / #233 / #241 / #242）走完整流程。
未发售（`coming_soon=true`、0 评测、价格 `[待确认]`）按「发售日陷阱」处理：需求信号不可测 → 直接判「放弃（需求不可判定/未发售）」，不跑 SERP、不编词数。
已发售但评测 0–2 条 → 无有效需求样本，判「放弃（需求不可判定）」；本轮无 Popular Upcoming / wishlist 类排名可作第二信号，无升级候选。

## 二、结论总表（27 个全覆盖）

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 / 理由 |
|---|---|:--:|:--:|:--:|:--:|:--:|---|
| **231** | **VOID/BREAKER** | **3** | **3** | **4** | **5** | **15** | ✅ **可建**（需求封顶 3 因攻略型仅 22.8%；竞争 P=2.0；内容 20–29 页；1.0 D+1） |
| **232** | **Lightyear Frontier** | **3–4** | **2** | **5** | **5** | **15–16** | ✅ **可建**（30–50% 缺口：取 3=15，取 4=16，见 §4.2） |
| 233 | Worship | 2 | 4 | 5 | 5 | 16 | ❌ 放弃（**需求 ≤2 硬否决**：203 词中可归因仅 ≈19，攻略型 ≤1） |
| 234 | Sushiamo | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、2 条评测、无第二需求信号） |
| 235 | Wardspire | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、0 条评测） |
| 236 | Souterrain | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、0 条评测） |
| 237 | Fjordal | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、1 条评测） |
| 238 | Lost Liminal | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、0 条评测） |
| 239 | Diskette Dungeon | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、2 条评测） |
| 240 | Greedy Little Kingdoms | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、0 条评测） |
| 241 | Snow Resort Simulator | 0 | 5 | 3 | 5 | — | ❌ 放弃（**需求门禁**：有效词 18 <20；锚定率 28.6% 已复核写法） |
| 242 | Horses of Hoofprint Bay | 2 | 4 | 3 | 5 | 14 | ❌ 放弃（**需求 ≤2 硬否决**：27 词中攻略型仅 4，页型仅 1 类） |
| 243 | Frontier Planetfall | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、0 条评测，EA 首发） |
| 244 | Wildixir | 0 | — | — | — | — | ❌ 放弃（需求不可判定：已发售、0 条评测） |
| 245 | The Curator | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：`coming_soon=true`、无 Popular Upcoming 排名） |
| 246 | The Smiling Flesh | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：`coming_soon=true`、无 Popular Upcoming 排名） |
| 247 | Oboro no Ichi | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 248 | Where the Seeds Fall | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`；今日美东发售，D+3 可复采） |
| 249 | Neo Junk City | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 250 | PITH | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 251 | It's About Pirates | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 252 | Farm & Feast | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 253 | The Winery | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`；今日美东发售，D+3 可复采） |
| 254 | Trafficity | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 255 | Tenebrarium | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 256 | Hillthorn | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |
| 257 | Slotbound | 0 | — | — | — | — | ❌ 放弃（需求不可判定/未发售：0 评测、价格 `[待确认]`） |

**分布：可建 2 / 低优先 0 / 放弃 25。**

## 三、硬门槛直接淘汰（22 个）

### 3.1 未发售（13 个：#245–#257）

依据：`appdetails` `coming_soon=true`、商店页 0 评测、价格 `[待确认]`（见 `discovery-2026-11-05.md` §三）。按「发售日陷阱」：没有实际搜索需求样本，Popular Upcoming 排名只证明愿望单曝光、不证明攻略需求（且 #245/#246 连排名也没有），无法给出可核验的需求依据 → 需求不可判定，直接 `放弃`。

| # | 游戏 | Popular Upcoming | 一手证据 | 结论 |
|---|---|:--:|---|---|
| 245 | The Curator | 无排名 | `coming_soon=true`；0 评测；价格 `[待确认]` | 放弃（需求不可判定/未发售） |
| 246 | The Smiling Flesh | 无排名 | `coming_soon=true`；0 评测；价格 `[待确认]` | 放弃（需求不可判定/未发售） |
| 247 | Oboro no Ichi | 第 48 位 | 未发售 2026-11-09；0 评测；EA | 放弃（需求不可判定/未发售） |
| 248 | Where the Seeds Fall | 第 73 位 | 未发售 2026-11-05；0 评测；Cygames 发行 | 放弃（需求不可判定/未发售）；**发售 D+3 可复采，Cygames IP 是唯一升级线索** |
| 249 | Neo Junk City | 第 78 位 | 未发售 2026-11-09；0 评测；demo 已上线 | 放弃（需求不可判定/未发售） |
| 250 | PITH | 第 76 位 | 未发售 2026-11-06；0 评测 | 放弃（需求不可判定/未发售） |
| 251 | It's About Pirates | 第 59 位 | 未发售 2026-11-06；0 评测 | 放弃（需求不可判定/未发售） |
| 252 | Farm & Feast | 第 61 位 | 未发售 2026-11-11；0 评测；EA | 放弃（需求不可判定/未发售） |
| 253 | The Winery | 第 65 位 | 未发售 2026-11-05；0 评测；EA；与旧 Winemaking Simulator 撞名 | 放弃（需求不可判定/未发售）；**发售 D+3 可复采** |
| 254 | Trafficity | 第 81 位 | 未发售 2026-11-16；0 评测 | 放弃（需求不可判定/未发售） |
| 255 | Tenebrarium | 第 92 位 | 未发售 2026-11-06；0 评测 | 放弃（需求不可判定/未发售） |
| 256 | Hillthorn | 第 91 位 | 未发售 2026-11-10；0 评测；Raw Fury 发行 | 放弃（需求不可判定/未发售） |
| 257 | Slotbound | 第 71 位 | 未发售 2026-11-09；0 评测 | 放弃（需求不可判定/未发售） |

> 升级判断：本轮没有「确凿的第二需求来源」。Popular Upcoming 第 48–92 位属中后段，且无 Trends（429）、无 wishlist 数字（Steam 不公开），不足以把任何一条升级进完整流程。复评条件统一为「发售后 D+3～D+7 出现 ≥300 条评测或可测 Suggest 词」。

### 3.2 已发售但评测 0–2 条（9 个：#234–#240 / #243 / #244）

依据：商店页 `No user reviews` 或 `N user reviews - Need more user reviews to generate a score`（一手）。上线数小时到 D+1，评测未积累 ≠ 需求差，但**当前没有任何可核验的需求样本**；本轮也无 Popular Upcoming / wishlist 排名可作第二信号 → 需求不可判定，判 `放弃`，留复采条件。

| # | 游戏 | 评测（一手） | 发售 | 结论 / 复采条件 |
|---|---|:--:|---|---|
| 234 | Sushiamo | 2 条（无评分） | 2026-11-04 | 放弃（需求不可判定）；D+7 评测 ≥100 或 Suggest ≥20 词再评；注意 `sushi` 泛词撞名 |
| 235 | Wardspire | 0 条 | 2026-11-04 | 放弃（需求不可判定）；D+7 复采 |
| 236 | Souterrain | 0 条 | 2026-11-04 | 放弃（需求不可判定）；D+7 复采 |
| 237 | Fjordal | 1 条（无评分） | 2026-11-04 | 放弃（需求不可判定）；D+7 复采 |
| 238 | Lost Liminal | 0 条 | 2026-11-04 | 放弃（需求不可判定）；复采前须清洗商店名前导空格 |
| 239 | Diskette Dungeon | 2 条（无评分） | 2026-11-04 | 放弃（需求不可判定）；D+7 复采 |
| 240 | Greedy Little Kingdoms | 0 条 | 2026-11-04 | 放弃（需求不可判定）；D+7 复采 |
| 243 | Frontier Planetfall | 0 条 | 2026-11-04（EA） | 放弃（需求不可判定）；EA 首发内容量未知，D+7 复采 |
| 244 | Wildixir | 0 条 | 2026-11-04 | 放弃（需求不可判定）；survivor-like 供给密集，D+7 复采 |

---

## 四、完整流程（5 个）

### 4.1 #231 VOID/BREAKER — ✅ 可建（15）

**基本信息**：`appid 2615540`；Stubby Games（单人开发 Daniel Stubbington）/ Playstack；1.0 2026-11-04（EA 自 2025-08-19）；$17.99；**2,046 条 / 93% Very Positive**（商店页 English 口径，一手）；近 30 天 41 条 / 92%；PC + PS5 + Xbox + Game Pass 首日；单机；子弹地狱 Roguelite FPS + 枪械 mod 网格。
来源：<https://store.steampowered.com/app/2615540/>

**硬门槛**：通过。可核验系统：5 个 Zone、≥5 个 Boss（Gravaxis / Voidbug / Blockmaw / Voidweaver）、15 张 schematics、mod 网格（invoker / repeater / resonator）、3 类成build、11 个成就、3 种货币（Void Coins / Voidium / Decryptors）。来源：howtovideogame、grindnstrat、gamerblurb（见竞争表 Q2）。

**需求（3 分）**：
- 脚本有效词 **89**（锚定率 70.1%、失败 0）；`keyword-results/voidbreaker.md`
- 人工去撞名：剔除 `void breaker minecraft` / `voidbreaker osrs` / `voidbreaker windbreaker` / `void breaker warframe` / `void breaker vs metal eden` / `void breaker book` / `void breaker doors` 等约 10 条 → **可归因 ≈79 条**
- 攻略型：Tier 4 + Best 1 + Boss/Characters 4 + Build 1 + Weapons 2 + How-to 2 + Guide 4 = **18 条 → 22.8% < 30%** → 按「发售日陷阱」**封顶 3**
- 页型覆盖（Tier 4 / Boss 4 / Guide 4 / Weapons 3，≥3 类各 ≥3）达标，但封顶后仍为 3
- 第三信号：2,046 条 / 93%（Steam，2026-11-05）→ 双源，不触发单源封顶

**竞争（3 分）**：6 条查询（品牌泛词 `void breaker`，加 `game` / 游戏名限定）：

| # | 查询 | 前 10 域名 — URL（WebSearch 返回原样） | 归类 |
|:--:|---|---|---|
| 1 | EN `"VOID/BREAKER" game wiki` | whatoplay.com — whatoplay.com/games/voidbreaker/ · miamiherald.com — miamiherald.com/entertainment/article317896582.html · gamewith.jp — gamewith.jp/gamedb/13539 · gematsu.com — gematsu.com/2026/10/void-breaker-launches-november-4 · sourceforge.net — sourceforge.net/app/void-breaker/ · in.ign.com — in.ign.com/voidbreaker · gamerant.com — gamerant.com/db/video-game/voidbreaker/ · ppe.pl — ppe.pl/gry/void-breaker/19191 · za.ign.com — za.ign.com/voidbreaker · steamdb.info — steamdb.info/app/2615540/info/ | 全部非专门（数据库 / 新闻 / 商店） |
| 2 | EN `"VOID/BREAKER" game guide` | steamcommunity.com ×2 · **howtovideogame.com** — /void-breaker-guides/、/void-breaker-best-build/、/void-breaker-first-boss/ · **grindnstrat.com** — /void-breaker-schematics-guide-data-miner/ · cheatbook.de — /files/voidbreaker.htm · game.dazepuzzle.com — /tag/void-breaker/ · **gamerblurb.com** — /articles/void/breaker-achievements-trophy-guide | **T=1**（howtovideogame：build/boss/指南聚合 ≥3 类）**t=2**（grindnstrat 1 类、gamerblurb 1 类） |
| 3 | EN `"VOID/BREAKER" codes` | plitch.com ×2 · wemod 社区 · fearlessrevolution.com — viewtopic.php?t=36173 · mmobase.de · fhyx.hk ×2 · plati.market · gamersbase.pro | 全部非专门（修改器 / 卖 key） |
| 4 | ZH `VOID/BREAKER 攻略` | 与 Q2 同一组结果（steamcommunity / howtovideogame / grindnstrat / cheatbook / gamerblurb），**0 个中文站** | 0 |
| 5 | ZH `VOID/BREAKER wiki 中文 游戏` | epicgames.com · store.playstation.com · sohu.com · mp.weixin.qq.com · laimao.net · youyinli.com · youxione.com · xbox.com · aaaplayer.com · indienova.com | 全部非专门（商店 / 下载 / 资讯） |
| 6 | JA `VOID/BREAKER 攻略 ゲーム` | 与 Q2 同一组结果，**0 个日文攻略站**（gamewith 只有 gamedb 页） | 0 |

**域名实测（§3.3，发售 D+1 必做）**：

| 域名 | HTTP | 内容 | 计入 |
|---|:--:|---|---|
| voidbreaker.wiki | 000（连接失败） | — | 否 |
| voidbreaker.wiki.gg | 401（未认领） | — | 否 |
| voidbreakergame.com | 301→200 | 官方营销站（Home / Media / Buy now，无攻略栏目） | 否（非专门） |
| voidbreakerguide.com / voidbreakerwiki.com / voidbreaker.guide | NXDOMAIN | — | 否 |

**压力值**：SERP `P = 1 + 0.5×2 = 2.0`；探测 `P = 2.0`（无新增专属站）→ **竞争 3**（1 家厚站，可做但需差异化；中文/日文空白）。

**内容扩展（4 分）**：可写独立页 20–29 页、≥4 类实体 —— Zone 攻略 ×5、Boss ×5、Schematics 全收集 ×1（15 张）、武器/mod 图鉴 ×3–4、成build ×3、成就 ×1、货币与 meta 进度 ×1、按键与机制 ×1、难度/迭代 ×1。来源：<https://howtovideogame.com/void-breaker-guides/>、<https://grindnstrat.com/void-breaker-schematics-guide-data-miner/>、<https://gamerblurb.com/articles/void/breaker-achievements-trophy-guide>。

**生命周期（5 分）**：Steam 发售 2026-11-04（D+1）、1.0 转正；近 30 天 41 条评测 / 92% → ≤8 周窗口。
Trends 四项：① 曲线形状 **未见**；② 28 天方向 **未见**；③ 对比基准词 `palworld wiki`（§2.5.1 表内词）；④ 原因 **HTTP 429 限流（缺有效会话 cookie，`VOID/BREAKER codes` 与 `VOID/BREAKER wiki` 两次均 429）**。未编造曲线。

| 维度 | 分 | 一句话依据 |
|---|:--:|---|
| 需求 | 3 | ≈79 可归因词，攻略型 22.8% <30% → 封顶 3 |
| 竞争 | 3 | P=2.0（1 厚 2 薄），中英日 SERP 无专属 wiki |
| 内容扩展 | 4 | 20–29 页可核验（5 Zone / 5 Boss / 15 Schematics / mod 网格） |
| 生命周期 | 5 | 1.0 D+1，近 30 天 41 条 / 92% |
| **总分** | **15** | 过否决（需求 3 >2、竞争 3 >1）→ ≥14 **可建** |

**成本**：域名 0（`*.vercel.app`）/ 托管 0（Vercel Hobby）/ token `[待确认]`（建站后回填）/ 人工 `[待确认]`（目标 ≤6h）。回本 PV = 成本 ÷ (RPM/1000)；RPM $1–5 / 千次浏览（第三方基准，检索日期 2026-08）。示例（非台账值）：人工 6h 折 ¥300≈$42 时，RPM $5 需 ≈8,400 PV、RPM $1 需 ≈42,000 PV。

**结论**：否决判定（需求 3、竞争 3，均不触发硬否决）→ 总分分流 15 ≥14 → **可建**。标题必须带 `VOID BREAKER game` / `Stubby Games` 限定（泛词撞 OSRS / windbreaker）。

---

### 4.2 #232 Lightyear Frontier — ✅ 可建（15 或 16，30–50% 缺口按规则双写）

**基本信息**：`appid 1677110`；FRAME BREAK / Coffee Stain Publishing；1.0 2026-11-04（EA 自 2024-03-19）；$23.99；**2,549 条 / 82% Very Positive**（English 口径，一手）；近 30 天 68 条 / 79%；PC + Xbox + Game Pass；1–4 人在线 Co-op；开放世界机甲农场。
来源：<https://store.steampowered.com/app/1677110/>

**硬门槛**：通过。可核验系统：8 个区域、作物/种子/肥料/土壤轮作、机甲 mod、自动化（Drones / Pipes / Drone Station）、动物/蛋/羽毛、资源（铝/铁/钢/红水晶/钛）、里程碑、商人。

**需求（3 或 4 分）**：
- 脚本有效词 **206**（锚定率 97.2%、失败 0）；`keyword-results/lightyearfrontier.md`
- 攻略型：Codes 1 + Best 13 + Boss/Characters 2 + Build 2 + Weapons/Gear 2 + How-to 28 + Guide/Beginner 24 + Co-op 15 = **87 条 → 42.2%**；剔除意图错位 `best price` 与 `steam code`（买 key 非兑换码）后 ≈**85 / 206 = 41.3%**
- 落在 §2.2 已标注的 **60+ 词、攻略型 30–50% 缺口**：严格读法按页型覆盖给 **3**，连续阈值读法给 **4**；按规定双写 → **取 3 = 总分 15，取 4 = 总分 16**，由主 Agent 决策并留档
- 页型覆盖：How-to 28 / Guide 24 / Co-op 15 / Best 12 / Build 2 / Weapons 2 → ≥3 类各 ≥5，达标
- 第三信号：2,549 条 / 82%（Steam）→ 双源

**竞争（2 分）**：6 条查询（品牌本身无泛词冲突，按原名）：

| # | 查询 | 前 10 域名 — URL（WebSearch 返回原样） | 归类 |
|:--:|---|---|---|
| 1 | EN `Lightyear Frontier wiki` | baike.baidu.com · gry-online.pl · lightyearfrontier.com · techraptor.net ×2 · gamerant.com ×2 · game8.co · giantbomb.com · techraptor.net 指南页 | 全部非专门（百科 / 大站 / 官方） |
| 2 | EN `Lightyear Frontier guide` | lightyearfrontier.com ×2（官方更新） · **howtovideogame.com** ×2 — /lightyear-frontier-make-steel/、/lightyear-frontier-feathers/ · gamerant.com ×3 · techraptor.net · thegamer.com · screenrant.com | **T=1**（howtovideogame，≥3 类攻略） |
| 3 | EN `Lightyear Frontier codes` | gry-online.pl · cheatbook.de · cheatinfo.de · plitch.com ×3 · gamepressure.com · steamcommunity.com · fearlessrevolution.com · fhyx.hk | 全部非专门（修改器 / 卖 key / 论坛） |
| 4 | ZH `Lightyear Frontier 攻略` | lightyearfrontier.com · howtovideogame.com ×3 · **casualgameguides.com** — /walkthroughs/lightyear-frontier/efficient-farming-crop-growth · gamerant.com ×2 · **palpikt.com** — /guides/lightyear-frontier-progression-deliveries-mech-power/ · techraptor.net | **t=2**（casualgameguides 1 类、palpikt 1 类） |
| 5 | ZH `Lightyear Frontier wiki 中文` | baike.baidu.com · 9game.cn · ali213.net · 3cgame.top · epicgames.com · 3dmgame.com · indienova.com · douban.com · haowank.com | 全部非专门（百科 / 商店 / 下载）→ 无专属中文 wiki |
| 6 | JA `Lightyear Frontier 攻略 ゲーム` | lightyearfrontier.com ×3 · **gemelog.jp** — /walkthrough/、/tips/（JA） · thegamer.com · gamerant.com · screenrant.com · howtovideogame.com | JA 有 2 篇成体系攻略（不计 EN 压力，记生态已成熟） |

**域名实测（§3.3）**：

| 域名 | HTTP | 内容 | 计入 |
|---|:--:|---|---|
| **lightyearfrontier.wiki.gg** | 200 | **281 篇文章 / 1,069 总页 / 11 个分类**（Interactive Map、Milestones、Constructs、Items、Crafting、Mech、Crops、Animals、Regions、Automation、Updates）；主页面最后编辑 **2026-05-07**，当前版本 v0.8.2176（2026-04-17） → **>8 周未更新** | **薄 0.5** |
| lightyearfrontier.com | 200 | 官方站 / 开发者更新（非专门 wiki） | 否 |
| .wiki / guide.com / wiki.com / .guide / game.com | NXDOMAIN | — | 否 |

**压力值**：SERP `P = 1 + 0.5×2 = 2.0`；**探测 P = 1 + 0.5×3 = 2.5** → **竞争 2**（2 家以上专门站，难；且 GameRant / TechRaptor / TheGamer / ScreenRant 已铺满大站单篇，按规则不计入 P 但实际 SERP 占位强，**必须有差异化**）。

**内容扩展（5 分）**：≥30 页、≥5 类各 ≥5 条 —— 8 区域、作物/种子/肥料、机甲 mod、自动化、动物、资源、里程碑、商人/经济、Co-op、1.0 改动。来源：<https://lightyearfrontier.wiki.gg/>（281 篇）、<https://lightyearfrontier.com/1-0-farming-tool-improvements-frontier-news/>、<https://techraptor.net/gaming/guides/lightyear-frontier-farming-guide-unlock-all-crops>。

**生命周期（5 分）**：Steam 发售 2026-11-04（1.0，D+1；EA 自 2024-03-19）；近 30 天 68 条 / 79% → ≤8 周窗口。注意：EA 两年意味着存量攻略多，这一点已在竞争 2 分体现，不在生命周期重复扣。
Trends 四项：① **未见**；② **未见**；③ 基准词 `palworld wiki`；④ **HTTP 429 限流**（`Lightyear Frontier codes` / `Lightyear Frontier wiki` 均 429）。

| 维度 | 分 | 一句话依据 |
|---|:--:|---|
| 需求 | 3 或 4 | 206 词、攻略型 41.3%，落在 30–50% 缺口；双写 3=15 / 4=16 |
| 竞争 | 2 | 探测 P=2.5（wiki.gg 薄 + howtovideogame 厚 + casualgameguides/palpikt 薄） |
| 内容扩展 | 5 | ≥30 页、≥5 类（区域/作物/机甲/自动化/动物/资源） |
| 生命周期 | 5 | 1.0 D+1，近 30 天 68 条 / 79% |
| **总分** | **15 或 16** | 过否决（需求 ≥3、竞争 2）→ ≥14 **可建** |

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）。回本 PV 区间同上（RPM $1–5，2026-08 第三方基准）；内容 5 分、首批页数多，token 预计高于 VOID/BREAKER，回本 PV 待实测重算。

**结论**：否决判定（需求 3/4、竞争 2，均不触发硬否决）→ 总分 15/16 ≥14 → **可建**。差异化建议：避开大站已铺满的「farming / merchant / map」单篇，切 `automation pipes`、`mech mods`、`all milestone unlocks`、`co-op session setup` 等长尾与 1.0 新增内容。

---

### 4.3 #233 Worship — ❌ 放弃（需求 ≤2 硬否决，总分 16 不救）

**基本信息**：`appid 1548180`；Chasing Rats Games；1.0 2026-11-04（EA 自 2025-07-16）；$14.99；**215 条 / 78% Mostly Positive**（All Reviews 口径，一手）；近 30 天 14 条 / 85%；单机（EA 期最多 4 人 Co-op，1.0 状态待核）；Pikmin 式邪教 Roguelite。
来源：<https://store.steampowered.com/app/1548180/>

**硬门槛**：通过（机制充足）。

**需求（2 分）**：
- 脚本有效词 **203**、锚定率 96.2% —— **锚定率是假的**：`Worship` 是宗教/音乐泛词，203 条中绝大多数是 `elevation worship release date` / `worship songs` / `worship guitar skills` / `Idleon worship guide` / `worship items near me` 等无关词
- 人工逐条复核后可归因本作 **19 条**（`worship game *` 14 条 + `worship steam key` / `steamdb` / `ps4` / `playstation` / `worship game guide`）；另有 7 条 `worship demon *` 归属待确认，**宽松上限 26 条**
- 攻略型：真攻略词仅 `worship game guide` **1 条（≤3.8%）** → <30% 封顶 3；页型覆盖仅 1 类，不足「3 类各 ≥3」→ **需求 2**（严格按有效词 19 <20 读则需求 0，两者同为硬否决）
- 第三信号：215 条 / 78%（Steam）→ 有第二来源，但需求分仍受攻略型占比与页型覆盖限制

**竞争（4 分）**：

| # | 查询 | 前 10 域名 — URL（WebSearch 返回原样） | 归类 |
|:--:|---|---|---|
| 1 | EN `Worship game Chasing Rats wiki` | game8.co/articles/games/worship · wikidata.org/wiki/Q122981796 · playground.ru/worship · gamewith.jp/gamedb/15425 · cbinsights.com · store.playstation.com · kotaku.com/games/worship · steamdb.info/app/1548180 · appbank.net · gamekapocs.hu | 全部非专门（数据库 / 新闻 / 商店） |
| 2 | EN `Worship game Chasing Rats guide` | sixoneindie.com（预览） · steamcommunity.com · gamecritix.co.uk（评测） · agamingnetwork.com（官方视频报道） · taptap.cn · gamesvillage.it · playground.ru | 全部非专门（预览 / 评测） |
| 3 | EN `Worship game Chasing Rats codes` | kickstarter.com ×2 · gamespress.com · game.ali213.net（绿色版） · videogamedata.com · wikidata.org · Steam 开发者页 | 全部非专门（众筹 / 卖 key / 论坛） |
| 4 | ZH `Worship 邪教 roguelike 攻略` | fogplay.mts.ru · gamespress.com · **cool3c.com/tag/158483**（标签聚合，非专门站） · horrorcultfilms.co.uk · it.ign.com · xiaohongshu.com（1 篇通关视频） · primagames.com · thumbculture.co.uk · steamcommunity.com · me.ign.com | 0 个专门攻略站 |
| 5 | ZH `Worship game wiki 中文` | steamlease.cn · cool3c.com · pcgameres.com · 3cgame.top · steamcommunity.com · yxdown.com · nmbxd1.com · zhuanlan.zhihu.com | 全部非专门（下载 / 评测 / 资讯） |
| 6 | JA `Worship Chasing Rats 攻略 ゲーム` | steamcommunity.com · sixoneindie.com · cool3c.com · horrorcultfilms.co.uk · thumbculture.co.uk · taptap.cn · gamesvillage.it · gamesurf.it | 0 个日文攻略站 |

**域名实测**：

| 域名 | HTTP | 内容 | 计入 |
|---|:--:|---|---|
| **worship.wiki.gg** | 200 | **142 篇文章 / 772 文件 / 4 大类**（Rituals、Characters、Enemies、Bosses；另有 World / Old Gods / Catalysts / Factions）；**最后更新 2025-07-30**，>8 周未更新 | **薄 0.5** |
| worshipguide.com | 200 | 114 B 占位页，无内容 | 否 |
| worshipwiki.com / worship.guide / worshipgame.com / worshippgame.wiki | NXDOMAIN | — | 否 |

**压力值**：SERP `P = 0`；**探测 P = 0.5** → **竞争 4**（只有 1 家停更薄 wiki）。

**内容扩展（5 分）**：wiki.gg 已有 142 篇文章，覆盖 Rituals / Characters / Enemies / Bosses / Old Gods / Catalysts / Factions ≥5 类 → ≥30 页可写。来源：<https://worship.wiki.gg/>。

**生命周期（5 分）**：1.0 2026-11-04（D+1，EA 自 2025-07-16）；215 条 / 78%；近 30 天 14 条 / 85%。
Trends 四项：① **未见**；② **未见**；③ 基准词 `palworld wiki`；④ **HTTP 429 限流**（`Worship codes` / `Worship wiki` 均 429；注：泛词即使可取也会被音乐/宗教词污染）。

| 维度 | 分 | 一句话依据 |
|---|:--:|---|
| 需求 | **2** | 203 词中可归因仅 ≈19（宽 26），真攻略词 1 条，页型仅 1 类 |
| 竞争 | 4 | P=0.5（worship.wiki.gg 薄且停更 2025-07-30） |
| 内容扩展 | 5 | 142 篇 / ≥5 类 |
| 生命周期 | 5 | 1.0 D+1，215 条 / 78% |
| **总分** | **16** | **需求 ≤2 硬否决 → 放弃，总分不救** |

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`。回本 PV 公式同上；本候选不建，不计入台账。

**结论**：否决判定（**需求 2 ≤2 硬否决**）→ 放弃。总分 16 属「内容 5 + 生命周期 5」把分数抬高但需求不及格的典型结构（§2.6 的实测问题），不可补偿。

---

### 4.4 #241 Snow Resort Simulator — ❌ 放弃（需求门禁：有效词 18）

**基本信息**：`appid 3299080`；Vovel Games；Steam 商店页标 2026-11-04（第三方页面记 EA 2026-04，1.0 日期 `[待确认]`）；$17.99；**143 条 / 95% Very Positive**（All Reviews，一手）；第一人称雪场经营；单机。
来源：<https://store.steampowered.com/app/3299080/>

**硬门槛**：通过（6 区域 × 独立升级树 / 32 成就 / 员工 / 天气）。

**需求（0 分，门禁）**：
- 脚本有效词 **18 < 20** → 按 §2.2「判定线」直接淘汰，不评分；`keyword-results/snowresortsimulator.md`
- 锚定率 28.6% <30% → 按规则先复核写法：Steam 官方名确为 `Snow Resort Simulator`，无别名/缩写可换；噪声词显示大量建议落到 `ski resort simulator` / `winter resort simulator` / `snowrunner` 等**其他游戏**，说明品牌未建立而非采错
- 唯一与攻略沾边的建议是 `snow resort simulator multiplayer`（FAQ），攻略型 ≈0 → 即使宽松计也过不了 30% 线

**竞争（5 分）**：

| # | 查询 | 前 10 域名 — URL（WebSearch 返回原样） | 归类 |
|:--:|---|---|---|
| 1 | EN `Snow Resort Simulator wiki` | 3dmgame.com（中文下载站） · mobygames.com · steamdb.info · thinkmay.net · igdb.com · 0day.ali213.net · 3dmgame.com/games/srs/gl/ · deals.razer.com · puzzlegeek.com/wiki/page/thing:468642 | 全部非专门（数据库 / 下载 / 商店；puzzlegeek 为 stub） |
| 2 | EN `Snow Resort Simulator guide` | 3dmgame.com ×3（攻略专区仅总述） · thinkmay.net · store.steampowered.com（Prologue） · 3cgame.top · razer 商店 · mobygames · dekudeals | 0 个专门攻略站 |
| 3 | EN `Snow Resort Simulator codes` | fhyx.hk ×3 · 微信公众号（同名中文手游福利码） · dlcompare.es · 18183.com · thinkmay.net · xiaohongshu · gamarium · appagg | 0；**中文手游福利码属意图错位，不计** |
| 4 | ZH `Snow Resort Simulator 攻略` | 3dmgame.com ×2 · xiaohongshu.com · down.ali213.net · 18183.com · 3cgame.top · thinkmay.net · store.steampowered.com ×3 | 0 个专门站（3DM 攻略区只有总述） |
| 5 | ZH `Snow Resort Simulator wiki 中文` | 3dmgame.com ×2 · 3cgame.top · ali213.net · xdgame.com.cn · cmdw8.com · fhyx.hk ×2 · igdb.com | 0 个专属中文 wiki |
| 6 | JA `Snow Resort Simulator 攻略 ゲーム` | 3dmgame.com ×2 · xiaohongshu · 18183.com · ali213.net · 3cgame.top · store.steampowered.com ×3 · itch.io 论坛 | 0 个日文攻略站 |

**域名实测**：snowresortsimulator.wiki / guide.com / wiki.com / .guide / game.com 全部 NXDOMAIN；`snowresortsimulator.wiki.gg` 401 → **P=0 → 竞争 5**（空位，但需求不成立）。

**内容扩展（3 分）**：6 个可解锁区域（售票处 / 维修店 / 酒吧 / 餐厅 / 商店 / 酒店）× 独立升级树、32 成就、员工、天气事件、Prologue 4 天教学 → 12–19 页、≥3 类。来源：<https://www.3dmgame.com/games/srs/gl/>、<https://store.steampowered.com/app/3299080/>。

**生命周期（5 分，仅存档）**：Steam 2026-11-04（D+1；第三方页面记 EA 2026-04，1.0 日期 `[待确认]`）；143 条 / 95%。
Trends 四项：① **未见**；② **未见**；③ 基准词 `palworld wiki`；④ **HTTP 429 限流**（`Snow Resort Simulator codes` / `wiki` 均 429）。

| 维度 | 分 | 一句话依据 |
|---|:--:|---|
| 需求 | **0** | 有效词 18 <20 → 门禁淘汰 |
| 竞争 | 5 | P=0（无任何专属站） |
| 内容扩展 | 3 | 12–19 页（6 区域 + 成就 + 员工） |
| 生命周期 | 5 | D+1（Steam 日期），143 条 / 95% |
| **总分** | **—** | **需求门禁 → 放弃，不进总分** |

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`。回本 PV 公式同上；不建，不计入台账。

**结论**：需求门禁淘汰（18 <20）→ **放弃**。竞争 5 分的空位不值得做，因为搜索需求本身不成立。

---

### 4.5 #242 Horses of Hoofprint Bay — ❌ 放弃（需求 ≤2 硬否决，总分 14）

**基本信息**：`appid 3727090`；Thogli Studios / The Mane Quest、FinPlay（CN/JP）；2026-11-04；$22.94；**226 条 / 100% Very Positive**（All Reviews，一手）；手绘 2D 点选式育马场模拟；单机。
来源：<https://store.steampowered.com/app/3727090/>

**硬门槛**：通过（护理 / 训练 / 赛事 / 育马 / 设施 / 员工）。

**需求（2 分）**：
- 脚本有效词 **27**（锚定率 27.0%）；`keyword-results/horsesofhoofprintbay.md`
- 攻略型仅 4 条 How-to，其中 3 条是「怎么买马 / 在哪玩 / 怎么获得」购买类问题，真攻略 1 条 → **4/27 = 14.8% <30%** → 封顶 3
- 页型覆盖仅 How-to 1 类，不足「3 类各 ≥3」这一 3 分条件 → **需求 2**
- 第三信号：226 条 / 100%（Steam）→ 双源，但改变不了词结构

**竞争（4 分）**：

| # | 查询 | 前 10 域名 — URL（WebSearch 返回原样） | 归类 |
|:--:|---|---|---|
| 1 | EN `Horses of Hoofprint Bay wiki` | **howtovideogame.com** — /horses-of-hoofprint-bay-buy-horses/ · thinkmay.net · steamdb.info（demo） · mmo13.ru · 2026.award.amaze-berlin.de · indie-games.eu · gamedata.wtf · gamescom.global · questlog.app | **t=1**（howtovideogame 单篇购买指南） |
| 2 | EN `Horses of Hoofprint Bay guide` | howtovideogame.com ×3 — buy-horses / multiplayer / steam-deck · **thebridlepaths.com**（评测博客） · player.gg · nuclearcoffee.org · keengamer.com · store.steampowered.com | t=1（howtovideogame；3 篇中 2 篇是 FAQ 型） |
| 3 | EN `Horses of Hoofprint Bay codes` | theindieinformer.com ×2 · xmodhub.com（修改器） · steamlease.cn · kotaku.com · Steam 鉴赏家页 · thinkmay.net · shuri.gg · gamegrin.com · retrogames.blog | 全部非专门 |
| 4 | ZH `Horses of Hoofprint Bay 攻略` | howtovideogame.com · bokt.nl 论坛 · thinkmay.net · thebridlepaths.com · horsegamenews.com · player.gg · keengamer.com · nuclearcoffee.org · store.steampowered.com · dekudeals | 0 个中文站 |
| 5 | ZH `Horses of Hoofprint Bay wiki 中文` | retrogames.blog · gamersky.com · opendeer.net · xiaohongshu.com · store.steampowered.com · thinkmay.net · puzzlegeek.com（stub） · award 页 · shuri.gg · gamedata.wtf | 0 个专属中文 wiki |
| 6 | JA `Horses of Hoofprint Bay 攻略 ゲーム` | howtovideogame.com · bokt.nl · thebridlepaths.com · store.steampowered.com ×3 · thinkmay.net · keengamer.com · horsegamenews.com · player.gg | 0 个日文攻略站 |

**域名实测**：horsesofhoofprintbay.wiki / guide.com / wiki.com / .guide / game.com 全部 NXDOMAIN；`.wiki.gg` 401 → **P=0.5 → 竞争 4**。

**内容扩展（3 分）**：护理（喂/水/刷/清粪/疾病）、训练（力量/耐力/潜力上限/Activity/Morale）、赛事（场地障碍 + 1.0 越野/盛装舞步）、育马、员工、建筑升级、马匹属性/性格、金钱来源 → 12–19 页、≥3 类。来源：<https://howtovideogame.com/horses-of-hoofprint-bay-buy-horses/>、<https://thebridlepaths.com/horses-of-hoofprint-bay-demo-review-and-first-impressions/>。

**生命周期（5 分）**：Steam 2026-11-04（D+1）；226 条 / 100%；demo 自 2026-02-16 积累。
Trends 四项：① **未见**；② **未见**；③ 基准词 `palworld wiki`；④ **HTTP 429 限流**（`Horses of Hoofprint Bay codes` / `wiki` 均 429）。

| 维度 | 分 | 一句话依据 |
|---|:--:|---|
| 需求 | **2** | 27 词、攻略型 14.8%、页型仅 1 类 |
| 竞争 | 4 | P=0.5（1 家薄站） |
| 内容扩展 | 3 | 12–19 页（护理/训练/赛事/育马） |
| 生命周期 | 5 | D+1，226 条 / 100% |
| **总分** | **14** | **需求 ≤2 硬否决 → 放弃，总分不救** |

**成本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`。回本 PV 公式同上；不建。

**结论**：否决判定（**需求 2 ≤2 硬否决**）→ 放弃。226 条 100% 好评说明游戏口碑好，但搜索侧是「怎么买 / 多少钱 / 有没有中文」的购买意图，不是攻略需求。

---

## 五、成本与回本口径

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

示例（**非台账值**，仅说明量级）：人工 6h 折算 ¥300≈$42、token 忽略 —— RPM $5 需 ≈8,400 PV，RPM $1 需 ≈42,000 PV。

## 六、今日建议

**今日建站额度已用**：2026-11-05 已上线 `airframeultrawiki`（见 git `260013c` / `2e032b6`），本报告的可建候选**排入明日**。

| 顺序 | 候选 | 分 | 建议 |
|:--:|---|:--:|---|
| 1 | **Lightyear Frontier** | **15–16** | 需求最高（206 词）、内容 5 分；但竞争 2（wiki.gg 薄站 + howtovideogame 厚站 + 大站单篇铺满），必须切 `automation pipes` / `mech mods` / `all milestone unlocks` / `co-op` 长尾，不做 farming/merchant/map 正面对撞 |
| 2 | **VOID/BREAKER** | **15** | 竞争最干净（P=2.0，无专属 wiki，中文/日文空白），1.0 D+1；需求被攻略型占比 22.8% 封顶 3，按 5–8 页小站做，先做 Boss / Schematics / 成build 三类，标题带 `VOID BREAKER game` 限定 |
| 3 | **无** | — | 本轮没有第三个过否决候选。Worship 总分 16 但需求 2 硬否决（泛词污染），Horses 14 但需求 2 硬否决，均**不建** |

**一句话**：明日优先 Lightyear Frontier（分数上限更高），若主 Agent 认为 30–50% 缺口应按 3 分读，则与 VOID/BREAKER 同为 15 分，此时优先 VOID/BREAKER（竞争更干净、窗口更新）。
