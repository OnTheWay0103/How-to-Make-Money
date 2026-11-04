# Airframe Ultra — 素材来源（每页 ≥2 源且 ≥1 官方）

> 采集日期：**2026-11-05**（全部来源均为当日真实抓取，无凭记忆内容）
> 原则见 `docs/STRATEGY-内容生产.md` 第三节：官方 = Steam 商店页 / 官方公告 / 开发商·发行商官网 / 官方视频；
> 竞对正文、搜索建议、聚合站转述**不作事实来源**；取不到就不写。
> 配套矩阵：`keyword-results/airframeultra-matrix.md`

## 结论

**结论：素材足够，可建站（7 页 P0）。**

9 个页面满足「≥2 独立来源且 ≥1 官方」（P0 7 个 + P1 2 个）。无任何一页需要引用竞对数据。

## 抓取环境备忘（复现用）

- `store.steampowered.com` 的 **HTML 页面**本机连续超时（`curl` HTTP 000，3 次尝试均失败）；
  **API 端点正常**（`/api/appdetails`、`/api/storesearch` 均 HTTP 200），故 O1/O2 走 API。
- `steamcommunity.com` 本机 DNS 被污染到 `157.240.9.36`（Meta IP），`/announcements/detail/` 无法直连。
  公告正文改由 `api.steampowered.com/ISteamNews/GetNewsForApp` 取得（HTTP 200，132 KB，40 条），
  下文给出的 URL 为该 API 返回的**原始链接**（`steamstore-a.akamaihd.net/externalpost/...`）。
  **人类可读等价路径**：`https://store.steampowered.com/news/app/2522120/view/<gid>`（gid = URL 末段数字）。
- `www.akuparagames.com` 直连 `curl` 返回 403（Cloudflare），WebFetch 可读，故 O17 用 WebFetch。

---

## 官方来源清单（A 级）

