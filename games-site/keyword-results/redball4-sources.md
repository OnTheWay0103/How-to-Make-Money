# RED BALL 4 — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-15**（除另注）。层级：**A 官方** / **B 社区** / **C 媒体**。
> 对应矩阵：`keyword-results/redball4-matrix.md`（8 篇 P0 + `/tier-list` + `/faq`）。
> 重要：所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 口径冲突先记：① Steam 商店短描述写 "more than **350 million downloads**"，开发商官网 rbdynamics.games 首页写 "More than **150 million players**" —— 两个官方口径并存，写稿并列注明、不当单一事实；② Steam 商店 about 写 "First released on mobile in **2014**"，旧 Flash 分卷（Vol.1–3）日期来自社区 Fandom（2012–2013），非官方。
> 社区源（B1 Fandom / B2 Armor Games / B3 Steam 评测 / B4 Steam 讨论）**不作官方事实依据**；正文引用须标 Community 或 [Unconfirmed]。Fandom 页面对本机 curl/WebFetch 返回 Cloudflare 403/402（`Just a moment...`），内容通过 WebSearch 索引与摘要核对，链接真实存在（搜索索引命中）。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — https://store.steampowered.com/app/5030470/Red_Ball_4/ ；API：https://store.steampowered.com/api/appdetails?appids=5030470&l=english （另加 `&cc=us` 复取美元价）
- 抓取日期：2026-12-15（curl exit 0，HTTP 200；API success:true）
- 关键内容（原样摘录）：
  - `name`: **Red Ball 4**；`steam_appid`: **5030470**；`type`: game；`is_free`: false；`controller_support`: **full**；`developers`: ["**Red Ball Games**"]；`publishers`: ["**Red Ball Games**"]；`genres`: [{"id":"1","description":"**Action**"}]。
  - `release_date`: {"coming_soon": false, "date": "**6 Dec, 2026**"}；store HTML "Release Date: Dec 6, 2026"；"Released Dec 6, 2026"。
  - `price_overview`（`cc=us`）：**$4.99 USD**（initial=final=499, discount_percent 0）；默认区（抓取出口）**¥ 19.00 CNY**（initial=final=1900）。`packageid` 1744381。
  - `short_description`: "The legendary physics platformer with more than **350 million downloads** comes to Steam! Roll, jump and bounce through **75 levels** packed with traps, puzzles and boss battles — and unlock **80 Steam Achievements** along the way."
  - `about_the_game` 要点："Red Ball 4 is a **physics-based platformer** about a brave little red ball on a mission to save the world from **evil squares**. Roll, jump and bounce through colorful levels, solve physics-based puzzles, avoid deadly traps, and defeat **powerful bosses**."；"First released on mobile in **2014**, Red Ball 4 has been downloaded more than **350 million times** worldwide. Now the original adventure is available on Steam."；FEATURES："**75 handcrafted levels**；Physics-based platforming and puzzles；Epic boss battles；Crisp HD graphics；Smooth keyboard and gamepad controls；**80 Steam Achievements**"；末句 "The classic adventure rolls again — now on Steam."
  - `platforms`: {"windows": true, "mac": true, "linux": false}。
  - `categories`: **Single-player(2)**、Steam Achievements(22)、Full controller support(28)、**Keyboard Only Option(75)**、**Playable without Timed Input(74)**、DualShock Controller Support(55/56)、DualSense Controller Support(57/58)、Steam Cloud(23)、Stats(15)、Steam Leaderboards(25)、Family Sharing(62)。**未列 Multi-player / Co-op / PvP / 任何 Split Screen / Remote Play Together / Steam Workshop**。
  - `supported_languages`: "English, French, Italian, German, Spanish - Spain, Portuguese - Brazil, Russian, Turkish, Arabic, Traditional Chinese, Simplified Chinese, Korean, Dutch, Portuguese - Portugal, Japanese, Hindi"（16 种）。
  - `achievements.total`: **80**；`highlighted` 列 Running jump star、Pitfall、Laid out!、Hammer of justice、Risky star、Loop of death 等。
  - `recommendations.total`: **141**；store HTML：`Very Positive`，`(141)`，"**97% of the 141 user reviews** for this product are positive"（2026-12-15 抓取）。
  - `pc_requirements.minimum`：Requires a 64-bit processor and operating system；OS **Windows 10 (x64)**；Processor **2.0 GHz dual-core**；Memory **4 GB RAM**；Graphics **Intel HD Graphics**；Storage **1 GB available space**。recommended 仅列 "Requires a 64-bit processor and operating system"。
  - `mac_requirements.minimum`：OS **macOS 15**；Processor **Apple M1 or Intel Core M**；Memory **4 GB RAM**；Graphics **Any**；Storage **500 MB available space**。
  - `movies`：[{id: 257428347, name: "**Gameplay Trailer**", highlight: true}]；`screenshots`: 5 张。
  - `website`: **https://rbdynamics.games**；`support_info.email`: support@yohoho.games。
  - 商店页 HTML 另见 `rbdynamics.games` 官网链接、`legal_notice` 空、无 DLC 列项。

