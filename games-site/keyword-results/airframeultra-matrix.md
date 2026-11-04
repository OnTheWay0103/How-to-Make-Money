# Airframe Ultra — 页面矩阵（词 → 页 → 意图 → 素材源 → 优先级）

> 生成日期：2026-11-05 | 依据：`keyword-results/airframeultra.md`（28 条有效词，采集 2026-11-03）
> 游戏：**Airframe Ultra**（Steam appid 2522120，Videocult 开发 / Akupara Games 发行，2026-11-05 发售，Action / Indie / Racing，Windows）
> 素材源编号（O1… / E1…）全部指向 `keyword-results/airframeultra-sources.md`。

## 结论

**结论：素材足够，可建站（7 页 P0）。**

满足「≥2 独立来源且 ≥1 官方」硬门槛的页面共 **9 个**（P0 7 个 + P1 2 个），超过门槛要求的 5 个。
每个 P0 页至少 4 个来源、至少 3 个官方文档，无一页依赖竞对内容。

## 需求信号与风险（建站前必须知道）

| 项 | 实测 | 影响 |
|---|---|---|
| 有效词 | 28 条 | 过「≥20」门禁 |
| 攻略型词占比 | **18%**（5/28） | 按 `docs/STRATEGY-选词与评分.md` §2.6，**需求封顶 3 分**；本矩阵如实反映：P0 里 FAQ/平台类占 3 页，不硬凑攻略页 |
| `codes` / `tier list` / `best build` / `characters` / `update` / `skills` 后缀 | **全部 0 条** | 不做 codes 页；不做独立 tier-list 页（武器排行并入战斗页） |
| 品牌污染 | 低（`Airframe Ultra` 是游戏专名） | 全站标题可直用品牌词；仅 `airframe ultra light titanium` 是 JINS 眼镜噪声，已剔除 |
| 发售状态 | 抓取时 Steam `coming_soon: true`，`release_date: "5 Nov, 2026"`，`price_overview: null` | 价格只能引官方 Devlog（$12.99），不能引 Steam API |
| 竞对 | `airframeultra.wiki` 已上线约 32 页英文内容（含 Airframes/Weapons tier list、Tracks、Controls） | 只作**需求存在**的证据，**不作事实来源**；其机型数值 MUST NOT 引用 |

> 说明：`airframe ultra maps`、武器/机型类词未被 Google Suggest 命中（该游戏词量太小），
> 相应页面的需求证据来自**官方公告里被反复讨论的系统** + 竞对站点已建分区。矩阵中已逐条标注证据类型，
> 建站协调员可据此降级或删行，**不得把「竞对建了这页」当成搜索量数据**。

## P0（首批必建，7 页）

### 组 A — 入门与比赛循环

| 页面名（slug）<br>页面标题 | 目标搜索词（来源） | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `beginner-guide`<br>Airframe Ultra Beginner Guide: Circuits, Reputation and Your First Races | `airframe ultra guide`（google_suggest:后缀:tips） | 第一次进游戏怎么玩：Gutter 起步 → Circuit（三局制）→ 声望/XP → 前两小时该做什么 | beginner | **P0** | O3、O4、O7、E1、E2 | 1,400 |

### 组 B — 战斗与武器

| 页面名（slug）<br>页面标题 | 目标搜索词（来源） | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `weapons-and-combat`<br>Airframe Ultra Weapons & Combat Guide: Melee, Guns and On-Foot Brawls | `airframe ultra gameplay`（google_suggest:后缀:guide / 后缀:multiplayer / 后缀:release date / 后缀:tips / 品牌+game / 探针:ps5） | 打架到底怎么打：近战 / 远程 / 特殊 / 投掷四类武器、赛车与站斗两个阶段的差别、被打下车后怎么办 | boss-or-mechanic | **P0** | O5、O6、O12、O14、E1、E2 | 1,500 |

### 组 C — 飞行器与改装

| 页面名（slug）<br>页面标题 | 目标搜索词（来源） | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `airframes-guide`<br>Airframe Ultra Airframes Guide: Bluntnose, Hopper, Vector and Cruiser | `airframe ultra wiki`（google_suggest:裸词）<br>〔映射说明见下〕 | 游戏里有哪些 airframe、各自定位差异、怎么用零件自己装一台、车与骑手分开的血条是什么意思 | nav | **P0** | O5、O6、O9、O14、O3、E1 | 1,400 |

> **`airframe ultra wiki` 映射说明**：Suggest 未返回任何机型名查询（`characters` 后缀 0 条），
> 但「wiki」意图在发售 5 天内的游戏上等价于「给我一份机型/内容总览」，且竞对 `airframeultra.wiki`
> 已用 Airframes 分区承接该需求。因此本行把 `airframe ultra wiki` 指给机型总览页，
> **首页仍应以 `airframe ultra` / `airframe ultra game` 为主词**，否则会与本行自噬。
> 若上线后 GSC 显示 wiki 词实际落在首页，把本行目标词改为 `airframe ultra game` 并同步首页。

### 组 D — 多人联机

| 页面名（slug）<br>页面标题 | 目标搜索词（来源） | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `multiplayer-guide`<br>Airframe Ultra Multiplayer Guide: Split-Screen, Online and Private Lobbies | `airframe ultra demo multiplayer`（google_suggest:后缀:demo + 后缀:multiplayer，该批次共返回 8 条） | 怎么和朋友一起玩：本地分屏 / 在线、公开房与私房、房主能改什么设置、有没有跨平台 | faq | **P0** | O1、O4、O7、O13、E1 | 1,300 |

### 组 E — 购买、平台与配置

