# Frostrail — Google Suggest 关键词

> 采集日期: 2027-01-01 | 原始建议: 212 | 去重: 163 | 有效词条数: 50 | 独立词数: 48（近重复变体 2） | 噪声率: 69.3% | 品牌锚定率: 30.7%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（34 次请求，失败 0；locale=en，锚定词 `Frostrail`，--resolve suggestqueries.google.com:443:74.125.200.101）
> 别名: — | 品类: shooter

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Frostrail` | 200 | 15 |
| 品牌+game | `Frostrail game` | 200 | 14 |
| 后缀:release date | `Frostrail release date` | 200 | 10 |
| 后缀:mods | `Frostrail mods` | 200 | 5 |
| 后缀:weapons | `Frostrail weapons` | 200 | 5 |
| 后缀:maps | `Frostrail maps` | 200 | 5 |
| 后缀:game modes | `Frostrail game modes` | 200 | 5 |
| 后缀:settings | `Frostrail settings` | 200 | 5 |
| 后缀:controls | `Frostrail controls` | 200 | 5 |
| 后缀:multiplayer | `Frostrail multiplayer` | 200 | 4 |
| 后缀:co op | `Frostrail co op` | 200 | 7 |
| 后缀:guide | `Frostrail guide` | 200 | 5 |
| 后缀:tips | `Frostrail tips` | 200 | 0 |
| 后缀:wiki | `Frostrail wiki` | 200 | 5 |
| 后缀:update | `Frostrail update` | 200 | 4 |
| 后缀:console | `Frostrail console` | 200 | 5 |
| 后缀:price | `Frostrail price` | 200 | 4 |
| 后缀:reddit | `Frostrail reddit` | 200 | 6 |
| 探针:steam | `Frostrail steam` | 200 | 9 |
| 探针:ps5 | `Frostrail ps5` | 200 | 6 |
| 探针:characters | `Frostrail characters` | 200 | 5 |
| 探针:skills | `Frostrail skills` | 200 | 3 |
| 二阶:release | `Frostrail release` | 200 | 11 |
| 二阶:date | `Frostrail date` | 200 | 11 |
| 二阶:demo | `Frostrail demo` | 200 | 4 |
| 二阶:xbox | `Frostrail xbox` | 200 | 8 |
| 二阶:gameplay | `Frostrail gameplay` | 200 | 0 |
| 二阶:review | `Frostrail review` | 200 | 6 |
| 二阶:save | `Frostrail save` | 200 | 7 |
| 二阶:discord | `Frostrail discord` | 200 | 6 |
| 二阶:early | `Frostrail early` | 200 | 8 |
| 二阶:epic | `Frostrail epic` | 200 | 6 |
| 二阶:games | `Frostrail games` | 200 | 7 |
| 二阶:machine | `Frostrail machine` | 200 | 6 |

## 有效关键词（50 条，其中近重复变体 2 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### How-to（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| frostrail demo how to save | google_suggest:二阶:demo | 5 FAQ |  |
| frostrail how to save | google_suggest:裸词 | 4 核心机制/Boss |  |

### Guide/Beginner（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| frostrail guide | google_suggest:裸词 | 4 核心机制/Boss |  |

### Co-op/Multiplayer（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| frostrail demo multiplayer | google_suggest:二阶:demo | 5 FAQ |  |

### Info/发售平台（32）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| frostrail demo | google_suggest:裸词 | 5 FAQ |  |
| frostrail demo end | google_suggest:二阶:demo | 5 FAQ |  |
| frostrail demo gameplay | google_suggest:二阶:demo<br>google_suggest:品牌+game | 5 FAQ |  |
| frostrail early access | google_suggest:二阶:early | 5 FAQ |  |
| frostrail early access date | google_suggest:二阶:date<br>google_suggest:二阶:early | 5 FAQ |  |
| frostrail early access release date | google_suggest:二阶:early<br>google_suggest:二阶:release<br>google_suggest:后缀:release date | 5 FAQ |  |
| frostrail game price | google_suggest:品牌+game | 5 FAQ |  |
| frostrail game ps5 | google_suggest:品牌+game<br>google_suggest:探针:ps5 | 5 FAQ |  |
| frostrail game reddit | google_suggest:后缀:reddit<br>google_suggest:品牌+game | 待定 |  |
| frostrail game release date | google_suggest:品牌+game | 5 FAQ |  |
| frostrail game review | google_suggest:二阶:review<br>google_suggest:品牌+game | 5 FAQ |  |
| frostrail game steam | google_suggest:品牌+game<br>google_suggest:探针:steam | 5 FAQ |  |
| frostrail game xbox | google_suggest:二阶:xbox<br>google_suggest:品牌+game | 5 FAQ |  |
| frostrail playtest review | google_suggest:二阶:review | 5 FAQ |  |
| frostrail ps5 | google_suggest:裸词 | 5 FAQ |  |
| frostrail ps5 release date | google_suggest:探针:ps5 | 5 FAQ |  |
| frostrail reddit | google_suggest:裸词 | 待定 |  |
| frostrail release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| frostrail release date ps5 | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:后缀:release date | 5 FAQ | 近重复于「frostrail ps5 release date」 |
| frostrail release date reddit | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:后缀:reddit<br>google_suggest:后缀:release date | 5 FAQ |  |
| frostrail release date xbox | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:后缀:release date | 5 FAQ |  |
| frostrail review | google_suggest:裸词 | 5 FAQ |  |
| frostrail steam | google_suggest:裸词 | 5 FAQ |  |
| frostrail steam db | google_suggest:探针:steam | 5 FAQ |  |
| frostrail steam deck | google_suggest:探针:steam | 5 FAQ |  |
| frostrail steam key | google_suggest:探针:steam | 5 FAQ |  |
| frostrail steam price | google_suggest:后缀:price<br>google_suggest:探针:steam | 5 FAQ |  |
| frostrail wiki | google_suggest:裸词 | 待定 |  |
| frostrail xbox | google_suggest:裸词 | 5 FAQ |  |
| frostrail xbox release date | google_suggest:二阶:xbox | 5 FAQ | 近重复于「frostrail release date xbox」 |
| frostrail xbox series x | google_suggest:二阶:xbox | 5 FAQ |  |
| when will frostrail release | google_suggest:二阶:release | 5 FAQ |  |

### Other（14）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| frostrail | google_suggest:二阶:date<br>google_suggest:二阶:machine<br>google_suggest:后缀:multiplayer<br>google_suggest:后缀:release date<br>google_suggest:后缀:update<br>google_suggest:后缀:weapons<br>google_suggest:后缀:wiki | 待定 |  |
| frostrail discord | google_suggest:裸词 | 待定 |  |
| frostrail discord server | google_suggest:二阶:discord | 待定 |  |
| frostrail epic games | google_suggest:二阶:epic<br>google_suggest:二阶:games<br>google_suggest:品牌+game | 待定 |  |
| frostrail game | google_suggest:裸词 | 待定 |  |
| frostrail game engine | google_suggest:品牌+game | 待定 |  |
| frostrail gameplay | google_suggest:品牌+game | 待定 |  |
| frostrail machine parts | google_suggest:二阶:machine<br>google_suggest:裸词 | 待定 |  |
| frostrail max players | google_suggest:裸词 | 待定 |  |
| frostrail playtest date | google_suggest:二阶:date | 待定 |  |
| frostrail playtest save | google_suggest:二阶:save | 待定 |  |
| frostrail save game | google_suggest:二阶:save<br>google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| frostrail similar games | google_suggest:二阶:games<br>google_suggest:品牌+game | 待定 |  |
| survival game frostrail | google_suggest:品牌+game | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| co op williton opening hours | 近音回退/无关 |
| epic frost | 近音回退/无关 |
| frail world frostborn | 近音回退/无关 |
| frost character sheet | 近音回退/无关 |
| frost characters | 近音回退/无关 |
| frost controls | 近音回退/无关 |
| frost date delaware | 近音回退/无关 |
| frost date raleigh | 近音回退/无关 |
| frost date raleigh nc | 近音回退/无关 |
| frost discord server | 近音回退/无关 |
| frost early childhood center | 近音回退/无关 |
| frost early education | 近音回退/无关 |
| frost early education center | 近音回退/无关 |
| frost epic desk | 近音回退/无关 |
| frost giant epic | 近音回退/无关 |
| frost giant epic encounters | 近音回退/无关 |
| frost guide rainbow six siege | 近音回退/无关 |
| frost mod manager | 近音回退/无关 |
| frost mods | 近音回退/无关 |
| frost mods fallout 4 | 近音回退/无关 |
| frost mountain map interactive | 近音回退/无关 |
| frost ps5 | 近音回退/无关 |
| frost rail cost | 近音回退/无关 |
| frost rail cube defense | 近音回退/无关 |
| frost rail for bar | 近音回退/无关 |
| frost rail for sale | 近音回退/无关 |
| frost rail game release date | 近音回退/无关 |
| frost rail kit | 近音回退/无关 |
| frost rail system | 近音回退/无关 |
| frost release | 近音回退/无关 |
| frost release date | 近音回退/无关 |
| frost release date r6 | 近音回退/无关 |
| frost release r6 | 近音回退/无关 |
| frost relic risk of rain | 近音回退/无关 |
| frost relic risk of rain 1 | 近音回退/无关 |
| frost relic risk of rain 2 | 近音回退/无关 |
| frost relic risk of rain returns | 近音回退/无关 |
| frost save | 近音回退/无关 |
| frost settings | 近音回退/无关 |
| frost settings rust | 近音回退/无关 |
| frost skills | 近音回退/无关 |
| frost train characters | 近音回退/无关 |
| frost train controls | 近音回退/无关 |
| frost train game | 近音回退/无关 |
| frost train game guide | 近音回退/无关 |
| frost train game tips | 近音回退/无关 |
| frost train gameplay | 近音回退/无关 |
| frost train guide | 近音回退/无关 |
| frost train reddit | 近音回退/无关 |
| frost train steam | 近音回退/无关 |
| frost train steam game | 近音回退/无关 |
| frost train wiki | 近音回退/无关 |
| frost update rainbow | 近音回退/无关 |
| frost updates | 近音回退/无关 |
| frost weapons 5e | 近音回退/无关 |
| frost weapons warframe | 近音回退/无关 |
| frost weapons warhammer 40k | 近音回退/无关 |
| frost weapons wow classic | 近音回退/无关 |
| frost xbox | 近音回退/无关 |
| frost xbox game | 近音回退/无关 |
| frost-ee5 build | 近音回退/无关 |
| frostalion reddit | 近音回退/无关 |
| frostallion early | 近音回退/无关 |
| frostallion map | 近音回退/无关 |
| frostallion map location | 近音回退/无关 |
| frostallion noct xbox | 近音回退/无关 |
| frostallion skills | 近音回退/无关 |
| frostallion skills palworld | 近音回退/无关 |
| frostallion wiki | 近音回退/无关 |
| frostbite discord server | 近音回退/无关 |
| frostbite save | 近音回退/无关 |
| frostbite save the world | 近音回退/无关 |
| frostbite xbox | 近音回退/无关 |
| frostbolt sens | 近音回退/无关 |
| frostbolt settings | 近音回退/无关 |
| frostfall console commands | 近音回退/无关 |
| frostfall mods | 近音回退/无关 |
| frostfall settings | 近音回退/无关 |
| frostfire characters | 近音回退/无关 |
| frostgrave coop scenarios | 近音回退/无关 |
| frostgrave multiplayer | 近音回退/无关 |
| frosties rail stop reviews | 近音回退/无关 |
| frostlands map frostpunk | 近音回退/无关 |
| frostline console release date | 近音回退/无关 |
| frostline date | 近音回退/无关 |
| frostline discord | 近音回退/无关 |
| frostline ps5 | 近音回退/无关 |
| frostline xbox | 近音回退/无关 |
| frosto discord | 近音回退/无关 |
| frostpunk early game build order | 近音回退/无关 |
| frostpunk game modes | 近音回退/无关 |
| frostpunk ps5 reddit | 近音回退/无关 |
| frostpunk ps5 trailer | 近音回退/无关 |
| frostpunk save the lords | 近音回退/无关 |
| frostpunk save winterhome | 近音回退/无关 |
| frostrails | 近音回退/无关 |
| frostrain characters | 近音回退/无关 |
| frostrain console | 近音回退/无关 |
| frostrain discord | 近音回退/无关 |
| frostrain full map | 近音回退/无关 |
| frostrain game | 近音回退/无关 |
| frostrain guide | 近音回退/无关 |
| frostrain mods | 近音回退/无关 |
| frostrain price | 近音回退/无关 |
| frostrain reddit | 近音回退/无关 |
| frostrain review | 近音回退/无关 |
| frostrain steam | 近音回退/无关 |
| frostrain steam deck | 近音回退/无关 |
| frostrain strategy guide | 近音回退/无关 |
| frostrain update | 近音回退/无关 |
| frostrain wiki | 近音回退/无关 |
| frostrill | 近音回退/无关 |
| opening hours co op | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/frostrail.json`（机器可读，含跨次增量和每条词的来源）。
