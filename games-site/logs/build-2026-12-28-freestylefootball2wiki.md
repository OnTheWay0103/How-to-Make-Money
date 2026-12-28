# BUILD-2026-12-28-freestylefootball2wiki — 建站记录

- 任务：BUILD-2026-12-28-freestylefootball2wiki（2026-12-28 差一点顺延建站）
- 日期：2026-12-28
- 站点目录：`freestylefootball2wiki/`
- 域名：`https://freestylefootball2wiki.vercel.app`
- 游戏：**FreeStyle Football 2**（Steam appid 4004820），开发商 **WOORE**，发行商 **JOYCITY**，2026-12-03 10:00 UTC 发售（Steam PC = Windows；Xbox Series X|S / Xbox PC / PS5 见官方商店），5v5 在线多人足球（Action / Massively Multiplayer / Sports；tags Sports, Arcade, Online Co-Op, eSports, Football (Soccer) …），**$29.99 USD**，9 语言（EN/KR 全音频），25 Steam 成就，Steam Mostly Positive 72% of 1,070（12-28）
- 版本基准：**2026-12-22「December 23 (Wed) Build Update」**（最新）；12-15 发布、12-17 更新的 Patch Notes；12-08 发布、12-10 生效的 Season 0 Patch Notes；12-09 的 Dec 9 Build Update；12-03 正式发售。游戏公告不印版本号，正文一律写日期
- 关键词报告：`keyword-results/freestylefootball2.md`（2026-12-24 采集：原始建议 291 / 去重 166 / 有效词条 101 / 独立词 95 / 近重复变体 6 / 噪声率 39.2% / 品牌锚定率 60.8% / 34 次请求失败 0）
- 前置产物：`keyword-results/freestylefootball2-matrix.md`、`keyword-results/freestylefootball2-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-28.json` nearMiss：FreeStyle Football 2（appid 4004820，C 池 D+25，2026-12-03，评测 1070，独立词 95，攻略型 19，guideShare 18.8%，P_eff=1，Why「排序靠后（三闸已过）」）。
- 闸 1 需求：独立词 95 ≥ 20，攻略型 19 ≥ 15 — 通过。
- 闸 2 竞争：`logs/serp-verdicts.json` freestylefootball2（2026-12-28 00:51 UTC 复核）：「freestylefootball2.wiki (guides hub, thick, new) + freestylefootball2.org (12 characters roster DB, thick, created 2026-12-07 → new) = 2 new-cohort sites merged to 1；PCGamingWiki + IGN single article + mefmobile single guide not counted；no Fextralife/Game8/Fandom hub；probe freestylefootball2.wiki 39 urls → P_eff=max(1,1)=1<3 gate2 passes」。两家竞对均为新开同批站 → 差异化：全站只引官方原文 + 逐条标注，不引用竞对正文/数值。
- 闸 3 内容可写：官方源 O1–O8（Steam appdetails + 商店页 HTML、Steam News 45 条 03-16→12-22、官方站 common.js charData + translation.js + CMS board 199/108/98/88、成就页 25 条 + 全球完成率 API、DLC/demo appdetails 5 条、Xbox 商店页、PS Store 页、官方 YouTube oembed）+ 社区源 C1–C7（Steam 评测页、Steam 讨论区 278 帖 / 16 帖正文、Steam 指南列表 2 篇、话题清单、竞对 sitemap 线索、Video Chums 8.4/10 引文）可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：daily-scan 未对 nearMiss 生成 lifecycle；按 `docs/STRATEGY-生命周期与止损.md` §4.2 自判：绿灯 = 多人/在线 PvP（Steam categories Online PvP、Online Co-op、Cross-Platform Multiplayer）+ 系列续作（FreeStyle Football 系列，前作 Freestyle Football）+ 近 90 天更新（12-3/12-9/12-17/12-22 多次更新）→ **长期候选** 倾向；Build/职业深度未核（无职业，角色有技能）；首批 8 页按 P0 照建。
- 站目录预检：`ls -d freestylefootball2wiki` 初始不存在。
- **简报前提与官方源核验**：`developers` = ["WOORE"]、`publishers` = ["JOYCITY"]；`release_date` Dec 3, 2026；`price_overview` 2999 / 2999 / discount 0 → **$29.99**（12-28 抓取无折扣）；`platforms` Windows true / mac false / linux false；`categories` Single-player, Multi-player, PvP, Online PvP, Co-op, Online Co-op, Cross-Platform Multiplayer, Full controller support, Gamepad Recommended, DualShock/DualSense, Family Sharing；`achievements.total` **25**（0 hidden）；`supported_languages` **9** 种；Steam 评测 **Mostly Positive — 72% of 1,070**（商店页 HTML：`summary_num_reviews 1070 / summary_num_positive_reviews 771`；`filter_options` 861 好评 / 326 差评 / 1070 Steam 购买 / 117 非 Steam 购买）；**评测数 1,070 与 daily-scan 一致**；**Xbox / PS5**：Xbox 商店页列出 Xbox Series X|S / Xbox PC / Xbox Cloud Gaming / Handheld、Game Pass 收录（Standard "Included with Game Pass"）、Deluxe $39.99 / Ultimate $69.99；PS Store concept 页存在、$29.99、PS Plus 在线、up to 10 online players；**DLC**：5004890 Deluxe $10 / 5004900 Ultimate $40 / 5533390 Player Pass $29.99（Dec 17）/ 5874800 Son Heung-min $11.99（Dec 22）；**Demo**：4599930 Free Weekend 12-25~27 PST；**「codes」**：词表 Codes 0 条；官方站 FAQ 有「쿠폰 코드는 어디서 입력하나요? 게임 내 쿠폰 입력 메뉴」（游戏内有兑换码输入菜单）但**无任何官方公布的可用兑换码** → `--no-codes` 建站，不建 codes 页；「有没有兑换码」在 release-date-platforms-faq 和 `/faq` 回答。
- **官方源冲突记录**：① 官方站首页购买区横幅（韩文，预购期文案）仍写「最多 20% 折扣 + 11 月 30 日早鸟」，与 12-28 Steam/Xbox/PS 现价（$29.99 无折扣）冲突 → 正文以商店页现价为准，横幅记录在 sources；② 官方站 `charData` 10 角色（无 Thor），但 12-8/12-15 平衡公告以 Thor 为主角（Mjolnir Header、数值）→ 正文写「官方源互相矛盾，Thor 位置 [Unconfirmed]」；③ 官方站 `charData`/translation.js 有 10 人，官方站首页标语「앞으로 등장할 더 많은 선수들을 기대해주세요」；④ Steam 商店页评测标签「Mostly Positive (1,070) - 72%」vs 仓库自带的 filter tally 861/326（≈72.5%）→ 正文用商店页标签口径。
- **竞对发现**（只用于题材，不引正文）：freestylefootball2.wiki（sitemap 39 URL，lastmod 2026-09-05，内容为 9 月 OBT 前口径）guides/players/tier-list/tools/updates；freestylefootball2.org（sitemap 57 URL，含 8 语言，页面自述 "All 12 launch characters"、Steam Very Positive 85% of 619 为旧数）→ 说明竞对内容旧/口径与官网 12-28 数据不符，本站以官方当日数据为准。

