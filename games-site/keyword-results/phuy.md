# PHUY — Google Suggest 关键词

> 采集日期: 2026-11-29 | 原始建议: 238 | 去重: 234 | 有效词条数: 9 | 独立词数: 9（近重复变体 0） | 噪声率: 96.2% | 品牌锚定率: 3.9%
> **可归因数**: [待人工剔撞名] | **预估可建页数**: [待人工合同义词] — 双门槛 可归因 ≥20 且 可建页 ≥10（规则见 `docs/STRATEGY-挖词与词库.md` 4.2）
> 采集方式: script `scripts/harvest-keywords.mjs`（24 次请求，失败 0；locale=en，锚定词 `PHUY`，--resolve suggestqueries.google.com:443:172.253.158.138）
> 别名: — | 品类: default

> ⚠️ 独立词数 9 < 20（有效词条数 9）→ 可归因数只会更低，门槛 1 必然不过：按规则判「**搜索需求低**」，不进入建站评分。先确认锚定词写法是否正确，再判断是否真的没需求。

## 采集覆盖（证据链）

| 锚定批次 | 查询 | HTTP | 返回条数 |
|---|---|---:|---:|
| 裸词 | `PHUY` | 200 | 15 |
| 品牌+game | `PHUY game` | 200 | 15 |
| 后缀:release date | `PHUY release date` | 200 | 6 |
| 后缀:codes | `PHUY codes` | 200 | 5 |
| 后缀:tier list | `PHUY tier list` | 200 | 5 |
| 后缀:guide | `PHUY guide` | 200 | 0 |
| 后缀:wiki | `PHUY wiki` | 200 | 15 |
| 后缀:best build | `PHUY best build` | 200 | 15 |
| 后缀:boss | `PHUY boss` | 200 | 4 |
| 后缀:beginner guide | `PHUY beginner guide` | 200 | 3 |
| 后缀:tips | `PHUY tips` | 200 | 15 |
| 后缀:multiplayer | `PHUY multiplayer` | 200 | 15 |
| 后缀:co op | `PHUY co op` | 200 | 15 |
| 后缀:demo | `PHUY demo` | 200 | 15 |
| 后缀:price | `PHUY price` | 200 | 15 |
| 后缀:characters | `PHUY characters` | 200 | 0 |
| 后缀:update | `PHUY update` | 200 | 5 |
| 后缀:reddit | `PHUY reddit` | 200 | 15 |
| 探针:steam | `PHUY steam` | 200 | 8 |
| 探针:ps5 | `PHUY ps5` | 200 | 15 |
| 探针:skills | `PHUY skills` | 200 | 4 |
| 二阶:2023 | `PHUY 2023` | 200 | 6 |
| 二阶:meaning | `PHUY meaning` | 200 | 15 |
| 二阶:pronunciation | `PHUY pronunciation` | 200 | 12 |

## 有效关键词（9 条，其中近重复变体 0 条）

> 「来源」= 这个词由哪一轮锚定采到；同一词可能来自多轮，全部列出。

### Info/发售平台（4）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| phuy game ps5 | google_suggest:品牌+game<br>google_suggest:裸词 | 5 FAQ |  |
| phuy steam | google_suggest:裸词 | 5 FAQ |  |
| phuy steam game | google_suggest:探针:steam<br>google_suggest:裸词 | 5 FAQ |  |
| phuy steam price | google_suggest:探针:steam | 5 FAQ |  |

### Other（5）

| 关键词 | 来源 | 页型 | 备注 |
|---|---|---|---|
| phuy | google_suggest:二阶:2023<br>google_suggest:后缀:codes | 待定 |  |
| phuy 2023 | google_suggest:后缀:release date | 待定 |  |
| phuy game | google_suggest:裸词 | 待定 |  |
| phuy meaning | google_suggest:后缀:codes | 待定 |  |
| phuy pronunciation | google_suggest:后缀:codes | 待定 |  |

## 噪声词（已剔除）

