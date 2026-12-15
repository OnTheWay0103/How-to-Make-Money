# BEATBLOCK — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-16**（除另注）。层级：**A 官方** / **B 社区** / **C 媒体**。
> 对应矩阵：`keyword-results/beatblock-matrix.md`（8 篇 P0 + `/tier-list` + `/faq`）。
> 重要：所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 口径说明：Steam 商店 API 以 `l=english&cc=us` 抓美元价、默认区抓人民币价；评测数取商店页 HTML 2026-12-16；SteamDB / 第三方评分只作媒体参考，不作官方事实依据。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 + appdetails API
- URL：https://store.steampowered.com/app/3045200/Beatblock/ ；https://store.steampowered.com/api/appdetails?appids=3045200&l=english&cc=us （另 `&l=english` 默认区）
- 抓取日期：2026-12-16（curl exit 0，HTTP 200；API success:true）
- 关键内容（原样摘录/字段）：
  - `name`: **Beatblock**；`steam_appid`: **3045200**；`type`: game；`is_free`: false；`controller_support`: **full**。
  - `developers`: ["**BubbleTabby**"]；`publishers`: ["**SKY HOUR WORKS**"]。
  - `genres`: Action / Casual / Indie；`release_date`: {"coming_soon": false, "date": "**15 Dec, 2026**"}（`cc=us`）/ "Dec 15, 2026"；商店页 "Released 15 Dec, 2026"；商店页状态 "Just Released from Early Access!"。
  - `price_overview`（US）：initial **$14.99**（1499），final **$11.24**（1124），discount_percent **25**；默认区（CN）：initial **¥58.00**（5800），final **¥43.50**（4350），discount_percent 25；packageid 1082460。
  - `short_description`: "THE BEAT REVOLVES AROUND YOU in Beatblock, the headspinning rhythm-action game! Move your paddle and block to the beat in simple yet deviously bombastic levels, each complete with their own unique theming and visuals."
  - `about_the_game` 要点："headspinning rhythm game ... hit blocks to the beat as the paddle-wielding **Cranky**. The song revolves around you..."；"Meet the **Atom Map**, your guide to the beats and blocks you'll face. Start with the **Intro** to pick up the basics, then twirl through **four different block types**..."；"Every single song has its own unique visuals and style"；"**Fusion levels** - where block types get combined"；"**Marathon mode** against a back-to-back selection of songs"；"built-in **level editor**, the same tool our development team uses for the main game's levels"；FEATURES：**40+ songs** in the Atom Map、more songs planned for future updates、song count already nearly doubled through free updates、multiple block types、tailor-made visuals for every song、**unlockable costumes** for Cranky、built-in level editor、accessibility options。
  - `platforms`: {"windows": true, "mac": true, "linux": true}。
  - `categories`（完整）：Single-player(2)、Steam Achievements(22)、Full controller support(28)、**Steam Workshop(30)**、Camera Comfort(67)、Custom Volume Controls(68)、**Adjustable Difficulty(78)**、Mouse Only Option(76)、Playable without Timed Input(74)、DualShock Controller Support(55/56)、DualSense Controller Support(57/58)、Steam Cloud(23)、**Includes level editor(17)**、Family Sharing(62)。**无 Multi-player / Co-op / Remote Play Together / PvP**。
  - `supported_languages`: **English***（`*languages with full audio support`）→ 仅英文、含完整音频。
  - `achievements.total`: **41**；`highlighted` 列 Warmed Up、Defused、Past Relics、Off the Rails、Y2K、Now you C-ミ, Now you don’t、Scientific progress goes “Boink”、Dine and Dash、Heavy is the Crown、7.65 Combo Meal。
  - `recommendations.total`: **1,489**；商店页 HTML：All Reviews **Overwhelmingly Positive (1,489) — 97% of the 1,489 user reviews are positive**；Recent Reviews **Overwhelmingly Positive (111) — 97% of the 111 reviews in the last 30 days are positive**。
  - `pc_requirements.minimum`：64-bit；OS **Windows 10+**；Processor **Intel Core i3 / AMD (or equivalent)**；Memory **4 GB RAM**；Graphics **OpenGL 3.3+**；Storage **1 GB**；Sound Card "good enough to jam to"；Additional Notes "Current requirements are tentative, and may change as development continues."
  - `mac_requirements.minimum`：OS **MacOS 10.11+**；Processor **Intel / Apple Silicon**；Memory **4 GB RAM**；Graphics **OpenGL 3.3+**；Storage **1 GB**；Sound Card "good enough to groove to"；同样注明 tentative。
  - `linux_requirements.minimum`：OS **Ubuntu 20.04+ (or equivalent)**；Processor **Intel Core i3 / AMD (or equivalent)**；Memory **4 GB RAM**；Graphics **OpenGL 3.3+**；Storage **1 GB**；Sound Card "good enough to dance to"；同样注明 tentative。
  - `website`: **https://bubbletabby.com/**；`support_info.email`: **beatblockgame@gmail.com**；`legal_notice`: "© 2024 BubbleTabby. Published by SKY HOUR WORKS (Jeffrey Chiao). All rights reserved."
  - `movies`：[257507738 "Full Release Trailer" (highlight:true)]、[257206669 "Early Access Launch Trailer" (highlight:true)]、[257029618 "Spring 2024 Demo Trailer"]；`screenshots`: 5 张。
  - 商店页 popular user-defined tags：**Rhythm, Music, Arcade, Level Editor, Tutorial, Difficult, 2D, Pixel Graphics**；无 DLC 列项。
  - 商店页状态 `status_string`: "Just Released from Early Access!"。

