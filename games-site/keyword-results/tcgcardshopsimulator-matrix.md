# TCG Card Shop Simulator — 页面矩阵

> 依据：`keyword-results/tcgcardshopsimulator.md`（2026-11-12 采集，独立词 220 / 攻略型词 91 / 噪声率 10.2% / 锚定率 89.8%）
> 素材：`keyword-results/tcgcardshopsimulator-sources.md`（官方 Steam 商店页 + 9 篇官方公告，全部 2026-11-12 抓取）
> 规则：一个搜索意图 = 一个内页；页型是候选池不是必建清单；本表按「词量 × 需求强度」排序

## 一、分组概览（MECE）

| 组 | 覆盖的搜索意图 | 页 | 词量（该簇） |
|---|---|---:|---:|
| 入门 | 刚买/刚下，怎么开始、前几小时做什么 | 1 | 37+ |
| 钱 | 怎么快速赚钱、怎么抬价、贵卡怎么卖 | 1 | 20+ |
| 成长 | 店铺等级、解锁顺序、员工技能 | 1 | 12+ |
| 卡牌机制 | 评级送评、Ghost 卡、开包 | 1 | 18+ |
| 布局 | best layout / best shelf layout / best design | 1 | 10+ |
| 联机与 mod | multiplayer / mods / codes（无效需求要澄清） | 1 | 18+ |
| 可玩 TCG | 怎么打 Tetramon、怎么组卡、锦标赛 | 1 | 12+ |
| 发售信息 | 发售日、主机、价格、Game Pass、demo | 1 | 95（最杂，只取发行相关） |

## 二、词 → 页 → 意图 → 素材源 → 优先级

### 1. `tcg-beginner-guide` — 新手入门（P0）
- **承接词**：`tcg card shop simulator beginner`、`beginner tips`、`guide`、`guide 1.0`、`guide 2026`、`tips`、`how to get more customers`、`how to get storage room`、`how to change walls`、`how to open packs`、`how to sell furniture`
- **意图**：第一天做什么、钱怎么花、哪些系统先别碰
- **素材**：S1（商店五卖点）+ S9（0.60 材质/开包机）+ S8（0.62 扫描补单）+ S6（0.66 员工与货架）
- **页型**：新手 / how-to

### 2. `tcg-money-guide` — 赚钱与定价（P0）
- **承接词**：`how to make money fast`、`money guide`、`money making guide`、`money making tips`、`money tips`、`how to sell expensive cards`、`best packs to open`
- **意图**：单位时间利润最大化，抬价与清库存的取舍
- **素材**：S1（经营循环）+ S9（god pack、Pack Opener Machine）+ S7（Bulk Donation Box → 好评）+ S5（Bulk Box / OG Bulk Box 门槛 $5,000、价格滑块 $100）+ S6（play table 收费随评分）
- **页型**：核心机制 / 经济

### 3. `tcg-levels-unlocks` — 等级与解锁（P1）
- **承接词**：`unlock`、`how to unlock`、`employee skills`、`how to get storage room`、`how to change walls`
- **意图**：升到几级能干什么，员工技能怎么练
- **素材**：S2（Workbench 7 级解锁）+ S6（每级 +8% 速度、奖金、Restock Card）+ S9（颜料/材质、展示柜）+ S10（赛事功能）
- **页型**：成长
- **限制**：官方**没有公布完整等级表** → 只写有出处的解锁点，其余写 `不可判定`

### 4. `tcg-card-grading` — 卡牌评级（P1）
- **承接词**：`how to grade cards`、`grading guide`、`grading`、`grading reddit`、`how to get ghost cards`
- **意图**：送评流程、成本、分级价格、Ghost 卡
- **素材**：S9（The Cardinal's Grading、一包 8 张、按分数看价）+ S5（24 张 Ghost 卡）+ S2（1.01 右键跳过开卡动画）
- **页型**：核心机制

