# Main Sequence — 页面矩阵

> 依据：`keyword-results/mainsequence.md`（采集 2026-11-27，135 有效词条 / 130 独立词）。
> 矩阵只收录**能归因到本游戏**的词；`main sequence star` / `definition` / `hr diagram` 等天文学同名词整类排除（品牌撞名，不是搜索需求）。
> 站点：`mainsequencewiki`（scaffold `--no-codes`，不做 codes 页）。日期：2026-11-29。

## 一、分类（MECE）

| 分类 | 覆盖的搜索需求 | 不包含 |
|---|---|---|
| Start Here | 新手前几小时、买前事实（平台/价格/联机/配置） | 具体系统怎么做 |
| Systems | 研究、工厂布局与物流 | 船体/站体建造 |
| Construction | 造船上站：模块、动力、蓝图 | 生产配方 |
| Multiplayer | 联机/合作怎么开、出问题怎么办 | 单人流程 |

分类之间不重叠：研究页只讲科技解锁，布局页只讲产线与物流，建造页只讲模块与蓝图，联机页只讲 co-op。

## 二、内页清单

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| beginner-guide | main sequence beginner guide | 开局一艘采矿船该先做什么、前几小时的最优顺序与常见错误 | beginner | P0 | Steam 商店页（官方）；Steam 公告 2025-08-12「Introducing Main Sequence」（官方）；Steam 公告 2026-11-12 发售公告（官方）；Steam 评测汇总（社区） | 1,300 |
| research-guide | main sequence how to research | 研究怎么产、Science Lab 吃什么、科技顺序与各科学门类怎么开 | boss-or-mechanic | P0 | Steam 公告 2025-08-12（官方）；2026-09-09 Playtest Week（官方，科技链路）；2026-11-17 Patch 0.1.0.109（官方）；2026-10-19 Next Fest Demo Update（官方） | 1,300 |
| conveyor-throughput-factory-ratios | main sequence best layout | 产线怎么排、传送带/分流器怎么接、如何自己测吞吐与配比 | boss-or-mechanic | P0 | Steam 商店页 About the Game（官方）；2025-08-12 公告（官方，机器与物流）；Patch 0.1.0.111/0.1.0.109/Playtest 2 Patch 1（官方，分流器与传送带） | 1,300 |
| co-op-multiplayer | main sequence multiplayer | 联机怎么开、每人一船怎么分工、desync/连不上怎么排查 | faq | P0 | Steam 商店页 categories 与 co-op 段落（官方）；2026-10-19 Next Fest Demo Update（官方）；Patch 0.1.0.112/0.1.0.111/0.1.0.107（官方）；Steam 评测汇总（社区） | 1,300 |
| ship-building | main sequence how to use warp drive | 船怎么按模块造、哪些模块决定航程/货舱/武器、Slipstream 与 Interstellar Warp 怎么解锁 | boss-or-mechanic | P0 | Steam 商店页 About the Game（官方）；2025-08-12 公告（官方，Designer/Shipyard）；2026-09-09 Playtest Week（官方，Warp 解锁链）；Playtest 2 Patch 4（官方，模块质量与 Warp Fuel） | 1,300 |
| station-building | main sequence how to move station | 站怎么建/扩、动力与模块怎么排、能不能搬家 | boss-or-mechanic | P0 | Steam 商店页 About the Game（官方）；2025-08-12 公告（官方，Command/Shipyard Designer）；2026-09-17 Playtest 2 Patch 3（官方，站体模块造价）；Patch 0.1.0.112（官方，电梯/炮塔） | 1,300 |
| faq-controls-performance | main sequence game controller support | 平台/价格/配置/手柄/Steam Deck/性能设置等买前与排障事实 | faq | P1 | Steam 商店页（官方，价格/平台/配置/语言/分类）；Steam 评测汇总（官方平台数据）；2026-10-21 Hotfix 与 2026-05-30 Demo Hotfix 1（官方，性能设置与显卡问题） | 1,100 |

## 三、P0 词覆盖检查（1:1）

| P0 搜索词（来自采集报告） | 落地页 |
|---|---|
| main sequence beginner guide / main sequence guide / main sequence game tips | beginner-guide |
| main sequence how to research / main sequence game how to research | research-guide |
| main sequence best layout / main sequence game best layout | conveyor-throughput-factory-ratios |
| main sequence multiplayer / how to play main sequence multiplayer / main sequence multiplayer not working / main sequence demo multiplayer / main sequence demo coop | co-op-multiplayer |
| main sequence how to use warp drive / main sequence how to repair ship* | ship-building |
| main sequence how to move station | station-building |
| main sequence game controller support / main sequence steam deck / main sequence game price / main sequence release date | faq-controls-performance |

\* `how to repair ship` 的官方资料里没有可核实的手动修理动作；ship-building 页用 `[Unconfirmed]` 明确标注，并写清官方确实记录过的死亡/重生与舰队恢复路径，不把推测写成机制。

## 四、排除与不做

| 词 / 需求 | 处理 | 原因 |
|---|---|---|
| `main sequence star` / `definition` / `hr diagram` / `red giant` 等约 86 条 | 不做页 | 天文学同名词，进站会稀释主题、拉低相关性；矩阵不列 |
| `main sequence game mods` | 暂不做页 | Steam 未列出 Workshop 或官方 mod 支持；无官方来源，做了只能编 |
| `main sequence game ps5` / `xbox` | 并入 FAQ 页回答 | 只有一条否定事实（未上主机），不值得独立成页 |
| codes 类 | 不做 | scaffold 为 `--no-codes`；官方也没有兑换码体系 |

## 五、执行顺序

1. beginner-guide（入口页，先写）
2. research-guide（卡点系统）
3. conveyor-throughput-factory-ratios（最高商业意图之一）
4. co-op-multiplayer（10 条词的聚类，流量入口）
5. ship-building
6. station-building
7. faq-controls-performance（收口买前问题）

> 说明：`conveyor-throughput-factory-ratios` 的 slug 沿用计划名，但正文**不写任何未公布的配比数字**——官方没有发布传送带速率、机器周期或配方比例，页面教玩家在游戏内自测，并把所有数值留空标注为未公布。Factorio / Satisfactory 的比率不得移植。