### O2：A 官方 — https://steamcommunity.com/achievements/3045200 （Steam 成就页，2026 新版 SSR；亦见旧路径 https://steamcommunity.com/stats/3045200/achievements 302 到新页）
- 抓取日期：2026-12-16（curl -L --compressed HTTP 200，页面内嵌 achievements 数据，41 条）
- 关键内容：41 条成就的 `api_name` / `name` / `description` / `hidden` 原文；**18 条 hidden=true**（Unplanned Overtime、King's Gambit、Why Should Crowns Worry?、We Are All Connected、Heavy is the Crown、One For All…、[hacker voice] I'm in.、(i'm not sorry at all, actually.)、Enjoy Your Flight!、End of an Era、7.65 Combo Meal、CONNEC+10N ES+ABL1SHED、What's The Deal With Airline Food?、Cracked、Our Ladybug is in Another Castle、Good job. Rodney is very proud of you.、...All For One.、didn't get blown up lmao）；**23 条 hidden=false**。成就名/描述原文（示例，完整表见正文 achievements-guide）：
  - intro_boss_rank — **Warmed Up** — "Score an S rank or higher on Rhythmic Shield"
  - mine_boss_rank — **Defused** — "Score an S rank or higher on BLOW A FUSE"
  - side_boss_rank — **Past Relics** — "Score an S rank or higher on Destroy, Destroy"
  - bounce_boss_rank — **Off the Rails** — "Score an S rank or higher on BEATROCK (get it?)"
  - inverse_boss_rank — **Y2K** — "Score an S rank or higher on ILOVEYOU.vbs"
  - now_you_c_mi — **Now you C-ミ, Now you don’t** — "Score an S rank or higher on C-ミ B-ミ"
  - scientific_progress — **Scientific progress goes “Boink”** — "Score an S rank or higher on Lawrence"
  - dine_and_dash — **Dine and Dash** — "Score an S rank or higher on Omelette Cafe By Road 38"
  - heavy_is_the_crown — **Heavy is the Crown** — "Score an S rank or higher on DAMOCLISM"
  - combo_meal — **7.65 Combo Meal** — "Score an S rank or higher on NISENEN"
  - connection_established — **CONNEC+10N ES+ABL1SHED** — "Score an S rank or higher on +ERABY+E CONNEC+10N"
  - end_of_an_era — **End of an Era** — "Score an S rank or higher on Era Chimæra"
  - sorry — **sorry…** — "Complete a level with a single miss"
  - not_sorry — **(i'm not sorry at all, actually.)** — "Complete a level with a single barely"
  - perfect_score — **Perfect Score!** — "Score a P rank on any level"
  - some_assembly_required — **Some :0ssembli Required** — "Score an S rank or higher on Destroy Destroy, BLOW A FUSE, and Omelette Cafe By Road 38"
  - awesome_beats_blocked_quick — **Awesome Beats Blocked Quick** — " Pass a level (B- or higher) with ratemod at 2.0x"
  - rodney_proud — **Good job. Rodney is very proud of you.** — "Catch 40 fish in gone fishin'"
  - ladybug_castle — **Our Ladybug is in Another Castle** — "Collect every coin and get a full combo (no misses) on Ladybug Castle"
  - we_are_all_connected — **We Are All Connected** — "Unlock +ERABY+E CONNEC+10N"
  - unplanned_overtime — **Unplanned Overtime** — "Unlock NISENEN"
  - kings_gambit — **King's Gambit** — "Unlock DAMOCLISM"
  - why_should_crowns_worry — **Why Should Crowns Worry?** — "Fail out of DAMOCLISM"
  - one_for_all — **One For All…** — "Unlock Era Chimæra"
  - silver_lining — **Silver Lining** — "Score an S rank or higher on cloud factory"
  - comedy_area — **you have entered the comedy area** — "Clear any Tangent variant"
  - enjoy_flight — **Enjoy Your Flight!** — "Unlock Novena"
  - airline_food — **What's The Deal With Airline Food?** — "Score an S rank or higher on Novena"
  - shattered — **Shattered** — "Score an S rank or higher on Fragmented Existence"
  - hacked — **[hacker voice] I'm in.** — "Unlock what's a keygen?"
  - cracked — **Cracked** — "Score an S rank or higher on what's a keygen?"
  - yeast_beast — **Yeast Beast** — "Score an S rank or higher on Heated Battle! ~ Disco Bakery"
  - tiny_dm_concert — **Tiny DM Concert** — "Score an S rank or higher on :))))"
  - minefield — **didn't get blown up lmao** — "Complete Through the Minefield on Expert difficulty"
  - punish_you — **In the name of the Bounce Note, I'll punish You!** — "Score an S rank or higher on Lonely"
  - intro_complete — **The Graduate** — "Score an S rank or higher on every level in the Introduction atom"
  - mine_complete — **Explosive Situation** — "Score an S rank or higher on every level in the Mines atom"
  - side_complete — **Side Hustle** — "Score an S rank or higher on every level in the Sides atom"
  - bounce_complete — **Off The Wall** — "Score an S rank or higher on every level in the Bounces atom"
  - inverse_complete — **Opposite Day** — "Score an S rank or higher on every level in the Inverses atom"
  - all_for_one — **...All For One.** — "Score an S rank or higher on every level in the main Atom Map"

### O3：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3045200
- 抓取日期：2026-12-16（curl --resolve api.steampowered.com:443:23.209.46.208 exit 0，返回 41 条）
- 关键内容（全局解锁率，原样，按高→低）：mine_boss_rank 30.7；intro_boss_rank 28.7；inverse_boss_rank 27.8；side_boss_rank 22.8；bounce_boss_rank 22.4；sorry 20.0；dine_and_dash 17.6；perfect_score 16.1；some_assembly_required 14.2；unplanned_overtime 13.2；scientific_progress 11.8；awesome_beats_blocked_quick 10.8；kings_gambit 10.7；why_should_crowns_worry 10.6；silver_lining 9.7；we_are_all_connected 9.3；now_you_c_mi 9.1；heavy_is_the_crown 8.8；one_for_all 8.7；yeast_beast 8.6；hacked 8.5；not_sorry 8.4；comedy_area 8.4；enjoy_flight 8.4；shattered 7.3；end_of_an_era 6.7；connection_established 6.5；combo_meal 6.5；airline_food 5.5；cracked 4.5；tiny_dm_concert 4.4；ladybug_castle 2.9；rodney_proud 2.8；inverse_complete 0.6；intro_complete 0.6；side_complete 0.5；mine_complete 0.5；bounce_complete 0.3；all_for_one 0.2；punish_you 0.2；minefield 0.0。

### O4：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json （及 Steam 公告 RSS https://steamcommunity.com/games/3045200/rss/）
- 抓取日期：2026-12-16（count 20 返回 69,074 字节；RSS 10 条）
- 关键内容：
  - **2026-12-15 "BEATBLOCK - FULL RELEASE OUT NOW!"**（2.0 全量发布公告）：新增曲目 Alaska Sargent "VESSEL COMPLEX (ft. Micah Callari)"（Bounces atom）、mididuck "lonely (ft. sofuu)"（Fusion atom）、MOWUKIS "Drops"（Collab map，Soundodger 2 联动）；另 4 首歌「beyond the bounds... post-game」；**THE CAFE IS OPEN**（Orchid Lake 湖畔咖啡馆，聊天、钓鱼）；**LOCALIZATION NOW IN BETA TESTING**（简/繁中文、韩文、日文在 beta-public 分支测试）；Patch Notes：**Added 7 new levels**（VESSEL COMPLEX、lonely、i forgot the title at home by THE BEAT WIZARD、NEURON SPLITTER by arcerion & jeko、LET HIM COOK !!! by JinoBeats vs. Thug.$quidward、Real by MarlAngelo、Drops by MOWUKIS）；Added a new **Tangent** variant for Spin Cycle；reworked visuals（BEATROCK (get it?)、Era Chimaera、Ladybug Castle）；Added **20 new costumes** + auto-match costume option；Added **10 new marathons, marathons now have selectable difficulties**；**Added 8 new achievements**；Added the Cafe；Added more fish；Added **Focus Mode** accessibility option (replaces Decreased VFX / No VFX)；reworked the atom map to be split into multiple different maps；locked levels displayed if prerequisites unlocked；Marathons now unlocked after **Rhythmic Shield**；Editor/Custom Levels/Custom Costumes：Added reactive events、shape decos、threaded deco loading、single events copy、custom costumes support shaders (`shader.glsl`)、total hits calculated after tags unrolled、bbzip importing、events copy/paste between levels、eases/boolean events show beat and angle when erroring、editor metronome + event to modify its properties、Linux/Mac case sensitivity fix、RTF fixes、editor UI supports non-Latin characters + font size、notes hit bug fix；FINAL NOTES：holidays 后会有较少频率更新。
  - **2026-11-16 "BEATBLOCK FULL RELEASE: DECEMBER 15TH"**：确认 2026-12-15 正式发布，版本 2.0，预告片。
  - **2026-11-20 "GET PRANKED: Novena (Nov. 20-27)"**：社区活动，在指定曲 **"Novena" by Lundy** 提交最高分；需在 Boss Rush marathon 获得 A- 或更高；「co-op score grind」是社区异步活动，不是多人模式。
  - **2026-11-06 "BLOCK PARTY: RELEASE RUSH 2.0"**：2.0 前社区活动、key raffles；列出官方 Discord（https://discord.gg/MAXGRYPMSwY）、YouTube、Twitter/X（https://x.com/BeatblockGame）、Bluesky（https://bsky.app/profile/beatblock.bsky.social）。
  - **2026-09-27 "1.9.2 - The Anniversary Update"**：庆祝 Beatblock Early Access 1 周年，新增 party hat costume 等。
  - **2026-09-09 "Version 1.9.1"**：**Renamed Challenge atom to Fusion, and Extra atom to Master**；多项 chart/VFX/控制器/UI 修复；Editor 增加 OutIn ease、vertical text justification 等；修复 Steam Workshop 在 Steam 外启动不一致问题。
  - **2026-08-31 "Big Score Update (1.9.0)"**：**THE LAST MAJOR EARLY ACCESS UPDATE**；新增 Lyons Lane "Femme Fatale" 与 CV35W "Take a Number (Polished Gem Mix)"（均加入 Mines atom）；修复 keyboard keybinds reset 等。
  - **2026-08-13 "Version 1.8.1"**：chart tweaks（cloud factory (Hard)、what's a keygen?）、DAMOCLISM loadbeat 修复、bounces/inverses recolor notes 等。
  - **2026-07-30 "Friend Request Update (1.8.0)"**：新增 THE BEAT WIZARD, sugosugii, and '\' 的 ":))))" 加入 Challenge atom。
  - **2026-07-09 "Version 1.7.1"**：重做 options 菜单、Costumes/难度选择音效、Steam integration 修复 Intel Mac；Editor hold ends、scaleinfluence/rotationinfluence 修复。
  - **2026-06-29 "Rising Tension Update (1.7.0)"**：新增 CV35W "Heated Battle! ~ Disco Bakery"（Challenge atom）、qfeileadh "Recollection (ft. Risa Kodaka)"（Collab atom）。
  - **2026-06-25 "Beatblock is 20% off for the Steam Summer Sale!"**：促销 + 1.7.0 预告。
  - **2026-05-31 "Fragmented Memory Update (1.6.0)"**：新增 f2 "Fragmented Existence"（Challenge atom boss song）、UsernameHere "whats a keygen?"（Extra atom）。
  - **2026-05-01 "Deals & Steals Update (1.5.0)"**：新增 kaypooma "Move Right Along!"（Introduction atom）。
  - **2026-03-29 "Bounce Back Update (1.4.0)"**：新增 Editor **UNDO/REDO & ACTION LOGGING**。
  - **2026-04-01 "Update 1.4.0a - April Fool's 2026!"**、**2026-03-22 "Version 1.3.1"** 等。
  - 注意：count=20 只返回 2026-03-22 以后；更早的 EA 首发公告未取到。

### O5：A 官方 — Steam Deck 兼容报告
- URL：https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3045200
- 抓取日期：2026-12-16（curl HTTP 200）
- 关键内容：`resolved_category`: **2**（Steam Deck Playable）；`resolved_items`：InterfaceTextIsNotLegible（display_type 3 提示）、DefaultControllerConfigFullyFunctional、ControllerGlyphsMatchDeckDevice、DefaultConfigurationIsPerformant、ExternalControllersNotSupportedPrimaryPlayer；`steamos_resolved_category`: **2**（GameStartupFunctional + ExternalControllersNotSupportedPrimaryPlayer）；`machine_resolved_category`: 3（Steam Machine Verified 相关项）。

### O6：A 官方 — https://bubbletabby.com/ （开发商官网）
- 抓取日期：2026-12-16（curl HTTP 200，6,330 字节）
- 关键内容：标题 Beatblock；入口按钮 **Get on Steam / Get on itch.io**（仅两个平台入口）；简介复述 Cranky、hit blocks to beat、unique visuals、**Challenge songs**、**Marathon mode**、same level editor the devteam uses、costumes、accessibility options、difficulty modifiers；The team：Daphne Sophinos (DPS2004) Project Lead, Programming, Music；John Foong (CV35W) Production, Marketing, Music；MarioMak987 Art & Level Design；Allie Sprinklez Programming, Art；OblivionCreator Programming；Samario Programming；DawnAndNight Level Design, Music；tetraminus Programming, Level Design, Art；Jeffrey Chiao (SKY HOUR WORKS) Publishing；moplo Additional Level Design；Rikri Additional Programming & Level Design；Fancybread / Bekko Additional Level Design；Penny Wong (TypicalKin) Additional Art；wires Additional Programming；页脚 "Beatblock © 2025 BubbleTabby"；社交 Discord / Twitter / Bluesky。

### O7：A 官方 — https://bubbletabby.itch.io/beatblock （官方 itch.io Demo 页）
- 抓取日期：2026-12-16（curl HTTP 200，24,121 字节）
- 关键内容：`<title>Beatblock Demo by BubbleTabby</title>`；"A downloadable game for Windows, macOS, and Linux"；"SPIN TO WIN: Beatblock is a headspinning rhythm game ... hit blocks to the beat as the paddle-wielding Cranky..."；"you can also buy Beatblock's full version on Steam!"；"Early Access includes a whopping 27 songs (with more planned,) costumes, new modes of play, a new note type, and more! This current build acts as a vertical slice demo, so the difficulty gap between levels is significant."；页面仍为 Demo 下载页（未注明移除）。

### O8：A 官方 — https://steamcommunity.com/app/3045200/workshop/ （Steam Workshop 页）
- 抓取日期：2026-12-16（curl HTTP 200，109,148 字节）
- 关键内容：标题 "The Steam Workshop for Beatblock"；页面说明 "**Share and download user-made levels and costumes here!** Content that goes against our UGC Standards is subject to removal."；可见工坊条目示例（页面 "In the past week"）："DM DOKURO - The Devourer Of Gods By Kakadu"、"The Larping Tombstone - "Looping the Rooms (Larping the Rooms)" (Remix) By noobington."、"Temmie Chang, Toby Fox, Camellia - Aimottle's House By ve"、"¿ mili - Compass By K…"；Workshop tabs 包含 Home / Browse / Your Items / Discussions / About Items。

### O9：A 官方 — Steam 商店页 HTML 原文（价格/评测/标签/状态）
- URL：https://store.steampowered.com/app/3045200/Beatblock/?l=english
- 抓取日期：2026-12-16（curl HTTP 200，149,635 字节）
- 关键内容：<title>Save 25% on Beatblock on Steam</title>；Developer BubbleTabby / Publisher SKY HOUR WORKS / Released 15 Dec, 2026；Recent Reviews: Overwhelmingly Positive (111) — 97%；All Reviews: Overwhelmingly Positive (1,489) — 97%；Release Date: 15 Dec, 2026；Popular user-defined tags: Rhythm, Music, Arcade, Level Editor, Tutorial, Difficult, 2D, Pixel Graphics；Steam Workshop + Includes level editor 图标/标签；无 DLC。

---

## 通用社区 / 媒体源（B/C 级，仅作线索，不作官方事实依据）

### B1：B Community — https://steamcommunity.com/app/3045200/reviews/?browsefilter=toprated
- 抓取日期：2026-12-16（curl HTTP 200，页面返回 15,362 字节）
- 关键内容：Steam 用户评测页可访问（客户端渲染，单页正文未直接抓取）；总评数据以 O1/O9 商店页为准（1,489 条 97% 好评）。社区评价可在正文标 [Community]。

### B2：B Community — https://steamcommunity.com/app/3045200/discussions/
- 抓取日期：2026-12-16（curl HTTP 200，13,351 字节）
- 关键内容：Beatblock General Discussions 页面存在；主题列表为 JS 渲染未直接获取；官方公告提到反馈渠道为 Steam 论坛讨论串与 Discord。

### B3：B Community — Steam 官方讨论区/RSS 外的第三方聚合（未直接抓取）
- 抓取日期：2026-12-16（WebSearch 结果，仅索引）
- 关键内容：PC Gamer 评语 "Delightfully brutal"；SteamDB 记录 Early Access 约 2025-09-26；AUTOMATON 2025-09-02 / 2025-10-06 报道；社区对难度、侧键操作、判定与校准的抱怨。**不作官方事实依据**，正文如引用须标 Community/Media。

### C1：C Media — 第三方媒体/数据库索引（WebSearch 2026-12-16）
- URL：https://automaton-media.com/articles/newsjp/beatblock-20250902-356053/ ；https://steamdb.info/app/3045200/
- 抓取日期：2026-12-16（WebSearch 摘要）
- 关键内容：Early Access 2025-09-26 上线；EA 首发 27 首歌，计划正式版 45+；官方 X 路线图；PC Gamer "Delightfully brutal"。仅在正文明确标注第三方口径，官方未直接抓到 EA 首发日期公告。

---

## 分页素材（按关键词）

## release-date-platforms

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=3045200&l=english&cc=us （+ 商店页 https://store.steampowered.com/app/3045200/Beatblock/）
- 抓取日期：2026-12-16
- 关键内容：名称 Beatblock；开发商 BubbleTabby；发行商 SKY HOUR WORKS；release_date "15 Dec, 2026"；US $14.99 → 25% $11.24；CN ¥58.00 → ¥43.50；platforms windows+mac+linux 全 true；语言 English*（full audio support）；categories 详见 O1；成就 41；评测 1,489 条 97% Overwhelmingly Positive；最低配置三平台；Steam Deck Playable；无 DLC；支持邮箱 beatblockgame@gmail.com。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：2026-11-16 公告正式版 12 月 15 日；2026-12-15 全量发布公告（2.0，新增 7 首、20 costumes、10 marathons、8 achievements、Cafe）；1.9.2 庆祝 EA 一周年。

### 来源 3：A 官方 — https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3045200
- 抓取日期：2026-12-16
- 关键内容：resolved_category 2 (Playable)，界面文字不可读提示，默认手柄配置可用。

### 来源 4：A 官方 — https://bubbletabby.com/ 与 https://bubbletabby.itch.io/beatblock
- 抓取日期：2026-12-16
- 关键内容：官网只提供 Steam / itch.io 两个入口；itch.io 为 Beatblock Demo（Windows/macOS/Linux）。

---

## beginner-guide

### 来源 1：A 官方 — https://store.steampowered.com/app/3045200/Beatblock/
- 抓取日期：2026-12-16
- 关键内容："hit blocks to the beat as the paddle-wielding Cranky. The song revolves around you"；Atom Map 从 Intro 开始、四种 block types、Fusion 关卡组合 block types、Marathon 连续曲目、level editor、accessibility options；categories 列 Adjustable Difficulty、Mouse Only Option、Full controller support、DualShock/DualSense、Playable without Timed Input、Camera Comfort、Custom Volume Controls。

### 来源 2：A 官方 — https://steamcommunity.com/achievements/3045200
- 抓取日期：2026-12-16
- 关键内容：41 条成就目标（S 评价、P 评价、单 miss、单 barely、ratemod 2.0x、各 atom 完成等）可作为练习目标与曲目/机制线索；18 条 hidden。

### 来源 3：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：1.9.1 将 Challenge atom 改名 Fusion、Extra 改名 Master；2.0 增加 Focus Mode 无障碍选项（取代 Decreased VFX / No VFX）、修复多项操作/命中问题；editor 具备 metronome 等。

### 来源 4：A 官方 — https://bubbletabby.itch.io/beatblock
- 抓取日期：2026-12-16
- 关键内容：demo 描述 "difficulty gap between levels is significant"；demo 为 Early Access vertical slice。

---

## atoms-songs-marathon

### 来源 1：A 官方 — https://store.steampowered.com/app/3045200/Beatblock/
- 抓取日期：2026-12-16
- 关键内容：**40+ songs** in Atom Map；more songs planned；song count nearly doubled through free updates；Fusion levels；Marathon mode；Atom Map/Intro/四种 block types。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：各版本新增曲目与归属（VESSEL COMPLEX→Bounces、lonely→Fusion、Drops→Collab map、Femme Fatale/Take a Number→Mines、:))))→Challenge/Fusion、Heated Battle!→Challenge、Recollection→Collab、Fragmented Existence→Challenge、whats a keygen?→Extra/Master、Move Right Along!→Introduction）；2.0 新增 7 首 + post-game 4 首 + 10 marathons + 可选难度；Cafe / gone fishin' 钓鱼；Tangent 变体。

