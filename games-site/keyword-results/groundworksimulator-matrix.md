# Groundwork Simulator — 页面矩阵（词 → 页 → 意图 → 素材源 → 优先级）

> 生成日期: 2026-12-08 | 依据: `keyword-results/groundworksimulator.md`（58 独立词 / 16 攻略型，闸门 1、3 已过；SERP P=2，见 `logs/serp-verdicts.json`）
> 口径: 一页 = 一个搜索意图；MECE 分组，禁止 `gameplay` / `general` 这类大空类。P0 = 首批必建。

## 竞品与差异化

- 竞品：`groundworksimulatorwiki.com`（32 页，厚站）、`groundworksimulator-game.wiki`（专属 map/machines/EA 攻略）。P = 2（<3，可建）。
- 差异化：本站写**可操作细节**——机器分工与挂具切换、洗矿+供水的接线配置、燃料/拖车流程、赚钱与再投资路线、钻孔取样判读、合作分工。**不抄竞对正文**；所有事实只取 Steam 商店页 / 官网 roadmap / 官方 patch notes。

## 页面矩阵

| # | 页面 slug | 目标词（来源） | 搜索意图 | 素材源（≥2 独立，≥1 官方） | 页型 | 优先级 |
|--:|---|---|---|---|---|---|
| 1 | `beginner-guide` | `groundwork simulator guide`（后缀:tips）、`groundwork simulator tips and tricks`（后缀:tips）、`how to play groundwork simulator` | 新玩家第一小时：核心循环、先做什么、常见错误 | Steam 商店页 About（官方）+ 官网 Features/roadmap（官方）+ patch notes 0.1.x（官方） | Beginner | P0 |
| 2 | `gold-mining-guide` | `groundwork simulator money`（后缀:money）、`groundwork simulator money glitch`（后缀:money）、`how to make money`、`groundwork simulator best gold location`（二阶:gold） | 赚钱路线：探矿→开挖→洗矿→卖金→再投资，黄金市场与成本 | Steam 商店页 About（官方）+ 官网 roadmap（官方）+ patch notes 0.1.3.5 金价市场（官方） | Money / Progression | P0 |
| 3 | `machines-guide` | `groundwork simulator excavator`、`wheel loader`、`bulldozer/dozer`、`motor grader`、`how to use rigging rope`（后缀:how to）、`how to fill fuel trailer` / `how to get fuel` / `how to refuel`（后缀:how to） | 机器分工 + 挂具/快速连接器 + 吊装绳 + 燃料拖车与加油 | Steam 商店页（官方）+ patch notes 0.1.4.7 道路/机器、0.1.3.5/0.1.4.10 挂具与燃料细节（官方） | Reference | P0 |
| 4 | `drilling-and-prospecting-guide` | `groundwork simulator drill`、`how to drill`、`groundwork simulator gold locations`（二阶:gold） | 钻孔与取样：怎么打测试孔、判读矿层、决定在哪开挖 | Steam 商店页 About「Drill and test for deposits」（官方）+ 官网 Features 01 Find deposits（官方） | Mechanic | P1 |
| 5 | `wash-plant-and-water-guide` | `groundwork simulator wash plant`、`water pump`、`groundwork simulator sluice box`、`shaking table`、`groundwork simulator how to get water` | 洗矿与供水：水泵/软管接线、sluice box、shaking table、gold room 回收 | Steam 商店页 About「Water system / From dirt to gold」（官方）+ patch notes 0.1.3.3 Water Pump Pro、0.1.3.5 供水/处理（官方） | Mechanic | P0 |
| 6 | `map-and-gold-locations-guide` | `groundwork simulator gold map`（二阶:gold/map）、`groundwork simulator interactive map`（二阶:map）、`groundwork simulator map`（裸词）、`gold locations`（二阶:gold） | 地图与金矿点：mini-map/gold map 怎么读、矿区分布、去哪找金 | Steam 商店页（官方）+ patch notes 0.1.3.1 mini-map 含金矿点（官方）+ 官网 Update 1 新区域（官方） | Map / Reference | P0 |
| 7 | `multiplayer-coop-guide` | `groundwork simulator multiplayer`（后缀:multiplayer）、`groundwork simulator discord server`（二阶:discord）、`co-op` | 合作/联机：最多 4 人在线合作、分工、加入/重连、同步注意 | Steam 商店页 categories Online Co-op（官方）+ 官网「Solo or 4-player co-op」（官方）+ patch notes 0.1.4.9 multiplayer（官方） | Multiplayer | P0 |
| 8 | `controls-and-settings-guide` | `groundwork simulator controller support`（二阶:controller）、`controller not working`（二阶:controller）、`groundwork simulator ps5 controller`（探针:ps5）、`settings` | 操作与设置：键鼠/手柄/方向盘/摇杆键位、相机、画面设置、手柄不识别排查 | Steam 商店页 Full controller support（官方）+ patch notes 0.1.3.5 方向盘/摇杆、0.1.4.10 组合键（官方）+ pc_requirements（官方） | Settings / Controls | P0 |

## 未单独建页（并入或排除）

| 词 | 处置 | 理由 |
|---|---|---|
| `groundwork simulator mods` / `mods download` | 并入 `/faq` 与 roadmap 说明 | 模组支持是 UPDATE 3（正式版）功能，当前 EA 未开放；单独建页会是薄页且无事实可写。FAQ 诚实回答「尚未支持，计划在正式版」 |
| `groundwork simulator release date` / `price` / `steam` / `ps5` / `xbox` / `steam deck` / `game size` / `steam key` / `steam charts` | 并入 `/faq`（静态 FAQ 页） | 都属于「买前事实」，一个 FAQ 页收口，避免多页复述同一描述 |
| `download mobile free` / `android` / `para android` / `descargar` / `free download` | 排除（不建页） | 手机/免费下载是**同名混淆**需求，本作是 Steam PC/Mac 付费 EA，无手机版；不写会骗点击的内容 |
| `groundwork simulator free dozer` / `free excavator` / `free vehicles` / `free vehicle locations` | 并入 `machines-guide`，且标 [Unconfirmed] | 「免费机器/免费载具位置」无官方依据；只写官方确认的「起步自有机器」事实，不编造免费载具坐标 |
| `vs dirt town` | 并入 `/faq` | 对比意图一句话回答即可，不单独建页 |
| `cheats` / `cheat engine` / `money cheat` | 并入 `/faq`（一句「单人可开创意模式」） | 官方 0.1.2.1 提供创意模式（起始 $50M），无需吹作弊器 |

## 静态页填充

- `/`（首页）：`FAQ_ITEMS` 4–8 条（发售/价格/平台/合作/进度），`QUICK_LINKS` 指向核心页。
- `/faq`：8–10 条（发售日、价格、平台、合作、demo、进度/路线图、mods、手柄、跨平台、退款/创意模式）。
- `/tier-list`：改为「机器优先级 / 先买先用」编辑排序（S/A/B/C 3–5 档），标明衡量口径与来源（官方 patch notes + 商店页）。

## 写作顺序

先做透 `beginner-guide`（P0 第 1 篇），再批量其余 7 篇（同类每批 ≤5，分两批）。每篇 ≥1,200 词、title 40–60、description 140–160、H1 唯一、首段 40–60 词、`related` 块状数组、`sources` ≥2 独立且 ≥1 官方。无法核实的数值写 `[Unconfirmed]`。
