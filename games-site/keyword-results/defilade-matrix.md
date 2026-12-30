# DEFILADE — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/defilade.md` 词库整理（2026-12-31 采集：原始建议 318 / 去重 252 / 有效词条 172 / 独立词 163 / 近重复变体 9 / 噪声率 31.8% / 品牌锚定率 68.3%；本文件**未重采、未改词库与 `CANDIDATE-POOL.md`**）。
> 素材源见 `keyword-results/defilade-sources.md`（每页 ≥2 源、≥1 官方；官方源 O1–O4，社区源 C1–C3）。事实基准日 **2026-12-31**，游戏版本基准 **Early Access v0.1.281 + 12-29 AI Soldier Logic / Balances Update（最新 Steam 公告 2026-12-29）**。
> 口径：一个搜索意图 = 一行；页型取 `beginner` / `boss-or-mechanic` / `faq` / `nav`；首批 8 篇 P0 guide + `/faq` + `/tier-list` 两个路由页。
> 事实基准（2026-12-31 抓取，Steam appdetails / Steam 商店页 HTML / Steam News API 38 条 / Steam 讨论区 15 帖 + 3 置顶官方帖 / Steam 评测 top+recent / Steam 在线人数 API）：appid **5246700**；开发商=发行商 **RBGames**；**$19.00 USD**（Steam 2026-12-31 抓取 initial 1900 / final 1900 / discount 0）；**2026-12-15 早鸟体验上线**（Steam `release_date` "Dec 15, 2026"；商店页 "Early Access Release Date: Dec 15, 2026"）；**Strategy / Early Access**；Steam 平台 **Windows + macOS**（linux false）；categories：Single-player, Multi-player, PvP, Online PvP, Co-op, Online Co-op, Family Sharing；**2 语言**（English 全音频 + Simplified Chinese）；Steam 评测 **Very Positive — 81% of 5,120**（商店页 HTML 2026-12-31，`summary_num_positive_reviews 4170 / summary_num_reviews 5120`；appdetails `recommendations.total 9318` 为全语言含非 Steam 购买）；同时在线 **13,118**（`GetNumberOfCurrentPlayers`，2026-12-31）；无成就字段、无 demo 字段（demo 已于 2026-12-19 正式下架）；上市前 200,000+ wishlists（2026-10-22 官方公告）。
> 竞争复核：`logs/daily-scan-2026-12-31.json` buildQueue #1（C 池，评测 5112，独立词 163，攻略型 38，攻略型占比 22.1%，P_eff 1<3 gate2 过）；`logs/serp-verdicts.json` defilade 条目（SERP 2026-12-31 复核 P=2.0<3）。**无撞名**：词表里的 `mods star wars / galactic conquest mod / zombie mod` 等是「Defilade 作为通用军事词 + 别的游戏 mod」，不是本作；`definition / etymology / pronunciation / vs enfilade / ww2 / synonym / band` 等是英文单词本义查询（军事术语）— 不建页，在 FAQ 一处说明词义即可。
> **无兑换码**：买断制 EA（Steam is_free false，$19.00），官方渠道与词表均无 codes 词（仅 `defilade cheat codes` 1 条）→ **不建 codes 页**，`--no-codes` 建站；「有没有 code」并入 `release-date-price-and-platforms-faq` 与 `/faq`。
> 数据缺口提示：① 官方未给各兵种/载具的完整数值表（商店页只列特性，公告给部分数值：如 12-15 坦克 20% 更强 / 3 发正面反坦克炮摧毁 / 主炮 115 m 对步兵 264 m 对载具；迫击炮 250 m 等）→ 数值出处的公告日期标注，无出处标 `[Unconfirmed]`；② 武器/载具名只写公告与商店页出现过的（SUV-35 / A-10 / KA-52 / BMP / BMP-3 / Bradley / Leopard 2A4 / Apache / Black Hawk / MAXXPRO / KOZAK / Gepard / ZU-23 / Kub / Verba / Grad / TOS / Scud / 等），未出现的不编；③ 官方 Discord 链接只在 09-22 公告（`discord.gg/chDHHJvj5`），是否仍有效未验 → 标「公告所载链接」；④ 语言数：Steam 2 语言，官方公告说简体中文已覆盖「nearly every word」（原文如此）；⑤ 开发者为单人（公告自称，社区称 solo dev）→ 标官方公告来源。
> 撞名/噪声扫描（163 独立词逐条扫）：军事本义词 ~25 条（definition/meaning/etymology/pronunciation/synonym/vs enfilade/ww2/word origin/army definition/usmc/fire definition/position definition/cover/engagement/security/time/band 等）→ **不建页**；`star wars / star wars galactic conquest / galactic conquest mod / zombie mod / mod star wars / mods star wars / star wars mod / mod thai / mod zombie` → 是别的游戏 mod 撞「defilade」词 → **不建页**，在 FAQ / mods 段标一句「不是本作」；`defilade game mobile / rts mobile / android` → 平台询问并入 FAQ（官方未出手机版）；`defilade rts ps5 / rts xbox / game ps5 / game xbox / game ps5 release date` → 平台询问，FAQ 统一答（Steam appdetails 仅 Windows / macOS）；`defilade wiki` / `game wiki` → 导航页 `/`。