| # | 来源 | URL | 抓取方式 / 状态 | 能支撑的事实 |
|---|------|-----|------------------|--------------|
| **O1** | Steam 商店页 / appdetails（appid 2522120） | `https://store.steampowered.com/api/appdetails?appids=2522120&l=english`<br>（页面：`https://store.steampowered.com/app/2522120/?l=english`） | curl，HTTP 200，23,996 B | 名称、类型 game、开发者 `["Videocult","Akupara Games"]`、发行 `["Akupara Games"]`、类型 Action/Indie/Racing、发售日 `"5 Nov, 2026"` 且 `coming_soon: true`、`price_overview: null`、平台 `windows: true / mac: false / linux: false`、分类表（含 Multi-player / PvP / Online PvP / Shared-Split Screen PvP / Co-op / Online Co-op / Shared-Split Screen Co-op / Shared-Split Screen / Steam Achievements / Full controller support / Gamepad Recommended / Keyboard Only Option / Family Sharing；**无 Steam Workshop、无 Cross-Platform Multiplayer**）、语言（English 全音频 + 法/意/德/西/葡-巴西）、最低与推荐配置原文、support URL、官网链接、about_the_game 全文 |
| **O2** | Steam Demo appdetails（appid **3434860**） | `https://store.steampowered.com/api/appdetails?appids=3434860&l=english` | curl，HTTP 200 | 存在独立 demo appid 3434860、名称 `Airframe Ultra Demo`、type `demo`、发售 2025-01-16、Windows only、分类含 `Shared/Split Screen PvP`、`Shared/Split Screen Co-op`、`Game demo`、`Remote Play Together` |
| **O3** | 官方公告「Airframe Ultra October Devlog」2026-10-30 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302240803` | ISteamNews API，正文 10,976 字符 | **售价 $12.99**；**发售前 14 天 25% off，即 $9.74**；更新三层节奏（每周 bugfix / 每月平衡 / 每数月内容）；五条设计支柱（Couch Co-op Chaos / Build Your Cred / Mastery Is Discovery / Fight for Bragging Rights / Fast and Deadly）；**airbrake 属"高级技巧"，官方刻意不做教程**；**stars 是炫耀资本，星数越多越难**；Quarry 与 Estate 是废弃地图的世界观解释；UI 走 "Lo-fi Cyberpunk"；发售后重点是 polish + bugfix |
| **O4** | 官方公告「Airframe Ultra Beta 5 Recap」2026-09-18 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844115010496222` | ISteamNews API，11,755 字符 | 官宣 11-05 发售；**Circuit System = 三局制、按积分累计**；**Reputation System 进度系统**（从 Gutter 底层爬起）；正式版**恢复 single races 与 custom lobbies**；beta 参与者可通过**游戏内兑换码**领取 beta 车手外观；新增 **Circuit/Gutter 教程（做成可玩街机版）**；XP 不再只来自 Ranked；发售后节奏三档 |
| **O5** | 官方公告「What We Learned From the Open Beta?」2026-04-02 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1828894815558575` | ISteamNews API，11,681 字符 | **武器全表**：近战 Bat / Pipe / Machete / Crowbar；远程 Blaster / Shotgun / SMG / Rebar Gun；特殊 Chain / Traffic Sign / Sledgehammer / Chainsaw / Laser Ranged；各武器"持有时长"（秒）；Blaster 占 22% 击杀、Shotgun 27%；**Bluntnose 使用率 >60%**；Circuit 必须至少赢一局才能拿总冠军；两图投票机制；Warehouse 房主控制室；golden gun 踢人 |
| **O6** | 官方公告「What We Learned About Beta 4?」2026-01-30 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1823191198606587` | ISteamNews API，10,250 字符 | **四台 airframe 的官方使用率：Bluntnose 51.4% / Hopper 19.4% / Vector 18.1% / Cruiser 11.2%**；Bluntnose 定位 "an all-rounder"；Traffic Sign 39.1% 玩家选为最爱武器；SMG 连续两期最不受欢迎；Sledgehammer 手感被判"clunky"；Estate 地图结构（崖壁→灌木迷宫→温室竞技场→门谜题→马）；设置项（全屏/无边框/窗口、屏幕震动、血液开关、音频细分、改键） |
| **O7** | 官方公告「Open Beta Starts Now!」2026-02-23 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1825093633194971` | ISteamNews API，7,109 字符 | **六张赛道名单：Oceandrive / Chasm / Nightride / Stormdrain / Quarry / Estate**；私房回归（**房名即密码**）；房主可改 **Max Players / Max Lives / Max Kills / Cops on or off**，Lives 与 Kills 档位 Low 5 / Med 10 / High 20；改键；投票板；开局落在 Warehouse；golden revolver 踢人；**下载 demo 即参加 open beta** |
| **O8** | 官方公告「Airframe Ultra Demo Out Now」2025-01-16 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1789039014342354` | ISteamNews API | demo 内容 = **角色创建器 + 仅分屏多人 + 一条 circuit** |
| **O9** | 官方公告「Beta 5: Desperada is now live!」2026-09-03 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1842846814444056` | ISteamNews API | store 页上的 playtest 按钮；该期 beta **包含新进度系统、商店、造车（bike building）**；Desperada 角色背景；反馈走 Discord、报 bug 走官方 bug portal |
| **O10** | 官方公告「Airframe Ultra Releasing November 5th」2026-09-06 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1842846814451548` | ISteamNews API | 发售日 11-05；点名四位车手 **Desperada / Bandit 99 / Nuclear Them / Jackrabbit** |
| **O11** | 官方公告「A Message from Videocult」2026-11-02 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302249577` | ISteamNews API，3,357 字符 | **1.0 只做"基本功"**，后续按季度加内容；**盈利模型 = 每隔几个月一个 Expansion，买早了先玩，下一期上线时上一期并入本体**；**明确承诺不卖单件数字道具**；反复强调这是 "online game" |
| **O12** | 官方公告「Eight Days to Infamy」2026-11-04 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848557880477367` | ISteamNews API，7,980 字符 | 11-05 上线 + 11-05→11-12 发售周活动；**"Combat clips come from the fighting arenas only. Racing clips must happen while you're racing"**（战斗区 vs 赛道区的官方区分）；**"air braking (advanced tech)"**；提到 minigun、Night Ride 的 katana、Chasm 的桥上踢人；Discord 每日 9AM Pacific 发题；11-12 Infamy Awards 直播 |
| **O13** | 官方公告「Q&A with Josh」2026-08-03 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1839676055895707` | ISteamNews API | 1.0 前会给老地图做 polish pass；**官方自定义地图"不在路线图上"**；平衡策略（先做完内容再做平衡）；**modding 表述原文：会为 modder 考虑，同时防止 mod 影响匹配对局**；社区自制服装无官方支持；**已重做 online/local、matchmade/custom、public/private 四组匹配结构** |
| **O14** | 官方公告「Airframe Ultra Beta 3 - What's Changed?」2025-07-23 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1806064758585311` | ISteamNews API，4,267 字符 | 把**近战武器整体加强**（此前玩家认为近战是浪费钱）；airframe 调整：**Hopper 被削**（此前一家独大）、Cruiser 更宽容、Vector 微调；Finishline Win 设置；**音乐与音效由 "James" 制作**（原文 "the master of sound design, James has whipped up some great tunes"）；Jackrabbit 角色背景（Slabtown 船厂机修工） |
| **O15** | 官方公告「Beta 2 Results + Pax East」2025-05-30 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1800991756359076` | ISteamNews API，4,390 字符 | Nightride 与 Quarry 两张图加入；**下车（off-airframe）移动 tech** 由社区开发；Fight Club 起源；cops 设置；Finishline Win 的胜负权重问题 |
| **O16** | 官方公告「Airframe Ultra Beta 3 - What We Learned?」2025-08-19 | `https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1808061939509402` | ISteamNews API，11,741 字符 | **Ocean Drive**：巨型船厂旁窄高架 → 海岸线 → 棚户区 → 排水渠 → 海面；**Storm Drain 有下雨机制，影响能见度与水位（动态地图，逐圈变化）**；**Warehouse 的 Fight Club 规则：不准用武器、不准上 airframe**；Ocean Drive 涂鸦墙收 500+ 份社区投稿 |
| **O17** | 发行商 Akupara Games 官方游戏页 | `https://www.akuparagames.com/game/airframe-ultra/` | WebFetch，HTTP 200（curl 403） | 开发者 VIDEOCULT；发行商 Akupara Games，原文 "publishing *Airframe Ultra* to PC"；**发售日 11/05/2026**；**上架渠道 Steam、Green Man Gaming、Oncade**；五条 feature 原文（HI OCTANE / FULL THROTTLE / MAKE YOUR RACER / CLASH WITH YOUR CREW / RULE THE STREETS）；提到 katana |
| **O18** | 官方视频（Steam movies，3 支） | ① Release Date Announcement Trailer `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/257419266/...`（Steam movie id 257419266）<br>② Steam Next Fest Circuit Trailer（257351699）<br>③ Gameplay Trailer（257250487） | appdetails `movies[]`，HTTP 200 | **仅作画面/B-roll 素材与"官方视频存在"的证据**。本轮未逐帧转写，**不从视频里取事实** |
| **O19** | Steam Deck 兼容性报告接口 | `https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2522120&l=english` | curl，HTTP 200 | 返回 `resolved_category: 0`、`resolved_items: []`、`steam_deck_blog_url: ""` → **截至抓取时无官方 Steam Deck 评级（未知）** |

