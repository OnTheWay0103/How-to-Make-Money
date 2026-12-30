# ABYSSAL LAPIDARY — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/abyssallapidary.md` 词库整理（2026-12-30 采集：原始建议 267 / 去重 162 / 有效词条 97 / 独立词 97 / 近重复变体 0 / 噪声率 40.1% / 品牌锚定率 59.9%；本文件**未重采、未改词库与 `CANDIDATE-POOL.md`**）。
> 素材源见 `keyword-results/abyssallapidary-sources.md`（每页 ≥2 源、≥1 官方；官方源 O1–O5，社区源 C1–C3）。事实基准日 **2026-12-30**，游戏版本基准 **v1.0.8（December 28 Update，手柄支持 + Steam Deck 优化）**。
> 口径：一个搜索意图 = 一行；页型取 `codes` / `beginner` / `tier-list` / `boss-or-mechanic` / `faq` / `nav`；首批 8 篇 P0 guide + `/faq` + `/tier-list` 两个路由页。
> 事实基准（2026-12-30 抓取，Steam appdetails / 商店页 HTML / Steam News API / Steam 评测页 / 讨论区 / Steam API）：appid **3797790**；开发商 **Light Worm**、发行商 **XD**；**$17.99 USD**（appdetails initial 1799 / final 1799 / discount 0；发售首两周 12% 折扣 $15.83，至 2026-12-23）；**2026-12-09 发售**（Steam release_date "Dec 9, 2026"；12-04 公告 "December 9, at 7:00 PM (PST)"）；**Indie / RPG / Simulation**；Steam 平台 **Windows only**；categories：Single-player, Steam Achievements (31), Steam Workshop, Camera Comfort, Color Alternatives, Custom Volume Controls, Playable without Timed Input, Save Anytime, Stereo Sound, Surround Sound, Steam Cloud, Family Sharing；**10 种语言**（English* 全音频 + Simplified Chinese / Traditional Chinese / French / German / Spanish - Spain / Japanese / Korean / Russian / Portuguese - Brazil）；**31 项成就**；**无 DLC**（appdetails 无 dlc 字段）；商店页 HTML `bSteamDeck: false`、Steam Deck 兼容项 `steamos_resolved_category: 2`（Playable，含 4 条轻微问题）；评测：appdetails `recommendations.total` 2055，商店页内嵌全语言 `summaryGlobalNoOutliers` 1830 正 / 2055 总（89.1%）、`filter_options` 2062 正 / 241 负 / 2055 Steam 购买 / 248 非 Steam 购买，英文评测 Very Positive 91% of 1,097（2026-12-30）；同时在线 **5,388**（`GetNumberOfCurrentPlayers`，2026-12-30）；官方无独立官网（appdetails `website` 为空）；2026-12-17 公告销量超 **150,000 份**。
> 竞争复核：主 Agent 已复核 — `logs/serp-verdicts.json` 记 P_eff < 3、无撞名（词表全部指向 Light Worm 的本作）；WebSearch "Abyssal Lapidary wiki" 见到粉丝站 abyssallapidary.wiki / abyssallapidary.com / abyssallapidary.site / whisperofthehouse.com / outputlag.com / gamecodex.pro 等 → 只用于确认「玩家在搜什么题材」，**不引用任何竞对正文或数值**。差异化：全站只引官方原文（Steam appdetails / 商店页 / 13 条 Steam 公告 / Steam 评测与讨论区 / Steam API）+ 逐条标注日期，社区/第三方说法一律标 `[Community]`。官方公告里数值明确的（执照声望阈值、铁匠工具、市集、补丁修复）用官方；官方没给数值的（多数矿物硬度/韧性、切断数值、宝石效果倍率、天赋清单）一律按社区口径标注或写 `[Unconfirmed]`，不给编造数字。
> 撞名/噪声扫描：词表 97 条逐条扫过 — 全部指向本作。噪声集里的 `abyssal build poe` / `abyssal lantern osrs` / `abyssal lament` 等（40.1%）已剔除；`abyssal lapidary codes` 无有效词（后缀:codes 只返回 4 条且均为其他词）→ **不建 codes 页**，`--no-codes` 建站。
> 数据缺口提示：① 官方从未公布完整矿石表（只有 12-04 公告「157 types of ores」、12-10「150+ ore types」、10-30 预告「70+ new minerals」），矿物硬度/韧性逐条数值只见于社区整理 → 正文标 `[Community]`；② 宝石效果倍率表（如 Painite 拍卖 ×1.10 等）只见于第三方 → 文中只写公认可的「主石效果 / Gem Power」机制，倍率标 `[Community]` 或 `[Unconfirmed]`；③ 4 棵天赋树 / 87 天赋的清单为社区数据 → 标 `[Community]`；④ 两个结局名与触发条件来自社区 + Steam 成就（The Boundless Black Pool / Forget Me Not 两个成就名在 appdetails highlighted 中可见）→ 成就名是官方，具体条件标 `[Community]`；⑤ 官方无官网，`outputlag.com` / `abyssallapidary.site` 等竞对只做题材确认。

