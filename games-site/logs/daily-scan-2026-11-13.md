# 每日扫描 2026-11-13

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 14 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 497 | 0 | 8 |
| B EA | 30~180 天 | 79 | 0 | 6 |
| C 发售 | 最近 14 天 | 698 | 0 | 6 |
| **合计** | 抓取 6197 | **1274** | 0 | **20** |

**B 池构成**：在营 EA 4 ／ EA 转正 0 ／ 未判定 14（转正的说明它已经 1.0，按发售池看待，不是「还在 EA」）

已采词 20 ｜ 过闸1 9 ｜ 可建 9 ｜ 已建站跳过 19

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | B | unknown | Valheim | 892970 | 2026-09-09 | D+64 | 268087 | 456 | 273 | 57.5% | 0.5 |
| 2 | B | unknown | RuneScape: Dragonwilds | 1374490 | 2026-09-15 | D+58 | 26971 | 388 | 220 | 54.3% | 1 |
| 3 | B | unknown | Paralives | 1118520 | 2026-05-25 | D+171 | 14871 | 396 | 161 | 39.9% | 1.5 |
| 4 | B | unknown | Scrap Mechanic | 387990 | 2026-07-24 | D+111 | 48212 | 351 | 148 | 41.6% | 0.5 |
| 5 | C | — | 9 Kings | 2784470 | 2026-11-12 | D+0 | 10344 | 250 | 108 | 41.7% | 0.5 |

## 差一点

- Deep Rock Galactic: Rogue Core（评测 7732，独立词 199，攻略型词 67，P=0，排序靠后（三闸已过））
- Aviassembly（评测 6780，独立词 140，攻略型词 38，P=0，排序靠后（三闸已过））
- ArcheAge Chronicles（评测 2005，独立词 160，攻略型词 30，P=1，排序靠后（三闸已过））
- Hot Dogs, Horseshoes & Hand Grenades（评测 19792，独立词 47，攻略型词 16，P=0，排序靠后（三闸已过））
- Queen's Domain（评测 4080，独立词 49，攻略型词 10，P=—，攻略型词 10<15）
- ROB RUN（评测 11430，独立词 36，攻略型词 6，P=—，攻略型词 6<15）
- Appulse（评测 0，独立词 22，攻略型词 0，P=—，攻略型词 0<8）
- Beat That Meat（评测 0，独立词 18，攻略型词 0，P=—，攻略型词 0<8）
- A Cold Comfort（评测 0，独立词 4，攻略型词 0，P=—，词不足 4<12）
- Can 'Em All（评测 2013，独立词 3，攻略型词 0，P=—，词不足 3<20）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。

## 主 Agent 复核记录（2026-11-13 04:40）

### 环境告警：类型闸本轮失明
`store.steampowered.com` 本机不可达（HTTP 000，`dig @1.1.1.1` 拿到 IP 后 `--resolve` 仍连不上），
脚本对取不到 `appdetails` 的候选记「不可判定、不拦」。所以本表「类型闸拦 0」不代表都过闸，
只代表**没判**。队列 5 个均为知名正式游戏（非软件/meme），类型本身不构成风险，但这条失真必须记下。

### 闸门 2 SERP 复核（每个候选 1 条 `{Game} wiki`，`P = max(探测, SERP)`）

| # | 游戏 | 探测 P | SERP 命中（专属厚站） | P_SERP | 判定 |
|--:|---|--:|---|--:|---|
| 1 | Valheim | 0.5 | Fextralife、Game8、valheimwiki.net、valheim-wiki.com、biligame、kamigame | ≥5 | ❌ 跳过 |
| 2 | RuneScape: Dragonwilds | 1 | 官方 dragonwilds.runescape.wiki、Fextralife、runescape-dragonwilds-game.wiki、hacktheminotaur | ≥4 | ❌ 跳过 |
| 3 | Paralives | 1.5 | paralives.wiki.gg、wikily.gg、Dexerto wiki、GameRant hub | ≥4 | ❌ 跳过 |
| 4 | Scrap Mechanic | 0.5 | Fandom（官方）scrapmechanic.fandom.com、scrapmech.wiki、scrapmechanic.org、bloxodes | ≥4 | ❌ 跳过 |
| 5 | 9 Kings | 0.5 | **官方 wiki.hoodedhorse.com/9_Kings**、ProGameGuides tier/guides、IGN 9 Kings hub、TheGamer | ≥3 | ❌ 跳过 |

### 今日结论
**队列 5 个全部在闸门 2 被 SERP 复核拦下，今天不建站。**
5 个都是已发行/大厂游戏，专属 wiki 早已长成，探测值（0.5–1.5）只是下界，真实竞争 ≥3。
按规则：不降闸门、不手挑游戏、不复活候选池；窗口每天滚动，明天重扫。
「差一点」列表同样都是成熟游戏（DRG Rogue Core / Aviassembly / ArcheAge Chronicles / HHHG），
即使补位也会遇到同样的 SERP 墙，今天不补建。