## 2. 事实基准（Steam appdetails / 商店页 / 新闻 / 成就页 / 完成率 API / 官方站 / Xbox / PS Store，2026-12-28 抓取）

- `name` FreeStyle Football 2；`steam_appid` 4004820；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["WOORE"]；`publishers` ["JOYCITY"]；`website` https://freestylefootball2.com；`support_info` url https://freestylefootball2.com/en/contact-us，email fsf2_support@joycity.com。
- `release_date` **Dec 3, 2026**；`genres` Action, Massively Multiplayer, Sports。
- `price_overview`（US）：initial 2999 / final 2999 / discount 0 → **$29.99**。
- `platforms`: Windows true / mac false / linux false；`controller_support` full；`categories`: 如上；`dlc`: [5004890, 5004900, 5533390, 5874800]；`demos`: [4599930]。
- `supported_languages` **9**：English*, Korean*, French, German, Spanish - Spain, Japanese, Portuguese - Brazil, Simplified Chinese, Traditional Chinese（* 全音频）。
- `recommendations.total` 1070；商店页 HTML `All Reviews: Mostly Positive — 72% of the 1,070`；`achievements.total` **25**。
- About the Game：Play Your Own Style / Team Play Powered by Skills / Strategic Formations / Arenas Full of Character / Make It Your Moment / Every Character Has a Story；版本：Standard / Deluxe（FEROX Wrestling Set 3 件、Player Recruit Ticket x2、Deluxe License、Prism x500、Reyal x5,000）/ Ultimate（Deluxe 全部 + Lifetime Free Ultimate Items、Premium Pass Ticket、Death Game Set 4 件、Character Holograms 8 种、Ultimate License、Prism x2,000、Reyal x13,000）。
- `pc_requirements` Min：Win 10 64-Bit / i5-9400 or R5 3500X / 16 GB / GTX 1650 or RX 6400 / Broadband / 60 GB；Rec：Win11 64bit / i5-12400 or R5 5600 / 16 GB / RTX 2070 or RX 5700 / 60 GB。
- popular tags：Sports, Arcade, Online Co-Op, eSports, Football (Soccer), Multiplayer, Character Customization, Action, PvP, Party Game, Family Friendly, 3D, Controller, PvE …；截图 18 / 视频 6。
- **Steam News 45 条（03-16 → 12-22，官方 44 + PlayGround.ru 外链 1）**：12-22 Dec 23 Build Update（Son standalone / Son 进 League / Top Player Replays / 不当行为检测与 Verification Match / Teamwork B+ 才给 Reyal 和任务进度 / 中距离角度阈值 10°→14°@25m / Sanchez、Lena、Tarantula、Qri 数值 / 表情限制 / 技能输入窗口 0.2→0.3s / 六属性雷达 + 移除 OVR / Top 100 外百分位 / 头像自动审核）；12-15 Dec 17 Patch Notes（Son Heung-min + World Class Fours - Player Pass、每 3 个月 1 名；Rana Store 3 礼包 1,010/660/570 Prism；Outfit Store 80 new outfits；World Class Challenge Vol.1: SON；Lounge 必得招募 7,000 Reyal + 返还；新手流程；AI 改进；Story Mode 半场/重开/局内任务；Rookie 纯 AI；赛后 Reyal 表；Season Mission S 8→1；ESC；Club 邀请；30m→26m；Butter/Thor/Pitbull/Sanchez/Qri/Tarantula/Swift 平衡；ESCAPE 等）；12-08/12-09 Dec 9 Build Update & Additional Balance（12-10 平衡提前）；12-08 AI 从 Regular 移除；12-08 AI 在 Regular 出现的道歉公告；12-08 Season 0 Patch Notes（中距离头球/射门、Shooting & Finishing、Dribbling、Thor/Pitbull/Butter/Qri/Chris）；12-09 Preseason Opening（12-10 08:00 UTC；20 Casual；7 档 20 级；LP 规则；降级保护；AFK −16 LP；Solo/Duo）；12-09 Prism 档位；12-03 Launch 10:00 UTC、活动；12-02 Refund Policy Violations；12-01 Qri 直接赠送；11-30 Qri 与 Season Pass；10-26 10 万 wishlist；10-14 预购（Deluxe/Ultimate 72h 抢先 11-30 10:00 UTC）；10-08 公告；08-04 Prime OBT（9-4~9-8）；06-30 5 万、06-22 Next Fest 结束、06-10~06-19 demo 更新、06-15 Next Fest 开放、06-15 匹配等待 3→5 分钟、06-12 匹配系统、06-03 2 万、05-14 1 万、05-10 PC CBT 结语、05-08 CBT live、05-07 5 千、04-16 区域服务器、04-06 CBT 日程、03-16 商店页上线。
- **Steam 成就 25 条**（名称 / 描述 / 全球 %，2026-12-28，0 hidden）见 sources O4；最低 **Freestyle Football Master 0.5%**，最高 Freestyle Football Debut 93.1%。
- **官方站**：`common.js` charData 10 人（qri/swift/butter FW；sanchez/jelly/chris/pitbull MF；mukamba/lena/tarantula DF；swift 显示名 Queen Swift、pitbull/l ena 有韩文名）；`translation.js` char-*-desc 英文简介；CMS board 199（12-15 LP 规则变化）、108（Drops 事件 12-03 起，30m 300 Reyal / 1h 足球图标 / 2h 600 Reyal / 3h 100 Prism）、98（Companion App 事件 12-03~12-31）、88（TOP 3 排行事件 12-03~12-17）；首页地图 7 张（BUSAN / HAMBRUG / LONDON / NEWYORK / PARIS / RIO / ROUTE66）。
- **Xbox**：Game Pass 收录（Standard "Included with Game Pass"；Cloud playable game included with Xbox Game Pass Ultimate；Game purchase required to stream with Xbox Game Pass Essential or Premium）、Deluxe $39.99、Ultimate $69.99、Feature list（4K Ultra HD, 60 fps+, Optimized for Xbox Series X|S, Xbox Play Anywhere, Xbox cloud saves）、10 languages、ESRB EVERYONE Mild Language、maxInstallSize 14,747,004,928 B（≈13.7 GB）、aggregateRating 3.1/5 (76)、"a 10–20 hour chapter-based Story Mode"、add-ons Son Heung-min Player $11.99 / World Class Fours - Player Pass $29.99 / Deluxe Upgrade Pack $9.99。
- **PS Store**：Full Game $29.99；PS Plus required for online play；Supports up to 10 online players；In-game purchases required；1 players / 10 network players；Description（Artificial Island of Lana / 1-Player-1-Character Control / 10–20 hour Story Mode / Competitive Leagues and Club Tournaments）。
- **Steam 硬件兼容数据（stores HTML data-hardwarecompatibility，12-28）**：resolved_category 3，含「SingleplayerGameplayRequiresActiveInternetConnection」；frame_resolved_category 1（anti-cheat 配置不支持）。
- **社区（仅交叉，全标 Community）**：Steam 评测（相机固定诉求、无 Jump 属性、tackle 后控球、GK 头球、Player Pass €29.99 争议、玩家在 Steam 上 664 人 / 改后 408）；Steam 讨论区（6 defenses、S Rank、Teamplay rating rework、Round 7、tackling、Lena 招募、WC4 vs Ultimate、GK、Jelly throughball、Qri kicks、队内平衡、组队与 SEA 服务器需求等）；Steam 指南 2 篇（俄语角色技能解析 3855490358、Full Game Walkthrough 3850616528，正文抓取 429 未引）；竞对 sitemap 线索；Video Chums 8.4/10 来自商店页 `reviews` 字段。

