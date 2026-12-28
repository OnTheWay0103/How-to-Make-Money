# MOTOCROSS THE GAME — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/motocrossthegame.md` 词库整理（2026-12-24 采集：原始建议 339 / 去重 223 / 有效词条 158 / 独立词 149 / 近重复变体 9 / 噪声率 29.1% / 品牌锚定率 70.9%；本文件**未重采、未改词库与 `CANDIDATE-POOL.md`**）。
> 素材源见 `keyword-results/motocrossthegame-sources.md`（每页 ≥2 源、≥1 官方；官方源 O1–O8，社区源 C1–C4）。事实基准日 **2026-12-28**。
> 口径：一个搜索意图 = 一行；页型取 `codes` / `beginner` / `tier-list` / `boss-or-mechanic` / `faq` / `nav`；首批 8 篇 P0 guide + `/faq` + `/tier-list` 两个路由页。
> 事实基准（2026-12-28 抓取，Steam appdetails / 商店页 HTML / News API / 官方 YouTube 播放列表 / Steam 评测页 / 讨论区）：appid **3188660**；开发商=发行商 **Virtual MX Studios**；**$39.99 USD**（2026-12-28 抓取无折扣）；**2026-11-16** Early Access 上线（Steam release_date "Nov 16, 2026"）；**Racing / Simulation / Sports / Early Access**；Windows only（Steam，mac/linux 无）；categories Single-player, Multi-player, PvP, Online PvP, Cross-Platform Multiplayer, Gamepad Recommended, Partial Controller Support；**9 种界面语言**（English 全音频；French, Italian, German, Spanish - Spain, Finnish, Portuguese - Brazil, Swedish）；Steam **Mixed — 69% of 1,045**（2026-12-28，近期 30 天 71% of 323）；同时在线 **126**（`GetNumberOfCurrentPlayers`，2026-12-28）；最新官方公告 **2026-12-20「New to MTG? Learn to ride with MTG Explained」**，最近一次大更新 **2026-12-17「Major Physics Update Now Available」**。
> 竞争复核：`logs/daily-scan-2026-12-28.json` buildQueue #3（serp-verdicts 2026-12-28 00:51 UTC）：「motocross-the-game.wiki (thick guides) + motocrossthegame.wiki (physics/roadmap, thick, 53 urls) + motocrossthegame.fun (ratings/licenses, thick) + motocrossthegamewiki.wiki (tracks, thin) → P_SERP≈2.5；probe motocrossthegame.wiki 53 urls → P_eff=max(1,2.5)=2.5<3 gate2 passes (borderline)；撞名检查：词表指向 Virtual MX Studios 摩托越野模拟器 → 闸门3 过，攻略型余量薄」。差异化：全站只引官方原文（Steam 商店页 / Steam 公告 / 官方 YouTube 播放列表 / 官方站公告镜像）+ 逐条标注，数值带日期，未确认项标 `[Unconfirmed]`，不抄竞对正文、不引竞对数值。
> 撞名/噪声提示：噪声 29.1%（`motocross game 2001–2025` / `motocross madness` / `mxgp` / `motogp` / 真人 motocross 技巧词）不建页。**无真实「codes」攻略型词**：词表 Codes 2 条（`early access code` / `steam code`）都是口语里的「游戏本体/激活码」，官方未公布任何兑换码 → **不建 codes 页**，`--no-codes` 建站；「有没有兑换码 / early access code 指什么」并入 `early-access-price-and-platforms-faq` 与 `/faq`。
> 数据缺口提示：官方站 motocrossthegame.com 对数据中心 IP 返回 Cloudflare 403（2026-12-28 抓取失败），官网内容改以 Steam 公告内引用的官网文章标题与 Steam 公告正文为准；官网公开路线图页面未取到原文 → 路线图只用 Pit Board / 开发月报里的官方措辞，未列日期标 `[Unconfirmed]`。

## 页面矩阵（P0，8 篇内容页 + `/faq` + `/tier-list`）