### O2：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en （Steam 官方统计页，成就描述为开发者所写，80 条 hidden 均 false）
- 抓取日期：2026-12-15（curl HTTP 200）
- 关键内容（80 条成就的 `api_name` / `name` / `description` 原文摘录；完整表见正文 achievements-guide）：
  - Running jump star — "Collect the star after the ramp in level 3."
  - Pitfall — "Kill the enemy box in the pitfall in level 4."
  - Laid out! — "Squash the enemy box with the cart in level 6."
  - Hammer of justice — "Knock the enemy box off the edge with the hammer in level 8."
  - Risky star — "Collect the star above the large gap in level 10."
  - Loop of death — "Pass the roller coaster loop in level 11."
  - At a blow! — "Kill both enemy boxes with the big stone in level 12."
  - Clever — "Solve the seesaw puzzle at the beginning of level 13."
  - Boss loss — "Defeat the bosses in the first 3 episodes."
  - Flawless victory — "Defeat the bosses in first 3 episodes without getting hurt."
  - Safe moon — "Defeat the boss in the fourth episode."
  - Brave knight — "Rescue the Princess"
  - Episode 1–5 - Perfect — "Get all gold medals in the first/second/third/fourth/fifth episode."（其中 Episode 1 原文 "Get all gold medals in the first episode."，5 条皆有）
  - Episode 1–5 - Champion — "Get all gold clocks in the first/second/third/fourth/fifth episode"
  - At full speed! — "Pass level 7 in less then 20 seconds."（原文拼写 "less then"）
  - Top speed — "Pass levels 10 and 27 in less then 25 seconds each."
  - Maximum speed — "Pass levels 33, 34 and 36 in less then 15 seconds each."
  - Boring stars — "Don't collect any stars in level 31."
  - Troublesome stars — "Don't collect any stars in levels 4 and 41."
  - Inhuman stars — "Don't collect any stars in levels 6, 12 and 25."
  - Show mercy — "Don't kill enemies in level 3."；God's mercy — "Don't kill enemies in levels 6 and 28."；Infinite mercy — "Don't kill enemies in levels 8, 19 and 34."
  - Law of gravity — "Use 5 or less jumps in levels 10, 24 and 42."
  - Hundred to one — "Kill 100 enemy boxes."；Heartlessness — "Kill 200 enemy boxes."；Refinement of cruelty — "Kill 300 enemy boxes."
  - Star gazer — "Collect 250 stars during the game."；Lodestar — "Collect 500 stars during the game."；Lucky star — "Collect 750 stars during the game."
  - 死亡触发类：Gored to death!（"Get killed by a ram attack."）、Scuba ball（"Drown 5 times in a single level."）、Hold on!（"Fall off an edge 5 times in a single level."）、Half-and-half!（"Get killed by a buzz saw 5 times in a single level."）、Burned down（"Get killed by a laser 5 times in a single level."）、Mortal blow（"Get killed by a punch press 5 times in a single level."）、Naughty ninja!（"Get killed by a ninja box attack."）、Boom box（"Get killed by an enemy box explosion."）、Invincible box（"Get killed by touching an electric box."）、Death ray（"Get killed by an electric box's laser beam 5 times in a single level."）、Damn gravitation!（"Fall off the top screen border 5 times in a single level."）、Sucker punch（"Get killed by hidden spikes at the begin in level 62"）、Rainy day（"Get killed by a Boom Box explosion in level  63"）、Big bang（"Get killed by the Boom Box spikes in level 70"）、Walking on spikes（"Get killed by spikes 5 times in a single level"）。
  - 关卡目标类（原文）：Takeoff!（"Use the ramp in level 18."）、The Karate Kid（"Kill a ninja box without landing."）、Giant slalom（"Pass the slalom boards in level 23."）、Megamind!（"Solve the ball-lever puzzle in level 25."）、Swing star（"Collect the star above the swings in level 26."）、Easy rider（"Pass two buzz saws in level 27."）、Thanks box!（"Use the ninja box to reach new heights in level 29."）、Assassin ball（"Kill both enemy boxes in level 17 without landing."）、Almost dead（"Avoid the laser ray in level 33."）、Perfect balance!（"Pass the chain balance in level 34."）、Disassembly belt（"Kill all enemies on the conveyor belt in level 35."）、Doodle robot（"Don't get hit by a robot box explosion in level 37."）、Undue risk（"Collect the star above the punch presses in level 39."）、Button traps（"Pass the button-activated punch presses in level 40."）、Unsafe chain（"Pass the chain-breaking trolleys in level 42."）、Deadly thanks!（"Kill the helpful enemy box in level 44."）、Far side of the moon（"Get on the top of the roller coaster dead loop in level 11."）、Crazy jumper（"Cross the gap and keep jumping in the cable car in level 10."）、Obstacle race（"Jump over the lasers on the moving platform in level 48."）、Shove up!（"Push the enemy box off the edge at the end of level 49."）、Slam dunk（"Shoot Red Ball in the basket in level 52."）、Jumping hope（"Pass the laser with tumblers in level 54."）、Snail bob（"Pass the spiral platforms in level 55."）、Amazing zigzag（"Pass zigzag lasers in level 59"）、Bunny hop（"Jump over the spiked cart early on level 66"）、Lucky ball（"Open the green door with the first key in level 67"）、Perfect soldier（"Pass level 73 without taking damage"）。

