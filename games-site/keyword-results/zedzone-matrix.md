# ZED ZONE — 页面矩阵（词 → 页 → 意图 → 素材 → 优先级）

> 输入（只读）：`keyword-results/zedzone.md`（2026-11-11 采集；49 独立词，攻略型 16，噪声率 45.6%）。
> 上游交接：`.agent/daily-scan-2026-11-11.md` §候选分析员复核（R2）·建站简报。
> 规则：`docs/STRATEGY-内容生产.md` §二（MECE / 一个搜索意图一行 / 禁大空类）、§三（双源素材）。
> 素材 ID 见 `keyword-results/zedzone-sources.md`（A=官方 / B=社区 / C=媒体）。
> 首批 P0 共 **8 行**，目标总词数 **12,300**（单篇 ≥1,200）。

## 0. 事实基线（写稿直接引用，全部来自官方，2026-11-11 核）

| 字段 | 值 | 来源 |
|---|---|---|
| 官方写法 | `ZED ZONE`（全大写，Steam 标题即此） | A1 |
| 开发商 / 发行商 | Leven Liu（单人开发）/ INDIECN | A1 |
| 1.0 发售日 | Steam 商店页 **Nov 5, 2026**（美区显示）；官方公告写 **November 6, 2026 (UTC+8)** —— 同一时刻的两个时区写法，不是冲突 | A1 + N1/N2 |
| EA 首发 | Steam 商店页 `Early Access Release Date: Mar 29, 2023`（简报记 2023-03-30，差 1 天 = 时区） | A1 |
| 价格 | $11.99 → **40% off $7.19**；商店页 `Offer ends November 19`（时区未标注 → 不可判定） | A1 |
| 评测 | 全部 **4,109 条 / 3,371 条好评（82.0%）**，评级 **Very Positive**；近 30 天 566 条 / 451 好评（79.7%）Mostly Positive；英文 844 条 / 83% | A1 |
| 在线人数 | **6,684**（2026-11-11 10:58 UTC，Valve 官方 API） | A4 |
| 平台 | **仅 Windows**（windows=true / mac=false / linux=false）；无任何主机版官方记录 | A1 |
| 玩法 | 2D 俯视像素风僵尸末日生存沙盒；坠机开局，搜刮、制作、建基地、打僵尸与机械体 | A1 + N2 |
| 语言 | 12 种：英 / 简中 / 法 / 德 / 西(西) / 日 / 韩 / 波 / 葡(巴) / 葡(葡) / 俄 / 西(拉美) | A1 |
| 系统需求 | 最低 Win XP、i3/R3、2 GB、GTX 660、DX10、300 MB；推荐 Win 10、i7/R7、8 GB、GTX 1060、DX11、500 MB | A1 |
| 联机 | Single-player / Multi-player / Co-op / Online Co-op / LAN Co-op；1.0 支持 **最多 8 人**（默认 4，房主可调；Horde 模式上限 4） | A1 + N2 |
| 其他特性 | Full controller support、Steam Workshop、Steam Cloud、Family Sharing | A1 |
| 品类标签 | Action / Indie / RPG / Simulation | A1 |

> 简报里「评测 830 vs 441」的冲突已用官方页解决：**4,109 条全部评测、82% 好评**。830 与 441 都是第三方索引样本，不采用。
> `Steam Deck 兼容等级`、`折扣结束的时区`、`主机版计划` 三项官方无数据 → 写 `不可判定`，MUST NOT 用第三方补。

## 1. 分组总览（MECE）

| # | 分组 | 行数 | 覆盖的需求面 |
|---|---|---:|---|
| A | 上手（第一小时到第一周） | 1 | 开局顺序、教程在哪、先建什么、常见早期致死原因 |
| B | 生存核心机制 | 1 | 水（脏水→净水）、睡眠、体温/能量、季节与辐射 |
| C | 建造与地图 | 1 | 体素建造、电力、防御、安全区、地图/PDA 与航点 |
| D | 战斗与装备 | 2 | 枪械改装与磨刀石；技能树/属性/最强 build |
| E | 作弊与控制台 | 1 | 有没有官方控制台、怎么开、指令与物品 ID、封禁风险 |
| F | 联机 | 1 | 8 人 co-op 怎么开、房间码、进度/角色携带、常见错误 |
| G | 购买前事实 | 1 | 发售日、价格与折扣、平台（有无 Xbox）、评测、在线人数、配置 |
| H | 载具 | 1（P1） | 自行车/卡丁车/叉车/自驾车/船，怎么拿、怎么用 |
| I | 角色与 NPC | 1（P1） | 角色创建、特质、跨世界带角色、可雇佣 NPC |
| J | MOD | 1（P1） | Steam 创意工坊、内置编辑器、联机 mod 同步 |
| K | 版本与路线图 | 1（P1） | 1.0.x 补丁、后续 roadmap、`2024`/`apocalypse ahead` 旧词 |