### 分组 A｜上手与操作（Beginner / Controls & Settings）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| how-to-play-beginner-guide | motocross the game how to play / motocross the game beginner guide / motocross the game tips / motocross the game tips and tricks / motocross the game guide / how to play motocross the game early access | 新手上手：官方「MTG Explained」14 集教程清单（每集约 2 分钟）+ 官方核心原则「摇杆不是指方向，是控制车身倾角」「别把油门当开关，进跳台前先选好档位与速度」+ 3 个 preset（Beginner / Intermediate / Pro）+ 第一次启动选预设 + 12-17 物理更新后前 48 小时先做什么 + 辅助开关在哪（Settings Menu > Gameplay tab > Riding Aids） | beginner | P0 | O1, O2, O3, C1, C2 | 1,500 |
| controls-and-settings | motocross the game settings guide / motocross the game gameplay settings / motocross the game controls / controller settings / deadzone / sensitivity | 设置与操作：12-17 更新后的新设置项（Flick Speed、Lean Angle Mode 100=Angle/0=Speed、In Air Steer Speed、Invert in air、Forward/Backward Sensitivity、Lateral Sensitivity、Deadzone、Combined Brake Ratio、Landing Assist）+ 三个 preset + Gain/Sensitivity −5..5 被重新标定（旧值不等于新值）+ 相机 FOV/距离/高度 + 手柄（Gamepad Recommended、Partial Controller Support、改键与脚踩板 / 多手柄诉求 [Community]） | boss-or-mechanic | P0 | O1, O2, C1 | 1,300 |

### 分组 B｜核心机制（Physics / Whip & Scrub）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| how-to-whip | motocross the game how to whip / whip / scrub / whips / scrubs | 甩尾（whip）与压平（scrub）：官方教程第 13 / 14 集在教什么；12-17 物理更新的空中相关改动（空中翻转过快 bug 修复、In Air Steer Speed、Invert in air、Landing Assist 接管空中转向与油刹、摔车更难触发）；官方原话「whips and scrubs with real precision」（商店页）；玩家提示 [Community]；不含具体按键（官方教程视频未转录 → 标 [Unconfirmed]） | boss-or-mechanic | P0 | O1, O2, O3, C1 | 1,200 |

### 分组 C｜更新与路线（Updates / Roadmap）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| major-physics-update | motocross the game update / motocross the game latest update / motocross the game new update / motocross the game next update / motocross the game patch notes / motocross the game november update | 12-17 大物理更新：启动崩溃修复步骤（删 GameUserSettings.ini 与 MTGVideoSettingsGameSave.sav 两个文件）、悬挂 / 轮胎 / 转向改动、新设置、Freeride 预览 Reche Canyon、DNS 状态、Casual 时间缩短、引擎升级；11-21 Week 1 Patch 与 11-18 首发后公告要点 | boss-or-mechanic | P0 | O1, O2, C1, C2 | 1,400 |
| roadmap-and-pit-board | motocross the game roadmap / motocross the game news / motocross the game latest news / motocross the game new tracks / motocross the game 1.0 | 路线图与 Pit Board 栏目：目标 version 1.0 on PC / Xbox Series / PlayStation 5；即将到来的地形变形（terrain deformation）、电竞、主机版（商店页 "Coming next"）；Pit Board #1（骑手动画重做、Freeride、Lumen High、MegaLights on Estrella）；12-20 MTG Explained 教程；OEM 合作（Yamaha / Ducati）走向 | boss-or-mechanic | P0 | O1, O2, O3 | 1,200 |

