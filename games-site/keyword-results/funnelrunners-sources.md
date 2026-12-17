# FUNNEL RUNNERS — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-18**（除另注）。层级：**A 官方** / **B 社区** / **C 媒体**。
> 对应矩阵：`keyword-results/funnelrunners-matrix.md`（8 篇 P0 + `/tier-list` + `/faq`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 口径说明：Steam appdetails API 以 `cc=us&l=english` 抓美元价；评测取商店页 HTML 2026-12-18（商店页显示 English Reviews 2,719 条与 Recent Reviews 320 条，appdetails `recommendations.total` 3,689 为 API 返回总数，两者口径不同，正文分列不混用）。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 + appdetails API + 商店页 HTML
- URL：https://store.steampowered.com/app/3712080/Funnel_Runners/ ；https://store.steampowered.com/api/appdetails?appids=3712080&cc=us&l=english ；https://store.steampowered.com/app/3712080/?cc=us&l=english
- 抓取日期：2026-12-18（curl exit 0，HTTP 200；API `success:true`）
- 关键内容（原样摘录/字段）：
  - `name`: **Funnel Runners**；`steam_appid`: **3712080**；`type`: game；`is_free`: false；`controller_support`: **full**；`required_age`: 0；`content_descriptors`: `{"ids":[],"notes":null}`。
  - `developers`: ["**Supernova Studios LLC**"]；`publishers`: ["**Supernova Studios LLC**"]（自研自发）。
  - `release_date`: `{"coming_soon": false, "date": "Jul 16, 2026"}`；商店页 "Release Date: Jul 16, 2026"；商店页标 **Early Access**（genres 含 Early Access）。
  - `short_description`: "Trapped in a doomed city, you and up to 7 friends must scavenge parts, fix your van, and escape the brutal tornado that approaches. A first-person co-op survival game with escalating disasters and total environmental destruction."
  - `price_overview`（US）：currency USD，initial **1499**（$14.99），final **899**（$8.99），discount_percent **40**，initial_formatted "$14.99"，final_formatted "$8.99"；商店页："SPECIAL PROMOTION! Offer ends January 4 -40% $14.99 $8.99"。
  - `platforms`: `{"windows":true,"mac":false,"linux":false}` → 仅 Windows。
  - `genres`（完整）：Action、Indie、Simulation、Early Access。
  - `categories`（完整）：Single-player(2)、Multi-player(1)、Co-op(9)、Online Co-op(38)、Steam Achievements(22)、Full controller support(28)、Steam Cloud(23)、Stats(15)、Family Sharing(62)。**无 Local Co-op / Shared/Split Screen / Steam Workshop / Remote Play Together / PvP**。
  - 商店页 popular user-defined tags：**Survival Horror, Exploration, Nature, Survival, Physics, First-Person, Action-Adventure, Psychological Horror, Procedural Generation, Action, Simulation, Realistic, Atmospheric, 1990's, Co-op, Multiplayer, Destruction, Online Co-Op, Singleplayer, Early Access**。
  - `supported_languages`: **English, French, German, Spanish - Spain, Simplified Chinese, Korean, Spanish - Latin America, Japanese, Polish, Portuguese - Brazil, Russian, Turkish**（12 种）。
  - `achievements.total`: **53**；`highlighted` 含 Mary Poppins、Bullseye、Electric Friendship、Benjamin who?、Tire-d、Dead? Me? 等。
  - `recommendations.total`: **3,689**。商店页 HTML：Recent Reviews **Very Positive**（320 条，92% 为好评）；English Reviews **Very Positive**（**2,719** 条，81% 为好评，`aggregateRating` reviewCount 2719）。注意：商店页在英文界面显示的是 English Reviews 口径，appdetails 的 3,689 是 API 返回总数，正文分开写、不混算百分比。
  - `pc_requirements.minimum`：64-bit；OS **Windows 10 x64 / Windows 11 x64**；Processor **Intel Core i5-10400F / AMD Ryzen 5 3600X**；Memory **16 GB RAM**；Graphics **Nvidia GeForce GTX 1070 8GB / AMD Radeon RX 580 8GB**；Network **Broadband Internet connection**；Storage **10 GB available space**；Additional Notes **Graphics Preset: Favor Performance / Resolution 1080p**。
  - `pc_requirements.recommended`：OS **Windows 10 x64 / Windows 11 x64**；Processor **Intel Core i7-11700 / AMD Ryzen 7 5800X**；Memory **32 GB RAM**；Graphics **Nvidia GeForce RTX 3070 Ti / Nvidia GeForce RTX 4070 / AMD Radeon RX 6800 XT**；Network **Broadband Internet connection**；Storage **20 GB available space**；Additional Notes **Graphics Preset: Favor Visuals / Resolution: 1440p**。
  - `mac_requirements` / `linux_requirements` 为空。`demos` 字段不存在；`dlc` 字段不存在。
  - `website`: **https://game.supernovastudios.com/funnelrunners/**。
  - `movies`: 含 "Funnel Runners - The Great Plains Trailer"、"Funnel Runners - Gameplay Trailer" 等；`screenshots` 多张（官方）。
  - 商店页 "What the developers have to say"（Early Access 问答原话要点）：
    - Why Early Access：「Funnel Runners is done and fully playable right now... We built a storm sandbox that can grow for years. New regions, new weather events, new hazards, new mission types, deeper progression.」
    - Early Access 时长：「**Approximately 1 year.**」
    - 完整版差异：「current roadmap includes plans to introduce **3 to 4 distinct new biomes**, with environments like **The Great Plains**, **The High Sierras**, and **The Desert** currently in the works, all with new weather events. Additionally, we are also exploring new game modes... looking into the development of new gadgets and quests...」
    - 当前 EA 状态（商店页原文）：「fully playable with **1 biome (American Suburbs) with 3 map variations** that randomly select. We have **15 different weather variations**, **6 health/stamina items** and **6 different parts to repair the van** and **6 gadgets**, all RNG on what variation of items to repair on the van, what weather you get and what the map layout is.」（注：这段文字早于 2026-10-26 Great Plains 更新；#014 后新增了第二个生态区与更多道具，正文注明时点）
    - 价格承诺：「Your initial purchase includes all future content updates all the way through our official 1.0 launch, and there will be **absolutely no paid DLC during the Early Access period**. When we eventually transition to the full 1.0 release, the base price will increase...」
    - 社区参与：Discord、Steam discussions、closed beta group、streams/videos。
  - `About the Game` 要点：你在 **APEX Storm Monitoring Services** 的首次外勤；高优先级 **F5 tornado** 逼近；你与最多 7 位朋友（**team up with 7 other players or tackle it solo**）收集数据、搜刮信息并生存；龙卷风与风暴随机生成、随时间增强、摧毁整张地图；建筑逐块坍塌，被毁区域的物品消失；第一人称写实画面；搜刮 vehicle parts、fuel、tools 修 van；每次游玩环境/天气/物品/车辆问题随机。

