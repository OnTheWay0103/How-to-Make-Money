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

---

# 第 2 轮（02:12 队列：92 条，12 站）

队列：`logs/maintenance/2026-12-20/queue.json`（生成时间 2026-12-19T18:12:36Z；站点：themound / dragonsword / ironnest / relicfirstguardian / expeditionssamurai / tapetotape / fallentear / psychosleuth / vahrinscall / footballlifesimulator / lunarium / shiftatmidnight；GSC 窗口 2026-11-21 → 2026-12-18）

说明：本批与 2026-12-19 三轮队列高度重叠（GSC 窗口未变）。92 行中 83 行沿用 2026-12-19 逐页复核结论（已覆盖 / 错配 / 无可靠来源）；5 行是 12-19 轮已处理的已覆盖项（lunarium game map / interactive map、footballlifesimulator why are the games not working、shiftatmidnight dia nuur / youssef morad）。其余 4 行为前轮因无来源或 5 条上限留队列的候选，本轮补齐 ≥2 个独立来源并落成 4 个页面级 add-section，覆盖 4 条队列行（同时补全 shiftatmidnight 的 Lisa Cannon / Diana Volkov 两条已覆盖人名）。

## 已处理（4 个页面级事项，覆盖 4 条队列行 + 顺带补全 2 条已覆盖行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| dragonswordwiki | dragon sword awakening charlotte best team（autocomplete，score 40） | add-section | `/guides/hero-builds-guide` | 新增 H2「Charlotte — Poison DPS (Community-Documented)」+ Charlotte Build & Team Sheet：社区三源（whisperofthehouse 2026-08-04、dragonsword-awakening.wiki 2026-07-25、playground.ru 2026-08-01）一致的 Poison 定位、Johnny 搭档、Charlotte / Johnny / Reina 阵容与 Charlotte → Johnny → Reina 投资顺序；gear（3 件 Ruin Destroyer + 2 件 Shadow of Poisonous Mist）、属性（ATK / Crit Rate / Crit DMG，~80% / 150% 基准）、Karma（clone-detonation / Conviction Left in the Dark）与 Resolve 符文；明确标注 kit 非官方、本站 roster 追踪中 Johnny 仅在 Lute 同行者一栏、Eileen 无官方确认可玩；Unrevealed 段补链接；sources 补 5 条 | 9 行 Build & Team Sheet 表 |
| fallentearwiki | fallen tear the ascension trophy guide（autocomplete，score 40；队列 target temple-of-oras-guide 为 "trophy case" 误命中，改挂 faq-content） | add-section | `/guides/faq-content` | 新增 H2「Achievements & Trophies」：Steam appdetails API 官方 61 成就（2026-12-20 取数）、仅 Windows/Steam 无 PS 奖杯（主机 Q2 2027 目标、无跨平台同步声明）；社区 61 名单（VG Times 两页，含 51–61 名称/描述）仍列 1.0.3 前旧名；官方 1.0.3 公告（SteamCozy 镜像）把 The Wandering Gourmet + Saved for Service 合并为 Got the Chef、新增 Beyond the Fallen Tear；7 行分类计数表（Boss 19 / 收集 9 / 元素祝福 4 / 探索 7 / 升级 11 / Fated 4 / 剧情与 NPC 7，合计 61）+ 3 行 1.0.3 变更表 + missable 提醒；原 FAQ Q 指向新节；Verification 更新 | 7 行分类计数表 + 3 行 1.0.3 变更表 |
| ironnestwiki | iron nest size（gsc-gap 25 曝光 pos 19.52，score 24；队列 target ballistic-calculator-guide 为 "size" 误命中，改挂 system-requirements） | add-section | `/guides/system-requirements` | 新增 H2「How Big Is IRON NEST? Install, Download and Map Size」：5 GB available space（Steam appdetails + GOG 官方，min 与 recommended 相同）、官方未单独公布下载体积、15 regions（官方 15x Regions）、20×10 战术地图网格 + 1,000 m / 100 m 格（社区，链到 map-measurements-guide）、5,000-ton turret（官方）、Windows only（GOG FAQ）、未公布 km/面积尺寸；sources 补 Steam + GOG + 站内参考，related 补 map-terrain-guide / map-measurements-guide | 7 行 size 表 |
| shiftatmidnightwiki | barry aoki shift at midnight（gsc-gap 15 曝光 pos 16.47，score 15） | add-section | `/guides/all-doppelgangers-list` | 主表补 Lisa Cannon / Diana Volkov / Barry Aoki 三行；重写 Lisa Cannon（fake 称姐姐 Mia 是 twin，数据库显示 Mia 更年轻）；新增 Who Is Diana Volkov?（Anomaly Lens：human 正常 / fake 显示 Norbert 伪装；Night 7 human / Night 12 fake）；新增 Who Is Barry Aoki?（Difficulty 2；real short vs fake tall；"magic beans" 一夜长高两英尺；file Unemployed 却说 working all day / 修栅栏；白漆与栅栏故事人类也说，不是 tell；DOB 05/12/1959 + 指甲污垢）+ 5 行对比表；Night 12 表下补 CheckpointGuides 标人类 Driver / Diane Hays / Amelia Kramer；sources 补 FuxoLogy、GamesRef Barry Aoki、CheckpointGuides Night 12 | 5 行 Barry Aoki 对比表 |

