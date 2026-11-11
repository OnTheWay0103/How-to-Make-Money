# Warhammer Survivors — 页面矩阵（词 → 页 → 意图 → 素材 → 优先级）

> 输入（只读）：`keyword-results/warhammersurvivors.md`（2026-11-11 采集；原始建议 186 / 去重 154 / 有效词条 82 / 独立词 80 / 攻略型词 24）。
> 规则：`docs/STRATEGY-内容生产.md` §二（MECE 分组、一个搜索意图一行、禁止 `gameplay`/`general`/`tips` 大空类）、§三（双源，≥1 官方）；`docs/STRATEGY-选词与评分.md` §五（闸门 3）。
> 素材明细（URL + 抓取日期 + 能支撑哪些事实）：`keyword-results/warhammersurvivors-sources.md`，本文只写来源代号。
> 抓取日期：**2026-11-11**（全部来源同日核对）。
> **不做 `codes`**：采词报告无 codes 有效词（`codes` 轮返回 4 条建议，去噪后 0 条），且官方材料未提兑换码机制。
> **不建武器强度 `tier-list`**：仅 `warhammer survivors weapon tier list` 1 条词，撑不起一页，先并入 P1「best weapons」待社区数值沉淀。模板自带的 `/tier-list` 路由保留，但定位改为**解锁优先级**（非强度榜、每个数值标 not published 或社区来源），页面写明这是 editorial priority order —— **本文补记该页以免矩阵与实际路由不一致**。

---

## 1. 分组总览（MECE）

| # | 分组 | 行数 | 覆盖的需求面 |
|---|---|---:|---|
| A | 上手（前 2 小时） | 1 | 怎么活、先拿什么、金币怎么花、开局常见错误 |
| B | 角色与解锁 | 2 | 有哪些可玩角色（40K / AoS 两套名单）→ 每个怎么解锁（金币 / 挑战 / 救援 / 颜料罐） |
| C | 战斗构筑系统 | 2 | 武器进化公式（武器 + 被动 + 宝箱）→ 跟随者/小队机制（拿不起的武器召唤队友） |
| D | 关卡与 Boss | 1 | 每关敌人阵营、6 个 Extremis Boss 的刷新时间与克制武器、特殊关 |
| E | 购买与试玩前事实 | 2 | demo 现状与进度继承 → 发售日/平台/价格/Game Pass/Steam Deck |

> 互斥性：B 是「名单」与「获得方式」两个不同意图（玩家先查有谁、再查怎么拿）；C 的进化是「武器配方」，小队是「角色召唤规则」，不互相包含；E 的 demo 与正式版发售是两次独立决策（试玩 vs 购买）。
> 穷尽性：80 个独立词中的攻略型词（角色 9 / 进化 5 / 新手 5 / 联机 3 / Boss 1 / 其他攻略面）全部落到 A–E 或下方 P1 表，无遗漏。
> 官方口径提醒：Steam 功能列表只有 **Single-player**，官方公告从未提联机 → 联机类 3 条词（`multiplayer` / `will warhammer survivors be multiplayer` / `local co op`）落到 P1「单人/联机事实」，不做首批。

---

