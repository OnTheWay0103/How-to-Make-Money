# QA Report — 2026-12-28 — motocrossthegamewiki（新建，BUILD-2026-12-28-motocrossthegamewiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings（附人工待办；0 🔴 阻断 / 广告位 zone 未配置为预期人工待办 + GSC + 图标）**
- 范围：1 站 `motocrossthegamewiki`（Motocross The Game，appid 3188660，Virtual MX Studios，2026-11-16 Early Access，$39.99，Racing/Simulation/Sports，Windows，9 语言，Mixed 69% of 1,045），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/motocrossthegame-sources.md`（O1–O8 官方、C1–C2 社区，抓取 2026-12-28）+ 本轮现抓 Steam appdetails / 商店页 HTML / News API（27 条）/ 官方 YouTube 播放列表（14 集 oEmbed）/ GetNumberOfCurrentPlayers / Steam 评测页 / 讨论区 / steamcommunity 公告列表（event gids）。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| motocrossthegamewiki | 8 | `check-site-residue.mjs motocrossthegamewiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`lib/seo-config.ts` → `googleAnalyticsId: 'G-QPMLYXZ0VS'`（真 G- id，非占位）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 5 条（本站事实）；`app/faq/page.tsx` 14 条本站问答；`app/tier-list/page.tsx` 已填 5 层 PRIORITY_TIERS（S/A/B/C/D）+ How to Read + 6 条 SOURCES + Update Log（非空占位）；`lib/schema.ts` videoGameSchema 为 Virtual MX Studios / 2026-11-16 / Steam, PC。`--no-codes` 手工把 `lib/metadata.ts` 的 `"Motocross The Game codes"` 替换为 `"Motocross The Game early access"`，并把 boss / walkthrough / achievements 模板措辞改为 settings guide / how to play / system requirements；`app/page.tsx` / `app/about/page.tsx` / `app/guides/page.tsx` 模板 boss 措辞已改为本站措辞；`components/Header.tsx` tier-list 标签改为 Priority Tiers。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | 表格数(≥5行) |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|
| 1 | how-to-play-beginner-guide | beginner | 1,596 | 55 | 149 | 55 | 1 | 4 | 6/9 | 4 (2) |
| 2 | controls-and-settings | boss-or-mechanic | 1,511 | 56 | 142 | 53 | 1 | 4 | 5/9 | 6 (3) |
| 3 | how-to-whip | boss-or-mechanic | 1,513 | 53 | 154 | 46 | 1 | 5 | 6/8 | 6 (5) |
| 4 | major-physics-update | boss-or-mechanic | 1,492 | 52 | 152 | 50 | 1 | 6 | 6/9 | 5 (5) |
| 5 | roadmap-and-pit-board | boss-or-mechanic | 1,523 | 53 | 159 | 55 | 1 | 4 | 6/7 | 4 (4) |
| 6 | early-access-price-and-platforms-faq | faq | 1,244 | 56 | 157 | 51 | 1 | 5 | 6/9 | 5 (5) |
| 7 | system-requirements | faq | 1,360 | 54 | 155 | 53 | 1 | 4 | 6/9 | 7 (7) |
| 8 | bikes-and-oem-partnerships | boss-or-mechanic | 1,229 | 56 | 158 | 54 | 1 | 6 | 7/10 | 5 (3) |