### O3：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5030470
- 抓取日期：2026-12-15（curl exit 0，返回 80 条）
- 关键内容（全局解锁率，原样）：Runningjumpstar 95.4%；Laidout 93.1%；Pitfall 90.3%；Hammerofjustice 88.4%；Atablow 87.1%；Riskystar 87.0%；Loopofdeath 82.4%；Episode1Perfect 82.1%；Takeoff 80.1%；TheKarateKid 79.3%；Giantslalom 77.3%；Clever 76.1%；Megamind 75.4%；Swingstar 75.2%；Easyrider 74.5%；Crazyjumper 72.9%；Thanksbox 72.7%；Naughtyninja 71.8%；Episode2Perfect 70.9%；Stargazer 70.4%；Almostdead 69.6%；Perfectbalance 69.5%；Boombox 69.1%；Disassemblybelt 69.1%；Hundredtoone 68.5%；Unduerisk 67.5%；Buttontraps 67.1%；Unsafechain 67.0%；Bossloss 67.0%；Deadlythanks 66.9%；Episode3Perfect 65.5%；Obstaclerace 65.0%；Slamdunk 63.3%；Lodestar 63.0%；Holdon 63.0%；SnailBob 62.5%；Jumpingrope 62.3%；Amazingzigzag 62.0%；Safemoon 61.8%；Episode4Perfect 60.3%；Doodlerobot 59.7%；Invinciblebox 58.9%；Braveknight 57.3%；Episode5Perfect 57.3%；Scubaball 54.1%；Assassinball 54.0%；Farsideofthemoon 52.3%；Bigbang 51.4%；Goredtodeath 50.3%；Suckerpunch 49.0%；Luckyball 45.8%；Rainyday 45.7%；Atfullspeed 45.0%；Walkingonspikes 43.0%；Burneddown 42.7%；Halfandhalf 41.2%；Showmercy 40.5%；Mortalblow 39.1%；Heartlessness 38.9%；Boringstars 36.6%；Damngravitation 36.2%；Perfectsoldier 35.7%；Shoveup 34.6%；Godsmercy 33.4%；Deathray 33.0%；Troublesomestars 31.9%；Topspeed 31.1%；Luckystar 30.8%；Flawlessvictory 28.7%；Episode1Champion 28.1%；Infinitemercy 27.9%；Bunnyhop 27.4%；Inhumanstars 26.4%；Maximumspeed 25.2%；Lawofgravity 21.5%；Episode2Champion 20.8%；Episode3Champion 19.8%；Refinementofcruelty 19.4%；Episode4Champion 17.6%；Episode5Champion 16.7%。

### O4：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5030470&count=20&maxlength=0&format=json
- 抓取日期：2026-12-15
- 关键内容：{"appnews":{"appid":5030470,"newsitems":[],"count":0}} —— 截至 2026-12-15 **Steam 新闻/公告流 0 条**；无官方补丁说明/更新日志可引用。

### O5：A 官方 — Steam 商店页 Trailer（appdetails.movies）：id 257428347，"Gameplay Trailer"
- 抓取日期：2026-12-15
- 关键内容：Steam 商店页嵌入 1 条官方 Gameplay Trailer（highlight: true）；5 张官方截图。

