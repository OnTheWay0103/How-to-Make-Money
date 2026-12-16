# PAWSHOT — Google Suggest 关键词

> 采集日期: 2026-12-17 | 原始建议: 112 | 去重: 92 | 有效词条数: 8 | 独立词数: 7（近重复变体 1） | 噪声率: 91.3% | 品牌锚定率: 8.7%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（23 次请求，失败 0；locale=en，锚定词 `PAWSHOT`，--resolve suggestqueries.google.com:443:74.125.24.139）
> 别名: — | 品类: sim

> ⚠️ 独立词数 7 < 20（有效词条数 8）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `PAWSHOT` | 200 | 9 |
| 品牌+game | `PAWSHOT game` | 200 | 6 |
| 后缀:release date | `PAWSHOT release date` | 200 | 5 |
| 后缀:guide | `PAWSHOT guide` | 200 | 5 |
| 后缀:tips | `PAWSHOT tips` | 200 | 4 |
| 后缀:money | `PAWSHOT money` | 200 | 15 |
| 后缀:wiki | `PAWSHOT wiki` | 200 | 5 |
| 后缀:best layout | `PAWSHOT best layout` | 200 | 5 |
| 后缀:unlock | `PAWSHOT unlock` | 200 | 3 |
| 后缀:beginner guide | `PAWSHOT beginner guide` | 200 | 5 |
| 后缀:update | `PAWSHOT update` | 200 | 4 |
| 后缀:mods | `PAWSHOT mods` | 200 | 3 |
| 后缀:multiplayer | `PAWSHOT multiplayer` | 200 | 4 |
| 后缀:demo | `PAWSHOT demo` | 200 | 2 |
| 后缀:price | `PAWSHOT price` | 200 | 3 |
| 后缀:reddit | `PAWSHOT reddit` | 200 | 4 |
| 后缀:tier list | `PAWSHOT tier list` | 200 | 4 |
| 后缀:how to | `PAWSHOT how to` | 200 | 4 |
| 探针:steam | `PAWSHOT steam` | 200 | 6 |
| 探针:ps5 | `PAWSHOT ps5` | 200 | 5 |
| 探针:characters | `PAWSHOT characters` | 200 | 3 |
| 探针:skills | `PAWSHOT skills` | 200 | 4 |
| 二阶:gameplay | `PAWSHOT gameplay` | 200 | 4 |

## 有效关键词（8 条，其中近重复变体 1 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Boss/Characters（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| pawshot characters | google_suggest:裸词 | 4 核心机制/Boss |  |

### Info/发售平台（3）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| pawshot game steam | google_suggest:品牌+game<br>google_suggest:裸词 | 5 FAQ |  |
| pawshot steam | google_suggest:裸词 | 5 FAQ |  |
| pawshot steam game | google_suggest:探针:steam | 5 FAQ | 近重复于「pawshot game steam」 |

