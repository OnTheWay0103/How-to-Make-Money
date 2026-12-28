# BUILD-2026-12-28-motocrossthegamewiki — 建站记录

- 任务：BUILD-2026-12-28-motocrossthegamewiki（2026-12-28 21:00 轮建站队列 #3）
- 日期：2026-12-28
- 站点目录：`motocrossthegamewiki/`
- 域名：`https://motocrossthegamewiki.vercel.app`
- 游戏：**Motocross The Game**（Steam appid 3188660），开发商=发行商 **Virtual MX Studios**，**2026-11-16 Early Access** 上线（Steam `release_date` "Nov 16, 2026"），Racing / Simulation / Sports / Early Access，**$39.99 USD**（2026-12-28 抓取无折扣），Windows only，9 语言（English 全音频），Steam 评测 **Mixed — 69% of 1,045**（近期 30 天 71% of 323），同时在线 **126**（`GetNumberOfCurrentPlayers`，2026-12-28）
- 版本基准：**2026-12-17「Major Physics Update Now Available」**（最近一次大更新）；最新 Steam 公告 **2026-12-20「New to MTG? Learn to ride with MTG Explained」**（14 集教程播放列表）。游戏公告不印版本号，正文一律写日期
- 关键词报告：`keyword-results/motocrossthegame.md`（2026-12-24 采集：原始建议 339 / 去重 223 / 有效词条 158 / 独立词 149 / 近重复变体 9 / 噪声率 29.1% / 品牌锚定率 70.9%）
- 前置产物：`keyword-results/motocrossthegame-matrix.md`、`keyword-results/motocrossthegame-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-28.json` buildQueue #3：Motocross The Game（appid 3188660，**B 池 in-ea**，2026-11-16，ageDays 41，评测 1,045，独立词 149，攻略型 15，guideShare 9.5%，P_eff 2.5，lifecycle **长期候选**：绿灯 = 多人/合作/在线PvP + 在营 EA（有路线图）+ 模拟/经营/沙盒）。
- 闸 1 需求：独立词 149 ≥ 20，攻略型 15 ≥ 15 — 通过（余量薄）。
- 闸 2 竞争：`logs/serp-verdicts.json`（2026-12-28 00:51 UTC 复核）：「motocross-the-game.wiki (thick guides) + motocrossthegame.wiki (physics/roadmap, thick, 53 urls) + motocrossthegame.fun (ratings/licenses, thick) + motocrossthegamewiki.wiki (tracks, thin) → P_SERP≈2.5；probe motocrossthegame.wiki 53 urls → P_eff=max(1,2.5)=2.5<3 gate2 passes (borderline)；撞名检查：词表指向 Virtual MX Studios 摩托越野模拟器 → 闸门3 过，攻略型余量薄」。3 厚 + 1 薄竞对 → 差异化：全站只引官方原文（Steam 商店页 / Steam 公告 / 官方 YouTube 播放列表 / Steam API）+ 逐条标注，数值带日期，未确认项标 `[Unconfirmed]`，不抄竞对正文或数值。
- 闸 3 内容可写：官方源 O1–O8（Steam appdetails + 商店页 HTML、Steam News 27 条 2025-08-02→2026-12-20、官方 YouTube `MTG Explained: Riding Techniques` 14 集 oEmbed 逐条验证、GetNumberOfCurrentPlayers、官方站 403 未取得正文）+ 社区源 C1（Steam 评测 top-rated）、C2（Steam 讨论区 15 个 active topics + 9 帖 OP）可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：daily-scan 判 **长期候选**（multiplayer=true；EA 在营；模拟；newsDays=7）；未核项（Build/职业/卡组深度、评测是否集中首月）不阻断 — 首批 8 页按 P0 照建；D+30 按 PV 复核。
- 站目录预检：`motocrossthegamewiki/` 初始不存在。
- **简报前提与官方源核验**：`developers` = ["Virtual MX Studios"]、`publishers` = 同；`release_date` Nov 16, 2026；`price_overview` 3999 / 3999 / discount 0；`platforms` Windows true / mac false / linux false；`categories` Single-player, Multi-player, PvP, Online PvP, Cross-Platform Multiplayer, Gamepad Recommended, Partial Controller Support；`controller_support` partial；无 `dlc`、无 `demos`、无 `achievements` 字段；`supported_languages` 9 种；评测 Mixed 69% of 1,045（商店页 HTML `summary_num_positive_reviews 727 / summary_num_reviews 1045`）；同时在线 126。
- **官方源缺口记录**：① 官方站 `motocrossthegame.com` / `www.motocrossthegame.com`（Cloudflare）对数据中心 IP 一律 403 challenge，curl 与 WebFetch 均失败 → 官网正文未取得，只有 Steam 公告内嵌的官网文章链接；② `store.steampowered.com/appreviews` JSON 端点 000 超时 → 评测数取商店页 HTML；③ Steam 讨论帖回复区为 JS 容器，只取到 OP；④ YouTube 字幕（yt-dlp）被 bot 验证拦住 → 14 集教程只引集名，不引视频内讲解；⑤ 公告 canonical 页：`steamcommunity.com/games/3188660/announcements/detail/<gid>` 302 到列表，改用 `steamcommunity.com/app/3188660/eventcomments/<gid>`（列表页 `data-partnereventstore` 给出 gid，逐条 curl 验证标题）。
- **官方源冲突记录**：无重大冲突。① 1 月 8 日 Ducati / Yamaha 公告都说 DLC 包 "will be available at launch"，但 12-28 Steam appdetails 无 `dlc` 字段 → 正文写「DLC 是否已上线 [Unconfirmed]」；② 「VMX450F」（11-26 视频公告）与「VMX450」（12-17 更新）两个名字与 250F/450F 类别的关系官方未说明 → [Unconfirmed]；③ Yamaha 公告标题在 Steam news 里被截断为 "…Delivering a Shocking" → 标题全文 [Unconfirmed]。
- **竞对发现**（只用于题材，不引正文）：`logs/serp-verdicts.json` 记 motocross-the-game.wiki、motocrossthegame.wiki（53 URL）、motocrossthegame.fun、motocrossthegamewiki.wiki。

