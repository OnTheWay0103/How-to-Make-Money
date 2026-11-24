# Psycho-Sleuth — Google Suggest 关键词

> 采集日期: 2026-11-25 | 原始建议: 173 | 去重: 129 | 有效词条数: 14 | 独立词数: 14（近重复变体 0） | 噪声率: 89.1% | 品牌锚定率: 10.8%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（27 次请求，失败 0；locale=en，锚定词 `Psycho-Sleuth`，--resolve suggestqueries.google.com:443:172.253.158.138）
> 别名: — | 品类: default

> ⚠️ 独立词数 14 < 20（有效词条数 14）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Psycho-Sleuth` | 200 | 15 |
| 品牌+game | `Psycho-Sleuth game` | 200 | 7 |
| 后缀:release date | `Psycho-Sleuth release date` | 200 | 4 |
| 后缀:codes | `Psycho-Sleuth codes` | 200 | 4 |
| 后缀:tier list | `Psycho-Sleuth tier list` | 200 | 5 |
| 后缀:guide | `Psycho-Sleuth guide` | 200 | 10 |
| 后缀:wiki | `Psycho-Sleuth wiki` | 200 | 9 |
| 后缀:best build | `Psycho-Sleuth best build` | 200 | 5 |
| 后缀:boss | `Psycho-Sleuth boss` | 200 | 4 |
| 后缀:beginner guide | `Psycho-Sleuth beginner guide` | 200 | 5 |
| 后缀:tips | `Psycho-Sleuth tips` | 200 | 8 |
| 后缀:multiplayer | `Psycho-Sleuth multiplayer` | 200 | 3 |
| 后缀:co op | `Psycho-Sleuth co op` | 200 | 5 |
| 后缀:demo | `Psycho-Sleuth demo` | 200 | 8 |
| 后缀:price | `Psycho-Sleuth price` | 200 | 4 |
| 后缀:characters | `Psycho-Sleuth characters` | 200 | 7 |
| 后缀:update | `Psycho-Sleuth update` | 200 | 3 |
| 后缀:reddit | `Psycho-Sleuth reddit` | 200 | 7 |
| 探针:steam | `Psycho-Sleuth steam` | 200 | 7 |
| 探针:ps5 | `Psycho-Sleuth ps5` | 200 | 4 |
| 探针:skills | `Psycho-Sleuth skills` | 200 | 5 |
| 二阶:release | `Psycho-Sleuth release` | 200 | 6 |
| 二阶:review | `Psycho-Sleuth review` | 200 | 8 |
| 二阶:walkthrough | `Psycho-Sleuth walkthrough` | 200 | 9 |
| 二阶:異病偵探 | `Psycho-Sleuth 異病偵探` | 200 | 6 |
| 二阶:date | `Psycho-Sleuth date` | 200 | 7 |
| 二阶:tropes | `Psycho-Sleuth tropes` | 200 | 8 |

## 有效关键词（14 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Boss/Characters（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| psycho sleuth characters | google_suggest:后缀:characters<br>google_suggest:裸词 | 4 核心机制/Boss |  |

### Guide/Beginner（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| psycho sleuth guide | google_suggest:二阶:walkthrough<br>google_suggest:后缀:guide<br>google_suggest:后缀:tips<br>google_suggest:裸词 | 4 核心机制/Boss |  |
| psycho-sleuth walkthrough | google_suggest:后缀:guide<br>google_suggest:裸词 | 4 核心机制/Boss |  |

### Info/发售平台（7）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| psycho sleuth demo | google_suggest:后缀:demo<br>google_suggest:裸词 | 5 FAQ |  |
| psycho sleuth reddit | google_suggest:后缀:reddit<br>google_suggest:裸词 | 待定 |  |
| psycho sleuth release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:后缀:release date<br>google_suggest:裸词 | 5 FAQ |  |
| psycho sleuth review | google_suggest:二阶:review<br>google_suggest:裸词 | 5 FAQ |  |
| psycho sleuth steam | google_suggest:探针:steam<br>google_suggest:裸词 | 5 FAQ |  |
| psycho sleuth wiki | google_suggest:后缀:wiki<br>google_suggest:裸词 | 待定 |  |
| 異病偵探 psycho-sleuth demo | google_suggest:二阶:異病偵探<br>google_suggest:后缀:demo | 5 FAQ |  |

### Other（4）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| psycho sleuth ai | google_suggest:裸词 | 待定 |  |
| psycho sleuth game | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| psycho sleuth tv tropes | google_suggest:二阶:tropes<br>google_suggest:裸词 | 待定 |  |
| 異病偵探 psycho-sleuth | google_suggest:二阶:異病偵探<br>google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| are psychopaths legally insane | 近音回退/无关 |
| best beginner psychology books | 近音回退/无关 |
| best beginner psychology books reddit | 近音回退/无关 |
| famous psycho killers | 同名/系列混淆 |
| multiplayer psychological horror | 近音回退/无关 |
| ps5 psycho | 同名/系列混淆 |
| ps5 psychological thriller | 近音回退/无关 |
| ps5 psychology | 近音回退/无关 |
| psych guide book | 近音回退/无关 |
| psych safe code | 近音回退/无关 |
| psych tier list | 近音回退/无关 |
| psych tips | 近音回退/无关 |
| psych updates | 近音回退/无关 |
| psych walkthrough | 近音回退/无关 |
| psych-k review | 近音回退/无关 |
| psyche steam | 近音回退/无关 |
| psychedelic guide manual | 近音回退/无关 |
| psychedelic guide pdf | 近音回退/无关 |
| psychiatrist boss fight | 近音回退/无关 |
| psychlo wiki | 近音回退/无关 |
| psycho 100 codes | 同名/系列混淆 |
| psycho 2 characters | 同名/系列混淆 |
| psycho 2 summary | 同名/系列混淆 |
| psycho 4 review | 同名/系列混淆 |
| psycho best build | 同名/系列混淆 |
| psycho best build borderlands 2 | 同名/系列混淆 |
| psycho best skill tree | 同名/系列混淆 |
| psycho boss borderlands 3 | 同名/系列混淆 |
| psycho bosses | 同名/系列混淆 |
| psycho build bl2 | 同名/系列混淆 |
| psycho build fallout 4 | 同名/系列混淆 |
| psycho characters | 同名/系列混淆 |
| psycho characters list | 同名/系列混淆 |
| psycho characters names | 同名/系列混淆 |
| psycho codes | 同名/系列混淆 |
| psycho codes fortnite | 同名/系列混淆 |
| psycho dates | 同名/系列混淆 |
| psycho demon slayer | 同名/系列混淆 |
| psycho demons | 同名/系列混淆 |
| psycho game fun | 同名/系列混淆 |
| psycho gameplay slap battles | 同名/系列混淆 |
| psycho games | 同名/系列混淆 |
| psycho guide | 同名/系列混淆 |
| psycho guide slap battles | 同名/系列混淆 |
| psycho killer release date | 同名/系列混淆 |
| psycho killer walkthrough cyberpunk | 同名/系列混淆 |
| psycho league game | 同名/系列混淆 |
| psycho location | 同名/系列混淆 |
| psycho movie 中文 | 同名/系列混淆 |
| psycho rating | 同名/系列混淆 |
| psycho reddit stories | 同名/系列混淆 |
| psycho release | 同名/系列混淆 |
| psycho release date | 同名/系列混淆 |
| psycho release year | 同名/系列混淆 |
| psycho review | 同名/系列混淆 |
| psycho running time | 同名/系列混淆 |
| psycho serum tropes | 同名/系列混淆 |
| psycho skill tree | 同名/系列混淆 |
| psycho skills | 同名/系列混淆 |
| psycho skills definition | 同名/系列混淆 |
| psycho sleep | 同名/系列混淆 |
| psycho sloth | 同名/系列混淆 |
| psycho sloth pills | 同名/系列混淆 |
| psycho sloth pre workout | 同名/系列混淆 |
| psycho sloth pre workout pills | 同名/系列混淆 |
| psycho sloth reddit | 同名/系列混淆 |
| psycho sloth review | 同名/系列混淆 |
| psycho steam | 同名/系列混淆 |
| psycho steam game | 同名/系列混淆 |
| psycho sue | 同名/系列混淆 |
| psycho thriller tropes | 同名/系列混淆 |
| psycho tier list | 同名/系列混淆 |
| psycho tips and tricks slap battles | 同名/系列混淆 |
| psycho tropes | 同名/系列混淆 |
| psycho tutorial slap battles | 同名/系列混淆 |
| psycho tv tropes | 同名/系列混淆 |
| psycho update | 同名/系列混淆 |
| psycho uploads | 同名/系列混淆 |
| psycho vs psychopath | 同名/系列混淆 |
| psycho walkthrough | 同名/系列混淆 |
| psycho waluigi steam deck | 同名/系列混淆 |
| psycho waluigi walkthrough | 同名/系列混淆 |
| psycho wiki fandom | 同名/系列混淆 |
| psycho wiki slap battles | 同名/系列混淆 |
| psycho wikipedia | 同名/系列混淆 |
| psycho 神经病 | 同名/系列混淆 |
| psychological anime tier list | 近音回退/无关 |
| psychological demonology | 近音回退/无关 |
| psychological multiplayer games | 近音回退/无关 |
| psychological multiplayer horror games | 近音回退/无关 |
| psychological skills list | 近音回退/无关 |
| psychological sleuths | 近音回退/无关 |
| psychological thriller ps5 games | 近音回退/无关 |
| psychological thriller tier list | 近音回退/无关 |
| psychological tips reddit | 近音回退/无关 |
| psychology a beginner's guide | 近音回退/无关 |
| psychology cooper | 近音回退/无关 |
| psychology tips and tricks | 近音回退/无关 |
| psychonauts boss guide | 近音回退/无关 |
| psychonauts sly cooper | 近音回退/无关 |
| psychos reddit | 近音回退/无关 |
| psychosis walkthrough | 近音回退/无关 |
| psychotherapy co op | 近音回退/无关 |
| psychotherapy cooperative | 近音回退/无关 |
| psychotic episode 中文 | 近音回退/无关 |
| psychotic skills | 近音回退/无关 |
| psychotic steam | 近音回退/无关 |
| psychtube tier list | 近音回退/无关 |
| sleuthing sister in psycho | 同名/系列混淆 |
| sleuthy psycho picture show | 同名/系列混淆 |
| types of psycho | 同名/系列混淆 |
| types of psycho killers | 同名/系列混淆 |
| types of psycho patient | 同名/系列混淆 |
| what mental illness does norman bates have in psycho | 同名/系列混淆 |
| 精神病 psycho | 同名/系列混淆 |

## 历史采集

见 `keyword-results/.data/psychosleuth.json`（机器可读，含跨次增量和每条词的来源）。