## 3. 关键词依据（与矩阵对应）

- 词库簇（95 独立词 / 101 有效词条）：tier list / best character / best players（→ `best-characters-tier-list`，页型 tier-list）；characters / all characters / character / character creation / how many / unlock players / son heung min（→ `all-characters-roster`）；guide / how to play / beginner guide / tips / rookie match / story mode / training（→ `beginner-guide`）；controls / keyboard / keybinds / controller / settings / camera / remap / emote / skill input / freestyle moves（→ `controls-and-settings`）；how to score / how to defend / shooting / heading / tackle / goalkeeper / mid-range（→ `shooting-and-defending-guide`）；ranked / ranked mode / league match / lp / ranks / ranked release date / season 0（→ `ranked-league-guide`）；price / editions / deluxe / ultimate / dlc / reyal / prism / game pass / p2w / player pass / world class fours（→ `editions-dlc-and-reyal-guide`）；release date / release time / ps5 / xbox / xbox game pass / pc / steam / steam deck / crossplay / multiplayer / local multiplayer / demo / steam charts / player count / review / update / patch notes / system requirements（→ `release-date-platforms-faq`，页型 faq）；achievements / achievement guide / trophy guide / all achievements / platinum / veteran / iron wall / goal machine（→ `achievements-guide`）。**不做兑换码 codes 页**（词表 Codes 0 条；`--no-codes` 建站；「有没有兑换码」在 `/faq` 与 release FAQ 回答）。
- 噪声/撞名（39.2% 噪声，不建页）：`freestyle 2 street basketball` / `freestyle football roblox` / `3on3 freestyle` / 真人 freestyle football 技巧词 / `freestyle football codes roblox` 等。
- 矩阵：`keyword-results/freestylefootball2-matrix.md`（7 组 MECE：Characters/Tier List、Beginner/Modes/Controls、Match Mechanics、Modes/Ranked/Rewards、Economy/Editions/DLC、Release/Platforms/System FAQ、Achievements；P0 共 9 行 = 8 篇 guide（含 `release-date-platforms-faq`）+ 1 行 `achievements-guide`，即 8 篇 guide 全覆盖；`/faq` 与 `/tier-list` 路由单列不占行；P1 5 行未建）。
- `node scripts/keyword-coverage.mjs --slug freestylefootball2 --check` → **exit 0，P0 9/9 = 100%**，矩阵外只有 `faq` 路由（预期）；P1 0/5（D+30 前补）。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/best-characters-tier-list` | 首发 10 角色 + Thor + Son 的 S/A/B 编辑分级；12-8/12-15/12-22 官方平衡原文为依据；按位置推荐；「who is best」 | tier-list | 1,547 | SVG `tier-list-characters.svg` + 5 表（3 张 ≥5 行） | 58 / 156 |
| `/guides/all-characters-roster` | 全角色名单（10 官方 + Thor + Son）、位置、官方英文简介、技能名、解锁（Lounge 7,000 / Qri 免费 / Son 付费）、有无角色创建 | boss-or-mechanic | 1,396 | SVG `roster-positions.svg` + 2 表 | 59 / 153 |
| `/guides/beginner-guide` | 5v5 规则、模式区别（Rookie 纯 AI / Casual / League / Story / Training）、Teamwork Rating B+、Reyal 表、20 场 Casual 解锁 League、第一周步骤、Story 卡点 | beginner | 1,545 | SVG `beginner-first-week-path.svg` + 5 表 | 60 / 159 |
| `/guides/controls-and-settings` | 动作名（官方公告里出现的）、手柄支持、改键、0.2→0.3s 输入窗口、表情限制、镜头诉求、Player Stats 六雷达 / OVR 移除 | boss-or-mechanic | 1,303 | SVG `controls-action-map.svg` + 5 表 | 58 / 155 |
| `/guides/shooting-and-defending-guide` | 中距离角度阈值 10°→14°@25m、26m 无盯防加成上限、头球对抗、射门/防守动作名、GK 与 tackle 的玩家反馈 | boss-or-mechanic | 1,216 | SVG `midrange-angle-threshold.svg` + 4 表 | 56 / 160 |
| `/guides/ranked-league-guide` | League 解锁 20 场 Casual、7 档 20 级、LP 规则、降级保护、AFK −16 LP、12-15 LP 变化、Top 100 回放、百分位、Son 进 League、赛季/奖励 | boss-or-mechanic | 1,244 | SVG `league-rank-ladder.svg` + 4 表 | 60 / 156 |
| `/guides/editions-dlc-and-reyal-guide` | Standard/Deluxe/Ultimate、Player Pass、Son standalone、Reyal vs Prism、Prism 档位、商店价格、Game Pass、是否 P2W、PS5 是否免费 | faq | 1,284 | SVG `editions-price-ladder.svg` + 5 表 | 57 / 159 |
| `/guides/release-date-platforms-faq` | 12-03 10:00 UTC 发售、$29.99、Steam/PS5/Xbox/Game Pass、跨平台、5v5 十人、本地多人、评测 72%、在线 408、配置、更新史、demo、兑换码 | faq | 1,406 | SVG `release-update-timeline.svg` + 5 表 | 59 / 151 |
| `/guides/achievements-guide` | 25 个 Steam 成就官方名 + 描述 + 全球 %（API 12-28）、分 5 组 + 铂金、难度带、拿法、PS5 奖杯 [Unconfirmed] | boss-or-mechanic | 1,299 | SVG `achievements-overview.svg` + 7 表（5 张 ≥5 行） | 55 / 155 |
| `/faq`（app/faq/page.tsx） | 12 条购买前问答 + FAQPage JSON-LD | faq | — | FAQPage JSON-LD | title `FAQ — Release Date, Price, Crossplay and Game Pass` / desc 159 |
| `/tier-list`（app/tier-list/page.tsx） | S/A/B 三层（与 tier list guide 同口径）+ How to Read + 5 条 Sources + Update Log | tier-list | — | 3 层 tier 展示 + Sources | title `Tier List — Best Characters (Dec 2026)` / desc 233 |

- 合计 guide 正文词数：**12,240**（单篇 1,216–1,547，全部 ≥1,200；lint 口径 8 篇 0 ERROR / 0 WARN）；静态检查 8/8 通过。
- H1 全 1；`related` 块状数组 6 条且全部指向存在 slug；sources 6–10 条且官方 4–7 条；每篇 1 张原创 SVG（9 张，`public/images/*.svg`，英文标注 + `<title>/<desc>` + alt + 图注，xmllint 通过；无竞品截图或 AI 生成假画面）；每篇 2–7 张数据表，其中 ≥5 行的 2–5 张。
- **数字来源口径**：成就全球完成率一律取 Steam API 2026-12-28 值；角色数值只取官方补丁说明的被调整项（未公布全量属性表）；Thor 位置、Quinn、Steam Deck 徽章措辞、key defense 定义、PS5 奖杯等标 [Unconfirmed]；Steam 评测数取商店页 HTML 内嵌 summary（1,070 / 72%）；同时在线取 `GetNumberOfCurrentPlayers`（408）。

## 5. 使用的来源（URL + 抓取日期 2026-12-28）

官方（A 级，O1–O8）：
- O1 Steam appdetails：https://store.steampowered.com/api/appdetails?appids=4004820&l=english&cc=us ；商店页：https://store.steampowered.com/app/4004820/FreeStyle_Football_2/
- O2 Steam News：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4004820&count=100&maxlength=0&format=json （45 条，03-16→12-22）；公告页 https://store.steampowered.com/news/app/4004820
- O3 官方站：https://freestylefootball2.com/en/ ；https://webservice-cf.joycityglobal.com/web/fsf2/resources/js/common.js ；https://webservice-cf.joycityglobal.com/web/fsf2/resources/js/translation.js ；https://freestylefootball2.com/api/cms/board/{199,108,98,88} ；https://freestylefootball2.com/cms/ingame/199
- O4 Steam 成就页：https://steamcommunity.com/achievements/4004820 ；全球完成率 API：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=4004820
- O5 DLC/demo appdetails：5004890 / 5004900 / 5533390 / 5874800 / 4599930 ；官方 YouTube oembed https://youtu.be/53BHDS9rsKM
- O6 Xbox 商店页：https://www.xbox.com/en-US/games/store/freestyle-football-2/9NL8MF491NRZ/0010
- O7 PS Store：https://store.playstation.com/en-us/concept/10016558
- O8 官方渠道链接（Discord / X / YouTube / Facebook / Instagram / TikTok / support / legal），取自官方站 HTML 与 Steam News

社区（B 级，C1–C7）：
- C1 Steam 评测页 https://steamcommunity.com/app/4004820/reviews/?browsefilter=toprated&p=1 与 ?browsefilter=mostrecent&p=1
- C2 Steam 讨论区 https://steamcommunity.com/app/4004820/discussions/ （278 active topics；16 帖正文：6 defenses、S Rank、Teamplay rework、Round 7、tackling、Lena、WC4 vs Ultimate、GK、Jelly throughball、Qri kicks、longterm、missing、deceives、gpass、sa_queue、ranked_400）
- C3 Steam 指南区 https://steamcommunity.com/app/4004820/guides/ （2 篇；正文 429 未引）
- C4 话题清单（278 条标题）
- C5 竞对 sitemap（题材发现用，未引正文）
- C7 Video Chums 8.4/10（引自 Steam 商店页 reviews 字段）

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug freestylefootball2 --name "FreeStyle Football 2" --developer "WOORE" --publisher "JOYCITY" --release-date 2026-12-03 --steam-id 4004820 --domain freestylefootball2wiki.vercel.app --no-codes --description "…" --genre-line "…"` | 0 | 站点生成；GA4 一次成功：**propertyId 571749826 / measurementId G-F0KB9CYLTR**；`dashboard/lib/sites.ts` 写入；飞书「站点台账(人工)2026-12」补行（站点 + GA4 两列）；⚠️ `--no-codes` 警告 `lib/metadata.ts` codes 文案模式未命中 → 手工把 `"FreeStyle Football 2 codes"` 换为 `"FreeStyle Football 2 best characters"` 等 3 条；`app/page.tsx` / `app/about/page.tsx` / `app/guides/page.tsx` 的模板 boss 措辞已改为本站措辞 |
| lint（全站） | `node scripts/lint-guides.mjs freestylefootball2wiki` / `--changed` | 0 | 全部通过（0 ERROR / 0 WARN） |
| 静态检查 | 内联脚本（title/description 长度、H1、related 块状；去重） | 0 | 8/8 通过；无重复 title/desc |
| 残留 | `node scripts/check-site-residue.mjs freestylefootball2wiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug freestylefootball2 --check` | 0 | P0 9/9 = 100%；矩阵外 `faq` 路由 |
| SEO 本地 | `node scripts/seo-check.mjs --site freestylefootball2wiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| build | `pnpm install` + `pnpm build` | 0 | ✓ Compiled successfully；22/22 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/robots.txt、/sitemap.xml …） |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project freestylefootball2wiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm`（在站点目录内执行） | 0 | 创建项目 `prj_bus4w4OPG2EyXAvPFanlyYgJkMZC` + `.vercel/project.json` + `.env.local`（gitignored） |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh freestylefootball2wiki` | 0 | 新部署 `freestylefootball2wiki-p1vqbnw2x-…vercel.app`；HTTP 200；`deploy-log.jsonl` ok（09:12:40 +0800）；脚本 `vercel inspect` 未取到 alias → 事后 `vercel inspect` 确认 Aliases 含 `https://freestylefootball2wiki.vercel.app` |
| 内容修正后重新构建 | 改 Thor 位置 → [Unconfirmed]（3 篇 guide + tier-list 路由 + roster SVG）、修引文、Steam Deck 措辞；`pnpm build` | 0 | 22/22；中途一次 build 失败（tier-list note 里的 `Thor's` 撇号在单引号里）→ 已修（去掉撇号） |
| 部署 #2（最终） | 同上 | 0 | 新部署 `freestylefootball2wiki-kex7w5thx-…vercel.app`；HTTP 200；`deploy-log.jsonl` ok（09:15:36 +0800）；`vercel inspect` → status Ready、Aliases 含 `https://freestylefootball2wiki.vercel.app` |
| 线上验证 | `dig +short @1.1.1.1 freestylefootball2wiki.vercel.app` → 64.29.17.131 / 216.198.79.67 + `curl --resolve` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、8 篇 guide、`/about`、`/privacy`、`/terms`、`/contact`、9 张 SVG、`/icon.png`、`/google12f8715471cef7b7.html`、`/sitemap.xml`、`/robots.txt` 全部 **200**；13 个 HTML 路由 `<h1` 全 = 1；sitemap **17 loc**；`/guides/beginner-guide` 含 `G-F0KB9CYLTR` 与新小节文本；`/tier-list` 含「Thor is a header specialist…」，`/faq` 含 redeem codes 问答，`/guides/achievements-guide` 含「Editorial estimate」，`/guides/all-characters-roster` 含「Thor is named in patch notes with no published position」 |
| SEO 线上 | `node scripts/seo-check.mjs --site freestylefootball2wiki --live --report logs/seo-fix-freestylefootball2wiki.md` | 0 | ERROR 0 / WARN 12（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5、L-DESC-LEN×2；均为 WARN 口径暂不处理项；guide 线上 title 含 `%s · 站名` 后缀） |
| 广告位 | `node scripts/check-ad-slots.mjs freestylefootball2wiki --live` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列） |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site freestylefootball2wiki` | 0 | ✓ 已在 dashboard 注册 |
| build-history | 未追加（按任务要求交主 Agent） | — | — |
| 统计 | 未跑 `update-stats.mjs`（按任务要求不动 STATS-游戏站点统计.md，交主 Agent） | — | — |

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `freestylefootball2wiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；确认线上 dashboard 是否含新站（若 webhook 未自动生效，按既有做法手工部署 dashboard）。
4. **STATS**：未跑 `node scripts/update-stats.mjs`，由主 Agent 处理。
5. **`public/icon.png`** 仍为模板图标。
6. **`--no-codes`**：`lib/metadata.ts` 的 codes 关键词已手工改为 `FreeStyle Football 2 best characters`（模板 pattern 未命中）。
7. **P1 候选未建**：`patch-notes-history`、`maps-guide`、`laptop-specs-guide`、`story-mode-guide`、`get-reyal-prism-guide`（矩阵 P1 行保留，D+30 前按数据补）。
8. **本地 `.env.local` / `.vercel/` 不入库**；`public/` 含 9 张 SVG 与 GSC 验证文件；commit 时若受全局 gitignore 影响需 `git add -f freestylefootball2wiki/public/`。
9. 本轮未跑 git commit / push（主 Agent 中央提交）；未写 `logs/delivery-2026-12-28.json`（主 Agent 负责）。
10. **生命周期**：daily-scan 未为 nearMiss 出 lifecycle → 自判长期候选倾向（在线多人 PvP / 系列续作 / 近期更新）；D+30 按 PV 复核。
11. **数据来源提醒**：角色技能/数值只取官方补丁说明的被调整项；Thor 的位置、Quinn、key defense 定义、Steam Deck 徽章措辞、PS5 奖杯等标 [Unconfirmed]；竞对站（freestylefootball2.wiki / .org）只用于题材确认，未引用任何正文或数值。
