# FailRooms — Google Suggest 关键词

> 采集日期: 2026-11-28 | 原始建议: 139 | 去重: 125 | 有效词条数: 17 | 独立词数: 17（近重复变体 0） | 噪声率: 86.4% | 品牌锚定率: 13.6%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（31 次请求，失败 0；locale=en，锚定词 `FailRooms`，--resolve suggestqueries.google.com:443:172.253.158.139）
> 别名: — | 品类: default

> ⚠️ 独立词数 17 < 20（有效词条数 17）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `FailRooms` | 200 | 15 |
| 品牌+game | `FailRooms game` | 200 | 8 |
| 后缀:release date | `FailRooms release date` | 200 | 5 |
| 后缀:codes | `FailRooms codes` | 200 | 4 |
| 后缀:tier list | `FailRooms tier list` | 200 | 4 |
| 后缀:guide | `FailRooms guide` | 200 | 4 |
| 后缀:wiki | `FailRooms wiki` | 200 | 5 |
| 后缀:best build | `FailRooms best build` | 200 | 4 |
| 后缀:boss | `FailRooms boss` | 200 | 4 |
| 后缀:beginner guide | `FailRooms beginner guide` | 200 | 4 |
| 后缀:tips | `FailRooms tips` | 200 | 3 |
| 后缀:multiplayer | `FailRooms multiplayer` | 200 | 4 |
| 后缀:co op | `FailRooms co op` | 200 | 5 |
| 后缀:demo | `FailRooms demo` | 200 | 3 |
| 后缀:price | `FailRooms price` | 200 | 4 |
| 后缀:characters | `FailRooms characters` | 200 | 2 |
| 后缀:update | `FailRooms update` | 200 | 5 |
| 后缀:reddit | `FailRooms reddit` | 200 | 5 |
| 探针:steam | `FailRooms steam` | 200 | 4 |
| 探针:ps5 | `FailRooms ps5` | 200 | 3 |
| 探针:skills | `FailRooms skills` | 200 | 5 |
| 二阶:music | `FailRooms music` | 200 | 2 |
| 二阶:release | `FailRooms release` | 200 | 6 |
| 二阶:caseoh | `FailRooms caseoh` | 200 | 2 |
| 二阶:date | `FailRooms date` | 200 | 4 |
| 二阶:duck | `FailRooms duck` | 200 | 4 |
| 二阶:gameplay | `FailRooms gameplay` | 200 | 4 |
| 二阶:itch | `FailRooms itch` | 200 | 4 |
| 二阶:logo | `FailRooms logo` | 200 | 4 |
| 二阶:song | `FailRooms song` | 200 | 3 |
| 二阶:download | `FailRooms download` | 200 | 6 |

## 有效关键词（17 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Co-op/Multiplayer（1）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| failrooms multiplayer | google_suggest:裸词 | 5 FAQ |  |

### Info/发售平台（6）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| failrooms demo | google_suggest:裸词 | 5 FAQ |  |
| failrooms game download | google_suggest:品牌+game<br>google_suggest:裸词 | 待定 |  |
| failrooms game release date | google_suggest:品牌+game | 5 FAQ |  |
| failrooms price | google_suggest:裸词 | 5 FAQ |  |
| failrooms release date | google_suggest:二阶:date<br>google_suggest:二阶:release<br>google_suggest:裸词 | 5 FAQ |  |
| failrooms steam | google_suggest:裸词 | 5 FAQ |  |

