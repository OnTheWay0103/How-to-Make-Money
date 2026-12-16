# TYR — 页面矩阵（首批 P0）

> 交付：关键词研究员 → 建站协调员核对。来源词库 `keyword-results/tyr.md`（2026-12-16 采集：原始建议 395 / 去重 352 / 有效词条 287 / 独立词 280 / 攻略型词 69 / 噪声率 18.5% / 品牌锚定率 81.5% / 请求失败 0；本文件未重采、未改词库与 `CANDIDATE-POOL.md`）。
> 素材源见 `keyword-results/tyr-sources.md`（每页 ≥2 源、≥1 官方；源编号 O1–O6 官方 / B1–B4 社区与媒体）。
> 口径：一个搜索意图 = 一行；页型取 `beginner` / `boss-or-mechanic` / `tier-list` / `faq`；`codes` 类不做（F2P，无游戏内兑换码；词表 `tyr cup codes roblox` / `tyr shoes discount code` / `tyr athlete codes` 均为撞名，`--no-codes` 建站，模板 codes 文案已清）。
> 事实基准日 2026-12-16；发售日 2026-09-02（Early Access）、免费游玩（`is_free: true`）、开发商/发行商 Stoke Games、Steam appid 2445260、4,292 条评测 Very Positive（2026-12-16 商店页）、仅 Windows、Steam Deck Playable（resolved_category 2）。
> 竞争复核：`logs/serp-verdicts.json` 中 tyr `P=1`（探测 0；SERP tyrhq.com 专属站，按薄站 0.5~1 计；无 Fextralife/Game8/IGN/Fandom 专属 hub）→ `P_eff=1 < 3`，可建。
> 撞名提示：词表中大量 `tyr shoes / cxt / lifting shoes / goggles / swimwear / size guide / share price / asx / cup codes / god of war / gow / smite / wow / warcraft / marvel / band / dnd` 非本作（北欧神 Tyr、举重鞋品牌 TYR、Tyr 股票、Roblox Tyr Cup、God of War 角色等）；本矩阵按「本作 = Steam 2026-09-02 EA 的 Tyr 坦克射击游戏（appid 2445260）」归因，非本作意图不建页、不伪造功能。
> 生命周期：脚本判 **长期候选**（绿灯：多人/在线 PvP、近 90 天更新 5 天前、模拟/经营/沙盒标签；红灯 0；未核：Build/职业/卡组深度、评测是否集中首月）→ 主 Agent 人工判：每车独立科技树 + 弹药/组件槽 + 基石科技 + 20+ 坦克 = Build 深度明确 → **长期候选**（首批 8 页，D+30 扩到 15–20 页，之后每版本/每月补 1–2 页）。

## 页面矩阵（P0，8 篇内容页）

### 分组 A｜发售、价格、平台与版本（Release, Price, Platforms & Updates）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| release-date-platforms | tyr release date / tyr game release / tyr game release date / tyr full release date / tyr early access date / tyr early access release date / tyr release time / tyr game price / tyr game platforms / tyr game ps5 / tyr game xbox / tyr game console / tyr console release / tyr steam deck / tyr game steam / tyr game steam charts / tyr steam player count / tyr game review | 发售日、价格、平台与配置：2026-09-02 进入 Early Access（Steam appdetails release_date "Sep 2, 2026"）；免费游玩（is_free true），唯一付费 DLC 为 $14.99 的 Tyr Founder's Pack（3,000 Gold + Founder 称号 + Golden Founder 吊饰，EA 期间临时提供）；仅 Windows（Win10/11 64-bit，i7-8700K/Ryzen 5 5600X，8 GB 内存，GTX 1070/RX 580，DX12，宽带上网，4 GB 空间；推荐 16 GB + RTX 2060/RX 5600 XT）；无 PS5/Xbox/主机版官方 listing；Steam Deck Playable 但带 4 条兼容提示；开发者 Stoke Games（自研自发）；官方规划 EA 约 12 个月（2026-08-27 公告）；评测 4,292 条 Very Positive（2026-12-16 商店页）；游戏内花钱只买外观、无 pay-to-win、无 Battlepass；仅 6 种语言，英文含完整音频；4 条评测/价格相关关键结论全部带源 | faq | P0 | O1 Steam 商店页/API；O2 Steam News API（2026-08-27 / 2026-09-02 公告）；O3 DLC appdetails；O4 Steam Deck 兼容 API；O5 Steam 商店页评测摘要 | 1,500 |
| updates-patch-notes | tyr update / tyr updates / tyr patch notes / tyr playtest / tyr playtest dates / tyr playtest end / tyr playtest time / tyr full release / tyr game engine / tyr game discord | Tyr 的版本节奏与 Early Access 时间线：2026-05→08 多轮公开 playtest（5/16、5/30、6/12–6/26、7/10–8/16、8/27–9/1）；2026-09-02 EA 上线；「月度大更 + 月中平衡小补丁」节奏；9/24 Core 地图 + 8 人小队 + Discord 解绑；10/22 Tricera 转正 + Contracts + Ranked Pre-Season 1 + 护甲/伪装大改；11/19 Terrapin 进 Alpha + Map Influence + 组件改动；11/24 The Ignite Update 预告；12/3 平衡补丁（Alecto/Phantom/Seeker/Tempest/Terrapin）+ 5 语种；12/10 宣布 **Ignite Update 12 月 17 日上线**（Expanse 地图、Pyre 新 Alpha 中坦、Salute Banners、Fuse 转正、新 Ranked 赛季、节日活动）；之后 2027-01 月中平衡补丁；Discord 为官方反馈渠道（加入 Alpha Program 需 Discord）；开发引擎未公布 [Unconfirmed] | faq | P0 | O1 Steam 商店页/API；O2 Steam News API（2026-05-18→2026-12-10 共 52 条公告） | 1,500 |