## 2. 事实基准（Steam appdetails / 商店页 HTML / News API / YouTube 播放列表 / Steam API，2026-12-28 抓取）

- `name` Motocross The Game；`steam_appid` 3188660；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["Virtual MX Studios"]；`publishers` 同；`website` https://motocrossthegame.com；`support_info` url 同官网、email 空。
- `release_date` **Nov 16, 2026**；`genres` Racing, Simulation, Sports, Early Access。
- `price_overview`（US）：initial 3999 / final 3999 / discount 0 → **$39.99**。
- `platforms`: Windows true / mac false / linux false；`controller_support`: partial；`categories`: 如上；无 dlc / demos / achievements。
- `supported_languages` **9**：English*（全音频）, French, Italian, German, Spanish - Spain, Finnish, Portuguese - Brazil, Swedish。
- `recommendations.total` 1045；商店页 HTML：`All Reviews: Mixed (1,045)`，69% positive，近 30 天 71% of 323；`filter_options`: nReviewsPositive 1116 / nReviewsNegative 395 / nReviewsSteamPurchase 1045 / nReviewsNonSteamPurchase 466；`bSteamDeck: false`。
- popular tags：Motocross, Racing, Simulation, Sports, Multiplayer, Motorbike, Bikes, Driving, Physics, PvP, eSports, First-Person, Third Person, VR, Action, Realistic, Offroad, Singleplayer, Early Access, Automobile Sim；截图 11 / 视频 2（"Early Access Gameplay"、「Announcement Trailer」）。
- About This Game 原文摘录：competition-first motocross simulator "built by riders for riders"，"starting on PC in Early Access, with PlayStation 5 and Xbox Series X|S versions to follow"；"two separate physics bodies"；"throw whips and scrubs with real precision"；"The 250F and 450F each get their own engine, gearbox, suspension and power-delivery model, so they ride like two different animals."；"Built in Unreal Engine 5. From the hard-pack of Rödeby and the deep ruts of Midsummer Carnage to the sand of Pacific Crown…"；"A Dual Rating System tracks your Skill Rating (pace and results) and your Safety Rating (track etiquette)"；"Every time-attack track has a live global leaderboard per bike class, also visible on our website."；"In the workshop, tune gearing, suspension and tyre pressure for every layout."；"A full set of adjustable rider assists… Turn them down one by one until it's just you and the bike."；"Shaped with the community. Early Access opens in November 2026, with Kickstarter backers riding first."；**"Coming next: our proprietary terrain deformation system, more content, esports tournaments, and the console version."**；"around 30 years of combined motocross and video game experience, plus 10+ years of running online game servers"。
- `pc_requirements` Min：Win 10 64-bit / Ryzen 3 5300G or i3-12100F / 16 GB / RX 6500 XT or GTX 1650 Super / DX11 / 宽带 / 30 GB；Rec：Win 11 64-bit / Ryzen 5 5600X or i5-12600K / 32 GB / RTX 3060 Ti or RTX 4060 Ti or RX 6700 XT / DX12 / 50 GB。
- **Steam News 27 条（2025-08-02 → 2026-12-20，全为 steam_community_announcements）**：12-20 New to MTG? Learn to ride with MTG Explained（14 集、每集约 2 分钟、集名清单、播放列表链接）；12-17 Major Physics Update Now Available（**FIX TO A CRASH ON LAUNCH**：Frame Generation 存档 → 删 `%LOCALAPPDATA%MotocrossTheGameSavedConfigWindows` 下 `GameUserSettings.ini` + `%LOCALAPPDATA%MotocrossTheGameSavedSaveGames` 下 `MTGVideoSettingsGameSave.sav`，只重置画面设置；Suspension：springs/dampers/sag retuned + anti-squat torque；Tires：tire load bug fix / lateral grip / slide control / rolling resistance；Steering：increased slide control；Gain/Sensitivity −5..5 被 retune；新设置 Flick Speed（5 = disabled）、Lean Angle Mode（100=Angle / 0=Speed）、In Air Steer Speed、Invert in air、Forward/Backward Sensitivity、Lateral Sensitivity、Deadzone、Combined Brake Ratio、Landing Assist（Settings Menu > Gameplay tab > Riding Aids，Beginner 默认开）；3 presets；Freeride + Reche Canyon 预览（solo + private events）；VMX450 新引擎声；DNS 状态；Casual Practice 10→5 min、Race 15→12 min；Gate Selection 确认弹窗 + 方向键；Estrella 首个显示；MegaLights + pylon shadows on Estrella；High preset Lumen 代替 SSGI/SSR；Frame Generation Video 选项默认关；wheel/tire track/animation 优化；rider looks at landing zone；Bug Fixing 12 条（air flip too fast、hands leave handlebars、safer respawns、super ultrawide 1080p、Pacific Crown/Estrella lighting、Lumen/MegaLights flicker、ghost/replay ragdoll、translations、name/number on bike、JVDL AXIOM helmet carbon、Steam auth error）；Known Issues：website leaderboards 显示旧补丁结果、Frame Generation + FSR 可能崩溃）、12-16 Get Ready（settings rescale、half steps、presets、首次启动选 preset、Settings Menu > Gameplay tab、Freeride 预览）、12-12 Pit Board #1（Pit Board 栏目、road to version 1.0 on PC, Xbox Series, PlayStation 5；rider animations 物理驱动；suspension / steering / Freeride / Lumen / MegaLights / safer respawns / name and number on bike；"we'd rather ship it right than ship it fast"）、11-26 Supercross WIP（1:1 supercross track with VMX450F、leaderboards back in a few hours）、11-21 Early Access Week 1 Patch（16→20 players casual、server capacity、connection 修复、Ready 修复、5 分钟后自动关房、新手 splash beginner preset Gain -4/Sensitivity -5/Linearity -1/Deadzone 10、MTG Explained 按钮、Pit > Events 修复、FSR 崩溃已知 bug、degraded mode：P2P / ghosts / leaderboards off、「no physics changes」、roadmap 待出）、11-18 Thank You, Riders（foundation is the physics；不是 "right-trigger simulator"；factory 250F dyno；realistic track scale；四条 riding habit；Photo Mode）、10-04 End of September（68,000 wishlists；Rider Physics V5；first full set of rider assists；tyre behaviour；clutch 250F/450F；**450F physics package implemented**；camera 参数；stamina；queue-based matchmaking；Kickstarter backers October；terrain deformation not in initial EA；goal version 1.0）、09-04 End of August（67,000 wishlists；Estrella MX "most beginner-friendly track"；low-speed physics）、08-04 End of July（66,000 wishlists；camera FOV/distance/height；Reche Canyon、Arenacross / Beginner Supercross track；10,000 spectators；new helmet）、07-04 End of June（63,000；首次 Alpha multiplayer；Physics and Handling Rework）、06-04 End of May（62,000；rider physics 独立于 bike；更新官网 roadmap；AI disclaimer；team video）、05-04 End of April（60,000；private Alpha 重开；Kickstarter campaign ended November 2024）、04-03 End of March（tyre model retuned「turn slip」；engine tuning；Linköping 性能修复）、03-05 End of February（off-track detection v1.0；full race logic；UE 5.7；flaggers）、02-06 End of January（DLSS/FSR；web leaderboard；Alpha update）、02-21 MTG Gameplay January 2026 视频、01-08 Ducati（first official OEM licensing agreement；Ducati DLC Pack「at launch」；Desmo450 MX；"beginning of a series"）、01-08 Yamaha（strategic partnership；YZ250F/YZ450F/YZ125/YZ250；two-stroke + four-stroke；Yamaha DLC Pack「at launch」）、2025-08-02 End of July 2025（Photo Mode、ghost、stoppie 等）、2024-11-22~24 devletter（Physics Engine / Sound Engine / Weather System / Ground deformation / Online Racing System / Stamina System and Realistic Crash / Customization）。
- **官方 YouTube**：播放列表 `MTG Explained: Riding Techniques`（PLSWneBIlHD5k）14 集，oEmbed 逐条验证频道 "Motocross The Game"：Controls and Controller Setup_01 (gOmADh1oZ28)、Rider Aids_02 (1gNkfBOkbjQ)、Throttle Control_03 (aap1PGjeuGg)、Gear Selection_04 (Y0NZY3jnC_0)、Braking_05 (4IkCL02sE20)、Body Positioning_06 (pS0lRbUCC3w)、Basic Cornering_07 (XF8omzd0u0Q)、Basic Jumping_08 (9K3445dlK3U)、Leg Work_09 (MBYKJ4xC-ME)、Advanced Cornering_10 (43mYDwjuu9g)、Advanced Jumping_11 (6LVFLjuxKEk)、Clutch Control_12 (VWZVF66vOQ8)、Whips_13 (6seq49J-eBM)、Scrubs_14 (E32MDp_Pc-c)；播放列表时长 1:59–2:32。另 Pit Board #1 视频 2zJmf90gH58、Supercross WIP EfERHAuHt7s。
- **社区（仅交叉，标 Community）**：Steam 评测 top-rated 10 张（好评称 steep learning curve / "really satisfying" / "If you want an arcade game, this isn't for you"；差评 "NO OFFLINE PLAY AT ALL. Online connection only" / 边缘出界立即作废 / EULA 禁 mod、always-online / 缺 deformation / EULA 与联机争议）；Steam 讨论区 15 个 active topics + 9 帖 OP（EZ mode settings 49% 摇杆 / Random stutter rubber banding / mon jeu ne se lance plus / steam deck / foot pedal / multi-controller / wheelie maps / no 450 lobbies / launch error）。

