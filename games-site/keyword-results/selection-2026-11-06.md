# 候选分析 — 2026-11-06（分析轮 phase A：硬门槛 + 需采集清单 + 竞争检查）

> 岗位：候选分析员（`docs/agents/22` / `23`）
> 规则：`docs/STRATEGY-选词与评分.md` §2.1 / §2.2 / §2.5.1 / §2.6、§3.2 / §3.3
> 上游：`keyword-results/discovery-2026-11-06.md`（#288–#317，30 个 `待分析`）
> 下游：主 Agent 派关键词研究员采词；phase B 再做四维评分 + 成本 + 回本
> **边界**：本轮**不打四维分、不采词、不建站、不改站点文件、不 commit**。

## 0. 本轮结论摘要

| 项 | 数量 | 说明 |
|---|---:|---|
| 候选总数 | 30 | #288–#317 |
| **放弃** | **4** | 硬门槛 3（#292 / #298 / #316）+ 竞争硬放弃 1（#307，`P ≥ 3`） |
| **需采集** | **26** | 硬门槛通过，但**无 `keyword-results/{slug}.md`**，按 §2.2 不得评分 |
| SERP 已跑 | 7 | #288 / #306 / #307 / #308 / #309 / #310 / #311（6 条固定查询全跑 + 域名实测） |
| 四维评分 | 0 | **无候选进评分**：26 个需采集、1 个竞争硬放弃 |
| Trends 记录 | 0 | 无候选进评分，按 2026-11-05 晚轮先例**不跑候选级 Trends**，不编造 |
| 域名实测 | 7 组 42 域名 | 见 §3（`{slug}.wiki` / `.wiki.gg` / `guide.com` / `wiki.com` / `.guide` / `game.com`） |

**为什么 26 个只标 `需采集` 而不判死**：这批候选 19 个是 **2026-11-05 才上架**（D+1）、6 个未发售/未解锁，Suggest 收录必然滞后；2026-11-05 晚轮对同类批次（#258–#287）实测「30/30 人工复核有效词 < 20」，已证明**当天采词只会得到假阴性**。按侦察报告建议与 §2.2，采词时点排在**发售/解锁 D+7（集中在 2026-11-12）**。

**为什么只有 7 个跑 SERP**：SERP 是采词前的成本闸——只有「有可见热度、值得先花采词成本」的候选才先跑。本轮判据用 **Steam 一手评测数 ≥ 10 条**（侦察报告的一手数据）：#288 Runika 93 条、#306 Last Inspection 10 条、#307 Sandustry 3,514 条、#308 Shroom and Gloom 1,486 条、#309 Funnel Runners 2,485 条、#310 Lantern 1,720 条、#311 I Know a Guy 603 条。其余 23 个候选评测 0–4 条或未发售，需求不可判定，SERP 留到 phase B（采词后）再跑。

---

## 1. 硬门槛结果（30 个逐条）

判定依据：`docs/agents/22` 硬门槛 = 有足够的机制/物品/角色/Boss/系统可写，且**有可核验来源**（本轮来源 = Steam 商店页「留下」字段，侦察一手）。不满足 = 内容扩展 0 分 = 淘汰，不能用其他维度补。

| # | 游戏 | 结论 | 一句话依据 |
|---:|---|---|---|
| 288 | Runika: A World of Little Legends | ⏳ 需采集 | 农场种植 / 建造 / 装备制作 / Rift 主线，≥4 类可写面 |
| 289 | Duat: Beyond Light & Shadow | ⏳ 需采集 | 冥界区域 / 光能力 / Boss 具名（Set、Apep），≥3 类 |
| 290 | VOIDHOLD | ⏳ 需采集 | 4 士兵 + 战斗犬 + 鹰无人机 / 10 biome / 协同 build，≥3 类 |
| 291 | Gloamfall | ⏳ 需采集 | 6 英雄 / 70 武器 / 14 biome / 15 领主，≥4 类且实体量大 |
| **292** | **BLINDSIGHT** | ❌ **放弃** | **1–4 人声呐 co-op 恐怖；可写面仅「声音探测 / 静默 / 搬运战利品」+ 怪物，无角色/物品/成长系统 → 可写独立页 3–5，硬门槛不过** |
| 293 | Dust & Diamonds | ⏳ 需采集 | 挖矿 / 定居点重建 / 雇工 / 商店被动收入，≥3 类 |
| 294 | Ironholm: Reign of the Isles | ⏳ 需采集 | 岛屿扩张 / 建军 / 区域占领 / 整队指挥，≥3 类 |
| 295 | Baskets and Blooms | ⏳ 需采集 | 种植-售卖循环 / 摊位经营 / 公路小游戏，3 类（偏薄，采词后按内容扩展复核） |
| 296 | till death ROLLS us apart | ⏳ 需采集 | 骰子收集 / 修正叠加 / 回合制对决 / 怪物池，≥3 类 |
| 297 | Floaterra | ⏳ 需采集 | 种植 / 机械制作 / 产线组织 / 机器人助手，≥3 类 |
| **298** | **Between Floors** | ❌ **放弃** | **电梯异常观察型（Exit 8 类）；可写面只有「异常清单 / 楼层选择」1–2 类，无角色/物品/成长系统 → 可写独立页 <3** |
| 299 | Nightcap Alchemist | ⏳ 需采集 | 配料牌组 / Bartender Tricks / 客人口味 / 三夜流程，≥3 类 |
| 300 | Chronicles of Veldoria | ⏳ 需采集 | 敌人融合 / 弱点连击 / 六区域 / 装备制作，≥3 类 |
| 301 | Ashfall | ⏳ 需采集 | 资源竞争 / 死亡失物 / 地堡循环 / 手工制作，≥3 类；**撞名警示：同名 Fallout 76 mod 与 2023 年同名作品** |
| 302 | Cruzado | ⏳ 需采集 | 弩与冲刺 / 夜间锻造 / 塔罗 / d20 事件，≥3 类 |
| 303 | Imperial Kingdoms | ⏳ 需采集 | 生产庄园 / 军制模板 / 攻城与劫掠，3 类 |
| 304 | KPOP Idol Factory | ⏳ 需采集 | 选秀 / 训练 / 回归 / 3D 舞台 / 三年职业线，≥4 类 |
| 305 | Cabinet Fever | ⏳ 需采集 | 机台采购 / 定价 / 维修 + **31 台内置小游戏**（实体量足） |
| 306 | Last Inspection | ⏳ 需采集 | 验房流程 / 异常事件 / 房屋，3 类（偏薄）；**撞名严重，采词须测「Last Inspection game」写法** |
| **307** | **Sandustry** | ❌ **放弃（竞争）** | **硬门槛通过（工厂自动化实体极多），但 6 条 SERP 直接返回 ≥10 家专属站（含官方 Hooded Horse wiki）→ `P ≥ 3`，§2.6 竞争硬否决** |
| 308 | Shroom and Gloom | ⏳ 需采集 | 双牌组构筑 / 蘑菇敌人 / 连携，≥3 类 |
| 309 | Funnel Runners | ⏳ 需采集 | 找零件修车 / 灾难升级 / 8 人 co-op，≥3 类 |
| 310 | The Lantern of the Laughless Saint | ⏳ 需采集 | 角色创建与技能 / 孤岛高塔 / 探索 / 多结局，≥3 类 |
| 311 | I Know a Guy | ⏳ 需采集 | 披萨店经营 / 后院黑市 / NPC 人情 / 4 人 co-op，≥3 类 |
| 312 | Shelterra the Skyworld | ⏳ 需采集 | 浮空大陆 / 回合制 / 打怪学技能 / Artifact 召唤（KEMCO JRPG，实体量大） |
| 313 | TANUKI: Pon's Summer | ⏳ 需采集 | 神社修复 / 小镇探索 / 支线与收集，3 类 |
| 314 | Ski-E-O! Ski Resort Tycoon | ⏳ 需采集 | 雪道 / 设施 / 经营 tycoon，3 类 |
| 315 | Crimson Solstice | ⏳ 需采集 | 小镇谜团 / 关系养成 / 多结局（结局与角色路线可拆页），3 类 |
| **316** | **Lost Media Agency** | ❌ **放弃** | **伪纪录片叙事拼图；玩法为「事件时间线排序」，无角色/物品/成长/Boss 系统 → 属叙事类，硬门槛不过** |
| 317 | Captive 3000 | ⏳ 需采集 | 冷冻休眠 / 遥控机器人 / 太空站监狱，≥3 类 |