## 二手 / 媒体来源（B/C 级，只做交叉，不作数值来源）

| # | 来源 | URL | 抓取方式 / 日期 | 用途与限制 |
|---|------|-----|------------------|------------|
| **E1** | GameGrin 前瞻（Martin Heath，**2026-03-17**） | `https://www.gamegrin.com/previews/airframe-ultra-preview/` | WebFetch，2026-11-05，正文完整 | 手感与系统细节最详实的一篇，可作 C 级交叉源。**注意它写于发售日公布前**，文中说 "no set release date"，日期与价格 MUST 以 O1/O3 为准 |
| **E2** | jank.cool 上手（Brendan Caldwell，**2026-02-27**） | `https://www.jank.cool/a-hoverbike-hurtler-that-always-ends-in-a-ragdoll-brawl/` | WebFetch，2026-11-05，正文完整 | 下车格斗与 pickup 清单可交叉；属个人站点评论，**只作 C 级** |
| **E3** | TechTimes（Richard L. Wells，**2026-09-07**） | `https://www.techtimes.com/articles/326843/20260907/airframe-ultra-confirms-november-5-launch-wipeout-meets-road-rash-hoverbikes.htm` | WebFetch，2026-11-05 | 可交叉发售日与"PC only / 无主机版"。**其"Steam + Epic + GOG"与官方 O17 的渠道列表冲突（O17 无 Epic/GOG），以 O17 为准，正文不写 Epic/GOG** |
| **E4** | PC Gamer 上手（**2026-02-24**） | `https://www.pcgamer.com/games/racing/the-creators-of-rain-world-were-tired-of-making-something-so-depressing-so-their-next-game-is-a-loud-and-dumb-and-fast-cyberpunk-racer-you-can-try-in-the-steam-next-fest/` | 仅拿到 RSS 摘要（Steam 新闻 feed 的 PC Gamer 条目，正文抓取被截断） | 摘要原文可支撑 **"no battle passes / pay once"**。**其 "There's no ranked play" 与 O4 的 "Ranked 已内建" 冲突**——该文早于 Beta 5，**以 O4 为准，正文不要写"没有 ranked"** |
| **E5** | Rock Paper Shotgun 公布报道（2023-07-21） | `https://www.rockpapershotgun.com/akira-slide-on-the-coolest-hoverbikes-ever-with-rain-world-creators-next-game` | 仅 feed 摘要 | 只能证明"2023 年公布、Rain World 团队新作"，**不用于任何机制事实** |
| **E6** | PlayGround.ru（俄语，2026-11-03） | `https://www.playground.ru/airframe_ultra/news/airframe_ultra_ot_sozdatelej_rain_world_vyjdet_5_noyabrya_boevye_gonki_na_hoverbajkah_za_13-1887407` | ISteamNews feed，全文 1,890 字符 | 可交叉 **$12.99** 与"在线多人 + 本地分屏"。**其"单人模式有 bot 对局"在官方来源中查无实据 → 不得写入正文** |
| **E7** | SideQuesting 上手（2025-05） | `https://www.sidequesting.com/2025/05/airframe-ultra-hands-on-preview/` | **HTTP 403，未能读取** | **本轮不作为来源**，仅记录存在 |

