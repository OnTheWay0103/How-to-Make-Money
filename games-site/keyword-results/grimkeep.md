# GrimKeep — Google Suggest 关键词

> 采集日期: 2026-12-03 | 原始建议: 133 | 去重: 97 | 有效词条数: 14 | 独立词数: 14（近重复变体 0） | 噪声率: 85.6% | 品牌锚定率: 14.4%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（29 次请求，失败 0；locale=en，锚定词 `GrimKeep`，--resolve suggestqueries.google.com:443:142.251.10.102）
> 别名: — | 品类: roguelite

> ⚠️ 独立词数 14 < 20（有效词条数 14）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `GrimKeep` | 200 | 15 |
| 品牌+game | `GrimKeep game` | 200 | 3 |
| 后缀:release date | `GrimKeep release date` | 200 | 5 |
| 后缀:tier list | `GrimKeep tier list` | 200 | 5 |
| 后缀:best build | `GrimKeep best build` | 200 | 4 |
| 后缀:unlock | `GrimKeep unlock` | 200 | 4 |
| 后缀:guide | `GrimKeep guide` | 200 | 2 |
| 后缀:boss | `GrimKeep boss` | 200 | 5 |
| 后缀:wiki | `GrimKeep wiki` | 200 | 5 |
| 后缀:beginner guide | `GrimKeep beginner guide` | 200 | 4 |
| 后缀:items | `GrimKeep items` | 200 | 2 |
| 后缀:characters | `GrimKeep characters` | 200 | 4 |
| 后缀:demo | `GrimKeep demo` | 200 | 4 |
| 后缀:price | `GrimKeep price` | 200 | 5 |
| 后缀:update | `GrimKeep update` | 200 | 4 |
| 后缀:reddit | `GrimKeep reddit` | 200 | 5 |
| 后缀:meta | `GrimKeep meta` | 200 | 3 |
| 后缀:secrets | `GrimKeep secrets` | 200 | 5 |
| 探针:steam | `GrimKeep steam` | 200 | 4 |
| 探针:ps5 | `GrimKeep ps5` | 200 | 6 |
| 探针:skills | `GrimKeep skills` | 200 | 3 |
| 二阶:release | `GrimKeep release` | 200 | 7 |
| 二阶:cheats | `GrimKeep cheats` | 200 | 4 |
| 二阶:date | `GrimKeep date` | 200 | 4 |
| 二阶:gameplay | `GrimKeep gameplay` | 200 | 3 |
| 二阶:mods | `GrimKeep mods` | 200 | 5 |
| 二阶:review | `GrimKeep review` | 200 | 2 |
| 二阶:unidentified | `GrimKeep unidentified` | 200 | 6 |
| 二阶:scroll | `GrimKeep scroll` | 200 | 5 |

## 有效关键词（14 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Boss/Characters（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| grimkeep characters | google_suggest:裸词 | 4 核心机制/Boss |  |

### Mods（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| grimkeep mods | google_suggest:裸词 | 4 核心机制/Boss |  |

### Info/发售平台（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| grimkeep demo | google_suggest:裸词 | 5 FAQ |  |
| grimkeep ps5 release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:后缀:release date<br>google_suggest:探针:ps5<br>google_suggest:裸词 | 5 FAQ |  |
| grimkeep reddit | google_suggest:裸词 | 待定 |  |
| grimkeep release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| grimkeep review | google_suggest:裸词 | 5 FAQ |  |
| grimkeep steam | google_suggest:裸词 | 5 FAQ |  |

