# Queen's Domain — 页面矩阵

> 建站任务：BUILD-2026-11-25-queensdomain
> 词表来源：`keyword-results/queensdomain.md`（2026-11-25 采集，独立词 111 / 攻略型词 29）
> **剔除**：5 条 `queen's domain crossword*` 是填字游戏撞名噪声，不进矩阵（与 `docs/STRATEGY-选词与评分.md` 的撞名检查一致）。
> 游戏事实：Queen's Domain，Steam appid 1799840，Freshly Baked Games LLC 开发 / Future Friends Games 发行，2026-10-30 发售，第一人称动作 RPG（King's Field 风格），PC / PS5 / Xbox Series X|S / Switch 2，$19.99。
> 素材口径：官方 = Steam 商店页（app 1799840）+ Steam Demo 页（app 4081520）；社区/媒体只作交叉验证，标 `Community` / `Editorial`。
> 分工原则：事实词（release / price / platform / demo / multiplayer / performance）全部收敛到 `/faq` 与 `faq` 行；6 篇攻略只写玩家真会反复查的玩法问题。

## 分组（MECE）

- **A 开局与系统**：第一小时做什么、Power Meter 战斗、存档、状态、商店
- **B 装备与成长**：50+ 近战 / 20+ 投掷、等级 10 进化、3+3 装备位、武器获取
- **C 敌人与卡点**：Boss 顺序与打法、Tower of Knowledge 全流程与谜题
- **D 探索与收集**：无地图导航、5 个 Treasure Room、Keystone 链
- **E 结局与完成度**：4 个结局、Memento / 骷髅、53 成就
- **F 事实问答**：发售、价格、平台、性能、Demo、联机、销量（收敛到 1 页 + `/faq`）

> 说明：C 组内「Boss 清单」与「Tower 流程」是两个独立意图——前者搜「打谁、按什么顺序」，后者搜「这栋楼怎么走、谜题怎么解」，不合并。

## 内页清单

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| beginner-guide | queen's domain beginner guide / starter guide / progression guide | 第一小时：Power Meter 怎么用、为什么不能贪刀、Crystal Monument 手动存档、9 种状态、食物永久加点、商店何时开、早期别做什么 | beginner | P0 | A: Steam 商店页 + Demo 页；B: SIFTER 评测（无自动存档/无地图）；C: Showgamer 新手篇（Power Meter/状态/食物） | 1,400 |
| weapons-and-evolutions | queen's domain weapon tier list / wiki weapons / best weapon | 武器怎么升级（命中给经验，每级 +3%，10 级 +30% 并进化）、3 近战 + 3 投掷、投掷充能机制、哪些武器值得练到 10、进化名与获取点 | tier-list | P0 | A: Steam 商店页（50+ 近战 / 20+ 投掷）；C: Showgamer 武器篇（等级/进化/获取表）+ RPG Site（战斗手感） | 1,500 |
| all-bosses | queen's domain all bosses / bosses / first boss / final boss / whale boss | Boss 顺序与打法：Shrine Guardian → Dagoom → Necronomicon → 城堡双领主 → Queen Siraatsu → Soul of Sipeha；弱点、掉落、哪些可选 | boss-or-mechanic | P0 | A: Steam 商店页（100+ 敌人/ Boss）；B: Tpose 的 Boss 篇 + GameTrek 列表；C: CDKeyPrices 终盘 HP/弱点 | 1,500 |
| tower-of-knowledge-walkthrough | queen's domain tower of knowledge walkthrough / guide / book puzzle / basement | 第三大区全流程：三座石像鬼信标、Storm Gem、旋转楼梯、Manticore、七石像鬼谜题（III + VII）、禁忌档案、肉墙/Acid Vial、Necronomicon、6 本书与书架顺序 | boss-or-mechanic | P0 | A: Steam 商店页；B: Showgamer Tower 全流程 + Tpose 书架谜题；C: Prima 石像鬼解法 | 1,600 |
| map-and-treasure-rooms | queen's domain full map / game map / treasure rooms / keystone | 游戏内没有地图，怎么认路；5 个 Treasure Room（2 Blood / 2 Velvet / 1 Jade）位置、钥匙链、奖励、Ancient Coins 成本；社区地图现状 | boss-or-mechanic | P0 | A: Steam 商店页（互联岛屿/隐藏秘密）；B: Showgamer + games.gg 宝库篇；C: SIFTER（无地图） | 1,400 |
| endings-and-achievements | queen's domain ending 4 / all endings / platinum guide / trophy guide | 4 个结局的武器条件与推荐顺序（1→2→3→4）、Memento ×8、69 个 Strange Silver Etched Skulls、结局后可继续同一存档、53 成就分类 | boss-or-mechanic | P0 | A: Steam 商店页；B: Vaagame 结局篇 + Tpose 结局篇；C: TrueAchievements / 100pguides 奖杯表 | 1,500 |
| faq（route `/faq`，非 `content/guides`） | queen's domain release date / price / ps5 / switch 2 / xbox / demo / multiplayer / steam deck / game pass / game length / sales | 买前事实：发售日 2026-10-30、$19.99、四平台、无联机、Demo 2025-12-04（约 1 小时、进度不继承 `[Unconfirmed]`）、各平台性能、40+ 小时、Metacritic 88、两周 20 万销量 | faq | P0 | A: Steam 商店页 + Demo 页；C: RPG Site 平台对比 + NoobFeed/Game*Spark 销量 | 1,200 |