## 页面矩阵（P0，8 篇内容页 + `/faq` + `/tier-list`）

### 分组 A｜入门与上手（Beginner / How to play）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-beginner-guide | defilade beginner guide / defilade tips / defilade tips and tricks / defilade rts tips / defilade game guide / defilade guide reddit / defilade gameplay | 新手上手：这是什么游戏（现代 RTS，三阵营 West/East/Rebels）；开局流程（选阵营 → 建基地 → 兵营/工厂/研究 → 出兵 → 占点）；soldiers AI（自寻掩体、自动治疗、掷绳救人、只知所见所闻）；三大基础操作（小队命令 ATTACK MOVE / SECURE AREA / STOP、钻战壕、建筑内逐层清楼）；**DEPLOY ATGM 等部署耗时、距离**（社区实测）；**难度设置 AI SUPPLY→DIFFICULTY 25%–400%**（12-29 公告）；10 条新手坑（别只靠自动、先看清楚再下令、建筑 HA 要全员、ATGM 先部署、等核心里程碑）；前 30 分钟 checklist | beginner | P0 | O1, O2, O3, C2, C3 | 1,500 |
| defilade-soldier-ai-guide | defilade ai / defilade game ai / defilade rts ai / defilade ai types / defilade ai reddit | Soldier AI 全解：官方「SOLDIERS THAT THINK & PLAN」原文要点 — 每个士兵的 aggression / discipline / patience / reaction time；遮体位置评估（**单人 26 个掩体位 → 1 vs 52 检查**）；**100vs100 10 秒 36,300 次掩体评估 / 20,669 次阻挡线检查 / 5,980 次隐藏/探头检查**；士气、投降（建筑内不投降）、呼叫医疗、绳索救援、麻药包扎、**rifle jam**；官方 12-29 AI Soldier Logic（百条小修复：战壕/房屋/屋顶不再爬出来、CLEAR BUILDING、HOUSE ASSAULT 全员进、屋顶先丢手雷）；**100、500 士兵的算力对比表**；GAMBIT AI / ECHELON / DEM / SPEARHEAD 指挥官区别（社区汇总+官方公告，标 Community） | boss-or-mechanic | P0 | O1, O2, C3, C2 | 1,500 |

