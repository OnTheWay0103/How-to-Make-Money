# 每日扫描 2026-11-14

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天·仅限在营 EA（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 30 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 1138 | 3 | 8 |
| B EA | 30~180 天 | 47 | 0 | 6 |
| C 发售 | 最近 30 天 | 1329 | 0 | 6 |
| **合计** | 抓取 9306 | **2514** | 3 | **20** |

**B 池构成**：在营 EA 47 ／ EA 转正 31（已在前置闸剔除，不计入上表 B 池数）／ 未判定 0（取不到 ≠ 已转正，保留）

已采词 20 ｜ 过闸1 7 ｜ 可建 7 ｜ 已建站跳过 29

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | C | — | Call of Duty®: Modern Warfare® 4 | 4435490 | 2026-10-22 | D+22 | 6356 | 321 | 143 | 39.9% | 0 |
| 2 | B | in-ea | Tyr | 2445260 | 2026-09-02 | D+72 | 3666 | 284 | 83 | 28.5% | 0 |
| 3 | C | — | Phantom Blade Zero | 4115450 | 2026-10-28 | D+16 | 9796 | 238 | 83 | 32.3% | 0.5 |
| 4 | B | in-ea | Deep Rock Galactic: Rogue Core | 2605790 | 2026-05-20 | D+177 | 7784 | 199 | 67 | 32.8% | 0 |
| 5 | B | in-ea | Sandustry | 2764460 | 2026-08-13 | D+92 | 3542 | 176 | 47 | 26.3% | 2 |

## 差一点

- Electoral Carnage（评测 3398，独立词 66，攻略型词 30，P=1.5，排序靠后（三闸已过））
- CPM 2（评测 1621，独立词 148，攻略型词 27，P=1，排序靠后（三闸已过））
- Queen's Domain（评测 4297，独立词 49，攻略型词 10，P=—，攻略型词 10<15）
- Gunman Contracts - Stand Alone（评测 1768，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Moon Sweepers（评测 4626，独立词 20，攻略型词 4，P=—，攻略型词 4<15）
- ROB RUN（评测 13387，独立词 31，攻略型词 3，P=—，攻略型词 3<15）
- AetherCycle（评测 0，独立词 16，攻略型词 2，P=—，攻略型词 2<8）
- Ashen Throne（评测 0，独立词 22，攻略型词 0，P=—，攻略型词 0<8）
- A Game About Digging A Hole™ Together（评测 0，独立词 7，攻略型词 0，P=—，词不足 7<12）
- Probably Stolen - Cyberpunk Shopkeeper Sim（评测 5109，独立词 5，攻略型词 0，P=—，词不足 5<20）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。

## 主 Agent 复核（2026-11-14 04:xx，SERP 补查，`P = max(探测, SERP)`）

| # | 游戏 | 探测 P | SERP 命中（厚站计 1） | P | 结论 |
|--:|---|--:|---|--:|---|
| 1 | Call of Duty®: Modern Warfare® 4 | 0 | Game8 MW4 专属 wiki + Kamigame MW4 攻略 wiki + GameRant MW4 guides hub | **3** | 跳过（P≥3） |
| 2 | Tyr | 0 | tyrhq.com + gamewiki.games/games/tyr | — | **跳过（撞名，闸 3）**：`tyr shoes discount code` / `tyr athlete codes` / `tyr coupon codes`（TYR 运动品牌）、`tyr cup codes roblox`（Roblox）、`tyr gene codes for`（生物学）、`tyr best build mw3`（别的游戏）——83 个「攻略型词」不能当游戏需求 |
| 3 | Phantom Blade Zero | 0.5 | Game8 + Fextralife(phantomblade0.wiki.fextralife.com) + IGN Wiki | **3** | 跳过（P≥3，与 2026-11-11 判定一致） |
| 4 | Deep Rock Galactic: Rogue Core | 0 | deeprockgalactic.wiki.gg 的 `Rogue_Core:` 专页 + Mobalytics `gamebase/drg-rogue-core` 专属 hub | **2** | **可建** |
| 5 | Sandustry | 2 | 官方 wiki.hoodedhorse.com/Sandustry + sandustry.wiki + sandustrydb.com + sandustry.org | **4** | 跳过（P≥3） |

> 计数口径：只数「独立域名 + 围绕该游戏 + 持续更新」的专属攻略站/hub；媒体大站的单篇不计。GameRant 的 per-game guides hub、Kamigame 的 per-game wiki 按「该游戏专属 hub」计厚站 —— 2026-11-11 的教训是探测与单条 SERP 都会**低估**，宁可算高。
> 词表撞名扫描：MW4 / DRG RC / Sandustry 均无通用词污染；Tyr 污染严重（见上）。