### O2：A 官方 — Steam News API / Steam 公告 RSS（54 条，2026-03-02 → 2026-12-03）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3712080&count=100&maxlength=0&format=json （另 https://store.steampowered.com/feeds/news/app/3712080/?cc=US&l=english 返回最新 10 条）
- 抓取日期：2026-12-18（curl HTTP 200；`count: 54`，全部 feedname=`steam_community_announcements`）
- 关键内容（标题 + UTC 日期 + 要点）：
  - 2026-03-02 Devlog #000 - The Progress so Far：~20 分钟搜刮/修 van/逃离 F5；1–8 人；当时已有 Tornados、**12 weather patterns**（Rain / Hail / Acid / Lightning，各 light/medium/heavy）、自研 destruction system、20+ tools and gadgets、semi-procedural maps、proximity voice chat、repair system with QTEs、obstacles（flaming trees/trash、power cables in the ground）、times of day；待做 Inventory、Leveling Up、+30 Achievements、Controller Support。
  - 2026-03-05 Devlog #001 - Tornados and Destruction：龙卷风可 small F1 到 F5；生成 area of effect、max wind speed、path（可偏离）；每个物体有 resistance threshold；自研 destruction 系统 + 100+ 结构件与其破损形态。
  - 2026-03-11 Devlog #002 - Repair Systems and Tools：van 会出现 flat tires、blown fuses、empty fuel、low oil 等；每种问题需要特定工具；换轮胎需要 **Scissor jack + toolbox + new tire**；工具带回 van 后还要过 minigames；物品分 4 类：**Tools**（Tires、Fuses、Battery、Scissor Jack 等）、**Gadgets**（Umbrella、Crowbar、Defibrillator 等）、**Consumables**（Health Pills、Bandages、Granola Bar、Energy Drink 等）、**Collectables**（Newspaper、Secret Documents、VHS Tapes 等）。
  - 2026-03-17 Devlog #003 – Exploring the Van Systems：van 内分 3 类——**Problems**（Blown Fuses、Dead Battery、Flat Tires 等，一个问题可能连带其他系统，如电池没电则车内电子设备不可用）、**Useful Stuff**（TV、radar、surveillance monitors、toolboard、vending machine 等；radar 预测天气并追踪队友，含生死状态）、**Extras**（darts、whiteboard 可画、locker）。
  - 2026-03-19 Devlog #004 - Biomes and Maps Mechanics：地图生成 = base layout（街道与可能的 area slots）→ area generation（house/park/gas station 等随机）→ 每个 area ≥20 possible item spawn points，整图 **200+ possible spawn locations**；首发 biome **American Suburbs**（classic suburban houses、parks、gas stations 等；多种风暴与龙卷风尺寸）；当时计划的未来 biome 举例 The Old West（sandstorms、tumbleweeds）、The Snowy Retreat、The Midwest Farm（后续被 EA 商店页的 current roadmap 更新为 High Sierras / The Desert 等）。
  - 2026-03-31 Devlog #005 - Obstacles and Hazards：障碍来自天气+破坏系统；Fallen Power Lines（强风刮倒，走过去触电）、Fire（闪电引燃，贴近着火，可传染队友）、Destruction Itself（坍塌/碎片/进入半塌房屋）；燃烧或触电状态可传给靠近的朋友。
  - 2026-04-14 Devlog #006 - Lobbies, Solo, and Multiplayer：**1 to 8 players**，需装游戏+联网；单人 vs 多人自动平衡：van 问题数量（单人较少叠加）、地图 spawns/events（大队压力更大），**地图大小所有人相同**；公开大厅列表可全世界加入（ping 取决于房主位置）；可开 public 或 private，房主可踢人；创建大厅后可选 **map selection、time of day selection、voice chat options** 等。
  - 2026-05-15 Devlog #007 - Communication Systems：proximity chat（距离外听不到，但尖叫会被传得更远更响）；**Walkie Talkie** 常驻，拿着交互后语音传给所有开着的对讲机；**Broadcast Radio** 把声音经 van 顶喇叭播报全图；可在暂停菜单或 van 内 TV 静音/调个人音量/静音自己。
  - 2026-07-12 Devlog #008 - Moodlets System：Moodlets 图标表示角色状态，分 Temporary（滑条计时）与 Timeless；负面：**Injured**（生命 <70%，减速直到回到阈值以上）、**Very Injured**（<30%，大幅减速）、**Heavy Load**（搬重物减速）、**Electrified**（闪电/除颤器/带电电线，持续掉血）、**Drenched**（无保护淋雨，减速并增加电伤，进遮蔽才消失）、**Burning**（着火持续掉血）、**Acid/Hail Warning**（直接暴露在酸雨或冰雹中，无保护会受伤）；正面：**Bandaged**、**Medicated**（医疗箱或药片）、**Full**（食物）、**Energy Frenzy**（能量饮料，移动加速）；战术/掩蔽：**Solid Stance**（蹲伏更重、更抗被风卷走）、**Umbrella Cover**（自己撑伞或靠近撑伞队友，完全免疫雨/酸雨/冰雹）、**Fireproof**（消防员皮肤减火伤）、**Lightning Protection**（雷暴时手持 portable conductor，保护自己与附近队友）。
  - 2026-07-16 **Funnel Runners is OUT NOW!**：官方宣布进入 Early Access。
  - 2026-07-16 Patch Notes - 0.34.16（首日补丁）：加入 Safe Mode（禁用 global illumination 等不稳定设置）；修复若干崩溃。
  - 2026-07-17 0.34.19：加入大厅名称脏话过滤并道歉；加强酸雨削弱；麦克风活动指示；修复龙卷风崩溃。
  - 2026-07-18 0.34.23：削弱 Training/Normal 酸雨概率；伞占用物品栏缩小；降低解锁 Umbrella 的 Vending Machine 等级；增大离开伞保护区的宽限时间；举报不良行为。
  - 2026-07-20 0.34.28：全球大厅搜索范围增大；**Steam 大厅列表硬上限 50 active lobbies**，看不到朋友大厅时用 direct Steam Invites；Training Mode 移除 Acid Rain。
  - 2026-07-20 **We are 100K Runners!**：官方称 **100,000 copies sold**。
  - 2026-07-21 0.35.4：Push to Talk 选项（默认键位 **V / Left Shoulder**）；自动 Unstuck；Color Vision Filters；Mouse Smoothing；Whiteboard Private Mode；Mouse Buttons 重新绑定；改进多个成就触发（Scavenger、Up Here、Mary Poppins、Electrified、Protocol Nerd）；Vending Machine 伞解锁等级调整。
  - 2026-07-24 **We are 200K Runners!**：官方称首周 200K Runners。
  - 2026-07-27 0.35.15：Voice Chat Region 选择与自动区域；Gazebo 避难点；移除 Exclusive Fullscreen（临时）。
  - 2026-08-03 Devlog #009 - Player Statistics：Steam Cloud 同步的 Locker 统计项列表（Game Time、Storms Experienced、Escaped the Storm、Lost in the Storm、Fastest Escape、Field Incidents、Field Recoveries Performed、Tornado Encounters、Time Spent on Fire/Acid/Hail、Repair Minigames Succeeded/Failed、Items Collected、Tokens Collected & Spent、Collectables Recovered、Distance Walked、Doors Unbarred、Hit by Lightning、Shocked by Live Wire、Fell into Manholes、Bulls Eye & Dart Hits 等）；初始值从零开始，之前进度不计。
  - 2026-08-06 Patch Notes 0.36.10：新任务 **Field Survey**（telemetry stands 取回天气数据）；Crowbar 可拆木栅栏；头盔灯（队友远距离可辨认；玩家死亡自动变红）；死亡画面显示 exact Cause of Death；The First Ember Uniform 获得 Strength 效果（穿它时重物不再减速）；Locker 深度统计追踪。
  - 2026-08-06 HOTFIX 0.36.11：修复首次启动黑屏。
  - 2026-08-13 Patch Notes #008 - New Areas and QOL Updates：**Grocery Store** 与 **Sheriff Station** 加入 American Suburbs 生成池（不是新地图）；Newspaper 可打人并触发 **Papercut Moodlet**；Spectate/Monitor 显示 Health & Stamina、Task List、F5 Threat Level、Compass、Coordinates；新增金属弯折声等。
  - 2026-08-20 Patch Notes #009：**Protocol Nerd** 改为读完 tutorial poster 全部训练信息即可（#009 起无需对局内触发）；Crowbar 拆栅栏更快；伞/便携导体防护不再卡住；更新成就触发。
  - 2026-08-21 Devlog #010 - In-Game Localization：规划 10 月本地化更新（首批 10 种新语言 + server browser Language Filter）。
  - 2026-08-27 Patch Notes #010 - New Minigames and Van Problems：新增 **Lack of Brake Fluid** 与 **Broken Spark Plugs**（用 toolbox 拆旧火花塞、找新火花塞换上）；5 个重做/新增小游戏：**Reaction**（按多颗螺丝）、**Aim**（水平时机条，多用于加液体）、**Effort**（连按，用于卡住的门/爬出 sewage pits，**可在设置里禁用并退回经典 QTE**）、**Logic**（旋转拼板连通两端）、**Match**（按压力下按颜色匹配图案）；Interface Bindings 可重绑小游戏按键。
  - 2026-09-03 HOTFIX #010.1；2026-09-10 Patch Notes #011 - Cutscenes & Emote Wheel：开场与成功逃离过场动画、**Emote Wheel（按 B 打开）**；单机可完全离线游玩（"the game can now be played completely offline, without an internet connection, of course, alone"），离线显示名 "APEX Employee #0000 (you)"。
  - 2026-09-14 HOTFIX #011.1；2026-09-17 PATCH NOTES #012 - Network Stability & Bug Fixes：VAN Speaker Volume；禁止中途加入对局（guard）；**Final Tornado sweep timer fail-safe**；自动重连 Steam 并退出 Offline Mode 无需重启；语音初始化/玩家计数/隐私显示修复；修复超过 8 人进同一大厅；**lockout 于 8 人上限**；修复持导体被雷击却没给 "Benjamin, Who?" 成就（若导体被击毁）。
  - 2026-09-21 HOTFIX #0.12.1：客户端在转图时房主离开不再无限加载；修复被误判 ban；过场动画锁定时陷阱不触发；可跳过终局过场。
  - 2026-09-24 PATCH NOTES #013 - Session Codes & Quality of Life：**Session Code**（Session Info 界面查看/复制）+ **Join Session** 输入框直接凭码加入；Invite Only 大厅支持 Steam Presence "Join Game"；门交互选项；教程字幕；Doppler Radar 改进；Shock/低耐力音效修复；修复被踢玩家终局后回大厅可再加入；修复误报通用错误改为 "Match Full"/"Session Destroyed"。
  - 2026-09-29 DEVLOG#011 - The Great Plains: This October!：新生态区灵感来自 Oklahoma/Kansas 等平原；全新龙卷风变体；**3 new map layout variations**；新环境危险（mud pools、live electric fences、rakes）；新区域/档案/成就；新 APEX 制服；新 quests/consumables/gadgets；新 van malfunctions；暗示 cows。
  - 2026-10-01 HOTFIX #0.13.1：宣布 **Great Plains Biome Update 于 October 26th 上线**；修复若干崩溃；已进 van 的玩家在逃离启动后不再被龙卷风拉出。
  - 2026-10-26 PATCH NOTES #014 - Great Plains & Content Update：**The Great Plains Biome 正式上线**（launch with 2 procedural map variations，第 3 个在路上）；4 个新 research quests：**Balloon Problem**（launch weather balloons）、**Tornado Reading**（deploy telemetry sensor arrays into active tornadoes）、**Weather Observing**（设 P.A.N.I.C. Observation Stations 记录气压）、**Photographic Evidence**（照片）；2 个新龙卷风：**Multi-Vortex Tornadoes**（"Dead Man Walking"，子涡旋绕主漏斗）与 **Fire Tornadoes**（吸火焰、移动显著更快、点燃沿途）；新陷阱：**Mud Pools**、**Rakes**、**Flammable Crop Fields & Fallen Transmission Lines**；2 套新制服：**The Electrical**（防高压电）、**The Gearhead**（修车更快）；给旧皮肤补 moodlets：**Agile**（Field Operative）、**Deputized**（Sheriff）、**Lifesaver**（Life Line）；3 个新 van 故障：**Broken Satellite**（Doppler Radar 与车内监视器失效）、**Broken Outriggers**（液压软管损坏，稳定支腿无法固定车体）、**Broken Door Controls**（门机构需修）；**9 New Utility Items**；**+15 New Steam Achievements**；**30 New Lore Archives**。
  - 2026-10-26 HOTFIX #0.14.1：修若干崩溃；移除 American Suburbs 内 Rubber Boots 刷新（"keeping them focused where you need them most"）；移除 2 个到不了的 Balloon Problem / Field Survey 任务点。
  - 2026-10-29 PATCH NOTES #015 - Quality of Life & Bug Fixes：Van Schematic 里新增 **Item Catalog** tab（可查所有物品用途、尺寸、价格）；Mission Board 显示所需物品线框；Tornado Reading 任务改造成类似 Weather Observing 的中间阶段；Telemetry Sensor 投掷动作由 5.0s 降到 2.5s；支持鼠标滚轮上下绑定；"Catch all of them" 专用图标；"Leave City" → **"Leave Area"**；着色器预编译大改；多个龙卷风/物理/UI 修复。
  - 2026-11-05 PATCH NOTES #016 - New Map Layout & Tornado Balancing：**Great Plains 第三个 map variation 上线**；龙卷风生成/移动逻辑更新（各局数量更均匀、玩家数量影响更合理、防止同一位置连刷 "spawn camping"、修 Multi-Vortex 妨碍其他龙卷风生成、简单/普通难度下方向变化略降、减少 "following"）；**自动键盘布局检测**（WASD → ZQSD）；One-Way Keybind Mirroring；锁定制服可预览；Van Horn 音效；Ragdoll Camera Guard；**sprinting 耐力耗尽后回到 15% 自动恢复冲刺**；减少房屋结构破坏坠落伤害；若干过场/网络/UI 修复。
  - 2026-11-12 PATCH NOTES #017 - Localization is Live!：**12 种语言**启用（English、Russian、Portuguese (Brazil)、German、Japanese、Spanish (Spain / Latin America)、Chinese (Simplified)、Turkish、French、Polish、Korean；商店 supported_languages 列 12 种含 English）；**Experimental Lumen GI** 在正式构建可选；各房型**可破坏窗玻璃**；Lobby 显示 Inventory（不含 Walkie-Talkie）；Fodax Camera 加 Displays Coordinates；**Aim Assist 默认降到 50% 强度 / 75% 范围**，在交互禁用、Fodax 界面、瞄准或蓄力投掷时禁用；Voice Chat 重连间隔 10s 起、每次递增至 120s（原 30s 放弃）；AMD FSR 4.1.1 → 4.1.2；音效/物理/UI 大量修复；修 Granola Bar 意外隐藏 +15% stamina regen；Known issues：性能/卡顿、成就触发不稳、卡物体、新生态区掉出地图、bug report browser 与邀请朋友同时打开异常。
  - 2026-11-16 **We are 500K Runners!**：官方称达到 500K Runners；承诺持续更新到官方 1.0。
  - 2026-11-19 PATCH NOTE #018 - Bunker Keys, Fire Rework and more：**Slot Machine** 装在 van 上（vending machine 上方），用 **Apex Tokens** 试手气；**Universal Item Throwing**（所有物品可扔，距离按重量）；**Fire Rework**（靠近火先累积热量再着火）；**Reconnect Feature**（experimental，掉线可重连回进行中的对局）；**Security Card** 加入地图物品刷新（两个 biome），可解锁地图 **Bunker**、给 lore 上下文；主菜单加 **Play Solo** 按钮；AMD Anti-Lag 2；实验性 Distance Field Quality 设置；Fodax Camera Show Coordinates 开关；修若干 moodlet 叠层/治疗物品/火花塞/幽灵物品等 bug。
  - 2026-11-24 The Steam Awards Nominations are live!：请玩家提名 "Better With Friends"；11-23 至 11-30 提名，12-17 开始投票。
  - 2026-11-26 PATCH NOTES #019 - Doppler Radar Update & New Buildings!：Great Plains 随机池加 **2 new barns + 2 new houses**；American Suburbs 开放 **Park Lake**（含可破坏 Gazebo、water footsteps）；**Doppler Radar UI 升级**（彩色事件日志、坐标 ping、光标 tooltip、玩家编号 tooltip、高亮网格边）；Bunker 加 Audio Volumes 与梯子脚步声；新死亡原因 "Bludgeoned by an Associate"（newspaper 击杀）；P.A.N.I.C. Stations 在终局龙卷风到达后快速采数据；Drive-In Cinema 的电影屏幕/售票亭需更强风才毁；语音自动回退区域；修复 FSR Frame Gen / AMD Anti-Lag 2 崩溃；Photographic Evidence 阈值（龙卷风中心需占照片高度 ≥40%，其他目标需占宽或高 ≥10%）；修复启动过场期间天气/火/雷伤。
  - 2026-11-27 HOTFIX #0.19.1：修多普勒雷达不显示龙卷风/玩家/van、修理状态 desync 等。
  - 2026-12-03 **PATCH NOTES #020 - Acid Rework & Glowsticks**（最新）：**Acid Rain 重做**（受污染累积 radiation，过阈值感染并每次锁掉一部分最大 Health/Stamina，需 **Iodine Pills** 解除并恢复）；**Hail** 视觉升级（伤害行为不变）；**Glowsticks** 可投掷，每人每局 **100 根**，用来标记路线/建筑/危险；Bunker 内新增 **End-Game Bunker Fire** 危险（防无限蹲地下）；新死亡原因（"Lack of strategic positioning from a colleague"、"Rapid Unscheduled Vehicle Disassembly"、"Company Equipment Malfunction"）；观战/监控 1–8 快捷键切玩家镜头；Item Catalog 加 Security Card；新音效；Known issues（性能/卡顿、部分物体卡人、客户端过场中 van 穿模、过场 desync、Slot Machine 在终局过场仅客户端可见、带电电线音效缺失）。
  - 其余短公告：2026-03-02 Join Our Discord Community!；2026-03-08 10K Wishlists；2026-03-13 30K Wishlists；2026-03-14 We Got Featured on IGN!；2026-03-27 Cinematic Trailer；2026-04-03 100K Wishlists；2026-06-10 **Release Date & Price Revealed!**（JULY 16th；base price **$14.99**；~20 分钟一局）；2026-06-29 200K Wishlists。

