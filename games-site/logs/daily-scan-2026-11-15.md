# 每日扫描 2026-11-15

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天·仅限在营 EA（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 30 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 1067 | 3 | 8 |
| B EA | 30~180 天 | 46 | 0 | 6 |
| C 发售 | 最近 30 天 | 1340 | 0 | 6 |
| **合计** | 抓取 9549 | **2453** | 3 | **20** |

**B 池构成**：在营 EA 46 ／ EA 转正 32（已在前置闸剔除，不计入上表 B 池数）／ 未判定 0（取不到 ≠ 已转正，保留）

已采词 20 ｜ 过闸1 7 ｜ 可建 7 ｜ 已建站跳过 30

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | C | — | Call of Duty®: Modern Warfare® 4 | 4435490 | 2026-10-22 | D+23 | 6415 | 321 | 143 | 39.9% | 0 |
| 2 | C | — | Phantom Blade Zero | 4115450 | 2026-10-28 | D+17 | 10134 | 243 | 85 | 32.8% | 0.5 |
| 3 | B | in-ea | Tyr | 2445260 | 2026-09-02 | D+73 | 3691 | 284 | 83 | 28.5% | 0 |
| 4 | B | in-ea | Sandustry | 2764460 | 2026-08-13 | D+93 | 3546 | 176 | 47 | 26.3% | 2 |
| 5 | B | in-ea | Breathedge 2 | 2412960 | 2026-08-31 | D+75 | 1835 | 104 | 30 | 27.8% | 0 |

## 差一点

- Electoral Carnage（评测 3413，独立词 65，攻略型词 30，P=1.5，排序靠后（三闸已过））
- CPM 2（评测 1643，独立词 148，攻略型词 27，P=1，排序靠后（三闸已过））
- Queen's Domain（评测 4511，独立词 47，攻略型词 11，P=—，攻略型词 11<15）
- Gunman Contracts - Stand Alone（评测 1775，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Biden Blast（评测 0，独立词 23，攻略型词 2，P=—，攻略型词 2<8）
- Moon Sweepers（评测 4749，独立词 19，攻略型词 2，P=—，词不足 19<20）
- AetherCycle（评测 0，独立词 16，攻略型词 2，P=—，攻略型词 2<8）
- ROB RUN（评测 16044，独立词 28，攻略型词 1，P=—，攻略型词 1<15）
- My Otaku Girlfriend（评测 0，独立词 8，攻略型词 0，P=—，词不足 8<12）
- A Game About Digging A Hole™ Together（评测 0，独立词 7，攻略型词 0，P=—，词不足 7<12）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。

## 主 Agent 复核（04:00 轮，SERP 补查，`P = max(探测, SERP)`）

> 每个候选各跑 1 条 WebSearch `{Game} wiki`；专属攻略 hub 厚站计 1。竞争站不会一夜消失，今日结果与 2026-11-14 复核证据合并取最大值。

| # | 游戏 | 探测 P | SERP 命中（该游戏专属 hub / wiki，厚站计 1） | P | 结论 |
|--:|---|--:|---|--:|---|
| 1 | Call of Duty®: Modern Warfare® 4 | 0 | Game8 MW4 专属 wiki（今日复现）+ Kamigame MW4 攻略 wiki + GameRant MW4 guides hub（11-14 已证） | **3** | 跳过（P≥3） |
| 2 | Phantom Blade Zero | 0.5 | Game8 PBZ wiki + Fextralife（phantomblade0.wiki.fextralife.com）+ IGN Wiki（今日复现） | **3** | 跳过（P≥3，与 11-11/11-14 一致） |
| 3 | Tyr | 0 | tyrhq.com + gamewiki.games/games/tyr + tposegaming 全 18 坦克攻略 hub | **≥2.5** | **跳过（撞名，闸 3）**：词表实测含 `tyr shoes` / `tyr cup` / `tyr god` / `tyr cxt`，TYR 运动品牌与生物学术语把非游戏词算进攻略型；即使按 SERP 也接近 3 |
| 4 | Sandustry | 2 | 官方 wiki.hoodedhorse.com/Sandustry + sandustry.wiki + sandustrydb.com + sandustry.org + en.namu.wiki | **≥4** | 跳过（P≥3） |
| 5 | Breathedge 2 | 0（探测「无站」） | breathedge2-wiki.com（专属 36 篇）+ vgtimes Breathedge 2 guides hub；11-14 另证 breathedge-2.wiki / breathedge2.com / breathedge2.info / breathedge2gg.wiki | **≥3** | 跳过（P≥3） |

### 本轮结论：无建站（今天没有可建的候选）

队列 5 个候选全部在闸门 2 / 闸门 3 被划掉，MUST NOT 降闸门或从「差一点」提人凑数。
「差一点」里 Electoral Carnage（P=1.5，三闸已过）与 CPM 2 仍排 #6+，明天窗口还在会重扫；**排序平手规则未调整，本轮不手工提人**。