## 页面矩阵（P0，8 篇内容页 + `/faq` + `/tier-list`）

### 分组 A｜入门与执照成长（Beginner / Licences / Skills）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-beginner-guide | abyssal lapidary beginner guide / abyssal lapidary beginner tips / abyssal lapidary starter guide / abyssal lapidary starting guide / abyssal lapidary walkthrough / abyssal lapidary game guide | 新手上手：Fathomholm / Vermilion House 的设定；每天 90 天年（10-23 demo 公告 "90-day year"）；头 3 天做什么（用 Head Loupe 看矿石、铜执照 → 银 40 声望解锁切割台 → 金 100 声望解锁珠宝台、Locked Rooms）；钱从哪来（委托 → 声望；Ore Buyer 收原石；市集 Quartz 起）；别做错什么（不在高 Awareness 时乱敲、先去敲家具抽屉 Reserve Fund、先把 Crystalmonger 的低风险矿石买起来）；难度选择；Steam Beta 读 demo 存档 | beginner | P0 | O1, O2, O4, C1, C2, C3 | 1,500 |
| abyssal-lapidary-licenses-and-skill-tree | abyssal lapidary skill tree / abyssal lapidary skill tree guide / abyssal lapidary skills / abyssal lapidary abilities / abyssal lapidary talents / abyssal lapidary skill points / abyssal lapidary how to access skill tree / how to use skill points in abyssal lapidary | 9 个执照（Copper → Master）的声望阈值（40 / 100 / 270… 来自 10-23 demo 公告，且 12-14 公告提到 Sapphire→Master 会费上调）；Awareness 与技能点；4 棵天赋树（Faceting / Ore Processing / Occult Affinity / Parley，社区称合计 87 天赋 123 点）的取向与优先级；技能点来源（升级 + 读书 + 委托）；Allure / 展示柜与执照；会费（每 4 天） | boss-or-mechanic | P0 | O1, O2, C1, C2, C3 | 1,500 |

### 分组 B｜矿石、宝石与切割（Ores / Gems / Faceting）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-ores-and-gems | abyssal lapidary ores / abyssal lapidary ore guide / abyssal lapidary gem guide / abyssal lapidary gem effects / abyssal lapidary best gem effects / abyssal lapidary best gems / abyssal lapidary gem list / abyssal lapidary minerals | 矿石全貌：157 种矿石（12-04 公告）、90 天年；Hardness / Toughness 双属性；宝石等级 1–10；晶格形态（drill cores、broodstones、meteors）；"Anachronite / Hushstone / Blindman's Candle / Erasure Stone / Chromophagy Ore" 等特殊矿物（公告原文出现过的名字，来源标注）；宝石效果（主石 Gem Power 决定效果强度，效果随镶嵌品质/切割分数变化 — 来自 10-23/12-14 公告）；一张 ≥10 行的矿物速查表（名称 / 出现公告 / 已知行为，不编硬度数值） | boss-or-mechanic | P0 | O1, O2, C1, C2, C4 | 1,500 |
| abyssal-lapidary-gems-and-cuts | abyssal lapidary best cut / abyssal lapidary faceting / abyssal lapidary cuts / abyssal lapidary gem cutting / abyssal lapidary faceting table / abyssal lapidary cut guide / abyssal lapidary jewelry guide | 切割台：从 Silver（40 声望）解锁；Additional Cuts 1–4 级（10-23 demo 公告 + 12-14 1.0.6 新增三层 Concave Cutting，每层 4 种，共 12 种：Heart / Swallowtail / Ginkgo / Crescent）；每种切法有角度/距离容差；切割评分（主石质量 / 完美区）；"Asscher 8 爪 / Single、Mosaic、Mazarin 4 爪"（12-14 公告）；切割记忆（Muscle Memory）与 Hauyne 的 Perfect Zone Share（12-14）；切割结果影响主石效果强度；一张 ≥8 行的切工解锁表（等级 / 来源 / 已知切法） | boss-or-mechanic | P0 | O1, O2, C1, C2, C3 | 1,300 |