**放弃原因分类（4 个）**：
- 硬门槛·无角色物品成长系统（2 个）：#292 BLINDSIGHT、#316 Lost Media Agency
- 硬门槛·内容可写面 <3 页（1 个）：#298 Between Floors
- 竞争硬否决 `P ≥ 3`（1 个）：#307 Sandustry

> 本表**不含四维分**——26 个需采集候选没有词库报告，按 §2.2「MUST NOT 给没采过词的候选打分」一律不评。

---

## 2. SERP 记录（7 个候选 × 6 条固定查询）

采集方式：`WebSearch`（US 结果），2026-11-06；EN 3 条（wiki / guide / codes）+ ZH 2 条（攻略 / wiki 中文）+ JA 1 条（攻略 ゲーム）。每条记前 10 域名 + URL，URL 去掉检索器追加的 `#1` 锚点，未改写路径。
**例外（如实标注）**：#306 Last Inspection 的第 3、5 条查询返回 10 条**全部撞名**（纽约餐饮/环保检验 PDF、制造业「末件检验」文章），正文只列代表条目 + 撞名类型，未逐一抄 10 条无关 PDF；条数已写明，不影响 `P` 判定（撞名条目一律不计竞争）。

### 2.1 #307 Sandustry（EA 2026-08-13，3,514 条 97%）— 竞争硬放弃

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `Sandustry wiki` | wiki.hoodedhorse.com — https://wiki.hoodedhorse.com/Sandustry/index.php?title=Research <br> en.namu.wiki — https://en.namu.wiki/w/Sandustry <br> sandustry.wiki — https://sandustry.wiki/guides/tools-weapons/ <br> sandustry.wiki — https://sandustry.wiki/materials/copper/ <br> sandustry.wiki — https://sandustry.wiki/guides/how-to-get-energy/ <br> sandustrydb.com — https://sandustrydb.com/research-tree <br> sandustrydb.com — https://sandustrydb.com/settling-order <br> sandustrygame.org — https://www.sandustrygame.org/ <br> sandustry.online — https://www.sandustry.online/ |
| 2 | `Sandustry guide` | gamerant.com — https://gamerant.com/sandustry-how-to-build-your-first-factory-automation/ <br> wiki.hoodedhorse.com — https://wiki.hoodedhorse.com/Sandustry/index.php?title=Beginner%27s_Guide <br> sportskeeda.com — https://widgets.sportskeeda.com/esports/sandustry-best-late-game-strategies <br> sportskeeda.com — https://widgets.sportskeeda.com/esports/how-build-first-factory-sandustry <br> indiebunny.com — https://indiebunny.com/news/sandustry-beginner-s-guide-logistics-production-research-and-essential-tips <br> casualgameguides.com — https://casualgameguides.com/walkthroughs/sandustry <br> casualgameguides.com — https://casualgameguides.com/walkthroughs/sandustry/beginner-first-gold-route |
| 3 | `Sandustry codes` | sandustry.click — https://sandustry.click/en/guides/codes <br> sandustry.blog — https://www.sandustry.blog/codes <br> xq-sandustry.vercel.app — https://xq-sandustry.vercel.app/guide/cheats <br> sandustry.online — https://www.sandustry.online/ <br> sandustrygames.wiki — https://sandustrygames.wiki/zh/faq/ <br> sandustrygames.wiki — https://sandustrygames.wiki/ko/faq/ <br> sandustrygames.wiki — https://sandustrygames.wiki/pl/codes/ <br> sandustrygame.org — https://www.sandustrygame.org/cheats/ <br> xmodhub.com — https://www.xmodhub.com/info/ru/lists/sandustry-item-ids/ <br> apocanow.de — https://www.apocanow.de/trainers/2957/sandustry |
| 4 | `Sandustry 攻略` | gamerant.com — https://gamerant.com/sandustry-how-to-build-your-first-factory-automation/ <br> wiki.hoodedhorse.com — https://wiki.hoodedhorse.com/Sandustry/index.php?title=Beginner%27s_Guide <br> 3dmgame.com — https://www.3dmgame.com/games/sandustry/gl/ <br> 3dmgame.com — https://www.3dmgame.com/games/sandustry/ <br> indiebunny.com — https://indiebunny.com/zh-Hans/news/sandustry-beginner-s-guide-logistics-production-research-and-essential-tips <br> sportskeeda.com — https://widgets.sportskeeda.com/esports/sandustry-best-late-game-strategies <br> sandustry.app — https://sandustry.app/zh-hant/guides/sandustry-guide/ <br> sandustrygames.wiki — https://sandustrygames.wiki/zh/tier-list/ <br> sds-page.hateblo.jp — https://sds-page.hateblo.jp/entry/2026/10/12/075820 |
| 5 | `Sandustry wiki 中文` | sandustry.quest — https://sandustry.quest/zh-CN/machinery/ <br> sandustry.quest — https://sandustry.quest/zh-CN/resources/ <br> sandustry.quest — https://sandustry.quest/zh-CN/wiki/ <br> sandustry.app — https://sandustry.app/zh-hant/resources/sandustry-lava/ <br> sandustry.app — https://sandustry.app/zh-hant/resources/sandustry-water/ <br> sandustry.app — https://sandustry.app/zh-hant/guides/sandustry-wiki/ <br> sandustrygames.wiki — https://sandustrygames.wiki/zh/systems/ <br> sandustrygames.wiki — https://sandustrygames.wiki/zh/news/ <br> sandustrygames.wiki — https://sandustrygames.wiki/zh/resources/materials/ <br> xq-sandustry.vercel.app — https://xq-sandustry.vercel.app/zh-TW/guide |
| 6 | `Sandustry 攻略 ゲーム` | 3dmgame.com — https://www.3dmgame.com/games/sandustry/gl/ <br> sds-page.hateblo.jp — https://sds-page.hateblo.jp/entry/2026/10/12/075820 <br> sportskeeda.com — https://widgets.sportskeeda.com/esports/sandustry-best-late-game-strategies <br> indiebunny.com — https://indiebunny.com/news/sandustry-beginner-s-guide-logistics-production-research-and-essential-tips <br> wiki.hoodedhorse.com — https://wiki.hoodedhorse.com/Sandustry/index.php?title=Research <br> taptap.cn — https://www.taptap.cn/moment/837704596540361166 <br> tahalog.com — https://tahalog.com/blog/sandustry-tier-progression-guide/ <br> ds-can.com — https://ds-can.com/nanogames/sandustry01/ |

