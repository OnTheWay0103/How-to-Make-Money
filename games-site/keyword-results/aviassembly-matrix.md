# Aviassembly — 页面矩阵（keyword → page → intent → source → priority）

> 生成：2026-11-13 21:00 轮（日扫 C 池候选 #2，appid 2660460）
> 词表来源：`keyword-results/aviassembly.md`（2026-11-13 采集，独立词 140 / 攻略型 38）
> 素材契约：`keyword-results/aviassembly-sources.md`（每页 ≥2 独立来源，≥1 官方）
> 页型不是必建清单；本表只保留**素材够写**的页，凑不出的词直接放弃并在文末记录。

## 一、页 → 词 → 意图

| # | slug | 页型 | 主关键词 | 覆盖词（来源） | 搜索意图 | 素材 | 优先级 |
|---|------|------|----------|----------------|----------|------|--------|
| 1 | `aviassembly-beginner-guide` | Beginner | aviassembly beginner guide | beginner guide / tips and tricks / building tips | 开局怎么玩、先做什么 | S1 Steam 商店 + S2 官方公告 + S4 日文 wiki | P0 |
| 2 | `aviassembly-aircraft-design` | 核心机制 | aviassembly build guide | build guide / plane builds / plane guide / planes guide / weights guide / all weights / cargo weights / weights | 配平、载重、部件怎么选 | S2 官方 Update 6/7/10 + S3 社区 + S4 wiki | P0 |
| 3 | `aviassembly-helicopter-vtol` | 核心机制 | aviassembly helicopter build | helicopter build / helicopter guide / helicopter missions / map helicopter / best helicopter aviassembly | 直升机/垂直起降怎么造 | S2 官方 Update 5/6 + S4 wiki | P0 |
| 4 | `aviassembly-cargo-missions` | 核心机制 | aviassembly cargo | cargo planes / cargo weights / mission 类 / scrap locations map | 运货、任务计时、奖励 | S2 官方 Update 3/9/1.0 + S3 社区 | P0 |
| 5 | `aviassembly-research-upgrades` | 进度 | aviassembly research guide | research guide / mods（部分）/ steam achievements（部分） | 科技树怎么点、jets 解锁 | S2 官方 Update 5/10/1.0 + S3 社区 | P1 |
| 6 | `aviassembly-world-map` | Maps | aviassembly map | map / full map / world map / game map / entire map / all map / new map / map size / road map / map update / scrap locations map | 地图上有哪些区域/机场 | S4 wiki + S2 官方 Update 3/5 | P1 |
| 7 | `aviassembly-controls-settings` | 设置 | aviassembly controls | steam deck controls / xbox controller / settings | 键位、手柄、HOTAS、画面设置 | S2 官方 Update 11/4 + S1 Steam | P2 |
| 8 | `aviassembly-release-faq` | FAQ | aviassembly release date | 55 条 Info/发售平台词（release date / price / steam / xbox / ps5 / demo / mobile / game pass / multiplayer / workshop / cloud / achievements / language） | 买不买、在哪个平台、有没有联机 | S1 Steam + S2 官方 Update 11/1.0 | P0 |

## 二、/tier-list 页

`app/tier-list/page.tsx` 写成 **"Best Plane Builds by Role"（按用途分档的设计流派）**，
不编造不存在的部件排名：按 1.0 实际存在的玩法（货运 / 消防水上 / 直升机 / 高速 / 硬核模式）分档，
每档给可验证的构建取舍（载重、容量、发动机最优速度、轮子摩擦）。

## 三、放弃的词（不建页，写清理由）

| 词 | 理由 |
|---|---|
| `aviassembly cheat codes` / `steam code` | 单机离线游戏，官方从未发布兑换码；2 个词撑不起一页，写"没有码"属低价值页 |
| `aviassembly mobile *` / `apk *` | PC 独占（Steam 仅 Windows），无手游版本，建页等于制造不存在的内容 |
| `aviassembly ps4/ps5/xbox *` | 未公布主机版；在 FAQ 里一句话回答，不单建页 |
| `aviassembly mods` | 官方明确 Workshop 只分享机体设计、不做自定义部件（Update 8），单列一页会与 FAQ 重复 |
| `aviassembly map 2026` / `update log` 等时效词 | 合并进 world-map 与 release-faq |

## 四、门户自查（2026-11-13）

- 独立词 140 ≥ 20 ✅；攻略型词 38 ≥ 15 ✅（C 池门槛）
- 闸门 2：探测 P=0（三域名 000/401 不可读），SERP `Aviassembly wiki` 只见泛型聚合页与日文 wiki，
  **无 Fextralife / Fandom / Game8 / wiki.gg 专属 hub** → `P = max(0, 1) = 1 < 3` ✅
- 撞名检查：`Aviassembly` 为生造词，无通用词品牌撞名 ✅
- 闸门 3：官方 20 条 Steam 公告（含 1.0、Update 3–11）+ 商店页 + 日文 wiki + 社区讨论，
  8 页均可 ≥2 源含 ≥1 官方 ✅
