# QA Report — 2026-12-31 — defiladewiki（新建，BUILD-2026-12-31-defiladewiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings**（附人工待办；0 🔴 阻断；广告位 zone 未配置为预期人工待办 + dashboard 线上未生效 + 图标）
- 范围：1 站 `defiladewiki`（Defilade，appid 5246700，RBGames，2026-12-15 Early Access，$19.00，Strategy / Early Access，Windows + macOS，2 语言，Very Positive 81% of 5,120，同时在线 13,118），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/defilade-sources.md`（O1–O4 官方、C1–C3 社区，抓取 2026-12-31）+ 本轮现抓 Steam appdetails（5246700，cc=us）/ 商店页 HTML / News API（38 条，25 条官方公告 2026-09-22 → 2026-12-29）/ 3 个置顶开发者线程 / Steam 讨论区（1,914 active topics，读 12 帖）/ Steam 评测 top+recent 各 10 条 / GetNumberOfCurrentPlayers（13,118）/ DLC 5383330 appdetails（Defilade Playtest）/ Xbox Store 搜索（同名「Defilade Command」是另一款游戏）/ PS Store 搜索（无结果）。
- 任务编号：BUILD-2026-12-31-defiladewiki（daily-scan 2026-12-31 04:00 队列 #1；C 池 D+15；评测 5,112；独立词 163 / 攻略型 38；SERP 复核 P_eff 2.0<3）

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| defiladewiki | 8 | `check-site-residue.mjs defiladewiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`lib/seo-config.ts` → `googleAnalyticsId: 'G-5G5FJBF6NM'`（new-site.mjs 写入，真 G- id）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 6 条；`app/faq/page.tsx` 15 条本站问答；`app/tier-list/page.tsx` 已填 4 层 PRIORITY_TIERS（S/A/B/C）+ How to Read + 7 条 SOURCES + Update Log；`lib/schema.ts` videoGameSchema = Defilade / RBGames / 2026-12-15 / genre Strategy, Early Access, Real-Time Tactics / OS Windows, macOS / platform Steam, Windows, macOS。`--no-codes` 模板 pattern 未命中 `lib/metadata.ts` → 手工把 codes/walkthrough/boss guide/achievements 等模板关键词换成 soldier AI / game modes / patch notes / factions；`app/about/page.tsx` / `app/guides/page.tsx` / `app/page.tsx` 的 boss/codes 模板措辞已改为本站措辞；`components/Header.tsx` tier-list 标签改为 `Tier List`。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | 表格数 |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|
| 1 | defilade-beginner-guide | beginner | 1,594 | 58 | 157 | 57 | 1 | 4 | 5/7 | 2 |
| 2 | defilade-soldier-ai-guide | boss-or-mechanic | 1,596 | 56 | 157 | 59 | 1 | 3 | 5/7 | 2 |
| 3 | defilade-game-modes-and-factions | boss-or-mechanic | 1,594 | 58 | 144 | 57 | 1 | 3 | 5/6 | 3 |
| 4 | defilade-trenches-buildings-cover | boss-or-mechanic | 1,592 | 57 | 158 | 60 | 1 | 3 | 5/6 | 1 |
| 5 | defilade-air-and-vehicles-guide | boss-or-mechanic | 1,586 | 55 | 154 | 60 | 1 | 3 | 6/7 | 2 |
| 6 | defilade-patch-notes-and-roadmap | boss-or-mechanic | 1,584 | 59 | 158 | 56 | 1 | 3 | 4/5 | 1 |
| 7 | defilade-release-date-price-and-platforms-faq | faq | 1,257 | 60 | 157 | 56 | 1 | 3 | 4/5 | 3 |
| 8 | defilade-multiplayer-and-coop | faq | 1,389 | 54 | 150 | 53 | 1 | 3 | 5/6 | 2 |