## 竞对（只证明需求，不作事实来源）

| 站点 | URL | 用途 | 硬限制 |
|---|---|---|---|
| `airframeultra.wiki`（非官方 fan wiki，约 32 页英文内容 + 法/德/西/葡镜像） | `https://airframeultra.wiki/` | 只用于确认「Beginner / Controls / Boosting / Combat / Tracks / Airframes / Weapons / System Requirements」这些**页面意图确实有人做** | **其 Bluntnose / Vector / Cruiser / Hopper 的任何数值、排行、对比 MUST NOT 引用**。机型事实一律走 O6（官方使用率）与 O14（官方调整说明），武器事实一律走 O5/O6/O14 |
| 其他聚合站（thegamepost、nextplaygame、smartcdkeys 等） | — | 未打开、未使用 | 不引用 |

---

## 逐页来源与「支撑哪句话」

> 以下每页均满足「≥2 独立来源 + ≥1 官方」。官方编号见上表。

### 1. `beginner-guide` — 目标词 `airframe ultra guide`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O3（官方，2026-10-30 Devlog） | 2026-11-05 | 「游戏不总是把答案给你」——**Mastery Is Discovery** 支柱原文；「**airbrake 是高级技巧**，团队希望玩家自己发现并互相分享」（所以新手页不能假装游戏会教）；五条支柱可作为新手页的"理解游戏"框架；Quarry/Estate 为废弃区域的世界观解释 |
| O4（官方，2026-09-18 Beta 5 Recap） | 2026-11-05 | 「**Circuit System 是三局制、积分累计**」；「**从 Gutter 起步，一层层爬声望**」；「**新增 Circuit/Gutter 教程，做成一个可玩的街机版本**」；「单局赛与自定义房间在正式版回归」；「XP 不只来自 Ranked」 |
| O7（官方，2026-02-23 Open Beta） | 2026-11-05 | 「Circuit 是三局、积分累计，**但必须至少赢一局才能拿总冠军**」（原文 "you must have won at least one race... The podium is for winners!"）；开局落在 Warehouse；局间两图投票；房主设置项 |
| E1（媒体，2026-03-17） | 2026-11-05 | 「比赛分两个阶段：**驾驶对抗 + 每圈后的死亡竞赛**」；「**收集现金买武器**」；「**boost 用赛道上的专用燃料，燃料耗尽后继续 boost 会损伤载具**」；「**车与骑手两条独立血条**」；「车被打爆后骑手只能徒步，车会 rematerialise」 |
| E2（媒体，2026-02-27） | 2026-11-05 | 「圈间**下车买装备、徒步混战**」；「**boost 过度会把 airframe 炸掉**；长时间高速会过热熄火」——新手页"别一直按 boost"这条建议的唯一交叉来源 |

