# 每日扫描 2026-11-12

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 14 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 1000 | 4 | 8 |
| B EA | 30~180 天 | 79 | 0 | 6 |
| C 发售 | 最近 14 天 | 676 | 1 | 6 |
| **合计** | 抓取 7300 | **1755** | 5 | **20** |

已采词 20 ｜ 过闸1 8 ｜ 可建 8 ｜ 已建站跳过 21

## 建站队列

| # | 池 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | B | Valheim | 892970 | 2026-09-09 | D+63 | 268033 | 309 | 178 | 56.7% | 0.5 |
| 2 | B | RuneScape: Dragonwilds | 1374490 | 2026-09-15 | D+57 | 26954 | 274 | 152 | 53.7% | 1 |
| 3 | B | Scrap Mechanic | 387990 | 2026-07-24 | D+110 | 48210 | 233 | 98 | 41.7% | 0.5 |
| 4 | B | TCG Card Shop Simulator | 3070070 | 2026-09-14 | D+58 | 34419 | 220 | 91 | 39.9% | 1.5 |
| 5 | C | Phantom Blade Zero | 4115450 | 2026-10-28 | D+14 | 9170 | 173 | 59 | 32.8% | 0.5 |

## 差一点

- Cecilia（评测 0，独立词 148，攻略型词 36，P=0，排序靠后（三闸已过））
- GROUND BRANCH（评测 15330，独立词 141，攻略型词 33，P=0，排序靠后（三闸已过））
- Apple Crumble（评测 0，独立词 111，攻略型词 26，P=0，排序靠后（三闸已过））
- ArcheAge Chronicles（评测 1921，独立词 105，攻略型词 14，P=—，攻略型词 14<15）
- Hot Dogs, Horseshoes & Hand Grenades（评测 19789，独立词 33，攻略型词 7，P=—，攻略型词 7<15）
- Queen's Domain（评测 3776，独立词 37，攻略型词 6，P=—，攻略型词 6<15）
- ROB RUN（评测 8945，独立词 28，攻略型词 1，P=—，攻略型词 1<15）
- Colonials（评测 0，独立词 19，攻略型词 1，P=—，攻略型词 1<8）
- Probably Stolen - Cyberpunk Shopkeeper Sim（评测 4694，独立词 5，攻略型词 0，P=—，词不足 5<20）
- Chrome Circuit（评测 0，独立词 5，攻略型词 0，P=—，词不足 5<12）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。
---

## 主 Agent 复核记录（2026-11-12）

### 闸门 2 补跑 SERP（`{游戏名} wiki`，一条一条跑）

| # | 游戏 | SERP 命中的专属站 | P_SERP | P_探测 | **P = max** | 结论 |
|--:|---|---|--:|--:|--:|---|
| 1 | Valheim | valheim.wiki.fextralife.com（厚）、game8.co/games/valheim（厚）、ign.com/wikis/valheim（厚）、valheim.fandom.com（厚） | ≥4 | 0.5 | **≥4** | 跳过（P≥3） |
| 2 | RuneScape: Dragonwilds | dragonwilds.runescape.wiki（厚）、runescapedragonwilds.wiki.fextralife.com（厚）、runescape-dragonwilds-game.wiki（厚）、runescape-dragonwilds.wiki（厚） | ≥4 | 1 | **≥4** | 跳过（P≥3） |
| 3 | Scrap Mechanic | scrapmechanic.fandom.com（官方 wiki，厚）、scrapmech.wiki（厚）、scrapmechanic.org（厚） | 3 | 0.5 | **3** | 跳过（P≥3，明天窗口还在会重判） |
| 4 | TCG Card Shop Simulator | tcg-card-shop.fandom.com（该游戏 Fandom hub）、tcgcardshopsimulator.wiki（独立攻略站） | 2 | 1.5 | **2** | **可建** |
| 5 | Phantom Blade Zero | game8.co/games/Phantom-Blade-Zero（厚）、phantomblade0.wiki.fextralife.com（厚）、ign.com/wikis/phantom-blade-zero（厚） | 3 | 0.5 | **3** | 跳过（P≥3） |

- 不计分的命中：gamerant.com（综合站）、namu.wiki（综合站）、gry-online.pl（综合站）、Wikipedia、Giant Bomb、hacktheminotaur → 按规则「大站单篇不计」。
- ⚠️ 证据强度说明：TCG 的 Fandom 页面本机 DNS 被污染（解析到 Facebook IP），**正文没读到**，厚薄按「该游戏专属 hub + SERP 收录」判 1 个厚站。探测值本身已经是 1.5，所以 P=2 的结论**不依赖**对 Fandom 的厚度假设；只有 Fandom 被判 ≥2 个厚站才会翻盘，不成立。

### 闸门 3 人工扫词表（撞名检查）

| 候选 | 独立词 / 攻略型词 | 扫词结论 |
|---|---|---|
| Cecilia | 148 / 36 | ❌ **撞名**：`cecilia bossa` / `cecilia bossard` / `cecilia code geass` / `cecilia genshin characters` / `cecilia cheung beauty tips` 全是人名与非本作词，真正的游戏词几乎为零 → 不建 |
| Apple Crumble | 111 / 26 | ❌ **撞名**：`co op apple crumble 450g` / `apple crumble calories` / `world's best apple crumble` 全是甜点食谱，噪声率 46.7% → 不建 |
| GROUND BRANCH | 141 / 33 | ✅ 干净（噪声率 14.9%、锚定率 85.1%），但 P=0 也排在队列 5 名之外 → 明天重排 |
| TCG Card Shop Simulator | 220 / 91 | ✅ 干净（噪声率 10.2%、锚定率 89.8%），词簇与页型一一对得上 → 建 |

### 今天的决定

- 队列 5 个里 4 个被 SERP 划掉，**TCG Card Shop Simulator 是唯一 P<3 且闸门 3 通过的候选** → 今天建这 1 个站（唯一合格，不为了凑数降闸门）。
- 产能闸今天只出 1 个，剩余名额空着。**MUST NOT** 用 Valheim / RuneScape / Scrap Mechanic / Phantom Blade Zero 填 —— 它们是「今天跳过」，不是「放弃」，明天窗口还在会重判。
- 建站证据：`keyword-results/tcgcardshopsimulator-matrix.md`（8 页）、`keyword-results/tcgcardshopsimulator-sources.md`（官方源底稿）。

### 本轮暴露的两个规则问题（待改，未在本次扫街里临时改闸门）

1. **B 池语义与命名不符**：`tags=493&sort_by=Released_DESC` 拉回来的是「带 EA 标签、最近 180 天发售」的游戏，其中包含**刚从 EA 转正**的（GROUND BRANCH 页面同时显示 Release Date 2026-07-16 与 Early Access Release Date 2018-08-14）。也就是说 B 池实际筛的是「EA 出身的老游戏刚转正」，不是「还在 EA 中的新游戏」。今天队列 B 池 4 个全是这一类（Valheim / RuneScape / Scrap Mechanic / TCG 都是 EA 转正）。
2. **A 池撞名误报**：Cecilia / Apple Crumble 数值过闸但词全是非游戏词，目前只靠人工扫词兜底。需要在采词前加一道「游戏词占比」自动检查，否则每天都要人工捞。

> 处置：今天先把测试站建起来验证新流程（用户指定），**规则改动单独一轮做**，改完再跑次日定时轮，避免同一轮既改规则又用规则。
