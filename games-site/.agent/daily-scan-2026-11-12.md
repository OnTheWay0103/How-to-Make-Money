# 每日扫描 2026-11-12

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 14 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 1018 | 3 | 8 |
| B EA | 30~180 天 | 78 | 0 | 6 |
| C 发售 | 最近 14 天 | 167 | 2 | 6 |
| **合计** | 抓取 5075 | **1263** | 5 | **20** |

**B 池构成**：在营 EA 12 ／ EA 转正 6 ／ 未判定 0（转正的说明它已经 1.0，按发售池看待，不是「还在 EA」）

已采词 20 ｜ 过闸1 8 ｜ 可建 8 ｜ 已建站跳过 12

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | B | exited | Valheim | 892970 | 2026-09-09 | D+63 | 268037 | 309 | 178 | 56.7% | 0.5 |
| 2 | B | exited | RuneScape: Dragonwilds | 1374490 | 2026-09-15 | D+57 | 26957 | 274 | 152 | 53.7% | 1 |
| 3 | B | in-ea | Paralives | 1118520 | 2026-05-25 | D+170 | 14862 | 261 | 102 | 38.5% | 1.5 |
| 4 | B | exited | Scrap Mechanic | 387990 | 2026-07-24 | D+110 | 48211 | 233 | 98 | 41.7% | 0.5 |
| 5 | C | — | Find The Needle | 5160800 | 2026-11-06 | D+5 | 496 | 117 | 43 | 33.9% | 1 |

## 差一点

- Cecilia（评测 0，独立词 148，攻略型词 36，P=0，排序靠后（三闸已过））
- GROUND BRANCH（评测 15330，独立词 141，攻略型词 33，P=0，排序靠后（三闸已过））
- Apple Crumble（评测 0，独立词 111，攻略型词 26，P=0，排序靠后（三闸已过））
- Hot Dogs, Horseshoes & Hand Grenades（评测 19790，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Signs of Life（评测 735，独立词 70，攻略型词 4，P=—，攻略型词 4<15）
- BOXROOM（评测 349，独立词 36，攻略型词 1，P=—，攻略型词 1<15）
- Colonials（评测 0，独立词 19，攻略型词 1，P=—，攻略型词 1<8）
- Football Manager 27（评测 1035，独立词 49，攻略型词 0，P=—，攻略型词 0<15）
- Booster Pack Heroes（评测 404，独立词 20，攻略型词 0，P=—，攻略型词 0<15）
- Chrome Circuit（评测 0，独立词 5，攻略型词 0，P=—，词不足 5<12）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。

---

## 主 Agent 复核记录（2026-11-12 04:00 轮）

### 闸门 2 补跑 SERP（`{游戏名} wiki`，逐个跑）

| # | 游戏 | SERP 命中的专属站 | P_SERP | P_探测 | **P = max** | 结论 |
|--:|---|---|--:|--:|--:|---|
| 1 | Valheim | valheim.wiki.fextralife.com（厚）、game8.co/games/valheim（厚）、ign.com/wikis/valheim（厚）、valheim.fandom.com（厚）、valheim-wiki.com（厚） | ≥4 | 0.5 | **≥4** | 跳过 |
| 2 | RuneScape: Dragonwilds | dragonwilds.runescape.wiki（官方社区 wiki，厚）、runescapedragonwilds.wiki.fextralife.com（厚）、runescape-dragonwilds-game.wiki（厚） | ≥3 | 1 | **≥3** | 跳过 |
| 3 | Paralives | **ign.com/wikis/paralives（厚）**、paralives.wiki.gg（808 篇，厚）、thegameswiki.com/paralives/wiki（~100 篇，厚）、wikily.gg/paralives（厚） | **≥4** | 1.5 | **≥4** | 跳过（探测严重低估：只看见 paralives.wiki / wiki.gg，没看见 IGN hub 与 thegameswiki） |
| 4 | Scrap Mechanic | scrapmechanic.fandom.com（官方 Fandom，厚）、scrapmech.wiki（厚）、scrapmechanic.org（厚） | 3 | 0.5 | **3** | 跳过（P≥3，明天窗口还在会重判） |
| 5 | Find The Needle | findtheneedlee.wiki / find-the-needle-game.wiki / find-the-needle-wiki.wiki（均指向 **Roblox 同名游戏**，非本作 appid 5160800） | — | 1 | — | **闸门 3 撞名，跳过**（见下） |

- 不计分：en.wikipedia.org、gamerant.com、dexerto.com/wikis/paralives（综合站/大站）、namu.wiki、9game.cn。
- **Paralives 是本轮最容易被误建的候选**：脚本探测 P=1.5，实际 IGN Wiki 有专属 hub（厚）+ thegameswiki（~100 篇）+ wiki.gg（808 篇）+ wikily → P≥4。这正是「探测只是下界」的又一例。

### 闸门 3 人工扫词表（撞名检查）

| 候选 | 独立词 / 攻略型词 | 扫词结论 |
|---|---|---|
| Paralives | 261 / 102 | ✅ 干净（噪声 5.0%、锚定率 95.0%，无 `parallel lives` 类非游戏词）—— 但闸门 2 已拒 |
| Find The Needle | 117 / 43 | ❌ **撞名**：`find the needle roblox codes`、`find the needle in the haystack roblox`、`find the needle roblox wiki` 等 9 条明确指向 Roblox 同名游戏；SERP 上的三个「wiki」也全是 Roblox 版 → 词表被 Roblox 搜索污染，建站抢不到本作意图 → 不建 |
| Valheim / RuneScape / Scrap Mechanic | — | 闸门 2 已拒，不再查 |

### 今天的决定

- 队列 5 个候选：4 个被 `P ≥ 3` 划掉（Valheim / RuneScape: Dragonwilds / Paralives / Scrap Mechanic），1 个被撞名划掉（Find The Needle）。
- **今天没有可建站（不降闸门、不补位）**。差一点的 Cecilia / GROUND BRANCH / Apple Crumble 仍在池内，明天窗口滚动会重扫重排；GROUND BRANCH 探测 P=0 且词表干净（前一版复核记录），若明天进队列且 SERP 复核 P<3，优先建它。
- 本轮无新建站，产能留给下一轮；同日 01:00 轮已建 `tcgcardshopsimulatorwiki`。