| 页面名（slug）<br>页面标题 | 目标搜索词（来源） | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `system-requirements`<br>Airframe Ultra System Requirements: Minimum, Recommended and Steam Deck | `airframe ultra steam deck`（google_suggest:探针:steam） | 我的机器跑得动吗：最低/推荐配置原文、Windows-only、Steam Deck 现在什么状态 | faq | **P0** | O1、O2、O19、E3 | 1,200 |
| `release-price-platforms`<br>Airframe Ultra Release Date, Price and Platforms (PS5, Switch, PC) | `airframe ultra release date`（google_suggest:11 轮命中，是本品最强词）<br>+ `airframe ultra ps5`、`airframe ultra switch`、`airframe ultra console`、`airframe ultra steam` | 什么时候出、多少钱、在哪些平台、有没有 PS5 / Switch 版 | faq | **P0** | O1、O3、O10、O17、E3、E4 | 1,300 |
| `demo-and-playtest`<br>Airframe Ultra Demo and Playtest: Is It Still Available? | `airframe ultra demo`（google_suggest:裸词 + 后缀:demo）<br>+ `airframe ultra demo download`、`airframe ultra beta`、`airframe ultra open beta`、`airframe ultra playtest` | 现在还能不能试玩、demo 里有什么、beta 和 demo 是不是同一个东西 | faq | **P0** | O2、O7、O8、O9、O11 | 1,200 |

## P1（首批之后，按 D+30 数据再排）

### 组 F — 地图与操作

| 页面名（slug）<br>页面标题 | 目标搜索词（来源） | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `maps-and-tracks`<br>Airframe Ultra Maps and Tracks Guide | `airframe ultra maps`（google_suggest:裸词，页型已标 4 核心机制） | 一共有哪些赛道、每条赛道的地形与机制差异（Storm Drain 下雨、Estate 庄园、Quarry 采石场） | boss-or-mechanic | P1 | O3、O6、O7、O16、E1、E2 | 1,400 |
| `movement-and-controls`<br>Airframe Ultra Controls and Movement Guide (Airbrake, Boost, On-Foot Tech) | `airframe ultra movement guide`（google_suggest:后缀:guide） | 怎么开得更好：boost/过热、airbrake、下车后的移动与格斗操作、按键可改吗 | beginner | P1 | O3、O6、O7、O15、O16、E1、E2 | 1,200 |

## P2（按数据再加）

| 页面名（slug）<br>页面标题 | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源 | 备注 |
|---|---|---|---|---|---|---|
| `patch-notes-and-devlog`<br>Airframe Ultra Patch Notes and Devlog History | `airframe ultra devlog`（google_suggest:后缀:demo） | 官方到现在改过什么、更新节奏是什么 | faq | P2 | O3、O4、O11 + O13 | 官方 news feed 足够撑 1,200 词；**但发售 5 天内没有读者**，等第一次 balance patch 再建 |

## 明确不做

| 词 / 页 | 原因 |
|---|---|
| `airframe ultra light titanium` | **已确认为 JINS 眼镜产品线**（us.jins.com 等零售页），与游戏无关 —— 必须从词表剔除 |
| `airframe ultra codes` | Suggest 返回 0 条，无需求。官方确有「beta 参与者兑换码系统」（O4），但那是定向发码、不是公开码池，写成 codes 页属骗点击 |
| `airframe ultra tier list`（独立页） | Suggest 0 条；**不按 tier list 关键词做页**。模板自带的 `/tier-list` 路由保留（导航完整性），内容只写「先练什么」的编辑优先级、并标注 non-datamined，不追 `tier list` 意图；机型数据并入 `airframes-guide`，武器并入 `weapons-and-combat`，避免自噬 |
| `airframe ultra game engine` | **无任何官方来源**提到引擎；模型记忆不可作依据 → 不写 |
| `airframe ultra ost` / `airframe ultra music`（独立页） | 官方只在 O14 里提过「James 做了音乐」，无曲目表、无 OST 发行信息，撑不起 1,200 词 → 暂不做，等官方 OST 公告 |
| `airframe ultra reddit` / `airframe ultra discord` | 导航型意图，不建页；Discord 链接并入 `demo-and-playtest` 与 `multiplayer-guide` |
| `airframe ultra steam charts` / `airframe ultra trailer` | 不构成独立搜索意图（trailer 并入 `release-price-platforms` 的媒体区） |
| `airframe ultra mods`（Steam Workshop 页） | Steam 分类里**没有 Steam Workshop**，官方 Q&A 只说过「会考虑 modder，但优先防止 mod 影响匹配」（O13）→ 写 mods 页就是编造。**mod 只在 `airframes-guide` 里按「游戏内改装件」口径写**（O9 的 bike building） |

## 页型覆盖检查

| 要求页型 | 落地页 | 状态 |
|---|---|---|
| beginner | `beginner-guide` | ✅ P0 |
| weapons-combat | `weapons-and-combat` | ✅ P0 |
| airframes-mods | `airframes-guide` | ✅ P0（mods 走「游戏内改装」口径） |
| multiplayer | `multiplayer-guide` | ✅ P0 |
| system-requirements | `system-requirements` | ✅ P0 |
| FAQ | `release-price-platforms`、`demo-and-playtest` | ✅ P0 |

## 内链结构

```
beginner-guide ──┬── weapons-and-combat
                 ├── airframes-guide
                 ├── multiplayer-guide
                 └── demo-and-playtest

release-price-platforms ──┬── system-requirements
                          └── demo-and-playtest

maps-and-tracks (P1) ──── movement-and-controls (P1) ──── beginner-guide
```

每篇正文内链 3–5 条，全部指向本表内已存在的 slug；P1 页上线前不得被 P0 页链接（避免死链）。

## 首批字数核算

7 个 P0 页合计 **9,300 词**（≥8,000 门槛），单篇最低 1,200 词（≥1,200 门槛）。可一次建站。
