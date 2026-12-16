# Borderfall — Google Suggest 关键词

> 采集日期: 2026-12-17 | 原始建议: 171 | 去重: 135 | 有效词条数: 18 | 独立词数: 17（近重复变体 1） | 噪声率: 86.7% | 品牌锚定率: 13.3%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（32 次请求，失败 0；locale=en，锚定词 `Borderfall`，--resolve suggestqueries.google.com:443:74.125.24.139）
> 别名: — | 品类: sim

> ⚠️ 独立词数 17 < 20（有效词条数 18）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Borderfall` | 200 | 11 |
| 品牌+game | `Borderfall game` | 200 | 4 |
| 后缀:release date | `Borderfall release date` | 200 | 4 |
| 后缀:guide | `Borderfall guide` | 200 | 5 |
| 后缀:tips | `Borderfall tips` | 200 | 5 |
| 后缀:money | `Borderfall money` | 200 | 5 |
| 后缀:wiki | `Borderfall wiki` | 200 | 4 |
| 后缀:best layout | `Borderfall best layout` | 200 | 5 |
| 后缀:unlock | `Borderfall unlock` | 200 | 5 |
| 后缀:beginner guide | `Borderfall beginner guide` | 200 | 4 |
| 后缀:update | `Borderfall update` | 200 | 14 |
| 后缀:mods | `Borderfall mods` | 200 | 3 |
| 后缀:multiplayer | `Borderfall multiplayer` | 200 | 5 |
| 后缀:demo | `Borderfall demo` | 200 | 5 |
| 后缀:price | `Borderfall price` | 200 | 5 |
| 后缀:reddit | `Borderfall reddit` | 200 | 5 |
| 后缀:tier list | `Borderfall tier list` | 200 | 4 |
| 后缀:how to | `Borderfall how to` | 200 | 5 |
| 探针:steam | `Borderfall steam` | 200 | 5 |
| 探针:ps5 | `Borderfall ps5` | 200 | 5 |
| 探针:characters | `Borderfall characters` | 200 | 4 |
| 探针:skills | `Borderfall skills` | 200 | 3 |
| 二阶:octopath | `Borderfall octopath` | 200 | 5 |
| 二阶:location | `Borderfall location` | 200 | 4 |
| 二阶:guild | `Borderfall guild` | 200 | 4 |
| 二阶:horse | `Borderfall horse` | 200 | 5 |
| 二阶:map | `Borderfall map` | 200 | 15 |
| 二阶:net | `Borderfall net` | 200 | 5 |
| 二阶:ot2 | `Borderfall ot2` | 200 | 0 |
| 二阶:traveler | `Borderfall traveler` | 200 | 7 |
| 二阶:http | `Borderfall http` | 200 | 5 |
| 二阶:operation | `Borderfall operation` | 200 | 6 |

## 有效关键词（18 条，其中近重复变体 1 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Maps（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| borderfall map | google_suggest:二阶:location<br>google_suggest:后缀:best layout | 4 核心机制/Boss |  |

### Modes/Missions（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| operation borderfall | google_suggest:二阶:operation<br>google_suggest:裸词 | 4 核心机制/Boss |  |

### Info/发售平台（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| borderfall steam | google_suggest:裸词 | 5 FAQ |  |

### Other（15）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| borderfall | google_suggest:二阶:http<br>google_suggest:后缀:guide<br>google_suggest:后缀:wiki | 待定 |  |
| borderfall game | google_suggest:裸词 | 待定 |  |
| borderfall guild | google_suggest:后缀:guide<br>google_suggest:裸词 | 待定 |  |
| borderfall horse | google_suggest:裸词 | 待定 |  |
| borderfall location | google_suggest:二阶:guild<br>google_suggest:后缀:best layout<br>google_suggest:后缀:how to<br>google_suggest:后缀:unlock<br>google_suggest:裸词 | 4 核心机制/Boss |  |
| borderfall location octopath 2 | google_suggest:二阶:location<br>google_suggest:后缀:unlock<br>google_suggest:裸词 | 4 核心机制/Boss |  |
| borderfall location octopath traveler 2 | google_suggest:二阶:location<br>google_suggest:二阶:traveler<br>google_suggest:后缀:best layout | 4 核心机制/Boss |  |
| borderfall octopath | google_suggest:二阶:guild<br>google_suggest:二阶:http<br>google_suggest:二阶:operation<br>google_suggest:二阶:traveler<br>google_suggest:后缀:best layout<br>google_suggest:后缀:guide<br>google_suggest:后缀:how to<br>google_suggest:后缀:unlock<br>google_suggest:裸词 | 待定 |  |
| borderfall octopath 2 | google_suggest:二阶:guild<br>google_suggest:二阶:http<br>google_suggest:二阶:octopath<br>google_suggest:二阶:operation<br>google_suggest:后缀:best layout<br>google_suggest:后缀:guide<br>google_suggest:后缀:how to<br>google_suggest:裸词 | 待定 |  |
| borderfall octopath 2 location | google_suggest:二阶:octopath | 4 核心机制/Boss | 近重复于「borderfall location octopath 2」 |
| borderfall octopath traveler | google_suggest:二阶:octopath<br>google_suggest:二阶:operation<br>google_suggest:二阶:traveler<br>google_suggest:后缀:guide | 待定 |  |
| borderfall octopath traveler 2 | google_suggest:二阶:octopath<br>google_suggest:二阶:operation<br>google_suggest:二阶:traveler | 待定 |  |
| borderfall ot2 | google_suggest:二阶:octopath<br>google_suggest:二阶:operation<br>google_suggest:二阶:traveler<br>google_suggest:裸词 | 待定 |  |
| borderfall zone | google_suggest:二阶:location | 待定 |  |
| http://borderfall.net | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| arizona border wall map | 近音回退/无关 |
| border break reddit | 近音回退/无关 |
| border game free | 近音回退/无关 |
| border games online | 近音回退/无关 |
| border games ps5 | 近音回退/无关 |
| border horse 2 | 近音回退/无关 |
| border horse slaughter | 近音回退/无关 |
| border horses | 近音回退/无关 |
| border netflix | 近音回退/无关 |
| border netflix movie | 近音回退/无关 |
| border netflix series | 近音回退/无关 |
| border price definition | 近音回退/无关 |
| border reddit | 近音回退/无关 |
| border steam game | 近音回退/无关 |
| border wall construction 2025 update | 近音回退/无关 |
| border wall construction update | 近音回退/无关 |
| border wall construction update map | 近音回退/无关 |
| border wall map | 近音回退/无关 |
| border wall map 2025 | 近音回退/无关 |
| border wall map 2026 | 近音回退/无关 |
| border wall map big bend | 近音回退/无关 |
| border wall map texas | 近音回退/无关 |
| border wall progress update | 近音回退/无关 |
| border wall update | 近音回退/无关 |
| border wall update 2025 | 近音回退/无关 |
| border wall update 2026 | 近音回退/无关 |
| border wall update map | 近音回退/无关 |
| border wall update today | 近音回退/无关 |
| borderfree api | 近音回退/无关 |
| borderfree api documentation | 近音回退/无关 |
| borderland gunflint trail | 近音回退/无关 |
| borderland prices | 近音回退/无关 |
| borderland release date 2024 | 近音回退/无关 |
| borderland skills | 近音回退/无关 |
| borderland steam | 近音回退/无关 |
| borderland tier list | 近音回退/无关 |
| borderland tips | 近音回退/无关 |
| borderlands 1 beginners guide | 近音回退/无关 |
| borderlands 4 reddit | 近音回退/无关 |
| borderlands beginner | 近音回退/无关 |
| borderlands beginner guide | 近音回退/无关 |
| borderlands beginner tips | 近音回退/无关 |
| borderlands character concept | 近音回退/无关 |
| borderlands character female | 近音回退/无关 |
| borderlands characters 4 | 近音回退/无关 |
| borderlands characters fandom | 近音回退/无关 |
| borderlands demogorgon | 近音回退/无关 |
| borderlands demong | 近音回退/无关 |
| borderlands demophon | 近音回退/无关 |
| borderlands demoskaggon | 近音回退/无关 |
| borderlands fallout mod | 近音回退/无关 |
| borderlands fallout reddit | 近音回退/无关 |
| borderlands fallout ripoff | 近音回退/无关 |
| borderlands game fallout | 近音回退/无关 |
| borderlands gamefaqs | 近音回退/无关 |
| borderlands horse | 近音回退/无关 |
| borderlands horse sanctuary | 近音回退/无关 |
| borderlands how to fail | 近音回退/无关 |
| borderlands how to fast travel | 近音回退/无关 |
| borderlands mods fallout 4 | 近音回退/无关 |
| borderlands money | 近音回退/无关 |
| borderlands money back guarantee | 近音回退/无关 |
| borderlands money farm | 近音回退/无关 |
| borderlands money limit | 近音回退/无关 |
| borderlands money so far | 近音回退/无关 |
| borderlands movie wiki fandom | 近音回退/无关 |
| borderlands multiplayer campaign | 近音回退/无关 |
| borderlands multiplayer coop | 近音回退/无关 |
| borderlands multiplayer not working | 近音回退/无关 |
| borderlands multiplayer online | 近音回退/无关 |
| borderlands multiplayer story | 近音回退/无关 |
| borderlands net | 近音回退/无关 |
| borderlands netflix | 近音回退/无关 |
| borderlands price history | 近音回退/无关 |
| borderlands price pc | 近音回退/无关 |
| borderlands pricecharting | 近音回退/无关 |
| borderlands ps5 update | 近音回退/无关 |
| borderlands release date 2 | 近音回退/无关 |
| borderlands release date check failed | 近音回退/无关 |
| borderlands release date netflix | 近音回退/无关 |
| borderlands skill calculator | 近音回退/无关 |
| borderlands skill guide | 近音回退/无关 |
| borderlands steam stats | 近音回退/无关 |
| borderlands steam store | 近音回退/无关 |
| borderlands steamdb | 近音回退/无关 |
| borderlands tier list characters | 近音回退/无关 |
| borderlands tier list game | 近音回退/无关 |
| borderlands tiermaker | 近音回退/无关 |
| borderlands tips and secrets | 近音回退/无关 |
| borderlands tips and tricks | 近音回退/无关 |
| borderlands tips for beginners | 近音回退/无关 |
| borderlands tips reddit | 近音回退/无关 |
| borderlands traveller | 近音回退/无关 |
| borderlands unlock fast travel | 近音回退/无关 |
| borderlands unlock fps | 近音回退/无关 |
| borderlands weapons mod fallout 4 | 近音回退/无关 |
| borderlands wiki fandom | 近音回退/无关 |
| borderlands wikidot | 近音回退/无关 |
| borderline demo | 近音回退/无关 |
| borderline ps5 game | 近音回退/无关 |
| borderline ps5 release date | 近音回退/无关 |
| cbp border wall map | 近音回退/无关 |
| completed border wall map | 近音回退/无关 |
| current border wall map | 近音回退/无关 |
| dhs border wall map | 近音回退/无关 |
| mexico border wall map | 近音回退/无关 |
| mexico border wall update | 近音回退/无关 |
| octopath traveler bolderfall | 近音回退/无关 |
| poland border wall map | 近音回退/无关 |
| ps5 borderline | 近音回退/无关 |
| southern border wall map | 近音回退/无关 |
| southern border wall update | 近音回退/无关 |
| texas border wall update | 近音回退/无关 |
| trump border wall map | 近音回退/无关 |
| trump border wall update | 近音回退/无关 |
| us border wall map | 近音回退/无关 |
| us border wall update | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/borderfall.json`（机器可读，含跨次增量和每条词的来源）。
