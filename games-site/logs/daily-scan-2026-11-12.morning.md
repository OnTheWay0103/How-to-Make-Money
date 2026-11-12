# 每日扫描 2026-11-12

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 14 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 59 | 1 | 8 |
| B EA | 30~180 天 | 78 | 0 | 6 |
| C 发售 | 最近 14 天 | 704 | 1 | 6 |
| **合计** | 抓取 5815 | **841** | 2 | **20** |

**B 池构成**：在营 EA 0 ／ EA 转正 0 ／ 未判定 18（转正的说明它已经 1.0，按发售池看待，不是「还在 EA」）

已采词 20 ｜ 过闸1 6 ｜ 可建 6 ｜ 已建站跳过 20

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | B | unknown | Valheim | 892970 | 2026-09-09 | D+63 | 268045 | 309 | 178 | 56.7% | 0.5 |
| 2 | B | unknown | RuneScape: Dragonwilds | 1374490 | 2026-09-15 | D+57 | 26960 | 274 | 152 | 53.7% | 1 |
| 3 | B | unknown | Paralives | 1118520 | 2026-05-25 | D+170 | 14863 | 261 | 102 | 38.5% | 1.5 |
| 4 | B | unknown | Scrap Mechanic | 387990 | 2026-07-24 | D+110 | 48212 | 233 | 98 | 41.7% | 0.5 |
| 5 | C | — | Phantom Blade Zero | 4115450 | 2026-10-28 | D+14 | 9287 | 173 | 59 | 32.8% | 0.5 |

## 差一点

- GROUND BRANCH（评测 15331，独立词 141，攻略型词 33，P=0，排序靠后（三闸已过））
- ArcheAge Chronicles（评测 1938，独立词 105，攻略型词 14，P=—，攻略型词 14<15）
- Hot Dogs, Horseshoes & Hand Grenades（评测 19791，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Queen's Domain（评测 3858，独立词 37，攻略型词 6，P=—，攻略型词 6<15）
- ROB RUN（评测 9680，独立词 28，攻略型词 1，P=—，攻略型词 1<15）
- Bullet Factory（评测 0，独立词 16，攻略型词 0，P=—，攻略型词 0<8）
- Arctic Grave（评测 0，独立词 8，攻略型词 0，P=—，词不足 8<12）
- Probably Stolen - Cyberpunk Shopkeeper Sim（评测 4754，独立词 5，攻略型词 0，P=—，词不足 5<20）
- Can 'Em All（评测 1952，独立词 4，攻略型词 0，P=—，词不足 4<20）
- 10 calls（评测 0，独立词 3，攻略型词 0，P=—，词不足 3<12）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。
---

## 主 Agent 复核记录（2026-11-12 07:5x 手工轮，为用户手工建站准备词）

> 本轮由 `node scripts/daily-scan.mjs --harvest --probe --write` 手工重跑，**覆盖了本文件 04:00 轮的复核记录**（那份留档在 commit `70993a8`）。

### 队列复核（SERP 于同日 04:00 轮已跑过，结论不变）

| # | 游戏 | P_探测 | P_SERP | P | 结论 |
|--:|---|---:|---:|---:|---|
| 1 | Valheim | 0.5 | ≥4 | ≥4 | 跳过 |
| 2 | RuneScape: Dragonwilds | 1 | ≥3 | ≥3 | 跳过 |
| 3 | Paralives | 1.5 | ≥4 | ≥4 | 跳过 |
| 4 | Scrap Mechanic | 0.5 | 3 | 3 | 跳过 |
| 5 | Phantom Blade Zero | 0.5 | 3.5 | 3.5 | 跳过 |

### 补做 `GROUND BRANCH`（差一点第 1 位，三闸已过）

SERP `GROUND BRANCH wiki` 命中：

| 命中 | 判定 |
|---|---|
| `wiki.groundbranch.com` | 官方改装文档站（Lua API / Mission Editor），**官方源不计竞争**；`/sitemap.xml` 404 |
| `unofficialgroundbranchwiki.com` | 停靠页（sitemap 只有 `/lander`），**不是站**，不计 |
| `en.namu.wiki` | 综合站，不计（例行口径） |
| `xgamingserver.com/blog/category/ground-branch/` | 多游戏博客专题分类，不计（同 gamerant / dexerto 口径） |
| `4netplayers.com/.../ground-branch/` | 开服商说明页，不计 |

→ **`P = max(0, 0) = 0`**，闸 2 过；闸 1 过（141 / 33）；闸 3 出矩阵 `keyword-results/groundbranch-matrix.md`（8 页，覆盖 4/5 类）。

**闸 3 撞名扫描**：噪声率 14.9%，`ground branch cia` / `what is the ground branch` 指 CIA 准军事部门，`grounded` / `branch management` 类已被脚本剔除；游戏词仍占绝对多数，**不判撞名**。

**EA 状态**：本轮 `api.steampowered.com` 连续超时，B 池 18 个全 `unknown`（不是「不在 EA」，是**未判定**）。手工复核 GROUND BRANCH：`is_early_access: null` + `release_from_early_access_date` 有值 → **已转正 1.0（2026-07-16）**，D+119。

### 决定

- **今天可建 = GROUND BRANCH 1 个**（队列第 1 位，产能 5 只用了 1）。
- 其余 4 个仍被 `P ≥ 3` 拦住，**不降闸门补位**。
- 本轮不改规则；`EA 状态 unknown` 属采集侧网络问题，下一轮若再出现 MUST 查 `api.steampowered.com` 连通性。
