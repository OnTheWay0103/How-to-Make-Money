# Meltdown Crew — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/meltdowncrew.md` 词库整理（2027-01-01 采集：原始建议 228 / 去重 152 / 有效词条 81 / 独立词 77 / 近重复变体 4 / 噪声率 46.7% / 品牌锚定率 53.3%；本文件**未重采、未改词库与 `CANDIDATE-POOL.md`**）。
> 素材源见 `keyword-results/meltdowncrew-sources.md`（每页 ≥2 源、≥1 官方；官方源 O1–O5，社区源 C1–C4）。事实基准日 **2027-01-01**，游戏版本基准 **2026-12-15 最新 Steam 公告（Cart & Door Improvements）；全量公告 8 条（2026-06-17 → 2026-12-15）**。
> 口径：一个搜索意图 = 一行；页型取 `beginner` / `boss-or-mechanic` / `faq` / `nav`；首批 8 篇 P0 guide + `/faq` + `/tier-list` 两个路由页。
> 事实基准（2027-01-01 抓取，Steam appdetails appid 4824220 / 商店页 HTML / Steam News API 8 条 / Steam 讨论区 15 帖 + 创作者讨论区 / Steam 评测英文 top 页 / 全局成就 API / GetNumberOfCurrentPlayers / DLC 4857280 + 5696190 / 官网 meltdowncrew.com）：appid **4824220**；开发商=发行商 **Duhndal**；**$7.99 USD**（initial 799 / final 799 / discount 0）；**2026-12-10 发售**（非 EA，`coming_soon: false`）；**Action / Simulation / Strategy**；Steam 平台 **Windows**（mac/linux false）；categories：Single-player, Multi-player, Co-op, Online Co-op, Steam Achievements, Camera Comfort, Custom Volume Controls, Adjustable Difficulty, Playable without Timed Input, Stereo Sound, Surround Sound, Steam Cloud, Family Sharing；**13 语言**（English 全音频 + fr/it/de/es-ES/cs/pl/pt-BR/ru/tr/da/zh-CN/zh-TW）；评测 **Very Positive — 85% of the 584 user reviews**（商店页 HTML：499 positive / 584 total）；同时在线 **378**（`GetNumberOfCurrentPlayers` 2027-01-01）；8 个成就（全局百分比 API）；DLC 5696190 = Meltdown Crew - Supporter Pack $2.99；4857280 = Meltdown Crew Playtest（独立 appid）；上市前 200,000 wishlists（2026-12-08 官方公告）。
> 竞争复核：`logs/daily-scan-2027-01-01.json` buildQueue（C 池，D+21，评测 584，独立词 77，攻略型 36，攻略型占比 46.8%，闸门 1 过；P_eff 1.5<3 闸门 2 过）；`logs/serp-verdicts.json` meltdowncrew 条目。
> **无兑换码**：买断制（Steam is_free false，$7.99），官方渠道无 promo code → **不建 codes 页**，`--no-codes` 建站；词表里的 20 个 code 词是**游戏内门禁/保险库/秘密门 keypad 密码**（in-game puzzle answers），归入 `meltdown-crew-door-codes` 一页。
> 撞名/噪声：词表已剔 69 条无关词（`meltdown ...` 同名电影/Minecraft/GTA/Netflix 等）；`meltdown crew and co` 是别的词组 → 不建页；`meltdown crew elevator` / `control rods jumping` / `drain coolant` 归入冷却系统页回答。

## 页面矩阵（P0，8 篇内容页 + `/faq` + `/tier-list`）

### 分组 A｜入门与上手（Beginner / How to play）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| meltdown-crew-beginner-guide | meltdown crew how to play / meltdown crew game how to play / meltdown crew how to start / meltdown crew guide / meltdown crew tips / how to play meltdown crew demo | 新手上手：这是什么游戏（1980s 核反应堆在线合作，1–6 人）；一个 shift 怎么打（控制室 → 冷却 → 反应堆 → 涡轮 → 卖出电力 → 升级）；控制室与电话/对讲；燃料棒脆弱（物理）; 停电与保险丝; 单人怎么做；常见新手坑（清单表） | beginner | P0 | O1, O4, O5, C1, C2 | 1,500 |

### 分组 B｜核心机制（Reactor / Cooling / Fuel rods / Turbine）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| meltdown-crew-cooling-and-turbine | meltdown crew how to drain coolant room / meltdown crew elevator / meltdown crew gameplay / meltdown crew full game | 冷却与涡轮怎么运作：冷却水位调整、冷却泵压力泄放、涡轮房（Turbine，Freeplay 可关）、发电与卖电、停电/保险丝、常见失败（过热→meltdown）| boss-or-mechanic | P0 | O1, O2, O4, C1, C2 | 1,500 |
| meltdown-crew-fuel-rods | meltdown crew fuel rods / meltdown crew gameplay / meltdown crew full game / meltdown crew guide | 燃料棒（Mercury / Xenon / Bohrium 等官方公告点名）、寿命、插入/更换/丢弃（物理、脆弱）、升级棒（12-14: Mercury and Xenon infused fuel rods 寿命增加）、价格（Mercury floppy disk 7,500→3,000 12-11）；数据表 | boss-or-mechanic | P0 | O1, O2, O3, C1, C2 | 1,500 |
| meltdown-crew-upgrades | meltdown crew upgrades / meltdown crew floppy disk / meltdown crew money / meltdown crew how to make money | 升级与设备：能量市场（卖电价格）、升级项（fuel rods / new equipment）、价格、Freeplay 全解锁、金钱管理（采购限制 12-14）| boss-or-mechanic | P0 | O1, O2, O4, C1, C2 | 1,500 |

