# MycoRelic — Google Suggest 关键词

> 采集日期: 2026-12-01 | 原始建议: 159 | 去重: 110 | 有效词条数: 19 | 独立词数: 19（近重复变体 0） | 噪声率: 82.7% | 品牌锚定率: 17.3%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（33 次请求，失败 0；locale=en，锚定词 `MycoRelic`，--resolve suggestqueries.google.com:443:172.253.158.101）
> 别名: — | 品类: rpg

> ⚠️ 独立词数 19 < 20（有效词条数 19）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `MycoRelic` | 200 | 15 |
| 品牌+game | `MycoRelic game` | 200 | 4 |
| 后缀:release date | `MycoRelic release date` | 200 | 4 |
| 后缀:codes | `MycoRelic codes` | 200 | 5 |
| 后缀:tier list | `MycoRelic tier list` | 200 | 4 |
| 后缀:best build | `MycoRelic best build` | 200 | 4 |
| 后缀:classes | `MycoRelic classes` | 200 | 4 |
| 后缀:boss | `MycoRelic boss` | 200 | 5 |
| 后缀:wiki | `MycoRelic wiki` | 200 | 4 |
| 后缀:beginner guide | `MycoRelic beginner guide` | 200 | 5 |
| 后缀:map | `MycoRelic map` | 200 | 5 |
| 后缀:items | `MycoRelic items` | 200 | 5 |
| 后缀:characters | `MycoRelic characters` | 200 | 4 |
| 后缀:multiplayer | `MycoRelic multiplayer` | 200 | 5 |
| 后缀:demo | `MycoRelic demo` | 200 | 3 |
| 后缀:price | `MycoRelic price` | 200 | 4 |
| 后缀:update | `MycoRelic update` | 200 | 5 |
| 后缀:reddit | `MycoRelic reddit` | 200 | 4 |
| 探针:steam | `MycoRelic steam` | 200 | 5 |
| 探针:ps5 | `MycoRelic ps5` | 200 | 5 |
| 探针:skills | `MycoRelic skills` | 200 | 5 |
| 二阶:bosses | `MycoRelic bosses` | 200 | 4 |
| 二阶:builds | `MycoRelic builds` | 200 | 3 |
| 二阶:discord | `MycoRelic discord` | 200 | 5 |
| 二阶:fast | `MycoRelic fast` | 200 | 4 |
| 二阶:final | `MycoRelic final` | 200 | 5 |
| 二阶:gameplay | `MycoRelic gameplay` | 200 | 4 |
| 二阶:progression | `MycoRelic progression` | 200 | 5 |
| 二阶:review | `MycoRelic review` | 200 | 5 |
| 二阶:weapons | `MycoRelic weapons` | 200 | 4 |
| 二阶:deck | `MycoRelic deck` | 200 | 6 |
| 二阶:key | `MycoRelic key` | 200 | 5 |
| 二阶:many | `MycoRelic many` | 200 | 5 |

## 有效关键词（19 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Boss/Characters（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic bosses | google_suggest:后缀:boss<br>google_suggest:裸词 | 4 核心机制/Boss |  |
| mycorelic final boss | google_suggest:二阶:final<br>google_suggest:后缀:boss<br>google_suggest:裸词 | 4 核心机制/Boss |  |

### Build/Class（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic builds | google_suggest:裸词 | 4 核心机制/Boss |  |

### Weapons/Gear（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic weapons | google_suggest:裸词 | 待定 |  |

### Maps（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic map | google_suggest:裸词 | 4 核心机制/Boss |  |

### How-to（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic how many players | google_suggest:二阶:many<br>google_suggest:裸词 | 待定 |  |
| mycorelic where to go | google_suggest:裸词 | 待定 |  |

### Info/发售平台（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic demo | google_suggest:二阶:deck<br>google_suggest:二阶:discord<br>google_suggest:二阶:gameplay<br>google_suggest:品牌+game | 5 FAQ |  |
| mycorelic ps5 | google_suggest:裸词 | 5 FAQ |  |
| mycorelic review | google_suggest:裸词 | 5 FAQ |  |
| mycorelic steam | google_suggest:裸词 | 5 FAQ |  |
| mycorelic steam deck | google_suggest:二阶:deck<br>google_suggest:探针:steam | 5 FAQ |  |
| mycorelic steam key | google_suggest:探针:steam<br>google_suggest:裸词 | 5 FAQ |  |