### O3：A 官方 — Steam 成就页（53 条，名称 + 官方描述 + hidden）
- URL：https://steamcommunity.com/achievements/3712080/ （旧路径 https://steamcommunity.com/stats/3712080/achievements 也可访问，WebFetch 可见 26 条排行版）
- 抓取日期：2026-12-18（curl --compressed HTTP 200，页面内嵌 `achievements` JSON，53 条）
- 关键内容：完整 53 条 `api_name` / `name` / `description` / `hidden` 原文（写入 `achievements-guide` 表格）。**6 条 hidden=true**：The Imposter（Incapacitate a crewmate with a crowbar.）、Employee of the Month（Complete a match without taking any damage.）、Hazard Duty（Get caught up in a tornado while on top of the van.）、Turtle Ninja（Fall into manholes 25 times.）、We Got Cows!（Witness a cow get caught up in a tornado.）、The Witch is Dead!（Find the easter egg from Dorothy.）。其他代表条目：High Up、First Day Star、Not This Time、First Escape!、First Day Fail、Dead? Me?、Electrified、Little Treat、Walker I–III、Bullseye、On Fire、Electric Friendship、Scavenger I–III、Big Spender I–III、Mary Poppins、Porcupine、Worst Mechanic、Tire-d、Historian I–III、Up Here!、Tranquilizer、Lone Wolf、The Suck Zone、Memories to Remember、Benjamin who?、Just Drive!、Protocol Nerd、Energy Drunk、Designated Driver、That Will Leave a Mark、That Was Embarrassing、Friends 4ever、Mud Bath、1000 Paper Cuts、Storm Chaser、It's All Gravy、Catch All of Them、Dorothy Is Flying、Movie Date 等。