### O6：A 官方 — https://rbdynamics.games/ （开发商官网 RB Dynamics / Red Ball Games）
- 抓取日期：2026-12-15（curl exit 0，HTTP 200）
- 关键内容（原文）："**RED BALL DYNAMICS. We make games about the Red Ball.**"；"More than **150 million players** around the world!"；"Red Ball 4 is a classic puzzle platformer with over than **75 unique levels**, epic boss fights, and marvelous cartoon style..."；"Want more?! The legendary Red Ball is back — faster and bouncier than ever!..."；"An original idea from my brother that I spent a long time painstakingly remaking for the modern Unity game engine."；联系邮箱 **mail@rbdynamics.games**；版权 "© 2026 RB Dynamics"。
- 官网外链：Steam https://store.steampowered.com/app/5030470/Red_Ball_4/ ；Google Play `com.FDGEntertainment.redball4.gp`；App Store "Red Ball 4 (Ad Supported)" id998471673；Amazon；Poki https://poki.com/ru/g/red-ball-4 ；Yandex Games。→ 证实免费移动端/网页版入口与 Steam 版并存。

---

## 通用社区源（B 级，仅作社区线索/交叉核对，不作官方事实依据）

### B1：B Community — Red Ball 4 Fandom Wiki（社区编辑；Cloudflare 对本机 curl/WebFetch 返回 403/402，内容经 WebSearch 索引核对）
- 抓取日期：2026-12-15（搜索索引 + 摘要；直接抓取被 Cloudflare 拦截）
- 关键子页（URL + 要点）：
  - `https://red-ball-4.fandom.com/wiki/Red_Ball_4_Wiki`：75 关分 5 章 × 15 关；每章第 15 关 Boss 战；Boss 6 HP、通常无敌直到疲劳；奖牌按进度（星星 + 击杀）：无奖牌 <33%、Bronze 33–66%、Silver 66–100%、Gold 100%；Gold 需该关全部星星 + 击杀全部敌人；Time Attack 无星星/检查点只有计时器，发 Gold/Silver/Bronze/Empty Clock，解锁需该章 Story 全金牌；后续章节由金牌解锁；每关 3 星（部分关卡分支路线有额外星组，社区 100% 攻略注明 37/49/50/70/72 可拿 5–6 星）；星累计成就 250/500/750。
  - `https://flashgaming.fandom.com/wiki/Red_Ball_4`（Bosses 节）：5 章/世界与 5 Boss：Ch.1 **Green Hills**（1–15）**Monocle Cube**（3 阶段：左右滚→疲劳可踩；召唤 Roaming/Soldier Cube；跳 6 次后疲劳）；Ch.2 **Deep Forest**（16–30）**Sumo Cube**（踩地召锯片、跳跃换边；召唤 Ninja Cube；跳 6 次疲劳）；Ch.3 **Box Factory**（31–45）**Mecha Cube**（冲压机 Punch Press 连击、离屏再回、Phase 3 召 Robo Cube 滚向自己爆炸才能伤害）；Ch.4 **Lunar Space Station**（46–60，"Battle for the Moon"）**Astro Cube**（滚 + 反转重力、两侧激光、跳跃反转重力）；Ch.5 **Mine Cave**（61–75，"Into the Caves"）**Boulder Cube**（最大 Boss、**从不疲劳**；只能爬梯子打顶部开关让落石砸中，开关左右交替；Phase 2 居中跳跃落地发弹幕）。Flash 版只有 Ch.1–3；移动版加 Ch.4–5。
  - `https://redball.fandom.com/wiki/Red_Ball_4` 与 `https://redball.fandom.com/wiki/Red_Ball_4_Volume_1_Green_Hills_Stage`：原始 Flash 分卷 Vol.1（2012-11-01）、Vol.2（2013-05-02）、Vol.3（2013-10-03）发布于 NotDoppler；移动版 developed by Yohoho Games、published by FDG Entertainment，Released July 17, 2014（另有来源写 Oct 2014）；Episode 4 / 5 "got 2 new episodes in 2015 and 2017"（与 2014 合并说法冲突 → 标 [Unconfirmed]）。
  - `https://red-ball-4.fandom.com/wiki/Achievements`：成就按类别（Medals 等）与难度评级，Episode 3 - Perfect 评为 Easy–Medium。

