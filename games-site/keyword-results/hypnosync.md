# HYPNOSYNC — Google Suggest 关键词

> 采集日期: 2026-11-30 | 原始建议: 145 | 去重: 99 | 有效词条数: 17 | 独立词数: 17（近重复变体 0） | 噪声率: 82.8% | 品牌锚定率: 17.2%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（33 次请求，失败 0；locale=en，锚定词 `HYPNOSYNC`，--resolve suggestqueries.google.com:443:142.251.12.113）
> 别名: — | 品类: default

> ⚠️ 独立词数 17 < 20（有效词条数 17）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `HYPNOSYNC` | 200 | 14 |
| 品牌+game | `HYPNOSYNC game` | 200 | 6 |
| 后缀:release date | `HYPNOSYNC release date` | 200 | 5 |
| 后缀:codes | `HYPNOSYNC codes` | 200 | 4 |
| 后缀:tier list | `HYPNOSYNC tier list` | 200 | 3 |
| 后缀:guide | `HYPNOSYNC guide` | 200 | 4 |
| 后缀:wiki | `HYPNOSYNC wiki` | 200 | 7 |
| 后缀:best build | `HYPNOSYNC best build` | 200 | 4 |
| 后缀:boss | `HYPNOSYNC boss` | 200 | 4 |
| 后缀:beginner guide | `HYPNOSYNC beginner guide` | 200 | 4 |
| 后缀:tips | `HYPNOSYNC tips` | 200 | 5 |
| 后缀:multiplayer | `HYPNOSYNC multiplayer` | 200 | 4 |
| 后缀:co op | `HYPNOSYNC co op` | 200 | 4 |
| 后缀:demo | `HYPNOSYNC demo` | 200 | 0 |
| 后缀:price | `HYPNOSYNC price` | 200 | 5 |
| 后缀:characters | `HYPNOSYNC characters` | 200 | 3 |
| 后缀:update | `HYPNOSYNC update` | 200 | 4 |
| 后缀:reddit | `HYPNOSYNC reddit` | 200 | 0 |
| 探针:steam | `HYPNOSYNC steam` | 200 | 4 |
| 探针:ps5 | `HYPNOSYNC ps5` | 200 | 4 |
| 探针:skills | `HYPNOSYNC skills` | 200 | 4 |
| 二阶:android | `HYPNOSYNC android` | 200 | 5 |
| 二阶:ios | `HYPNOSYNC ios` | 200 | 5 |
| 二阶:account | `HYPNOSYNC account` | 200 | 5 |
| 二阶:controls | `HYPNOSYNC controls` | 200 | 4 |
| 二阶:download | `HYPNOSYNC download` | 200 | 4 |
| 二阶:gameplay | `HYPNOSYNC gameplay` | 200 | 4 |
| 二阶:google | `HYPNOSYNC google` | 200 | 6 |
| 二阶:mobile | `HYPNOSYNC mobile` | 200 | 4 |
| 二阶:release | `HYPNOSYNC release` | 200 | 6 |
| 二阶:rhythm | `HYPNOSYNC rhythm` | 200 | 0 |
| 二阶:date | `HYPNOSYNC date` | 200 | 5 |
| 二阶:play | `HYPNOSYNC play` | 200 | 5 |

## 有效关键词（17 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Boss/Characters（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| hypnosync characters | google_suggest:裸词 | 4 核心机制/Boss |  |

### Settings/Controls（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| hypnosync controls | google_suggest:裸词 | 4 核心机制/Boss |  |

### Info/发售平台（4）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| hypnosync download | google_suggest:裸词 | 待定 |  |
| hypnosync reddit | google_suggest:二阶:date<br>google_suggest:二阶:ios<br>google_suggest:二阶:release<br>google_suggest:后缀:co op<br>google_suggest:后缀:guide<br>google_suggest:后缀:release date<br>google_suggest:后缀:tips<br>google_suggest:后缀:update | 待定 |  |
| hypnosync release date | google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| hypnosync steam | google_suggest:裸词 | 5 FAQ |  |

