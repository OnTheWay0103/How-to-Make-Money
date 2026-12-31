# Meltdown Crew — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2027-01-01**（除另注）。层级：**A 官方**（O1–O5） / **B 社区**（C1–C4）。
> 对应矩阵：`keyword-results/meltdowncrew-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：本机 DNS 对 store.steampowered.com / steamcommunity.com 有污染，均用 `dig @1.1.1.1` 取 IP 后 `curl --resolve` 取得：
> store.steampowered.com → **23.193.226.117**（appdetails + 商店页 HTML）；steamcommunity.com → **23.193.225.9**（讨论区 / 创作者讨论区 / 评测页 top）；
> api.steampowered.com → **23.40.40.168**（ISteamNews / GetNumberOfCurrentPlayers / GlobalAchievementPercentages）。
> Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述；`GetNumberOfCurrentPlayers` 取同时在线；成就百分比取 `GetGlobalAchievementPercentagesForApp`。
> **竞对站不引用**：本轮未访问任何竞对攻略站（`meltdowncrew.wiki` 探测 39 URLs、`meltdowncrew.rest` 仅出现在 SERP 复核中）；全部来自官方源 + Steam 评测/讨论/指南（标 Community）。
> 抓取备注：① Steam 评测聚合 `store.steampowered.com/appreviews` JSON 端点本机返回 302/连接重置，**不可达** → 评测数取商店页 HTML 内嵌 `summary_num_positive_reviews 499 / summary_num_reviews 584` 与「85% of the 584 user reviews」；② Steam 社区评测页（`steamcommunity.com/app/4824220/reviews/?browsefilter=toprated&b=english`）本机翻页返回同一页，只取到首页 10 条英文评测全文（top）；③ Steam 讨论区 General Discussions **162 active topics**（页面），首页 15 帖 + 读 5 帖全文；④ Steam 创作者指南（`steamcommunity.com/app/4824220/guides/`）列表 6 篇（3 Gameplay Basics / 1 Secrets / 1 Achievements），单篇详情页 429/500 未抓到正文 → 只引用列表页标题与摘要；⑤ 官方 Discord 链接只在 2026-06-17 / 2026-09-29 公告里出现，未验证是否仍有效；⑥ 官网 meltdowncrew.com 为单页宣传站（Game / Gallery / Crew / Press / Contact），无系统说明正文；⑦ 演示版是否仍可下载：商店页无 demo 入口块，[Unconfirmed]。
> 官方未公布项（→ 正文标 [Unconfirmed]）：fuel rod 各类型寿命/功率数值、升级项完整价格表、shift 总数（社区说 30 天）、门禁密码答案、键位表、Steam Deck 验证状态、跨平台/主机版、max 在线人数峰值。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API
- URL：https://store.steampowered.com/api/appdetails?appids=4824220&l=english&cc=us ；https://store.steampowered.com/app/4824220/?l=english&cc=us
- 抓取日期：2027-01-01（appdetails `success: true`；商店页 HTML 147,066 字节）
- 关键内容（字段原样 / 原文摘录）：
  - `name`: **Meltdown Crew**；`steam_appid`: **4824220**；`type`: game；`is_free`: false；`required_age`: 0。
  - `developers`: ["**Duhndal**"]；`publishers`: ["**Duhndal**"]；`website`: "https://meltdowncrew.com/"。
  - `release_date`: {"coming_soon": false, "date": "**Dec 10, 2026**"}。
  - `genres`: **Action, Simulation, Strategy**。
  - `price_overview`（US）：initial **799** / final **799** / discount_percent **0** → **$7.99 USD**（initial_formatted 空、final_formatted "$7.99"）。
  - `platforms`: **Windows true / mac false / linux false**。
  - `categories`: **Single-player; Multi-player; Co-op; Online Co-op; Steam Achievements; Camera Comfort; Custom Volume Controls; Adjustable Difficulty; Playable without Timed Input; Stereo Sound; Surround Sound; Steam Cloud; Family Sharing**。（无 Steam Workshop）
  - `dlc`: **[4857280, 5696190]** → 经 appdetails 核对：4857280 = **Meltdown Crew Playtest**（type game，发行 2026-07-23，无价格，无描述）；5696190 = **Meltdown Crew - Supporter Pack**（type dlc，发行 2026-12-10，$2.99；"optional way to show your appreciation while earning a little extra recognition around the power plant!"）。
  - `achievements.total`: **8**（列表见 O5）；`metacritic`: null。
  - `supported_languages`: **English\***, French, Italian, German, Spanish - Spain, Czech, Polish, Portuguese - Brazil, Russian, Turkish, Danish, Simplified Chinese, Traditional Chinese（\* = full audio support）→ **13 种语言**。
  - `recommendations.total`: **584**；商店页 HTML「**Very Positive**」「**85% of the 584 user reviews for this game are positive.**」；`summary_num_positive_reviews 499` / `summary_num_reviews 584`。商店页 HTML 无 Steam Deck 标记（未给出 bDeck:false 字符串，无法判定 → [Unconfirmed]）。
  - `short_description`: "Run a barely-stable nuclear reactor with your friends in this online co-op physics chaos game. Fix broken systems, manage radiation, survive power outages, and prevent a total meltdown before everything goes horribly wrong."
  - `about_the_game`（原文摘录）：
    - "Meltdown Crew is an online co-op game where you have to control a 1980s style nuclear reactor by using proximity voice chat and phones to communicate with your friends. You and up to 5 friends have to prevent a total meltdown while producing as much power as possible."
    - "**WATCH OUT!** All objects are physics based, and fuel rods are fragile, bump into a doorway or a coworker too hard, and you’re both gone."
    - "**MONITOR THE SITUATION** The reactor is under constant change, cooling needs to be adjusted, fuel rods need to be replaced and thrown out, power will cut off and fuses will blow. But keep your cool in the control room and everything will be okay (probably)."
    - "**COMMUNICATION IS KEY** The only way to keep the reactor stable is to work together. If you are in the control room, you can’t take action in time, so grab a phone and connect with your friends running around in the reactor."
    - "**IMPROVE AND UPGRADE** Upgrade your reactor with improved fuel rods, or new equipment."
    - **FEATURES**: "Online co-op up to 6 players / Immersive proximity voice chat / Use landline phones to communicate / Operate a nuclear reactor / Drink beers / Take showers with your friends / Survive chaotic reactor failures"
  - `pc_requirements` Minimum — OS **Windows 10 or 11 (64-bit)**；Processor **Intel Core i3-4130 / AMD FX-6300 or equivalent**；Memory **8 GB RAM**；Graphics **NVIDIA GeForce GTX 750 Ti / AMD Radeon R7 260X or equivalent**；DirectX **Version 11**；Storage **1 GB available space**。Recommended — OS **Windows 10 or 11 (64-bit)**；Processor **Intel Core i5-8400 / AMD Ryzen 5 2600 or equivalent**；Memory **16 GB RAM**；Graphics **NVIDIA GeForce GTX 1660 / AMD Radeon RX 590 or equivalent**；DirectX **Version 11**；Storage **1 GB available space**；Additional Notes **Microphone for in-game voicechat**。
  - `screenshots`: 12；`movies`: 1。
  - `ratings`: dejus 14 (Violência / Drogas lícitas) / steam_germany 16 (Drastische Gewalt / Alkohol / Tabak)；`content_descriptors`: 无（null）。
  - `legal_notice`: null。

### O2：A 官方 — Steam News（ISteamNews API，appid 4824220，8 条，2026-06-17 → 2026-12-15）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4824220&count=50&maxlength=0&format=json ；公告页 https://store.steampowered.com/news/app/4824220
- 抓取日期：2027-01-01（HTTP 200，**8 条**，全部 `steam_community_announcements` 官方，作者 Duhndal）
- 关键条目与原文摘录（按时间倒序，数字与专名原样）：
  - **2026-12-15「Cart & Door Improvements」**（gid 1851729137134148）：「This small patch is focused on **improving the physics and player interactions** with carts and doors.」「Carts have received some significant improvements and should now behave much more predictably when moving them around the facility.」「Changes: Significantly improved cart physics and handling. / Improved how carts interact with players, doors, and other physics items. / Improved how players interact with doors.」「We're continuing to work through your feedback and bug reports.」
  - **2026-12-14「Freeplay Mode, Invite Codes & More!」**（gid 1851729137130024）：「Since release, one of the most requested features has been a sandbox mode where you can operate the reactor at your own pace. With today's update, we're introducing **Freeplay Mode**! We've also added **invite codes** to make playing with friends easier, introduced **purchase restrictions for public lobbies**, and made several balancing changes and bug fixes based on your feedback.」
    - Freeplay Mode：「Instead of the regular shifts, you can now play a 'Freeplay' mode. Where you decide exactly how to run your reactor. In Freeplay Mode, **there is no fuel rod demand**. You decide how many fuel rods to insert and when to insert them. **All upgrades are also unlocked from the very beginning, although you'll still need to purchase them**.」
    - Options：「**Starting Money** Choose how much money you start with... There's no upper limit!」「**Enable/Disable Turbine** Decide whether you want to operate the reactor with or without the turbine. If enabled, the turbine will be available from the very first shift. This setting cannot be changed later in your save.」「**Endless Shift Mode** Enabling Endless Shift Mode removes both fuel rod and power demands, allowing you to potentially keep the reactor running indefinitely. You can still clock out at any time to save your progress or take a break.」「Story elements and achievements are disabled in Freeplay Mode.」
    - Invite Codes & Purchase Restrictions：「You can now invite players to your lobby by sharing an invite code, making it easier to play together without having to add each other as friends on Steam.」「Hosts can now restrict who is allowed to purchase upgrades and supplies when creating a lobby.」
    - Changelog：「Added Freeplay Mode. / Added invite codes. / Added three purchase restriction options when hosting a lobby. / **No restrictions** – Everyone can purchase upgrades and supplies. / **Host only: Upgrades** – Only the host can purchase upgrades. Everyone can purchase supplies. / **Host only: Upgrades and supplies** – Only the host can purchase upgrades and supplies.」「**Selling large amounts of power no longer crashes the market price.**」「**Rebalanced energy market prices.**」「**Increased the lifetime of Mercury and Xenon infused fuel rods.**」「Made minor networking improvements.」
    - Bug Fixes：「Fixed voice communication cutting out when too many objects were present in the level.」「Fixed an issue where opening the **secret door** would only give the achievement to the host.」「Fixed an issue where carts would disappear after loading a save.」「Fixed an issue where having a long Steam name would prevent players from creating new saves.」「Fixed decontamination spray getting stuck in the ground.」「Fixed an issue where power would sell at an incorrect price when ending a shift.」「Fixed an issue where old demo saves would prevent players from creating new saves with the same name.」「Fixed an issue where fuel rods that were still being ejected at the end of a shift would be reinserted into the reactor at the beginning of the next shift.」
  - **2026-12-12「Chinese localization」**（gid 1851729137123516）：「A lot of our players have requested Chinese language support. So we have added localization support for Traditional and simplified Chinese. You can find these along the other language options in the language select menu.」「We will soon have another content update out. Which will include (among other things, a **sandbox/freeplay mode**, which a lot of players have also requested.」
  - **2026-12-11「Small Update - Patch Notes」**（gid 1851729137121158）：
    - Changes：「**Increased the time available to insert rods in singleplayer.**」「**Reduced the Mercury floppy disk price from 7,500 to 3,000.**」「**Reduced the radio price from 1,000 to 500.**」「**Phones are no longer hidden in singleplayer.**」「Minor physics improvements to the cart and doors.」「Added "**Battery Room Access**" to the calendar.」
    - Bug fixes：「Fixed items sometimes being invisible for clients.」「**Fixed the reactor not loading after losing in Meltdown Mode.**」「Fixed VHS tapes sometimes getting stuck in the VHS player.」「Fixed music cutting out.」「**Fixed purchasing the Bohrium rod disk delivering an extra disk.**」「**Fixed not being able to rebind Q to emote.**」「Fixed the mic feedback loop staying on after leaving the settings menu.」「Fixed not being able to unlock the "**You actually signed that**" achievement if you had already completed the tutorial in the demo.」「Fixed the vending machine glass looking incorrect.」
  - **2026-12-10「Meltdown Crew is here!」**（gid 1851729137115207）：「This is the moment we all have been waiting for! And we are finally ready to let all of you into the nuclear reactor!」「But our work is not done yet! We are going to keep adding updates to the game, including new features based on your suggestions!」
  - **2026-12-08「200,000 Wishlists! ☢️」**（gid 1851095567590483）：「Thank you so much to all **200,000** of you, who have wishlisted Meltdown Crew so far! There is only 2 days until release」
  - **2026-09-29「Play Meltdown Crew at Steam Next Fest」**（gid 1844751498235008）：「Meltdown Crew is joining Steam Next Fest, **October 19–26**! We're excited to finally let you get your hands on the game. Bring your crew, **try the demo**, and let us know how your shifts go.」「We are doing a giveaway on our discord server! With a chance to win up to 4 keys for you and your friends!」
  - **2026-06-17「Join our Discord Server ☢️ (Playtesting)」**（gid 1835871199301274）：「We'll be playtesting soon and need your help improving the game. Join our Discord to test, share feedback, and help shape the experience before release.」

### O3：A 官方 — 开发者在 Steam 评测的回复 + 社区公告的更正说明
- URL：https://steamcommunity.com/app/4824220/reviews/?browsefilter=toprated&b=english
- 抓取日期：2027-01-01
- 关键内容：英文评测下出现「A developer has responded to this review」。评测原文（Kaiz, 1.3 hrs, Not Recommended 12-10）抱怨强制 shift：「Make an option to play without shifts and just have a continuous power demand... Player should decide when to put a fuel rod in」；**EDIT（后加）**：「**Devs made a freeplay mode, W.**」——与 O2 12-14 Freeplay 公告互证（开发者响应了该反馈）。

### O4：A 官方 — 官网 meltdowncrew.com
- URL：https://meltdowncrew.com/
- 抓取日期：2027-01-01（HTTP 200，5,213 字节，单页宣传站）
- 关键内容：标题 "Meltdown Crew — A chaotic co-op game about operating a nuclear power plant with friends who may or may not know what they are doing."；导航 Game / Gallery / Crew / Press / Contact / Steam；区块 "Inside the plant"（0 1 / 0 6）→ "Control room"、"Inside the plant"；"Don't miss your shift"；"The BOSS — Plant management — Company communications"；社媒 Discord / TikTok / Instagram / YouTube。无系统/数值说明。

### O5：A 官方 — Steam 全局成就 API + GetNumberOfCurrentPlayers
- URL：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=4824220 ；https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=4824220
- 抓取日期：2027-01-01
- 关键内容（8 个成就，`achievementpercentages` 全部 100%）：
  - **SignedContract** — 94.0%
  - **ReactorMeltdown** — 76.9%
  - **Nightshiftsproblem** — 72.4%
  - **ThatWasSupposedToWork** — 55.1%
  - **WorkplaceHarassment** — 36.1%
  - **WhatsInHere** — 15.0%
  - **YoureFired** — 7.8%
  - **InternshipComplete** — 1.6%
  - 同时在线 `player_count`: **378**（2027-01-01）。
  - 成就显示名（appdetails highlighted，hidden 标记）：You actually signed that? / Reactor Meltdown / Workplace Harassment / You're Fired! / Night shift's problem / Internship Complete! / That Was Supposed to Work / **What's in here?**（hidden: 1）。

---

## 社区源（B 级）

### C1：B 社区 — Steam 英文评测（top 页 10 条全文）
- URL：https://steamcommunity.com/app/4824220/reviews/?browsefilter=toprated&b=english
- 抓取日期：2027-01-01
- 关键内容（原文摘录 / 要点，供 [Community] 标注）：
  - RSchack（1.0 hrs, Recommended）：「Start game / Jump around / Buy beer / Throw chair at homies / Buy more beer / Take shower / Buy small beer / Find core / Throw core at homies / Explosion / Die」——可买啤酒、可淋浴（与 O1 FEATURES 一致）。
  - Shadows953（11.3 hrs, Not Recommended 12-21）：「Once you have unlocked the **turbine room**, there is nothing new that will be added to the game... if you want to finish all **30 days**, you will have to slog through 19 more days」「you can unlock a **Geiger counter** to measure radiation」「Your last 6 or so days you will have infinite money and nothing to buy」。
  - Kaiz（1.3 hrs 12-10）+ EDIT：「Devs made a freeplay mode, W.」
  - SolSection（9.8 hrs 12-12）：「the calendar moves very slowly」「Extra **battery capacity** and the **compactor** are completely optional」「shifting 2-3 times / shift takes very little effort」「The biggest threat we've come across is just trying to put fuel rods down without them bouncing or exploding」「played big reactor hard/meltdown with just 3 people」；提到控制室「pressing Sell and ordering equipment」、冷却室「set the cooling to the next static value and spend the rest of the time cleaning trash and **venting pressure**」、涡轮室「wait until there's a visual indicator」、反应堆室「read the radiation levels or just watch the rods dance around」；「**Demand surge** is great」；「The control room needs more of a role than pressing Sell and ordering equipment」。
  - Stud Muffin（22.8 hrs）：「Akimov's courage, Toptunov's panic, and Dyatlov's arrogance under one roof」（Chernobyl 梗，非官方名称）。
  - Dr. Jerry Punch（5.1 hrs）：「you WILL be either the Yeller or the Yellee」。
  - Joshyfishy22（5.6 hrs）：「Great game with friends! Plenty of 'goofs and gaffes' opportunities!」。

### C2：B 社区 — Steam 讨论区 General Discussions（162 active topics，首页 15 帖 + 5 帖全文）
- URL：https://steamcommunity.com/app/4824220/discussions/ ；https://steamcommunity.com/app/4824220/discussions/0/
- 抓取日期：2027-01-01
- 关键内容：
  - 「**Who has the highest level solo run?**」（23 Dec，2 回复）NMT-001：「At the moment, I'm at **Shift 10 solo**... **The shift's ordeals don't begin until the first fuel rod is placed**, which means you have time to do prep work. Clear trash out of the drain, dispose of any unstable fuel rods you didn't deal with in the previous shift, buy replacement fuel rods in anticipation for the shift.」「Rule of thumb, **buy more fuel rods than the boss says you'll need for the day**」「As soon as you need to add another fuel rod, do so, then dash over to cooling and **adjust the coolant flow** accordingly. Next, **vent the coolant pump pressure**, then return to control. Check if you need to **pull any unstable fuel rods**, as well as **sell the power stored in the batteries**」「If you make it to the end of the shift, **pull out all fuel rods and spool down coolant flow after the fuel rods are pulled**... **sell what energy you've generated**」「The energy marker closes when the shift ends... You cannot save this power for the next shift either, since it's automatically sold when you return to the locker room」「fix any burst pipes or coolant pump pressure, and dispose of anything you don't need」。
  - 「**Fuel rod lifetimes**」（26 Dec，2 回复）Its called hentai and its art：「It would be really neat if we could see the actual numbers for lifetime and power output on fuel rods」；Cpt.Swaglord：「I think it's nice to have to look at the **operator's section and monitor the computer screens**」；「is say mercury better then hydrogen」→ **玩家以 mercury / hydrogen 称呼燃料棒种类**（类型列表 [Unconfirmed]）。
  - 「**Is cross platform in the works?**」（25 Dec，1 回复）Glizzy Mcguire 问 PS5 与 cross platform；BHA：「I really don't know but I'm assuming...」（非官方）。
  - 「**is it/ will it be available on ps5?**」（26 Dec，1 回复）同 BHA 回复。
  - 「**Feature Request: Inverted mouse option.**」（5 回复，24 Oct 起）多名玩家请求反转鼠标，官方未回应。
  - 列表还见：「Two player experience?」（ComputerWhiz, 25 Dec）、「Solo NPC」（Bubs, 26 Dec）、「game crashing」（Ghost, 8 回复）、「Тиммейты / ищу тимейтов」（多帖组队）、「[CN] 中文玩家组队 · 6人开黑」。
  - 「кто поиграть хочет вместе?」（23 Oct）回复：「дошёл только до 6 смены」「смена 6 непроходима」「я до 8 доходил с 3 челами」「как 6 пройти, на от 3-6 игроков, тупо все стержни нахер」→ 玩家称 **shift 6 困难 / 6 人 shift**（[Community]）。

### C3：B 社区 — Steam 创作者指南列表（6 篇）
- URL：https://steamcommunity.com/app/4824220/guides/ （及 ?browsefilter=toprated）
- 抓取日期：2027-01-01
- 关键内容（列表页标题与摘要，正文详情页 429/500 未抓）：
  - 「**Door code (for lazy)**」by TEQUILA SUNSET — "How to get the code via files like a real hacker lmao..."
  - 「**Code**」by ZERDOS — "Hello, in this guide i'll explain how to crack the code for the door..."
  - 「**Breakdown of all fuel rods in a scientific fashion**」by Sx — "A guide to answer your fuel rod questions. Which rods are worth the investment, as well as how well they perform..."
  - 「**All item**」by ZERDOS — "In this guide, i will talk about all item and give my assessment..."
  - 「ГАЙД_ПО_ЦЕНТРУ_НАБЛЮДЕНИЯ_RU」by ME_and-ME — 观测中心房间（俄语）
  - 「Смена без ТБ: сбор пати в Discord」by ☆ 𝑅𝑢𝑑𝑦 ☆
  - 分类统计：Gameplay Basics 3 Guides / Secrets 1 Guide / Achievements 1 Guide → 社区确认有「**door code**」谜题与「**secret**」内容。

### C4：B 社区 — Steam 讨论区「Two player experience?」等联机相关帖
- URL：https://steamcommunity.com/app/4824220/discussions/0/ （与 C2 同源，单独列出联机/合作主题）
- 抓取日期：2027-01-01
- 关键内容：「Two player experience?」（25 Dec）——玩家问 2 人是否可行；「Solo NPC」（26 Dec）——问单机是否有 NPC 帮手；列表标题「[CN] 中文玩家组队 · 6人开黑 · 新手友好」——中文玩家称 **6 人**组队；「ищу тимейтов」多帖组队 → 社区以 3–6 人组队为主。官方无「bots/NPC 帮手」说明 → [Unconfirmed]。