## 2. 首批页面清单（P0，8 行）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| warhammer-survivors-beginner-guide | warhammer survivors beginner guide / warhammer survivors tips / warhammer survivors guide | 前 2 小时按什么顺序玩：怎么走位（无闪避、绕圈不绕直线）、先升武器还是先升被动、金币先投什么、什么时候能凑出第一次进化、哪些开局习惯会锁死这一局 | beginner | P0 | A1 Steam 商店页；A2c 官方 Squad System；B6 新手机制；B5 跟随者路线 | 1,500 |
| warhammer-survivors-characters | warhammer survivors characters / warhammer survivors all characters / warhammer survivors how many characters | 一共有多少可玩角色（官方口径 40+）、40K 与 Age of Sigmar 两套名单分别是谁、每个角色的起始武器/定位是什么、哪些是首发默认角色 | boss-or-mechanic | P0 | A1 Steam 商店页（40+、Caedo/Yarrick/Blacktalon）；A2f 官方公告（40+）；A4/A5 Warhammer Community 角色公布；B1 社区全名单（32 条，不完整） | 1,500 |
| warhammer-survivors-unlock-guide | warhammer survivors unlocks / how to unlock all characters / warhammer survivors demo unlocks / warhammer survivors upgrade guide | 每个角色具体怎么解锁：默认 / 金币购买 / 挑战条件 / 战场救援 / 颜料罐组合；颜料罐在哪拿、金币与永久强化怎么分配、demo 的解锁会不会带进正式版 | boss-or-mechanic | P0 | A1 Steam 商店页（金币 meta、颜料罐解锁 forms/secrets）；B1 全解锁条件表；B5 Figure Case 挑战路线 | 1,500 |
| warhammer-survivors-weapon-evolutions | warhammer survivors weapon evolutions / warhammer survivors evolutions list / warhammer survivors weapon evolution reddit | 进化怎么触发（基础武器满级 + 对应被动 + 开 Boss/精英掉落的宝箱）、40K 与 Age of Sigmar 各自的公式表、哪些配方任意角色通用、进化后是替换还是新增武器 | boss-or-mechanic | P0 | A1 Steam 商店页（武器可进化）；A7 官方新闻稿（Orbital Bombardment 举例）；B2/B3 社区公式表；B7 条数核对 | 1,600 |
| warhammer-survivors-followers-squad | warhammer survivors followers / how to get 5 followers | 武器关键词（Keyword）与跟随者机制：为什么角色拿不起的武器会召唤队友、跟随者不吃伤害也不捡道具、哪些武器必定带人、五人小队怎么凑、Figure Case 怎么解锁 | boss-or-mechanic | P0 | A2c 官方 Feature Focus: Squad System；A1 Steam 商店页；B5 五人小队路线 | 1,300 |
| warhammer-survivors-bosses | warhammer survivors bosses / warhammer survivors boss guide | 每关的普通 Boss 与 6 个 Extremis Boss 分别在哪张图、什么时间刷新（25 分钟）、需要哪把进化武器才打得动、Mortarion / Nagash 两个特殊关怎么进 | boss-or-mechanic | P0 | A1 Steam 商店页（Great Unclean One / Ghazghkull / Vizzik Skour / Extremis）；A5 Warhammer Community（Ghazghkull 为 Extremis Boss）；B4 社区完整 Boss 表 | 1,600 |
| warhammer-survivors-demo | warhammer survivors demo / warhammer survivors demo progress carry over / warhammer survivors demo gone / warhammer survivors demo characters | 现在还能不能玩 demo、在哪下（Steam / Xbox PC）、demo 里有几个角色和多少内容、进度是否继承到正式版、10 月前的旧 demo 去哪了 | faq | P0 | A2d 官方公告（10-06 新 demo、190,000+ 玩家、6 名角色）；A3 Auroch 博客（两个新冠军、进度不继承）；A9 Steam demo 页仍在架；A7 官方新闻稿 | 1,300 |
| warhammer-survivors-release-date-platforms | warhammer survivors release date / warhammer survivors ps5 / warhammer survivors switch / warhammer survivors price / warhammer survivors game pass / warhammer survivors steam deck | 发售日与解锁时刻、到底上哪些平台（PC/PS5/Xbox/Switch 1+2/iOS/Android）、价格与首发折扣、是否首发 Game Pass、Steam Deck 验证状态、PC 配置与语言 | faq | P0 | A1 Steam 商店页（Windows、配置、语言、价格）；A2a 官方 Global Release Information；A7/A8 官方新闻稿（平台、Game Pass）；C1 发售时刻（平台说法与官方冲突，已记录） | 1,400 |

> P0 合计 **8 行**，目标词数合计 **11,700**（≥ 8,000 ✅）；页型分布：beginner 1 / boss-or-mechanic 5 / faq 2。
> 分类覆盖（闸门 3 要求 ≥3 类）：新手 ✅ / 核心机制 ✅ / 角色·物品 ✅ / 成长或解锁 ✅ / FAQ ✅。

---

## 3. 后续页面（P1，D+30 前按数据补，不首批）

| 候选页 | 目标词 | 为什么先不做 |
|---|---|---|
| warhammer-survivors-multiplayer-coop | warhammer survivors multiplayer / will warhammer survivors be multiplayer / warhammer survivors local co op | 官方功能列表只有 Single-player、公告从未提联机，答案很短；单独成页要 1,200 词只能注水，先并入 release 页 FAQ 段落，等官方若有联机更新再独立 |
| warhammer-survivors-best-weapons | warhammer survivors weapon tier list / warhammer survivors weapons guide / warhammer survivors armory guide | 只有 1 条 tier list 词；官方不给数值，社区实测样本还少，排行会变成拍脑袋，等 D+30 榜单数据 |
| warhammer-survivors-achievements | warhammer survivors trophy guide | 词有，但成就/奖杯全表只有二手来源，且与「全解锁」高度重叠，先由 unlock 页覆盖 |
| warhammer-survivors-update-roadmap | warhammer survivors update | 官方 OUT NOW 公告只说「post-launch news」未给路线图，现在写只能猜 |
| warhammer-survivors-legend-of-catachan | warhammer survivors legend of catachan location | 单词且是解锁条件的子问题，已并入 unlock 页「救援解锁」小节，不单独立页（避免自噬） |

---

## 4. 检查记录

- P0 行 = 8（≥5 ✅）；每行都有目标搜索词与可执行的搜索意图 ✅
- MECE：A–E 五组互不包含；无 `gameplay` / `general` / `tips` 大空类 ✅；`Other` 类词（`gameplay`、`like game`、`mobile`、`video game`）不单独建页，分别由 release 页（mobile/平台）与 beginner 页（gameplay/like game）承接
- 每页素材 ≥2 且 ≥1 官方 ✅（明细见 `warhammersurvivors-sources.md`）
- 同义/近重复词已合并：`characters` / `all characters` / `playable characters` / `how many characters` → 1 页；`evolutions` / `evolutions list` / `weapon evolutions list` → 1 页；`release date` 的 12 个平台变体 → 1 页
- `demo` 词群（约 20 条）全部落到 demo 页，不与 release 页混写 ✅
- 数字纪律：官方未给「关卡数」与「Age of Sigmar 进化条数」，矩阵与素材文档一律 `[Unconfirmed]` / `未定论`，进正文前必须再核
- 冲突记录：发行商口径（Steam/新闻稿 = Auroch Digital；任务书写的 Games Workshop 实为 IP 授权方，Warhammer Community 表述为 "in partnership with Warhammer"）；平台口径（官方 = 含 PS5/Switch/iOS/Android；C1 称未公布主机版，以官方为准）