### O4：A 官方 — Steam 全局成就百分比 API
- URL：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3712080
- 抓取日期：2026-12-18（curl HTTP 200，`achievementpercentages.achievements` 53 条）
- 关键内容（示例，全部 53 条写进 `achievements-guide` 表）：High Up 91.0、First Day Star 87.8、Not This Time 87.6、First Escape! 82.6、First Day Fail 78.8、Dead? Me? 48.7、Electrified 43.7、Little Treat 43.3、Walker I 40.6、Bullseye 39.5、On Fire 37.6、Electric Friendship 23.2、Big Spender I 22.5、Scavenger I 22.5、Mary Poppins 20.9、Porcupine 18.8、Worst Mechanic 17.6、Tire-d 14.7、Historian I 14.4、Up Here! 12.3、Tranquilizer 11.1、Lone Wolf 10.8、The Suck Zone 10.4、Memories to Remember 8.4、Big Spender II 6.6、Walker II 5.8、Scavenger II 5.7、Benjamin who? 5.1、Just Drive! 4.8、Employee of the Month 4.1、Energy Drunk 3.7、Protocol Nerd 3.4、Big Spender III 3.4、Designated Driver 3.1、We Got Cows! 2.9、Scavenger III 2.1、Historian II 2.0、Walker III 1.9、That Will Leave a Mark 1.4、Movie Date 1.2、That Was Embarrassing 1.1、The Witch is Dead! 1.0、Friends 4ever 1.0、Historian III 0.8、The Imposter 0.7、Catch All of Them 0.6、Storm Chaser 0.6、Hazard Duty 0.3、1000 Paper Cuts 0.2、Mud Bath 0.2、Dorothy Is Flying 0.1、Turtle Ninja 0.1、It's All Gravy 0.1。

### O5：A 官方 — Steam Deck 兼容性报告 API
- URL：https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3712080
- 抓取日期：2026-12-18（curl HTTP 200，`success:1`）
- 关键内容：`resolved_category: 1`（**Unsupported**）；`resolved_items: [{"display_type":2,"loc_token":"#SteamDeckVerified_TestResult_UnsupportedGraphicsPerformance"}]`；`steamos_resolved_category: 2`（`#SteamOS_TestResult_GameStartupFunctional`、`#SteamOS_TestResult_ExternalControllersNotSupportedPrimaryPlayer`）；`machine_resolved_category: 2`（controller glyphs do not match device；default controller config fully functional；default configuration is performant）；`frame_resolved_category: null`。