## 跳过（其余 88 行已写进 `logs/maintenance/2026-12-20/skips-round2.json`）

- tapetotapewiki 15 行：已覆盖 / 错配沿用 12-19 判定（tips and tricks 12-08 已补 talents-tier-list；benchwarmers / benchwarmer boost / crit chance、controls / can't score / score goals 均已补；Power Transfer 已覆盖；5 个「how to make/tape/binding/kinesiology/cutter/extensions」为现实胶带问题错配）。
- shiftatmidnightwiki 42 行：barry aoki 本轮已补；dia nuur（new-customers-guide「Names Players Search Most」tell = 消费总额偶数 / "sometimes"）、youssef morad 已覆盖；其余 39 行沿用 12-19（new-customers-guide / all-doppelgangers-list / antler-men-forest-folk-guide / norbert / restocking-stuck / private-investigator / endings / dentist 等已覆盖；`final warning the never ending shift` 仍无来源留队列；`gnome guy` / `net monk` 为 Norbert / Net Pongsak 变体）。
- ironnestwiki 10 行：9 行已覆盖（scout plane vs star shell → reconnaissance-guide；early/playtest/tutorial → beginner-guide；triangulate → requisition-upgrade-guide；medals explained → achievements-medals-guide + glossary；pet cat → cat-companion-guide；second mission / liberation gold medals → story-walkthrough-guide）；iron nest size 本轮已补。
- themoundwiki 2 行：elder guardian 为 Minecraft 错配；creatures 已覆盖 enemy-bestiary / blood-moon-guide。
- relicfirstguardianwiki 2 行：wow forever 为 WoW 错配；full walkthrough 已由 walkthrough 专页覆盖。
- vahrinscallwiki 4 行：market map / forest edge map 已覆盖（puzzles-secrets-guide / skill-book-hunting-guide + 12-19 exploration 新节）；what games can you play on call ×2 为电话语义错配。
- footballlifesimulatorwiki 3 行：why are the games not working 已由 12-19 match-guide 新节覆盖；how to play football life 27 为 SP Football Life 2027 错配；that's not how the game works 为流行语噪音。
- lunariumwiki 5 行：game map / interactive map 已由 12-19 exploration-guide 新节 + SVG 覆盖；how long to beat golden sun / dusk / for the king ×3 为其他游戏错配。
- dragonswordwiki 2 行：charlotte best team 本轮已补；sotn ring of arcana location 为 Castlevania: SotN 错配。
- expeditionssamuraiwiki 1 行：expeditions rome classes tier list 为 Expeditions: Rome 错配。
- fallentearwiki 6 行：trophy guide 本轮已补；full map / lilac mire / golem ruins 已由 map-regions-guide 覆盖；ending explained / fallen explained 已由 endings-guide / fated-bonds-guide 覆盖。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：4 站 0 ERROR（dragonsword 3 WARN：既有 h1 缺省、正文 1941 字超 1600、诚实 TBD；fallentear 全过；ironnest 1 WARN：正文 612 字低于 800（原 513 字短页）；shiftatmidnight 3 WARN：既有 h1 缺省 ×2、正文 2664 字超 1600）
- `node scripts/check-site-residue.mjs <site>`：4 站无模板残留（exit 0）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0，ERROR 0（WARN：dragonsword 70 / fallentear 78 / ironnest 75 / shiftatmidnight 82，均为既有 canonical、title/description 长度、词数、首段词数等）
- `node scripts/check-ad-slots.mjs <site> --live`：4 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：4 站 exit 0；构建 HTML 均 H1=1，分别命中新标题「Charlotte — Poison DPS」「Charlotte Build &amp; Team Sheet」、「Achievements &amp; Trophies」「All 61 Achievements by Category」「Patch 1.0.3 Achievement Changes」、「How Big Is IRON NEST」「5,000-ton turret」、「Who Is Barry Aoki」「Who Is Diana Volkov」「Who Is Lisa Cannon」
- 部署：4 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（dragonsword 02:21:37 / fallentear 02:22:36 / ironnest 02:23:28 / shiftatmidnight 02:24:25）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - dragonswordwiki `/guides/hero-builds-guide` HTTP 200、H1=1、命中 "Charlotte — Poison DPS" ×4；sitemap 含 hero-builds-guide
  - fallentearwiki `/guides/faq-content` HTTP 200、H1=1、命中 "Achievements &amp; Trophies" ×1；sitemap 含 faq-content
  - ironnestwiki `/guides/system-requirements` HTTP 200、H1=1、命中 "How Big Is IRON NEST" ×4；sitemap 含 system-requirements
  - shiftatmidnightwiki `/guides/all-doppelgangers-list` HTTP 200、H1=1、命中 "Who Is Barry Aoki" ×4；sitemap 含 all-doppelgangers-list
