# Geareo — Google Suggest 关键词

> 采集日期: 2026-12-29 | 原始建议: 211 | 去重: 199 | 有效词条数: 22 | 独立词数: 21（近重复变体 1） | 噪声率: 88.9% | 品牌锚定率: 11.1%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（32 次请求，失败 0；locale=en，锚定词 `Geareo`，--resolve suggestqueries.google.com:443:74.125.200.101）
> 别名: — | 品类: sim

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Geareo` | 200 | 15 |
| 品牌+game | `Geareo game` | 200 | 7 |
| 后缀:release date | `Geareo release date` | 200 | 4 |
| 后缀:guide | `Geareo guide` | 200 | 5 |
| 后缀:tips | `Geareo tips` | 200 | 5 |
| 后缀:money | `Geareo money` | 200 | 5 |
| 后缀:wiki | `Geareo wiki` | 200 | 5 |
| 后缀:best layout | `Geareo best layout` | 200 | 4 |
| 后缀:unlock | `Geareo unlock` | 200 | 3 |
| 后缀:beginner guide | `Geareo beginner guide` | 200 | 4 |
| 后缀:update | `Geareo update` | 200 | 6 |
| 后缀:mods | `Geareo mods` | 200 | 5 |
| 后缀:multiplayer | `Geareo multiplayer` | 200 | 5 |
| 后缀:demo | `Geareo demo` | 200 | 5 |
| 后缀:price | `Geareo price` | 200 | 14 |
| 后缀:reddit | `Geareo reddit` | 200 | 5 |
| 后缀:tier list | `Geareo tier list` | 200 | 4 |
| 后缀:how to | `Geareo how to` | 200 | 4 |
| 探针:steam | `Geareo steam` | 200 | 11 |
| 探针:ps5 | `Geareo ps5` | 200 | 4 |
| 探针:characters | `Geareo characters` | 200 | 5 |
| 探针:skills | `Geareo skills` | 200 | 5 |
| 二阶:download | `Geareo download` | 200 | 9 |
| 二阶:free | `Geareo free` | 200 | 6 |
| 二阶:mobile | `Geareo mobile` | 200 | 8 |
| 二阶:release | `Geareo release` | 200 | 5 |
| 二阶:tutorial | `Geareo tutorial` | 200 | 6 |
| 二阶:apk | `Geareo apk` | 200 | 15 |
| 二阶:date | `Geareo date` | 200 | 5 |
| 二阶:engine | `Geareo engine` | 200 | 11 |
| 二阶:key | `Geareo key` | 200 | 4 |
| 二阶:size | `Geareo size` | 200 | 12 |

## 有效关键词（22 条，其中近重复变体 1 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Weapons/Gear（22）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| geareo demo | google_suggest:裸词 | 5 FAQ |  |
| geareo download | google_suggest:裸词 | 待定 |  |
| geareo download android | google_suggest:二阶:download | 待定 |  |
| geareo download free | google_suggest:二阶:download | 待定 |  |
| geareo download pc | google_suggest:二阶:download | 待定 |  |
| geareo free demo | google_suggest:二阶:free<br>google_suggest:后缀:demo | 5 FAQ |  |
| geareo free download | google_suggest:二阶:free | 待定 | 近重复于「geareo download free」 |
| geareo game | google_suggest:裸词 | 待定 |  |
| geareo game apk | google_suggest:品牌+game | 待定 |  |
| geareo game download | google_suggest:二阶:download<br>google_suggest:品牌+game | 待定 |  |
| geareo game free | google_suggest:品牌+game | 待定 |  |
| geareo game free download | google_suggest:品牌+game | 待定 |  |
| geareo game mobile | google_suggest:品牌+game | 待定 |  |
| geareo game price | google_suggest:后缀:price<br>google_suggest:品牌+game | 5 FAQ |  |
| geareo game size | google_suggest:品牌+game | 5 FAQ |  |
| geareo game steam | google_suggest:探针:steam | 5 FAQ |  |
| geareo mobile | google_suggest:裸词 | 待定 |  |
| geareo release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| geareo steam | google_suggest:裸词 | 5 FAQ |  |
| geareo steam engine | google_suggest:二阶:engine<br>google_suggest:探针:steam<br>google_suggest:裸词 | 5 FAQ |  |
| geareo steam key | google_suggest:二阶:key<br>google_suggest:探针:steam | 5 FAQ |  |
| geareo tutorial | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| aerospace careers | 近音回退/无关 |
| beginner gear guide | 近音回退/无关 |
| garena apk | 近音回退/无关 |
| garena apk 2026 | 近音回退/无关 |
| garena apk app | 近音回退/无关 |
| garena apk bluestacks | 近音回退/无关 |
| garena apk codm | 近音回退/无关 |
| garena apk download | 近音回退/无关 |
| garena apk download 2026 | 近音回退/无关 |
| garena apk for android | 近音回退/无关 |
| garena apk ios | 近音回退/无关 |
| garena apk latest version | 近音回退/无关 |
| garena apk latest version 2026 | 近音回退/无关 |
| garena apk mod | 近音回退/无关 |
| garena apk new version | 近音回退/无关 |
| garena apk old version | 近音回退/无关 |
| garena apkpure | 近音回退/无关 |
| ge aerospace | 近音回退/无关 |
| ge money maker | 近音回退/无关 |
| ge price drops | 近音回退/无关 |
| ge price voidwaker | 近音回退/无关 |
| gear 2 release date one piece | 近音回退/无关 |
| gear 2 tutorial | 近音回退/无关 |
| gear 3 unlock | 近音回退/无关 |
| gear 4 unlocked | 近音回退/无关 |
| gear 5 ps5 | 近音回退/无关 |
| gear anime character | 近音回退/无关 |
| gear characters | 近音回退/无关 |
| gear date | 近音回退/无关 |
| gear demo | 近音回退/无关 |
| gear demonology | 近音回退/无关 |
| gear engine | 近音回退/无关 |
| gear engine gear remocon | 近音回退/无关 |
| gear engine oil | 近音回退/无关 |
| gear engine stand | 近音回退/无关 |
| gear engineer jobs | 近音回退/无关 |
| gear engineering | 近音回退/无关 |
| gear engineering drawing | 近音回退/无关 |
| gear engineering near me | 近音回退/无关 |
| gear for free | 近音回退/无关 |
| gear game engine | 近音回退/无关 |
| gear game size | 近音回退/无关 |
| gear game tutorial | 近音回退/无关 |
| gear googol wiki | 近音回退/无关 |
| gear guide | 近音回退/无关 |
| gear guide 10.2 | 近音回退/无关 |
| gear guide pirate101 | 近音回退/无关 |
| gear guide w101 | 近音回退/无关 |
| gear guide w101 reddit | 近音回退/无关 |
| gear guide wizard101 | 近音回退/无关 |
| gear how to make | 近音回退/无关 |
| gear key | 近音回退/无关 |
| gear keycap | 近音回退/无关 |
| gear layout photos | 近音回退/无关 |
| gear mobile | 近音回退/无关 |
| gear mobile cover | 近音回退/无关 |
| gear mobile download | 近音回退/无关 |
| gear mobile game | 近音回退/无关 |
| gear mods | 近音回退/无关 |
| gear mods avatar frontiers of pandora | 近音回退/无关 |
| gear mods division 2 | 近音回退/无关 |
| gear mods minecraft | 近音回退/无关 |
| gear page best looper | 近音回退/无关 |
| gear price | 近音回退/无关 |
| gear price for bike | 近音回退/无关 |
| gear price for cycle | 近音回退/无关 |
| gear price in bangladesh | 近音回退/无关 |
| gear price in bd | 近音回退/无关 |
| gear price in kenya | 近音回退/无关 |
| gear price in nepal | 近音回退/无关 |
| gear price in pakistan | 近音回退/无关 |
| gear price philippines | 近音回退/无关 |
| gear progression guide w101 | 近音回退/无关 |
| gear protocol price | 近音回退/无关 |
| gear protocol price prediction | 近音回退/无关 |
| gear ps5 | 近音回退/无关 |
| gear ratio wikipedia | 近音回退/无关 |
| gear reboot | 近音回退/无关 |
| gear reddit | 近音回退/无关 |
| gear release | 近音回退/无关 |
| gear release date | 近音回退/无关 |
| gear roblox | 近音回退/无关 |
| gear score | 近音回退/无关 |
| gear score hypixel skyblock | 近音回退/无关 |
| gear score skyblock | 近音回退/无关 |
| gear size calculator | 近音回退/无关 |
| gear size chart | 近音回退/无关 |
| gear size comparison | 近音回退/无关 |
| gear size meaning | 近音回退/无关 |
| gear size on bike | 近音回退/无关 |
| gear size ratio | 近音回退/无关 |
| gear size ratio calculator | 近音回退/无关 |
| gear size vs speed | 近音回退/无关 |
| gear sizes | 近音回退/无关 |
| gear sizes in car | 近音回退/无关 |
| gear sizes vex | 近音回退/无关 |
| gear steam | 近音回退/无关 |
| gear steam locomotive | 近音回退/无关 |
| gear steamer | 近音回退/无关 |
| gear steamer castlevania | 近音回退/无关 |
| gear steampunk | 近音回退/无关 |
| gear tier list | 近音回退/无关 |
| gear tier list archero | 近音回退/无关 |
| gear tier list for honor | 近音回退/无关 |
| gear tier list survivor.io | 近音回退/无关 |
| gear tutorial | 近音回退/无关 |
| gear unlock | 近音回退/无关 |
| gear update | 近音回退/无关 |
| gear update available | 近音回退/无关 |
| gear update bug | 近音回退/无关 |
| gear update not working | 近音回退/无关 |
| gear update not working wow | 近音回退/无关 |
| gear update or not | 近音回退/无关 |
| gear vs skill | 近音回退/无关 |
| gear wiki | 近音回退/无关 |
| gear wiktionary | 近音回退/无关 |
| gear xbox | 近音回退/无关 |
| geardemon | 近音回退/无关 |
| geardo reddit | 近音回退/无关 |
| geardown mod teardown | 近音回退/无关 |
| gearend | 近音回退/无关 |
| gearing guide w101 | 近音回退/无关 |
| gearmo character | 近音回退/无关 |
| gearmo downloads | 近音回退/无关 |
| gearo reviews | 近音回退/无关 |
| gearoid apk | 近音回退/无关 |
| gearotaku reddit | 近音回退/无关 |
| gearotic tutorial | 近音回退/无关 |
| gearous howl | 近音回退/无关 |
| gearroster | 近音回退/无关 |
| gears 5 ps5 gameplay | 近音回退/无关 |
| gears e date | 近音回退/无关 |
| gears multiplayer | 近音回退/无关 |
| gears multiplayer campaign | 近音回退/无关 |
| gears multiplayer reddit | 近音回退/无关 |
| gears of day release date | 近音回退/无关 |
| gears release order | 近音回退/无关 |
| gears steam deck | 近音回退/无关 |
| gears tips | 近音回退/无关 |
| gearskio | 近音回退/无关 |
| gearsoftware | 近音回退/无关 |
| gearup best settings | 近音回退/无关 |
| gearup booster how to use | 近音回退/无关 |
| gearup download | 近音回退/无关 |
| gearup free fire | 近音回退/无关 |
| gearup free trial | 近音回退/无关 |
| gearup ps5 | 近音回退/无关 |
| gearup tutor com | 近音回退/无关 |
| gearup tutorial | 近音回退/无关 |
| gearworks steam | 近音回退/无关 |
| gearx reddit | 近音回退/无关 |
| geero gacha | 近音回退/无关 |
| geico mobile car | 近音回退/无关 |
| geico mobile com | 近音回退/无关 |
| geico mobile phone | 近音回退/无关 |
| geico mobile support | 近音回退/无关 |
| geico mobile tracking | 近音回退/无关 |
| geico money order | 近音回退/无关 |
| geico moneygram | 近音回退/无关 |
| geo demon | 近音回退/无关 |
| geo keyboards | 近音回退/无关 |
| geo tips geoguessr | 近音回退/无关 |
| geoguessr multiplayer game modes | 近音回退/无关 |
| geoguessr multiplayer modes | 近音回退/无关 |
| geoguessr tips 2023 | 近音回退/无关 |
| geoguessr tips reddit | 近音回退/无关 |
| geoguessr tips tricks | 近音回退/无关 |
| geometry dash best layout levels | 近音回退/无关 |
| georders | 近音回退/无关 |
| gero ウィキ | 近音回退/无关 |
| geronimo steam engine | 近音回退/无关 |
| get free gear | 近音回退/无关 |
| goe date | 近音回退/无关 |
| how to gear | 近音回退/无关 |
| money gear 1 | 近音回退/无关 |
| money gear meaning | 近音回退/无关 |
| when was 24k magic released | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/geareo.json`（机器可读，含跨次增量和每条词的来源）。