### B2：B Community — https://armorgames.com/community/thread/12686067/red-ball-4-vol-2-walkthrough-guide （Armor Games 论坛，Widestsinger，2024-03-29）
- 抓取日期：2026-12-15（curl HTTP 200，正文可读）
- 关键内容：
  - 控制："Clicking w or spacebar makes you jump, clicking a makes you go left and clicking d makes you go right. You can also play with the arrow keys."
  - 检查点："Once you hit a checkpoint and die you go back into the level without restarting from the beginning at that checkpoint so make sure you got all the stars before hitting a checkpoint because it doesn't let you go backwards."；"Instead of clicking on the restart button in the corner you can click r to quickly restart the level or reset you from your last checkpoint. Doing this will also give you back all of your hearts."
  - 机制：推木球撞墙可压死方块（"You can crush boxes by pushing a wooden circle into them till they hit a wall. This can also happen to you and will instantly kill you"）；贴墙时跳跃很低；碰水/锯片即死回到最后检查点；"You don't need stars to beat the game but if you want to have some fun try to collect them all"。
  - 逐关要点（Vol.2 / Deep Forest）：L1 推木压方块再踩木跳树取星；L2 先跳平台、锯片离开后过水、踩头杀基础方块；L3 木台隐藏星、按钮需侧面撞、跑到检查点、木球+锯片处贴墙跳；L4 移动平台/水面重力平台等稳定再跳、忍者方块约 1.8 秒跳一次需踩两次（踩头后空中追第二下）、按钮要从侧面打；L5 移动平台、推木上坡、等木球回落贴左墙。
  - 存档：网页版 Open save manager 可下载 "RedBall4.2" 存档（网页版特性，Steam 版不适用）。

### B3：B Community — https://steamcommunity.com/app/5030470/reviews/?browsefilter=toprated （Steam 用户评测，2026-12-07 ~ 12-11 发布）
- 抓取日期：2026-12-15（curl HTTP 200，首页 10 条卡片）
- 关键内容（玩家评测，非官方；正文引用标 Community）：10 条可见评测发布时间 7–11 December；多为怀旧/梗向好评（如 "This game WAS my childhood bro. As soon as I saw they brought it to steam I immediately bought the game without hesitation. 10/10"；"Finally, I have an accurate way to track just how many hours of my life I've wasted on this game"；"Played back in 2017 watching FgTeev play it. Now paid real money to play the same game but in HD worth every cent buy now!!!"）；玩家游玩时长 0.4–23.4 hrs。总评 141 条 97% 好评（O1 store HTML）。

### B4：B Community — https://steamcommunity.com/app/5030470/discussions/ （Steam 讨论区）
- 抓取日期：2026-12-15（curl HTTP 200）
- 关键内容：可见主题包括 "Why not make a collection instead?"、"red ball 4 dont work"、"How is the difficulty?"、俄语帖 "ПК-порт ощущается как выкачка денег..."、"Баг: мышь не работает в меню и игре" —— 玩家对 PC 移植难度/操作有讨论；均为社区帖，不作事实来源；可用于说明"社区认为难度偏高/移植讨论"补充 [Community]。

### B5：C 媒体/攻略站 — https://www.speedrun.com/ja-JP/redball4v1 （Speedrun.com Red Ball 4 Vol.1）
- 抓取日期：2026-12-15（WebSearch 结果）
- 关键内容：Vol.1 100% 跑法存在（05:35.767 by Sprong）；说明旧分卷可被速通，Steam 版计时成就另计（O2 为准）。

---

## 分页素材（按关键词）

## release-date-platforms

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english （+ store 页 https://store.steampowered.com/app/5030470/Red_Ball_4/）
- 抓取日期：2026-12-15
- 关键内容：名称 Red Ball 4；开发商/发行商 Red Ball Games；release_date "6 Dec, 2026"；US $4.99、CNY ¥19.00；platforms windows+mac（linux false）；16 语言；Single-player、Steam Achievements、Full controller support、Keyboard Only Option、Playable without Timed Input、DualShock/DualSense、Steam Cloud、Stats、Steam Leaderboards、Family Sharing；80 成就；141 评测 97% Very Positive；Win 10 x64 / 2.0 GHz dual-core / 4 GB RAM / Intel HD / 1 GB；macOS 15 / M1 或 Core M / 4 GB / 500 MB；无 DLC/Workshop/多人。

### 来源 2：A 官方 — https://rbdynamics.games/
- 抓取日期：2026-12-15
- 关键内容："More than 150 million players around the world!"；"75 unique levels, epic boss fights"；官网链接 Steam / Google Play / App Store / Amazon / Poki / Yandex Games。

### 来源 3：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5030470&count=20&maxlength=0&format=json
- 抓取日期：2026-12-15
- 关键内容：newsitems 空、count 0 → 无官方更新公告。

