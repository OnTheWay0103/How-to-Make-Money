# Fakutori — Google Suggest 关键词

> 采集日期: 2026-12-21 | 原始建议: 157 | 去重: 145 | 有效词条数: 15 | 独立词数: 15（近重复变体 0） | 噪声率: 89.7% | 品牌锚定率: 10.3%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（31 次请求，失败 0；locale=en，锚定词 `Fakutori`，--resolve suggestqueries.google.com:443:74.125.200.113）
> 别名: — | 品类: sim

> ⚠️ 独立词数 15 < 20（有效词条数 15）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Fakutori` | 200 | 15 |
| 品牌+game | `Fakutori game` | 200 | 6 |
| 后缀:release date | `Fakutori release date` | 200 | 5 |
| 后缀:guide | `Fakutori guide` | 200 | 5 |
| 后缀:tips | `Fakutori tips` | 200 | 4 |
| 后缀:money | `Fakutori money` | 200 | 5 |
| 后缀:wiki | `Fakutori wiki` | 200 | 5 |
| 后缀:best layout | `Fakutori best layout` | 200 | 3 |
| 后缀:unlock | `Fakutori unlock` | 200 | 3 |
| 后缀:beginner guide | `Fakutori beginner guide` | 200 | 4 |
| 后缀:update | `Fakutori update` | 200 | 5 |
| 后缀:mods | `Fakutori mods` | 200 | 4 |
| 后缀:multiplayer | `Fakutori multiplayer` | 200 | 5 |
| 后缀:demo | `Fakutori demo` | 200 | 5 |
| 后缀:price | `Fakutori price` | 200 | 5 |
| 后缀:reddit | `Fakutori reddit` | 200 | 5 |
| 后缀:tier list | `Fakutori tier list` | 200 | 5 |
| 后缀:how to | `Fakutori how to` | 200 | 5 |
| 探针:steam | `Fakutori steam` | 200 | 4 |
| 探针:ps5 | `Fakutori ps5` | 200 | 5 |
| 探针:characters | `Fakutori characters` | 200 | 5 |
| 探针:skills | `Fakutori skills` | 200 | 5 |
| 二阶:elements | `Fakutori elements` | 200 | 5 |
| 二阶:all | `Fakutori all` | 200 | 6 |
| 二阶:download | `Fakutori download` | 200 | 4 |
| 二阶:free | `Fakutori free` | 200 | 3 |
| 二阶:full | `Fakutori full` | 200 | 5 |
| 二阶:mobile | `Fakutori mobile` | 200 | 5 |
| 二阶:online | `Fakutori online` | 200 | 6 |
| 二阶:play | `Fakutori play` | 200 | 5 |
| 二阶:release | `Fakutori release` | 200 | 5 |

## 有效关键词（15 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Info/发售平台（7）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fakutori demo | google_suggest:裸词 | 5 FAQ |  |
| fakutori download | google_suggest:裸词 | 待定 |  |
| fakutori free | google_suggest:裸词 | 待定 |  |
| fakutori mobile download | google_suggest:二阶:download<br>google_suggest:二阶:mobile | 待定 |  |
| fakutori online free | google_suggest:二阶:free<br>google_suggest:二阶:online | 待定 |  |
| fakutori release | google_suggest:裸词 | 5 FAQ |  |
| fakutori steam | google_suggest:裸词 | 5 FAQ |  |

### Other（8）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fakutori | google_suggest:二阶:all<br>google_suggest:二阶:free<br>google_suggest:二阶:full<br>google_suggest:后缀:reddit | 待定 |  |
| fakutori all elements | google_suggest:二阶:all<br>google_suggest:二阶:elements<br>google_suggest:裸词 | 待定 |  |
| fakutori elements | google_suggest:裸词 | 待定 |  |
| fakutori full game | google_suggest:二阶:full<br>google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| fakutori game | google_suggest:裸词 | 待定 |  |
| fakutori mobile | google_suggest:裸词 | 待定 |  |
| fakutori online | google_suggest:裸词 | 待定 |  |
| fakutori play | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| factor skills | 近音回退/无关 |
| factorial skills | 近音回退/无关 |
| factorio | 近音回退/无关 |
| factorio all achievements guide | 近音回退/无关 |
| factorio all armor | 近音回退/无关 |
| factorio all items | 近音回退/无关 |
| factorio all recipes | 近音回退/无关 |
| factorio beginner guide 2024 | 近音回退/无关 |
| factorio beginner guide reddit | 近音回退/无关 |
| factorio beginner guides | 近音回退/无关 |
| factorio beginner's guide 2023 | 近音回退/无关 |
| factorio best designs | 近音回退/无关 |
| factorio best factory layout | 近音回退/无关 |
| factorio best layout | 近音回退/无关 |
| factorio deku | 近音回退/无关 |
| factorio demo | 近音回退/无关 |
| factorio demo wiki | 近音回退/无关 |
| factorio democracy | 近音回退/无关 |
| factorio demographics | 近音回退/无关 |
| factorio download blueprints | 近音回退/无关 |
| factorio download mods | 近音回退/无关 |
| factorio download zip | 近音回退/无关 |
| factorio elements | 近音回退/无关 |
| factorio free demo | 近音回退/无关 |
| factorio full guide | 近音回退/无关 |
| factorio full release date | 近音回退/无关 |
| factorio full walkthrough | 近音回退/无关 |
| factorio game dev | 近音回退/无关 |
| factorio game developer | 近音回退/无关 |
| factorio game wiki | 近音回退/无关 |
| factorio gamefaqs | 近音回退/无关 |
| factorio games | 近音回退/无关 |
| factorio guide 2023 | 近音回退/无关 |
| factorio guide pdf | 近音回退/无关 |
| factorio guide steam | 近音回退/无关 |
| factorio guidebook | 近音回退/无关 |
| factorio guides | 近音回退/无关 |
| factorio how to | 近音回退/无关 |
| factorio how to kovarex | 近音回退/无关 |
| factorio how to setup kovarex | 近音回退/无关 |
| factorio how to start | 近音回退/无关 |
| factorio how to use | 近音回退/无关 |
| factorio mobile | 近音回退/无关 |
| factorio mobile factory | 近音回退/无关 |
| factorio mobile factory wiki | 近音回退/无关 |
| factorio mobile game | 近音回退/无关 |
| factorio mod | 近音回退/无关 |
| factorio mods github | 近音回退/无关 |
| factorio money | 近音回退/无关 |
| factorio money mod | 近音回退/无关 |
| factorio multiplayer | 近音回退/无关 |
| factorio multiplayer fun | 近音回退/无关 |
| factorio multiplayer game | 近音回退/无关 |
| factorio multiplayer server | 近音回退/无关 |
| factorio multiplayer tutorial | 近音回退/无关 |
| factorio online | 近音回退/无关 |
| factorio online blueprint | 近音回退/无关 |
| factorio online blueprint editor | 近音回退/无关 |
| factorio online browser | 近音回退/无关 |
| factorio online free | 近音回退/无关 |
| factorio play | 近音回退/无关 |
| factorio playground | 近音回退/无关 |
| factorio playlist | 近音回退/无关 |
| factorio playthrough 2023 | 近音回退/无关 |
| factorio playthrough guide | 近音回退/无关 |
| factorio price | 近音回退/无关 |
| factorio price graph | 近音回退/无关 |
| factorio price history | 近音回退/无关 |
| factorio price tracker | 近音回退/无关 |
| factorio price update | 近音回退/无关 |
| factorio ps5 | 近音回退/无关 |
| factorio ps5 controller | 近音回退/无关 |
| factorio ps5 reddit | 近音回退/无关 |
| factorio ps5 release | 近音回退/无关 |
| factorio ps5 release date | 近音回退/无关 |
| factorio reddit | 近音回退/无关 |
| factorio reddit drama | 近音回退/无关 |
| factorio reddit guide | 近音回退/无关 |
| factorio reddit review | 近音回退/无关 |
| factorio release date announcement | 近音回退/无关 |
| factorio release date dlc | 近音回退/无关 |
| factorio release date expansion | 近音回退/无关 |
| factorio release dates | 近音回退/无关 |
| factorio release history | 近音回退/无关 |
| factorio release time | 近音回退/无关 |
| factorio release timeline | 近音回退/无关 |
| factorio skill tree | 近音回退/无关 |
| factorio skills | 近音回退/无关 |
| factorio steam game | 近音回退/无关 |
| factorio steam guides | 近音回退/无关 |
| factorio steam store | 近音回退/无关 |
| factorio steampowered | 近音回退/无关 |
| factorio tier list | 近音回退/无关 |
| factorio tips 2023 | 近音回退/无关 |
| factorio tips beginner | 近音回退/无关 |
| factorio tips reddit | 近音回退/无关 |
| factorio tips tricks | 近音回退/无关 |
| factorio unlock | 近音回退/无关 |
| factorio unlock blueprints | 近音回退/无关 |
| factorio unlock everything | 近音回退/无关 |
| factorio update 2 | 近音回退/无关 |
| factorio update 2023 | 近音回退/无关 |
| factorio update failed | 近音回退/无关 |
| factorio update history | 近音回退/无关 |
| factorio update release | 近音回退/无关 |
| factorio wiki | 近音回退/无关 |
| factorio wiki engine | 近音回退/无关 |
| factorio wiki engine unit | 近音回退/无关 |
| factorio wiki fandom | 近音回退/无关 |
| factorio wikipedia | 近音回退/无关 |
| factory money | 近音回退/无关 |
| factual money | 近音回退/无关 |
| fake money manager | 近音回退/无关 |
| faktorio mod | 近音回退/无关 |
| fakturoid | 近音回退/无关 |
| fakutorio mod | 近音回退/无关 |
| fatui tier list | 近音回退/无关 |
| fatui tier list maker | 近音回退/无关 |
| fatui tier maker | 近音回退/无关 |
| favorite characters wiki | 近音回退/无关 |
| favorite tier list | 近音回退/无关 |
| favtorio mod | 近音回退/无关 |
| fictional characters fairy tail | 近音回退/无关 |
| fictional characters famous | 近音回退/无关 |
| fictional characters makoto furukawa | 近音回退/无关 |
| fictional elements | 近音回退/无关 |
| fictional elements list | 近音回退/无关 |
| fictional skill | 近音回退/无关 |
| fictitious elements | 近音回退/无关 |
| fukurodani characters names | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/fakutori.json`（机器可读，含跨次增量和每条词的来源）。