- 合计 **11,468 词**（lint 同口径；≥8,000）；单篇 1,229–1,596（全部 ≥1,200）；title 52–56、description 142–159；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1）；首段 46–55 词（40–60）；`related` 全部块状数组、每篇 6 条且指向存在 slug。
- 页型覆盖：beginner（how-to-play-beginner-guide）+ faq（early-access-price-and-platforms-faq、system-requirements）+ boss-or-mechanic×5 + `/faq` 路由 + `/tier-list` 路由（按内容改成优先顺序 tier）。**无 codes 页**（词表 Codes 2 条是口语 "early access code" / "steam code"，官方未公布任何兑换码）→ `--no-codes` 建站；「有没有兑换码」在 early-access FAQ 和 `/faq` 回答。
- 非文字元素：每篇 4–7 张数据表（≥5 行 2–7 张），满足 ≥1 个非文字元素；未使用竞品截图或 AI 生成假游戏画面；未放 SVG（按 2026-12-08 规范「新建站逐步执行」，允许的三类中选结构化数据表）。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug motocrossthegame --check` exit 0，P0 8/8 = 100%（8 guide），P1 0/5（未落地，D+30 前按数据补）；矩阵外只有 `faq` / `tier-list` 路由。
- lint：`node scripts/lint-guides.mjs motocrossthegamewiki --changed` → exit 0，全部通过（0 ERROR / 0 WARN）。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过（title/desc 无重复）。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`3188660` cc=us）→ Virtual MX Studios / Nov 16, 2026 / price 3999→3999（无折扣）/ Windows only / 9 languages / no dlc / no demos / no achievements / recommendations 1045；商店页 HTML「All Reviews: Mixed (1,045)」「69% of the 1,045 user reviews」、近期 30 天「71% of the 323」、`summary_num_positive_reviews 727`、`bSteamDeck false`；News API 27 条（2025-08-02 → 2026-12-20）；YouTube 播放列表 14 集 oEmbed 逐条；GetNumberOfCurrentPlayers 126；Steam 评测 top-rated HTML 10 张；Steam 讨论区 15 topics + 9 帖 OP；steamcommunity 公告列表 `data-partnereventstore` gid 4 条。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| how-to-play-beginner-guide.md | 摇杆=倾角原话；MTG Explained 14 集集名顺序；每集约 2 分钟；长度 1:59–2:32；3 presets（Beginner / Intermediate / Pro）；Landing Assist Beginner 默认开；Gain -4 / Sensitivity -5 / Linearity -1 / Deadzone 10（标注为 pre-update）；Estrella 首个显示、Estrella MX "most beginner-friendly"；Casual Practice 5 / Race 12；Gamepad Recommended / Partial Controller Support；Mixed 69% of 1,045（近期 30 天 71% of 323）；single-player category；community 49% sticky 帖 | News Dec 20 / Dec 17 / Dec 16 / Nov 21 / Aug 4 ; 播放列表；appdetails；商店页 HTML；C1、C2 | ✅ 一致；官方未公布 presets 数值 → 写 not published；视频内容未转录 → 不引 |
| controls-and-settings.md | Gain/Sensitivity −5..5 rescale 原话；half steps；Flick Speed（5 = disable）；Lean Angle Mode 100/0 原话；In Air Steer Speed；Invert in air；Forward/Backward Sensitivity、Lateral Sensitivity、Deadzone（Rider）；Combined Brake Ratio 原话；Landing Assist 路径；Settings Menu > Gameplay tab；July camera FOV/distance/height；Gamepad Recommended；community 49% sticky / multi-controller / foot pedal | News Dec 17 / Dec 16 / Nov 21 / Aug 4；商店页；C1、C2 | ✅ 一致；Linearity 含义、preset 数值、per-camera 默认标 [Unconfirmed]/not published |
| how-to-whip.md | MTG Explained 第 13 集 Whips / 第 14 集 Scrubs、时长 2:02 / 2:12；"throw whips and scrubs with real precision"；In Air Steer Speed / Invert in air / Landing Assist / air flip bug fix / crashes harder to trigger / improved bump and landing behavior / suspension retune；Frame Generation + FSR 已知问题 | News Dec 20 / Dec 17；商店页；播放列表；C1 | ✅ 一致；视频内容未转录 → 不编操作步骤（自查已删掉「sideways / back straight」等未来源描述） |
| major-physics-update.md | 崩溃修复两个路径 `%LOCALAPPDATA%MotocrossTheGameSavedConfigWindows` → `GameUserSettings.ini`、`%LOCALAPPDATA%MotocrossTheGameSavedSaveGames` → `MTGVideoSettingsGameSave.sav`；Suspension / Tires / Steering 各项；DNS；Practice 10→5、Race 15→12；Estrella MegaLights / Lumen High / Frame Generation default off；Bug Fixing 列表；Known Issues 两条；Week 1（20 players、5 分钟自动关房、FSR 崩溃）；Nov 26 1:1 supercross VMX450F；Ducati/Yamaha 1-08 | News Dec 17 / Dec 16 / Dec 12 / Nov 26 / Nov 21 / Nov 18；C1、C2 | ✅ 一致 |
| roadmap-and-pit-board.md | 1.0 on PC, Xbox Series, PlayStation 5；Coming next 原文；terrain deformation 原文（Ground deformation devletter）；Sept 4 原话；Pit Board #1 各节；Kickstarter backers October；2026 月报日期 | 商店页；News Dec 12 / Oct 4 / Nov 26 / Apr 3 等；东八区/UTC 时间线 | ✅ 一致；官网 403 已如实说明；无 Pit Board #2 |
| early-access-price-and-platforms-faq.md | Nov 16, 2026；$39.99 无折扣；无 dlc / demos；Windows only；PS5/Xbox「to follow」；Steam Deck [Unconfirmed]；Game Pass [Unconfirmed]；9 languages；Mixed 69% of 1,045 / 71% of 323；126 online；配置 Min/Rec；兑换码说明 | appdetails；商店页 HTML；News Oct 4 / Dec 12 / Nov 21；GetNumberOfCurrentPlayers；C1、C2 | ✅ 一致；「无 demo」「Game Pass」「PS 商店页」均标 [Unconfirmed] |
| system-requirements.md | Min：Win 10 64-bit / Ryzen 3 5300G or i3-12100F / 16 GB / RX 6500 XT or GTX 1650 Super / DX11 / 宽带 / 30 GB；Rec：Win 11 64-bit / Ryzen 5 5600X or i5-12600K / 32 GB / RTX 3060 Ti or RTX 4060 Ti or RX 6700 XT / DX12 / 50 GB；12-17 引擎更新原话；DLSS/FSR（Jan 2026）；Lumen/MegaLights；Frame Generation；bSteamDeck false；max resolution fix | appdetails pc_requirements；News Dec 17 / Feb 6 / Dec 12 / Nov 21；商店页 HTML；C1、C2 | ✅ 一致 |
| bikes-and-oem-partnerships.md | 250F / 450F 各自 engine/gearbox/suspension/power-delivery；workshop: gearing / suspension / tyre pressure；Ducati 1-08（first official OEM licensing agreement；Ducati DLC Pack；Desmo450 MX；Nicolas 引述）；Yamaha 1-08（YZ250F / YZ450F / YZ125 / YZ250；two-stroke + four-stroke；Yamaha DLC Pack）；VMX450F / VMX450；JVDL AXIOM helmet；appdetails 无 dlc；450F physics package；C2 no 450 lobbies | News Jan 8 ×2 / Oct 4 / Nov 26 / Dec 17 / Sept 4；appdetails；C1、C2 | ✅ 一致；DLC 是否已上架 [Unconfirmed]；VMX 命名映射 [Unconfirmed]；Yamaha 标题全文 [Unconfirmed] |
| `/tier-list`（路由） | S/A/B/C/D 五层；每条带官方来源原话 | 同 roadmap / beginner / controls / Dec 17 notes / Oct 4 / 商店页 | ✅ 一致；明示 editorial |
| `/faq`（路由） | 14 条（发售日 / 价格 / 免费 / PS5·Xbox / Game Pass / demo / multiplayer / offline / Steam Deck / 配置 / 语言 / 兑换码 / 最新更新 / 评测） | appdetails；商店页 HTML；News；C1 | ✅ 一致 |

- **诚实标注**：未确认项标 `[Unconfirmed]` 或 `[Community]`（DLC 上架、VMX 命名、Yamaha 标题全文、Steam Deck、Xbox Game Pass、离线模式、键盘布局、Linearity 含义、preset 数值、per-camera 默认、官网 roadmap、控制台日期价格、评测峰值等）。
- **QA 修正（本轮自查）**：① 删掉首稿里「sideways air move / back straight before landing」这类未来源的 whip 技法 → 改为只引官方集名并说明视频未转录；② `Learner` 预设错字改成 Beginner；③ 若干把「疑似」写成事实的句子改成官方原话或删掉；④ 删除草稿里 `index:` 字段（模板不读）；⑤ 把最近 4 条公告 URL 从通用 news 页换成 `steamcommunity.com/app/3188660/eventcomments/<gid>`（gid 由公告列表页取、逐条 curl 确认）。
- **内部一致性**：Virtual MX Studios、2026-11-16、$39.99、9 语言、Mixed 69% of 1,045 / 71% of 323、126 online、Estrella、250F/450F、3 presets、Landing Assist 默认开、1.0 on PC/Xbox Series/PS5 等各页一致。
- **竞品复制检查**：竞对站（motocross-the-game.wiki / motocrossthegame.wiki / motocrossthegame.fun / motocrossthegamewiki.wiki）只在 serp-verdicts 记账，**未抓取、未引用**；本页内容全部来自官方源 + Steam 评测/讨论（标 Community）。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard 注册 | GA4 | GSC 文件 | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| motocrossthegamewiki | ✅ 0/0（`--changed`） | ✅ | ✅ 21/21 | ✅ ERROR 0 / WARN 1 | ✅ exit 0：ERROR 0 / WARN 12 | ✅（`motocrossthegamewiki-5xgwzzmlf-…`；build 报告） | 16 路由 200 + icon + GSC 文件，guide H1=1，sitemap 16 loc，坏路径 404 | ✅ `check-dashboard-registry --site` exit 0 | ✅ G-QPMLYXZ0VS / property 571858095 | `google12f8715471cef7b7.html` 在线 200；GSC 属性待建 | ⚠️ exit 1（空 zone 预期） |

线上核验命令与结果：`dig +short @1.1.1.1 motocrossthegamewiki.vercel.app | tail -1` → `216.198.79.3`，`curl --resolve` 逐个：`/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact` + 8 篇 guide + `/icon.png` `/google12f8715471cef7b7.html` `/sitemap.xml` `/robots.txt` 全 **200**；16 个 HTML 路由 `<h1>` = 1；sitemap **16 loc**；guide 页含 `G-QPMLYXZ0VS`；`/guides/nonexistent-page-xyz` 返回 404；`vercel inspect` → Ready + Aliases 含 `https://motocrossthegamewiki.vercel.app`。
`seo-check --live` 明细：ERROR 0 / WARN 12（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5、L-DESC-LEN×2）—— 均为 2026-10-29 决定暂不处理项；其中 guide 线上 title 长于 frontmatter 是模板 `%s · 站名` 追加所致（frontmatter 52–56 合规），与 freestylefootball2wiki 同口径。

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs motocrossthegamewiki --live` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 zones 文件；layout 已挂两个位（`PageAdBanner` + `ADSTERRA_ZONES.global`）。
2. **GSC**：模板验证文件在线 200；GSC 属性待人工/主 Agent 建并验证，之后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已注册（new-site 写入），`check-dashboard-registry --site` exit 0；线上 dashboard 需 main agent 确认并部署。
4. **SEO WARN（不处理）**：canonical（S-CANONICAL-STATIC + L-CANONICAL×4）、title/description 长度（L-TITLE-LEN×5、L-DESC-LEN×2）。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **STATS / build-history / delivery**：未跑 `update-stats.mjs`（按任务要求不动，交主 Agent）。
7. **P1 候选未建**：mods-support-faq / updates-history / leaderboards-time-attack / multiplayer-racing / reche-canyon-freeride（矩阵 P1 保留，D+30 前补）。
8. **官方站 403**：motocrossthegame.com 正文未取得；路线图/官网内容以 Steam 公告与商店页为准。