### Other（10）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| failrooms caseoh | google_suggest:裸词 | 待定 |  |
| failrooms duck | google_suggest:裸词 | 待定 |  |
| failrooms game | google_suggest:裸词 | 待定 |  |
| failrooms game music | google_suggest:品牌+game | 待定 |  |
| failrooms gameplay | google_suggest:品牌+game | 待定 |  |
| failrooms itch.io | google_suggest:二阶:itch<br>google_suggest:裸词 | 待定 |  |
| failrooms logo | google_suggest:裸词 | 待定 |  |
| failrooms logo png | google_suggest:二阶:logo | 待定 |  |
| failrooms music | google_suggest:裸词 | 待定 |  |
| failrooms song | google_suggest:裸词 | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| a beginner's guide to building a room box | 近音回退/无关 |
| backrooms full game | 近音回退/无关 |
| bad rooms reddit | 近音回退/无关 |
| beginner's guide to fallout 1 | 近音回退/无关 |
| best building fails | 近音回退/无关 |
| best rooms to build fallout shelter | 近音回退/无关 |
| caseoh room review | 近音回退/无关 |
| caseoh rooms | 近音回退/无关 |
| coop failure | 近音回退/无关 |
| duck fail | 近音回退/无关 |
| duck rooms | 近音回退/无关 |
| ducktales fail | 近音回退/无关 |
| facebook rooms for rent reddit | 近音回退/无关 |
| facility guide | 近音回退/无关 |
| facility roleplay codes | 近音回退/无关 |
| fail boss | 近音回退/无关 |
| fail codes | 近音回退/无关 |
| fail dates | 近音回退/无关 |
| fail demolition | 近音回退/无关 |
| fail logos | 近音回退/无关 |
| fail music song | 近音回退/无关 |
| fail music theory | 近音回退/无关 |
| fail recorder songs | 近音回退/无关 |
| fail reddit stories | 近音回退/无关 |
| fail roms download | 近音回退/无关 |
| fail skill goal | 近音回退/无关 |
| fail songs | 近音回退/无关 |
| failboat boss spawn | 近音回退/无关 |
| failboat bosses | 近音回退/无关 |
| failed coop | 近音回退/无关 |
| failed date night | 近音回退/无关 |
| failed dates reddit | 近音回退/无关 |
| failed demos | 近音回退/无关 |
| failed download error chromebook | 近音回退/无关 |
| failed download insufficient permissions | 近音回退/无关 |
| failed forbidden itch io | 近音回退/无关 |
| failed game releases | 近音回退/无关 |
| failed game releases 2023 | 近音回退/无关 |
| failed logo designs | 近音回退/无关 |
| failed multiplayer game | 近音回退/无关 |
| failed multiplayer palworld | 近音回退/无关 |
| failed out reddit | 近音回退/无关 |
| failed prices | 近音回退/无关 |
| failed ps5 games | 近音回退/无关 |
| failed skills test | 近音回退/无关 |
| failed steam game | 近音回退/无关 |
| failed steam purchase | 近音回退/无关 |
| failed to download critical settings roblox | 近音回退/无关 |
| failed to download required data rec room | 近音回退/无关 |
| failed to join co operative session | 近音回退/无关 |
| failed to update google play system | 近音回退/无关 |
| failed update | 近音回退/无关 |
| failing music | 近音回退/无关 |
| failory logo | 近音回退/无关 |
| failory reddit | 近音回退/无关 |
| fails games | 近音回退/无关 |
| fails skills | 近音回退/无关 |
| failure boss bloodborne | 近音回退/无关 |
| failure codes | 近音回退/无关 |
| failure codes list | 近音回退/无关 |
| failure release date | 近音回退/无关 |
| failure room | 近音回退/无关 |
| failure steam | 近音回退/无关 |
| failures game | 近音回退/无关 |
| failures of democracy | 近音回退/无关 |
| faircosy duck | 近音回退/无关 |
| fairmont co op | 近音回退/无关 |
| fairmont pricing | 近音回退/无关 |
| fairyloot romantasy price | 近音回退/无关 |
| fall room update | 近音回退/无关 |
| falling prices premium outlets | 近音回退/无关 |
| fallout 4 best roleplay builds | 近音回退/无关 |
| fallout shelter best rooms for top floor | 近音回退/无关 |
| familiarity skills on resume | 近音回退/无关 |
| familiars tier list | 近音回退/无关 |
| family room wiki | 近音回退/无关 |
| family room wikipedia | 近音回退/无关 |
| fandom rooms | 近音回退/无关 |
| fictional characters roommates | 近音回退/无关 |
| fictional characters to room with | 近音回退/无关 |
| fire room game | 近音回退/无关 |
| first ps5 problems | 近音回退/无关 |
| first rooms wiki | 近音回退/无关 |
| floor itching | 近音回退/无关 |
| four rooms soundtrack | 近音回退/无关 |
| game room files | 近音回退/无关 |
| guide to rooms | 近音回退/无关 |
| itchy rooms | 近音回退/无关 |
| playing rooms fangames | 近音回退/无关 |
| ps5 failure game | 近音回退/无关 |
| room guide fallout shelter | 近音回退/无关 |
| room tips and tricks | 近音回退/无关 |
| room update not working | 近音回退/无关 |
| rooms app files | 近音回退/无关 |
| rooms fangame tier list | 近音回退/无关 |
| rooms for beginners | 近音回退/无关 |
| rooms game floor | 近音回退/无关 |
| rooms game free | 近音回退/无关 |
| rooms multiplayer | 近音回退/无关 |
| rooms multiplayer 2 | 近音回退/无关 |
| rooms release date | 近音回退/无关 |
| rooms tier list | 近音回退/无关 |
| rooms tiermaker | 近音回退/无关 |
| rooms wiki fandom | 近音回退/无关 |
| roomsync update failed | 近音回退/无关 |
| steam room stories film | 近音回退/无关 |
| tips for rooms | 近音回退/无关 |
| when was now 8 released | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/failrooms.json`（机器可读，含跨次增量和每条词的来源）。