### 来源 3：A 官方 — https://steamcommunity.com/achievements/3045200
- 抓取日期：2026-12-16
- 关键内容：atom 名称：Introduction、Mines、Sides、Bounces、Inverses、main Atom Map；曲名：Rhythmic Shield、BLOW A FUSE、Destroy, Destroy、BEATROCK (get it?)、ILOVEYOU.vbs、C-ミ B-ミ、Lawrence、Omelette Cafe By Road 38、DAMOCLISM、NISENEN、+ERABY+E CONNEC+10N、Era Chimæra、cloud factory、Novena、Fragmented Existence、what's a keygen?、Heated Battle! ~ Disco Bakery、:))))、Ladybug Castle、Lonely、Through the Minefield、Spin Cycle（news）等。

### 来源 4：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3045200
- 抓取日期：2026-12-16
- 关键内容：各曲/各 atom 相关成就全局解锁率（见 O3 全表）。

---

## achievements-guide

### 来源 1：A 官方 — https://steamcommunity.com/achievements/3045200
- 抓取日期：2026-12-16
- 关键内容：全部 41 条成就名称、描述、hidden 标记（18 hidden / 23 显示）。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3045200
- 抓取日期：2026-12-16
- 关键内容：41 条全局解锁率（最高 30.7% mine_boss_rank，最低 0.0% minefield）。