## 3. 关键词依据（与矩阵对应）

- 词库簇（149 独立词 / 158 有效词条）：how to play / beginner guide / tips / guide / how to play early access（→ `how-to-play-beginner-guide`，页型 beginner）；settings guide / gameplay settings / controls / sensitivity（→ `controls-and-settings`）；how to whip（→ `how-to-whip`）；update / latest update / new update / next update / patch notes / november update（→ `major-physics-update`）；roadmap 类（→ `roadmap-and-pit-board`）；early access / price / release date / ps5 / xbox / console release date / steam / demo / release schedule / system requirements / game pass / steam deck / steam charts / player count（→ `early-access-price-and-platforms-faq`，页型 faq）；system requirements / specs / gpu（→ `system-requirements`）；bikes / yamaha / ducati / dlc / 250f / 450f（→ `bikes-and-oem-partnerships`）。**不做兑换码 codes 页**（词表 Codes 2 条 = "early access code" / "steam code"，指买游戏/Steam key，官方未公布任何兑换码 → `--no-codes` 建站；「有没有兑换码」在 early-access FAQ 与 `/faq` 回答）。
- 噪声/撞名（29.1%，不建页）：`motocross game 2001–2025` / `motocross madness` / `mxgp` / `motogp` / 真人 motocross 技巧词 等。
- 矩阵：`keyword-results/motocrossthegame-matrix.md`（5 组 MECE：上手与操作、核心机制、更新与路线、平台价格配置、DLC/OEM；P0 8 行 = 8 篇 guide 全覆盖；`/faq` 与 `/tier-list` 路由单列不占行；P1 5 行未建：mods-support-faq / updates-history / leaderboards-time-attack / multiplayer-racing / reche-canyon-freeride）。
- `node scripts/keyword-coverage.mjs --slug motocrossthegame --check` → **exit 0，P0 8/8 = 100%**，P1 0/5（D+30 前补）。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/how-to-play-beginner-guide` | 新手上手：MTG Explained 14 集、摇杆=倾角、3 preset、第一小时 | beginner | 1,596 | 6 表（2 张 ≥5 行） | 55 / 149 |
| `/guides/controls-and-settings` | 12-17 新设置（Flick Speed / Lean Angle Mode / In Air Steer Speed / Invert in air / 两项 Rider 灵敏度 / Deadzone / Combined Brake Ratio / Landing Assist）+ 重调 + 手柄 | boss-or-mechanic | 1,511 | 6 表（3 张 ≥5 行） | 56 / 142 |
| `/guides/how-to-whip` | whip / scrub：官方教程 13–14 集在教什么、12-17 空中改动、练习顺序 | boss-or-mechanic | 1,513 | 6 表（5 张 ≥5 行） | 53 / 154 |
| `/guides/major-physics-update` | 12-17 大更新：启动崩溃修复、悬挂/轮胎/转向改动、新设置、Freeride、DNS、bug fixes、11 月补丁 | boss-or-mechanic | 1,492 | 5 表（5 张 ≥5 行） | 52 / 152 |
| `/guides/roadmap-and-pit-board` | 路线图（1.0 on PC/Xbox Series/PS5、terrain deformation、esports、console）、Pit Board、时间线 | boss-or-mechanic | 1,523 | 4 表（4 张 ≥5 行） | 53 / 159 |
| `/guides/early-access-price-and-platforms-faq` | 11-16 EA、$39.99、PC only、PS5/Xbox「to follow」、demo、评测 Mixed 69%、126 online、配置、语言、兑换码 | faq | 1,244 | 5 表（5 张 ≥5 行） | 56 / 157 |
| `/guides/system-requirements` | PC 配置 Min/Rec、DX11/12、12-17 引擎更新、DLSS/FSR、Lumen/MegaLights、Frame Generation、Steam Deck | faq | 1,360 | 7 表（7 张 ≥5 行） | 54 / 155 |
| `/guides/bikes-and-oem-partnerships` | 250F / 450F、Ducati/Yamaha OEM 公告、DLC 状态 [Unconfirmed]、VMX450F/VMX450、workshop、JVDL AXIOM helmet | boss-or-mechanic | 1,229 | 5 表（3 张 ≥5 行） | 56 / 158 |
| `/faq`（app/faq/page.tsx） | 14 条购买前问答 + FAQPage JSON-LD | faq | — | FAQPage JSON-LD | title 52 / desc 158 |
| `/tier-list`（app/tier-list/page.tsx） | 优先顺序 S/A/B/C/D（学什么、调什么、不要等什么）+ How to Read + 6 条 Sources + Update Log | tier-list | — | 5 层 tier 展示 + Sources | title 56 / desc 154 |

- 合计 guide 正文词数：**11,468**（lint 口径；单篇 1,229–1,596，全部 ≥1,200）；lint 0 ERROR / 0 WARN；静态检查 8/8 通过。
- H1 全 1；`related` 块状数组 6 条且全部指向存在 slug；sources 7–10 条且官方 5–7 条；**非文字元素 = 数据表**（每篇 4–7 张表，其中 ≥5 行 2–7 张；未使用竞品截图或 AI 生成假游戏画面）；未加 SVG（按 2026-12-08 规范「新建站逐步执行」，允许的三种类型里选数据表）。
- **数字来源口径**：价格/平台/语言/配置取 2026-12-28 appdetails；评测与在线取同日商店页 HTML 与 `GetNumberOfCurrentPlayers`；所有 12-17 设置与数值取官方公告原文；YouTube 教程只引集名与时长；DLC 上架状态、VMX 命名、Yamaha 标题全文、Steam Deck、Xbox One、Game Pass、键盘布局、离线模式等标 [Unconfirmed]。

## 5. 使用的来源（URL + 抓取日期 2026-12-28）

官方（A 级，O1–O8）：
- O1 Steam appdetails：https://store.steampowered.com/api/appdetails?appids=3188660&l=english&cc=us ；商店页：https://store.steampowered.com/app/3188660/Motocross_The_Game/
- O2 Steam News：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3188660&count=100&maxlength=0&format=json （27 条，2025-08-02→2026-12-20）；公告页 https://store.steampowered.com/news/app/3188660
- O3 官方 YouTube 播放列表：https://www.youtube.com/playlist?list=PLSWneBIlHD5k （14 集，oEmbed 逐条）
- O4 在线人数：https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=3188660 （126）
- O5 官方站 https://motocrossthegame.com （403 Cloudflare，未取得正文）
- O8 公告 canonical 页：https://steamcommunity.com/app/3188660/eventcomments/693154906269286868 （12-20）、/202262643144130888（12-17）、/693154906269286904（12-16）、/683021172777944636（12-12）

社区（B 级，C1–C2）：
- C1 Steam 评测 top-rated：https://steamcommunity.com/app/3188660/reviews/?browsefilter=toprated&p=1
- C2 Steam 讨论区：https://steamcommunity.com/app/3188660/discussions/ （15 active topics + 9 帖 OP）

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug motocrossthegame --name "Motocross The Game" --developer "Virtual MX Studios" --publisher "Virtual MX Studios" --release-date 2026-11-16 --steam-id 3188660 --dir motocrossthegamewiki --no-codes` | 0 | 站点生成；GA4 一次成功：**propertyId 571858095 / measurementId G-QPMLYXZ0VS**；`dashboard/lib/sites.ts` 写入；`.agent/ga4-ids.json` 写入；飞书「站点台账(人工)2026-12」补行（站点 + GA4 两列）；⚠️ `--no-codes` 警告 `lib/metadata.ts` codes 文案模式未命中 → 手工把 `"Motocross The Game codes"` 换为 `"Motocross The Game early access"`，并把 boss/walkthrough/achievements 模板措辞改为 settings guide / how to play / system requirements；`app/page.tsx` / `app/about/page.tsx` / `app/guides/page.tsx` / `lib/seo-config.ts` 模板 boss 措辞已改为本站措辞；`components/Header.tsx` tier-list 标签改为 Priority Tiers |
| lint | `node scripts/lint-guides.mjs motocrossthegamewiki --changed` | 0 | 全部通过（0 ERROR / 0 WARN） |
| 静态检查 | 内联脚本（title/description 长度、H1、首段词数、related 块状、sources、表数） | 0 | 8/8 通过；无重复 title/desc |
| 残留 | `node scripts/check-site-residue.mjs motocrossthegamewiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug motocrossthegame --check` | 0 | P0 8/8 = 100%；P1 0/5 |
| SEO 本地 | `node scripts/seo-check.mjs --site motocrossthegamewiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| build | `pnpm install` + `pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/robots.txt、/sitemap.xml …）；vercel.json installCommand=pnpm install、geist 自托管已核对 |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project motocrossthegamewiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | 创建项目 `prj_6VEq8oTci07cLsQgV8hJsqntG9rM` + `.vercel/project.json` + `.env.local`（gitignored） |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh motocrossthegamewiki` | 0 | `motocrossthegamewiki-4k6djsb9w-…vercel.app`；HTTP 200；deploy-log ok（21:49:41）；`vercel inspect` 确认 Aliases 含 `https://motocrossthegamewiki.vercel.app` |
| 内容修订后重新构建/部署 #2 | 补 eventcomments 公告 URL、收紧措辞、去 index 字段 | 0 | `motocrossthegamewiki-5xgwzzmlf-…vercel.app`；HTTP 200；deploy-log ok（21:57:31）；inspect Ready；Aliases 含 `https://motocrossthegamewiki.vercel.app` |
| 线上验证 | `dig +short @1.1.1.1 motocrossthegamewiki.vercel.app` → 216.198.79.3 + `curl --resolve` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、8 篇 guide、`/about`、`/privacy`、`/terms`、`/contact`、`/icon.png`、`/google12f8715471cef7b7.html`、`/sitemap.xml`、`/robots.txt` 全部 **200**；16 个 HTML 路由 `<h1` 全 = 1；sitemap **16 loc**（8 静态 + 8 guide）；guides 页含 `G-QPMLYXZ0VS`；不存在路径返回 **404** |
| SEO 线上 | `node scripts/seo-check.mjs --site motocrossthegamewiki --live --report logs/seo-fix-motocrossthegamewiki.md` | 0 | ERROR 0 / WARN 12（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5、L-DESC-LEN×2；均为 WARN 口径暂不处理项） |
| 广告位 | `node scripts/check-ad-slots.mjs motocrossthegamewiki --live` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列）；layout/PageAdBanner/GuideLayout 挂载已核对 |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site motocrossthegamewiki` | 0 | ✓ 已在 dashboard 注册 |
| build-history / STATS / delivery | 未动（按任务要求交主 Agent） | — | — |

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `motocrossthegamewiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；确认线上 dashboard 是否含新站（若 webhook 未自动生效，按既有做法手工部署 dashboard）。
4. **STATS / build-history / delivery**：未跑 `node scripts/update-stats.mjs`、未写 build-history、未写 delivery（按任务要求交主 Agent）。
5. **`public/icon.png`** 仍为模板图标。
6. **`--no-codes`**：`lib/metadata.ts` 的 codes 关键词已手工改为 `Motocross The Game early access`（模板 pattern 未命中）。
7. **P1 候选未建**：mods-support-faq、updates-history、leaderboards-time-attack、multiplayer-racing、reche-canyon-freeride（矩阵 P1 行保留，D+30 前按数据补）。
8. **本地 `.env.local` / `.vercel/` 不入库**；commit 时若受全局 gitignore 影响需 `git add -f motocrossthegamewiki/public/`。
9. 本轮未跑 git commit / push（主 Agent 统一提交）。
10. **官方站不可取**：motocrossthegame.com Cloudflare 403；官网 roadmap 页面原文未拿到，路线图以 Steam 公告与商店页 "Coming next" 为准。
11. **生命周期**：daily-scan 判长期候选（在线多人 PvP、在营 EA、模拟）；D+30 按 PV 复核。
12. **数据来源提醒**：DLC 上架状态、VMX450F/VMX450 命名、Yamaha 标题全文、Steam Deck、Game Pass、键盘布局、离线模式等标 [Unconfirmed]；竞对站只用于题材确认，未引用任何正文或数值。