### 分组 C｜Steles 仪式与珠宝（Steles Rites / Jewellery）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-steles-rites | abyssal lapidary steles / abyssal lapidary stele rites / abyssal lapidary unity stele / abyssal lapidary catalyst stele / abyssal lapidary radiant stele / abyssal lapidary rituals | 三座石碑仪式（Unity / Catalyst / Radiant）+ 洞穴黑石碑：官方确认（12-10 公告 "Crusher and Stele Rites are now available"、12-28 公告 "effects of a Stele can now be learned upon obtaining the corresponding document"）；社区整理的触发条件（Unity = 对应宝石 + Point Cut；Catalyst = Benitoite Hexagonal Step + 10-23 的 90 天年；Radiant = Pink Diamond Radiant Cut）全部标 `[Community]`；Catalyst 把 3 个矿合成 1 个；Radiant 提升品质一档；费用与升级成本（社区数据）；仪式会抬升 Awareness（12-11 FAQ 提到 Awareness 高时界面会乱） | boss-or-mechanic | P0 | O1, O2, C2 | 1,400 |

### 分组 D｜商人与矿源（Merchants / Mineral Sources）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-merchants-and-sources | abyssal lapidary best merchants / abyssal lapidary best shop allure / abyssal lapidary merchants / abyssal lapidary mineral sources / abyssal lapidary where to buy ores / abyssal lapidary ore merchants | 矿源：Crystalmonger（12-14 公告 "Supply IV"，可买 Lightning Crystal Ore）/ Mineral Hunter / Ore Buyers（收购原石与水晶 — 12-14 公告）/ Mason, Ironmonger（12-14 公告卖 Leeches 与 Blueprint）/ Mason（修 Locked Rooms）/ Auction 内外场（12-10 公告，Master Licence 后开放内部场）/ 以及社区整理的 13+ 商人按执照解锁与「不靠谱」等级（标 `[Community]`）；Allure / 展示柜与执照；用哪个商人买什么（Ore Buyer 只按主矿物出价 — 社区） | boss-or-mechanic | P0 | O1, O2, C1, C2, C3 | 1,400 |

### 分组 E｜制作与蓝图（Crafting / Blueprints）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-crafting-and-blueprints | abyssal lapidary crafting / abyssal lapidary blueprints / abyssal lapidary crafting guide / abyssal lapidary upgrades / abyssal lapidary upgrade license / abyssal lapidary upgrade license guide | 制作链：矿石 → 切割 → 镶嵌 → 珠宝（Rings / Necklaces / Earrings / Tiaras，12-04 公告确认 4 种）；Crusher（12-14 1.0.6 扩 60 kg）、Polishing / Heat Treatment / Corruption Processing（12-10 公告）；12-14 新增 "Crafting Blueprint for the Purification Spike" 与 Mason, Ironmonger 卖的两枚 Extraction Needle Blueprint — 这是官方公告里明确提到 Blueprint 的地方；升级：工具适配性提示（10-23 demo 公告 moncle 比较硬度/韧性）；一张 ≥8 行工具表（Point Chisel / Hammer / Gouge / Shovel / Hand Drill / Precision Chisel / Fretsaw / Dynamite / Head Loupe / Loupe — 均在官方公告出现过）与来源 | boss-or-mechanic | P0 | O1, O2, C1, C2, C3 | 1,300 |

