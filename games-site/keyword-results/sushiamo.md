# Sushiamo — Google Suggest 关键词

> 采集日期: 2026-12-04 | 原始建议: 164 | 去重: 155 | 有效词条数: 16 | 独立词数: 16（近重复变体 0） | 噪声率: 89.7% | 品牌锚定率: 10.3%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（31 次请求，失败 0；locale=en，锚定词 `Sushiamo`，--resolve suggestqueries.google.com:443:142.251.10.113）
> 别名: — | 品类: roguelite

> ⚠️ 独立词数 16 < 20（有效词条数 16）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `Sushiamo` | 200 | 15 |
| 品牌+game | `Sushiamo game` | 200 | 6 |
| 后缀:release date | `Sushiamo release date` | 200 | 5 |
| 后缀:tier list | `Sushiamo tier list` | 200 | 5 |
| 后缀:best build | `Sushiamo best build` | 200 | 5 |
| 后缀:unlock | `Sushiamo unlock` | 200 | 5 |
| 后缀:guide | `Sushiamo guide` | 200 | 5 |
| 后缀:boss | `Sushiamo boss` | 200 | 15 |
| 后缀:wiki | `Sushiamo wiki` | 200 | 5 |
| 后缀:beginner guide | `Sushiamo beginner guide` | 200 | 4 |
| 后缀:items | `Sushiamo items` | 200 | 5 |
| 后缀:characters | `Sushiamo characters` | 200 | 4 |
| 后缀:demo | `Sushiamo demo` | 200 | 4 |
| 后缀:price | `Sushiamo price` | 200 | 4 |
| 后缀:update | `Sushiamo update` | 200 | 3 |
| 后缀:reddit | `Sushiamo reddit` | 200 | 4 |
| 后缀:meta | `Sushiamo meta` | 200 | 5 |
| 后缀:secrets | `Sushiamo secrets` | 200 | 5 |
| 探针:steam | `Sushiamo steam` | 200 | 6 |
| 探针:ps5 | `Sushiamo ps5` | 200 | 5 |
| 探针:skills | `Sushiamo skills` | 200 | 4 |
| 二阶:ingredients | `Sushiamo ingredients` | 200 | 7 |
| 二阶:review | `Sushiamo review` | 200 | 6 |
| 二阶:discord | `Sushiamo discord` | 200 | 5 |
| 二阶:lettuce | `Sushiamo lettuce` | 200 | 4 |
| 二阶:mobile | `Sushiamo mobile` | 200 | 4 |
| 二阶:strategy | `Sushiamo strategy` | 200 | 3 |
| 二阶:switch | `Sushiamo switch` | 200 | 3 |
| 二阶:unlocks | `Sushiamo unlocks` | 200 | 5 |
| 二阶:deck | `Sushiamo deck` | 200 | 5 |
| 二阶:list | `Sushiamo list` | 200 | 3 |

## 有效关键词（16 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### How-to（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| sushiamo unlocks | google_suggest:后缀:unlock | 4 核心机制/Boss |  |

### Info/发售平台（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| sushiamo game review | google_suggest:二阶:review<br>google_suggest:品牌+game | 5 FAQ |  |
| sushiamo reddit | google_suggest:裸词 | 待定 |  |
| sushiamo review | google_suggest:裸词 | 5 FAQ |  |
| sushiamo steam | google_suggest:裸词 | 5 FAQ |  |
| sushiamo steam deck | google_suggest:探针:steam<br>google_suggest:裸词 | 5 FAQ |  |
| sushiamo switch | google_suggest:裸词 | 5 FAQ |  |