### 来源 3：A 官方 — https://store.steampowered.com/api/appdetails?appids=3045200&l=english
- 抓取日期：2026-12-16
- 关键内容：achievements.total 41；Steam Achievements 分类；highlighted 列表。

### 来源 4：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：2.0 新增 8 个成就（使总数到 41）；1.9.1 提到成就触发修复。

---

## level-editor-guide

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=3045200&l=english
- 抓取日期：2026-12-16
- 关键内容：categories 含 Includes level editor(17)、Steam Workshop(30)；about：built-in level editor, the same tool our development team uses for the main game's levels；Chart to your favorite songs；robust effects & functions。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：编辑器更新记录（1.4.0 undo/redo & action logging；1.4.1 字符串字段/RTF；1.6.1 Save scores with accessibility settings toggle、3D Camera FOV/mesh cull；1.7.1 arrow keys hold ends、scaleinfluence/rotationinfluence；1.9.1 OutIn ease、vertical text justification、restricted RTF fonts、variant manifest 校验；2.0 reactive events、shape decos、threaded deco loading、single event copy、shader.glsl custom costumes、bbzip import、events copy/paste、metronome、non-Latin 支持、错误显示 beat/angle、dropshadow RTF 等）。

### 来源 3：A 官方 — https://bubbletabby.com/
- 抓取日期：2026-12-16
- 关键内容："Chart your own music with the same level editor the devteam uses"；团队分工含 Level Design / Programming。

