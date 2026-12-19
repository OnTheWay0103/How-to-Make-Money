# 旧站维护补页执行结果 2026-12-20（01:13 队列）

队列：`logs/maintenance/2026-12-20/queue.json`（104 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-21 → 2026-12-18）

说明：104 行中 76 行与 2026-12-18 第 7 轮逐页复核结论一致（已覆盖 / 错配 / 无可靠来源，GSC 窗口滞后重复出现），沿用前轮判定；28 行是本批首次评估（sailwindwiki 9 / sephiriawiki 18 / gonefishingwiki 1）。其中 `sailwindwiki` 此前未进过队列（2026-12-06 上线，PV 103），9 行均有真实缺口且拿到 ≥2 独立来源，落成 **5 个页面级事项（1 个 new-page + 4 个 add-section）**，覆盖全部 9 条 sailwind 队列行。其余 95 行写进 `logs/maintenance/2026-12-20/skips.json`。

## 已处理（5 个页面级事项，覆盖 9 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| sailwindwiki | sailwind map online / map interactive / world map / full map / map tool（autocomplete） | new-page | `/guides/sailwind-interactive-map` | 新页（1320 词）「Sailwind Interactive Map: Online Map Tool and Full World Map」：无官方交互地图；社区 MoffKalast/Sailwind-Map（MIT，Sycosys 原版 ArcGIS 地图的 GitHub Pages rehost，支持 pan/zoom、画线/路径/点、航向与距离读数、Position Details、Trade Routes/Trade Winds/Secrets 开关、Import Coords）；5 行在线地图工具对比表；5 行游戏内地图购买表（Al'Ankh / Emerald / Aestrin / Fire Fish Lagoon / Ocean Map）；6 行世界区域表（Al'Ankh 11 岛、Emerald 9、Aestrin 9、Fire Fish Lagoon、Happy Bay ~350 nmi、Oasis/Mirage）；Update 0.34 charting kit（桌上放图、画线量距、不可擦除、首都出售）；5 步在线地图用法；FAQ 4 问；sources 7 条 | 5 行工具对比表 + 5 行地图购买表 + 6 行区域表 |
| sailwindwiki | sailwind map charting / map tool（autocomplete） | add-section | `/guides/navigation-guide` | 新增 H2「Sailwind Map Charting: Charting Kit, In-Game Maps and Route Plotting」：0.34 补丁（2025-11-26）charting kit 官方原文（地图放桌上使用 kit 开 plotting、尺子画线量距、lines cannot be erased、capital cities 出售）、地图购买表、5 步绘图流程、3 个社区地图工具（MoffKalast / Eurotrash Gaming Sailwind Companion / GIMP ocean-chart）；sources 补 4 条 | 5 行地图购买表 |
| sailwindwiki | sailwind ships list（autocomplete） | add-section | `/guides/ships-guide` | 新增 H2「Sailwind Ships List: Every Ship, Price and Rating」+ 8 行全船表（Dhow / Kakam / Cog / Sanbuq 75 / Junk 88 / Brig 110 / Baghlah 260 / Jong 333 Gold Lions；Wiki 玩家 1–5 评分：speed/angle/easiness/cargo/stability）；新增 Baghlah 小节（0.39 Oasis 新大船，玩家：舱容大于 Sanbuq、载重低于其他大船、默认帆难 tack）；Jong 补 Kicia Bay 333 Gold Lions / 4 桅 / ~6,000 lb；sources 补 4 条 | 8 行全船数据表 |
| sailwindwiki | sailwind how to get gold（18 曝光，pos 8.94） | add-section | `/guides/money-trading-guide` | 新增 H2「How to Get Gold Lions Fast in Sailwind」：Gold Rock City 任务书上方汇率台 ~4,000 Al'Ankh Lions → 120+ Gold Lions；Sanbuq 75 Gold Lions 买入后离开 Al'Ankh；跨区（Emerald→Aestrin）更赚；高价值货（spices / silk）与跨群岛任务；9–10 天到 Dragon Cliffs 的玩家航线（~31° E，sun compass/noon clock/quadrant）；Al'Ankh 约 80 天后价差 ≤20 lions、恢复期 2–3 周至 ~75 天（有人质疑是否重置）；钓鱼 20+ lions、smuggling ~30 Gold Lions（无方法，标 Unconfirmed）；sources 补 2 条 | 7 行 Gold Lion 里程碑表 |
| sailwindwiki | sailwind scurvy（20 曝光，pos 7.45） | add-section | `/guides/fishing-cooking-guide` | 将「What Happens If You Run Out of Vitamins?」扩为 H2「Sailwind Scurvy: Causes, Symptoms and How to Cure It」：0.29（2024-12-01）官方营养系统原文（需吃足够水果与肉/鱼防 scurvy 或 malnutrition）；蛋白/维生素两条隐藏槽与图标；症状（视力模糊、疲劳加快、睡眠困难、晕倒——社区报告）；7 行治疗方法表（inn/tavern 一觉重置并去除 scurvy、oranges、bananas ~2、forest mushrooms ~2、apples/carrots/cucumber、bread 只补能量无维生素、meat/fish/cheese 补蛋白）；两香蕉/天维护、10 天约 20 根香蕉的玩家估算；FFL 与 Chronos 最需注意；sources 补 3 条 | 7 行治疗方法表 |

## 跳过（其余 95 行已写进 `logs/maintenance/2026-12-20/skips.json`）