**归类（厚 / 薄 / 非专门）**：
- 厚（T）：`wiki.hoodedhorse.com/Sandustry`（官方，研究树 + 材料 + 新手引导，多类目）→ 1；`sandustry.wiki`（多类目 guides/materials）→ 1；`sandustrydb.com`（研究树 + 材料密度库）→ 1；`sandustrygames.wiki`（systems / tier-list / materials / news，多语言）→ 1；`sandustry.quest`（词条库 + 机械 + 材料，147+ 条目）→ 1；`sandustry.app`（多语言 guides + resources）→ 1
- 薄（t）：`sandustrygame.org` → 0.5；`sandustry.online` → 0.5；`sandustry.click` → 0.5；`sandustry.blog` → 0.5；`xq-sandustry.vercel.app` → 0.5
- 非专门（不计）：gamerant / sportskeeda / indiebunny / casualgameguides / 3dmgame / tahalog / ds-can / hateblo / namu.wiki / xmodhub / apocanow / taptap

**`P = 6 + 0.5 × 5 = 8.5` → 竞争 0 → §2.6 竞争硬否决（`竞争 ≤1`）→ `放弃`。**
**结论：不必采词。** 一个 D+85 的 EA 站已有 6 家厚站 + 官方 wiki，且中/日/繁中三个语种都有专属站（中文 3 家、日文 2 家），多语言机会也已饱和。

### 2.2 #309 Funnel Runners（EA 2026-07-16，2,485 条 81%）

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `Funnel Runners wiki` | intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/funnel-runners-ultimate-guide/ <br> pk.ign.com — https://pk.ign.com/funnel-runners <br> funnelrunners.co — https://funnelrunners.co/ <br> pcgamingwiki.com — https://www.pcgamingwiki.com/wiki/Funnel_Runners <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/progression/lore-archives-guide/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/progression/progression-system-guide/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/guides/beginner-guide/ <br> ninewiki.com — https://ninewiki.com/guide/funnel-runners-achievements-and-unlockables/ |
| 2 | `Funnel Runners guide` | intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/funnel-runners-ultimate-guide/ <br> nerdschalk.com — https://nerdschalk.com/funnel-runners-beginner-20-minute-escape-checklist/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/guides/performance-grade-guide/ <br> funnelrunners.co — https://funnelrunners.co/guides/beginners-guide <br> katkat.com — https://katkat.com/blog/funnel-runners-beginner-survival-guide <br> prodigygamers.com — https://prodigygamers.com/2026/07/18/funnel-runners-weather-patterns-and-wind-signals-guide/ <br> dq7reimagined.com — https://dq7reimagined.com/funnel-runners/repair-parts-locations/ <br> ninewiki.com — https://ninewiki.com/guide/funnel-runners-achievements-and-unlockables/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/progression/grading-system-explained/ <br> funnel-runners.wiki — https://funnel-runners.wiki/pt/guides/solo-survival-guide/ |
| 3 | `Funnel Runners codes` | gry-online.pl — https://www.gry-online.pl/gry/funnel-runners/mody-trainery/z2735c <br> gamepressure.com — https://www.gamepressure.com/games/funnel-runners/mods-trainers/z2735c <br> nexusmods.com — https://www.nexusmods.com/funnelrunners/mods/2 <br> 3g.ali213.net — https://3g.ali213.net/patch/314541.html <br> fearlessrevolution.com — https://fearlessrevolution.com/viewtopic.php?f=4&t=40142 <br> apocanow.com — https://www.apocanow.com/trainers/2934/funnel-runners <br> gamesomg.com — https://gamesomg.com/funnel-runners-cheats/ <br> community.wemod.com — https://community.wemod.com/t/funnel-runners-cheats-and-trainer-for-steam/377819 |
| 4 | `Funnel Runners 攻略` | intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/funnel-runners-ultimate-guide/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/guides/scavenging-guide/ <br> funnelrunners.co — https://funnelrunners.co/guides/beginners-guide <br> katkat.com — https://katkat.com/blog/funnel-runners-secondary-objectives-guide <br> nerdschalk.com — https://nerdschalk.com/funnel-runners-beginner-20-minute-escape-checklist/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/guides/solo-survival-guide/ <br> prodigygamers.com — https://prodigygamers.com/2026/07/18/funnel-runners-complete-escape-checklist-and-route-planning-guide/ <br> dq7reimagined.com — https://dq7reimagined.com/funnel-runners/repair-parts-locations/ <br> ninewiki.com — https://ninewiki.com/guide/funnel-runners-achievements-and-unlockables/ <br> katkat.com — https://katkat.com/blog/funnel-runners-beginner-survival-guide |
| 5 | `Funnel Runners wiki 中文` | ku.gamersky.com — https://ku.gamersky.com/2025/funnel-runners/ <br> playdog.fun — https://playdog.fun/funnel-runners/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/about/ <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/ <br> funnelrunners.co — https://funnelrunners.co/ <br> 233leyuan.com — https://www.233leyuan.com/g/11113042292（**疑似撞名：同名 3D 物理跑酷手游**） <br> store.steampowered.com — https://store.steampowered.com/app/3712080/Funnel_Runners/ <br> pcgamingwiki.com — https://www.pcgamingwiki.com/wiki/Funnel_Runners |
| 6 | `Funnel Runners 攻略 ゲーム` | intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/funnel-runners-ultimate-guide/ <br> funnelrunners.co — https://funnelrunners.co/guides/beginners-guide <br> nerdschalk.com — https://nerdschalk.com/funnel-runners-beginner-20-minute-escape-checklist/ <br> katkat.com — https://katkat.com/blog/funnel-runners-secondary-objectives-guide <br> funnel-runners.wiki — https://funnel-runners.wiki/pt/guides/performance-grade-guide/ <br> prodigygamers.com — https://prodigygamers.com/2026/07/18/funnel-runners-complete-escape-checklist-and-route-planning-guide/ <br> katkat.com — https://katkat.com/blog/funnel-runners-beginner-survival-guide <br> funnel-runners.wiki — https://www.funnel-runners.wiki/en/guides/solo-survival-guide/ <br> steamcommunity.com — https://steamcommunity.com/app/3712080/reviews/ <br> dq7reimagined.com — https://dq7reimagined.com/funnel-runners/repair-parts-locations/ |