- 合计 **12,192 词**（lint 同口径；≥8,000）；单篇 1,257–1,596（全部 ≥1,200）；title 54–60、description 144–158；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1）；首段 56–60 词（40–60）；`related` 全部块状数组、指向存在 slug。
- 页型覆盖：beginner（g1）+ faq（g7, g8）+ boss-or-mechanic×5 + `/faq` 路由 + `/tier-list` 路由。**无 codes 页**（买断制 EA $19.00，官方无兑换码、词表仅 1 条 `defilade cheat codes`）→ `--no-codes` 建站；「有没有兑换码」在 release FAQ 和 `/faq` 回答。
- 非文字元素：每篇 1–3 张数据表（每篇含 ≥5 行表），满足 ≥1 个非文字元素；未使用竞品截图或 AI 生成假游戏画面（未放 SVG，与 grimkeep 同口径选结构化数据表）。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug defilade --check` exit 0，P0 8/8 = 100%；P1 0/1（troubleshooting）、P2 0/2（mod-and-workshop、campaign-and-ai-generals），D+30 前按数据补。
- lint：`node scripts/lint-guides.mjs defiladewiki` → exit 0，全部通过（0 ERROR / 0 WARN）。`--changed` 因目录 untracked 计 0 篇，全站口径 8/8 通过。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过（title/desc 无重复）。
- seo-check 本地：exit 0（ERROR 0 / WARN 1 = S-CANONICAL-STATIC 已知缺口，按 2026-10-29 决定暂不处理）。
- seo-check --live：exit 0（ERROR 0 / WARN 11：L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1 —— 均属 canonical / 长度暂不处理项）。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`5246700` cc=us）→ RBGames / Dec 15, 2026 / price 1900→1900（无折扣）/ Windows + mac true、linux false / 2 languages（English*, Simplified Chinese）/ Strategy, Early Access / categories Single-player, Multi-player, PvP, Online PvP, Co-op, Online Co-op, Family Sharing / dlc 5383330 = Defilade Playtest / no demos / no achievements / no metacritic；商店页 HTML「Very Positive」「81% of the 5,120 user reviews」、`summary_num_positive_reviews 4170`、`recommendations.total 9318`、`bSteamDeck: false`；News API 38 条（25 条官方公告 09-22 → 12-29）；3 个置顶开发者线程（Defilade Dev Disclaimer / The Truth About Defilade's AI Soldiers / It's finally here guys!）；Steam 讨论区 1,914 active topics（读 12 帖）；Steam 评测 top-rated 10 条 + mostrecent 10 条；GetNumberOfCurrentPlayers 13,118；DLC appdetails 5383330 = Defilade Playtest (Oct 23, 2026)；Xbox Store 搜索 → 「Defilade Command」是另一款游戏；PS Store 搜索无结果。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| defilade-beginner-guide.md | Dec 15 2026；$19.00；三阵营 West/East/Rebels；SOLDIERS THAT THINK & PLAN 原话；ATTACK MOVE / SECURE AREA / waypoints / Shift-click；HOTKEYS page / STOP=H / Space TACTICAL PAUSE / CTRL sight / F direct fire / L bug report / Q-E / number keys；26 cover positions / 1 vs 52 checks；DIFFICULTY 25–400%；CLEAR BUILDING / HOUSE ASSAULT；C-RAM；ambulance medics；air defence 15%；tank 20%, 115 m / 264 m；DEPLOY ATGM 20 s / 45 m（Community）；「Play against bots…」 | appdetails/商店页 HTML；News 12-15 / 12-17 / 12-18 / 12-21 / 12-29 / 10-22；置顶帖；C2 | ✅ 一致；Community 说法已标 |
| defilade-soldier-ai-guide.md | 26 cover positions → 1 vs 52 / 10 vs 520 / 100 vs 5,200 / 500 vs 26,000；100v100 10 秒 36,300 / 20,669 / 5,980；over 2,000 line checks/sec；2v2 big ask；aggression/discipline/patience/reaction time；morale/surrender/buildings；drills 原话；12-29 全部要点；ECHELON / DEM / GAMBIT / SPEARHEAD | 置顶帖 The Truth About… 与 Defilade Dev Disclaimer；News 12-15 / 12-21 / 12-25 / 12-29 / 10-22；C2 | ✅ 一致；「SPEARHEAD 1.8 到 1」标 Community |
| defilade-game-modes-and-factions.md | 5 种模式（Skirmish 1v1–3v3 / Frontlines ~1h / Defend / Sandbox / Multiplayer Quick Match 1v1 or 2v2）；DEFEND co-op 原话；ECHELON / DEM / GAMBIT；三阵营原文；Rebels 原文；unit 名称 A-10 / SU-35 / KA-52 / Apache / Black Hawk / Bradley / Leopard 2A4 / BMP / BMP-3 / MAXXPRO / KOZAK / Scud / C-RAM / bridge tank / one-way drone；Grad / howitzer / TOS / Gepard 等 faction 未在官方文本点名 → 标 [Unconfirmed] / Community | 商店页；News 12-15 / 12-16 / 12-17 / 12-18 / 12-21 / 12-28 / 12-29；C2 | ✅ 一致；未点名 faction 的已标 Unconfirmed / Community |
| defilade-trenches-buildings-cover.md | 12 项防御表；trench 描述（curved walls / timber / sandbags / cave in）；blast wall 可叠两层；CLEAR BUILDING / HOUSE ASSAULT / 屋顶先手雷；12-29 逐条原话；smoke / sandstorm / DUSK；assault trench drill；新沙漠图（mountains / old halls / flag inside a mountain / hills / oases / sandstorm）；「You can no longer dig a trench in water」 | 商店页；News 12-15 / 12-17 / 12-21 / 12-26 / 12-28 / 12-29 / 10-22；C2 | ✅ 一致 |
| defilade-air-and-vehicles-guide.md | SU-35 / A-10 GAU-8；guided bomb / napalm strike / mine drop / carpet bomb / B-52；KA-52 / Apache（Hellfires, rockets, 30mm）/ Black Hawk / UH-60；C-RAM；tanks 20%, 3 shells or 4 rockets, 115 m / 264 m；Direct Fire F；reverse；BMP-3 / Bradley；mortar 250 m；air defence 15% → 10%；ATGM TEAM 700；ammo truck 308/750；bridge tank；C-RAM；FPV 15 s / 4 drones；one-way drone 1700/1900，+35%；Scud 2200；IED 4 s；Grad +20%/+15% / howitzer −15%；ambulance / pop smoke；tactical nuke 3 分钟 | 商店页；News 12-15 / 12-16 / 12-17 / 12-18 / 12-21 / 12-28 / 12-29 / 10-22；C2 | ✅ 一致 |
| defilade-patch-notes-and-roadmap.md | 25 条官方公告日期（12-29 → 09-22）；v0.1.281 / v0.1.277 / v0.1.275 / v0.1.261 / v0.1.256 / v0.1.250 / v0.1.247–249 / v0.1.246 / v0.1.244 / v0.1.243 / v0.1.242 / v0.1.240 / v0.1.239；v0.1.205–0.238 时间线（置顶帖）；250–238 等细节；现实化秋季 V2；PULL DOWN；army cap；Infantry mode coming soon；wishlist 12,000 → 70,000 → 100,000 → 200,000 | News API 38 条；置顶帖 It's finally here guys!；商店页 | ✅ 一致；roadmap 日期标 [Unconfirmed] |
| defilade-release-date-price-and-platforms-faq.md | Dec 15, 2026；$19.00（1900/1900/0）；Windows 10 64-bit / macOS 13 Ventura（M1+）；Linux 无；Steam Deck [Unconfirmed]；无 PS5/Xbox/手机；system requirements 表；Very Positive 81% of 5,120；recommendations 9,318；13,118 online；无 demo（12-19 下线）；无 codes；DLC 5383330 = Defilade Playtest；2 语言；AI Generated Content Disclosure 原文；military term；Star Wars / zombie mods 不是本作；Xbox 「Defilade Command」是另一款游戏 | appdetails/商店页 HTML；News 12-19 / 12-15 / 10-22 / 09-22；GetNumberOfCurrentPlayers；PS/Xbox store search；C1 | ✅ 一致；未公布项标 [Unconfirmed] |
| defilade-multiplayer-and-coop.md | 1v1–3v3；1v1v1 / 2v2v2；Quick Match 1v1 or 2v2；15 s accept；10 分钟等待；lobby search；50 games；version display；filters；passwords/kick；army cap 35/50；host PC；waiting-for-players；co-op Defend；13,118 online；saving single-player only；「multiplayer mod」不是官方 | 商店页；News 12-15 / 12-17 / 12-25 / 12-26 / 12-28 / 12-29；GetNumberOfCurrentPlayers；C2 | ✅ 一致；max players exact cap 标 [Unconfirmed] |

- **诚实标注**：[Unconfirmed] 多处（TOS / Grad / howitzer 的 faction 归属、Steam Deck Verified、最大 lobby 人数上限、价格历史、Infantry mode 日期、campaign、max players、mod support、Steam Charts 峰值等）；[Community] 标出玩家说法（DEPLOY ATGM 20 s / 45 m、SPEARHEAD 1.8 比 1、3:30、TOS 最强 artillery、Grad、Men of War 对比「Play against bots」等）。
- **QA 自查修正（写作过程）**：① 初稿把「October 22 更新」误写成「December 22」→ 已改回 October 22；② 把 Scud 误标为 East、Grad / howitzer / TOS 标 faction 无官方依据 → 改为 [Unconfirmed] / Community，并把 unit 表 faction 列改为「官方文本未点名」；③ 删掉「T-72? / tanks」这行（未在任何官方文本出现）；④ 删掉「Steam also reported a peak on the game's launch week」（无来源）→ 改为引用公告 wishlist 里程碑；⑤ 把「March (launch) post」改为「December 15 (launch) post」；⑥ DLC 5383330 核实为 Defilade Playtest（10-23 上架，无价格），非内容 DLC；⑦ 初稿「recommendations 9318」与「5,120」的关系已在正文说明（全语言含非 Steam 购买 vs Steam 评测汇总）；⑧ `--no-codes` pattern 未命中 metadata.ts → 已手工替换 4 个模板关键词。
- **内部一致性**：RBGames、2026-12-15、$19.00、Windows + macOS、2 languages、Very Positive 81% of 5,120、13,118 online、5,120 条评测、163 indep / 38 guide words、v0.1.281 + 12-29 AI 更新日期一致。
- **竞品复制检查**：本轮未抓取任何竞对攻略站（`defilade.wiki` 等仅出现在讨论区链接中，未访问）；全部来自官方源 + Steam 评测/讨论（标 Community）。

## 4. 基建检查

| 检查 | 命令 | 结果 |
|---|---|---|
| lint | `node scripts/lint-guides.mjs defiladewiki` | exit 0：0 ERROR / 0 WARN（8 篇） |
| residue | `node scripts/check-site-residue.mjs defiladewiki` | exit 0：无模板残留 |
| seo-check 本地 | `node scripts/seo-check.mjs --site defiladewiki` | exit 0：ERROR 0 / WARN 1（S-CANONICAL-STATIC） |
| build | `cd defiladewiki && pnpm install && pnpm build` | exit 0：✓ Compiled successfully；21/21 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/sitemap.xml、/robots.txt） |
| 静态 HTML | `.next/server/app/**/*.html` | 16 个 HTML 路由 H1=1；guide 页 1–3 表，每篇 ≥1 表 ≥5 行；GA4 `G-5G5FJBF6NM` 在 HTML；sitemap 16 loc；robots Allow / |
| deploy | `NODE_OPTIONS=… zsh ./deploy-wiki-site.sh defiladewiki` | exit 0；`deploy-log.jsonl` 追加 status ok 04:48；`vercel inspect` 确认 alias → 本次部署（`defiladewiki-nsfdgrg9j-…`） |
| 线上验证 | `curl --resolve defiladewiki.vercel.app:443:64.29.17.131` | `/`、`/guides`、`/faq`、`/tier-list`、`/about`、`/contact`、`/privacy`、`/terms`、8 篇 guide、`/sitemap.xml`（16 loc）、`/robots.txt`、`/icon.png`、`/google12f8715471cef7b7.html` 全 200；未知路径 404；H1=1；线上内容级检查命中（36,300 / 26,000 checks / CLEAR BUILDING） |
| seo-check --live | `node scripts/seo-check.mjs --site defiladewiki --live --report logs/seo-fix-defiladewiki.md` | exit 0：ERROR 0 / WARN 11（L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1 —— 均属暂不处理项） |
| 广告位 | `node scripts/check-ad-slots.mjs defiladewiki [--live]` | exit 1 ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列）；layout/PageAdBanner/GuideLayout 挂载已核对 |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site defiladewiki` | exit 0：✓ 已在 dashboard 注册 |
| 新站体检 | `node scripts/check-new-sites.mjs` | defiladewiki：GA4 有 / 广告位 缺 / 看板 有 / 看板线上 未生效 / GSC 有 / SEO 0；⚠️ 广告位缺 + 看板线上未生效（需重新部署 dashboard） |
| STATS | `node scripts/update-stats.mjs` | exit 0：132 站点 / 1877 攻略；defiladewiki 第 131 行 |
| build-history | `logs/build-history.json` | 追加 Defilade 记录（guidesAdded 8, words 12,192, deployed true, ga4 G-5G5FJBF6NM） |

## 5. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `defiladewiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）需建属性并验证，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；线上 dashboard 尚未重新部署 → 需重新部署 dashboard 复验。
4. **public/icon.png** 仍是模板图标（换成 Defilade 图标）。
5. **P1 / P2 候选未建**：defilade-troubleshooting（P1）、defilade-mod-and-workshop（P2）、defilade-campaign-and-ai-generals（P2）。
6. 本轮未跑 git commit / push（主 Agent 统一提交）。