> ME 检查：A 是「玩家动作顺序」，B 是「生存数值系统」，C 是「玩家造物与空间」，D 是「装备与成长」，G 是「购买前事实」——互不包含。
> 禁大空类检查：无 `gameplay` / `general` / `tips` 作为分组名；`tips` 类词并入 A 组的上手页。
> `Other` 类（20 词）已全部重分到 A/D/E/H/I/J/K 或标「不建」，占比降到 0。

## 2. 首批页面清单（P0，8 行）

| 词 | 页（URL slug） | 搜索意图 | 页型 | 素材源 | 优先级(P0/P1/P2) |
|---|---|---|---|---|---|
| zed zone beginner's guide / guide / tips / tips and tricks / tutorial / walkthrough | `zed-zone-beginner-guide` | 开局坠机后第一个小时做什么：先拿什么、教程在哪、基地选址、前 7 天节奏、最容易死在哪 | beginner | A1（系统总览/教程）、N2（1.0 新增新手引导）、N5（Landing Zone & Tutorial）、A3（预告片） | P0 |
| zed zone how to boil water / how to sleep | `zed-zone-survival-guide` | 脏水怎么变干净水（烧水/过滤瓶）、在哪睡、体温/能量/伤病怎么恢复、冬天与辐射区怎么扛 | boss-or-mechanic | A1（wells / 生存系统）、N13（1.0.13 脏水↔净水 配方改动）、N17（睡地上体温/能量不结算、Wait Here、营火取暖）、N18（季节与气温）、N2（辐射风暴与抗辐射装备） | P0 |
| zed zone base building / map | `zed-zone-base-building` | 体素建造怎么用（墙体/地板/楼梯/屋顶）、五种材质、电力与炮塔、安全区判定、PDA 地图与航点 | boss-or-mechanic | A1（建造 / 电力 10+ 设施 / 炮塔 / 陷阱）、N6（体素建造首版）、N10（1.0.10 简易模式）、N11（1.0.11 固定房间/框选）、N12（1.0.12 自动楼梯口）、N5（航点 / PDA 地图） | P0 |
| zed zone weapons / grindstone | `zed-zone-weapons` | 枪械四个改装槽（枪管/瞄具/枪托/集壳器）怎么配、40+ 配件清单、近战武器与磨刀石（物品 ID 57）、1.0 新重武器 | boss-or-mechanic | A1（4 槽 / 40+ 配件 / 喷漆贴花）、N2（Warden 60mm 榴弹炮、84mm 无后坐力炮）、C1/C2（Grindstone = 物品 ID 57，2023 版，版本敏感） | P0 |
| zed zone best build / traits / skills | `zed-zone-best-build` | 技能树怎么点：Melee/Firearms/Fitness 三系、6 个方向、20+ 路线、60+ 技能；属性与特质怎么选；1.0 炮塔技能在哪 | tier-list | A1（3 系 / 6 方向 / 20+ 路线 / 60+ 技能 / PDA 主动技能）、N7（技能树重做 + 30 余新技能）、N2（炮塔在技能树解锁）、N6（红绿蓝药剂打开技能树） | P0 |
| zed zone cheat codes / commands / console / console commands | `zed-zone-console-commands` | 有没有官方控制台：`~` 开、`additem` / `addchar` / `AddResearchpoint` / `AddVehicle` 怎么用、物品 ID 表、1.0 后是否还有效、作弊的封禁风险 | codes | N3（官方公告把「console commands」列为作弊）、C1、C2（同一套指令与 ID 表，2023-04-09，版本敏感） | P0 |
| zed zone multiplayer / coop / multiplayer mod | `zed-zone-multiplayer` | 8 人 co-op 怎么开：房间码/公开列表/好友邀请/LAN、默认 4 人怎么调、自带存档与角色、倒地救人、友伤、mod 同步、进不去房间怎么办 | faq | A1（Online Co-op / LAN Co-op 标签）、N2（8 人 / 6 位房间码 / 中继服务器 / mod 同步）、N14（联机进度不回滚）、N15（房间码进不去） | P0 |
| zed zone price / release date / review / steam / steam charts / steam deck / steam key / steamdb / xbox | `zed-zone-release-date` | 什么时候出、多少钱、现在还打不打折、有没有 Xbox/PS5、Steam Deck 能不能跑、评测多少、现在多少人玩、配置够不够 | faq | A1（Nov 5 2026 / $11.99→$7.19 / 仅 Windows / 4,109 评测 82% / 配置 / 语言）、N1（Nov 6 UTC+8）、A4（6,684 在线） | P0 |