### 来源 4：A 官方 — https://steamcommunity.com/app/3045200/workshop/
- 抓取日期：2026-12-16
- 关键内容：Workshop 分享/下载用户自制 levels 与 costumes；说明与 UGC Standards。

---

## workshop-custom-levels

### 来源 1：A 官方 — https://steamcommunity.com/app/3045200/workshop/
- 抓取日期：2026-12-16
- 关键内容："Share and download user-made levels and costumes here!"；工坊条目示例（"DM DOKURO - The Devourer Of Gods By Kakadu" 等，仅作页面可见示例，不作排名）；UGC Standards。

### 来源 2：A 官方 — https://store.steampowered.com/api/appdetails?appids=3045200&l=english
- 抓取日期：2026-12-16
- 关键内容：categories Steam Workshop(30)、Includes level editor(17)；Single-player（无 co-op 说明）。

### 来源 3：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：1.9.1 修复从 Steam 外启动时 Workshop 不一致；2.0 自定义关卡/服装改进；2.0 其他 mentions "Custom Levels and Workshop menus" 性能改进（1.9.0）；官方 Discord 社区入口。

### 来源 4：A 官方 — https://bubbletabby.com/
- 抓取日期：2026-12-16
- 关键内容：官网编辑器介绍 + 官方 Discord 链接（不在官网抓取文本中，公告 O4 给出 Discord 邀请）。

