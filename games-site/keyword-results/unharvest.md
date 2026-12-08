# Unharvest — Google Suggest 关键词

> 采集日期: 2026-12-08 | 原始建议: 248 | 去重: 235 | 有效词条数: 11 | 独立词数: 10（近重复变体 1） | 噪声率: 95.3% | 品牌锚定率: 4.7%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（26 次请求，失败 0；locale=en，锚定词 `Unharvest`，--resolve suggestqueries.google.com:443:142.251.10.102）
> 别名: — | 品类: default

> ⚠️ 独立词数 10 < 20（有效词条数 11）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Unharvest` | 200 | 15 |
| 品牌+game | `Unharvest game` | 200 | 15 |
| 后缀:release date | `Unharvest release date` | 200 | 5 |
| 后缀:codes | `Unharvest codes` | 200 | 15 |
| 后缀:tier list | `Unharvest tier list` | 200 | 15 |
| 后缀:guide | `Unharvest guide` | 200 | 15 |
| 后缀:wiki | `Unharvest wiki` | 200 | 3 |
| 后缀:best build | `Unharvest best build` | 200 | 15 |
| 后缀:boss | `Unharvest boss` | 200 | 15 |
| 后缀:beginner guide | `Unharvest beginner guide` | 200 | 11 |
| 后缀:tips | `Unharvest tips` | 200 | 15 |
| 后缀:multiplayer | `Unharvest multiplayer` | 200 | 15 |
| 后缀:co op | `Unharvest co op` | 200 | 15 |
| 后缀:demo | `Unharvest demo` | 200 | 5 |
| 后缀:price | `Unharvest price` | 200 | 5 |
| 后缀:characters | `Unharvest characters` | 200 | 0 |
| 后缀:update | `Unharvest update` | 200 | 15 |
| 后缀:reddit | `Unharvest reddit` | 200 | 4 |
| 探针:steam | `Unharvest steam` | 200 | 6 |
| 探针:ps5 | `Unharvest ps5` | 200 | 3 |
| 探针:skills | `Unharvest skills` | 200 | 10 |
| 二阶:console | `Unharvest console` | 200 | 4 |
| 二阶:release | `Unharvest release` | 200 | 5 |
| 二阶:roblox | `Unharvest roblox` | 200 | 3 |
| 二阶:xbox | `Unharvest xbox` | 200 | 4 |
| 二阶:date | `Unharvest date` | 200 | 15 |

## 有效关键词（11 条，其中近重复变体 1 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Info/发售平台（9）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| unharvest demo | google_suggest:裸词 | 5 FAQ |  |
| unharvest game demo | google_suggest:后缀:demo | 5 FAQ |  |
| unharvest game steam | google_suggest:裸词 | 5 FAQ |  |
| unharvest price | google_suggest:裸词 | 5 FAQ |  |
| unharvest release date | google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| unharvest steam | google_suggest:裸词 | 5 FAQ |  |
| unharvest steam game | google_suggest:探针:steam | 5 FAQ | 近重复于「unharvest game steam」 |
| unharvest steam price | google_suggest:探针:steam | 5 FAQ |  |
| unharvest xbox | google_suggest:裸词 | 5 FAQ |  |

### Other（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| unharvest console | google_suggest:裸词 | 待定 |  |
| unharvest roblox | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| american crystal harvest update | 近音回退/无关 |
| ant harvest codes | 近音回退/无关 |
| arc raiders harvester guide | 近音回退/无关 |
| ball pit harvest tips | 近音回退/无关 |
| beginners guide to foraging | 近音回退/无关 |
| benefits of harvest | 近音回退/无关 |
| best build for harvest | 近音回退/无关 |
| best build for harvest poe | 近音回退/无关 |
| best build to farm harvest | 近音回退/无关 |
| best build to farm harvest poe | 近音回退/无关 |
| best jhin dark harvest build | 近音回退/无关 |
| big farm harvest codes | 近音回退/无关 |
| cbh harvest update | 近音回退/无关 |
| chives harvest tips | 近音回退/无关 |
| coral island multiplayer harvest festival | 近音回退/无关 |
| crop harvest codes | 近音回退/无关 |
| crystal sugar harvest update | 近音回退/无关 |
| daily harvest codes | 近音回退/无关 |
| dill harvest tips | 近音回退/无关 |
| eatventure farmers harvest tips | 近音回退/无关 |
| endless harvest tips | 近音回退/无关 |
| fall harvest codes | 近音回退/无关 |
| gag2 fall harvest codes | 近音回退/无关 |
| garden harvest codes | 近音回退/无关 |
| garden harvest codes roblox | 近音回退/无关 |
| garlic harvest tips | 近音回退/无关 |
| graincorp harvest update | 近音回退/无关 |
| grand harvest update | 近音回退/无关 |
| grand harvest update today | 近音回退/无关 |
| half baked harvest update | 近音回退/无关 |
| harvest | 近音回退/无关 |
| harvest 101 guide | 近音回退/无关 |
| harvest 101 guide game | 近音回退/无关 |
| harvest best strategy | 近音回退/无关 |
| harvest boss | 近音回退/无关 |
| harvest boss bug | 近音回退/无关 |
| harvest boss fight | 近音回退/无关 |
| harvest boss immune | 近音回退/无关 |
| harvest boss invitation | 近音回退/无关 |
| harvest boss invulnerable | 近音回退/无关 |
| harvest boss mechanics | 近音回退/无关 |
| harvest boss not taking damage | 近音回退/无关 |
| harvest boss poe | 近音回退/无关 |
| harvest boss rush | 近音回退/无关 |
| harvest boss rush poe | 近音回退/无关 |
| harvest boss wont phase | 近音回退/无关 |
| harvest builds | 近音回退/无关 |
| harvest builds poe | 近音回退/无关 |
| harvest co op | 近音回退/无关 |
| harvest co op boston | 近音回退/无关 |
| harvest co op cambridge | 近音回退/无关 |
| harvest co op dothan al | 近音回退/无关 |
| harvest co op jamaica plain | 近音回退/无关 |
| harvest co op kodiak | 近音回退/无关 |
| harvest co op market | 近音回退/无关 |
| harvest co op market cambridge ma | 近音回退/无关 |
| harvest co op okehampton | 近音回退/无关 |
| harvest co op owatonna | 近音回退/无关 |
| harvest co operative junior college | 近音回退/无关 |
| harvest co operative junior college khammam | 近音回退/无关 |
| harvest co operative junior college khammam photos | 近音回退/无关 |
| harvest co operative junior college khammam reviews | 近音回退/无关 |
| harvest co operative junior college photos | 近音回退/无关 |
| harvest codes | 近音回退/无关 |
| harvest codes roblox | 近音回退/无关 |
| harvest console | 近音回退/无关 |
| harvest console table | 近音回退/无关 |
| harvest date | 近音回退/无关 |
| harvest date 2025 | 近音回退/无关 |
| harvest date calculator | 近音回退/无关 |
| harvest date for weed | 近音回退/无关 |
| harvest date meaning | 近音回退/无关 |
| harvest date meaning in hindi | 近音回退/无关 |
| harvest date meaning weed | 近音回退/无关 |
| harvest date olive oil | 近音回退/无关 |
| harvest date on lettuce | 近音回退/无关 |
| harvest date on olive oil bottle | 近音回退/无关 |
| harvest date on romaine lettuce | 近音回退/无关 |
| harvest date uk | 近音回退/无关 |
| harvest date wichita falls | 近音回退/无关 |
| harvest date wichita falls tx | 近音回退/无关 |
| harvest dates 2026 | 近音回退/无关 |
| harvest demo | 近音回退/无关 |
| harvest description | 近音回退/无关 |
| harvest example | 近音回退/无关 |
| harvest farm reddit | 近音回退/无关 |
| harvest fields skills park | 近音回退/无关 |
| harvest fine motor skills | 近音回退/无关 |
| harvest game | 近音回退/无关 |
| harvest game app | 近音回退/无关 |
| harvest game board | 近音回退/无关 |
| harvest game horror | 近音回退/无关 |
| harvest game how to play | 近音回退/无关 |
| harvest game ideas | 近音回退/无关 |
| harvest game jam | 近音回退/无关 |
| harvest game online | 近音回退/无关 |
| harvest game pc | 近音回退/无关 |
| harvest game review | 近音回退/无关 |
| harvest game steam | 近音回退/无关 |
| harvest games for adults | 近音回退/无关 |
| harvest games for kids | 近音回退/无关 |
| harvest games fountain | 近音回退/无关 |
| harvest games fountain co | 近音回退/无关 |
| harvest guide | 近音回退/无关 |
| harvest guide 2025 | 近音回退/无关 |
| harvest guide 3.27 | 近音回退/无关 |
| harvest guide 3.28 | 近音回退/无关 |
| harvest guide 3.29 | 近音回退/无关 |
| harvest guide australia | 近音回退/无关 |
| harvest guide australia 2026 | 近音回退/无关 |
| harvest guide australia pdf | 近音回退/无关 |
| harvest guide maxroll | 近音回退/无关 |
| harvest guide nl | 近音回退/无关 |
| harvest guide poe | 近音回退/无关 |
| harvest guide poe 3.29 | 近音回退/无关 |
| harvest guide poe1 | 近音回退/无关 |
| harvest guidelines | 近音回退/无关 |
| harvest hosts | 近音回退/无关 |
| harvest jack best build | 近音回退/无关 |
| harvest king best build | 近音回退/无关 |
| harvest king game tier list | 近音回退/无关 |
| harvest king game tier list reddit | 近音回退/无关 |
| harvest king heroes tier list | 近音回退/无关 |
| harvest king plant tier list | 近音回退/无关 |
| harvest king td tier list | 近音回退/无关 |
| harvest king tier list | 近音回退/无关 |
| harvest king tier list reddit | 近音回退/无关 |
| harvest moon | 近音回退/无关 |
| harvest moon 64 multiplayer | 近音回退/无关 |
| harvest moon bachelor tier list | 近音回退/无关 |
| harvest moon bachelorettes tier list | 近音回退/无关 |
| harvest moon beginner tips | 近音回退/无关 |
| harvest moon beginner's guide | 近音回退/无关 |
| harvest moon ds beginner's guide | 近音回退/无关 |
| harvest moon ds multiplayer | 近音回退/无关 |
| harvest moon game multiplayer | 近音回退/无关 |
| harvest moon games tier list | 近音回退/无关 |
| harvest moon multiplayer | 近音回退/无关 |
| harvest moon online multiplayer | 近音回退/无关 |
| harvest moon skills | 近音回退/无关 |
| harvest moon snes beginner guide | 近音回退/无关 |
| harvest moon switch multiplayer | 近音回退/无关 |
| harvest moon tier list | 近音回退/无关 |
| harvest moon tier list reddit | 近音回退/无关 |
| harvest multiplayer | 近音回退/无关 |
| harvest process | 近音回退/无关 |
| harvest ps5 | 近音回退/无关 |
| harvest release | 近音回退/无关 |
| harvest release date | 近音回退/无关 |
| harvest right freeze dryer | 近音回退/无关 |
| harvest skill palworld | 近音回退/无关 |
| harvest skill tree | 近音回退/无关 |
| harvest skills | 近音回退/无关 |
| harvest strategy example | 近音回退/无关 |
| harvest tips | 近音回退/无关 |
| harvest town beginner guide | 近音回退/无关 |
| harvest town multiplayer | 近音回退/无关 |
| harvest town skills | 近音回退/无关 |
| harvest town weapons tier list | 近音回退/无关 |
| harvest update | 近音回退/无关 |
| harvest update grow a garden | 近音回退/无关 |
| harvest update hypixel skyblock | 近音回退/无关 |
| harvest update logan and champaign counties | 近音回退/无关 |
| harvest update skyblock | 近音回退/无关 |
| harvest update today | 近音回退/无关 |
| harvest vegetables list | 近音回退/无关 |
| harvest wikipedia | 近音回退/无关 |
| harvester console url | 近音回退/无关 |
| harvesting reddit | 近音回退/无关 |
| hive and harvest bossier city | 近音回退/无关 |
| iron harvest beginner guide | 近音回退/无关 |
| iron harvest codes | 近音回退/无关 |
| iron harvest multiplayer | 近音回退/无关 |
| iron harvest multiplayer campaign | 近音回退/无关 |
| iron harvest multiplayer gameplay | 近音回退/无关 |
| iron harvest multiplayer maps | 近音回退/无关 |
| iron harvest multiplayer review | 近音回退/无关 |
| iron harvest tier list | 近音回退/无关 |
| iron harvest tips | 近音回退/无关 |
| iron harvest tips and tricks | 近音回退/无关 |
| minn dak harvest update | 近音回退/无关 |
| monster harvest multiplayer | 近音回退/无关 |
| monster harvest tips | 近音回退/无关 |
| monster harvest tips and tricks | 近音回退/无关 |
| neverwinter red harvest best build | 近音回退/无关 |
| neverwinter red harvest tier list | 近音回退/无关 |
| pocket harvest tips | 近音回退/无关 |
| poe 3.27 best harvest build | 近音回退/无关 |
| poe harvest boss | 近音回退/无关 |
| poe harvest tips | 近音回退/无关 |
| ps5 harvest game | 近音回退/无关 |
| ps5 harvest moon | 近音回退/无关 |
| roblox harvest | 近音回退/无关 |
| sky harvest codes | 近音回退/无关 |
| sky harvest codes roblox | 近音回退/无关 |
| solitaire grand harvest codes | 近音回退/无关 |
| solitaire grand harvest tips | 近音回退/无关 |
| solitaire grand harvest update | 近音回退/无关 |
| spellforce soul harvest best build | 近音回退/无关 |
| steam harvest | 近音回退/无关 |
| tiny harvest codes | 近音回退/无关 |
| uharvest cost | 近音回退/无关 |
| uharvest pro | 近音回退/无关 |
| uharvest pro cost | 近音回退/无关 |
| uharvest pro price | 近音回退/无关 |
| uharvest reddit | 近音回退/无关 |
| ultra harvest tips | 近音回退/无关 |
| unharvestable | 近音回退/无关 |
| unharvestable meaning | 近音回退/无关 |
| unharvested | 近音回退/无关 |
| unharvested crops stardew | 近音回退/无关 |
| unharvested definition | 近音回退/无关 |
| unharvested field | 近音回退/无关 |
| unharvested free download | 近音回退/无关 |
| unharvested game | 近音回退/无关 |
| unheard steamdb | 近音回退/无关 |
| unheard xbox | 近音回退/无关 |
| upcoming harvest | 近音回退/无关 |
| wh1000xm5 release date | 近音回退/无关 |
| wiki harvest | 近音回退/无关 |
| xbox harvest | 近音回退/无关 |
| xbox harvest game | 近音回退/无关 |
| xbox harvest sale | 近音回退/无关 |
| yellow harvest boss | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/unharvest.json`（机器可读，含跨次增量和每条词的来源）。
