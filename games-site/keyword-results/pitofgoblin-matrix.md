# PIT OF GOBLIN — 页面矩阵（Page Matrix）

> 站点：`pitofgoblinwiki/` · 游戏：PIT OF GOBLIN（Friendly Foe，Bright Gambit 联合发行；EA 2024-12-17，1.0 2026-11-03；Steam app 3253530）
> 依据：`keyword-results/pitofgoblin.md`（2026-12-01 采词，60 独立词 / 23 攻略型）+ 官方 Steam News（app 3253530）+ 社区实测（Ludens Media / player2app / cheats.co）
> 规则：`docs/STRATEGY-内容生产.md` §2（MECE、一意图一页、禁止大空类）
> 日期：2026-12-01

## 一、分组原则（MECE 自检）

- **新手/循环**（Beginner）：回答「第一次下坑怎么活、桶和传送门怎么用、什么时候喂 King-Queen」，一页。
- **敌人**（Enemies）：回答「这只怪是什么、弱什么、怎么打」，一页；不按单个怪拆页，避免 20 个薄页。
- **魔法**（Magic）：回答「魔法书从哪来、法术怎么学、Void/元素法术怎么用」，一页；与敌人页区分（敌人页讲应对，魔法页讲获取与用法）。
- **联机**（Co-op）：回答「几个人、能不能跨平台、大厅连不上怎么办、怎么复活队友」，一页。
- **食物数值**（Food）：回答「什么食物喂多少、烤了加多少、力量/体魄/耐力怎么涨」，一页速查表。
- **商店/升级**（Shop）：回答「商店卖什么、桶升级先买哪个、宝物卖多少钱、声望怎么涨」，一页。
- **版本/补丁**（Patch notes）：回答「1.0 之后改了什么、联机修没修、价格变没变、下个更新是什么」，一页。
- **FAQ**：回答「平台/价格/Game Pass/存档/控制/几小时」，一页结构化问答；不与新手页重复具体玩法。

> 不建 `codes` 页：买断制、无兑换码生态（Suggest `codes` 后缀 0 条）。
> 不建 `tier list` / `best build` 页：Suggest 这两类后缀均 0 条，且游戏没有角色职业构筑。
> 分类名不用 `gameplay` / `general` / `tips` 这类大空类。

## 二、内页清单

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `pitofgoblin-beginner-guide` | pit of goblin how to play / beginner guide | 第一次下坑的完整循环：选楼层、找传送门、装食物、回桶、第二次下潜、喂 King-Queen、常见新手错误 | beginner | **P0** | A：Steam 1.0 公告（循环/6 人/新生物群系）；B：Ludens 新手/商店页；B：player2app co-op | 1,300 |
| `pitofgoblin-enemies-guide` | pit of goblin enemies / monster guide | 全怪物名录：蝙蝠/老鼠/骷髅/爬行者/史莱姆/宝箱怪/爆炸怪/幽灵/魔像/巨魔/恐蝇，各自的弱点与应对 | boss-or-mechanic | **P0** | A：Steam 1.0.5.0 补丁（Terror Fly/Skeleton Warrior/Spores 平衡）；B：Ludens 怪物图鉴；B：cheats.co | 1,400 |
| `pitofgoblin-magic-guide` | pit of goblin magic / void magic / magic books | 魔法书与法术：在哪找、有哪些流派、Void 魔法怎么解锁、魔典/魔法灯笼/符号的作用 | boss-or-mechanic | **P0** | A：Steam 1.0 公告（Magic Books & Spells）；A：1.0.5.0（Magic Tomes 存档修复）；B：Ludens 商店（魔典/魔法灯笼） | 1,300 |
| `pitofgoblin-coop-crossplay-guide` | pit of goblin multiplayer / crossplay / how many players | 6 人联机、PC/PS5/Xbox/Game Pass 跨平台、大厅连不上（1.0.6.2 修复）、复活队友、沟通 | faq | **P0** | A：Steam 1.0 公告（6 人/跨平台）；A：1.0.6.2 热修（大厅 >1 人问题）；B：player2app co-op | 1,300 |
| `pitofgoblin-food-values-guide` | pit of goblin food values / best food | 食物喂养值速查：大块肉/起司轮/鱼/水果/虫子的喂食值与力量/体魄/耐力加成，烤制 +1，胃容量 3 | boss-or-mechanic | **P0** | A：Steam 1.0 公告（喂 King-Queen 是核心循环）；B：Ludens 食物数值表 | 1,300 |
| `pitofgoblin-shop-upgrades-guide` | pit of goblin shop / bucket upgrades | 商店价格与桶升级优先级：物品袋/水瓶/烤架/火盆/时钟/齿轮，宝物卖价，五派系声望 | boss-or-mechanic | P1 | A：Steam 1.0.5.0（水瓶清毒/蘑菇陷阱可破坏）；B：Ludens 商店/桶升级/宝物/声望表 | 1,300 |
| `pitofgoblin-patch-notes-guide` | pit of goblin update / patch notes | 1.0 → 1.0.6.2 全部官方补丁：新增内容、联机修复、性能重写、价格 5.99→7.99、Goblinmas 路线图 | faq | P1 | A：Steam News API（1.0 / 1.0.4.1 / 1.0.5.0 / 1.0.6.0 / 1.0.6.2 / Steam Awards 2026） | 1,300 |
| `pitofgoblin-faq` | pit of goblin game pass / price / ps5 / xbox / save | 平台与购买：PC/PS5/Xbox/Game Pass、价格与史低、跨平台、存档、Steam Deck、通关时长 | faq | P1 | A：Steam 1.0 公告 + 1.0.6.0 价格调整；B：SteamDB/媒体价格记录；B：player2app | 1,100 |

## 三、执行状态

| 批次 | 页面 | 状态 |
|---|---|---|
| 首批（本日） | 5 个 P0：新手 / 敌人 / 魔法 / 联机 / 食物数值 | ⏳ 本轮写 |
| 首批（本日） | 3 个 P1：商店升级 / 补丁史 / FAQ | ⏳ 本轮写 |

> P0 覆盖率目标 5/5；首批 8 页合计目标 ≥ 10,000 词。
> 写作红线：喂食值、商店价格、宝物卖价只引 Ludens Media 并标「社区实测」；补丁事实只引 Steam News API 原文；未确认的机制写「截至 2026-12-01 未确认」，不编造。