---

## multiplayer-coop

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=3045200&l=english
- 抓取日期：2026-12-16
- 关键内容：categories 仅 Single-player(2)、Steam Achievements、Full controller support、Steam Workshop、Camera Comfort、Custom Volume Controls、Adjustable Difficulty、Mouse Only Option、Playable without Timed Input、DualShock、DualSense、Steam Cloud、Includes level editor、Family Sharing；**无 Multi-player(1)、Co-op(9)、Online Co-op、Shared/Split Screen、Remote Play Together**。

### 来源 2：A 官方 — https://store.steampowered.com/app/3045200/Beatblock/
- 抓取日期：2026-12-16
- 关键内容：商店页标签/描述全部 Single-player；商店页无多人宣传。

### 来源 3：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：GET PRANKED: Novena 是社区分数活动（submit your best score on the above song；co-op score grind 是社区活动口吻），不是实时多人；Boss Rush marathon 可从主菜单进入。

### 来源 4：A 官方 — https://bubbletabby.com/
- 抓取日期：2026-12-16
- 关键内容：官网无多人模式说明；只列单人游戏内容。

---

## demo-free-versions

### 来源 1：A 官方 — https://bubbletabby.itch.io/beatblock
- 抓取日期：2026-12-16
- 关键内容：Beatblock Demo（Windows/macOS/Linux）；Early Access vertical slice；Early Access includes 27 songs；difficulty gap significant；"you can also buy Beatblock's full version on Steam!"。

