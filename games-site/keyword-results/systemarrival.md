# System Arrival — Google Suggest 关键词

> 采集日期: 2026-12-05 | 原始建议: 105 | 去重: 85 | 有效词条数: 13 | 独立词数: 13（近重复变体 0） | 噪声率: 84.7% | 品牌锚定率: 15.3%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（32 次请求，失败 0；locale=en，锚定词 `System Arrival`，--resolve suggestqueries.google.com:443:142.251.10.102）
> 别名: — | 品类: shooter

> ⚠️ 独立词数 13 < 20（有效词条数 13）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `System Arrival` | 200 | 15 |
| 品牌+game | `System Arrival game` | 200 | 4 |
| 后缀:release date | `System Arrival release date` | 200 | 0 |
| 后缀:mods | `System Arrival mods` | 200 | 5 |
| 后缀:weapons | `System Arrival weapons` | 200 | 0 |
| 后缀:maps | `System Arrival maps` | 200 | 9 |
| 后缀:game modes | `System Arrival game modes` | 200 | 0 |
| 后缀:settings | `System Arrival settings` | 200 | 0 |
| 后缀:controls | `System Arrival controls` | 200 | 0 |
| 后缀:multiplayer | `System Arrival multiplayer` | 200 | 0 |
| 后缀:co op | `System Arrival co op` | 200 | 3 |
| 后缀:guide | `System Arrival guide` | 200 | 0 |
| 后缀:tips | `System Arrival tips` | 200 | 4 |
| 后缀:wiki | `System Arrival wiki` | 200 | 5 |
| 后缀:update | `System Arrival update` | 200 | 0 |
| 后缀:console | `System Arrival console` | 200 | 5 |
| 后缀:price | `System Arrival price` | 200 | 0 |
| 后缀:reddit | `System Arrival reddit` | 200 | 0 |
| 探针:steam | `System Arrival steam` | 200 | 6 |
| 探针:ps5 | `System Arrival ps5` | 200 | 0 |
| 探针:characters | `System Arrival characters` | 200 | 0 |
| 探针:skills | `System Arrival skills` | 200 | 5 |
| 二阶:cheat | `System Arrival cheat` | 200 | 3 |
| 二阶:fractal | `System Arrival fractal` | 200 | 9 |
| 二阶:gameplay | `System Arrival gameplay` | 200 | 2 |
| 二阶:map | `System Arrival map` | 200 | 7 |
| 二阶:trainer | `System Arrival trainer` | 200 | 6 |
| 二阶:engine | `System Arrival engine` | 200 | 5 |
| 二阶:midweek | `System Arrival midweek` | 200 | 3 |
| 二阶:resin | `System Arrival resin` | 200 | 5 |
| 二阶:stabilizer | `System Arrival stabilizer` | 200 | 0 |
| 二阶:weather | `System Arrival weather` | 200 | 4 |

## 有效关键词（13 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Mods（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| system arrival mods | google_suggest:裸词 | 4 核心机制/Boss |  |

### Maps（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| midweek weather system arrival map | google_suggest:二阶:map | 4 核心机制/Boss |  |
| system arrival map | google_suggest:后缀:maps | 4 核心机制/Boss |  |

### Info/发售平台（2）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| system arrival steam | google_suggest:裸词 | 5 FAQ |  |
| system arrival wiki | google_suggest:裸词 | 待定 |  |

### Other（8）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| midweek weather system arrival | google_suggest:裸词 | 待定 |  |
| system arrival cheat | google_suggest:二阶:trainer<br>google_suggest:后缀:mods<br>google_suggest:裸词 | 待定 |  |
| system arrival cheat engine | google_suggest:二阶:cheat<br>google_suggest:二阶:engine<br>google_suggest:二阶:trainer<br>google_suggest:后缀:mods<br>google_suggest:裸词 | 待定 |  |
| system arrival fractal stabilizer | google_suggest:二阶:fractal<br>google_suggest:裸词 | 待定 |  |
| system arrival game | google_suggest:裸词 | 待定 |  |
| system arrival game resin | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| system arrival gameplay | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| system arrival trainer | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| arrival and setup | 同名/系列混淆 |
| arrival game | 同名/系列混淆 |
| arrival maps | 同名/系列混淆 |
| arrival midway | 同名/系列混淆 |
| arrival mod | 同名/系列混淆 |
| arrival mod db | 同名/系列混淆 |
| arrival pc game | 同名/系列混淆 |
| arrival settings | 同名/系列混淆 |
| arrival steps | 同名/系列混淆 |
| arrival system | 同名/系列混淆 |
| arrival system early childhood | 同名/系列混淆 |
| arrival times midway airport | 同名/系列混淆 |
| arrival training | 同名/系列混淆 |
| arrival wiki fandom | 同名/系列混淆 |
| arrival wiki plot | 同名/系列混淆 |
| arrival wikipedia movie | 同名/系列混淆 |
| arrival wikipedia plot | 同名/系列混淆 |
| contactless arrival system uk airports | 同名/系列混淆 |
| define 7 fractal | 近音回退/无关 |
| engine arrival wiki | 同名/系列混淆 |
| engine arrivals | 近音回退/无关 |
| fractal effects list | 近音回退/无关 |
| fractal function examples | 近音回退/无关 |
| fractal system trading | 同名/系列混淆 |
| game arrival | 同名/系列混淆 |
| how to navigate maps | 近音回退/无关 |
| midweek release | 近音回退/无关 |
| safe arrival system | 同名/系列混淆 |
| steam arrival | 同名/系列混淆 |
| steam recently viewed | 近音回退/无关 |
| steam service status | 近音回退/无关 |
| steam watch list | 近音回退/无关 |
| sys arrival | 同名/系列混淆 |
| system 3 resins | 同名/系列混淆 |
| system 3 river cast | 同名/系列混淆 |
| system 3000 resin | 同名/系列混淆 |
| system a faraday | 同名/系列混淆 |
| system activity map | 同名/系列混淆 |
| system administrator skills matrix | 同名/系列混淆 |
| system al96 | 同名/系列混淆 |
| system arbiter | 同名/系列混淆 |
| system architecture skill | 同名/系列混淆 |
| system array resize | 同名/系列混淆 |
| system arraycopy kotlin | 同名/系列混淆 |
| system change map | 同名/系列混淆 |
| system console command line | 同名/系列混淆 |
| system console commands | 同名/系列混淆 |
| system console example | 同名/系列混淆 |
| system console log | 同名/系列混淆 |
| system engine light | 同名/系列混淆 |
| system erasure steam | 同名/系列混淆 |
| system for weather | 同名/系列混淆 |
| system fractal | 同名/系列混淆 |
| system map android | 同名/系列混淆 |
| system map app | 同名/系列混淆 |
| system map examples | 同名/系列混淆 |
| system mods | 同名/系列混淆 |
| system one cheat sheet | 同名/系列混淆 |
| system out arraycopy | 同名/系列混淆 |
| system resin | 同名/系列混淆 |
| system shock arrival | 同名/系列混淆 |
| system steam | 同名/系列混淆 |
| system trainer job | 同名/系列混淆 |
| system weather meaning | 同名/系列混淆 |
| systema skills | 近音回退/无关 |
| systemctl commands cheat sheet | 近音回退/无关 |
| systems skill | 近音回退/无关 |
| systolic array fpga | 近音回退/无关 |
| weather system moving across us | 同名/系列混淆 |
| what are system maps | 同名/系列混淆 |
| what is a fractal | 近音回退/无关 |
| what is show map in location alerts | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/systemarrival.json`（机器可读，含跨次增量和每条词的来源）。