### 分组 F｜结局与成就（Endings / Achievements）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-endings-and-achievements | abyssal lapidary endings / abyssal lapidary endings guide / abyssal lapidary achievement guide / abyssal lapidary how many endings / abyssal lapidary ending 2 | 两个结局：官方成就名 "The Boundless Black Pool"（结局 1）与 "Forget Me Not"（结局 2）— 12-11 1.0.5 公告修了「完成第一个结局后成就没解锁」、12-14 1.0.6 公告修了「Ending 2 不触发」与「Eve of the Coronation 自动存档」；社区整理的两结局触发条件（Pigment Master 的 Shrine Teal ≥ Superb + "Hold Out a Finger"；Master Perfumer 的 "The Lapidary's Scent" 三种地点香味；加冕现场连续选 Struggle 然后 Go home）→ 标 `[Community]`；31 项 Steam 成就的公开清单（appdetails 只给 10 个 highlighted：The Red of Desire / Silver Licence / Gold Licence / Quartz Licence / The First Cervical Vertebra / The Boundless Black Pool / Forget Me Not / My Precious / For a King / The Book of Stones）；成就 bug 修复史 | boss-or-mechanic | P0 | O1, O2, O3, C1, C2, C3 | 1,400 |

### 分组 G｜购买信息（购买前 FAQ）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| abyssal-lapidary-release-date-price-and-platforms | abyssal lapidary release date / abyssal lapidary release time / abyssal lapidary game price / abyssal lapidary steam price / abyssal lapidary price history / abyssal lapidary overall sale price / abyssal lapidary pc steam / abyssal lapidary steam deck / abyssal lapidary steam deck compatibility / abyssal lapidary steam deck reddit / abyssal lapidary steam deck review / abyssal lapidary demo / abyssal lapidary demo playtime / abyssal lapidary demo walkthrough / abyssal lapidary steam key / abyssal lapidary steamdb / abyssal lapidary game switch / abyssal lapidary game xbox / abyssal lapidary game ps5 / abyssal lapidary ps5 release date / abyssal lapidary console release / abyssal lapidary gamepass / abyssal lapidary review reddit / abyssal lapidary game reddit | 购买前信息：2026-12-09 发售（9 Dec, 2026 on Steam）；$17.99 USD，首两周 12% 折扣 $15.83（至 2026-12-23）；Windows only；Steam Deck 兼容项 Playable（非 Verified）；手柄 12-28 加；无 DLC；Demo 已于 12-09 下架、存档可继承；10 语言；31 成就 + Workshop + 云存档；Steam 评测 Very Positive（89% of 2,055 / 英文 91% of 1,097）；同时在线 5,388；无 Switch / Xbox / PS5 / Game Pass | faq | P0 | O1, O2, O4, C1, C2, C3 | 1,400 |

### 路由页（不计 guide；单列不占矩阵行）

| 路由 | 目标搜索词 | 内容 | 素材源 |
|---|---|---|---|
| `/faq`（app/faq/page.tsx） | abyssal lapidary faq / abyssal lapidary game / is abyssal lapidary multiplayer / abyssal lapidary steam deck / abyssal lapidary mods / abyssal lapidary steam workshop / abyssal lapidary console | 14 条购买前问答 + FAQPage JSON-LD | O1, O2, O4, C1, C2 |
| `/tier-list`（app/tier-list/page.tsx） | abyssal lapidary tier list / abyssal lapidary best skills / abyssal lapidary best tools / abyssal lapidary best early tools / abyssal lapidary best cut / abyssal lapidary best allure / abyssal lapidary best way to make money / abyssal lapidary best jewelry / abyssal lapidary best jewelry effects / abyssal lapidary best merchants / abyssal lapidary best skill tree | 编辑优先级排序：4 层：S = 先点技能/先买工具（Head Loupe、点凿、Gouge、Crystalmonger 低风险矿、委托）；A = 执照门槛（金 100 声望 / Quartz 270 声望 / 剪刀 / Crusher / 石碑）；B = 进阶（宝石效果 / 珠宝台 4 种 / Allure 展示柜 / 市集）；C = 后期（12 种凹切、Leech 提纯、Master Licence） + How to Read + Sources + Update Log | O1, O2, C1, C2, C3 |