### O6：A 官方 — 官方游戏页（Supernova Studios）
- URL：https://game.supernovastudios.com/funnelrunners/ （Steam appdetails `website` 字段）
- 抓取日期：2026-12-18（WebFetch）
- 关键内容：描述暴力风暴与增长中的龙卷风吞噬城市，建筑实时坍塌，搜刮、适应、合作逃离；标语 "Race the tornado" / "Survive the collapse"；**solo or team with up to 7 other players (8 total)**；每次运行不同；搜刮 fuel、tools、critical parts 修 van；Studio: **Supernova Studios**；社交链接 Instagram、TikTok、YouTube、X；只有 Steam wishlist 入口，未列主机/移动平台。

### O7：A 官方 — Steam 商店 "What the developers have to say"（并入 O1 商店 HTML）
- URL：https://store.steampowered.com/app/3712080/?cc=us&l=english
- 抓取日期：2026-12-18
- 关键内容：EA 问答原文（Approximately 1 year；3–4 new biomes 含 The Great Plains / The High Sierras / The Desert；1.0 涨价；EA 期间无付费 DLC；当前内容描述见 O1）。

---

## 社区源（B 级，仅作交叉参考/社区背景，不作为与官方冲突时的依据）

### B1：B 社区 — funnelrunners.co（独立社区攻略站，SERP 中唯一专属 hub）
- URL：https://funnelrunners.co/ ；https://funnelrunners.co/wiki ；https://funnelrunners.co/guides/beginners-guide ；https://funnelrunners.co/guides/how-to-repair-the-van ；https://funnelrunners.co/guides/how-to-survive-tornadoes ；https://funnelrunners.co/known-issues ；https://funnelrunners.co/llms.txt
- 抓取日期：2026-12-18（curl HTTP 200；WebFetch）
- 关键内容：自称独立 Funnel Runners guide/wiki/update tracker，声明与 Supernova Studios LLC、Valve 无关；首页快照写 Status Early Access / Platform PC via Steam / Players 1–8 co-op / Developer Supernova Studios / Last verified July 18, 2026；核心循环 Scavenge → Repair → Survive → Escape；攻略页把版本标为 0.34.16（2026-07-18 首发补丁版本，**早于**后续 10–12 月大更新）；`/known-issues` 列 AMD GPU crash（Global Illumination）、Voice Chat 不稳、返回主菜单无限加载三项「2026-07-18」旧问题，官方补丁 #014/#015/#017/#019/#020 已处理其中多项；正文仅引用其作为社区入口，不把它的旧版本号当现行版本；其内容不被当作事实来源，与官方冲突时以 O1/O2 为准。

### B2：B 社区 — ninewiki 成就攻略
- URL：https://ninewiki.com/guide/funnel-runners-achievements-and-unlockables/
- 抓取日期：2026-12-18（WebFetch）
- 关键内容：2026-07-21 发布；列 35 个当时成就，含 Basic / Weather / Co-op / Other；提到 Big Spender、Scavenger 进度对非房主可能不追踪；Protocol Nerd 当时据报不可完成、开发者计划发布需求说明（官方后续 Patch #009 于 2026-08-20 重写为读 tutorial poster 全部训练信息）。仅用于成就说明交叉核对，全部 53 条以 O3/O4 为准。

### B3：B 社区 — Steam 商店评测摘要
- URL：https://store.steampowered.com/app/3712080/?cc=us&l=english
- 抓取日期：2026-12-18
- 关键内容：Recent Reviews: **Very Positive (92% of the 320 user reviews in the last 30 days are positive)**；English Reviews: **Very Positive (81% of the 2,719 user reviews are positive)**；appdetails `recommendations.total` = 3,689（口径不同，分列）。

### B4：B 社区 — Steam 新闻公告页评论/Steam 讨论区（未逐帖抓取）
- URL：https://steamcommunity.com/app/3712080/discussions/ ；https://steamcommunity.com/app/3712080/
- 抓取日期：2026-12-18（未逐帖抓取正文；仅作为官方公告同源镜像与社区反馈入口记录）
- 关键内容：Steam 公告页是 O2 同源发布渠道；讨论区与官方 Discord 是官方指明的 bug 报告/反馈渠道（O1/O2）。

---

## 分页素材（对应矩阵 8 篇）

## funnel runners release date / price / platforms / system requirements（release-date-platforms）

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=3712080&cc=us&l=english
- 抓取日期：2026-12-18
- 关键内容：`release_date` "Jul 16, 2026"；developers/publishers ["Supernova Studios LLC"]；`is_free:false`；price_overview initial 1499 / final 899 / discount 40（formatted $14.99 → $8.99）；platforms windows true / mac false / linux false；genres Action / Indie / Simulation / Early Access；categories Single-player、Multi-player、Co-op、Online Co-op、Steam Achievements、Full controller support、Steam Cloud、Stats、Family Sharing；supported_languages 12 种；achievements.total 53；recommendations.total 3,689；pc_requirements 最低/推荐完整字段（Windows 10/11 x64、i5-10400F / Ryzen 5 3600X、16 GB、GTX 1070 8GB / RX 580 8GB、10 GB、Broadband；推荐 i7-11700 / Ryzen 7 5800X、32 GB、RTX 3070 Ti / RTX 4070 / RX 6800 XT、20 GB）；website https://game.supernovastudios.com/funnelrunners/；is_free false。

### 来源 2：A 官方 — https://store.steampowered.com/app/3712080/?cc=us&l=english
- 抓取日期：2026-12-18
- 关键内容：Release Date Jul 16, 2026；Developer / Publisher Supernova Studios LLC；SPECIAL PROMOTION -40% $14.99 $8.99 "Offer ends January 4"；English Reviews Very Positive (81% of 2,719)；Recent Reviews Very Positive (92% of 320)；Early Access 问答（约 1 年、3–4 个新 biome、1.0 涨价、EA 无付费 DLC、当前内容 1 biome American Suburbs 3 map variations / 15 weather variations / 6 health-stamina items / 6 van parts / 6 gadgets）；popular tags 20 个。

### 来源 3：A 官方 — https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3712080
- 抓取日期：2026-12-18
- 关键内容：`resolved_category: 1` Unsupported；`UnsupportedGraphicsPerformance`；SteamOS 2；Machine 2（controller glyph mismatch 等）。

### 来源 4：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3712080&count=100&maxlength=0&format=json
- 抓取日期：2026-12-18
- 关键内容：Release Date & Price Revealed!（2026-06-10：JULY 16th、base price $14.99）；Funnel Runners is OUT NOW!（2026-07-16）；We are 100K Runners!（2026-07-20：100,000 copies sold）；We are 200K Runners!（2026-07-24：first week 200K）；We are 500K Runners!（2026-11-16）；PATCH NOTES #017（12 语言列表）；PATCH NOTES #017/#018/#019/#020 的性能/画质设置（Lumen GI experimental、AMD Anti-Lag 2、Distance Field Quality、FSR 4.1.2、Safe Mode）。

### 来源 5：B 社区 — https://funnelrunners.co/ （与 B3 Steam 评测摘要）
- 抓取日期：2026-12-18
- 关键内容：社区站首页写 Early Access / PC via Steam / 1–8 co-op / Supernova Studios；Steam 商店评测摘要作为玩家反馈信号。