- 本轮 4 处均为原页 add-section，无新增/删除 URL，无 301 需求；非文字元素均为新的 ≥5 行结构化数据表（9 行 / 7 行 + 3 行 / 7 行 / 5 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

92 条队列中 4 条由本次 4 个页面级事项覆盖；其余 88 条在 `logs/maintenance/2026-12-20/skips-round2.json` 按行记录跳过理由。无来源留队列项（沿用前轮）：shiftatmidnightwiki `final warning the never ending shift`。

---

# 第 3 轮（03:12 队列：124 条，12 站）

队列：`logs/maintenance/2026-12-20/queue.json`（生成时间 2026-12-19T19:12:39Z；站点：waterparksimulator / tearsofmetal / monomoon / laceysflashgames / mistfallhunter / restory / casualtiesunknown / bigwalk / bonehold / neonabyss2 / sovereigntower / godzillamelee；GSC 窗口 2026-11-21 → 2026-12-18）

说明：本批 12 站为 12-15～12-19 多轮已复核站点的窗口滚动。124 行中 118 行沿用前轮逐页复核结论（已覆盖 / 错配 / 无可靠来源）；6 行为本 GSC 窗口新进或在队列中首次出现：5 行复核后仍为已覆盖 / 错配（`godzilla destroy all monsters remaster two largest cities` 是 stages-guide 已覆盖词条的拼写变体、`waterpark simulator coop` 站内已有 co-op-multiplayer-guide 专页、`monomoon help` 为导航词已有 faq/beginner 帮助入口、`how long to beat pilotwings resort` 为 3DS 游戏错配、`steel tier list` 指向不明且只有单一 fan 源），1 行 `big walk can you join mid game`（gsc-gap 15 曝光，pos 9.0，score 18）前轮 FAQ 标 Unconfirmed，本轮用官方 FAQ 5 个子页 + 社区指南补齐来源，落为 1 个页面级 add-section（并同步修正 multiplayer-coop-guide 的旧答案）。

