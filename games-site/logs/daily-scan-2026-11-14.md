# 每日扫描 2026-11-14

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天·仅限在营 EA（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 30 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 1154 | 2 | 8 |
| B EA | 30~180 天 | 46 | 0 | 6 |
| C 发售 | 最近 30 天 | 1370 | 0 | 6 |
| **合计** | 抓取 9609 | **2570** | 2 | **20** |

**B 池构成**：在营 EA 46 ／ EA 转正 31（已在前置闸剔除，不计入上表 B 池数）／ 未判定 0（取不到 ≠ 已转正，保留）

已采词 20 ｜ 过闸1 7 ｜ 可建 7 ｜ 已建站跳过 30

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | C | — | Call of Duty®: Modern Warfare® 4 | 4435490 | 2026-10-22 | D+22 | 6393 | 321 | 143 | 39.9% | 0 |
| 2 | B | in-ea | Tyr | 2445260 | 2026-09-02 | D+72 | 3686 | 284 | 83 | 28.5% | 0 |
| 3 | C | — | Phantom Blade Zero | 4115450 | 2026-10-28 | D+16 | 10029 | 238 | 83 | 32.3% | 0.5 |
| 4 | B | in-ea | Sandustry | 2764460 | 2026-08-13 | D+92 | 3544 | 176 | 47 | 26.3% | 2 |
| 5 | B | in-ea | Breathedge 2 | 2412960 | 2026-08-31 | D+74 | 1835 | 104 | 30 | 27.8% | 0 |

## 差一点

- Electoral Carnage（评测 3409，独立词 66，攻略型词 30，P=1.5，排序靠后（三闸已过））
- CPM 2（评测 1637，独立词 148，攻略型词 27，P=1，排序靠后（三闸已过））
- Queen's Domain（评测 4438，独立词 49，攻略型词 10，P=—，攻略型词 10<15）
- Apple Picker（评测 0，独立词 79，攻略型词 7，P=—，攻略型词 7<8）
- Gunman Contracts - Stand Alone（评测 1770，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Moon Sweepers（评测 4715，独立词 20，攻略型词 4，P=—，攻略型词 4<15）
- ROB RUN（评测 14942，独立词 31，攻略型词 3，P=—，攻略型词 3<15）
- AetherCycle（评测 0，独立词 16，攻略型词 2，P=—，攻略型词 2<8）
- Ashen Throne（评测 0，独立词 22，攻略型词 0，P=—，攻略型词 0<8）
- A Game About Digging A Hole™ Together（评测 0，独立词 7，攻略型词 0，P=—，词不足 7<12）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。

## 主 Agent 复核（21:00 轮，SERP 补查，`P = max(探测, SERP)`）

| # | 游戏 | 探测 P | SERP 命中（该游戏专属 hub / wiki，厚站计 1） | P | 结论 |
|--:|---|--:|---|--:|---|
| 1 | Call of Duty®: Modern Warfare® 4 | 0 | Game8 MW4 专属 wiki + Kamigame MW4 攻略 wiki + GameRant MW4 guides hub | **3** | 跳过（P≥3） |
| 2 | Tyr | 0 | tyrhq.com + gamewiki.games/games/tyr | — | **跳过（撞名，闸 3）**：`tyr shoes discount code` / `tyr athlete codes` / `tyr coupon codes`（TYR 运动品牌）、`tyr cup codes roblox`、`tyr gene codes for`（生物学）、`tyr best build mw3`（别的游戏）——83 个「攻略型词」不能当游戏需求 |
| 3 | Phantom Blade Zero | 0.5 | Game8 + Fextralife（phantomblade0.wiki.fextralife.com）+ IGN Wiki | **3** | 跳过（P≥3，与 2026-11-11 判定一致） |
| 4 | Sandustry | 2 | 官方 wiki.hoodedhorse.com/Sandustry + sandustry.wiki + sandustrydb.com + sandustry.org | **4** | 跳过（P≥3） |
| 5 | Breathedge 2 | **0（探测「无站」）** | breathedge2wiki.com + breathedge-2.wiki + breathedge2-wiki.com + breathedge2.com + breathedge2.info + breathedge2gg.wiki | **≥5** | 跳过（P≥3） |

### 本轮结论：无建站（今天没有可建的候选）

队列 5 个候选全部在闸门 2 被 SERP 复核划掉，MUST NOT 降闸门或从「差一点」提人凑数。

### 探测盲区实证（2026-11-14，Breathedge 2）

- 探测口径只查 `{slug}.wiki` / `{slug}.wiki.gg` / `{slug}wiki.com` 三个模板，对 Breathedge 2 全部返回「无站」，P=0。
- 其中 `breathedge2wiki.com` **确实存在且被 Google 索引**，探测本地 `curl: (6) Could not resolve host` 判成「无站」——解析失败被当成「没有」，不是「不可判定」。
- 同类变体域名（连字符 `breathedge-2.wiki`、`breathedge2-wiki.com`、`breathedge2.info`、`breathedge2gg.wiki`）探测模板**根本没有覆盖**。
- 2026-11-12 那一轮同样按探测判 P=0 并写入「无专属 wiki（只有 TechRaptor / VGtimes 单篇）」，**结论是错的**；若当时照 P=0 建站，会在 6 个专属站中间开站。
- 这条同时说明：现有「探测值是下界」的写法低估了盲区——不只是 SERP 专属 hub 看不见，**同模板域名解析失败也会被静默记成 0**。建议把 `curl` 解析失败（exit 6 / 000）记为「不可判定」而非「无站」，并把 `{slug}-{n}.wiki` 与 `{slug}2.com/.info` 类变体纳入探测。未在本轮改脚本，留作规则闭环。

### 下一顺位（差一点，三闸已过但排 #6）

- **Electoral Carnage**：独立词 66 / 攻略型 30（44.8%）｜探测 P=1.5（electoralcarnage.wiki:38 薄站）｜SERP：无专属攻略站（只有 alt-battles.fandom 的 power-scaling 页与 gamewiki.games 通用 hub）→ **P=1.5 < 3，三道闸全过**。
  - 本轮排 #6：与 Breathedge 2 同为攻略型 30，按独立词 104 > 66 落选。
  - 明天窗口仍在（B 池 D+124，窗口到 D+180），会被重扫。**若连续多轮因排序卡在 #6，需要主 Agent 决定是否调整平手时的排序键**，MUST NOT 本轮手工提人。
- **CPM 2**：探测 P=1，但 SERP 命中 gamerch.com/cpm2、atwiki、namu.wiki、gamewiki.games 四个专属 wiki → **P≥3，跳过**。