---

## funnel runners beginner guide / walkthrough（beginner-guide）

### 来源 1：A 官方 — https://store.steampowered.com/app/3712080/Funnel_Runners/ （About the Game + 商店描述）
- 抓取日期：2026-12-18
- 关键内容：APEX Storm Monitoring Services 首次外勤；F5 逼近；最多 8 人（你 + 7 位朋友）或单人；随机生成并随时间增强的龙卷风/风暴摧毁整张地图；建筑逐块坍塌、被毁区域物品消失；搜刮 vehicle parts、fuel、tools 修 van；第一人称、随机环境/天气/物品/车辆问题；short description 原文。

### 来源 2：A 官方 — Steam News API Devlog #000 / #002 / #003 / #005 / #006 / #007 / #008
- 抓取日期：2026-12-18
- 关键内容：~20 分钟一局；12 weather patterns（Rain/Hail/Acid/Lightning × light/medium/heavy）；4 类物品；修车要带回工具并完成 minigames；van 内雷达/监视器/工具板/自动售货机/电视/白板/飞镖/储物柜；障碍为 fallen power lines、fire、destruction；1–8 人自动平衡（van 问题数量、spawns/events、地图大小不变）；公开/私人大厅、map selection、time of day、voice chat options；近距离语音、对讲机、广播电台；Moodlets 完整清单（Injured/Very Injured/Heavy Load/Electrified/Drenched/Burning/Acid/Hail Warning/Bandaged/Medicated/Full/Energy Frenzy/Solid Stance/Umbrella Cover/Fireproof/Lightning Protection）。

### 来源 3：A 官方 — Steam News API PATCH NOTES #010 / #011 / #013 / #016 / #017 / #018 / #020
- 抓取日期：2026-12-18
- 关键内容：#010 五种小游戏与 Effort 可在设置禁用；#011 可完全离线单人游玩、Emote Wheel 按 B；#013 门交互选项、字幕、Session Code；#016 自动键盘布局检测、sprint 15% 自动恢复、ragdoll camera guard；#017 Aim Assist 默认 50%/75% 并禁用场景、键盘镜像预览；#018 Play Solo 按钮、重连、通用投掷；#020 Glowsticks 每人 100 根、Acid Rain radiation + Iodine Pills、bunker end-game fire。

### 来源 4：B 社区 — https://funnelrunners.co/guides/beginners-guide
- 抓取日期：2026-12-18
- 关键内容：社区版入门循环 "Scavenge → Repair → Survive → Escape"（与官方核心循环一致）；版本标注 0.34.16（2026-07-18 旧版），只作社区背景。

---

## funnel runners how to repair the van / van problems（van-repair-guide）

### 来源 1：A 官方 — Steam News API Devlog #002、#003、#008
- 抓取日期：2026-12-18
- 关键内容：#002 修车流程：识别问题 → 找特定工具 → 带回 van → 交互损坏部位 → 完成 minigame；换胎需 Scissor jack + toolbox + new tire；例举 flat tires、blown fuses、empty fuel、low oil；四类物品定义与例子。#003 van 三系统：Problems（Blown Fuses、Dead Battery、Flat Tires 等，连动系统如 battery dead → electronics unusable）、Useful Stuff（TV、radar、surveillance monitors、toolboard、vending machine）、Extras（darts、whiteboard、locker）。#008 Moodlets 与 Papercut。

### 来源 2：A 官方 — Steam News API Patch Notes #010、#011、#012、#013、#014、#015、#016、#018、#019、#020
- 抓取日期：2026-12-18
- 关键内容：#010 新故障 Lack of Brake Fluid（liquid-type）与 Broken Spark Plugs（用 toolbox 拆旧、找新）；五种 minigame：Reaction（多颗螺丝）、Aim（水平时机条，多用于加流体）、Effort（连按，可禁用，用于卡门/爬出 sewage pits）、Logic（旋转拼板连路径，用于 Battery & Spark Plug）、Match（颜色按图案匹配）；#011.1 Battery/Fuses/Tires 修好后物品归位修复；#012 修车状态 desync 修复；#013 Timing Line / Logic widget 动画、Doors 交互选项；#014 三个新故障 Broken Satellite / Broken Outriggers / Broken Door Controls；#015 Item Catalog（用途/尺寸/价格）、Mission Board 线框、Telemetry Sensor 投掷 2.5s、"Leave Area" 提示、Doppler Radar  incapacitated 图标；#016 Van Horn、安全区等；#018 Fire Rework、moodlet 叠层/修理 bug 修复；#019 Doppler Radar UI 升级、Bunker 音频；#020 Bunker end-game fire、新 death reason 等。

### 来源 3：A 官方 — Steam 商店/API（categories 与 About）
- 抓取日期：2026-12-18
- 关键内容：categories 有 Co-op / Online Co-op / Full controller support / Steam Cloud / Stats；About 写明修 van 是核心目标。

### 来源 4：B 社区 — https://funnelrunners.co/guides/how-to-repair-the-van
- 抓取日期：2026-12-18
- 关键内容：社区建议顺序：先查 van 问题清单再出门、零件先送回 van、修完再看 van 剩余问题（与官方 Devlog #002/#003 一致）；该页标 Verified 0.34.16（2026-07-18 旧版）。

---

## funnel runners maps / all maps / how many maps（maps-and-biomes）

### 来源 1：A 官方 — Steam News API Devlog #004、Devlog #011、Patch #008、#014、#016、#019、#020
- 抓取日期：2026-12-18
- 关键内容：#004 地图生成 3 步：base layout + area slots 随机（house/park/gas station 等）+ 每 area ≥20 spawn points（整图 200+ possible spawn locations）；首发 biome American Suburbs（classic suburban houses、parks、gas stations）；当时计划未来 biome：The Old West（sandstorms、tumbleweeds）、The Snowy Retreat、The Midwest Farm。#011 The Great Plains 灵感 Oklahoma/Kansas/Midwest tornado alley；3 个 map variations；新 tornado variations、hazards（mud pools、live electric fences、rakes）、uniforms、quests、consumables、gadgets、van malfunctions。#008 Grocery Store 与 Sheriff Station 加入 American Suburbs（明确不是新地图）。#014 Great Plains live with 2 variations（第 3 个在路上）；4 个 research quests、Multi-Vortex、Fire Tornado、Mud Pools、Rakes、Flammable Crop Fields & Fallen Transmission Lines、2 个新 uniform、3 个新 van 故障、9 new utility items、+15 achievements、30 lore entries。#016 Great Plains 第三 variation 上线；龙卷风 AI/spawn 更新。#019 Great Plains 加 2 barns + 2 houses 随机池；American Suburbs 开放 Park Lake（可破坏 Gazebo）。#020 Acid Rain 重做、Hail 视觉升级、Glowsticks。

### 来源 2：A 官方 — https://store.steampowered.com/app/3712080/?cc=us&l=english （EA 问答）
- 抓取日期：2026-12-18
- 关键内容：当前 EA 状态写 1 biome（American Suburbs）3 map variations、15 weather variations；完整版计划 3–4 个新 biome 举例 The Great Plains / The High Sierras / The Desert；新 weather events、新 game modes、new gadgets/quests。

### 来源 3：A 官方 — Steam News API Devlog #006（大厅选项）与 Steam 分类
- 抓取日期：2026-12-18
- 关键内容：创建大厅后可设 map selection、time of day selection、voice chat options；Steam categories 无 Workshop 等。