## 已处理（1 个页面级事项，覆盖 1 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| bigwalkwiki | big walk can you join mid game（gsc-gap 15 曝光 pos 9.0，score 18） | add-section | `/guides/join-code-guide` | 新增 H2「Can You Join Big Walk Mid-Game?」：官方 FAQ 原文（hosting：host 先 start playing、其他人再 connect、host 停止则全员断开；find-join-code：开局后在 in-game menu → Session Details 看当前 code；play-whole-session：Players 设置按最低人数选；player-count-differences：每局选 2/3/4+ world；who-can-join：持 code 可 join、建议设密码）+「does not limit the number of players that may join」「jump in any time」；社区 The Big Walk World（迟到玩家在 starting area 出现，带 radio / whiteboards；puzzle 设置开局固定；加人无需 restart；host 离场全员断开）；FAQ「Can someone join mid-walk?」由 Unconfirmed 改为 Yes；keywords 补 4 个（join mid game / can you join big walk mid game / late join / drop in）、sources 补 Official FAQ + Community 各 1 条、站内链接补 3 条；multiplayer-coop-guide 同步更新 mid-walk / drops out 两问 + sources 补 2 条 | 6 行 Mid-game join 问答表（Question / Answer / Basis） |

## 跳过（其余 123 行已写进 `logs/maintenance/2026-12-20/skips-round3.json`）

- godzillameleewiki 49 行：two largest cities 系列（含 `remaster two largest cities` 新变体）由 stages-guide 12-16 新节覆盖；tier list 系列由 tier-list-guide 覆盖；rage / super knockdown / grab 由 beginner-guide / controls-guide / all-characters-guide 覆盖；characters / roster / kaiju 由 all-characters-guide 覆盖；sightings 有专页；beyond the boundary 由 stages-guide + unlock-all-monsters-guide 覆盖。均为 GSC 窗口滞后重复。
- bigwalkwiki 21 行：2 人 / 分屏 / 本地 / couch coop 由 multiplayer-coop-guide 覆盖；push-to-talk 由 controls-guide H3 覆盖；gourd holder / gourd map / lose a gourd 由 hidden-secrets-guide 覆盖；`big walk wikipedia` 为导航词；`long walk` / `ticket to ride` 为其他作品错配；`big walk can you join mid game` 本轮已补（join-code-guide + multiplayer-coop-guide 同步）。
- casualtiesunknownwiki 4 行：multiplayer 由 multiplayer-and-coop-guide 覆盖；chest drain ×2 与 cpr 由 medical-and-injury-guide 覆盖。
- tearsofmetalwiki 4 行：characters tier list / character list / character builds 分别由 heroes-tier-list / character-unlock-guide / best-builds 覆盖；`steel tier list` 指向不明（自动补全 seed "tiers of metal"，无 GSC 曝光；fan wiki 品质档只有单一来源），留队列不编。
- monomoonwiki 4 行：elevator secret 由 elevator-codes-guide 覆盖；`monomoon help` 为通用导航词，faq「What should I read next?」+ beginner-guide「Where players get stuck」已承接；`monomoon wikipedia` 为品牌/导航词；`golden feather of ajax location` 无来源（Ajax 与 MONOMOON 无关联），留队列。
- laceysflashgameswiki 8 行：Maisie's Magic Potions / Lacey's Slacking 由 all-minigames-list 覆盖；lacey chabert net worth 为女演员错配；magic potion drink recipe 为现实饮品错配；`how to play tv game` 指向不明，留队列。
- mistfallhunterwiki 2 行：duo tier list 由 team-composition-guide「Duo Compositions」+ tier-list-guide 覆盖；`bellring games studio location` 非游戏内容且无来源，留队列。
- restorywiki 13 行：12 行为其他游戏 / 生活噪音错配（GTA / Ocarina / Cyberpunk / RDR2 / Days Gone / Pilotwings Resort 等）；`how long to beat restore your island` 指向不明，留队列。
- boneholdwiki 2 行：`how to play bones game` 歧义无来源；`bonehilda sims 4 how to get` 为 The Sims 4 错配。
- neonabyss2wiki 4 行：wonder room walkthrough 由 neon-abyss-2-wonder-room 覆盖；teddy bear room ×2 与 wonder room cat 无可靠来源，留队列不编。
- sovereigntowerwiki 7 行：characters tier list / knights ranked 由 tier-list 页 + knight-recruitment-guide 覆盖；其余 5 个 tier list 为其他游戏（Seven Knights / Tower Heroes / Ultimate Tower Defense / Soul Knight）或泛塔防词错配。
- waterparksimulatorwiki 5 行：`waterpark simulator coop` 由 co-op-multiplayer-guide 专页 + faq「How many players」覆盖（队列 target chlorine-dirty-pool-water-guide 为误命中）；research points / cool down people on fire 已覆盖；`chaos water park coupon code` 与 `how long is a day in waterpark simulator` 无可靠来源，留队列。

