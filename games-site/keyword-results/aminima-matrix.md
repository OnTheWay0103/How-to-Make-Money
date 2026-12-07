# Am I Nima — Page Matrix

> 站点：`aminimawiki`（https://aminimawiki.vercel.app）｜游戏：Am I Nima（Steam appid 3224600）
> 采集来源：`keyword-results/aminima.md`（2026-12-08，69 独立词 / 20 攻略型，品类 default）
> 事实基线（2026-12-08 抓取）：Steam 商店页（appid 3224600）、Steam Index 镜像、TheBigBois 评测、ProdigyGamers 结局指南、IndieWalkthrough 密码页、tposegaming 词条页、Wikipedia 条目摘要。
> SERP 竞争：`P_eff = 2`（`aminima.wiki` 与 `aminima-guide.wiki` 两个专属站，已落 `logs/serp-verdicts.json`）——故本站走「更全的答案/配方 + 澄清误区」，不抄竞对。

## 分组（MECE）

| 分组 | 覆盖需求 | 不包含 |
|---|---|---|
| Onboarding | 前几小时怎么玩、五天的测试结构、绿色/白色词、常见错误 | 词条配方细节、结局分支 |
| Word System | 词库怎么合并、已确认配方、隐藏词位置、总词数口径 | 具体结局触发 |
| Memory System | 记忆磁带、梦境暗示词（prophetic words）、跨周目机制 | 结局 verdict 选择 |
| Story Outcome | 11 个结局的名称与触发、结局数争议 | 完整剧情解析 |
| Puzzle & Locks | 地下室/实验室门密码、卧室柜 POND、各「code」查询归一 | 兑换码（本作买断制无） |
| Cast | Nima、母亲 Annabelle Lee、父亲、the Stranger/寄生体 | 剧情反转细节 |
| Lore | 完整剧情解析、Marrella 寄生反转、主题 | 机制数据 |
| Facts | 发售/价格/Demo 时长/通关时长/平台/引擎/联机/语言 | 攻略分支 |

> 禁止大空类：本表不使用 `gameplay` / `general` / `tips` 作为分组名；`aminima-beginner-guide` 属 Onboarding。

## 内页清单

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `aminima-beginner-guide` | am i nima guide / walkthrough / beginner guide / tips / demo guide | 前几小时怎么玩：五天结构、测试怎么过、绿色/白色词、省钱错误 | beginner | P0 | Steam 商店页 + TheBigBois 评测 + IndieWalkthrough | 1,500 |
| `aminima-words` | am i nima all words / words / word combinations / how many words | 词库怎么合并、已确认配方、隐藏词位置、为什么 212/224/230+ 对不上 | mechanics | P0 | Steam 商店页（"more than 230 unique words"）+ tposegaming 词条页 + IndieWalkthrough | 1,600 |
| `aminima-endings` | am i nima endings / all endings / ending explained / good ending / true ending | 11 个结局怎么拿、四类分支、结局数为何有 7/11/13 三种说法 | endings | P0 | Steam 商店页 + ProdigyGamers 结局指南 + VKPlay（7 结局争议） | 1,600 |
| `aminima-memories` | am i nima all memories / all prophetic words / memories | 二周目记忆磁带怎么解锁、梦境暗示词、已确认配方与缺失项 | collection | P0 | tposegaming 词条页 + IndieWalkthrough 密码页 + Steam 商店页 | 1,300 |
| `aminima-puzzle-solutions` | am i nima basement code / door code / lab code / locker code / safe code | 只有两把锁：地下室 44416664 与卧室柜 POND；其余 code 查询归一 | codes | P0 | IndieWalkthrough 密码页 + tposegaming 母亲页 + Steam 成就页（Bunker） | 1,300 |
| `aminima-characters` | am i nima characters / dad / parasite / mom | Nima、Annabelle Lee、父亲、the Stranger/寄生体、James Pond 是谁 | characters | P0 | Steam 商店页 + Wikipedia 条目 + TheBigBois 评测 | 1,300 |
| `aminima-story-explained` | am i nima game explained / full story / horror game | 完整剧情与 Marrella 寄生反转、结局含义（剧透警告） | lore | P0 | Wikipedia + ProdigyGamers + Steam 商店页 | 1,500 |
| `aminima-faq` | am i nima release date / price / demo length / how long / steam / platform / engine | 发售/价格/Demo 时长/通关时长/平台/引擎/联机/语言等事实问答 | faq | P0 | Steam 商店页 + Steam Index + TheBigBois + HowLongToBeat | 1,300 |

## 长尾覆盖

- **P0 词 1:1 落地**：上表 8 行全部 P0，全部有独立内页，覆盖率 100%。
- 未单独立页、但由现有页吸收的同义词：
  - `code / codes / demo code / basement code / basement door / basement lock / basement door code / door code / lab code / lab door code / locker code / safe code` → `aminima-puzzle-solutions`（买断制无兑换码；这些词是**谜题门/保险箱答案**）
  - `all endings / endings / endings guide / endings explained / all endings explained / all endings guide / how many endings / ending explained / game ending / good ending / true ending / fissure ending / symbiosis ending / demo ending / demo endings` → `aminima-endings`
  - `all words / words / all memories / all prophetic words` → `aminima-words`（词库）与 `aminima-memories`（磁带/梦境词）
  - `game explained / full story / horror game / parasite` → `aminima-story-explained`
  - `characters / dad / mom` → `aminima-characters`
  - `release date / full game release / full game release date / full release / full release date / game release date / release date full game / release date reddit / price / cost / game price / steam price / how much will am i nima cost / demo / demo length / how long is am i nima demo / game length / steamdb / ps5 / multiplayer / co op / updates / game engine / full game / game / video game / ho games / wiki / reddit / games like am i nima / tv tropes / update` → `aminima-faq`（事实类，逐条答）
  - `demo guide / demo walkthrough` → `aminima-beginner-guide`（有 Demo 专属小节）
- **待数据再补 P1（D+60 复核前）**：`aminima-achievements`（18 项成就）、`aminima-tomato-boy`（Tomato Kingdom 200+ 角色）、`aminima-all-endings-route`（逐日 walkthrough）。关键词报告里暂无独立高频词，按 GSC 数据再加。

## 事实标注约定

- **结局数争议**：多数指南（ProdigyGamers、Indiatimes、tposegaming、gamebrief）报 **11**；VKPlay 报 **7**；steamtoday 报 **13**。页面按「广泛报道为 11，另有两种口径」呈现，MUST NOT 二选一当定论。
- **词数争议**：Human Dictionary 成就按 **212** 计（V1.0.6/1.0.8 后）；发售期报道与旧攻略写 **224**；Steam 商店文案称 "more than 230 unique words"；社区全表（含 Tomato Boy）**447**。页面写清四个口径，MUST NOT 把 224 当唯一真相。
- **SERP 竞争 P=2**（两个专属站）——内容差异化：本站澄清「只有两把锁」「结局数三种口径」「词数四个口径」，并给出跨周目记忆机制，不逐字复述竞对。
- 无源数字/机制一律 `[Unconfirmed]`，不写成事实。