**域名实测**：`funnelrunners.wiki` 200（sitemap 74 URL，lastmod **2026-07-20**，>8 周未更新 → 薄 0.5）；`funnel-runners.wiki` 200（同一站，多语言子目录）；`funnelrunners.co` 200（sitemap 18 URL，无 lastmod，<20 → 薄 0.5）；`funnelrunnersguide.com` / `funnelrunnerswiki.com` / `funnelrunners.guide` / `funnelrunnersgame.com` 均 000；`funnelrunners.wiki.gg` 403（不可读，不计分）。

**`P = 0 + 0.5 × 2 = 1.0` → 竞争 4**（唯一一家多类目站已 15 周未更新，可切）。
**结论：`需采集`**（下一步采词，phase B 评分）。

### 2.3 #308 Shroom and Gloom（EA 2026-09-10，1,486 条 95%）

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `Shroom and Gloom wiki` | en.wikipedia.org — https://en.wikipedia.org/wiki/Shroom_and_Gloom <br> baike.baidu.com — https://baike.baidu.com/item/菇域幽城/69080176 <br> en.namu.wiki — https://en.namu.wiki/w/Shroom%20and%20Gloom <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/paths/ <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/best-cards/ <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/achievements/ <br> shroomandgloom.site — https://shroomandgloom.site/guides/deck-systems/ <br> m.doyo.cn — https://m.doyo.cn/article/549760 |
| 2 | `Shroom and Gloom guide` | intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/shroom-and-gloom-best-early-game-tips-tricks/ <br> m.doyo.cn — https://m.doyo.cn/article/549728 <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/paths/ <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/quests/ <br> gamerview.com.br — https://gamerview.com.br/previews/shroom-and-gloom-preview/ <br> gamerblurb.com — https://gamerblurb.com/guides/shroom-and-gloom-tips-guide-to-survive-longer <br> rogue.site — https://www.rogue.site/editorials/shroom-and-glooms-double-deckbuilding-has-so-much-to-discover/ <br> finalboss.io — https://finalboss.io/shroom-and-gloom-how-to-survive-early-runs-deck-and-upgrade-guide <br> shroomgloom.online — https://shroomgloom.online/beginner-guide/ |
| 3 | `Shroom and Gloom codes` | xmodhub.com — https://www.xmodhub.com/info/zh-tw/guides/shroom-and-gloom-cheats-console-commands/ <br> apocanow.fr — https://www.apocanow.fr/astuces/multi/31788/shroom-and-gloom <br> plitch.com — https://www.plitch.com/ja/games/shroom-and-gloom-519808435588698112 <br> apocanow.it — https://www.apocanow.it/trucchi/multi/31788/shroom-and-gloom <br> community.wemod.com — https://community.wemod.com/t/shroom-and-gloom-cheats-and-trainer-for-steam/378523 <br> apocanow.de — https://www.apocanow.de/cheats/multi/31788/shroom-and-gloom <br> wemod.com — https://www.wemod.com/fr/cheats/shroom-and-gloom-trainers <br> ali213.fhyx.hk — https://ali213.fhyx.hk/item/20873.html |
| 4 | `Shroom and Gloom 攻略` | m.doyo.cn — https://m.doyo.cn/article/549760 <br> m.doyo.cn — https://m.doyo.cn/article/549728 <br> m.f71.com — https://m.f71.com/game/454475.html <br> intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/shroom-and-gloom-best-early-game-tips-tricks/ <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/paths/ <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/quests/ <br> finalboss.io — https://finalboss.io/shroom-and-gloom-how-to-survive-early-runs-deck-and-upgrade-guide <br> gamerblurb.com — https://gamerblurb.com/guides/shroom-and-gloom-tips-guide-to-survive-longer <br> shroomandgloom.site — https://shroomandgloom.site/guides/deck-systems/ |
| 5 | `Shroom and Gloom wiki 中文` | baike.baidu.com — https://baike.baidu.com/item/菇域幽城/69080176 <br> m.doyo.cn — https://m.doyo.cn/article/549760 <br> zhuanlan.zhihu.com — https://zhuanlan.zhihu.com/p/593405689 <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/about/ <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/secret-tunnel/ <br> fhyx.com — https://www.fhyx.com/box/v2/item/20873.html <br> damaogame.com — https://www.damaogame.com/2752.html <br> zhuanlan.zhihu.com — https://zhuanlan.zhihu.com/p/2088053609409799345 <br> nadianshi.com — http://www.nadianshi.com/2026/09/420326 <br> dvg.cn — https://www.dvg.cn/danjizixun/179869.html |
| 6 | `Shroom and Gloom 攻略 ゲーム` | m.doyo.cn — https://m.doyo.cn/article/549760 <br> intoindiegames.com — https://intoindiegames.com/walkthroughs/tips-tricks/shroom-and-gloom-best-early-game-tips-tricks/ <br> m.f71.com — https://m.f71.com/game/454475.html <br> shroom-and-gloom.github.io — https://shroom-and-gloom.github.io/paths/ <br> tech.yahoo.com — https://tech.yahoo.com/gaming/articles/shroom-gloom-deckbuilder-obsession-thanks-162902612.html <br> finalboss.io — https://finalboss.io/shroom-and-gloom-how-to-survive-early-runs-deck-and-upgrade-guide <br> gamerview.com.br — https://gamerview.com.br/previews/shroom-and-gloom-preview/ <br> gamerblurb.com — https://gamerblurb.com/guides/shroom-and-gloom-tips-guide-to-survive-longer |

**域名实测**：
| 域名 | HTTP | sitemap loc | lastmod | 判级 |
|---|---:|---:|---|---|
| `shroomgloom.online` | 200 | 30 | 2026-11-03 | **厚（T）** |
| `shroomandgloom.wiki` | 200 | 37 | 2026-09-16（7.3 周，未在 4 周内更新） | 薄（t） |
| `shroom-and-gloom.github.io` | 200 | 9 | 2026-09-21 | 薄（t） |
| `shroomandgloomguide.com` | 200 | 0（无 sitemap） | — | 未确认，不计分 |
| `shroomandgloom.site` | 200 | 0（无 sitemap） | — | 未确认，不计分 |
| `shroomandgloomwiki.com` / `shroomandgloom.guide` / `shroomandgloomgame.com` | 000 | — | — | 不计 |
| `shroomandgloom.wiki.gg` | 403 | — | — | 不可读，不计分 |

**`P = 1 + 0.5 × 2 = 2.0`（两个无 sitemap 的 200 站未计入 → 实际上限 `P = 3.0`）→ 竞争 3（临界，若两家补测为厚站则触 `P ≥ 3` 硬放弃）。**
**结论：`需采集`**；phase B 评分前 MUST 补测 `shroomandgloomguide.com` / `shroomandgloom.site` 的页数与更新日，再定竞争分。