### 分组 B｜模式、阵营与单位（Modes / Factions / Units）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-game-modes-and-factions | defilade game modes / defilade modes / defilade modes explained / defilade rts factions / defilade game factions / defilade game units / defilade rts units / defilade unit guide | 游戏模式与三大阵营：**SKIRMISH / FRONTLINES / DEFEND / SANDBOX / 多人（SKIRMISH RTS + FRONTLINES + Quick Match）**；三阵营（West / East / Rebels）官方原文特性（West：A-10 Warthog / Leopard 2A4 / Bradley / Apache / Black Hawk / 自制录音 GAU-8；East：SU-35 / KA-52 / Grad / TOS / Scud / BMP-3）；**Rebels**：tunnel networks / IED / land drones / 可把 RPG+AA 堆在任意载具上；DEFEND 模式：守 HQ 抗波次、bridge tank、wave 红箭头；FRONTLINES：约 1 小时战争、truck supply、bridge tank、CARRY ON；**单位清单来自官方公告名**（不做假表）；快速匹配 1v1/2v2（12-17 公告） | boss-or-mechanic | P0 | O1, O2, C2, C3 | 1,500 |
| defilade-trenches-buildings-cover | defilade trenches / defilade trench / defilade building / defilade cover / defilade sandbox / defilade shields / defilade defenses | 战壕、建筑与掩体：战壕系统（曲折墙、木料、沙袋、修战壕、**cave in** 被大炮弹塌 12-15 公告）；**12 条防御设施**（Mines, Barbwire, Tank traps, Machine gun nests, tank trenches, trench bunkers, netting against FPV drones, blast wall 可叠两层 12-13 公告、Hesco、FOB walls、wire、tank traps）；建筑逐层清楼（12-29 公告：进去一层层到屋顶、CLEAR BUILDING、 HOUSE ASSAULT 全员进、屋顶先手雷）；建筑可拆（12-09 公告 建筑会倒、有烟有瓦砾）；掩体/视线（CTRL 看视野，12-15 公告；烟雾；sandstorm 12-28 公告）；**新沙漠地图**（12-28：山地、山洞、绿洲、沙尘暴、旗子在洞里） | boss-or-mechanic | P0 | O1, O2, C3, C2 | 1,400 |

### 分组 C｜特种兵种与武器（Air / Vehicles / Drone）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-air-and-vehicles-guide | defilade guided bomb / defilade air strike / defilade helicopter / defilade tanks / defilade vehicles / defilade drone | 空中与载具：直升机/喷气机（SU-35 East / A-10 West，helipad 上造，圈选目标）；**guided bomb / napalm strike / mine drop（B-52 撒雷）/ carpet bomb / naval?**；**C-RAM 每个 HQ**（12-13 公告，打掉火箭、炮弹、炸弹、无人机）；**坦克直接火（Direct Fire：F）**、倒车、炮塔跟鼠标 12-21 公告；**bridge tank**（DEFEND / FRONTLINES 架桥）、**Ambulance + medics 12-17 公告**、**pop smoke 12-17**；防空（Gepard/ZU-23/Kub/Verba 12-18 公告）；**FPV 无人机**（12-29 v0.1.281：每 15 秒每基地 1 架，最多 4 架待命；之前每秒一架）；数值表；**单位名称全部出自官方公告** | boss-or-mechanic | P0 | O1, O2, C2, C1 | 1,400 |

### 分组 D｜版本与补丁（Patch / Roadmap）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-patch-notes-and-roadmap | defilade update / defilade updates / defilade update today / defilade game update / defilade early access / defilade release date / defilade rts release date / defilade release date | 版本与路线：**12-29 AI Soldier Logic & Balances Update**（百条 AI 修复、DIFFICULTY 25–400%、防空 +10%、Grad +20%、榴弹炮 −15%）；**12-29 v0.1.281**（FPV 15 秒 → 1 架）、**12-28 新沙漠图**、**12-26 v0.1.277**（一次 9.9k 字修复清单）、**12-25 圣诞更新**（最快性能更新 + Realistic Autumn V2 + PULL DOWN + army cap）、**12-25 GAMBIT AI v0.1.275**、**12-21 v0.1.261**（Direct Fire、tunnel barracks、IED 4 秒）、**12-20 v0.1.256**（存档上线）、**12-19 demo 下线**、**12-18 v0.1.250**（坦克 20% 更强 / 数值表）、**12-17 v0.1.247–249**（wiki in-game / Quick Match / ambulance）、**12-16**、**12-15 上线日 v0.1.239–240**；**发布后 15 天 20+ 补丁**时间线表；**EA 阶段 roadmap**（12-25 公告：Infantry mode 即将来临「coming soon to single player」，playtesters 在测 [Unconfirmed 日期]）；官方「huge update on 12-29」与 wishlists 11 万→20 万 里程碑 | boss-or-mechanic | P0 | O1, O2, C2, C3 | 1,500 |