### 来源 4：B 社区 — https://funnelrunners.co/wiki
- 抓取日期：2026-12-18
- 关键内容：社区 wiki 分类有 Maps & Locations（"buildings, loot areas, shelters and escape routes"），最后验证 2026-07-18（旧版）。

---

## funnel runners multiplayer / co-op / crossplay / how many players（multiplayer-coop）

### 来源 1：A 官方 — Steam appdetails API 与商店页
- 抓取日期：2026-12-18
- 关键内容：categories 含 Single-player、Multi-player、Co-op、Online Co-op（无 Local Co-op / Shared/Split Screen / Remote Play Together / PvP）；platforms 仅 windows → 无其他平台可跨平台；short description "you and up to 7 friends"；pc_requirements 需 Broadband Internet connection。

### 来源 2：A 官方 — Steam News API Devlog #006、Devlog #007、Patch #012、#013、#017、#018、#019、0.34.28、#011、#012.1
- 抓取日期：2026-12-18
- 关键内容：#006 1 to 8 players；单人/多人自动平衡（van problems、spawns/events、地图大小不变）；公开列表全球可加入（ping 依房主）、private；kick；#007 proximity chat、Walkie Talkie、Broadcast Radio、mute/个人音量；0.34.28 Steam 大厅列表硬上限 50 active lobbies，用 direct Steam Invites；#012 中途加入 guard、修 >8 人 bug、自动重连 Steam 退出 Offline Mode、语音初始化修复、玩家计数修复；#013 Session Code、Join Session 输入框、Invite Only + Steam Presence "Join Game"、Match Full / Session Destroyed 特定错误、被踢不能重进；#017 Voice Chat 重连 10s→120s、Aim Assist 默认值、keybind mirroring；#018 Reconnect experimental、Play Solo按钮；#019 Voice Chat 自动区域回退；#011 可完全离线单人玩；#012.1 客户端无限加载修复。

### 来源 3：A 官方 — Steam News API 最新已知问题（#013/#017/#018/#019/#020）
- 抓取日期：2026-12-18
- 关键内容：#013/#017 等 Known Issues 列 "Connection issues to servers or invitation issues"；#018 列 "Bug report browser not opening properly when inviting friends at the same time"；#017 语音/成就/性能问题；#020 列性能/stuck objects/过场客户端问题。

### 来源 4：B 社区 — https://funnelrunners.co/known-issues 与 Steam 讨论区
- 抓取日期：2026-12-18
- 关键内容：社区旧已知问题页（2026-07-18）：AMD GPU crash、Voice Chat 不稳、返回主菜单无限加载；官方已有多轮修复但部分体验问题仍被列为 known issue。

---

## funnel runners achievements / protocol nerd / lone wolf / mary poppins / up here（achievements-guide）

### 来源 1：A 官方 — https://steamcommunity.com/achievements/3712080/
- 抓取日期：2026-12-18（curl --compressed HTTP 200；页面内嵌 53 条 JSON）
- 关键内容：全部 53 条成就的官方名称、description、hidden（6 条隐藏）；Protocol Nerd 描述 "Read all training information on the Service Schematic poster."；Lone Wolf "Escape the end tornado alone."；Mary Poppins "Get caught up in a tornado while holding an umbrella."；Up Here! "Get on top of the van for the first time."；The Suck Zone 全文；Tire-d、Dead? Me?、First Escape! 等。

### 来源 2：A 官方 — https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3712080
- 抓取日期：2026-12-18
- 关键内容：53 条成就全局解锁率（91.0% → 0.1%），完整数值写入指南表。

### 来源 3：A 官方 — Steam News API Patch #009、#014、#017、#020、0.35.4、0.36.10、#012
- 抓取日期：2026-12-18
- 关键内容：#009 Protocol Nerd 重做为读完 tutorial poster 全部训练信息、无需对局内触发；0.35.4 在 Van Schematic 加 Protocol Nerd 图标与触发改进（Scavenger、Up Here、Mary Poppins、Electrified、Protocol Nerd）；0.36.10 修正 Electrified 不再被 Electric Cable trap 误触发；#012 修复导体被毁时 Benjamin, Who? 不给成就、Locked Door 等；#014 +15 新成就、Great Plains 相关内容（Catch All of Them、Dorothy Is Flying、Storm Chaser 等）；#017 Known issues "Instability with some achievements triggers"；#020 Security Card、Glowsticks、新 death reasons。

### 来源 4：B 社区 — https://ninewiki.com/guide/funnel-runners-achievements-and-unlockables/ 与 B3 Steam 评测摘要
- 抓取日期：2026-12-18
- 关键内容：ninewiki（2026-07-21）列出当时 35 个成就，提示部分进度对非房主可能不追踪、Protocol Nerd 当时据报不可完成（官方 #009 已改）；仅作交叉核对。

---

## funnel runners all items / outfits / characters / newspaper / bunker（items-and-uniforms）

### 来源 1：A 官方 — Steam News API Devlog #002、#003、#008
- 抓取日期：2026-12-18
- 关键内容：四类物品 Tools / Gadgets / Consumables / Collectables 及例子（Tires、Fuses、Battery、Scissor Jack；Umbrella、Crowbar、Defibrillator；Health Pills、Bandages、Granola Bar、Energy Drink；Newspaper、Secret Documents、VHS Tapes）；Moodlets 物品作用（Bandaged、Medicated、Full、Energy Frenzy、Umbrella Cover、Fireproof、Lightning Protection）。

### 来源 2：A 官方 — Steam News API 0.36.10、Patch #008、#010、#014、#015、#017、#018、#019、#020
- 抓取日期：2026-12-18
- 关键内容：0.36.10 头盔灯、The First Ember Uniform（Strength）、Locker 统计；#008 Newspaper 可打人 + Papercut Moodlet；#010 新 van 问题与 minigames；#014 2 套新 uniform（The Electrical、The Gearhead）+ 旧皮肤 moodlets（Agile/Deputized/Lifesaver）+ 9 new utility items + 30 lore archives + 新 quests 物品（weather balloons、telemetry sensors、P.A.N.I.C. stations、camera）；#015 Item Catalog（用途/尺寸/价格）、Fodax Camera 样式、Telemetry Sensor 投掷 2.5s；#017 Lobby 显示 Inventory、雷达图标 Rubber Boots/Raincoat、Aim Assist 默认值；#018 Slot Machine + Apex Tokens、Universal Item Throwing、Security Card 解锁 Bunker、Fire Rework；#019 Bunker Audio Volumes、P.A.N.I.C. Stations 终局加速；#020 Iodine Pills、Glowsticks（每人 100 根）、End-Game Bunker Fire、Security Card 加入 Item Catalog。

### 来源 3：A 官方 — Steam 商店/API（categories、genres、achievements）
- 抓取日期：2026-12-18
- 关键内容：Steam categories 无 Workshop → 无官方 mod 支持记录；achievements 含 Little Treat、Big Spender I–III、Memories to Remember、Porcupine、Tranquilizer 等道具相关成就。

### 来源 4：B 社区 — https://funnelrunners.co/wiki
- 抓取日期：2026-12-18
- 关键内容：社区 wiki 分类 Items & Equipment（"tools, gadgets, consumables, and gear choices"）、Gameplay Systems（"health, stamina, inventory limits, teamwork, and progression"）；最后验证 2026-07-18（旧版）。

---