## P1 候选（D+30 前按数据补，本轮不建）

| 页面名（slug） | 目标搜索词 | 说明 |
|---|---|---|
| abyssal-lapidary-steles-unity-catalyst-radiant | abyssal lapidary steles | 若 steles-rites 页拿到排名，可拆三座石碑各自的触发步骤（但先看 GSC 是否真有独立搜索） |
| abyssal-lapidary-aura-and-awareness | abyssal lapidary awareness / abyssal lapidary high awareness / abyssal lapidary full awareness / abyssal lapidary max awareness / abyssal lapidary lower awareness | Awareness / 疯狂度系统专页（词表里 awareness 类 8 词） |
| abyssal-lapidary-mineral-hunter-leads | abyssal lapidary mineral hunter | Mineral Hunter 线索全表（社区数据） |
| abyssal-lapidary-workshop-mods | abyssal lapidary mods / abyssal lapidary steam workshop | Steam Workshop 使用与安全（官方 12-10 公告警告过恶意模组） |

## P2 候选

| 页面名（slug） | 目标搜索词 | 说明 |
|---|---|---|
| abyssal-lapidary-awakening-corruption | abyssal lapidary corruption / abyssal lapidary crusher | 腐化与 Crusher 详细处理 |
| abyssal-lapidary-troubleshooting | abyssal lapidary error / abyssal lapidary fps | 12-11 FAQ 里有完整的启动错误处理（11c7 / LowLevelFatalError / FatalError）与性能建议 — 可作单独页 |
| abyssal-lapidary-update-history | abyssal lapidary update / abyssal lapidary roadmap | 版本更新史（1.0.5 → 1.0.8） |

### 关键词 ↔ 页面归属（与词库对应）

- **Best/Ranking（14）**：best abilities / best skills / best skill tree → `licenses-and-skill-tree` + `/tier-list`；best early tools → `crafting-and-blueprints` + `/tier-list`；best cut → `gems-and-cuts`；best gems / best gem effects → `ores-and-gems`；best jewelry / best jewelry effects → `gems-and-cuts` + `ores-and-gems`；best merchants / best shop allure → `merchants-and-sources`；best way to make money → `beginner-guide` + `/tier-list`。
- **Build/Class（7）**：skill tree / skill tree guide / skills / abilities / talents / skill points / how to access skill tree / how to use skill points → `licenses-and-skill-tree` + `/tier-list`。
- **Mods（2）**：mods / steam workshop → `/faq`（不建独立页，P1 候选）。
- **Settings/Controls（1）**：steam deck controls → `release-date-price-and-platforms`。
- **Guide/Beginner（18）**：beginner guide / beginner tips / starter guide / starting guide / walkthrough / game guide → `beginner-guide`；ore guide / gem guide → `ores-and-gems`；jewelry guide → `gems-and-cuts`；tool guide → `crafting-and-blueprints`；color guide → `ores-and-gems`；auction guide → `merchants-and-sources`；endings guide → `endings-and-achievements`；achievement guide → `endings-and-achievements`；demo walkthrough → `release-date-price-and-platforms`；wiki guide → 首页/指南。
- **Info/发售平台（29）** → `release-date-price-and-platforms`（全部）；`game reddit` / `review reddit` 词表里出现但只作为社区口径引用，不单建页。
- **Other（26）**：anachronism / anachronistic ore / anachronite / blind mans candle / hush stone / pyramid rock / steles / malachite → `ores-and-gems` + `steles-rites`；awareness / high awareness / full awareness / lower awareness / max awareness / what does awareness do → `beginner-guide` 与 `licenses-and-skill-tree`；corruption / crusher → `ores-and-gems` 与 `crafting-and-blueprints`；gem effects → `ores-and-gems`；upgrade license → `crafting-and-blueprints` 与 `licenses-and-skill-tree`；date de sortie → `release-date-price-and-platforms`；game ai / ai → 仅作为 `release-date-price-and-platforms` 里的说明（开发者 11-20 公告原文：AI 只用于旧原型/没用于美术音频） → 不单建页；console / mobile / gameplay / game console → `release-date-price-and-platforms` 与 `beginner-guide`。