### 2.4 #310 The Lantern of the Laughless Saint（EA 2026-08-17，1,720 条 90%）

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `The Lantern of the Laughless Saint wiki` | thevideogamedatabase.fandom.com — https://thevideogamedatabase.fandom.com/wiki/The_Lantern_of_the_Laughless_Saint <br> in.ign.com — https://in.ign.com/the-lantern-of-the-laughless-saint <br> ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-skills-and-characters/ <br> kotaku.com — https://kotaku.com/games/lantern-of-the-laughless-saint <br> ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-console-commands/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/ <br> ggguides.com — https://ggguides.com/guide/the-lantern-of-the-laughless-saint-character-creation-and-basic-skills-guide/ <br> mmo13.ru — https://mmo13.ru/games/173040_the-lantern-of-the-laughless-saint |
| 2 | `... guide` | ggguides.com — https://ggguides.com/guide/the-lantern-of-the-laughless-saint-character-creation-and-basic-skills-guide/ <br> ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-skills-and-characters/ <br> ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-console-commands/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/tips/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/walkthrough/ <br> ninewiki.com — https://ninewiki.com/tag/the-lantern-of-the-laughless-saint/ <br> megagames.com — https://megagames.com/trainers/plitch-trainer-for-the-lantern-of-the-laughless-saint <br> lanternsaint.wiki — https://lanternsaint.wiki/ <br> plitch.com — https://www.plitch.com/ro/games/the-lantern-of-the-laughless-saint-509694237055651840 |
| 3 | `... codes` | megagames.com — https://megagames.com/trainers/plitch-trainer-for-the-lantern-of-the-laughless-saint <br> ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-console-commands/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/console-commands/ <br> plitch.com — https://www.plitch.com/pl/games/the-lantern-of-the-laughless-saint-509694237055651840 <br> ninewiki.com — https://ninewiki.com/tag/the-lantern-of-the-laughless-saint/ <br> itch.io — https://itch.io/post/15386974 <br> wemod.com — https://www.wemod.com/fr/cheats/the-lantern-of-the-laughless-saint-trainers |
| 4 | `... 攻略` | ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-skills-and-characters/ <br> ggguides.com — https://ggguides.com/guide/the-lantern-of-the-laughless-saint-character-creation-and-basic-skills-guide/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/tips/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/amphitheater/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/walkthrough/ <br> lanternsaint.wiki — https://lanternsaint.wiki/guides/ <br> megagames.com — https://megagames.com/trainers/plitch-trainer-for-the-lantern-of-the-laughless-saint <br> ninewiki.com — https://ninewiki.com/tag/the-lantern-of-the-laughless-saint/ |
| 5 | `... wiki 中文` | gamelode.vercel.app — https://gamelode.vercel.app/post/4972a1d4-240b-438c-9963-e35e4e777877 <br> nogap.fhyx.hk — https://nogap.fhyx.hk/item/21128.html <br> shop.fhyx.hk — https://shop.fhyx.hk/item/21128.html <br> 4399.com — http://www.4399.com/pcgame/game/412072.html <br> nexusmods.com — https://www.nexusmods.com/thelanternofthelaughlesssaint/mods/1 <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/about/ <br> ninewiki.com — https://ninewiki.com/tag/the-lantern-of-the-laughless-saint/ <br> vgtimes.ru — https://vgtimes.ru/games/the-lantern-of-the-laughless-saint/ |
| 6 | `... 攻略 ゲーム` | ninewiki.com — https://ninewiki.com/guide/the-lantern-of-the-laughless-saint-skills-and-characters/ <br> ggguides.com — https://ggguides.com/guide/the-lantern-of-the-laughless-saint-character-creation-and-basic-skills-guide/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/tips/ <br> thelanternofthelaughlesssaint.online — https://thelanternofthelaughlesssaint.online/amphitheater/ <br> megagames.com — https://megagames.com/trainers/plitch-trainer-for-the-lantern-of-the-laughless-saint <br> plitch.com — https://www.plitch.com/pt/games/the-lantern-of-the-laughless-saint-509694237055651840 <br> lanternsaint.wiki — https://lanternsaint.wiki/ |

**域名实测**：
| 域名 | HTTP | sitemap loc | lastmod | 判级 |
|---|---:|---:|---|---|
| `lanternsaint.wiki` | 200 | 24 | 2026-10-22（2 周内） | **厚（T）** |
| `thelanternofthelaughlesssaint.online` | 200 | 21 | 2026-08-22（>8 周） | 薄（t） |
| `lanternofthelaughlesssaint.wiki` | 200 | 0（无 sitemap） | — | 未确认，不计分 |
| 其余 5 个（`.wiki.gg` / `guide.com` / `wiki.com` / `.guide` / `game.com`） | 403 / 000 | — | — | 不计 |

**`P = 1 + 0.5 × 1 = 1.5` → 竞争 3**（另 1 家 200 但无 sitemap，上限 `P = 2.0`）。
**结论：`需采集`**。