### 来源 2：A 官方 — https://store.steampowered.com/api/appdetails?appids=3045200&l=english
- 抓取日期：2026-12-16
- 关键内容：is_free false；price $14.99 / -25% $11.24；platforms 仅 Windows/macOS/Linux；无 mobile/browser 平台；movies 含 "Spring 2024 Demo Trailer"。

### 来源 3：A 官方 — https://bubbletabby.com/
- 抓取日期：2026-12-16
- 关键内容：网站只给 Get on Steam / Get on itch.io 两个入口，无 App Store / Google Play / 网页版链接。

### 来源 4：A 官方 — https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3045200
- 抓取日期：2026-12-16
- 关键内容：Steam Deck Playable（resolved_category 2），可便携平台信息。

---

## /tier-list（模板路由页）

### 来源 1：A 官方 — https://steamcommunity.com/achievements/3045200
- 抓取日期：2026-12-16
- 关键内容：各 atom（Introduction / Mines / Sides / Bounces / Inverses / main Atom Map）与单曲 S 评价成就原文。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3045200
- 抓取日期：2026-12-16
- 关键内容：各 atom/单曲成就解锁率（0.0%–30.7%）。

### 来源 3：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3045200&count=20&maxlength=0&format=json
- 抓取日期：2026-12-16
- 关键内容：2.0 将 atom map 拆成多张地图，新增 post-game、Fusion/Collab 曲目、10 个 marathon 可选难度。