### 分组 C｜联机与其它模式（Co-op / Freeplay / Achievements）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| meltdown-crew-coop-and-multiplayer | meltdown crew how many players / how many players is meltdown crew / meltdown crew players / meltdown crew multiplayer / meltdown crew more players / meltdown crew more players mod / meltdown crew demo multiplayer / meltdown crew single player | 几个人能玩、怎么联机：最多 6 人（你 + 5 位朋友）；Online Co-op、Single-player；邀请码（12-14）、公开大厅采购限制（12-14）、近距离语音 + 电话；能不能超过 6 人（mod 不存在）；单人和多人差异 | faq | P0 | O1, O2, O3, C1, C2 | 1,400 |

### 分组 D｜发售 / 价格 / 平台 / 版本（Release / Patch）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| meltdown-crew-release-date-price-and-platforms | meltdown crew release date / meltdown crew price / meltdown crew game price / meltdown crew steam / meltdown crew ps5 / meltdown crew xbox / meltdown crew demo / meltdown crew demo removed / meltdown crew demo release date / meltdown crew expected price / meltdown crew playtime / meltdown crew steam charts | 发售日期 2026-12-10、价格 $7.99、DLC Supporter Pack $2.99、平台 Windows only（无 PS5/Xbox）、demo 现状（Next Fest 10-19→26、Steam 上是否还在）、系统需求、语言、Steam 评测 85%/584、在线人数 378、通关 30 天 [Community]、下载大小/是否免费 | faq | P0 | O1, O2, O4, C1, C2 | 1,500 |
| meltdown-crew-door-codes | meltdown crew door code / meltdown crew bunker code / meltdown crew blast door code / meltdown crew keypad code / meltdown crew secret door code / meltdown crew vault code / meltdown crew code to door / meltdown crew door password / meltdown crew pin code / meltdown crew lobby door code / meltdown crew key code / meltdown crew room code | 游戏内门禁密码：哪些门有 keypad、code 从哪来（文件中找/终端）、secret door 存在且给成就（12-14 修复：只有 host 给成就）、是否可改、不是兑换码 | codes（实际上 in-game puzzle，不是 promo codes）→ 按规则 codes 页只能一页；页型用 `boss-or-mechanic`（不写兑换码）| P0 | O2, O3, C1, C4 | 1,400 |
| meltdown-crew-patch-notes-and-roadmap | meltdown crew update / meltdown crew patch notes / meltdown crew roadmap / meltdown crew freeplay / meltdown crew invite code / meltdown crew full game / meltdown crew how to start | 更新与路线：8 条官方公告时间线（06-17 Discord playtest → 09-29 Next Fest → 12-08 200k wishlists → 12-10 发售 → 12-11 平衡补丁 → 12-12 中文本地化 → 12-14 Freeplay + 邀请码 + 采购限制 → 12-15 推车与门）；Freeplay 自定义项表；各补丁对单人/多人/单人的影响；官方说「会继续更新」 | boss-or-mechanic | P0 | O2, O3, C1, C2 | 1,500 |

## 未建（P1 / P2，D+30 视数据补）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| meltdown-crew-demo-guide | meltdown crew demo / how to get meltdown crew demo / meltdown crew demo steam / how many shifts are in meltdown crew demo / meltdown crew demo end / meltdown crew demo length / meltdown crew demo removed | demo 现状与内容：Next Fest 版、是否下架、demo 能玩几个 shift —— Steam 页已无 demo 入口，需再核 | faq | P1 | O2, O1, C1 | 1,000 |
| meltdown-crew-achievements | meltdown crew achievements / meltdown crew secret door achievement | 8 个成就列表 + 全局完成率（API）+ 解锁线索（secret door） | faq | P1 | O1, O5, C1 | 1,000 |
| meltdown-crew-fixes-and-bugs | meltdown crew crashing / meltdown crew game control rods jumping / meltdown crew elevator / meltdown crew locked door / meltdown crew single player / meltdown crew playtime | 常见 bug 与已修列表（12-11 / 12-14 / 12-15 补丁逐条）；单人模式差异（12-11 补丁）；未提及词（elevator / control rods jumping）标 [Unconfirmed] | boss-or-mechanic | P1 | O2, C1, C2 | 1,000 |
