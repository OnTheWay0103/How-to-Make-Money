# REJECTED DRAFT — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/rejecteddraft.md`（2026-12-20 采集：原始建议 185 / 去重 115 / 有效词条 40 / 独立词 40 / 近重复变体 0 / 噪声率 65.2% / 品牌锚定率 34.8% / 请求失败 0；本文件未重采、未改词库与 `CANDIDATE-POOL.md`）编制。
> 素材源见 `keyword-results/rejecteddraft-sources.md`（每页 ≥2 源、≥1 官方；源编号 O1–O6 官方 / B1–B9 社区）。
> 口径：一个搜索意图 = 一行；页型取 `codes` / `beginner` / `boss-or-mechanic` / `faq`；`tier-list` 由站内路由 `/tier-list` 承载（词库 `tier list` 后缀返回 0 条，不单独建 guide 页，避免与路由重复）。
> 事实基准日 **2026-12-22**；价格、评测数、发售日已以 Steam appdetails（cc=us）与商店页复核：$12.99 原价 / -20% 折后 $10.39、365 条评测 73% 好评 Mostly Positive（近 30 天 149 条 67% Mixed）、Early Access 2026-11-11、开发商 Kuzzi / 发行商 KuzziGames。
> 竞争复核：`logs/serp-verdicts.json` 中 rejecteddraft `P=1`（rejecteddraft.wiki 24 urls 计 1；SERP 无专属 wiki）→ `P_eff = 1 < 3`，可建。
> 撞名提示：词表含大量同名/近音噪声（best draft reddit、draft king、rejected from dream college、rejection codes 等，词库已列噪声 75 条）；本作 = Steam appid 4574820 的 Rejected Draft（Kuzzi 开发的 incremental autobattler），不是体育选秀、不是个人求职拒信模板、也不是 Persona 5 X 的 facility。

## 页面矩阵（P0，8 篇内容页 + 2 个站内路由）

### 分组 A｜兑换码（Secret Codes）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| rejected-draft-codes | rejected draft codes / rejected draft secret codes / rejected draft game codes / rejected draft game secret codes | 现在有哪些公开兑换码（常规 7 个 + 感恩节 7 个 + 圣诞 4 个 + 片尾/社区码）、各给什么奖励、兑换条件是什么、在哪里输入（Settings → Records & Data）、哪些来源是官方公告/开发者回复/社区、过期与冲突标注（PARAGONCARDPLEASE 条件两说） | codes | P0 | O1 Steam 商店页/appdetails；O3 Steam News（2026-11-04、2026-12-08）；O4 Steam 讨论区开发者 Kuzzi 回复；B1 rejecteddraft.wiki secret-codes；B2 rejecteddraft.org codes；B6 Steam 讨论区 | 1,350 |

### 分组 B｜入门与基础循环（Onboarding & Core Loop）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| beginner-guide | rejected draft guide / rejected draft game guide / rejected draft tips / rejected draft game tips / rejected draft walkthrough / rejected draft guide reddit | 新手前几小时怎么玩：Gallery 战斗自动、奖励面板与吸收属性、重复胜利递减与 10 胜上限（社区）、逃走 5 秒 vs 死亡 10 秒（社区）、击破顺序非线性的（Bats / Stick Knight / Contrast Crusher）、商店 NEW 过滤、开发者粗排升级优先级、第一次 Redraw 立刻做、自动化工具尽早买、常见错误 | beginner | P0 | O1 Steam 商店页/appdetails；O3 Steam News（2026-10-16、2026-11-04）；B1 rejecteddraft.wiki priority/stuck；B2 rejecteddraft.org；B4 gamehandbooks；B8 grindnstrat；B9 enhypenescape | 1,500 |