### 来源 4：B Community — https://steamcommunity.com/app/5030470/reviews/?browsefilter=toprated
- 抓取日期：2026-12-15
- 关键内容：玩家评测 7–11 December 2026、部分游玩时数 0.4–23.4 hrs；总评 97% positive（O1）。

---

## beginner-guide

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english
- 抓取日期：2026-12-15
- 关键内容："physics-based platformer ... Roll, jump and bounce through colorful levels, solve physics-based puzzles, avoid deadly traps, and defeat powerful bosses"；75 handcrafted levels；Smooth keyboard and gamepad controls；Full controller support、Keyboard Only Option、Playable without Timed Input；80 Steam Achievements。

### 来源 2：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en
- 抓取日期：2026-12-15
- 关键内容：关卡成就描述给出前几关目标（第 3 关坡道后星星、第 4 关坑里杀方块、第 6 关推车压方块、第 8 关锤子击落、第 7 关 <20 秒等）；80 条 hidden 均 false；Episode Perfect / Champion 定义。

### 来源 3：B Community — https://red-ball-4.fandom.com/wiki/Red_Ball_4_Wiki
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：5 章 × 15 关 = 75；3 星/关、奖牌档位（33/66/100%）、Gold 需全星 + 全击杀、检查点、Time Attack 解锁。

### 来源 4：B Community — https://armorgames.com/community/thread/12686067/red-ball-4-vol-2-walkthrough-guide
- 抓取日期：2026-12-15（curl 200）
- 关键内容：W/空格跳、A/D 或方向键左右；踩头杀基础方块、忍者方块需两次且约 1.8 秒跳一次；检查点不回退；按 R 重开回满心；推木撞墙压方块也会压死玩家；碰水/锯片即死。

---

## gold-medals-time-attack

### 来源 1：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en
- 抓取日期：2026-12-15
- 关键内容：Episode 1–5 - Perfect（all gold medals）、Episode 1–5 - Champion（all gold clocks）；At full speed!（第 7 关 <20 秒）、Top speed（第 10、27 关各 <25 秒）、Maximum speed（第 33、34、36 关各 <15 秒）；Star gazer 250 / Lodestar 500 / Lucky star 750 stars；Boring stars（第 31 关不拿星）、Troublesome stars（第 4、41 关）、Inhuman stars（第 6、12、25 关）、Law of gravity（第 10、24、42 关 ≤5 跳）。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5030470
- 抓取日期：2026-12-15
- 关键内容：Episode1Perfect 82.1% / Episode2Perfect 70.9% / Episode3Perfect 65.5% / Episode4Perfect 60.3% / Episode5Perfect 57.3%；Episode1Champion 28.1% → Episode5Champion 16.7%；Atfullspeed 45.0% / Topspeed 31.1% / Maximumspeed 25.2%；Stargazer 70.4% / Lodestar 63.0% / Luckystar 30.8%。

### 来源 3：B Community — https://red-ball-4.fandom.com/wiki/Red_Ball_4_Wiki
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：奖牌按进度（star + enemy kill）：无 <33%、Bronze 33–66%、Silver 66–100%、Gold 100%；Time Attack 需章节全金牌解锁；Time Attack 无星/检查点只有计时器，Gold/Silver/Bronze/Empty Clock；部分关卡多条路线可拿 5–6 星（37/49/50/70/72）。

### 来源 4：B Community — https://steamcommunity.com/app/5030470/discussions/
- 抓取日期：2026-12-15
- 关键内容：存在 "How is the difficulty?" 讨论主题（社区难度讨论）。

---

## walkthrough-guide

### 来源 1：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en
- 抓取日期：2026-12-15
- 关键内容：按关卡给出的官方成就目标（第 3/4/6/7/8/10/11/12/13/15/17/18/23/25/26/27/29/30/31/33/34/35/37/39/40/42/44/45/48/49/52/54/55/59/60/62/63/66/67/70/73/75 关）与一次性成就（Boss loss 前 3 章 Boss、Safe moon 第 4 章 Boss、Brave knight Rescue the Princess、Flawless victory 前 3 章 Boss 无伤）。

### 来源 2：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english
- 抓取日期：2026-12-15
- 关键内容：75 handcrafted levels；Epic boss battles；physics platforming；无官方章节名/关卡名列表（章节名来自社区）。

### 来源 3：B Community — https://flashgaming.fandom.com/wiki/Red_Ball_4
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：5 章名与关卡范围（1–15 Green Hills、16–30 Deep Forest、31–45 Box Factory、46–60 Lunar Space Station / Battle for the Moon、61–75 Mine Cave / Into the Caves）；每章第 15 关 Boss；世界机制（Green Hills 水域/基础平台；Deep Forest 开关/移动平台/锯片；Box Factory 炸弹方块/激光/开关；Lunar 重力与激光；Mine Cave 钥匙门/尖刺/炮）。