### 分组 B｜新手入门（Onboarding）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| beginner-guide | tyr guide / tyr game guide / tyr guide tank / tyr tips / tyr tips and tricks / tyr playtest builds / tyr gameplay / tyr tank shooter / tyr tank game | 新手怎么玩：核心口号 "Don't hold W"（官方 short description）——站位、扳机纪律、对的构筑才赢；非对称视野基础（在射程内或制造足够噪音才会被看见）；护甲角度与摆角；弹药/组件槽与每车科技树；基石科技（满级解锁改变 meta）；载具技能（如 blink / sonar pulse / 冲撞等官方举例）；前进路线：Standard 队列 → 解锁多台 20 级坦克 → Ranked（需 2 台 20 级车、Alpha 车不可进 Ranked）；资源（XP/Silver/Gold）与 Contracts/Scans；常见新手错误（站桩、乱开火泄位置、无视视野/掩体、只玩一台车）；官方未公布默认键位全表 [Unconfirmed] | beginner | P0 | O1 Steam 商店页/API；O2 Steam News API（2026-08-27 平衡/组件说明、2026-09-10 一周总结、2026-10-15 平衡理念、2026-09-18 Ranked 要求）；B1 TyrHQ 社区攻略；B3 tposegaming 全坦克指南 | 1,600 |

### 分组 C｜坦克图鉴与强度（Tank Roster & Tier List）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| tanks-list | tyr tank list / tyr tanks / tyr game tanks / tyr tank stats / tyr tank characters / tyr tier list tank / tyr tank wiki / tyr wiki tanks | 全坦克名录（截至 2026-12-16，按官方公告逐台核实）：核心阵容 Alecto(轻) / Arbalest / Ark / Atlas(重) / Fortis / Helio(重) / Ikarus(轻) / Kestrel(轻) / Maul(重) / Parallax（原 Deadeye）/ Phantom(轻) / Ranger / Rook / Tempest / Valor / Tricera(重)；Alpha Program：Seeker(轻) / Terrapin（首台无炮塔 casemate 坦歼）；2026-12-17 Ignite Update：Fuse 从 Alpha 转正（XP/Silver 解锁路径）、Pyre（中坦，火焰迫击炮清灌木+焦土减速，尾部大油箱弱点）；官方可核实的能力与特点（Ark 灌木伪装、Atlas 正面重甲、Alecto 掠袭/眨眼、Ikarus 飞行形态、Ranger 坡道、Valor 治疗、Tempest 传送、Fortis 地雷、Tricera 烟墙、Tricera 毕业时间等），未核实能力标 [Unconfirmed]；总数为「截至本页核对日」口径，不编造官方总表 | boss-or-mechanic | P0 | O1 Steam 商店页/API；O2 Steam News API（2026-07-30→2026-12-10）；B1 TyrHQ；B2 Destructoid tier list；B3 tposegaming 18 坦克指南 | 1,600 |
| ikarus-guide | tyr ikarus guide | Ikarus（轻坦/飞行坦克）操作与平衡史详解：官方 7/30、8/13、9/10、10/8、12/3 补丁里的全部数值与设计说明（飞行形态 Aim speed bonus 30%→40%、Shell Damage 科技节点 1/2/3/4/5→2/4/6/8/10、Flight Transform Heal 20/40/60→25/50/75、9/10 飞行形态 Aim +20%→30%、Thrust mode 转向 +15%、俯冲循环削弱）；社区分级（Destructoid S 级）；玩法定位与反制 [Unconfirmed] 标注 | boss-or-mechanic | P1 | O1；O2（2026-07-30 / 2026-08-13 / 2026-09-10 / 2026-10-08 / 2026-12-03 补丁）；B2 Destructoid | 1,300 |