### 分组 C｜进度与转生（Prestige & Progression）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| redraw-guide | rejected draft redraw / rejected draft strategy / rejected draft updates / rejected draft meta | Redraw 何时点、第一次 Redraw 的 1,000 Quintessence、软上限（首个 1,000 → 之后等于 Lifetime QE，每次翻倍减半）、什么重置什么保留、Masterpiece Archive 技能树、Targeted/Auto-Redraw；后续 Multiversal Reincarnation（击败 The Artist 后，19 宇宙、Brushes、Cards、Paragon 遭遇、Magnum Opus 改名）与 Steam 新闻的 2026-11/12 更新 | boss-or-mechanic | P0 | O1 Steam 商店页/appdetails；O3 Steam News（2026-10-16、2026-11-04、2026-11-24、2026-12-08）；B1 rejecteddraft.wiki when-to-redraw/quintessence/reincarnation；B2 rejecteddraft.org progression；B3 howtovideogame when-to-redraw；B4 gamehandbooks reincarnation | 1,450 |

### 分组 D｜成就与勋章（Feats & Achievements）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| feat-medals-guide | rejected draft feat medals / rejected draft feat medals list / rejected draft feats / rejected draft game feats / rejected draft feat medals guide / rejected draft achievements guide / rejected draft game achievements / rejected draft true feats / rejected draft game fest medals | Feat Medal 怎么算（Feat Mult：已强化全额、未强化 1+(Base−1)/10）、哪些技能加 Feat Medal Base、强化规则（只能在 00-0000、从最大货币余额扣、逐次涨价、Multiversal 预强化）、7 大分类（General/Glossary/Shop/Multiversal/Feng Shui/Specs/True Feats）、Medal X-Ray、Easy Mode 自动强化但禁成就/榜、208 Steam 成就 vs 209  medals、True Feats 56/58 分歧与示例 | boss-or-mechanic | P0 | O1 Steam 商店页/appdetails；O3 Steam News（2026-11-04）；B1 rejecteddraft.wiki feat-medals/true-feats/achievements；B2 rejecteddraft.org feat-medals；B3 howtovideogame feat-medals；B4 gamehandbooks feat-medals；B6 Steam 讨论区 | 1,500 |
| feng-shui-medals | rejected draft feng shui / rejected draft feng shui feats | 11 个 Feng Shui 勋章的全部 Gallery 相邻组合（Stick Army、Two Hearts、Workspace Disaster、Frutchy Five、Flight Risk、Staring Contest、Plus Eight、Soul Reaper Society、Pocket Monsters、Wraeclast Exile、Defense of the Canvas）、相邻/排序/隐藏无关 sketch/画家署名条件、为什么没触发 | boss-or-mechanic | P0 | O1 Steam 商店页；B1 rejecteddraft.wiki；B2 rejecteddraft.org；B4 gamehandbooks feng-shui；B6 Steam 讨论区 feng shui achievements | 1,300 |

### 分组 E｜自动化与放置（Automation & Idle）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| automation-idle-guide | rejected draft idle guide / rejected draft idle game guide / rejected draft idle game / rejected draft incremental game | 自动化与放置：Auto-Challenge / Auto-Retry / Portfolio Review / Portfolio Prioritizer / Sketch Hiding / Max Buy、升级自动购买开关在 Max 右侧、Active Protocols 的 Manual Override、战斗速度由 demo 的 2× 改为充能式 Battle Speedup、离线进度、Showdown 跳过与练习、设置项（数字格式/音频位置）、每天 10 分钟 vs 挂机策略 | boss-or-mechanic | P0 | O1 Steam 商店页/appdetails；O3 Steam News（2026-12-08 offline progress）；B1 rejecteddraft.wiki priority/stuck；B2 rejecteddraft.org；B4 gamehandbooks automation-controls/showdown；B5 Steam 评测；B6 Steam 讨论区 | 1,350 |

### 分组 F｜图鉴与拼词（Glossary & Unscramble）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| unscramble-guide | rejected draft game unscramble / rejected draft unscramble | Unscramble 怎么玩：在 Glossary 对 Encountered sketch 猜名、每词内字母打乱、大小写不敏感；解开只算 Unscrambled 不给战斗奖励；解锁后可 guarantee 到下次 Redraw；Name Drop 真成就；Glossary 稀有度与倍率（社区：Scrap 1% / Rough 3% 起步）、词长与常见 sketch 名对照、开发者索引 208 sketches | boss-or-mechanic | P0 | O1 Steam 商店页/appdetails；O3 Steam News；B1 rejecteddraft.wiki sketch-names；B2 rejecteddraft.org；B8 grindnstrat；B7 questhub | 1,300 |