### Other（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| mycorelic | google_suggest:二阶:bosses<br>google_suggest:二阶:builds<br>google_suggest:二阶:deck<br>google_suggest:二阶:discord<br>google_suggest:二阶:fast<br>google_suggest:二阶:final<br>google_suggest:二阶:gameplay<br>google_suggest:二阶:key<br>google_suggest:二阶:many<br>google_suggest:二阶:review<br>google_suggest:二阶:weapons<br>google_suggest:后缀:beginner guide<br>google_suggest:后缀:best build<br>google_suggest:后缀:boss<br>google_suggest:后缀:characters<br>google_suggest:后缀:classes<br>google_suggest:后缀:codes<br>google_suggest:后缀:demo<br>google_suggest:后缀:items<br>google_suggest:后缀:map<br>google_suggest:后缀:price<br>google_suggest:后缀:reddit<br>google_suggest:后缀:release date<br>google_suggest:后缀:tier list<br>google_suggest:后缀:update<br>google_suggest:后缀:wiki<br>google_suggest:品牌+game<br>google_suggest:探针:skills<br>google_suggest:探针:steam | 待定 |  |
| mycorelic discord | google_suggest:裸词 | 待定 |  |
| mycorelic fast travel | google_suggest:二阶:fast<br>google_suggest:裸词 | 待定 |  |
| mycorelic game | google_suggest:二阶:gameplay<br>google_suggest:后缀:multiplayer<br>google_suggest:裸词 | 待定 |  |
| mycorelic gameplay | google_suggest:后缀:multiplayer<br>google_suggest:品牌+game | 待定 |  |
| mycorelic progression | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| best core build | 近音回退/无关 |
| best core builders | 近音回退/无关 |
| boss cor | 近音回退/无关 |
| boss cores | 近音回退/无关 |
| core boss fight | 近音回退/无关 |
| core bosses | 近音回退/无关 |
| core characters | 近音回退/无关 |
| core characters meaning | 近音回退/无关 |
| core classes collin | 近音回退/无关 |
| core deck mtg | 近音回退/无关 |
| core items | 近音回退/无关 |
| core keeper bosses malugaz the corrupted | 近音回退/无关 |
| core mycelia | 近音回退/无关 |
| core mycelia blend | 近音回退/无关 |
| core progression exercises | 近音回退/无关 |
| core progression music | 近音回退/无关 |
| core progression pdf | 近音回退/无关 |
| core release me | 近音回退/无关 |
| core release schedule | 近音回退/无关 |
| core skills of mi | 近音回退/无关 |
| core tier list | 近音回退/无关 |
| core weapons | 近音回退/无关 |
| corecell price | 近音回退/无关 |
| corecore discord | 近音回退/无关 |
| corecore discord server | 近音回退/无关 |
| coreelec update folder | 近音回退/无关 |
| corekeeper ps5 reddit | 近音回退/无关 |
| corekey | 近音回退/无关 |
| corelife map | 近音回退/无关 |
| corelife price | 近音回退/无关 |
| corey mylchreest upcoming | 近音回退/无关 |
| corr codes | 近音回退/无关 |
| correct progression | 近音回退/无关 |
| deck core | 近音回退/无关 |
| glitchcore discord | 近音回退/无关 |
| key to my core | 近音回退/无关 |
| mapcore maps | 近音回退/无关 |
| multiplay core | 近音回退/无关 |
| multiplayer core keeper | 近音回退/无关 |
| multiplayer core mod | 近音回退/无关 |
| my build core | 近音回退/无关 |
| my character collection | 近音回退/无关 |
| my core book | 近音回退/无关 |
| my core classes | 近音回退/无关 |
| my core competencies | 近音回退/无关 |
| my core competencies essay | 近音回退/无关 |
| my core financials | 近音回退/无关 |
| my core strategy | 近音回退/无关 |
| my core training | 近音回退/无关 |
| my corel ff7 | 近音回退/无关 |
| my corel ff7 rebirth | 近音回退/无关 |
| my demon core | 近音回退/无关 |
| my ps5 collection | 近音回退/无关 |
| my ps5 collection 2024 | 近音回退/无关 |
| my ps5 controller collection | 近音回退/无关 |
| my ps5 game collection 2023 | 近音回退/无关 |
| my tier list com | 近音回退/无关 |
| my weapon collection | 近音回退/无关 |
| mycelia deck building | 近音回退/无关 |
| mycelia gameplay | 近音回退/无关 |
| mycelial warp core | 近音回退/无关 |
| mycelium core keeper | 近音回退/无关 |
| mycelium steam | 近音回退/无关 |
| mycolic acid fast | 近音回退/无关 |
| mycolic acid wiki | 近音回退/无关 |
| mycopryl reddit | 近音回退/无关 |
| mycore business | 近音回退/无关 |
| mycore first | 近音回退/无关 |
| mycore remediation | 近音回退/无关 |
| mycore reviews | 近音回退/无关 |
| mycore tle | 近音回退/无关 |
| mycore4 | 近音回退/无关 |
| mycorefirst | 近音回退/无关 |
| mycorefirst com getting started | 近音回退/无关 |
| mycorefloor | 近音回退/无关 |
| mycorelife com | 近音回退/无关 |
| mycoremke | 近音回退/无关 |
| mycoremy | 近音回退/无关 |
| mycoreos | 近音回退/无关 |
| mycorepel | 近音回退/无关 |
| mycorestudios | 近音回退/无关 |
| mycorrhiza steam | 近音回退/无关 |
| mycorrhizae game | 近音回退/无关 |
| mycorrhizae reddit | 近音回退/无关 |
| mycorrhizae wiki | 近音回退/无关 |
| mycorrhizal map | 近音回退/无关 |
| mycorrhizal reddit | 近音回退/无关 |
| mycorrhizal vs mycelium | 近音回退/无关 |
| mycorrhizal wiki | 近音回退/无关 |
| myocore reviews | 近音回退/无关 |
| progression core | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/mycorelic.json`（机器可读，含跨次增量和每条词的来源）。