### Other（11）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| hypnosync account | google_suggest:裸词 | 待定 |  |
| hypnosync android | google_suggest:裸词 | 待定 |  |
| hypnosync game | google_suggest:二阶:android<br>google_suggest:二阶:controls<br>google_suggest:二阶:download<br>google_suggest:二阶:gameplay<br>google_suggest:二阶:google<br>google_suggest:二阶:ios<br>google_suggest:二阶:mobile<br>google_suggest:二阶:play<br>google_suggest:后缀:co op<br>google_suggest:后缀:codes<br>google_suggest:后缀:guide<br>google_suggest:后缀:multiplayer<br>google_suggest:后缀:release date<br>google_suggest:探针:ps5<br>google_suggest:探针:skills<br>google_suggest:探针:steam<br>google_suggest:裸词 | 待定 |  |
| hypnosync game android | google_suggest:二阶:android<br>google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| hypnosync game ios | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| hypnosync gameplay | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| hypnosync google play | google_suggest:二阶:google<br>google_suggest:二阶:play<br>google_suggest:裸词 | 待定 |  |
| hypnosync ios | google_suggest:裸词 | 待定 |  |
| hypnosync mobile | google_suggest:裸词 | 待定 |  |
| hypnosync play store | google_suggest:二阶:play | 待定 |  |
| hypnosync rhythm game | google_suggest:二阶:android<br>google_suggest:二阶:controls<br>google_suggest:二阶:gameplay<br>google_suggest:二阶:play<br>google_suggest:二阶:release<br>google_suggest:后缀:multiplayer<br>google_suggest:品牌+game<br>google_suggest:探针:ps5 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| boss hypnosis | 近音回退/无关 |
| boss sync | 近音回退/无关 |
| hypno account | 近音回退/无关 |
| hypno android | 近音回退/无关 |
| hypno best build | 近音回退/无关 |
| hypno best moveset gen 2 | 近音回退/无关 |
| hypno best moveset reddit | 近音回退/无关 |
| hypno boss baby 2 | 近音回退/无关 |
| hypno builds pokemon | 近音回退/无关 |
| hypno characters | 近音回退/无关 |
| hypno code | 近音回退/无关 |
| hypno cost | 近音回退/无关 |
| hypno date | 近音回退/无关 |
| hypno google | 近音回退/无关 |
| hypno mobile game | 近音回退/无关 |
| hypno phone app | 近音回退/无关 |
| hypno price | 近音回退/无关 |
| hypno pricecharting | 近音回退/无关 |
| hypno release | 近音回退/无关 |
| hypno skills | 近音回退/无关 |
| hypno steam | 近音回退/无关 |
| hypno sync | 近音回退/无关 |
| hypno tier list | 近音回退/无关 |
| hypno update | 近音回退/无关 |
| hypno wiki | 近音回退/无关 |
| hypno wikipedia | 近音回退/无关 |
| hypnos boss fight | 近音回退/无关 |
| hypnos tier | 近音回退/无关 |
| hypnosis acc | 近音回退/无关 |
| hypnosis account | 近音回退/无关 |
| hypnosis android app | 近音回退/无关 |
| hypnosis app iphone | 近音回退/无关 |
| hypnosis beginner | 近音回退/无关 |
| hypnosis beginner script | 近音回退/无关 |
| hypnosis beginners guide | 近音回退/无关 |
| hypnosis character | 近音回退/无关 |
| hypnosis chrome extension | 近音回退/无关 |
| hypnosis code | 近音回退/无关 |
| hypnosis date | 近音回退/无关 |
| hypnosis downloads app | 近音回退/无关 |
| hypnosis downloads faq | 近音回退/无关 |
| hypnosis downloads free | 近音回退/无关 |
| hypnosis for beginners reddit | 近音回退/无关 |
| hypnosis gameplay | 近音回退/无关 |
| hypnosis games | 近音回退/无关 |
| hypnosis games to play | 近音回退/无关 |
| hypnosis google | 近音回退/无关 |
| hypnosis google scholar | 近音回退/无关 |
| hypnosis guide pdf | 近音回退/无关 |
| hypnosis guide reddit | 近音回退/无关 |
| hypnosis ios app | 近音回退/无关 |
| hypnosis iphone | 近音回退/无关 |
| hypnosis mic account | 近音回退/无关 |
| hypnosis mobile games | 近音回退/无关 |
| hypnosis playlist | 近音回退/无关 |
| hypnosis pricing | 近音回退/无关 |
| hypnosis release date | 近音回退/无关 |
| hypnosis skills | 近音回退/无关 |
| hypnosis steam | 近音回退/无关 |
| hypnosis steam games | 近音回退/无关 |
| hypnosis tier list | 近音回退/无关 |
| hypnosis tips and tricks | 近音回退/无关 |
| hypnosis tips reddit | 近音回退/无关 |
| hypnosis triggers list | 近音回退/无关 |
| hypnosis triggers suggestions | 近音回退/无关 |
| hypnosis unconventional codes | 近音回退/无关 |
| hypnosis while gaming | 近音回退/无关 |
| hypnosis wiki fandom | 近音回退/无关 |
| hypnosis wikihow | 近音回退/无关 |
| hypnosis wikipedia | 近音回退/无关 |
| hypnospace console | 近音回退/无关 |
| hypnospace outlaw multiplayer | 近音回退/无关 |
| hypnospace outlaw ps5 | 近音回退/无关 |
| hypnospace outlaw switch controls | 近音回退/无关 |
| hypnospace ps4 | 近音回退/无关 |
| hypnospace update | 近音回退/无关 |
| hypnotic skill | 近音回退/无关 |
| hypnotized characters | 近音回退/无关 |
| hypnotized date | 近音回退/无关 |
| hypnotized wiki | 近音回退/无关 |
| hypnotized wikipedia | 近音回退/无关 |
| multiplayer synced | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/hypnosync.json`（机器可读，含跨次增量和每条词的来源）。