### 2.5 #311 I Know a Guy: Shady Life Simulator（2026-09-25，603 条 89%）

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `I Know a Guy Shady Life Simulator wiki` | aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/updates/ <br> pcgamingwiki.com — https://www.pcgamingwiki.com/wiki/I_Know_a_Guy:_Shady_Life_Simulator <br> mobygames.com — https://www.mobygames.com/game/258503/i-know-a-guy/ <br> mmo13.ru — https://mmo13.ru/games/167583_i-know-a-guy <br> igdb.com — https://www.igdb.com/games/i-know-a-guy <br> insertcoins.press — https://insertcoins.press/en/articles/i-know-a-guy-guide-debutant |
| 2 | `... guide` | insertcoins.press — https://insertcoins.press/en/articles/i-know-a-guy-guide-debutant <br> playgamor.com — https://playgamor.com/i-know-a-guy/ <br> aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/guides/ <br> gamaloplay.com — https://gamaloplay.com/i-know-a-guy-shady-life-simulator/ <br> gamemall.org — https://www.gamemall.org/en/games/popular-wikis/i-know-a-guy-shady-life-simulator?game=7253 <br> chaptercheats.com — https://www.chaptercheats.com/cheats/pc/763237/i-know-a-guy-shady-life-simulator-cheat-codes <br> pcgameguides.wiki — https://pcgameguides.wiki/i-know-a-guy-shady-life-simulator/prisoner-locations <br> aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/shady-jobs-forgery/ |
| 3 | `... codes` | playground.ru — https://www.playground.ru/misc/cheat/i_know_a_guy_shady_life_simulator_tablitsa_32_dlya_cheat_engine_ot_flexy_redaktor_igroka_i_igry-1837629 <br> fearlessrevolution.com — https://fearlessrevolution.com/viewtopic.php?f=4&t=38993 <br> playground.ru — https://www.playground.ru/misc/cheat/i_know_a_guy_shady_life_simulator_tablitsa_20_dlya_cheat_engine_ot_send_redaktor_igroka_i_predmetov-1877509 <br> vgtimes.com — https://vgtimes.com/games/i-know-a-guy-shady-life-simulator/files/cheats/ <br> wemod.com — https://www.wemod.com/fr/cheats/i-know-a-guy-shady-life-simulator-trainers <br> trainersbase.com — https://trainersbase.com/en/other/i_know_a_guy_shady_life_simulator/i_know_a_guy_shady_life_simulator_trainer/ <br> chaptercheats.com — https://www.chaptercheats.com/cheats/pc/763237/i-know-a-guy-shady-life-simulator-cheat-codes |
| 4 | `... 攻略` | insertcoins.press — https://insertcoins.press/articles/i-know-a-guy-guide-debutant <br> playgamor.com — https://playgamor.com/i-know-a-guy/ <br> aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/guides/ <br> playground.ru — https://www.playground.ru/misc/cheat/i_know_a_guy_shady_life_simulator_tablitsa_20_dlya_cheat_engine_ot_send_redaktor_igroka_i_predmetov-1877509 <br> chaptercheats.com — https://www.chaptercheats.com/cheats/pc/763237/i-know-a-guy-shady-life-simulator-cheat-codes <br> gamemall.org — https://www.gamemall.org/en/games/popular-wikis/i-know-a-guy-shady-life-simulator?game=7253 <br> pcgameguides.wiki — https://pcgameguides.wiki/i-know-a-guy-shady-life-simulator/prisoner-locations |
| 5 | `... wiki 中文` | gamemall.org — https://www.gamemall.org/zh/games/popular-wikis/i-know-a-guy-shady-life-simulator?game=7253 <br> gamemall.org — https://www.gamemall.org/zh/guides/i-know-a-guy-shady-life-simulator-first-session-plan <br> steamlease.cn — https://steamlease.cn/gameColumnDetail/65187 <br> tasarot.com — https://tasarot.com/zh/serie/402987153 <br> store.steampowered.com — https://store.steampowered.com/app/4173620/I_Know_a_Guy_Shady_Life_Simulator/ <br> pcgamingwiki.com — https://www.pcgamingwiki.com/wiki/I_Know_a_Guy:_Shady_Life_Simulator <br> aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/ <br> vgtimes.com — https://vgtimes.com/games/i-know-a-guy-shady-life-simulator/ |
| 6 | `... 攻略 ゲーム` | insertcoins.press — https://insertcoins.press/en/articles/i-know-a-guy-guide-debutant <br> playgamor.com — https://playgamor.com/i-know-a-guy/ <br> aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/guides/ <br> chaptercheats.com — https://www.chaptercheats.com/cheats/pc/763237/i-know-a-guy-shady-life-simulator-cheat-codes <br> playground.ru — https://www.playground.ru/misc/cheat/i_know_a_guy_shady_life_simulator_tablitsa_32_dlya_cheat_engine_ot_flexy_redaktor_igroka_i_igry-1837629 <br> gamemall.org — https://www.gamemall.org/en/games/popular-wikis/i-know-a-guy-shady-life-simulator?game=7253 <br> aweswikis.com — https://aweswikis.com/i-know-a-guy-shady-life-simulator/wiki/reputation/ <br> gamaloplay.com — https://gamaloplay.com/i-know-a-guy-shady-life-simulator/ |

**域名实测**：`iknowaguy.wiki` / `.guide` / `guide.com` / `wiki.com` / `game.com` **全部 000（不存在）**；`iknowaguy.wiki.gg` 403（不可读，不计）。

**归类**：`aweswikis.com` 是**多游戏 wiki 农场**（该游戏子树含 updates / guides / shady-jobs-forgery / reputation ≥3 类）→ 按「非独立单游戏站」计**薄 0.5**；`pcgameguides.wiki` / `gamemall.org` 同为农场 → 不计；`insertcoins.press` / `playgamor` / `gamaloplay` 单篇 → 不计；其余为作弊器站 → 不计。

**`P = 0 + 0.5 × 1 = 0.5` → 竞争 4**（无专属域名站，唯一竞争来自通用农场）。
**结论：`需采集`**。

### 2.6 #288 Runika: A World of Little Legends（2026-11-05，93 条 82%，appid 1476680）

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `Runika World of Little Legends wiki` | store.steampowered.com — https://store.steampowered.com/app/1476680/Runika_A_World_of_Little_Legends/ <br> kotaku.com — https://kotaku.com/games/runika-a-world-of-little-legends <br> steamdb.info — https://steamdb.info/app/1476680/screenshots/ <br> weloveit.io — https://weloveit.io/game/1476680/ <br> gamesnavigator.com — https://gamesnavigator.com/game/runika-a-world-of-little-legends <br> grouvee.com — https://www.grouvee.com/games/406716-runika-a-world-of-little-legends/ <br> backloggd.com — https://backloggd.com/games/runika-a-world-of-little-legends/ <br> isitdoneyet.gg — https://isitdoneyet.gg/game/runika-a-world-of-little-legends |
| 2 | `... guide` | steamcommunity.com — https://steamcommunity.com/app/1476680/discussions/0/3960413951795759946/ <br> steamcommunity.com — https://steamcommunity.com/app/1476680/allnews <br> cheatbook.de — https://www.cheatbook.de/files/aworldoflittlelegends.htm <br> weloveit.io — https://weloveit.io/game/1476680/ <br> wap.gamersky.com — https://wap.gamersky.com/ku/little-legends/ <br> backloggd.com — https://backloggd.com/games/runika-a-world-of-little-legends/ <br> playin.gg — https://www.playin.gg/games/a-world-of-little-legends |
| 3 | `... codes` | cheatbook.de — https://www.cheatbook.de/files/aworldoflittlelegends.htm <br> playin.gg — https://www.playin.gg/games/a-world-of-little-legends <br> kotaku.com — https://kotaku.com/games/runika-a-world-of-little-legends <br> gamesnavigator.com — https://gamesnavigator.com/game/runika-a-world-of-little-legends <br> barter.vg — https://barter.vg/i/142408/ <br> store.steampowered.com — https://store.steampowered.com/app/1476680/Runika_A_World_of_Little_Legends/ <br> ku.gamersky.com — https://ku.gamersky.com/2021/little-legends/ <br> dekudeals.com — https://www.dekudeals.com/items/a-world-of-little-legends |
| 4 | `... 攻略` | cheatbook.de — https://www.cheatbook.de/files/aworldoflittlelegends.htm <br> steamcommunity.com — https://steamcommunity.com/app/1476680/discussions/0/3960413951795759946/ <br> steamcommunity.com — https://steamcommunity.com/app/1476680 <br> dnabbs.yingxiong.com — https://dnabbs.yingxiong.com/pc/detail/779954817412891502（**疑似撞名**） <br> wiki.ruarua.ru — https://wiki.ruarua.ru/index.php?title=攻略（**疑似撞名：其他 ARPG 攻略 wiki**） <br> wap.gamersky.com — https://wap.gamersky.com/ku/little-legends/ <br> playin.gg — https://www.playin.gg/games/a-world-of-little-legends |
| 5 | `... wiki 中文` | ku.gamersky.com — https://ku.gamersky.com/2021/little-legends/ <br> wap.gamersky.com — https://wap.gamersky.com/ku/little-legends/ <br> store.steampowered.com — https://store.steampowered.com/app/1476680/Runika_A_World_of_Little_Legends/ <br> steamdata.ai — https://steamdata.ai/zh-CN/game/1476680/runika-a-world-of-little-legends <br> steamrecs.io — https://steamrecs.io/zh/game/1476680 <br> backloggd.com — https://backloggd.com/games/runika-a-world-of-little-legends/ <br> weloveit.io — https://weloveit.io/game/1476680/ <br> gamesnavigator.com — https://gamesnavigator.com/game/runika-a-world-of-little-legends |
| 6 | `... 攻略 ゲーム` | cheatbook.de — https://www.cheatbook.de/files/aworldoflittlelegends.htm <br> steamcommunity.com — https://steamcommunity.com/app/1476680/discussions/0/3960413951795759946/ <br> wap.gamersky.com — https://wap.gamersky.com/ku/little-legends/ <br> weloveit.io — https://weloveit.io/game/1476680/ <br> store.steampowered.com — https://store.steampowered.com/app/1476680/Runika_A_World_of_Little_Legends/ <br> backloggd.com — https://backloggd.com/games/runika-a-world-of-little-legends |