### 分组 D｜核心战斗机制（Combat Mechanics）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| armor-penetration-guide | tyr armor / tyr tank armor / how armor works tyr / tyr penetration / tyr overmatch / tyr weak spots / tyr modules / tyr tank stats guide | 护甲、穿深与弱点：黄色护甲阈值 10%→25%（10/22 改）+ 各车装甲厚度随之调整；overmatch 机制（Ark 车顶被 70mm 以上穿深 overmatch；Alecto 车体 11mm 被 HE overmatch；Seeker 履带 12→16mm 防 60mm overmatch）；弱点实例（Rook 炮盾 60→50mm、Helio 前部/炮塔耳 65→45mm、Atlas 炮塔脸 85→83mm、Alecto 炮盾 40→22mm、Ark 车顶）；模块系统（弹药架/引擎/履带等，TyrHQ 列 7 类；官方提武器模块弱点在炮管后）；穿深数值（Parallax 80→70mm；TyrHQ 列 50mm Ikarus/Fuse → 90mm Ark，标社区）；摆角/跳弹（Densifier：弹开 +16 血）；官方平衡理念「增加可行选择，保留坦克特性」 | boss-or-mechanic | P0 | O1 Steam 商店页/API；O2 Steam News API（2026-10-22 系统改动、2026-10-15 平衡文、各补丁数值）；B1 TyrHQ Armor & Modules 指南 | 1,500 |
| spotting-camouflage-guide | tyr spotting / tyr camouflage / tyr camo / tyr vision / tyr bush / tyr how to spot | 非对称视野与伪装：官方 10/22 数值——灌木伪装加成 50%→40%、穿灌木发现时间 4s→8s、开火失去伪装公式 (5+0.6×Camouflage)→(15+0.4×Camouflage)、伪装上限在开火失伪装之后仍生效、proxy 发现、烟雾阻挡视野（Tricera Smoke Wall）；TyrHQ 社区实测 400m 基础点亮 / 80% 伪装上限（标社区）；实战规则：何时推进、何时开火、利用灌木与掩体；车型定位（轻坦侦察、Ark 灌木狙击、Pyre 清灌木、Terrapin 锁定视线）；「被看见才开火」原则 | boss-or-mechanic | P0 | O1；O2 Steam News API（2026-10-22 伪装/视野改动、2026-10-22 Tricera 烟墙、2026-12-03 Pyre）；B1 TyrHQ Advanced Spotting Guide | 1,500 |