## 验证证据

- `node scripts/lint-guides.mjs bigwalkwiki --changed`：0 ERROR / 1 WARN（join-code-guide 正文 1833 字超出 800–1600 建议区间，为加入新节后的既有长文）
- `node scripts/check-site-residue.mjs bigwalkwiki`：无模板残留（exit 0）
- `node scripts/seo-check.mjs --site bigwalkwiki --live --report logs/seo-fix-bigwalkwiki.md`：exit 0，ERROR 0 / WARN 54（既有 canonical、title/description 长度、词数等；join-code-guide 的 P-INTERNAL 已因新节补 3 条站内链接消失）
- `node scripts/check-ad-slots.mjs bigwalkwiki --live`：exit 0（1/1 通过）
- `pnpm install && pnpm build`（bigwalkwiki）：`pnpm install` 报 ignored-builds 提示（exit 1，链接已完成）；`pnpm build` exit 0；`.next/server/app/guides/join-code-guide.html` H1=1、含「Can You Join Big Walk Mid-Game」×6 与 6 行 Mid-game join 表；`multiplayer-coop-guide.html` H1=1、含更新后的 mid-walk 答案
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh bigwalkwiki` exit 0，写入 `logs/deploy-log.jsonl`（2026-12-20T03:16:11+0800 / 03:17:09+0800）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` 得 64.29.17.195 + `curl --resolve`）：
  - `https://bigwalkwiki.vercel.app/guides/join-code-guide` HTTP 200、H1=1、`<h2 id="can-you-join-big-walk-mid-game">Can You Join Big Walk Mid-Game?</h2>` 在位、命中 "Mid-game join question" ×2、"Where does a late joiner appear?" ×2、"Can someone join mid-walk?</strong> Yes" ×1；sitemap 含 join-code-guide
  - `https://bigwalkwiki.vercel.app/guides/multiplayer-coop-guide` HTTP 200、H1=1、命中新答案 "Yes — the host stays loaded in the world" ×2；sitemap 含 multiplayer-coop-guide
- 本轮为原页 add-section（join-code-guide 主改 + multiplayer-coop-guide 同步修正），无新增/删除 URL，无 301 需求；非文字元素为新的 6 行结构化数据表，未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

124 条队列中 1 条由本次 1 个页面级事项覆盖；其余 123 条在 `logs/maintenance/2026-12-20/skips-round3.json` 按行记录跳过理由。仍无可靠来源 / 指向不明留队列项：tearsofmetalwiki `steel tier list`、monomoonwiki `golden feather of ajax location`、laceysflashgameswiki `how to play tv game`、mistfallhunterwiki `bellring games studio location`、restorywiki `how long to beat restore your island`、boneholdwiki `how to play bones game`、neonabyss2wiki `neon abyss 2 teddy bear room` / `neon abyss 2 teddy bear room walkthrough` / `neon abyss 2 wonder room cat`、waterparksimulatorwiki `chaos water park coupon code` / `how long is a day in waterpark simulator`。