### Other（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| grimkeep | google_suggest:二阶:date<br>google_suggest:二阶:gameplay<br>google_suggest:二阶:mods<br>google_suggest:二阶:release<br>google_suggest:二阶:review<br>google_suggest:二阶:scroll<br>google_suggest:后缀:beginner guide<br>google_suggest:后缀:demo<br>google_suggest:后缀:guide<br>google_suggest:后缀:items<br>google_suggest:后缀:meta<br>google_suggest:后缀:price<br>google_suggest:后缀:reddit<br>google_suggest:后缀:release date<br>google_suggest:后缀:unlock<br>google_suggest:后缀:update<br>google_suggest:后缀:wiki<br>google_suggest:品牌+game<br>google_suggest:探针:skills<br>google_suggest:探针:steam | 待定 |  |
| grimkeep ai | google_suggest:裸词 | 待定 |  |
| grimkeep cheats | google_suggest:裸词 | 待定 |  |
| grimkeep game | google_suggest:裸词 | 待定 |  |
| grimkeep gameplay | google_suggest:品牌+game | 待定 |  |
| grimkeep unidentified scroll | google_suggest:二阶:unidentified<br>google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| best grim build | 近音回退/无关 |
| gremlin tier list | 近音回退/无关 |
| grim bosses | 近音回退/无关 |
| grim characteristic | 近音回退/无关 |
| grim cheats | 近音回退/无关 |
| grim clicker cheat engine | 近音回退/无关 |
| grim clicker cheats | 近音回退/无关 |
| grim core keeper | 近音回退/无关 |
| grim creeper gameplay | 近音回退/无关 |
| grim dating | 近音回退/无关 |
| grim dawn best builds 2023 reddit | 近音回退/无关 |
| grim dawn best retaliation build 2023 | 近音回退/无关 |
| grim dawn keeper unkala | 近音回退/无关 |
| grim dawn ulgrim keepsake | 近音回退/无关 |
| grim dawn unlock oathkeeper | 近音回退/无关 |
| grim dawn update 1.2 release date | 近音回退/无关 |
| grim dawn update 1.2.1 | 近音回退/无关 |
| grim keeper | 近音回退/无关 |
| grim keeper dqm | 近音回退/无关 |
| grim keeper dqm dark prince | 近音回退/无关 |
| grim keeper dqm3 | 近音回退/无关 |
| grim keeper meaning | 近音回退/无关 |
| grim kleaper 2 | 近音回退/无关 |
| grim kleaper reddit | 近音回退/无关 |
| grim kleaper wiki | 近音回退/无关 |
| grim mods | 近音回退/无关 |
| grim price | 近音回退/无关 |
| grim ps5 | 近音回退/无关 |
| grim release date | 近音回退/无关 |
| grim reminders prerelease | 近音回退/无关 |
| grim reminders prerelease kit | 近音回退/无关 |
| grim reminders prerelease pack | 近音回退/无关 |
| grim reminders release date | 近音回退/无关 |
| grim skills | 近音回退/无关 |
| grimcoven characters | 近音回退/无关 |
| grimcoven price | 近音回退/无关 |
| grimcoven reddit | 近音回退/无关 |
| grimcoven review | 近音回退/无关 |
| grimcoven review reddit | 近音回退/无关 |
| grimdark keeper of secrets | 近音回退/无关 |
| grimdark tier list | 近音回退/无关 |
| grime beginner tips | 近音回退/无关 |
| grime beginners guide | 近音回退/无关 |
| grime cheats ps5 | 近音回退/无关 |
| grime steam key | 近音回退/无关 |
| grime unsealer | 近音回退/无关 |
| grimer best moveset pokemon go | 近音回退/无关 |
| grimer pricecharting | 近音回退/无关 |
| grimgrimoire ps5 gameplay | 近音回退/无关 |
| grimgrimoire ps5 review | 近音回退/无关 |
| grimgrimoire ps5 upgrade | 近音回退/无关 |
| grimhook mods | 近音回退/无关 |
| grimkeeper | 近音回退/无关 |
| grimkeeper doors | 近音回退/无关 |
| grimkeeper dreamzzz | 近音回退/无关 |
| grimkeeper instructions | 近音回退/无关 |
| grimkeeper lego | 近音回退/无关 |
| grimkeeper the cage monster | 近音回退/无关 |
| grimlight beginners guide | 近音回退/无关 |
| grimlock tier list | 近音回退/无关 |
| grimm price | 近音回退/无关 |
| grimm secrets | 近音回退/无关 |
| grimm steam key | 近音回退/无关 |
| grimm tier list | 近音回退/无关 |
| grimm umkippen | 近音回退/无关 |
| grimm wiki key | 近音回退/无关 |
| grimmechs tier list | 近音回退/无关 |
| grimmkin reddit | 近音回退/无关 |
| grimoire scrolls | 近音回退/无关 |
| grimpack mod | 近音回退/无关 |
| grimple wiki | 近音回退/无关 |
| grimrock ps5 | 近音回退/无关 |
| grimrock scrolls | 近音回退/无关 |
| keep a secret grymm | 近音回退/无关 |
| keep grimsever | 近音回退/无关 |
| keep scrolling gremlin | 近音回退/无关 |
| keeper unkala | 近音回退/无关 |
| keeperrl unlock greenskins | 近音回退/无关 |
| secret grim | 近音回退/无关 |
| secret keeper grimmauld place | 近音回退/无关 |
| steam grimmykee | 近音回退/无关 |
| upkeep grief protection | 近音回退/无关 |
| what items to keep grim dawn | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/grimkeep.json`（机器可读，含跨次增量和每条词的来源）。