- sailwindwiki：9 行全部处理，0 跳过。
- sephiriawiki 18 行：`sephiria planet build` 系列（planet build / builds planet / best planet build / planet build weapon / best weapon for planet build / build planet / planet build sephiria）已由 combo-system-guide「Planet builds: the #Planet combo and the planet damage layer」专节覆盖；builds tier list / highest dps 由 crossbow-build-guide；build preset 由 inventory-side-bag-guide；build code 由 coop-freeze-recovery-guide；best companion build 由 builds-guide + costume-stats-and-character-unlocks-guide；guardian build 由 chapter-guide；hard mode rewards 由 hard-mode-guide；`sephira game` 为品牌错拼；`sephiria builds korean` 指向不明、`sephiria build planete` 无可靠来源，留队列不编。
- 沿用 2026-12-18 第 7 轮逐页复核结论（76 行）：aincradwiki 13 行（max level / level cap 已由 beginner-guide「Max Level in Echoes of Aincrad」+ progression-guide「Level Cap and Cardinal Rank Cap」覆盖，mods / dual wield / multiplayer 等均已有页；blood echoes 为 Bloodborne 错配）；voidbreakerwiki 18 行（multiplayer / mods / scream trigger / chaos fragments / entity rifle / tips 等已覆盖；`greed test` ×3 无可靠来源，属其他游戏，留队列）；nivalisnightswiki 11 行（photo mode 专页、honeycomb / best second business / stealing / buffet / retirement party 已覆盖；cyberpunk noodle shop 由 12-18 新建 cyberpunk-cafe-restaurant-games 页覆盖；wikipedia 导航词）；dirttownwiki 7 行（dedicated server / with friends / max players / sand beach / ironstone-azurite 均已覆盖；dirty town mobile 无来源）；cpm2wiki 15 行（drag race rewards / money / coins 等由 cpm2-coins-money-guide 覆盖；20cv vs magnacut 为现实刀具钢材错配；`cpm 2 size` 留队列）；gonefishingwiki 5 行（guide service / richland chambers / texoma 为现实导钓服务错配；shark man 已覆盖；best starting perks 由 gone-fishing-best-perks 专页 + beginner-guide 升级顺序覆盖）；witchspirewiki 5 行（elements / luck / base locations / character creation 均已覆盖）；grainrotwiki 1 行与 deadlydaysroadtripwiki 2 行均为现实/其他游戏错配。

## 验证证据

- `node scripts/lint-guides.mjs sailwindwiki --changed`：0 ERROR / 3 WARN（fishing-cooking-guide 1677 字、money-trading-guide 1645 字、navigation-guide 1614 字，均为加入新节后的既有长文超 1600 提示；新建页 1320 词在 800–1600 内；title 54–60 字符、description 146–155 字符）
- `node scripts/check-site-residue.mjs sailwindwiki`：无模板残留（exit 0）
- `node scripts/seo-check.mjs --site sailwindwiki --live --report logs/seo-fix-sailwindwiki.md`：exit 0，ERROR 0（WARN 12：既有 canonical / 静态页 title-description 长度 / beginner-guide title 72 字符；新页内部链接已补到 5 条，不再报 P-INTERNAL）
- `node scripts/check-ad-slots.mjs sailwindwiki --live`：exit 0（1/1 通过）
- `pnpm build`（sailwindwiki）：exit 0；`.next/server/app/guides/{sailwind-interactive-map,navigation-guide,ships-guide,money-trading-guide,fishing-cooking-guide}.html` 均 H1=1，分别命中新标题/新小节 ×12 / ×4 / ×4 / ×4 / ×4
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sailwindwiki` exit 0，写入 `logs/deploy-log.jsonl`（2026-12-20T01:18:14+0800，commit 56894a0f）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` 得 216.198.79.195 + `curl --resolve`）：
  - `https://sailwindwiki.vercel.app/guides/sailwind-interactive-map` HTTP 200、H1=1、命中 "Sailwind Interactive Map: Online Map Tool" ×12；sitemap 含 sailwind-interactive-map
  - `/guides/navigation-guide` HTTP 200、H1=1、命中 "Sailwind Map Charting: Charting Kit" ×4；sitemap 含 navigation-guide
  - `/guides/ships-guide` HTTP 200、H1=1、命中 "Sailwind Ships List: Every Ship" ×4；sitemap 含 ships-guide
  - `/guides/money-trading-guide` HTTP 200、H1=1、命中 "How to Get Gold Lions Fast" ×4；sitemap 含 money-trading-guide
  - `/guides/fishing-cooking-guide` HTTP 200、H1=1、命中 "Sailwind Scurvy: Causes" ×4；sitemap 含 fishing-cooking-guide
- 本轮 1 个新 URL（`/guides/sailwind-interactive-map`，sitemap 自动包含）+ 4 处原页 add-section；无删页、无 301 需求；非文字元素均为 ≥5 行结构化数据表（新页 3 张、其余各 1 张），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

104 条队列中 9 条由本次 5 个页面级事项覆盖；其余 95 条在 `logs/maintenance/2026-12-20/skips.json` 按行记录跳过理由。留队列项（无可靠来源/指向不明）：voidbreakerwiki `void breaker greed test` / `voidbreaker greed test` / `void breaker greed test room`、sephiriawiki `sephiria builds korean` / `sephiria build planete`、cpm2wiki `cpm 2 size`、nivalisnightswiki `nivalis nights wikipedia`（导航词）。