### Other（9）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| sushiamo ai | google_suggest:裸词 | 待定 |  |
| sushiamo all ingredients | google_suggest:二阶:ingredients | 待定 |  |
| sushiamo discord | google_suggest:裸词 | 待定 |  |
| sushiamo game | google_suggest:裸词 | 待定 |  |
| sushiamo ingredients | google_suggest:裸词 | 待定 |  |
| sushiamo ingredients list | google_suggest:二阶:ingredients<br>google_suggest:裸词 | 待定 |  |
| sushiamo lettuce | google_suggest:裸词 | 待定 |  |
| sushiamo mobile | google_suggest:裸词 | 待定 |  |
| sushiamo strategy | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| best sumo build asura | 近音回退/无关 |
| best susano build arena | 近音回退/无关 |
| best susano build smite | 近音回退/无关 |
| best susano build smite 2 | 近音回退/无关 |
| demos sushi | 近音回退/无关 |
| osushi wiki | 近音回退/无关 |
| samurai best build ghost of tsushima | 近音回退/无关 |
| sashimi lettuce wrap | 近音回退/无关 |
| secrets akumal sushi | 近音回退/无关 |
| secrets of sushi | 近音回退/无关 |
| secrets of sushi website | 近音回退/无关 |
| shimogamo reddit | 近音回退/无关 |
| skills of a sushi chef | 近音回退/无关 |
| strategy sushi go | 近音回退/无关 |
| sujimon achievement | 近音回退/无关 |
| sujimon unlock | 近音回退/无关 |
| sumo deck | 近音回退/无关 |
| sumo deck yugioh | 近音回退/无关 |
| sumo japan wikipedia | 近音回退/无关 |
| sumo prices menu | 近音回退/无关 |
| sumo ps5 | 近音回退/无关 |
| sumo sushi ingredients | 近音回退/无关 |
| sumo sushi wiki | 近音回退/无关 |
| sumo sushi wikipedia | 近音回退/无关 |
| sumo tier list | 近音回退/无关 |
| sumo wikipedia | 近音回退/无关 |
| sumoandsushi review | 近音回退/无关 |
| susano release date | 近音回退/无关 |
| susano skills | 近音回退/无关 |
| suschoya discord | 近音回退/无关 |
| sush unlock all the outfits | 近音回退/无关 |
| sush update | 近音回退/无关 |
| susharma | 近音回退/无关 |
| susharma mahabharata | 近音回退/无关 |
| sushi amamoto reddit | 近音回退/无关 |
| sushi amamoto review | 近音回退/无关 |
| sushi amas | 近音回退/无关 |
| sushi amount of protein | 近音回退/无关 |
| sushi anime characters | 近音回退/无关 |
| sushi beginner eating | 近音回退/无关 |
| sushi beginner guide | 近音回退/无关 |
| sushi beginner set | 近音回退/无关 |
| sushi beginners book | 近音回退/无关 |
| sushi boss | 近音回退/无关 |
| sushi boss calories | 近音回退/无关 |
| sushi boss cherry hill | 近音回退/无关 |
| sushi boss cherry hill nj | 近音回退/无关 |
| sushi boss hours | 近音回退/无关 |
| sushi boss indianapolis | 近音回退/无关 |
| sushi boss menu | 近音回退/无关 |
| sushi boss photos | 近音回退/无关 |
| sushi boss purdue | 近音回退/无关 |
| sushi boss reviews | 近音回退/无关 |
| sushi boss south hall | 近音回退/无关 |
| sushi boss wright state | 近音回退/无关 |
| sushi bossier city | 近音回退/无关 |
| sushi bosso | 近音回退/无关 |
| sushi bosso newbury | 近音回退/无关 |
| sushi character names | 近音回退/无关 |
| sushi characters japanese | 近音回退/无关 |
| sushi damo reddit | 近音回退/无关 |
| sushi deck | 近音回退/无关 |
| sushi deck master duel | 近音回退/无关 |
| sushi deck profile | 近音回退/无关 |
| sushi discord | 近音回退/无关 |
| sushi discord bot | 近音回退/无关 |
| sushi discord emoji | 近音回退/无关 |
| sushi discord server | 近音回退/无关 |
| sushi dmo | 近音回退/无关 |
| sushi game app | 近音回退/无关 |
| sushi game free | 近音回退/无关 |
| sushi game go | 近音回退/无关 |
| sushi game online | 近音回退/无关 |
| sushi go strategy guide | 近音回退/无关 |
| sushi go strategy reddit | 近音回退/无关 |
| sushi guide for beginners | 近音回退/无关 |
| sushi guide japan | 近音回退/无关 |
| sushi guide los angeles | 近音回退/无关 |
| sushi guide omakase | 近音回退/无关 |
| sushi guides | 近音回退/无关 |
| sushi ingredients salmon | 近音回退/无关 |
| sushi ingredients sauce | 近音回退/无关 |
| sushi items acnh | 近音回退/无关 |
| sushi items in japanese | 近音回退/无关 |
| sushi items list | 近音回退/无关 |
| sushi items names | 近音回退/无关 |
| sushi items needed | 近音回退/无关 |
| sushi lettuce | 近音回退/无关 |
| sushi lettuce roll | 近音回退/无关 |
| sushi lettuce wrap | 近音回退/无关 |
| sushi list | 近音回退/无关 |
| sushi list names | 近音回退/无关 |
| sushi meta | 近音回退/无关 |
| sushi metal | 近音回退/无关 |
| sushi mobile al | 近音回退/无关 |
| sushi mobile alabama | 近音回退/无关 |
| sushi mobile game | 近音回退/无关 |
| sushi monster democracy | 近音回退/无关 |
| sushi pack release date | 近音回退/无关 |
| sushi price average | 近音回退/无关 |
| sushi prime price | 近音回退/无关 |
| sushi ps3 | 近音回退/无关 |
| sushi ps4 | 近音回退/无关 |
| sushi ps5 | 近音回退/无关 |
| sushi ps5 game | 近音回退/无关 |
| sushi release date | 近音回退/无关 |
| sushi review sample | 近音回退/无关 |
| sushi roll lists | 近音回退/无关 |
| sushi roll tier list | 近音回退/无关 |
| sushi sam reddit | 近音回退/无关 |
| sushi secrets book | 近音回退/无关 |
| sushi secrets reviews | 近音回退/无关 |
| sushi skills | 近音回退/无关 |
| sushi skills institute | 近音回退/无关 |
| sushi steam | 近音回退/无关 |
| sushi steam game | 近音回退/无关 |
| sushi steam rice | 近音回退/无关 |
| sushi steamtown | 近音回退/无关 |
| sushi steamtown mall | 近音回退/无关 |
| sushi sumo characters | 近音回退/无关 |
| sushi sumo game | 近音回退/无关 |
| sushi switch | 近音回退/无关 |
| sushi switch games | 近音回退/无关 |
| sushi switch mousepad | 近音回退/无关 |
| sushi the demon | 近音回退/无关 |
| sushi tier list | 近音回退/无关 |
| sushi tier list maker | 近音回退/无关 |
| sushi tier list reddit | 近音回退/无关 |
| sushi unlock all eyewear | 近音回退/无关 |
| sushi unlocked | 近音回退/无关 |
| sushi updates | 近音回退/无关 |
| sushimesuga | 近音回退/无关 |
| sushimobile | 近音回退/无关 |
| sushimon price | 近音回退/无关 |
| sushimos | 近音回退/无关 |
| sushimotto | 近音回退/无关 |
| sushimova | 近音回退/无关 |
| sushisamba reviews vegas | 近音回退/无关 |
| yamaimo sushi ingredients | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/sushiamo.json`（机器可读，含跨次增量和每条词的来源）。