### 来源 4：B Community — https://armorgames.com/community/thread/12686067/red-ball-4-vol-2-walkthrough-guide
- 抓取日期：2026-12-15
- 关键内容：Vol.2（Deep Forest）1–5 关要点、检查点不回退、按 R 重开；忍者方块 1.8 秒跳一次需踩两次。

### 来源 5：B Community — https://steamcommunity.com/app/5030470/discussions/
- 抓取日期：2026-12-15
- 关键内容："How is the difficulty?" 等讨论主题。

---

## worlds-episodes

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english
- 抓取日期：2026-12-15
- 关键内容："First released on mobile in 2014"；"75 levels"；"75 handcrafted levels"；Steam 版无 DLC 列项；无 Episode/Volume 字段。

### 来源 2：A 官方 — https://rbdynamics.games/
- 抓取日期：2026-12-15
- 关键内容：官网提供 Steam、Google Play (com.FDGEntertainment.redball4.gp)、App Store "Red Ball 4 (Ad Supported)" id998471673、Amazon、Poki https://poki.com/ru/g/red-ball-4 、Yandex Games 链接；"75 unique levels"。

### 来源 3：B Community — https://redball.fandom.com/wiki/Red_Ball_4_Volume_1_Green_Hills_Stage 与 https://red-ball-4.fandom.com/wiki/Red_Ball_4_Wiki
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：Flash/PC Vol.1 2012-11-01、Vol.2 2013-05-02、Vol.3 2013-10-03（NotDoppler）；移动版 Yohoho Games 开发/FDG Entertainment 发行、2014-07-17（另有 Oct 2014 说法）；"2 new episodes in 2015 and 2017" 与 2014 说法冲突 → [Unconfirmed]；Episode 4 "Battle for the Moon"、Episode 5 "Into the Caves"；无 Episode 6 正式发布（"scrapped episode 6" 属社区传闻）。

### 来源 4：B Community — https://steamcommunity.com/app/5030470/reviews/?browsefilter=toprated
- 抓取日期：2026-12-15
- 关键内容：多名玩家提到童年/2017 玩过旧版后购买 Steam HD 版（社区记忆，说明 Steam 移植与旧版关系）。

---

## boss-guide

### 来源 1：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en
- 抓取日期：2026-12-15
- 关键内容：Boss loss "Defeat the bosses in the first 3 episodes."；Flawless victory "Defeat the bosses in first 3 episodes without getting hurt."；Safe moon "Defeat the boss in the fourth episode."；Brave knight "Rescue the Princess"（最终关）；Episode 1–5 Perfect / Champion 与 Boss 关卡相关；关卡成就最远到 level 75（第 5 章 Boss 战）。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5030470
- 抓取日期：2026-12-15
- 关键内容：Bossloss 67.0%、Flawlessvictory 28.7%、Safemoon 61.8%、Braveknight 57.3%、Episode5Perfect 57.3%、Episode5Champion 16.7%；说明 Boss 成就解锁率（社区行为数据）。

### 来源 3：B Community — https://flashgaming.fandom.com/wiki/Red_Ball_4
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：5 Boss 名称、位置（level 15/30/45/60/75 对应章末）、每只 6 HP、三阶段机制与弱点（Monocle Cube / Sumo Cube / Mecha Cube / Astro Cube / Boulder Cube；Boulder 不疲劳、爬梯打顶部开关落石，Phase 2 落地弹幕）。

### 来源 4：B Community — https://red-ball-4.fandom.com/wiki/Red_Ball_4_Wiki
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：Boss 通常无敌直到疲劳；金牌需全星+全击杀；Time Attack 解锁条件。

---

## achievements-guide

### 来源 1：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en
- 抓取日期：2026-12-15
- 关键内容：80 条成就的官方名称与描述全文（见 O2 摘录；正文 80 条表全部来自此页）；hidden 全部 false。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5030470
- 抓取日期：2026-12-15
- 关键内容：80 条全局解锁率（见 O3 全表）。

### 来源 3：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english
- 抓取日期：2026-12-15
- 关键内容：achievements.total = 80；"80 Steam Achievements"；Steam Achievements 分类。

### 来源 4：B Community — https://red-ball-4.fandom.com/wiki/Achievements
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：成就分类与难度评级（Episode 3 - Perfect 评为 Easy–Medium）。

---