### 2.1 首批产能

| 页 | 目标词数 |
|---|---:|
| `zed-zone-beginner-guide` | 1,800 |
| `zed-zone-survival-guide` | 1,600 |
| `zed-zone-base-building` | 1,600 |
| `zed-zone-weapons` | 1,500 |
| `zed-zone-best-build` | 1,500 |
| `zed-zone-console-commands` | 1,400 |
| `zed-zone-multiplayer` | 1,500 |
| `zed-zone-release-date` | 1,400 |
| **合计** | **12,300** |

页型分布：beginner 1 / boss-or-mechanic 3 / tier-list 1 / codes 1 / faq 2 → 5 类页型齐全，满足「5 类各 ≥1」。
> `tier-list` 页在本作是「技能与 build 排序」，不是角色/武器排行——本作无角色榜单词，不硬造 tier list。

## 3. P1 / P2 与不建

| 优先级 | 页（slug） | 目标词 | 为什么这个优先级 |
|---|---|---|---|
| P1-1 | `zed-zone-vehicles` | zed zone vehicles / boat | 2 个独立词；1.0 新增自行车/卡丁车/电动叉车/自驾测试车 + 修船去 Far Island + 岛内铁路，官方素材足，D+30 内补 |
| P1-2 | `zed-zone-character-creation` | zed zone character creation / npcs | 2 个独立词；角色与世界存档分离、跨世界带背包与技能、可雇佣 Ranger/Medic/Porter，官方素材足 |
| P1-3 | `zed-zone-mods` | zed zone mods / multiplayer mod | 2 个独立词；Steam Workshop + 内置 MOD Editor + 房主 mod 自动同步，官方 2026-05-29 公告有完整口径 |
| P1-4 | `zed-zone-patch-notes` | zed zone update / updates / roadmap / 2024 / apocalypse ahead | 5 个独立词但都是版本向；1.0 后补丁密集（1.0.4→1.0.14，10 天 11 个），做「持续更新页」比一次性文章合适 |
| P2 | 站首页 / 导航 | zed zone wiki / game wiki / wiki / вики / game | `wiki` 类词指向「找资料站」，由站首页与导航承接，不单建页 |
| 不建 | — | gameplay / playthrough / game engine / zero / discord | 大空类或无独立意图；`discord` 放 FAQ/页脚外链，`engine` 并入 FAQ 一句话 |
| 不建 | — | zed zone boss | 词表里**没有** `zed zone boss` 这个独立词（`zed boss` 被脚本判为同名噪声）；不做无搜索需求的 Boss 页，Boss 内容并入 C 组建造页与 P1 载具页的 Far Island 段 |

## 4. 差异化（对标 `zedzone.wiki`，逐页）

竞对实测（2026-11-11 抓 sitemap + 抽样正文）：

- `https://zedzone.wiki/sitemap-index.xml` → `/sitemap-0.xml` 共 **50 条 URL**（25 条英文 + 25 条 `/zh-cn/` 镜像），内容页 = database 5（bosses / item-list / map / skills / weapons）+ guide 3（base-building / beginner-guide / how-to-boil-water）+ release 3（patch-notes / release-date / vs-project-zomboid）+ systems 4（console-commands / mods-workshop / multiplayer / vehicles），`lastmod 2026-11-07`。
- 抽样正文长度：`/guide/how-to-boil-water/` ≈ **1,036 词**、`/guide/beginner-guide/` ≈ **996 词**、`/systems/console-commands/` ≈ **1,091 词**——都低于我们单篇 1,200 词的下限。
- 因此重合是结构性的，**不能同构照写**。差异化只走三条：① 深度（1,400–1,800 词 + 表格/数值）；② 时效（1.0 后 1.0.4–1.0.14 共 11 个补丁，竞对 lastmod 停在 11-07，覆盖不到 11-08 之后的改动）；③ 官方数字（评测 4,109/82%、在线 6,684、$11.99→$7.19 至 11-19），竞对以二手转述为主。

