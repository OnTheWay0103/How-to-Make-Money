# Chrono CCG — 页面矩阵（词 → 页 → 意图 → 素材 → 优先级）

> 输入（只读）：`keyword-results/chronoccg.md`（2026-11-26 采集；53 独立词，攻略型 15，噪声率 58.6%）。
> 规则：`docs/STRATEGY-内容生产.md` §二（MECE / 一个搜索意图一行 / 禁大空类）、§三（双源素材）。
> 素材 ID 见 `keyword-results/chronoccg-sources.md`（A=官方 / B=社区）。
> 首批 6 页，目标总词数 ≥ 8,000（单篇 ≥1,200）。

## 0. 事实基线（写稿直接引用，全部官方核实，2026-11-30）

| 字段 | 值 | 来源 |
|---|---|---|
| 官方写法 | `Chrono CCG` | A1 |
| 开发商 / 发行商 | Infinite or Bust Games Inc.（自研自发） | A1 |
| 发售 | Steam **Early Access: Jun 23, 2026** | A1 |
| 价格 | **Free To Play**；内购 | A1 |
| 平台 | Steam（Windows / macOS）、Epic Games Store、Android（Google Play）、官方 Windows 启动器；**iOS 未上线（coming soon）**；Linux 未列出 | A1 + A6 |
| 模式 | Draft / ladder / direct challenges / solo practice；官方 Grand Prix 赛事 | A1 + A7 |
| 牌组规则 | 42 张 = 2 Divers + 40；每个 Diver 所属 Syndicate 的卡最多 3 张；同 Syndicate 双 Diver 只可用该 Syndicate | A2 |
| 核心数值 | Core 20 起始 / 50 上限；场上最多 6 Agents；手牌上限 10；每回合 1 空水晶 + 补满；Energy Reserve 最多 3（只能付 Action） | A2 |
| Syndicates | Lifeblood / Sungrace / Silence / Singularity / Splintergleam / Phasetide | A2 |
| 版本节奏 | Patch 0.10.8 → 0.10.9（10 月中季）→ 0.10.10 → 0.11.1 → **0.11.2（11-17）**；11-25 周更 | A4 |
| 商城 | Crystals $4.99 / $9.99 / $24.99；Escalation 包 $34.99 / $69.99 / $139.99；Lost / Divergent Wildcards；网页商店限时加成 | A5 |
| Grand Prix | Day 2 Top 32 decklists：32 选手 / 64 套牌、Bo3、**每人两套且每套须赢一局**；Round 1 11-29 16:00 UTC | A7 |
| Codes | 官方 store / news / rules / mobile 页面均**未发现公开兑换码系统**（2026-11-30） | A1–A6 |
| 跨平台进度 / 跨平台联机 | 官方页面未说明 → **不可判定** | A1–A6 |
| 评测数 | Steam 约 **700+** 条（2026-11-30 快照，非最终分） | A1 |

> 数值纪律：官方没给的一律写 `不可判定`；社区数据（B1）只作线索，不当作当前版本事实。

## 1. 分组总览（MECE）

| # | 分组 | 行数 | 覆盖的需求面 |
|---|---|---:|---|
| A | 上手（第一局到第一周） | 2 | 规则、回合流程、能量、胜负；组牌合法性 |
| B | 进阶（牌组与对局） | 2 | 关键词/战斗/Chain；meta/tier list/archetypes |
| C | 赛事（competitive） | 1 | Grand Prix 赛制、两套牌规则、备赛 |
| D | 信息（平台/发售/价格/码） | 1 | 发售日、平台、Android/iOS、F2P、codes |

## 2. 页面矩阵

| # | 页面（content/guides） | 主词 | 辅词 | 搜索意图 | 素材源 | 优先级 | 目标词数 |
|--:|---|---|---|---|---|---|--:|
| 1 | `beginner-guide.md` | chrono ccg beginner guide | how to play / rules / guide / tips / new player | 第一次玩，想知道怎么赢 | A2 + A1 + A3 | P0 | 1,600 |
| 2 | `deck-building-guide.md` | chrono ccg deck building | deck builder / budget decks / beginner decks / best starter deck | 想组一套合法且能赢的 42 张 | A2 + A3 + A5 + A1 | P0 | 1,300 |
| 3 | `best-decks-meta-guide.md` | chrono ccg deck tier list | tier list / meta / best decks / decks / meta decks | 想知道当前什么牌组强 | A7 + A2 + B1 + A4 | P0 | 1,350 |
| 4 | `cards-keywords-guide.md` | chrono ccg cards | card list / keywords / combat / rules | 读卡/查关键词/理解战斗顺序 | A2 + A3 + A1 | P1 | 1,350 |
| 5 | `grand-prix-competitive-guide.md` | chrono ccg grand prix | tournament / competitive / decklists / meta decks | 想参赛/看懂赛制 | A7 + A4 + A2 + A1 | P1 | 1,300 |
| 6 | `faq-release-platforms-codes.md` | chrono ccg release date | mobile / codes / steam / review / ios / patch notes / discord | 查发售、平台、价格、有没有码 | A1 + A6 + A5 + A4 | P0 | 1,250 |

> 「codes」没有独立成页：官方无兑换码系统，单独写 1,200 词的码页只能注水；归入 FAQ 的明确问答，避免误导。
> 「card list」暂以 cards/keywords 页承接；等官方 cards 页可稳定抓取或社区补齐后，再单独开页。