### 分组 G｜发售、价格、平台与购买前问答（Release, Price, Platforms & FAQ）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| release-date-platforms | rejected draft steam / rejected draft steamdb / rejected draft release date / rejected draft price / rejected draft demo / rejected draft platforms | Early Access 发售 2026-11-11（6:00 AM PST）；价格 $12.99（2026-12-22 查 -20% $10.39，促销到 1 月 4 日；首发 24% 折扣到 11-24）；开发商 Kuzzi / 发行商 KuzziGames；Windows/macOS/Linux；11 种语言；PC/Mac/Linux 配置；免费 Demo（appid 4762480）与 Web 版区别（存档不互通、Demo 存档可带到完整版上限 1e51 QE）；EA 预计 2–3 个月、500+ 小时内容、1.0 不涨价、无内购；评测 73%/365、50 个排行榜、208 成就 | faq | P0 | O1 Steam 商店页/appdetails/EA Q&A；O3 Steam News（2026-10-29、2026-11-04、2026-12-08）；O6 kuzzigames.com；B1 rejecteddraft.wiki save-transfer/leaderboards；B5 Steam 评测 | 1,500 |
| faq | rejected draft faq / rejected draft wiki / rejected draft reddit / rejected draft game wiki / rejected draft game reddit / rejected draft discord / rejected draft game / rejected draft cheats / rejected draft cheat engine / rejected draft game cheat / rejected draft game dev password | 购买前与站内常见问题（12–14 条）：发售/价格/平台/配置/语言/单人/是否有联机/在线人数/存档/作弊与修改存档/DevTools password 未公开/官方 Discord 与 Reddit/EA 时长/1.0 计划/Web vs Steam vs Demo/评测；并说明本站只覆盖 Steam appid 4574820 | faq | P0 | O1 Steam 商店页/appdetails；O3 Steam News；O6 kuzzigames.com；B1 rejecteddraft.wiki；B2 rejecteddraft.org；B5 Steam 评测 | 1,200 |

### 站内路由（非 guide slug，同样已填实）

- **`/tier-list`**（页型 tier-list，P0）：编辑视角的「早期 sketch / 升级优先级」速查页（S/A/B/C 四层 + 依据 + Sources，标注 Editorial，非拆包数值排行）。词库 `tier list` 后缀建议为 0，故不另建 guide，避免重复；由本路由承载。
- **`/faq`**（页型 faq，P0）：已列入上表（`faq` 行），12–14 条问答 + FAQPage JSON-LD。

## 关键词覆盖说明

- 8 篇 P0 guide + `/faq` 路由 1:1 对应上表 9 行 P0；`/tier-list` 路由为编辑速查页。
- 词库里的 `rejected draft game dev password` / `cheats` / `cheat engine` / `game cheat` 并入 `/faq`（回答：无官方作弊码菜单，DevTools password 未公开，修改存档请先开 Exclude from Leaderboards），不单独建页（避免教作弊与薄页）。
- 噪声/撞名意图（体育选秀 draft、求职拒信模板、dream college、draft king、rejection codes 等 75 条）不建页；`/faq` 明示本站只覆盖 Steam appid 4574820 的 Rejected Draft。
- D+30 待补（P1，视 GSC 词决定，不列入本轮 P0）：`reincarnation-brushes-cards`（19 宇宙/刷子/卡牌细节）、`paragon-boss-guide`（Nascent/Awakened/Transcendent/False Paragon）、`sketch-names-list`（208 sketch 全表）、`showdown-minigames`。
- 价格、评测数、版本日期均为 **2026-12-22** 抓取快照，后续按官方公告滚动维护。
