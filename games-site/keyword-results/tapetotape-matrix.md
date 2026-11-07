# Tape to Tape — 页面矩阵

> 建站决策：2026-11-07（主 Agent 临时加跑轮）
> 词库输入：`keyword-results/tapetotape.md`（2026-11-07 复采：原始 197 / 去重 152 / 有效 89 / 噪声率 41.4% / 锚定率 58.6%）
> 游戏：Tape to Tape（Steam appid 1566200，1.0 于 2026-10-23 发售）
> 口径：一个搜索意图 = 一个内页；页型是候选池，无对应搜索词不建。

## 分组（MECE）

| 组 | 覆盖词 | 说明 |
|---|---|---|
| 上手（Beginner） | `beginner tips` / `tips` / `tutorial` / `guide` / `walkthrough` | 前 2 小时、核心循环、得分方式 |
| 队伍（Squads） | `characters` / `unlock teams` / `squads` | 19 个 Squad 的规则差异与首发选择 |
| 解锁（Unlocks） | `unlocks` / `how to unlock superstars` / `quests` | 1.0 挑战解锁系统、Benchwarmer 任务 |
| 天赋（Talents） | `talents` / `best talents` / `best skills` / `abilities` | 天赋/技能分级与协同 |
| Boss | `bosses` / `final boss` | 三个 Act 的 Boss 与 Elite 队 |
| 装备（Relics） | `items` / `boxes` / `golden helmet` | Relic 与 Power-up 池、叠加协同 |
| 成就 | `achievement guide` | 108 成就分类与高性价比路线 |
| 平台/FAQ（静态页） | `ps5` / `switch` / `xbox` / `steam` / `multiplayer` / `price` / `release date` | 由 `/faq` 静态页承载，不进攻略正文 |

> Codes 组：游戏无兑换码（买断制），建站用 `--no-codes`，**不建 codes 页**。`tape to tape steam code` 属 Steam key 购买意图，由 FAQ 覆盖。

## 页面清单

| 页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| Beginner Guide（`beginner-guide`） | tape to tape beginner tips / tape to tape tips / tape to tape tutorial | 首次上手怎么玩、如何得分、先点哪个地图站 | 2 Beginner | P0 | S1 Steam 商店页；S2 1.0 公告；S5 gametruth；S6 superstarreviews | 1,450 |
| Squads Guide（`squads-guide`） | tape to tape characters / tape to tape unlock teams / tape to tape squads | 19 个 Squad 各是什么规则、新手先玩哪个 | 4 核心机制 | P0 | S1；S2；S5；S6 | 1,450 |
| Unlock Guide（`unlock-guide`） | tape to tape unlocks / tape to tape how to unlock superstars / tape to tape quests | 1.0 挑战解锁系统怎么运作、先解什么 | 4 核心机制 | P0 | S1；S2；S3 Patch #4；S5；S6 | 1,400 |
| Talents Tier List（`talents-tier-list`） | tape to tape best talents / tape to tape best skills / tape to tape talents / tape to tape abilities | 哪些天赋/技能强、怎么选 | 3 Tier List | P0 | S2；S5；S6；S8 Speedrun 论坛 | 1,400 |
| Boss Guide（`boss-guide`） | tape to tape bosses / tape to tape final boss | 各 Act Boss 机制与打法 | 4 核心机制/Boss | P0 | S2；S7 walkthrough；S6 | 1,500 |
| Relics & Power-ups（`relics-and-powerups`） | tape to tape items / tape to tape boxes / tape to tape golden helmet | Relic/Power-up 池、怎么叠协同 | 4 核心机制 | P0 | S2；S5；S7 | 1,300 |
| Achievements Guide（`achievements-guide`） | tape to tape achievement guide | 108 成就怎么分类、先做哪些 | 4 核心机制 | P0 | S1；S2；S8 | 1,300 |
| FAQ（静态页 `/faq`，非 guides） | tape to tape ps5 / switch / xbox / steam / multiplayer / price / release date | 平台、价格、联机、发售日 | 5 FAQ | P0 | S1；S2；S10 PS Store | — |

**首批合计**：7 篇内页 + 1 个静态 FAQ，攻略正文 9,800–10,500 词（≥8,000），单篇 ≥1,300 词（≥1,200）。

## 未来扩展（P1/P2，本轮不建）

| 页面名（slug） | 目标搜索词 | 触发条件 |
|---|---|---|
| `act-3-golfers-deep-dive` | tape to tape golfers | 若 `boss-guide` 的 Golfers 小节有搜索词支撑，再拆页 |
| `squad-tier-list` | tape to tape best squad | 若 `squads-guide` 的选队段拿到稳定搜索量 |
| `benchwarmer-quests` | tape to tape benchwarmer quests | 若 `unlock-guide` 的任务表需要独立承载 |

## 素材源编号

见 `keyword-results/tapetotape-sources.md`（S1–S10，含 URL 与抓取日期）。