| 我们的页 | 竞对对应页 | 我们多给什么（写作 MUST 做到） |
|---|---|---|
| `zed-zone-beginner-guide` | `/guide/beginner-guide/`（≈996 词，"Hour to Week"） | 用 N2/N5 的**官方新手引导**写「教程触发条件 + 坠机点布局」；补 1.0 才有的开局分岔（单人 / 8 人 co-op / Horde 解锁条件）；给「第 1 小时 / 第 1 天 / 第 7 天」三段时间表 |
| `zed-zone-survival-guide` | `/guide/how-to-boil-water/`（≈1,036 词，只讲水） | 竞对只讲水，我们做**水 + 睡眠 + 体温/能量 + 冬季 + 辐射**一页；关键差异是 **1.0 辐射风暴**（N2：防毒面具 / 防辐射披风 / 重防辐射甲 / 碘片 / 抗辐射药 / 启动备用冷却）竞对完全没有 |
| `zed-zone-base-building` | `/guide/base-building/` + `/database/map/` | 把竞对拆成两页的内容合成一条动线：体素建造（N10 简易模式 / N6 首版）→ 电力 10+ 设施 → 炮塔四型 → 安全区（N18：已建成区域不再刷僵尸）→ PDA 航点（N5）；附「1.0.11 固定房间 / 框选」「1.0.12 自动楼梯口」两条补丁级细节 |
| `zed-zone-weapons` | `/database/weapons/` | 竞对是数据表，我们写**决策**：四槽怎么配（枪管/瞄具/枪托/集壳器）、40+ 配件取舍、1.0 新重武器（Warden 60mm 榴弹炮 / 84mm 无后坐力炮 / 白隼外骨骼）获取路径；磨刀石（ID 57）标注「2023 版 ID，1.0 后可能变动，以游戏内为准」 |
| `zed-zone-best-build` | `/database/skills/` | 竞对列技能，我们给**为什么**：三系六方向 20+ 路线 60+ 技能的取舍、N7 技能树重做后的节点变化（Heavy Strike / 太阳能 / 家电 / 电围栏）、炮塔技能在 1.0 才解锁、Horde 模式经验/属性/技能跨局继承（N2）→ 三套 build：开荒 / 枪械 / Horde |
| `zed-zone-console-commands` | `/systems/console-commands/`（≈1,091 词） | 竞对直接贴 ID 表；我们加**版本与风险**：官方把 console commands 列为作弊（N3 赛事公告原文）、1.0 后 ID 是否变动（标 [Unconfirmed]）、单机 vs 联机/排行榜的后果、MOD（Zedtool，B 级线索）作为替代；每条指令给「验证状态」列 |
| `zed-zone-multiplayer` | `/systems/multiplayer/` | 竞对按「有联机」写；我们按 **1.0 实际版本**写：默认 4 / 最多 8、Horde 上限 4、6 位房间码 + 公开列表 + 中继服务器、房主存档开房 + 客人带自己的角色、倒地救人、友伤开关、mod 自动同步；再加 1.0.4–1.0.14 的联机修复清单（进度回滚 / 物品复制 / 客人看不到建筑）→ 直接回答「为什么我进不去房间」 |
| `zed-zone-release-date` | `/release/release-date/` | 竞对写日期；我们给**可核对的一屏事实**：Nov 5 2026（美区）/ Nov 6 UTC+8、EA Mar 29 2023、$11.99→$7.19 至 11-19、仅 Windows（**没有 Xbox/PS5**）、4,109 条 82%、在线 6,684、12 语言、最低/推荐配置；Steam Deck 与主机版写 `不可判定` 而不是猜 |

> 差异化红线：MUST NOT 抄竞对的表结构与措辞；MUST NOT 引用竞对正文与数据；竞对只用于「它没写什么」的对照。

## 5. 检查记录

- P0 行 = 8（≥5 ✅，= 首批上限）；每行都有 `词`、`页`、`搜索意图`、`页型`、`素材源`、`优先级` ✅
- 一个搜索意图一行 ✅；同义/单复数已合并（`guide`/`tips`/`tips and tricks`/`tutorial`/`walkthrough` → 1 页；`coop`/`multiplayer` → 1 页；`cheat codes`/`commands`/`console`/`console commands` → 1 页）
- 每行素材源 ≥2 且 ≥1 官方 ✅（明细见 `zedzone-sources.md`）
- 页型覆盖 5/5 ✅；`Other` 类占比 0% ✅
- P0 词覆盖率目标 100%（首批 8 页 1:1）；P1 词 D+30 ≥70%
- 调整说明（与建站简报的差异）：简报建议首批含「⑤ Vehicles & Boat」，另加 Release FAQ 作第 9 页。按产能闸排序（独立词 ↓）**把 Release FAQ（9 词）提为 P0、Vehicles & Boat（2 词）降为 P1-1**——FAQ 簇是词表里最大的单簇且全部事实可核，载具页素材不依赖窗口、D+30 内补不损失时效。若主 Agent 要求严格照简报执行，把两行优先级互换即可，其余不变。
- 事实冲突已消解：发售日（Nov 5 美区 / Nov 6 UTC+8）、EA 日（Mar 29 vs 简报 Mar 30，时区差）、评测数（4,109 官方 vs 830/441 第三方）——均以官方页为准并记录。