| 关键词 | 原因 |
|---|---|
| 2023 vs 2025 | 近音回退/无关 |
| battlefield 6 buy multiplayer | 近音回退/无关 |
| best buy build a pc | 近音回退/无关 |
| best buy building | 近音回退/无关 |
| best buy custom pc build | 近音回退/无关 |
| best buy lego build | 近音回退/无关 |
| best buy pc builder | 近音回退/无关 |
| best buy pc building service | 近音回退/无关 |
| best buy prebuilt pc | 近音回退/无关 |
| best buy prebuilts | 近音回退/无关 |
| best maxis match build buy cc | 近音回退/无关 |
| best place to buy building materials | 近音回退/无关 |
| best sims 4 build buy cc | 近音回退/无关 |
| bf6 buy multiplayer | 近音回退/无关 |
| bo phut pronunciation | 近音回退/无关 |
| buy beginner | 近音回退/无关 |
| buy beginner electric guitar | 近音回退/无关 |
| buy beginner guitar | 近音回退/无关 |
| buy car parking multiplayer account | 近音回退/无关 |
| buy co op | 近音回退/无关 |
| buy co op apartment | 近音回退/无关 |
| buy co op car wash | 近音回退/无关 |
| buy co op car wash online | 近音回退/无关 |
| buy co op funeral plan | 近音回退/无关 |
| buy co op gift card | 近音回退/无关 |
| buy co op gift card online | 近音回退/无关 |
| buy co op gift card online canada | 近音回退/无关 |
| buy co op gift cards uk | 近音回退/无关 |
| buy co op gift cards uk online | 近音回退/无关 |
| buy co op membership | 近音回退/无关 |
| buy co op nyc | 近音回退/无关 |
| buy co op shares | 近音回退/无关 |
| buy co op td account | 近音回退/无关 |
| buy co op vouchers | 近音回退/无关 |
| buy demo cars | 近音回退/无关 |
| buy demo cars in india | 近音回退/无关 |
| buy demo iphone | 近音回退/无关 |
| buy demo phones | 近音回退/无关 |
| buy demo phones online | 近音回退/无关 |
| buy demo skis | 近音回退/无关 |
| buy demo tesla | 近音回退/无关 |
| buy demo unit phone | 近音回退/无关 |
| buy demolition hammer | 近音回退/无关 |
| buy demon 170 | 近音回退/无关 |
| buy demon copperhead | 近音回退/无关 |
| buy demon slayer infinity castle movie | 近音回退/无关 |
| buy demon slayer manga | 近音回退/无关 |
| buy demon souls | 近音回退/无关 |
| buy demon souls ps5 | 近音回退/无关 |
| buy minecraft multiplayer server | 近音回退/无关 |
| buy price | 近音回退/无关 |
| buy price and sell price of gold | 近音回退/无关 |
| buy price comparison website | 近音回退/无关 |
| buy price for gold | 近音回退/无关 |
| buy price for nvidia | 近音回退/无关 |
| buy price hatke | 近音回退/无关 |
| buy price history | 近音回退/无关 |
| buy price meaning | 近音回退/无关 |
| buy price of gold today | 近音回退/无关 |
| buy price of silver | 近音回退/无关 |
| buy price of silver today | 近音回退/无关 |
| buy price tags | 近音回退/无关 |
| buy price tracker | 近音回退/无关 |
| buy price vs sell price | 近音回退/无关 |
| buy priceline gift card | 近音回退/无关 |
| buy ps5 | 近音回退/无关 |
| buy ps5 and gta 6 | 近音回退/无关 |
| buy ps5 black friday | 近音回退/无关 |
| buy ps5 console | 近音回退/无关 |
| buy ps5 controller | 近音回退/无关 |
| buy ps5 gift card | 近音回退/无关 |
| buy ps5 malaysia | 近音回退/无关 |
| buy ps5 near me | 近音回退/无关 |
| buy ps5 online | 近音回退/无关 |
| buy ps5 pro | 近音回退/无关 |
| buy ps5 pro near me | 近音回退/无关 |
| buy ps5 singapore | 近音回退/无关 |
| buy ps5 slim | 近音回退/无关 |
| buy ps5 today | 近音回退/无关 |
| buy ps5 used | 近音回退/无关 |
| buy reddit avatars | 近音回退/无关 |
| buy reddit awards | 近音回退/无关 |
| buy reddit comment downvotes | 近音回退/无关 |
| buy reddit comment karma | 近音回退/无关 |
| buy reddit comment upvotes | 近音回退/无关 |
| buy reddit comments | 近音回退/无关 |
| buy reddit downvotes | 近音回退/无关 |
| buy reddit gold | 近音回退/无关 |
| buy reddit karma points | 近音回退/无关 |
| buy reddit likes | 近音回退/无关 |
| buy reddit posts | 近音回退/无关 |
| buy reddit stock | 近音回退/无关 |
| buy reddit upvotes paypal | 近音回退/无关 |
| buy reddit votes | 近音回退/无关 |
| buy tips | 近音回退/无关 |
| buy tips bonds | 近音回退/无关 |
| buy tips etf | 近音回退/无关 |
| buy tips fidelity | 近音回退/无关 |
| buy tips football | 近音回退/无关 |
| buy tips in ira | 近音回退/无关 |
| buy tips now | 近音回退/无关 |
| buy tips on schwab | 近音回退/无关 |
| buy tips stock | 近音回退/无关 |
| buy tips treasury | 近音回退/无关 |
| buy tips vanguard | 近音回退/无关 |
| buy tipsy cake | 近音回退/无关 |
| buy tipsy gems | 近音回退/无关 |
| buy tipsy land | 近音回退/无关 |
| buy xbox | 近音回退/无关 |
| can best buy build my pc | 近音回退/无关 |
| car parking multiplayer buy | 近音回退/无关 |
| car parking multiplayer buy and sell | 近音回退/无关 |
| car parking multiplayer buy coins | 近音回退/无关 |
| car parking multiplayer buy money | 近音回退/无关 |
| dien bien phu wiki | 近音回退/无关 |
| dien bien phu wikipedia | 近音回退/无关 |
| dien bien phu wikivoyage | 近音回退/无关 |
| does best buy build custom pc | 近音回退/无关 |
| does best buy build pcs | 近音回退/无关 |
| elizabeth phu wiki | 近音回退/无关 |
| hòn vọng phu wikipedia | 近音回退/无关 |
| how to buy multiplayer | 近音回退/无关 |
| how to buy multiplayer on minecraft | 近音回退/无关 |
| how to buy multiplayer on ps5 | 近音回退/无关 |
| how to buy xbox multiplayer | 近音回退/无关 |
| how to pronounce phut | 近音回退/无关 |
| how to pronounce pnina tornai | 近音回退/无关 |
| map ta phut pronunciation | 近音回退/无关 |
| multiplayer games to buy | 近音回退/无关 |
| multiplayer games to buy on ps5 | 近音回退/无关 |
| multiplayer games to buy on steam | 近音回退/无关 |
| oyster boss photos | 近音回退/无关 |
| p update | 近音回退/无关 |
| peptides buy reddit | 近音回退/无关 |
| ph codes | 近音回退/无关 |
| ph release date | 近音回退/无关 |
| ph tier list | 近音回退/无关 |
| phhy release date | 近音回退/无关 |
| phu 2023 | 近音回退/无关 |
| phu 2024 | 近音回退/无关 |
| phu prao temple wiki | 近音回退/无关 |
| phu quoc airport wiki | 近音回退/无关 |
| phu quoc island wiki | 近音回退/无关 |
| phu quoc prison wiki | 近音回退/无关 |
| phu quoc wiki | 近音回退/无关 |
| phu quoc wikipedia english | 近音回退/无关 |
| phu quoc wikitravel | 近音回退/无关 |
| phu quoc wikivoyage | 近音回退/无关 |
| phu wikipedia | 近音回退/无关 |
| phueut steam | 近音回退/无关 |
| phueut steam cleaner | 近音回退/无关 |
| phueut steam cleaner reviews | 近音回退/无关 |
| phueut steamer | 近音回退/无关 |
| phuket 2023 | 近音回退/无关 |
| phupdate | 近音回退/无关 |
| phut hon lyrics pronunciation | 近音回退/无关 |
| phut hon pronunciation | 近音回退/无关 |
| phut meaning | 近音回退/无关 |
| phút meaning | 近音回退/无关 |
| phut meaning in bengali | 近音回退/无关 |
| phut meaning in english | 近音回退/无关 |
| phut meaning in hebrew | 近音回退/无关 |
| phut meaning in hindi | 近音回退/无关 |
| phut meaning in marathi | 近音回退/无关 |
| phut meaning in tamil | 近音回退/无关 |
| phut meaning in telugu | 近音回退/无关 |
| phut meaning in thai | 近音回退/无关 |
| phut meaning in the bible | 近音回退/无关 |
| phut meaning in urdu | 近音回退/无关 |
| phut meaning in vietnam | 近音回退/无关 |
| phut meaning mr bean | 近音回退/无关 |
| phut meaning slang | 近音回退/无关 |
| phut meaning vietnamese | 近音回退/无关 |
| phut pronounce in english | 近音回退/无关 |
| phut pronunciation | 近音回退/无关 |
| phut pronunciation in english | 近音回退/无关 |
| phut vietnamese pronunciation | 近音回退/无关 |
| phuyal caste | 近音回退/无关 |
| phuying | 近音回退/无关 |
| phuying meaning | 近音回退/无关 |
| phuyu y la fantasma | 近音回退/无关 |
| phuyuck | 近音回退/无关 |
| phuyupata shoes | 近音回退/无关 |
| phuyupatamarca | 近音回退/无关 |
| phuyupatamarca campsite | 近音回退/无关 |
| phy tier list dokkan | 近音回退/无关 |
| phys | 近音回退/无关 |
| physical skills p3 | 近音回退/无关 |
| physical skills to put on resume | 近音回退/无关 |
| physics codes roblox | 近音回退/无关 |
| physiology | 近音回退/无关 |
| physique skills | 近音回退/无关 |
| phyu news | 近音回退/无关 |
| play gamer | 近音回退/无关 |
| play games | 近音回退/无关 |
| play games app | 近音回退/无关 |
| play games earn money | 近音回退/无关 |
| play games for cash | 近音回退/无关 |
| play games for free | 近音回退/无关 |
| play games for money | 近音回退/无关 |
| play games for real money | 近音回退/无关 |
| play games in browser | 近音回退/无关 |
| play games on google | 近音回退/无关 |
| play games on netflix | 近音回退/无关 |
| play games online | 近音回退/无关 |
| play games online free | 近音回退/无关 |
| play games win real money | 近音回退/无关 |
| prydwen tier list pure fiction | 近音回退/无关 |
| pu boss baby | 近音回退/无关 |
| puhoy release date | 近音回退/无关 |
| pumy boss | 近音回退/无关 |
| puppy boss | 近音回退/无关 |
| puyallup skills center | 近音回退/无关 |
| puyo tier list | 近音回退/无关 |
| py tier list | 近音回退/无关 |
| py update | 近音回退/无关 |
| pypy update | 近音回退/无关 |
| r262 release date | 近音回退/无关 |
| steam post game summary | 近音回退/无关 |
| tran phu wiki | 近音回退/无关 |
| was ist steam | 近音回退/无关 |
| what is 2023 | 近音回退/无关 |
| when is pushy release date | 近音回退/无关 |
| where to buy tipsy | 近音回退/无关 |
| will best buy build my pc | 近音回退/无关 |

## 历史采集

见 `keyword-results/.data/phuy.json`（机器可读，含跨次增量和每条词的来源）。
