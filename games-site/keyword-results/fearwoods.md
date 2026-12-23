# Fearwoods — Google Suggest 关键词

> 采集日期: 2026-12-23 | 原始建议: 168 | 去重: 140 | 有效词条数: 17 | 独立词数: 17（近重复变体 0） | 噪声率: 87.9% | 品牌锚定率: 12.1%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（33 次请求，失败 0；locale=en，锚定词 `Fearwoods`，--resolve suggestqueries.google.com:443:74.125.200.101）
> 别名: — | 品类: coop

> ⚠️ 独立词数 17 < 20（有效词条数 17）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Fearwoods` | 200 | 15 |
| 品牌+game | `Fearwoods game` | 200 | 5 |
| 后缀:release date | `Fearwoods release date` | 200 | 5 |
| 后缀:how to play with friends | `Fearwoods how to play with friends` | 200 | 5 |
| 后缀:crossplay | `Fearwoods crossplay` | 200 | 4 |
| 后缀:codes | `Fearwoods codes` | 200 | 4 |
| 后缀:guide | `Fearwoods guide` | 200 | 5 |
| 后缀:boss | `Fearwoods boss` | 200 | 5 |
| 后缀:wiki | `Fearwoods wiki` | 200 | 5 |
| 后缀:beginner guide | `Fearwoods beginner guide` | 200 | 4 |
| 后缀:solo | `Fearwoods solo` | 200 | 5 |
| 后缀:multiplayer | `Fearwoods multiplayer` | 200 | 5 |
| 后缀:demo | `Fearwoods demo` | 200 | 4 |
| 后缀:price | `Fearwoods price` | 200 | 5 |
| 后缀:update | `Fearwoods update` | 200 | 5 |
| 后缀:reddit | `Fearwoods reddit` | 200 | 4 |
| 后缀:mods | `Fearwoods mods` | 200 | 5 |
| 后缀:best class | `Fearwoods best class` | 200 | 5 |
| 探针:steam | `Fearwoods steam` | 200 | 5 |
| 探针:ps5 | `Fearwoods ps5` | 200 | 5 |
| 探针:characters | `Fearwoods characters` | 200 | 4 |
| 探针:skills | `Fearwoods skills` | 200 | 3 |
| 二阶:online | `Fearwoods online` | 200 | 6 |
| 二阶:gameplay | `Fearwoods gameplay` | 200 | 5 |
| 二阶:logo | `Fearwoods logo` | 200 | 3 |
| 二阶:release | `Fearwoods release` | 200 | 6 |
| 二阶:xbox | `Fearwoods xbox` | 200 | 5 |
| 二阶:кооп | `Fearwoods кооп` | 200 | 6 |
| 二阶:date | `Fearwoods date` | 200 | 5 |
| 二阶:horror | `Fearwoods horror` | 200 | 4 |
| 二阶:many | `Fearwoods many` | 200 | 6 |
| 二阶:players | `Fearwoods players` | 200 | 5 |
| 二阶:survival | `Fearwoods survival` | 200 | 5 |

## 有效关键词（17 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### How-to（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fearwoods how many players | google_suggest:二阶:many<br>google_suggest:二阶:players<br>google_suggest:裸词 | 待定 |  |

### Co-op/Multiplayer（4）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fearwoods crossplay | google_suggest:裸词 | 5 FAQ |  |
| fearwoods multiplayer | google_suggest:裸词 | 5 FAQ |  |
| fearwoods online co op | google_suggest:二阶:online<br>google_suggest:裸词 | 待定 |  |
| fearwoods online co op demo | google_suggest:二阶:online | 5 FAQ |  |

### Info/发售平台（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fearwoods demo | google_suggest:裸词 | 5 FAQ |  |
| fearwoods price | google_suggest:裸词 | 5 FAQ |  |
| fearwoods ps5 | google_suggest:裸词 | 5 FAQ |  |
| fearwoods release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| fearwoods steam | google_suggest:裸词 | 5 FAQ |  |
| fearwoods xbox | google_suggest:裸词 | 5 FAQ |  |

### Other（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| fearwoods game | google_suggest:裸词 | 待定 |  |
| fearwoods gameplay | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| fearwoods logo | google_suggest:裸词 | 待定 |  |
| fearwoods online | google_suggest:裸词 | 待定 |  |
| fearwoods quantos players | google_suggest:二阶:players | 待定 |  |
| fearwoods кооп survival horror | google_suggest:二阶:horror<br>google_suggest:二阶:survival<br>google_suggest:二阶:кооп<br>google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| bosses wood | 近音回退/无关 |
| darkwood fearful | 近音回退/无关 |
| darkwood fearful or poison | 近音回退/无关 |
| demons woods | 近音回退/无关 |
| faewoods curseforge | 近音回退/无关 |
| farwoods game | 近音回退/无关 |
| fear 2 multiplayer maps | 近音回退/无关 |
| fear 3 cross platform | 近音回退/无关 |
| fear 3 crossplay | 近音回退/无关 |
| fear boss drops | 近音回退/无关 |
| fear boss raid | 近音回退/无关 |
| fear characters names | 近音回退/无关 |
| fear codes | 近音回退/无关 |
| fear gameplay part 1 | 近音回退/无关 |
| fear gameplay walkthrough | 近音回退/无关 |
| fear how to play multiplayer | 近音回退/无关 |
| fear lockwood | 近音回退/无关 |
| fear logos | 近音回退/无关 |
| fear multiplayer 2023 | 近音回退/无关 |
| fear multiplayer coop | 近音回退/无关 |
| fear multiplayer maps | 近音回退/无关 |
| fear multiplayer reddit | 近音回退/无关 |
| fear nightfall beginners guide | 近音回退/无关 |
| fear nightfall how to play with friends | 近音回退/无关 |
| fear of dates | 近音回退/无关 |
| fear of god essentials logo fleece graphic hoodie | 近音回退/无关 |
| fear of god essentials release date fall 2023 | 近音回退/无关 |
| fear of god logo essentials | 近音回退/无关 |
| fear of god online store | 近音回退/无关 |
| fear of god ps5 | 近音回退/无关 |
| fear of god release dates | 近音回退/无关 |
| fear of god wood color | 近音回退/无关 |
| fear of god wood hoodie | 近音回退/无关 |
| fear of god wood pants | 近音回退/无关 |
| fear of god wood sweatpants | 近音回退/无关 |
| fear of mannequins reddit | 近音回退/无关 |
| fear of many words | 近音回退/无关 |
| fear of ps5 | 近音回退/无关 |
| fear of skill | 近音回退/无关 |
| fear of solo camping | 近音回退/无关 |
| fear of solo travel | 近音回退/无关 |
| fear of survival | 近音回退/无关 |
| fear of the dark woods | 近音回退/无关 |
| fear of the woods haunted house | 近音回退/无关 |
| fear of the woods mcdonough | 近音回退/无关 |
| fear of the woods name | 近音回退/无关 |
| fear of the woods phobia | 近音回退/无关 |
| fear of the woods stockbridge ga | 近音回退/无关 |
| fear of the woods the beginning | 近音回退/无关 |
| fear of the woods trailer | 近音回退/无关 |
| fear of wolves game | 近音回退/无关 |
| fear of woods name | 近音回退/无关 |
| fear players | 近音回退/无关 |
| fear ps5 game | 近音回退/无关 |
| fear ps5 gameplay | 近音回退/无关 |
| fear ps5 reddit | 近音回退/无关 |
| fear solo | 近音回退/无关 |
| fear steam sale | 近音回退/无关 |
| fear steam workshop | 近音回退/无关 |
| fear survival event | 近音回退/无关 |
| fear the walking dead characters from the walking dead | 近音回退/无关 |
| fear the walking dead online free season 2 | 近音回退/无关 |
| fear the walking dead reddit season 2 | 近音回退/无关 |
| fear the walking dead release date season 9 | 近音回退/无关 |
| fear the wolves gameplay | 近音回退/无关 |
| fear the wolves player count | 近音回退/无关 |
| fear the wolves steam charts | 近音回退/无关 |
| fear the woods 2024 | 近音回退/无关 |
| fear the woods mcdonough ga | 近音回退/无关 |
| fear the woods reddit | 近音回退/无关 |
| fear the woods season 2 | 近音回退/无关 |
| fear the woods season 4 release date | 近音回退/无关 |
| fear the woods website | 近音回退/无关 |
| fear the woods where to watch | 近音回退/无关 |
| fear updates | 近音回退/无关 |
| fear ward guide sod | 近音回退/无关 |
| fear wikipedia 2023 | 近音回退/无关 |
| fear wolf character | 近音回退/无关 |
| fear woods | 近音回退/无关 |
| fear woods scene | 近音回退/无关 |
| fear world wiki | 近音回退/无关 |
| fear xbox series | 近音回退/无关 |
| fear xbox series s | 近音回退/无关 |
| fear xbox series x | 近音回退/无关 |
| fear xbox series x reddit | 近音回退/无关 |
| fear xbox x | 近音回退/无关 |
| feared reddit | 近音回退/无关 |
| fearful avoidant dating timeline | 近音回退/无关 |
| fearful avoidant survival mode | 近音回退/无关 |
| fearful avoidants dating reddit | 近音回退/无关 |
| fearful darkwood | 近音回退/无关 |
| fearful mod | 近音回退/无关 |
| fearful modpack | 近音回退/无关 |
| fearless survival | 近音回退/无关 |
| fearow 1st edition price | 近音回退/无关 |
| fearow best build | 近音回退/无关 |
| fearow best charged attack | 近音回退/无关 |
| fearow best evs | 近音回退/无关 |
| fearow best moveset gen 2 | 近音回退/无关 |
| fearow pokemon price | 近音回退/无关 |
| fearow price | 近音回退/无关 |
| fearow promo | 近音回退/无关 |
| fearow solo run | 近音回退/无关 |
| fearow soulsilver | 近音回退/无关 |
| fearow wiki | 近音回退/无关 |
| fearow wikidex | 近音回退/无关 |
| fearow worth | 近音回退/无关 |
| fears to fathom crossplay | 近音回退/无关 |
| fears to fathom how to play with friends | 近音回退/无关 |
| fears to fathom woodbury getaway board games | 近音回退/无关 |
| fears to fathom woodbury getaway steam charts | 近音回退/无关 |
| fearsome boss | 近音回退/无关 |
| fearsome foursome players names | 近音回退/无关 |
| fearthewoods com | 近音回退/无关 |
| fearward classic wow | 近音回退/无关 |
| fearworld monroe ct | 近音回退/无关 |
| fearws10 | 近音回退/无关 |
| fearws10 roblox | 近音回退/无关 |
| featherwood release date | 近音回退/无关 |
| fernwood character | 近音回退/无关 |
| fernwood forest boss | 近音回退/无关 |
| forewarned crossplay | 近音回退/无关 |
| reddit worst fears | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/fearwoods.json`（机器可读，含跨次增量和每条词的来源）。