### 2. `weapons-and-combat` — 目标词 `airframe ultra gameplay`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O5（官方，2026-04-02） | 2026-11-05 | **三类武器官方清单**：近战 Bat / Pipe / Machete / Crowbar；远程 Blaster / Shotgun / SMG / Rebar Gun；特殊 Chain / Traffic Sign / Sledgehammer / Chainsaw / Laser Ranged；**击杀占比 Blaster 22% / Shotgun 27%**；各武器"持有时长"原始秒数（可做表，须标注为 2026-04 公开测试期数据） |
| O6（官方，2026-01-30） | 2026-11-05 | 「**Traffic Sign 被 39.1% 玩家选为最爱武器**」；「**SMG 连续两期最不受欢迎**」（官方给的理由：伤害低、命中反馈差）；「**Sledgehammer 时机不清晰、手感 clunky**」 |
| O12（官方，2026-11-04） | 2026-11-05 | 「**战斗片段只能来自 fighting arenas，竞速片段只能发生在比赛中**」——赛车段与站斗段的官方边界；「**air braking 是高级技巧**」；正文提到 minigun、katana、Chasm 桥上踢人 |
| O14（官方，2025-07-23） | 2026-11-05 | 「玩家反馈**近战武器严重偏弱、不如远程**，开发组近战整体加强」——解释"近战值不值得用"的历史背景 |
| E1（媒体，2026-03-17） | 2026-11-05 | 「**车与骑手血条分离**，打爆车不一定要打死人，车会 rematerialise」；「武器分 melee（bat/katana）、long-range（revolver/plasma cannon）、**外加一个投掷位**（grenade / throwing star / bag of bricks）」；「**武器在 battle zone 内外都能用**」 |
| E2（媒体，2026-02-27） | 2026-11-05 | 「徒步时**拾取物随机**：armor / pistols / swords / baseball bats / chain whips / grenades / flashbangs / riot shields」；「徒步移动慢、冲刺耗体力、有 punch 与 kick 两个键」；**批评点**：武器会带进下一圈开局导致出生点被杀、近战与枪械不平衡——可作为"常见抱怨"段落，须标 `[Editorial]` |

### 3. `airframes-guide` — 目标词 `airframe ultra wiki`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O6（官方，2026-01-30） | 2026-11-05 | **四台机型与官方使用率原文**：Bluntnose 51.4%、Hopper 19.4%、Vector 18.1%、Cruiser 11.2%；「**Bluntnose 是 all-rounder，应该满足大多数玩家**」；官方对 51.4% 的定性原文为 "This might seem like it is overpowered and needs a nerf but to us, this is a good number" |
| O5（官方，2026-04-02） | 2026-11-05 | 「**Bluntnose 使用率超过 60%**，团队认为偏高但可以理解（它是起手机型）」；「Hopper 与 Vector 本期使用率下滑」——与 O6 形成时间序列，可做"机型热度变化"表 |
| O14（官方，2025-07-23） | 2026-11-05 | 「早期版本 **Hopper 一家独大（mobility + speed 碾压）**，随后被削」；「**Cruiser 调得更宽容**」；「Vector 微调」——解释机型定位差异的官方口径 |
| O9（官方，2026-09-03） | 2026-11-05 | Beta 5 **引入 shop 与 bike building**（「a new progression system, shops, and bike building」）——"自己攒零件装一台"的官方依据 |
| O3（官方，2026-10-30） | 2026-11-05 | 「**stars 是炫耀资本；星数越高，每场胜利越难、越有声望**」——自愿增加难度的机制，属改装/构筑策略 |
| E1（媒体，2026-03-17） | 2026-11-05 | 「**机械载具与骑手是两条独立血条**」「车被打爆后骑手徒步，车会 rematerialise」——机型页"车不是命"的关键机制，官方文案里没写，靠 E1 交叉 |

> ⚠️ 红线：**四台机型的血量/速度/加速/耐久数值，官方一个字都没公布。** 本页只写
> 「官方公布的使用率 + 官方定位描述 + 官方调整历史」，**MUST NOT 出现任何数值属性表**。
> 竞对 `airframeultra.wiki` 的机型对比表 MUST NOT 参考。

