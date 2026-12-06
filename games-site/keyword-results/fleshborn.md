# Fleshborn — Google Suggest 关键词

> 采集日期: 2026-12-06 | 原始建议: 116 | 去重: 104 | 有效词条数: 10 | 独立词数: 10（近重复变体 0） | 噪声率: 90.4% | 品牌锚定率: 9.6%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（29 次请求，失败 0；locale=en，锚定词 `Fleshborn`，--resolve suggestqueries.google.com:443:142.251.10.113）
> 别名: — | 品类: sim

> ⚠️ 独立词数 10 < 20（有效词条数 10）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Fleshborn` | 200 | 11 |
| 品牌+game | `Fleshborn game` | 200 | 4 |
| 后缀:release date | `Fleshborn release date` | 200 | 4 |
| 后缀:guide | `Fleshborn guide` | 200 | 4 |
| 后缀:tips | `Fleshborn tips` | 200 | 4 |
| 后缀:money | `Fleshborn money` | 200 | 4 |
| 后缀:wiki | `Fleshborn wiki` | 200 | 3 |
| 后缀:best layout | `Fleshborn best layout` | 200 | 5 |
| 后缀:unlock | `Fleshborn unlock` | 200 | 5 |
| 后缀:beginner guide | `Fleshborn beginner guide` | 200 | 2 |
| 后缀:update | `Fleshborn update` | 200 | 3 |
| 后缀:mods | `Fleshborn mods` | 200 | 3 |
| 后缀:multiplayer | `Fleshborn multiplayer` | 200 | 5 |
| 后缀:demo | `Fleshborn demo` | 200 | 5 |
| 后缀:price | `Fleshborn price` | 200 | 5 |
| 后缀:reddit | `Fleshborn reddit` | 200 | 3 |
| 后缀:tier list | `Fleshborn tier list` | 200 | 5 |
| 后缀:how to | `Fleshborn how to` | 200 | 5 |
| 探针:steam | `Fleshborn steam` | 200 | 3 |
| 探针:ps5 | `Fleshborn ps5` | 200 | 4 |
| 探针:characters | `Fleshborn characters` | 200 | 5 |
| 探针:skills | `Fleshborn skills` | 200 | 4 |
| 二阶:alpha | `Fleshborn alpha` | 200 | 5 |
| 二阶:band | `Fleshborn band` | 200 | 2 |
| 二阶:bandcamp | `Fleshborn bandcamp` | 200 | 2 |
| 二阶:download | `Fleshborn download` | 200 | 3 |
| 二阶:itch | `Fleshborn itch` | 200 | 3 |
| 二阶:senate | `Fleshborn senate` | 200 | 3 |
| 二阶:скачать | `Fleshborn скачать` | 200 | 2 |

## 有效关键词（10 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Info/发售平台（3）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fleshborn demo | google_suggest:裸词 | 5 FAQ |  |
| fleshborn download | google_suggest:裸词 | 待定 |  |
| fleshborn steam | google_suggest:裸词 | 5 FAQ |  |

### Other（7）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fleshborn alpha | google_suggest:裸词 | 待定 |  |
| fleshborn band | google_suggest:裸词 | 待定 |  |
| fleshborn bandcamp | google_suggest:二阶:band<br>google_suggest:二阶:download<br>google_suggest:二阶:скачать<br>google_suggest:裸词 | 待定 |  |
| fleshborn game | google_suggest:裸词 | 待定 |  |
| fleshborn itch | google_suggest:裸词 | 待定 |  |
| fleshborn скачать | google_suggest:裸词 | 待定 |  |
| the fleshborn senate | google_suggest:二阶:senate<br>google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| characters flesh and blood | 近音回退/无关 |
| flameborn steam | 近音回退/无关 |
| flashborn free download | 近音回退/无关 |
| flesh alpha | 近音回退/无关 |
| flesh and blood alpha booster | 近音回退/无关 |
| flesh and blood alpha box | 近音回退/无关 |
| flesh and blood alpha pack | 近音回退/无关 |
| flesh and blood alpha set | 近音回退/无关 |
| flesh and blood beginner hero | 近音回退/无关 |
| flesh and blood beginner's guide | 近音回退/无关 |
| flesh and blood best booster box | 近音回退/无关 |
| flesh and blood best boosters | 近音回退/无关 |
| flesh and blood best box | 近音回退/无关 |
| flesh and blood best players | 近音回退/无关 |
| flesh and blood character list | 近音回退/无关 |
| flesh and blood character types | 近音回退/无关 |
| flesh and blood characters tcg | 近音回退/无关 |
| flesh and blood game of thrones | 近音回退/无关 |
| flesh and blood guardian guide | 近音回退/无关 |
| flesh and blood how do tokens work | 近音回退/无关 |
| flesh and blood how to build deck | 近音回退/无关 |
| flesh and blood how to get heroes | 近音回退/无关 |
| flesh and blood how to play boltyn | 近音回退/无关 |
| flesh and blood how to start | 近音回退/无关 |
| flesh and blood monarch chase cards | 近音回退/无关 |
| flesh and blood monarch most expensive cards | 近音回退/无关 |
| flesh and blood monarch price list | 近音回退/无关 |
| flesh and blood monarch pull rates | 近音回退/无关 |
| flesh and blood more than 2 players | 近音回退/无关 |
| flesh and blood multiplayer | 近音回退/无关 |
| flesh and blood multiplayer box | 近音回退/无关 |
| flesh and blood multiplayer format | 近音回退/无关 |
| flesh and blood multiplayer rules | 近音回退/无关 |
| flesh and blood pre order | 近音回退/无关 |
| flesh and blood precon decklist | 近音回退/无关 |
| flesh and blood precon list | 近音回退/无关 |
| flesh and blood price guide | 近音回退/无关 |
| flesh and blood price history | 近音回退/无关 |
| flesh and blood price list | 近音回退/无关 |
| flesh and blood price tracker | 近音回退/无关 |
| flesh and blood reddit review | 近音回退/无关 |
| flesh and blood release date | 近音回退/无关 |
| flesh and blood release dates 2024 | 近音回退/无关 |
| flesh and blood release schedule | 近音回退/无关 |
| flesh and blood release schedule 2023 | 近音回退/无关 |
| flesh and blood spoilers reddit | 近音回退/无关 |
| flesh and blood steam | 近音回退/无关 |
| flesh and blood steam counter | 近音回退/无关 |
| flesh and blood tier list 2023 | 近音回退/无关 |
| flesh and blood tier list 2024 | 近音回退/无关 |
| flesh and blood tier list blitz | 近音回退/无关 |
| flesh and blood tier list creator | 近音回退/无关 |
| flesh and blood tier list reddit | 近音回退/无关 |
| flesh and blood upcoming heroes | 近音回退/无关 |
| flesh and blood upcoming releases | 近音回退/无关 |
| flesh and blood update | 近音回退/无关 |
| flesh and blood wiki | 近音回退/无关 |
| flesh and blood wiki tcg | 近音回退/无关 |
| flesh and blood world guide pdf | 近音回退/无关 |
| flesh and bone game | 近音回退/无关 |
| flesh and bone reddit | 近音回退/无关 |
| flesh and game | 近音回退/无关 |
| flesh blood monarch | 近音回退/无关 |
| flesh born band | 近音回退/无关 |
| flesh characters | 近音回退/无关 |
| flesh demon | 近音回退/无关 |
| flesh demon 5e | 近音回退/无关 |
| flesh demon dnd | 近音回退/无关 |
| flesh demon hunter | 近音回退/无关 |
| flesh demon slayer | 近音回退/无关 |
| flesh horror mod | 近音回退/无关 |
| flesh itch | 近音回退/无关 |
| flesh itch io | 近音回退/无关 |
| flesh mods | 近音回退/无关 |
| flesh mods minecraft | 近音回退/无关 |
| flesh ps2 | 近音回退/无关 |
| flesh skinner | 近音回退/无关 |
| flesh tips | 近音回退/无关 |
| fleshbirds | 近音回退/无关 |
| fleshbore band | 近音回退/无关 |
| fleshborer 10th edition | 近音回退/无关 |
| fleshborer 40k | 近音回退/无关 |
| fleshborer gun | 近音回退/无关 |
| fleshborer hive | 近音回退/无关 |
| fleshborer or spinefists | 近音回退/无关 |
| fleshborer tyranid | 近音回退/无关 |
| fleshborer tyranids | 近音回退/无关 |
| fleshbound bandcamp | 近音回退/无关 |
| fleshbound tome last epoch | 近音回退/无关 |
| fleshbreaker | 近音回退/无关 |
| fleshchild download | 近音回退/无关 |
| unlock flesh | 近音回退/无关 |
| unlock flesh prince | 近音回退/无关 |
| unlock flesh prince bomb rush | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/fleshborn.json`（机器可读，含跨次增量和每条词的来源）。