**域名实测**：`runika.wiki` / `runika.guide` / `runikaguide.com` / `runikawiki.com` / `runikagame.com` **全部 000**；`runika.wiki.gg` 403（不可读，不计）。

**`P = 0` → 竞争 5**（6 条查询全部返回聚合站/商店页/社区讨论，无一家专门攻略站）。
**结论：`需采集`**。**注意**：本作 appid 1476680 属老 appid、SERP 中出现 `cheatbook.de` 的旧名 `A World of Little Legends` 与 gamersky 2021 年条目 → 采词时 MUST 同时测 `Runika` 与 `A World of Little Legends` 两种写法，否则锚定率会虚低。

### 2.7 #306 Last Inspection（2026-11-05，10 条 100%，appid 4586230）

| # | 查询 | 结果（域名 — URL） |
|---|---|---|
| 1 | `Last Inspection wiki` | weloveit.io — https://weloveit.io/game/4586230/ <br> fr.ign.com — https://fr.ign.com/last-inspection <br> gamechosun.co.kr — https://www.gamechosun.co.kr/webzine/article/view.php?no=227192 <br> m.fhyx.hk — https://m.fhyx.hk/item/20207.html <br> questlog.app — https://questlog.app/games/last-inspection <br> gamerankr.com — https://www.gamerankr.com/games/465760-Last-Inspection <br> wiki.ross-tech.com / wiki.foreforums.com / wiki.digitalprivacy.diy — 汽修/隐私设备检修 wiki（**撞名**） |
| 2 | `Last Inspection guide` | destructoid.com — https://www.destructoid.com/how-to-always-get-perfect-inspection-in-quarantine-zone-the-last-check/（**撞名：Quarantine Zone: The Last Check**） <br> casualgameguides.com — https://casualgameguides.com/walkthroughs/quarantine-zone-the-last-check/exact-inspection-answers-verdicts（**撞名**） <br> gamersegment.com — https://www.gamersegment.com/the-last-check-how-to-get-a-quality-check/（**撞名**） <br> fr.vgtimes.com — https://fr.vgtimes.com/guides/145633-zone-de-quarantine-le-guide-des-dernires-fin-de-verification（**撞名**） <br> 0xzx.com / zh-page-jisu.com / ims-handbook.cenosco.com / haco-parts.com / thedeepdraft.com / ex-reg.com — 工业检验（**撞名**） |
| 3 | `Last Inspection codes` | 返回 10 条**全部为纽约餐饮/环保检验记录 PDF 与车检错误码**，无一条游戏相关（撞名） |
| 4 | `Last Inspection 攻略` | zh.vgtimes.com ×2 — `隔离区：最后检查` 攻略（**撞名**） <br> 0xzx.com ×2 / 9game.cn / news.17173.com ×2 / things.recmg.com / m.doyo.cn / wap-dongdongesports.com — 全部指向 `Quarantine Zone: The Last Check`（**撞名**） |
| 5 | `Last Inspection wiki 中文` | 返回 10 条全部为知乎制造业「末件检验 / Final Inspection」质量管控文章与工程文档（**撞名**） |
| 6 | `Last Inspection 攻略 ゲーム` | zh.vgtimes.com ×2 / things.recmg.com / m.doyo.cn / 9game.cn / news.17173.com — `Quarantine Zone` 撞名；ku.gamersky.com — https://ku.gamersky.com/2026/last-inspection/ ；globalgamejam.org — https://globalgamejam.org/games/2026/last-inspection-3（GGJ 同名作品） |

**域名实测**：`lastinspection.wiki` / `.guide` / `guide.com` / `wiki.com` / `game.com` **全部 000**；`lastinspection.wiki.gg` 403（不可读，不计）。

**`P = 0` → 竞争 5**，但**6 条查询里 5 条被 `Quarantine Zone: The Last Check` 与工业检验词完全占据** → 这是**品牌污染**而非空位。
**结论：`需采集`**，采词时 MUST 测三种写法：`Last Inspection game` / `Last Inspection <发行商或副标题>` / `Last Inspection horror`；若锚定率 <30%，按 §四 判「品牌不成立」→ 放弃，**MUST NOT 用「有效词少」直接判需求低**。

---

## 3. 域名实测汇总（§3.3）

| 候选 | 探测域名（6 个） | 200 且有内容 | 判定影响 |
|---|---|---|---|
| #288 Runika | runika.wiki / .wiki.gg / guide.com / wiki.com / .guide / game.com | 0（5×000 + 1×403） | `P = 0` |
| #306 Last Inspection | lastinspection.* 同上 6 个 | 0（5×000 + 1×403） | `P = 0`（但撞名污染） |
| #307 Sandustry | SERP 已直接返回 ≥10 家在线专属站，未另探 | ≥10 | `P ≥ 3` → 放弃 |
| #308 Shroom and Gloom | shroomandgloom.wiki 200 / guide.com 200 / wiki.gg 403 / 其余 000；另测 github.io 200、.site 200、shroomgloom.online 200 | 5 | `P = 2.0`（2 家无 sitemap 未计） |
| #309 Funnel Runners | funnelrunners.wiki 200 / .wiki.gg 403 / 其余 000；另测 funnel-runners.wiki 200、funnelrunners.co 200 | 3（实为 2 站） | `P = 1.0` |
| #310 Lantern | lanternofthelaughlesssaint.wiki 200 / 其余 000 + 1×403；另测 .online 200、lanternsaint.wiki 200 | 3 | `P = 1.5` |
| #311 I Know a Guy | iknowaguy.* 6 个 | 0（5×000 + 1×403） | `P = 0.5`（唯一竞争是通用 wiki 农场） |

> `403` 一律按 Profile「不可读，不计分但写进报告」处理；`000`（NXDOMAIN/超时）一律不计。

---

## 4. 竞争检查结论（仅 7 个已跑 SERP 的候选）