### Other（4）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| pawshot ai | google_suggest:裸词 | 待定 |  |
| pawshot game | google_suggest:裸词 | 待定 |  |
| pawshot gameplay | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| pawshot uk | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| cvm pawnshop money changer | 近音回退/无关 |
| jaro pawnshop money changer | 近音回退/无关 |
| palawan pawnshop money changer | 近音回退/无关 |
| palawan pawnshop money exchange | 近音回退/无关 |
| palawan pawnshop money transfer | 近音回退/无关 |
| palawan pawnshop moneygram | 近音回退/无关 |
| pavashot-stickshot | 近音回退/无关 |
| paw best pattern | 近音回退/无关 |
| paw guide | 近音回退/无关 |
| paw mods | 近音回退/无关 |
| paw patrol 2024 release date | 近音回退/无关 |
| paw patrol beginner books | 近音回退/无关 |
| paw patrol characters list with pictures | 近音回退/无关 |
| paw patrol characters pictures | 近音回退/无关 |
| paw patrol characters pictures and names | 近音回退/无关 |
| paw patrol gameplay | 近音回退/无关 |
| paw patrol guide | 近音回退/无关 |
| paw patrol how to draw chase | 近音回退/无关 |
| paw patrol mods | 近音回退/无关 |
| paw patrol multiplayer | 近音回退/无关 |
| paw patrol multiplayer games | 近音回退/无关 |
| paw patrol multiplayer ps5 | 近音回退/无关 |
| paw patrol multiplayer xbox | 近音回退/无关 |
| paw patrol ps5 controller | 近音回退/无关 |
| paw patrol ps5 release date | 近音回退/无关 |
| paw patrol release date 2021 | 近音回退/无关 |
| paw patrol release date 2023 dvd | 近音回退/无关 |
| paw patrol release date movie 2023 | 近音回退/无关 |
| paw patrol release date tv show | 近音回退/无关 |
| paw patrol ships tier list | 近音回退/无关 |
| paw patrol shorts wiki | 近音回退/无关 |
| paw patrol tier list maker | 近音回退/无关 |
| paw patrol tier list reddit | 近音回退/无关 |
| paw patrol tiermaker | 近音回退/无关 |
| paw patrol tips | 近音回退/无关 |
| paw patrol unlocked | 近音回退/无关 |
| paw patrol updates | 近音回退/无关 |
| paw patrol video games youtube | 近音回退/无关 |
| paw patrol wiki boomer | 近音回退/无关 |
| paw patrol wiki chase | 近音回退/无关 |
| paw patrol wiki da3picmeat | 近音回退/无关 |
| paw ps5 | 近音回退/无关 |
| paw shot | 近音回退/无关 |
| paw shotgun | 近音回退/无关 |
| paw shots photography | 近音回退/无关 |
| paw showcase demon piece | 近音回退/无关 |
| paw skilled | 近音回退/无关 |
| paw steam | 近音回退/无关 |
| paw tips | 近音回退/无关 |
| paw updates | 近音回退/无关 |
| paw video games | 近音回退/无关 |
| pawchamp reddit | 近音回退/无关 |
| pawchamp review reddit | 近音回退/无关 |
| pawhootz pricing | 近音回退/无关 |
| pawmot best build scarlet | 近音回退/无关 |
| pawmot best build violet | 近音回退/无关 |
| pawn shooter game | 近音回退/无关 |
| pawn shooting game | 近音回退/无关 |
| pawn shop unlock quest | 近音回退/无关 |
| pawn skills dragon's dogma 2 | 近音回退/无关 |
| pawnshop & money changer photos | 近音回退/无关 |
| pawnshop money | 近音回退/无关 |
| pawnshop money changer | 近音回退/无关 |
| pawnshop money changer near me | 近音回退/无关 |
| pawnshop ps5 controller | 近音回退/无关 |
| pawnshop ps5 prices | 近音回退/无关 |
| pawnshop steam deck | 近音回退/无关 |
| pawows reddit | 近音回退/无关 |
| paws of skill requirements | 近音回退/无关 |
| paws steam game | 近音回退/无关 |
| pawscout how to change battery | 近音回退/无关 |
| pawshotel | 近音回退/无关 |
| pawshotel com au | 近音回退/无关 |
| pawshots | 近音回退/无关 |
| pawswap mod | 近音回退/无关 |
| pawswap unlock | 近音回退/无关 |
| postshot reddit | 近音回退/无关 |
| potshot game | 近音回退/无关 |
| power shot steam | 近音回退/无关 |
| raquel pawnshop money changer | 近音回退/无关 |
| rd pawnshop money changer | 近音回退/无关 |
| sinag pawnshop money exchange | 近音回退/无关 |
| villarica pawnshop money changer | 近音回退/无关 |
| villarica pawnshop money exchange | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/pawshot.json`（机器可读，含跨次增量和每条词的来源）。