### 分组 E｜构筑与联机排位（Builds & Multiplayer）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| builds-shells-components-guide | tyr tank build / tyr tank builds / tyr best builds / tyr best setup / tyr game builds / tyr playtest builds / tyr multiplayer build / tyr multiplayer loadout / tyr multiplayer class | 构筑系统与当前版本数值：每车独立科技树 + 弹药槽 + 组件槽 + 基石科技；弹药（Siphon Shells 治疗 20→18→15/45；Unstable Shells；主/副/三级弹）；组件全表（Weakness Analyzer 时长 1s→0.5s→1.0s→1.5s；Duplicator 只复制副弹；Fabricator 只造三级弹；Adaptive Hardening 叠满 20s→40s；Densifier；Hull Bellows 75→85→95；Kinetic Absorber 1→1.5s；Redirector Gear 10→12%；Overflow Shunt；Cascade Gate；Shell Charger 7.5→8.5；Relentless Adapter；Hot Chamber；Propagation Drive）；基石科技实例（Ranger Party Ramp / Regenerative Suspension 2→3；Fortis mine spread；Ikarus Flight Transform；Terrapin Shell Break 6→10；Alecto Tertiary Shell 6→3；Atlas 血/装填节点）；「Weakness Analyzer + Alecto」被官方点名削弱的教训；构筑思路与反制 | boss-or-mechanic | P0 | O1；O2 Steam News API（2026-08-27 / 09-10 / 09-24 / 10-08 / 10-15 / 10-22 / 11-09 / 11-19 / 12-03 公告）；B1 TyrHQ | 1,600 |
| ranked-multiplayer-guide | tyr multiplayer / tyr ranked / tyr tanks ranked / tyr multiplayer class / tyr game discord / tyr playtest discord / tyr playtest invite / tyr reddit tank | 多人/排位全解：模式（Standard 队列、Ranked Solo/Duos、Ranked Teams、Custom Games 含 Glade 原型图）；Ranked 门槛（至少 2 台 20 级坦克、仅 20 级坦克可进、Alpha Program 坦克不可进；Ranked Teams 需 8 人满队——2026-09-04 公告）；Squad 上限 8 人、匹配优先等大 squad（09-24 改）；MMR Pre-Season 1（10/22 开启，赛季约 2 个月；段位 Gold/Platinum/Diamond/Master/Grandmaster，奖励 50/100/250 Gold + 称号；Master 2200 MMR 起；11/09 MMR 计算回退 + duo 按高分玩家 MMR 计）；Clans（规模 20→50，Discord 可选，Clan Scans/排行榜）；Contracts（同时 1 个，奖励 Silver/Salutes/Gold/外观）；Map Influence（仅 Standard，Ranked 禁用改动中；冲突按 garage rating）；社区：官方 Discord（Alpha Program 需加入 Discord 反馈）、Steam 论坛、月度锦标赛（2026-12-12：4 轮瑞士轮 + 8 队单败，$2,500 奖金池，Swiss 每胜每人 25 Gold） | faq | P0 | O1（categories: Multi-player/PvP/Online PvP）；O2 Steam News API（09-04 / 09-18 / 09-24 / 10-22 / 11-09 / 11-19 / 11-24 / 12-03 / 12-10）；B1 TyrHQ | 1,500 |

合计目标词数：1,500 + 1,500 + 1,600 + 1,600 + 1,300 + 1,500 + 1,500 + 1,600 + 1,500 = **13,600 词**（P0 8 篇合计 12,300 词 ≥ 8,000；单页均 ≥ 1,200）。

## 未建页型记录（P1/P2，首批不建）

- `tyr phantom guide` / `tyr helios guide` / `tyr valor guide` / `tyr ikarus guide`（Ikarus 为 P1）：单词条各 1 个搜索词，首批先建 `tanks-list` 总览，D+30 扩充时按 GSC 曝光再拆单车页。
- `tyr playtest ...` 系列：playtest 已于 2026-09-02 结束，意图转为「EA 时间线/历史」，并入 `updates-patch-notes`。
- `tyr game discord` / `tyr playtest discord`：并入 `ranked-multiplayer-guide`（社区入口段）。
- `tyr game codes` 等 11 条 codes 词：撞名 + F2P 无兑换码，不建 codes 页。
- `tyr tier list` / `tyr tank tier list` / `tyr tank game tier list` / `tyr game tier list` / `tyr playtest tier list` / `tyr tank tier` / `tyr tier list maker`：路由到 `/tier-list` 模板页（见下），并在 `tanks-list` 内链。

## 模板路由页（一并填实，防 S-PLACEHOLDER）

### `/tier-list` 填实方案

页面主题：**Tyr Tank Tier List — December 2026 (Editorial, Patch 12/03/2026)**（模板页，不新建独立 P0 攻略页）。
1. **分层（编辑分级 + 标明依据）**，以官方补丁历史、角色定位与社区排位（Destructoid 2026 年榜单，B2）为参考，不伪造官方胜率数据：
   - S：Ikarus、Ark、Atlas（Destructoid S 级；官方补丁频繁点名调整：Ark 灌木冷却 7→14s、Atlas 装填 13→14s、Ikarus 飞行形态多次改动）
   - A：Alecto、Kestrel、Arbalest、Tempest、Valor、Fortis、Ranger（Destructoid A 级 + 官方 10/22 把 Ranger 列为核心阵容/多面手；Alecto 12/03 再削盾/甲）
   - B：Phantom、Rook、Maul、Helio、Parallax、Tricera（Destructoid B 级 + 10/22/11/09 数值调整；Tricera 仍新）
   - Alpha Program（单独列，不进 Ranked）：Seeker、Terrapin（12/17 Ignite 加入 Pyre；Fuse 12/17 转正）