### 来源 4：A 官方 — https://store.steampowered.com/app/3045200/Beatblock/
- 抓取日期：2026-12-16
- 关键内容：Fusion levels、Marathon mode、Adjustable Difficulty、40+ songs。

---

## 事实缺口清单（[Unconfirmed]，写稿不得编造）

1. **Early Access 开始日期**：官方 News count=20 最早只到 2026-03-22；第三方记录 2025-09-26，官方页面只确认 "Just Released from Early Access!" 与 1.9.2 公告「1 year of Early Access」。正文若写 EA 起始日期标 [Unconfirmed]/第三方。
2. **默认键位/手柄映射**：Steam API 只列 Full controller support、Mouse Only Option、DualShock/DualSense、Playable without Timed Input；具体键位与手柄映射官方未公布 [Unconfirmed]。
3. **官方完整曲目清单/精确曲目总数**：Steam 只给 "40+ songs"；新闻与成就只覆盖部分曲名；精确总数与逐曲难度星级 [Unconfirmed]。
4. **Steam Deck 文字提示细节**：兼容报告 resolved_category 2 (Playable) 且列出 Interface text is not legible；具体字号/可读性问题细节未在页面展开。
5. **手机（iOS/Android）/浏览器/主机版**：官网与 Steam 均无 listing → 无官方版本 [Unconfirmed]；词表 browser/unblocked/mobile/scratch/playdate 等不属本作 Steam 版。
6. **Steam 商店当前是否仍提供独立 Demo**：appdetails 有 "Spring 2024 Demo Trailer"，但未列 demo appid； itch.io Demo 页仍存在；Steam demo 当前可下状态 [Unconfirmed]。
7. **Workshop 自定义关卡手动安装路径/文件夹位置**：官方 API/新闻未给具体目录；只确认有 Workshop 订阅机制；文件夹位置 [Unconfirmed]。
8. **「最佳自定义关卡/地图」官方排名**：不存在；不得编造榜单。
9. **DLC / OST 上架**：商店页无 DLC 列项；OST 未见独立商品 [Unconfirmed]。
10. **主线/100% 时长**：官方未公布 [Unconfirmed]。
11. **本地化是否已正式上线**：2.0 公告写简中/繁中/韩/日文在 beta-public 分支测试，Steam `supported_languages` 仍只列 English → 写「截至 2026-12-16 官方 listing 仅英文，本地化在 beta 测试」。
12. **全部 47/46 个成就？** 以 API/成就页 41 为准（2.0 公告 Added 8 new achievements，与 41 一致）。
13. **Cranky 的背景/角色设定**：官方只说 "paddle-wielding Cranky"、可解锁 costumes；无更多剧情设定 → 不编造。
14. **Cafe / gone fishin' 具体玩法细节**：官方公告只说在 Orchid Lake 湖畔咖啡馆聊天、钓鱼、catch 40 fish 成就；具体入口/鱼种/奖励未公布 [Unconfirmed]。
15. **游戏引擎**：`beatblock game engine` 词条无官方说明（官网/Steam 未写引擎）→ 不写具体引擎或标 [Unconfirmed]。
