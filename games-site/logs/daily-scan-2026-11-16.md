# 每日扫描 2026-11-16

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天·仅限在营 EA（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 30 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 1081 | 2 | 8 |
| B EA | 30~180 天 | 46 | 0 | 6 |
| C 发售 | 最近 30 天 | 1326 | 0 | 6 |
| **合计** | 抓取 9289 | **2453** | 2 | **20** |

**B 池构成**：在营 EA 46 ／ EA 转正 33（已在前置闸剔除，不计入上表 B 池数）／ 未判定 0（取不到 ≠ 已转正，保留）

已采词 20 ｜ 过闸1 7 ｜ 可建 7 ｜ 已建站跳过 30

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | C | — | Call of Duty®: Modern Warfare® 4 | 4435490 | 2026-10-22 | D+24 | 6463 | 321 | 143 | 39.9% | 0 |
| 2 | B | in-ea | Tyr | 2445260 | 2026-09-02 | D+74 | 3705 | 284 | 83 | 28.5% | 0 |
| 3 | C | — | Phantom Blade Zero | 4115450 | 2026-10-28 | D+18 | 10450 | 241 | 81 | 31.5% | 0.5 |
| 4 | B | in-ea | Sandustry | 2764460 | 2026-08-13 | D+94 | 3550 | 176 | 46 | 25.7% | 2 |
| 5 | B | in-ea | Breathedge 2 | 2412960 | 2026-08-31 | D+76 | 1840 | 104 | 30 | 27.8% | 0 |

## 差一点

- Electoral Carnage（评测 3426，独立词 65，攻略型词 30，P=1.5，排序靠后（三闸已过））
- CPM 2（评测 1672，独立词 148，攻略型词 27，P=1，排序靠后（三闸已过））
- Queen's Domain（评测 4738，独立词 48，攻略型词 10，P=—，攻略型词 10<15）
- Gunman Contracts - Stand Alone（评测 1777，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Hopwood（评测 0，独立词 181，攻略型词 5，P=—，攻略型词 5<8）
- Moon Sweepers（评测 4914，独立词 21，攻略型词 3，P=—，攻略型词 3<15）
- ROB RUN（评测 19527，独立词 29，攻略型词 2，P=—，攻略型词 2<15）
- Become a Real Estate Tycoon（评测 0，独立词 2，攻略型词 1，P=—，词不足 2<12）
- Probably Stolen - Cyberpunk Shopkeeper Sim（评测 5438，独立词 6，攻略型词 0，P=—，词不足 6<20）
- Revive! Onsen Town!（评测 0，独立词 2，攻略型词 0，P=—，词不足 2<12）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。
---

## 主 Agent 复核（04:00 轮，SERP 补查，`P = max(探测, SERP)`）

> 对队列 5 个候选逐条实跑 1 条 WebSearch `{Game} wiki`，未沿用上轮结论；命中的专属 hub 与既有证据合并取最大值。
> 探测值只是下界（看不见 Fextralife / Game8 / IGN / Fandom / 官方 wiki）。

| # | 游戏 | 探测 P | 04:00 SERP 命中（该游戏专属 hub，厚站计 1） | P | 结论 |
|--:|---|--:|---|--:|---|
| 1 | Call of Duty®: Modern Warfare® 4 | 0 | Game8「MW4 Walkthrough & Guides Wiki」（含 Campaign Missions 分页）｜GameRant complete guide hub（Campaign/MP/DMZ）｜Kamigame CoD:MW4 攻略Wiki｜另 TheGamer / DotEsports 单篇（不计） | **3** | 跳过（P≥3） |
| 2 | Tyr | 0 | tyrhq.com（Energy & Abilities / FAQ / Basic Seeker Guide，专属厚站）｜gamewiki.games/games/tyr｜tposegaming 全 18 坦克｜grindnstrat / ggguides / thegamesedge（同一游戏多篇） | **≥3** | 跳过（P≥3；另撞名：SERP 命中 Mu Online 的 Tyr 套装页，闸 3 词表也含 `tyr shoes`/`tyr cup`） |
| 3 | Phantom Blade Zero | 0.5 | Game8 PBZ wiki（含 build 分页）｜Fextralife phantomblade0.wiki.fextralife.com｜GameSpot Guides Hub｜GameRant 指南库｜IGN poradnik｜Mobalytics build | **≥3** | 跳过（P≥3） |
| 4 | Sandustry | 2 | 官方 wiki.hoodedhorse.com/Sandustry｜sandustry.org（tech tree）｜sandustry.wiki（energy）｜namu.wiki 词条｜indiebunny / sportskeeda 单篇（不计） | **≥3** | 跳过（P≥3，官方 wiki 计厚站） |
| 5 | Breathedge 2 | 0（探测「无站」，按 11-14 规则不计 0） | VG Times「Breathedge 2 Guides」hub（多篇：crafting / walkthrough / side quests）｜TechRaptor 多篇（materials / snowman / attendant）｜Destructoid / GameRant 单篇｜合并 11-14 已证域名 breathedge2-wiki.com（36 篇）、breathedge-2.wiki、breathedge2.com、breathedge2.info、breathedge2gg.wiki | **≥3** | 跳过（P≥3） |

### 本轮结论：无建站

队列 5 个候选全部在闸门 2 / 闸门 3 被划掉。MUST NOT 降闸门、MUST NOT 从「差一点」提人凑数
（`Electoral Carnage` P=1.5、`CPM 2` P=1 仍排 #6+，属排序靠后而非降闸）。

### 连续轮次留档

| 轮次 | 队列 | 结果 |
|---|---|---|
| 2026-11-14 21:00 | CoD MW4 / Tyr / PBZ / Sandustry / Breathedge 2 | 全部 SERP 划掉，0 建站 |
| 2026-11-15 04:00 | 同上 5 个 | 全部 SERP 划掉，0 建站 |
| 2026-11-15 21:00 | 同上 5 个 | 全部 SERP 划掉，0 建站 |
| 2026-11-16 04:00 | 同上 5 个（仅评测数上涨） | 全部 SERP 划掉，0 建站 |

**按「连续 3 天 0 合格」的口径已触发**：2026-11-14 04:55 建过 deeprockgalacticroguecorewiki，
之后 11-15、11-16 两天零建站，加上 11-14 21:00 轮共 4 轮零产出 —— 需复核窗口天数与评测门槛是否失效。

**本轮复核结论：窗口与门槛没有失效，失效的是排序位置。**
三池供给正常（抓取 9,289 行 → A 1,081 / B 46 / C 1,326 共 2,453 候选，采词 20，过闸 1 共 7 个），
「没有游戏」不成立；问题是**排序第一键（攻略型词绝对数）系统性把厚竞争大作排进前 5**，
再被闸门 2 划掉且不补位。详细证据与三个修法见 `others/queue-gridlock-2026-11-15.md`（方案 A/B/C 待用户拍板）。
本轮 MUST NOT 自行改排序规则或从 nearMiss 提人。

### 自然缓解时间点

- CoD MW4（2026-10-22）→ **2026-11-21** 满 30 天滚出 C 池窗口；
- Phantom Blade Zero（2026-10-28）→ **2026-11-27** 滚出。
Tyr / Sandustry / Breathedge 2 属 B 池 30–180 天窗口，不会自然滚出，只能靠排序修法或它们自己长够词数后不再是前 5。