2. **数据依据表**（≥5 行有列头）：Tank / Class / Latest patch note / Tier / Source。
3. **Sources 段**：O1、O2（各补丁）、B2 Destructoid。
4. **页面结构/非文字元素**：1 个 H1；≥5 行表格；内链 `tanks-list`、`armor-penetration-guide`、`builds-shells-components-guide`。不编造官方胜率/精准 DPS。

### `/faq` 填实方案

目标：品牌问答与长尾事实问答，短答 2–4 句 + 内链到 P0 页面。14 条事实问答（每条带来源 O1–O6）：
1. **When did Tyr release?** 2026-09-02 进入 Early Access（Steam appdetails）；官方计划 EA 约 12 个月（2026-08-27 公告）；正式版日期未公布 [Unconfirmed]。
2. **Is Tyr free to play?** 是（`is_free: true`）；只在 Founder's Pack 卖 Gold/外观，无 pay-to-win、无 Battlepass、不卖坦克或 booster（2026-08-27 / 09-02 公告）。
3. **How much is the Founder's Pack?** $14.99（DLC appid 4812130），含 3,000 Gold + Founder 称号 + Golden Founder 吊饰；2026-09-02 上线；EA 期间临时提供；100 Gold 官方估值 $1。
4. **What platforms is Tyr on?** 仅 Windows（Steam）；无 PS5/Xbox/主机版官方 listing [Unconfirmed]；Steam Deck Playable（4 条兼容提示）。
5. **What are the PC requirements?** 最低 Win10/11 64-bit、i7-8700K/Ryzen 5 5600X、8 GB、GTX 1070/RX 580、DX12、宽带、4 GB；推荐 16 GB、RTX 2060/RX 5600 XT。
6. **Is Tyr pay-to-win?** 官方明确不卖高级弹药、消耗品、坦克或 booster；Gold 只买外观（2026-09-02 公告）；后续公告称 9/24 起可额外购买 Gold，Founder's Pack 仍是「最划算」。
7. **Does Tyr have codes or cheats?** 无官方兑换码/作弊码；词表里的 `tyr cup codes roblox`、`tyr shoes discount code` 是别的 Tyr。
8. **How many tanks does Tyr have?** 截至 2026-12-16 官方公告可核实核心阵容 16 台 + Alpha Program 2 台（Seeker、Terrapin）；12/17 Ignite 后 Fuse 转正 + Pyre 进 Alpha；无官方总数表 [Unconfirmed]（社区指南称 18 台，口径不同）。
9. **Is Tyr multiplayer?** 是：Multi-player / PvP / Online PvP（Steam categories）；Standard 队列 Squad 最多 8 人；Ranked Solo/Duos / Ranked Teams；Custom Games。
10. **Does Tyr have ranked?** 有：Ranked Solo/Duos 与 Ranked Teams；至少 2 台 20 级坦克才能打，且只有 20 级坦克可进、Alpha 车不可进；Pre-Season 1 于 2026-10-22 开启，赛季约 2 个月。
11. **What are Tyr's system requirements on Steam Deck?** resolved_category 2 Playable；提示默认手柄配置非完全可用、手柄图标不匹配、文本输入不自动弹键盘、界面文字不清晰。
12. **What languages does Tyr support?** 英语（完整音频）、德语、法语、波兰语、葡萄牙语（巴西）、俄语、西班牙语（拉美）；12/03 新增后 5 种。
13. **What is the Ignite Update?** 2026-12-17 上线：Expanse 地图、Pyre、Salute Banners、Fuse 转正、新 Ranked 赛季、节日活动（12/10 公告）；之后 1 月中平衡补丁。
14. **Is Tyr worth playing / how are reviews?** 2026-12-16 商店页 4,292 条评测 Very Positive；2026-09-10 公告称上线首周同时在线 3,000–4,000（无付费营销）；无官方明确「通关时长」概念（多人对抗）。

## 词表覆盖检查

- P0 8 篇 + `/tier-list` + `/faq` 覆盖 9 个分组；`tyr ikarus guide` 作为 P1 已建（第 9 篇），其余单车词与 `tyr tier list` 系列路由到 `/tier-list` / `tanks-list`。
- 撞名词（shoes、god of war、smite、wow、cup、asx、swimwear、tank top、tankini、band、dnd 等）全部不建页、写入 FAQ「codes」与发布页「平台」段的辨别说明。
- 每条词均带 `google_suggest:` 来源（词库报告 287 条，失败 0）。