### 分组 D｜平台、价格与配置（Release / Platforms / System）→ 词型 faq

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| early-access-price-and-platforms-faq | motocross the game early access / motocross the game price / motocross the game release date / motocross the game ps5 / motocross the game xbox / motocross the game console release date / motocross the game steam / motocross the game demo / motocross the game release schedule | 2026-11-16 Early Access 上线；$39.99 USD（无折扣）；Steam PC 先行，PS5 / Xbox Series X\|S 后续（Pit Board 原话）；有没有 demo（Steam 商店页无 Demo 按钮 [Unconfirmed]）；有没有免费周末；跨平台（Steam category Cross-Platform Multiplayer，主机未发售）；评测 Mixed 69% of 1,045；同时在线 126；PC 配置 Min/Rec；9 语言；Steam Deck [Unconfirmed]；Xbox Game Pass 不在 —— 无官方 listing [Unconfirmed]；有没有兑换码（无） | faq | P0 | O1, O2, C1, C4 | 1,600 |
| system-requirements | motocross the game system requirements / specs / gpu | PC 配置逐项解释：Min（Win10 64-bit / Ryzen 3 5300G 或 i3-12100F / 16GB / RX 6500 XT 或 GTX 1650 Super / DX11 / 30GB / 宽带）与 Rec（Win11 64-bit / Ryzen 5 5600X 或 i5-12600K / 32GB / RTX 3060 Ti 或 RTX 4060 Ti 或 RX 6700 XT / DX12 / 50GB）；12-17 引擎升级「Performance may differ from the previous build」；DLSS / FSR、Lumen / MegaLights、FSR 崩溃已知问题；按配置档位给建议 | faq | P0 | O1, O2, C1, C2 | 1,200 |

### 分组 E｜DLC / 厂商授权（Bikes / OEM）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| bikes-and-oem-partnerships | motocross the game bikes / motocross the game yamaha / motocross the game ducati / motocross the game dlc / motocross the game 250f / motocross the game 450f | 游戏内车辆：商店页列出的 250F 与 450F（各自独立 engine / gearbox / suspension / power-delivery model）；2026-01-08 两条 OEM 公告（Ducati 首个、Yamaha 合作、YZ 系列、Ducati DLC Pack 与 Yamaha DLC Pack「at launch」）；Steam 现有 DLC 列表（2026-12-28 appdetails 未列 dlc → 标 [Unconfirmed]）；游戏内出现过的车型名（VMX450F、VMX450）与 JVDL AXIOM 头盔 | boss-or-mechanic | P0 | O1, O2, C2 | 1,200 |

### 路由页（不计 guide；单列不占矩阵行）

| 路由 | 目标搜索词 | 内容 | 素材源 |
|---|---|---|---|
| `/faq`（app/faq/page.tsx） | motocross the game faq / is motocross the game free / motocross the game xbox game pass / motocross the game steam deck / motocross the game multiplayer | 12–15 条购买前问答（短问短答，与 release FAQ 不重复措辞）+ FAQPage JSON-LD | O1, O2, O4, C1 |
| `/tier-list`（app/tier-list/page.tsx） | motocross the game tier list / priority tiers | 编辑优先级排序：把「先学什么、先调什么、先买什么」分 S/A/B/C 四层（与 `how-to-play-beginner-guide` 同源同口径；每条有官方来源或标 editorial）+ Sources + Update Log | O1, O2, O3 |

## P1 候选（D+30 前按数据补，本轮不建）

| 页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源 | 目标词数 |
|---|---|---|---|---|---|---|
| mods-support-faq | motocross the game mods / does motocross the game have mods / will motocross the game have mods | 官方对 mod 的立场（商店页无 Workshop category → 不支持 Steam Workshop [Unconfirmed]；玩家评测提到 EULA 禁止未授权 mod [Community]）；买前要知道的事 | faq | P1 | O1, C1 | 1,000 |
| updates-history | motocross the game updates / motocross the game update today | 2026-11-16 → 12-20 全部 Steam 公告时间线与每次改动汇总 | boss-or-mechanic | P1 | O2 | 1,200 |
| leaderboards-time-attack | motocross the game leaderboard | 官方时间挑战全球排行榜（per bike class、官网可见）、11-21 排行榜暂时下线、11-26 恢复、12-17 官网排行榜仍显示旧补丁结果 | boss-or-mechanic | P1 | O1, O2 | 1,000 |
| multiplayer-racing | motocross the game multiplayer / crossplay | 专用服务器、matchmaking 队列、私人房间、Dual Rating System（Skill + Safety）、Casual 上限 20、5 分钟自动关房、P2P 降级模式 | faq | P1 | O1, O2, C2 | 1,200 |
| reche-canyon-freeride | motocross the game freeride / reche canyon | Freeride 模式首个预览地图 Reche Canyon、solo 与 private events | boss-or-mechanic | P1 | O2 | 1,000 |