| # | 候选 | SERP 前 10 专属站 | `P = T + 0.5t` | 竞争档 | 结论 |
|---:|---|---|:--:|:--:|---|
| 307 | Sandustry | T=6 / t=5 | **8.5** | 0 | ❌ **硬放弃** |
| 308 | Shroom and Gloom | T=1 / t=2（另 2 家未确认） | 2.0（上限 3.0） | 3 | ⏳ 需采集；phase B 补测 2 家 |
| 310 | Lantern | T=1 / t=1（另 1 家未确认） | 1.5（上限 2.0） | 3 | ⏳ 需采集 |
| 309 | Funnel Runners | T=0 / t=2 | 1.0 | 4 | ⏳ 需采集 |
| 311 | I Know a Guy | T=0 / t=1 | 0.5 | 4 | ⏳ 需采集 |
| 288 | Runika | T=0 / t=0 | 0 | 5 | ⏳ 需采集 |
| 306 | Last Inspection | T=0 / t=0 | 0 | 5（但撞名污染） | ⏳ 需采集 |

**临界提示（交主 Agent 留档）**：#308 若 `shroomandgloomguide.com` / `shroomandgloom.site` 补测为厚站，`P = 2 + 0.5×2 = 3.0` → 触 `P ≥ 3` 硬放弃；#310 若 `.online` 站补测为厚，`P = 2.0`，按 §2.3 映射落到「2 家厚站，难」档（竞争 2）。两处都在 phase B 采词前先补测。

---

## 5. 需采集清单（机器可读，供主 Agent 直接派研究员）

格式：`slug | 官方写法 | genre | 采词时点/优先级`

```
runika | Runika: A World of Little Legends | farm-sandbox RPG | P1 现在（93 条评测；另测旧名 A World of Little Legends）
shroomandgloom | Shroom and Gloom | roguelite-deckbuilder | P1 现在（EA 在营，1,486 条）
funnelrunners | Funnel Runners | co-op-survival | P1 现在（EA 在营，2,485 条）
lanternofthelaughlesssaint | The Lantern of the Laughless Saint | co-op-rpg | P1 现在（EA 在营，1,720 条）
iknowaguy | I Know a Guy: Shady Life Simulator | life-sim | P1 现在（603 条）
lastinspection | Last Inspection | horror | P1 现在（10 条；撞名严重，须测 Last Inspection game 写法）
duat | Duat: Beyond Light & Shadow | action-adventure | P2 2026-11-12（发售 D+7）
voidhold | VOIDHOLD: Squad Survival Roguelite | roguelite | P2 2026-11-12
gloamfall | Gloamfall | arpg-roguelike | P2 2026-11-12
dustanddiamonds | Dust & Diamonds | mining-sim | P2 2026-11-12
ironholm | Ironholm: Reign of the Isles | rts | P2 2026-11-12
basketsandblooms | Baskets and Blooms | farming-sim | P2 2026-11-12
tilldeathrollsusapart | till death ROLLS us apart | roguelite-deckbuilder | P2 2026-11-12
floaterra | Floaterra | automation-sim | P2 2026-11-12
nightcapalchemist | Nightcap Alchemist | roguelite-deckbuilder | P2 2026-11-12
chroniclesofveldoria | Chronicles of Veldoria | turn-based-rpg | P2 2026-11-12
ashfall | Ashfall | survival-arpg | P2 2026-11-12（撞名：同名 Fallout 76 mod / 2023 同名作）
cruzado | Cruzado | action-roguelite | P2 2026-11-12
imperialkingdoms | Imperial Kingdoms | 4x-strategy | P2 2026-11-12
kpopidolfactory | KPOP Idol Factory | management-sim | P2 2026-11-12
cabinetfever | Cabinet Fever | tycoon-sim | P2 2026-11-12（31 台内置机台可拆实体页）
shelterra | Shelterra the Skyworld | jrpg | P3 发售/解锁 D+7（KEMCO，抓取时未解锁）
tanuki | TANUKI: Pon's Summer | adventure-sim | P3 2026-11-17（发售 11-10）
skieo | Ski-E-O! Ski Resort Tycoon | tycoon-sim | P3 2026-11-19（发售 11-12）
crimsonsolstice | Crimson Solstice | narrative-horror | P3 2026-11-13（发售 11-06）
captive3000 | Captive 3000 | action-adventure-rpg | P3 发售/解锁 D+7（抓取时未解锁）
```

**合计 26 个**（P1 6 / P2 15 / P3 5）。采词命令示例（研究员执行，非本岗）：

```
node scripts/harvest-keywords.mjs --game "Shroom and Gloom" --slug shroomandgloom --genre roguelite-deckbuilder --write
```

---

## 6. 本轮未做 / 交接

**未做（MUST NOT 误解为遗漏）**：
1. **未采词** —— 采词是关键词研究员职责（`docs/agents/13` / `14`）。
2. **未打四维分** —— 26 个候选无 `keyword-results/{slug}.md`，按 §2.2 / Profile「MUST NOT 给没采过词的候选打分」。
3. **未记候选级 Trends** —— 无候选进评分；按 2026-11-05 晚轮先例，不跑 Trends、不编造曲线（`docs/STRATEGY-选词与评分.md` §2.5.1 的 ①②③④ 在 phase B 随评分一并记录）。
4. **未算成本/回本** —— 属 phase B（§六 成本模型）。
5. **23 个候选未跑 SERP** —— 评测 0–4 条或未发售，需求不可判定，SERP 留到采词后（phase B）；本轮不写「零 wiki」结论。

**交接给主 Agent**：
- 派研究员按 §5 清单采词，P1 六个（#288 / #306 / #308 / #309 / #310 / #311）今天可派；P2 统一排 2026-11-12（11-05 批次 D+7）。
- 采词回来后 phase B：6 条 SERP（剩余 23 个）+ 域名实测 + 四维评分 + Trends 四项 + 成本表。
- **#307 Sandustry 已判放弃，不派采词**（省一次采词成本；依据见 §2.1）。

---

## 7. 规则闭环建议（交主 Agent 决定是否入库）

| 观察 | 建议 | 依据 |
|---|---|---|
| 本轮 7 个 SERP 里，只有 #307 有可用竞争；其余 6 个专属域名多数 000，SERP 靠聚合站填充 | 「有评测数 ≥10」比「SERP 有结果」更能筛出值得分析的新游 | #288/#306 都是 6 条查询 0 专属站 |
| `aweswikis.com` / `ninewiki.com` / `pcgameguides.wiki` / `gamemall.org` 反复出现，为多游戏攻略农场 | 竞争检查需明确「多游戏农场的单游戏子树」算薄站还是非专门；当前临时按薄 0.5 计 | 本报告 §2.5 / §2.4 |
| 新游 0–4 条评测时 Suggest 必然滞后（11-05 晚轮 30/30 已实测） | 分析轮对「发售 <7 天」的候选应直接标 `需采集` 并排 D+7，不做当日 SERP/采词 | `selection-2026-11-05-evening.md` |
