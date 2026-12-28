# Tidy Bakery — Google Suggest 关键词

> 采集日期: 2026-12-28 | 原始建议: 24 | 去重: 24 | 有效词条数: 4 | 独立词数: 4（近重复变体 0） | 噪声率: 83.3% | 品牌锚定率: 16.7%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（22 次请求，失败 0；locale=en，锚定词 `Tidy Bakery`，--resolve suggestqueries.google.com:443:172.253.118.102）
> 别名: — | 品类: default

> ⚠️ 独立词数 4 < 20（有效词条数 4）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Tidy Bakery` | 200 | 4 |
| 品牌+game | `Tidy Bakery game` | 200 | 3 |
| 后缀:release date | `Tidy Bakery release date` | 200 | 4 |
| 后缀:codes | `Tidy Bakery codes` | 200 | 0 |
| 后缀:tier list | `Tidy Bakery tier list` | 200 | 0 |
| 后缀:guide | `Tidy Bakery guide` | 200 | 0 |
| 后缀:wiki | `Tidy Bakery wiki` | 200 | 0 |
| 后缀:best build | `Tidy Bakery best build` | 200 | 0 |
| 后缀:boss | `Tidy Bakery boss` | 200 | 0 |
| 后缀:beginner guide | `Tidy Bakery beginner guide` | 200 | 0 |
| 后缀:tips | `Tidy Bakery tips` | 200 | 0 |
| 后缀:multiplayer | `Tidy Bakery multiplayer` | 200 | 0 |
| 后缀:co op | `Tidy Bakery co op` | 200 | 0 |
| 后缀:demo | `Tidy Bakery demo` | 200 | 0 |
| 后缀:price | `Tidy Bakery price` | 200 | 0 |
| 后缀:characters | `Tidy Bakery characters` | 200 | 0 |
| 后缀:update | `Tidy Bakery update` | 200 | 0 |
| 后缀:reddit | `Tidy Bakery reddit` | 200 | 0 |
| 探针:steam | `Tidy Bakery steam` | 200 | 9 |
| 探针:ps5 | `Tidy Bakery ps5` | 200 | 0 |
| 探针:skills | `Tidy Bakery skills` | 200 | 0 |
| 二阶:switch | `Tidy Bakery switch` | 200 | 4 |

## 有效关键词（4 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Info/发售平台（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| tidy bakery steam | google_suggest:裸词 | 5 FAQ |  |
| tidy bakery switch | google_suggest:裸词 | 5 FAQ |  |

### Other（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| tidy bakery ai | google_suggest:裸词 | 待定 |  |
| tidy bakery game | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| bakery switch | 同名/系列混淆 |
| bakery switch trailer | 同名/系列混淆 |
| can you steam a cake | 近音回退/无关 |
| how long does it take to steam cake | 近音回退/无关 |
| how long to steam a cake | 近音回退/无关 |
| how to steam cake in steamer | 近音回退/无关 |
| tidy bread | 同名/系列混淆 |
| tidy cakes | 同名/系列混淆 |
| tidy cauldron steam | 同名/系列混淆 |
| tidy game | 同名/系列混淆 |
| tidy game free | 同名/系列混淆 |
| tidy game online | 同名/系列混淆 |
| tidy release date | 同名/系列混淆 |
| tidy steak | 同名/系列混淆 |
| tidy steam | 同名/系列混淆 |
| tidy steam mop | 同名/系列混淆 |
| tidy steamer | 同名/系列混淆 |
| tidy switch | 同名/系列混淆 |
| tidy tart | 同名/系列混淆 |
| tidy up nintendo switch | 同名/系列混淆 |

## 历史采集

见 `keyword-results/.data/tidybakery.json`（机器可读，含跨次增量和每条词的来源）。