## multiplayer-coop

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english
- 抓取日期：2026-12-15
- 关键内容：categories 仅含 Single-player(2)，无 Multi-player(1)/Co-op(9)/Online Co-op/Shared Split Screen/Remote Play Together；其中 Steam Leaderboards(25)、Family Sharing(62)、Steam Cloud(23) 逐项含义可解释。

### 来源 2：A 官方 — https://store.steampowered.com/app/5030470/Red_Ball_4/
- 抓取日期：2026-12-15
- 关键内容：商店页 "Single-player" 标签；无多人/合作描述；"Smooth keyboard and gamepad controls"。

### 来源 3：A 官方 — https://rbdynamics.games/
- 抓取日期：2026-12-15
- 关键内容：官网只列单人游戏入口（Steam/Google Play/App Store/Amazon/Poki/Yandex），无多人模式宣传。

### 来源 4：B Community — https://steamcommunity.com/app/5030470/reviews/?browsefilter=toprated 与 https://steamcommunity.com/app/5030470/discussions/
- 抓取日期：2026-12-15
- 关键内容：玩家评测无联机相关；讨论主题无多人模式指南/请求命中（列表含 compatibility/difficulty 等主题）。

---

## /tier-list（模板路由页）

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=5030470&l=english
- 抓取日期：2026-12-15
- 关键内容：75 levels、Epic boss battles、Single-player、80 achievements。

### 来源 2：A 官方 — https://steamcommunity.com/stats/5030470/achievements?lang=en
- 抓取日期：2026-12-15
- 关键内容：各章节成就按关卡分布（Ch.1 关卡 3/4/6/7/8/10/11/12/13；Ch.2 17/18/23/25/26/27/29；Ch.3 31/33/34/35/37/39/40/42/44；Ch.4 48/49/52/54/55/59；Ch.5 62/63/66/67/70/73/75）。

### 来源 3：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5030470
- 抓取日期：2026-12-15
- 关键内容：章节成就解锁率（Episode1Perfect 82.1% / Episode2Perfect 70.9% / Episode3Perfect 65.5% / Episode4Perfect 60.3% / Episode5Perfect 57.3% 等）作难度代理。

### 来源 4：B Community — https://flashgaming.fandom.com/wiki/Red_Ball_4
- 抓取日期：2026-12-15（搜索索引）
- 关键内容：5 世界主题/障碍/Boss 机制描述。

---

## 事实缺口清单（[Unconfirmed]，写稿不得编造）

1. **PS5 / Xbox / Switch 版**：Steam API 只列 Windows + macOS；无索尼/微软/任天堂商店 listing 证据 → 写「无官方主机版信息 [Unconfirmed]」。
2. **Steam Deck 兼容评级**：Steam API/商店页未给 Deck Verified/Playable 评级 [Unconfirmed]。
3. **默认键位/手柄映射**：官方未公布具体键位清单 → 写「以游戏内设置/教程为准 [Unconfirmed]」；社区网页版用 WASD/方向键 + 空格/W（B2）。
4. **Boss 官方名称**：Steam 成就只写 episode 1–4 boss，没给名字；Monocle/Sumo/Mecha/Astro/Boulder Cube 来自 Fandom 社区命名（Community）。
5. **Boss 音乐/主题/OST**：官方未发 OST 清单或曲名 [Unconfirmed]。
6. **章节 4/5 与旧分卷的精确上线日期**：Fandom 写 Episode 4/5 "2 new episodes in 2015 and 2017" 又写 2014 移动版，冲突 → [Unconfirmed]。
7. **Episode 6 / Volume 7**：无官方发布记录；"scrapped episode 6" 仅社区口口相传 [Unconfirmed]。
8. **每关总星数上限**：官方成就只给 250/500/750 累计门槛；社区称 3 星/关且部分关卡多路线 5–6 星 → 精确上限 [Unconfirmed]。
9. **奖牌精确百分比阈值**：33/66/100% 来自 Fandom 社区 [Community]，非官方文档。
10. **DLC / 后续更新**：Steam News 0 条、无 DLC 列项 → [Unconfirmed]。
11. **多人 mod / 非官方联机**：无官方支持，不推荐 [Unconfirmed]。
12. **主线时长 / 100% 时长**：无官方数据 [Unconfirmed]。
13. **Steam 与移动/网页版存档是否互通**：无官方说明 [Unconfirmed]。
14. **语言配音情况**：appdetails 仅支持语言列 16 种，未区分界面/字幕/配音（Steam 页未细分）→ 写「列 16 种支持语言，配音范围未注明 [Unconfirmed]」。