### 4. `multiplayer-guide` — 目标词 `airframe ultra demo multiplayer`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O1（官方 Steam，2026-11-05） | 2026-11-05 | 分类表逐项：`Multi-player`、`PvP`、`Online PvP`、`Shared/Split Screen PvP`、`Co-op`、`Online Co-op`、`Shared/Split Screen Co-op`、`Shared/Split Screen`、`Family Sharing`；**分类表里没有 `Cross-Platform Multiplayer`** → "跨平台"只能写"官方未公布、Steam 分类中无此项"，**MUST NOT 写"不支持"之外的任何推断** |
| O7（官方，2026-02-23） | 2026-11-05 | 「**私房**：建房时勾 Private Room，**房名就是密码**」；房主可设 **Max Players / Max Lives / Max Kills / Cops on or off**，Lives/Kills 档位 **Low 5 / Med 10 / High 20**；局间投票板；开局落在 Warehouse |
| O4（官方，2026-09-18） | 2026-11-05 | 「**单局赛与自定义房间正式版 100% 回归**」（原文 "custom lobbies are back, 1,000%"）；Ranked 已内建但 XP 不只来自 Ranked；「你和朋友每晚登录」的定位 = 沙发合作优先 |
| O13（官方，2026-08-03） | 2026-11-05 | 「**已重做 online/local、matchmade/custom、public/private 四组结构**」——这是"有哪些联机方式"的最权威一句 |
| E1（媒体，2026-03-17） | 2026-11-05 | 「arena 是 free-for-all」；「**有些 arena 禁止骑车，强制全员下车**」——联机玩法差异的交叉来源 |

> ⚠️ **最大人数官方从未公布**（TBD）。正文 MUST 写"官方未公布具体人数"，不得写 8 人/12 人。
> 跨平台：官方与媒体均无任何 crossplay 表述（O1 分类表也无该分类）→ 写 `[Unconfirmed]`。

### 5. `system-requirements` — 目标词 `airframe ultra steam deck`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O1（官方 Steam，2026-11-05） | 2026-11-05 | **最低配置原文**：Win10 64-bit / Intel Core i3-3220 或 AMD FX-4300 / 6 GB RAM / GTX 650 (1 GB)、Radeon HD 7750 (1 GB) 或 Intel HD 630 / DX11 / 宽带 / 1 GB 空间 / "Gamepad highly recommended for optimal steering control"；**推荐配置原文**：Win10-11 64-bit / i5-6400 或 Ryzen 3 1200 / 8 GB RAM / GTX 1050 Ti (4 GB) 或 RX 560 (4 GB) / DX11 / 宽带 / 1 GB；平台 `windows: true, mac: false, linux: false` |
| O2（官方 Steam Demo，2026-11-05） | 2026-11-05 | demo 是**独立 appid 3434860**，配置框只写 "Requires a 64-bit processor and operating system" → 可写"demo 不单独列配置，按本体算" |
| O19（官方 Steam Deck 接口，2026-11-05） | 2026-11-05 | `resolved_category: 0` + 空 items + 空 blog url → **无官方 Deck 评级**。正文写"截至 2026-11-05 无官方评级"，**不得写"支持/不支持"** |
| E3（媒体，2026-09-07） | 2026-11-05 | 交叉最低配置「Intel Core i3 / AMD FX-4300、6 GB RAM、GTX 650」与 O1 一致；交叉"PC only" |

### 6. `release-price-platforms` — 目标词 `airframe ultra release date`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O1（官方 Steam，2026-11-05） | 2026-11-05 | `release_date: {"coming_soon": true, "date": "5 Nov, 2026"}`；`platforms.windows = true`，mac/linux = false；`price_overview: null`（**发售当天尚未切价格，所以价格不用 Steam，用 O3**） |
| O3（官方，2026-10-30 Devlog） | 2026-11-05 | **「Airframe Ultra will release for $12.99」**；**「发售前 14 天 25% off，即 $9.74」**（原文 "It'll be 25% off for the first 14 days, so if you pick it up on launch, it'll be $9.74"）；官方说明会做区域定价修正 |
| O10（官方，2026-09-06） | 2026-11-05 | 「Airframe Ultra releases November 5th!」——发售日的官方公告级确认 |
| O17（官方发行商页，2026-11-05） | 2026-11-05 | 发售日 **11/05/2026**；**"publishing Airframe Ultra to PC"**；上架渠道 **Steam / Green Man Gaming / Oncade** |
| E3（媒体，2026-09-07） | 2026-11-05 | 交叉"11-05 发售、PC only、无主机版"；**其 Epic/GOG 说法与 O17 冲突 → 以 O17 为准，正文不写 Epic/GOG** |
| E4（媒体，2026-02-24） | 2026-11-05 | 摘要原文「**No engagement hacking or battle passes — you pay once**」→ 支撑"买断制、无战斗通行证"，与 O11 的 "不卖单件数字道具" 互相印证（O11 为官方，E4 为交叉） |