## funnel runners update / patch notes / next update / roadmap（updates-patch-notes）

### 来源 1：A 官方 — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3712080&count=100&maxlength=0&format=json
- 抓取日期：2026-12-18
- 关键内容：54 条公告全量（2026-03-02 → 2026-12-03），标题、日期、正文完整；含 Devlog #000–#011、PATCH NOTES #008–#020、热修（0.34.16 → 0.19.1）、里程碑、Steam Awards 提名。最新 #020（2026-12-03）要点见 O2；#019 称 "big one coming" 指后续机制重做，无具体日期。

### 来源 2：A 官方 — https://store.steampowered.com/app/3712080/?cc=us&l=english （EA 问答）
- 抓取日期：2026-12-18
- 关键内容：Early Access 约 1 年；3–4 个新 biomes（Great Plains、High Sierras、Desert）；new game modes、gadgets、quests；1.0 价格上调预告；EA 期间无付费 DLC；社区参与 Discord/Steam discussions/closed beta。

### 来源 3：A 官方 — https://game.supernovastudios.com/funnelrunners/
- 抓取日期：2026-12-18
- 关键内容：官网只列 Steam 入口与社交链接（Instagram、TikTok、YouTube、X）；无版本号或路线图日期。

### 来源 4：B 社区 — https://funnelrunners.co/updates 与 https://funnelrunners.co/
- 抓取日期：2026-12-18
- 关键内容：社区站更新页链接到官方补丁；首页标 "Official Steam patch notes 0.34.19" 与 "Last verified July 18, 2026"（旧版），只作社区入口记录。

---

## 模板路由 /tier-list（weather & hazard tier list）

### 来源 1：A 官方 — Steam News API Devlog #001、#005、#008；Patch #010、#014、#016、#018、#019、#020
- 抓取日期：2026-12-18
- 关键内容：龙卷风 F1–F5 尺寸与 threshold 破坏；障碍与危险（fallen power lines、fire、destruction）；Moodlets（Drenched、Burning、Acid/Hail Warning、Electrified、Solid Stance、Umbrella Cover、Lightning Protection）；#014 Fire Tornado 更快并点燃沿途、Multi-Vortex 子涡旋、Mud Pools、Rakes、Flammable Crop Fields；#016 龙卷风生成/路径平衡；#018 Fire Rework 渐进升温；#020 Acid Rain radiation 锁最大 Health/Stamina + Iodine Pills、Hail 视觉升级、Bunker end-game fire。

### 来源 2：A 官方 — Steam 成就页 + 全局成就 API
- 抓取日期：2026-12-18
- 关键内容：暴露度参考（High Up 91.0%、Electrified 43.7%、On Fire 37.6%、Mary Poppins 20.9%、The Suck Zone 10.4%、Just Drive! 4.8%、Mud Bath 0.2%、Turtle Ninja 0.1%、It's All Gravy 0.1% 等）。

### 来源 3：A 官方 — https://store.steampowered.com/app/3712080/?cc=us&l=english
- 抓取日期：2026-12-18
- 关键内容：15 different weather variations（EA 描述）；weather random spawn/grow stronger/destroy map。

---

## 模板路由 /faq（facts）

### 来源 1：A 官方 — Steam appdetails API + 商店页
- 抓取日期：2026-12-18
- 关键内容：release date、price、platforms、requirements、languages、reviews、categories、achievements.total、required_age 0 / content_descriptors 空、无 dlc/demos 字段。

### 来源 2：A 官方 — Steam News API（54 条）+ Steam 成就页 + Deck API + 官网
- 抓取日期：2026-12-18
- 关键内容：2026-07-16 EA 上线、100K/200K/500K 里程碑、#011 离线单人、#014 Great Plains、#020 最新、2 biomes/3 variations、53 成就（6 hidden）、Steam Deck Unsupported。

### 来源 3：B 社区 — funnelrunners.co / Steam 评测摘要 / ninewiki
- 抓取日期：2026-12-18
- 关键内容：社区评测与攻略入口；与官方冲突时不采用。

---

## 事实缺口清单（[Unconfirmed]，正文不得写成确定事实）

1. **1.0 发售日期 / 下一补丁日期**：EA 页面仅写 "Approximately 1 year"，无具体 1.0 日期；#019 只说 big overhaul coming、#020 之后无日期。
2. **The High Sierras / The Desert 上线日期**：EA 页面说 "currently in the works"，无日期；Devlog #004 早期还提过 The Old West / The Snowy Retreat / The Midwest Farm（后改口，以后者为准）。
3. **地图尺寸数值**：Devlog #003 只说 "the map is not exactly small"；无官方尺寸/面积数字。
4. **地图解锁条件**：Devlog #006 写大厅可 map selection；未见「解锁地图」进度；是否有条件锁定未确认。
5. **15 种天气 vs 12 种天气**：商店 EA 描述写 15 different weather variations；Devlog #000 写 12 weather patterns（Rain/Hail/Acid/Lightning 各 light/medium/heavy）；官方未给 15 种逐项名字，正文不强行拼清单。
6. **完整物品清单/数值**：官方公告只点名部分物品，无完整表、无伤害/重量/价格数值（Item Catalog 在游戏内，无公开数据）；正文只列官方点名物品并注明非全集。
7. **部分故障对应工具**：官方只举 Flat Tires（Scissor jack + toolbox + new tire）、Spark Plugs（toolbox + 新火花塞）、Battery/Fuses/Tires 修复后归位；其余故障的精确所需工具/零件未逐条公布 [Unconfirmed]。
8. **隐藏成就条件外的细节**：6 条隐藏成就官方只给描述，无进一步步骤/位置 [Unconfirmed]。
9. **是否存在试玩 Demo**：appdetails 无 demo 字段、商店页无 Demo 入口；是否曾有测试版/Demo 未确认。
10. **主机/移动/Switch 版**：官方只列 Windows/Steam；无 PS5/Xbox/Switch/手游公告；是否计划主机版 [Unconfirmed]。
11. **跨平台联机 / 跨平台进度 / 本地分屏**：仅 Steam 版、无其他平台，本地分屏未在 categories 中出现；无官方声明 [Unconfirmed]。
12. **模组 / Workshop 支持**：Steam categories 无 Workshop；官方公告未提 mod；[Unconfirmed]。
13. **角色创建 / 自定义角色**：官方未提任何角色创建器或命名角色；只有 Locker 制服（skins）预览 [Unconfirmed]。
14. **游戏引擎**：官方公告/商店/官网均未写引擎名；[Unconfirmed]。
15. **DLC / OST**：Steam appdetails 无 dlc 字段、商店页无 DLC；EA 期间官方承诺无付费 DLC；OST 是否单售 [Unconfirmed]。
16. **游戏内官方 Discord 固定邀请 URL**：官方多处链接 Discord，但公告正文的 `[Funnel Runners Discord]` 文本未给出可复制的完整 URL；正文只写「官方 Discord 从 Steam 商店/公告进入」，不编造邀请链接。
17. **Steam 实时玩家数 / Steam charts**：官方不公布；第三方 SteamDB 需外部跳转；正文不编造数字。
18. **本机网络抓取限制**：pcgamingwiki.com 返回 Cloudflare 拦截页（未采用）；store.steampowered apparateviews JSON 端点返回 302 到首页（未采用）；成就数据改由官方 Steam 成就页内嵌 JSON + 官方全局成就 API 取得；Appdetails API 首次 46s 才返回（超时重试后成功），已核对。