### 5. `tcg-store-layout` — 店铺布局（P1）
- **承接词**：`best layout`、`best store layout`、`best shop layout`、`best shelf layout`、`best design`、`layout reddit`、`design`
- **意图**：动线、货架选型、收银与 play table 放哪
- **素材**：S1（货架与陈列是卖点）+ S6（Corner Shelf / Box Shelf / Tetramon Shelf / Card Storage Shelf）+ S9（墙面展示柜、材质）+ S8（仓库货架单面）
- **页型**：Tier List（货架/功能区排序，不编数值）

### 6. `tcg-multiplayer-mods` — 联机、mod 与兑换码（P1）
- **承接词**：`multiplayer`、`multiplayer mod`、`multiplayer codes`、`multiplayer steam`、`mods`、`how to mod`、`multiplayer apk`
- **意图**：能不能和朋友一起玩 / 有没有 codes
- **素材**：S3（官方：只对 NPC、近期无联机计划）+ S1（Single-player 分类）
- **页型**：FAQ（**明确澄清**：没有官方联机、没有兑换码、`multiplayer apk` 属盗版词不复述）
- **红线**：不推荐、不背书任何具体 mod；不提供 mod 下载路径

### 7. `tcg-deck-guide` — Tetramon 对战与组卡（P1）
- **承接词**：`how to play the card game`、`deck`、`decks`、`game rules`、`game format`、`game event fee`、`game events`、`how to make a deck`、`tier list`
- **意图**：规则怎么入门、50 张卡组怎么搭、锦标赛怎么开
- **素材**：S2（3–5 分钟一局、50 张、Workbench 7 级、可参加自己的赛事）+ S10（8–32 人、桌号、奖品、报名费）+ S2（Ascension 1452 张）
- **页型**：核心机制
- **限制**：具体胜负条件/回合流程在游戏内规则书 → `不可判定`

### 8. `tcg-release-date` — 发售、平台、价格（P2）
- **承接词**：`1.0 release date`、`console release date`、`full release date`、`price`、`game pass`、`demo`、`steam`、`ps5`、`free`
- **意图**：什么时候出、多少钱、在哪些平台
- **素材**：S1（Sep 14, 2026、$19.99 → $16.99、Windows）+ S4（官方写 September 15th）+ S3（主机无跨平台存档）+ S2（主机全平台、General Arcade 移植）
- **页型**：Info / FAQ

## 三、页型覆盖检查（内容闸门 3）

| 必需页型 | 本矩阵 | 是否覆盖 |
|---|---|---|
| 新手 | `tcg-beginner-guide` | ✅ |
| 核心机制 / boss | `tcg-money-guide`、`tcg-card-grading`、`tcg-deck-guide` | ✅ |
| 成长 | `tcg-levels-unlocks` | ✅ |
| 角色·敌人·物品 | `tcg-card-grading`（Ghost 卡）、`tcg-store-layout`（货架） | ✅ |
| FAQ | `tcg-multiplayer-mods`、`tcg-release-date` | ✅ |

- 首批 **8 页**，5 类页型齐全 → 过闸门 3。
- 素材：每页 ≥2 篇**彼此独立**的官方文档（不同期的公告不同文件），且全部为官方 → 过「≥2 独立来源且 ≥1 官方」。

## 四、MECE 自检

- 无 `gameplay` / `general` 类空泛分组；每个 slug 只承接一个意图簇。
- `how to open packs` 归入门（操作类），`best packs to open` 归赚钱（选择类） —— 两条不同意图，已分开。
- `how to get storage room` 同时出现在入门与等级：入门页只写「在哪、什么时候能拿到」，等级页写「几级解锁」，不重复展开步骤。
- `multiplayer codes` 与 `redeem code` 合并进联机页做**否认式回答**（本作无 codes），不单独建 codes 页 —— 单独立页会放大无效需求。

## 五、8 页之外（不进首批）

- `achievements`（成就攻略）：官方 1.0 新增 5 个成就，但完整成就表站内无可靠来源 → 等有人整理再建。
- `card list` / `price list`：4436 + 1452 张卡，无官方价目表 → 不建「全卡表」假页。
- `mod 安装教程`：官方无 mod 支持文档 → 不建。