> PS5 / Switch / Xbox：Steam 平台字段只有 Windows，Akupara 官方页写 "to PC"，**官方与媒体均无主机版公告** →
> 正文写"目前只有 PC 版，官方未公布主机版计划"，**MUST NOT 写"永远不会有"**。

### 7. `demo-and-playtest` — 目标词 `airframe ultra demo`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O2（官方 Steam，2026-11-05） | 2026-11-05 | demo 独立 appid **3434860**，**上线日 2025-01-16**（`release_date: "16 Jan, 2025"`），type `demo`，含 `Game demo`、分屏 PvP/Co-op、`Remote Play Together` |
| O8（官方，2025-01-16） | 2026-11-05 | demo 内容原文：「includes the **character creator** ... **splitscreen multiplayer only**, and **one circuit**」 |
| O7（官方，2026-02-23） | 2026-11-05 | 「**下载 demo 即参加 open beta，无需报名**」——demo 与 beta 的关系 |
| O9（官方，2026-09-03） | 2026-11-05 | 「**store 页上的 playtest 按钮就是入口**」；该期 beta 含进度系统/商店/造车；beta 结束时间按官方公告 |
| O11（官方，2026-11-02） | 2026-11-05 | 「**1.0 是初始版本，之后每季度左右加内容**」——回答"现在买还是等" |

### 8. `maps-and-tracks`（P1）— 目标词 `airframe ultra maps`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O7（官方，2026-02-23） | 2026-11-05 | **六张图官方名单**：Oceandrive / Chasm / Nightride / Stormdrain / Quarry / Estate（原文 "All of the tracks from the previous betas! Oceandrive, Chasm, Nightride, Stormdrain, Quarry, Estate"） |
| O16（官方，2025-08-19） | 2026-11-05 | **Ocean Drive** 路线（船厂窄高架 → 海岸线 → 棚户区 → 排水渠 → 海面）；**Storm Drain 的下雨机制会改变能见度与水位，地图逐圈变化**；**Warehouse 的 Fight Club 规则** |
| O6（官方，2026-01-30） | 2026-11-05 | **Estate** 结构：崖壁 → 灌木迷宫 → 温室竞技场（有栅栏入口，逼你下车打）→ 门谜题 → 马；官方承认灌木区视觉混乱、门谜题反馈混合 |
| O3（官方，2026-10-30） | 2026-11-05 | **Quarry 与 Estate 是废弃区域**，这是世界观而非关卡设计说明，可用于"为什么这图没人"的氛围段 |
| E1（媒体，2026-03-17） | 2026-11-05 | 「赛道穿过**街道、工地、垃圾场**；要躲迎面车流」——交叉来源 |
| E2（媒体，2026-02-27） | 2026-11-05 | 「赛道穿过**排水渠、繁忙公路、隧道、高得吓人的桥**」——交叉来源 |

> 赛道数量以 O7 的**六张**为准。**1.0 是否新增图官方未公布**，正文不得写"共 N 张"以外的推断。

### 9. `movement-and-controls`（P1）— 目标词 `airframe ultra movement guide`