### 分组 E｜购买前 FAQ（Release / Price / Platforms / Review）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-release-date-price-and-platforms-faq | defilade release date / defilade price / defilade game price / defilade early access price / defilade launch price / defilade steam / defilade game steam / defilade pc game release date / defilade steam deck / defilade steam machine / defilade ps5 / defilade game ps5 / defilade game xbox / defilade rts xbox / defilade rts ps5 / defilade review / defilade game review / defilade steam reviews / defilade steam charts / defilade player count / defilade active players / defilade demo / defilade steam demo / defilade demo steam / defilade steam key / defilade rts price / defilade release date price | 购买前信息：**2026-12-15 EA 上线**（Steam）；**$19.00 USD** 无折扣（12-31 抓取）；Steam 平台 **Windows 10/11 64-bit + macOS 13 Ventura Apple Silicon**；Steam Deck/Machine：商店页未标 [Unconfirmed]；**无 PS5 / Xbox / 手机版**（官方渠道未见）；**无 demo**（2026-12-19 正式下线）；**评测 Very Positive 81% of 5,120**；**同时在线 13,118**（12-31）；**2 语言（English + 简体中文）**；**无兑换码**；DLC 不是内容 DLC（5383330 是 `Defilade Playtest`，10-23 上架）；系统要求全表；AI Generated Content 披露；FAQ 里点名「star wars / zombie mod 不是本作」「军事词义 enfilade vs defilade」「怎么念」；**价格历史未取到 [Unconfirmed]** | faq | P0 | O1, O2, O4, C1 | 1,400 |

### 分组 F｜联机与合作（Multiplayer / Co-op）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-multiplayer-and-coop | defilade multiplayer / defilade co op / defilade demo coop / defilade demo multiplayer / defilade game multiplayer / defilade multiplayer mod / defilade max players / defilade players / how many players is defilade / defilade player count / defilade steam player count / defilade multiplayer not working | 联机与 co-op：1v1 到 3v3 座位、Quick Match（1v1/2v2）、lobby search、密码 / kick / army cap、version 匹配、co-op 合作打 AI（DEFEND co-op 全员 West）、FRONTLINES 多人、房间 50 条上限、**最大玩家数 [Unconfirmed]**；「defilade multiplayer mod」不是本作 → 不建 mod 页 | faq | P0 | O1, O2, C2 | 1,200 |

### 路由页（不计 guide；单列不占矩阵行）

| 路由 | 目标搜索词 | 内容 | 素材源 |
|---|---|---|---|
| `/faq`（app/faq/page.tsx） | defilade faq / defilade game / is defilade on ps5 / is defilade multiplayer / defilade steam deck / defilade steam key / defilade price / defilade demo | 14–16 条购买前问答（短问短答）+ FAQPage JSON-LD + Q&A 内链到 8 篇 guide | O1, O2, O4, C1 |
| `/tier-list`（app/tier-list/page.tsx） | defilade tier list / defilade best faction / defilade best units / defilade best commander | **编辑优先级排序（不是 datamine 排行）**：S/A/B/C 四层 = 三阵营（West / East / Rebels）+ 重点单位/指挥官优先级 + How to Read + Sources + Update Log（每条写清官方出处或 editoral；写明官方未公布胜率表） | O1, O2, C1, C2 |

## P1 候选（D+30 前按数据补，本轮不建）

| 页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源 | 目标词数 |
|---|---|---|---|---|---|---|
| defilade-troubleshooting | defilade crashing / defilade not starting / defilade wont start / defilade demo crashing / defilade demo not launching / defilade demo not working / defilade demo not responding / defilade multiplayer not working | 崩溃/启动/联机（12-21 公告 RX 5000 卡死、12-15 开局冻屏、Steam 讨论区「不能启动」） | faq | P1 | O2, C2 | 900 |
| defilade-mod-and-workshop | defilade mods / defilade mod support / defilade steam workshop / defilade mods not working / defilade mods nexus | Mod 支持现状（12-26 公告 bug 报告里问 "whether your game is modded" 说明有 mod 存在；Steam Workshop 未见）、**题头标注 star wars/zombie mod 不是本作** | faq | P2 | O2, C1, C2 | 800 |
| defilade-campaign-and-ai-generals | defilade campaign / defilade gambit / defilade echelon / defilade dem / defilade bots | AI 指挥官 GAMBIT / ECHELON / DEM / SPEARHEAD；AI 玩家行为；「campaign」是否已出 [Unconfirmed] | boss-or-mechanic | P2 | O2, C2 | 900 |