> P0 = 7 行：6 篇 `content/guides/*.md` + 1 个路由页 `/faq`。矩阵的 P0 词必须 1:1 有落地页；`/tier-list` 是装备优先级的编辑排序页（见下），不单列词。

## P1（D+30 内按数据补，不在首批）

| 页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源（≥2） |
|---|---|---|---|---|---|
| ancient-world-walkthrough | queen's domain ancient world walkthrough | Ancient World 区域路线、Josami Lord Saijha、出口与捷径 | boss-or-mechanic | P1 | A: Steam 商店页；B: Showgamer / Tpose 区域篇 |
| deimpo-mausoleum-walkthrough | queen's domain mausoleum walkthrough | Deimpo Mausoleum：Poenir & Duenir、Noble Sentinel、Blood Moon、Jade 宝库入口 | boss-or-mechanic | P1 | A: Steam 商店页；B: Showgamer 宝库篇 + Tpose Boss 篇 |
| demo-guide | queen's domain demo walkthrough / demo length / demo secrets | Demo 含什么、能否继承、和正式版差异 | faq | P1 | A: Demo 商店页；B: Steam 讨论区 |
| bestiary-and-monsters | queen's domain 188 monsters / bestiary | 188 种怪物的区域分布与经验值、Bestiary 用法 | boss-or-mechanic | P1 | A: Steam 商店页（100+）；B: Showgamer 188 怪物表 |
| ancient-coins-and-shop | queen's domain ancient coins / shop items | Ancient Coins 刷法、Umbada 商店清单、哪些值得买 | beginner | P1 | A: Steam 商店页；B: Showgamer 武器/新手篇 |
| patch-notes | queen's domain patch notes / update | 1.01.05–1.01.07 修了什么、Steam Cloud 挑战数据 | faq | P1 | A: Steam 公告流；B: 社区汇总 |

## 不建 / 已排除

| 词 | 处理 | 理由 |
|---|---|---|
| `queen's domain crossword*`（5 条） | 排除 | 填字游戏撞名，与游戏无关 |
| `queen's domain character creation` | 不单建 | 游戏是固定主角（Commander Ekonta 开场、无角色创建器），该词是品牌混淆；在 beginner 页一句话说明 |
| `queen's domain game pass` | 并入 `/faq` | 无 Game Pass 证据，按「未见官方上架」回答 |
| `queen's domain beyond` / `the call from beyond` | 暂不建 | 指向不明（可能是别的作品/资料片传闻），无官方来源；不猜 |
| `queen's domain peha` / `fossilized fish` / `mimic` / `splash hammer` | 并入对应页 | 单词条，作为武器/收集小节出现，不单独开页 |
| `queen's domain multiplayer` | 并入 `/faq` | 官方标注 Single-player，没有联机页可写 |

## P0 覆盖口径

- 7 个 P0 行逐行 1:1 落地：6 个 slug 与 `queensdomainwiki/content/guides/*.md` 同名；`faq` 行落到 `queensdomainwiki/app/faq/page.tsx`。
- 每篇 `keywords` 数组必须含本行「目标搜索词」的实词，便于 `scripts/keyword-coverage.mjs` 复核。
- 事实词（release / price / platform / performance / demo / multiplayer / sales）只出现在 `/faq` 与 `beginner-guide` 的一句交叉引用里，MUST NOT 在 6 篇攻略里重复成段。

## 2026-12-05 改进落地（P0 + P1）

数据依据：GSC 11-07~12-05（8,867 曝光 / 72 点击 / CTR 0.8%），详见 `others/queensdomain-改进计划-2026-12-05.md`。

### P0：已有页面改造（不新增 URL）

| 页面 | 改动 | 目标词 |
|---|---|---|
| `map-and-treasure-rooms` | 标题加 All Chests；新增「All chests vs 5 treasure rooms」节（Emptied Coffers 成就、可核实特殊宝箱、公开地图不完整） | queen's domain all chests / all chest locations / every chest |
| `endings-and-achievements` | 标题改 How to Get Each；首屏加 ending 2/3/4 速查 | queen's domain ending 2 / how to get ending 2 |
| `all-bosses` | 标题加 in Order；首屏注明 whale boss = Dagoom | queen's domain all bosses in order / whale boss |
| `tower-of-knowledge-walkthrough` | 标题加 Puzzles；首屏加 11 步路线表 | tower of knowledge walkthrough / puzzle / books |

### P1：新增页面

| slug | 目标词 | 来源 | 状态 |
|---|---|---|---|
| `shop-and-ancient-coins` | what to buy first / ancient coins / sell treasures | queensdomain.org NPC&shop + outputlag key items + Steam | 已写 |
| `key-items-and-lenses` | trident keys / storm gem / mask of second sight | queensdomain.org trident/mask + outputlag key items + Steam | 已写 |
| `ancient-world-walkthrough` | ancient world walkthrough / lost king ojama | queensdomain.org ancient world + areas | 已写 |
| `deimpo-mausoleum-walkthrough` | mausoleum walkthrough / mausoleum boss | outputlag mausoleum + queensdomain.org areas | 已写 |
| `siraatsu-castle-walkthrough` | siraatsu castle bosses / castle lords | outputlag castle + 站内 all-bosses | 已写 |
| `silver-skulls-and-mementos` | silver skull locations / memento mirror / all heads | outputlag skulls + mementos | 已写 |

> 口径：新页每篇 ≥1,200 词、≥2 来源且 ≥1 官方（Steam 商店页）；社区数字标 `community-reported`；MUST NOT 编造数量/HP/名称。