| 来源 | 抓取日期 | 具体支撑 |
|---|---|---|
| O3（官方，2026-10-30） | 2026-11-05 | 「**airbrake 是高级技巧，官方刻意不做教程**」；「Mastery Is Discovery」支柱 |
| O7（官方，2026-02-23） | 2026-11-05 | 「**改键（rebindable keys）已进**」 |
| O6（官方，2026-01-30） | 2026-11-05 | 设置项：**全屏/无边框/窗口、屏幕震动开关、血液开关、音频细分、改键**（Josh 原话） |
| O15（官方，2025-05-30） | 2026-11-05 | 「**下车后的移动 tech** 由社区开发并串联」 |
| O16（官方，2025-08-19） | 2026-11-05 | Fight Club 里玩家「做出开发组都不知道存在的移动 tech」——官方承认存在高阶身法 |
| E1（媒体，2026-03-17） | 2026-11-05 | 「操控**易学难精**」；boost 燃料机制与过度 boost 的自伤 |
| E2（媒体，2026-02-27） | 2026-11-05 | 徒步：**移动慢、冲刺耗体力、punch / kick 两个键** |

---

## 允许写入的事实白名单

只允许写下面这些；其余一律 `[Unconfirmed]` 或不写：

**身份与商业**
- 名称 Airframe Ultra；开发者 Videocult（另有 Akupara Games 列在开发者字段）；发行商 Akupara Games；类型 Action / Indie / Racing（O1）
- 发售 2026-11-05，$12.99，发售前 14 天 25% off = $9.74（O1 + O3）
- PC / Windows only；上架 Steam、Green Man Gaming、Oncade（O1 + O17）
- 买断制、无战斗通行证、不卖单件数字道具、后续以 Expansion 形式加内容、上一期并入本体（O11 + E4）
- 支持语言：英语（全音频）、法、意、德、西、葡-巴西（O1）

**模式**
- Circuit = 三局、积分累计、**必须至少赢一局**（O4/O5/O7）
- 单局赛与自定义房间在正式版回归（O4）
- 私房名即密码；房主可设 Max Players / Max Lives / Max Kills / Cops（O7）
- 分屏 + 在线，PvP 与 Co-op 都有（O1 / O2）
- 联机方式已重做为 online/local × matchmade/custom × public/private（O13）

**系统**
- 四台 airframe：Bluntnose / Hopper / Vector / Cruiser（O6）
- 官方公布的使用率 51.4 / 19.4 / 18.1 / 11.2（Beta 4，O6）与 Bluntnose >60%（Open Beta，O5）
- 车与骑手血条分离、车毁后 rematerialise（E1，标 `[Editorial]`）
- 三类武器清单（O5）；Traffic Sign 39.1% 最爱（O6）；Blaster 22% / Shotgun 27% 击杀占比（O5）
- 商店 + 造车 + 声望/XP + stars（O3/O4/O9）
- airbrake 是未教程化的高级技巧（O3）
- 六张赛道名单（O7）；Storm Drain 动态水位（O16）；Estate 结构（O6）

**配置**
- 最低 / 推荐配置原文（O1，逐字）
- Steam Deck 无官方评级（O19）

## 禁止事项（写正文时逐条对照）

- MUST NOT 编造任何机型/武器的数值（血量、速度、伤害、射速、耐力、造价）。
- MUST NOT 把官方在**测试期**公布的使用率/击杀占比写成"当前版本数值"——必须带"2026 年 X 月公开测试期数据"前缀，且注明 1.0 做过平衡 pass（O3）。
- MUST NOT 引用 `airframeultra.wiki` 的 Bluntnose / Vector / Cruiser / Hopper 数值或排行。
- MUST NOT 写"支持跨平台"或"不支持跨平台"——官方无表态，Steam 无该分类，一律 `[Unconfirmed]`。
- MUST NOT 写具体最大联机人数。
- MUST NOT 写 PS5 / Switch / Xbox 版本存在或不存在，只能写"官方目前只公布 PC 版"。
- MUST NOT 写 Epic Games Store / GOG（E3 的说法与官方 O17 冲突，官方渠道列表无这两个）。
- MUST NOT 写"没有 ranked"（E4 的说法早于 Beta 5，O4 明确 Ranked 已内建）。
- MUST NOT 写 bot 对局（官方来源查无实据，仅 E6 俄语媒体提过）。
- MUST NOT 写游戏引擎（无任何来源）。
- MUST NOT 写"有 Steam Workshop / 支持 mod"——官方只说会兼顾 modder 且优先防止影响匹配（O13）。
- MUST NOT 写公开兑换码（codes）——只有面向 beta 参与者的定向发码（O4）。
- MUST NOT 把 E1/E2/E3/E4 的观点当官方事实，引用时必须标 `[Editorial]`。
