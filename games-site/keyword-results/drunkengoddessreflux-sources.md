# DRUNKEN GODDESS REFLUX — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-30**（除另注）。层级：**A 官方**（O1–O7） / **B 社区**（C1–C3） / **C 媒体**（C4–C5）。
> 对应矩阵：`keyword-results/drunkengoddessreflux-matrix.md`（9 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**；只有社区/媒体汇总的写 **[Community]**。
> 口径说明：本机 DNS 对 Steam 域名有投毒，`dig @1.1.1.1` 取 IP 后 `curl --resolve` 逐 IP 试；Steam appdetails 用 `l=english&cc=us` 取美元价与英文描述；Steam 成就描述取自社区成就页内嵌 JSON（`steamcommunity.com/achievements/4150720`，官方发布的成就 name/description/hidden 字段），全局解锁率取自 `ISteamUserStats/GetGlobalAchievementPercentagesForApp`。
> **竞对站不引用正文**：抓取了若干竞对页仅用于核对机制是否被多源一致报道；凡属官方源未载的机制，正文一律标 `[Community]`，竞对的具体措辞、表格排版与编辑意见一概不抄。
> 抓取备注：① `ISteamUserStats/GetSchemaForGame` 需 `key`（400）→ 成就表改用社区成就页的内嵌 achievement JSON（字段与本作官方发布一致）+ appdetails `achievements.highlighted`（10 条）交叉；② `store.steampowered.com/appreviews` JSON 未取（302）→ 评测数取商店页 HTML 内嵌 `summary_num_*`；③ 媒体报道（GameRant / TheGamer / Destructoid / IndiaTimes / VGTimes）经 curl 取回 000/403（被 Cloudflare 挡）→ 只记录标题与 URL，不引正文；④ Steam Deck 兼容性取 `ajaxgetdeckappcompatibilityreport`（resolved_category 3 = Verified）；⑤ 官方站日本語指南页无本作专属全文（只列标题）→ 以英文页 `/en/guidelines/` 2026-04-28 更新单为准。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API + Steam Deck 兼容报告
- URL：https://store.steampowered.com/api/appdetails?appids=4150720&l=english&cc=us ；https://store.steampowered.com/app/4150720/Drunken_Goddess_Reflux/ ；https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=4150720&l=english
- 抓取日期：2026-12-30（appdetails `success: true`；商店页 HTML 168,542 字节）
- 关键内容（字段原样 / 原文摘录）：
  - `name`: **Drunken Goddess Reflux**；`steam_appid`: **4150720**；`type`: game；`is_free`: false；`required_age`: 0；`controller_support`: **full**。
  - `developers`: ["**Alliance Arts**", "**WHO YOU**"]；`publishers`: ["Alliance Arts"]；`website`: null；`support_info`: email **support@alliance-arts.co.jp**。
  - `release_date`: {"coming_soon": false, "date": "**Dec 8, 2026**"}；`genres`: **Adventure, Casual, Indie**。
  - `price_overview`（US）：initial **499** / final **499** / discount_percent **0** → **$4.99 USD**（2026-12-30 抓取时无折扣）。
  - `platforms`: **Windows true / mac false / linux false**。
  - `categories`: **Single-player; Steam Achievements; Full controller support; DualShock Controller Support; DualSense Controller Support; Steam Input API Support; Steam Cloud; Family Sharing**。
  - `dlc`: **[5614660, 5614680]**；`demos`: 无该字段（商店页无 Demo 按钮）。
  - `achievements`: **total 35**；`highlighted` 10 条（localized_name）：First Toast / Pukey / Drunken Deception / Water / PERDITION (hidden 1) / LUSSURIA (hidden 1) / RIVEDER LE STELLE (hidden 1) / I'm In (hidden 1) / DARLING DIED (hidden 1) / SELF-POLLUTION (hidden 1)。
  - `supported_languages`: **15 种** — English, Simplified Chinese, Japanese*, French, Italian, German, Spanish - Spain, Spanish - Latin America, Thai, Turkish, Portuguese - Brazil, Polish, Russian, Traditional Chinese, Korean（`*` = languages with full audio support → **仅日语全语音**）。
  - `content_descriptors`: ids [5]，notes: **"This game depicts characters drinking large amounts of alcohol from Hell, becoming heavily intoxicated, and vomiting."**
  - `ratings`: dejus（巴西）12；steam_germany 16（Gewalt / Alkohol / Schimpfwörter）。
  - `pc_requirements` Minimum: **OS Windows10/11 64bit; Processor Core i5-9400; Memory 8 GB RAM; Graphics GeForce GTX1050 Ti 4GB; Storage 2 GB**；Recommended: OS Windows10/11 64bit（其余未列）。
  - `movies`: 2 条（Drunken Goddess Reflux_2nd Trailer、Drunken Goddess Reflux_1st Trailer）；screenshots 7。
  - 商店页 HTML：`All Reviews: Overwhelmingly Positive`，**"95% of the 17,139 user reviews in your language are positive"**（English reviews，2026-12-30）；内嵌 `summary_num_positive_reviews: 16448 / summary_num_reviews: 17139`；`filter_options`: nReviewsPositive **61,907** / nReviewsNegative **2,903** / nReviewsSteamPurchase **60,847** / nReviewsNonSteamPurchase 3,963；`summaryGlobalNoOutliers: nReviews 60,847 / nReviewsPositive 58,137 / eReviewScore 9`；`data-hwinfo bSteamDeck: false`（HTML 字段）；Steam Deck 兼容报告 `resolved_category: 3`（**Steam Deck Verified**，附注 `ExternalControllersNotSupportedPrimaryPlayer`），`steamos_resolved_category: 2`；tags：Gambling, Anime, Demons, Multiple Endings, Indie, Roguelite, Cute, Psychological Horror, Hentai, Sexual Content, Dark, 2.5D, Casual, Atmospheric, Horror, Cartoony, Psychedelic, Tabletop, Violent, Surreal。
  - `short_description`: **"Face off in a Russian roulette drinking survival with a demon who'd kill for you—or kill you—where it's puke or be puked on for your soul. The more you drink, the more the rules break down, until it all spills into one hell of a night you'll never forget."**
  - `about_the_game`（原文摘录）：
    - "Break the rules as you drink in this twisted game of Russian roulette, and push the demon till she spills it all!"
    - "A shot glass Russian roulette with a demon who loves you enough to kill you. Survive the night, and savor seven flavors of ruin."
    - "■The drunker you get, the wilder the game! Drink until the rules stop mattering, and unleash drunken tricks only a true barfly could master to make it out alive!"
    - "■A soul-on-the-line drinking survival game where you spill your soul or make her spill! A high-stakes roulette where every shot hits a little different! Only one rule: get the demon wasted and make her spill her soul to win!"
    - "■Femme Soule — \"Surrender your life to me, darling. Let's spend eternity together.\" In Hell's bar, Pandemonium, a liquor-soaked demon awaits—one who loves you enough to kill you."
    - "♥ Let's sink into Hell side by side! …"
    - Staff：**Producer / Director / Scenario Writer: WHO YOU (Fuyuki Hayashi); Art Director / Character Designer / Animator: odyk; Theme Song & BGM: Aiobahn +81; Lead Game Designer: Masatoshi Tokuoka; Programmers: oyatsu, okazu; Insert illustration: Hajime Ueda; Background Art / Bottle & Card Design: amebiyori; 3D Environment: tiri, temi; GUI Design: Kaoru Ito; Logo Design: Hiroto Sugawara (femt); Voice: Nanahira**。
    - **Theme Song "DEMON'S SHOT"** — Composition/Arrangement: Aiobahn +81；Lyrics/Vocal: DEMONDICE。
  - 商店页 DLC 区（CN 店显示 ¥24.00 / ¥24.00，bundle ¥48.00 "Includes 3 items"）：**Drunken Goddess Reflux SOUNDTRACK**（5614660）、**Drunken Goddess Reflux - DIGITAL ARTWORKS**（5614680）；bundle 页 `store.steampowered.com/bundle/105995/SPECIAL_DARLING_EDITION/`（官方公告：Buy them together and get 20% off）。

### O2：A 官方 — Steam News API（appid 4150720，22 条，2026-10-09 → 2026-12-28）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4150720&count=100&maxlength=0&format=json ；公告页 https://store.steampowered.com/news/app/4150720
- 抓取日期：2026-12-30
- 关键内容（`feedname = steam_community_announcements` 共 8 条，其余为 SteamDB / PC Gamer / PlayGround.ru 第三方转载）：
  1. **2026-12-21「3 Million Copies Sold!」**："Today, our cumulative sales passed 3 million copies!" — WHO YOU (Fuyuki Hayashi)
  2. **2026-12-12「2 Million Copies Sold!」**："Today, the game's cumulative sales have surpassed 2 million copies!" / "We wanted you to enjoy it as casually as a single shot glass."
  3. **2026-12-11「Patch Notes Ver.1.0.1」**：Fixed an issue in certain environments that could cause a freeze during drinking cutscenes；Added "Special Effects ON/OFF", "Exploration FOV", and "Movement Speed" options to Settings；Adjusted it so the pause menu can now be opened while a Drunken Deception card is active；Added a "View Hand" button when Femme Soule proposes a Femme's Deception；Various other minor fixes。
  4. **2026-12-08「Drunken Goddess Reflux is Out Now!」**：launch；"an original soundtrack featuring the theme song and BGM by Aiobahn +81, and an artbook with the game's illustrations and GIF animations. Buy them together and get 20% off with a great bundle deal"；bundle SPECIAL_DARLING_EDITION。
  5. **2026-12-03「Coming Soon! Collab with "Yunyun Syndrome!? Rhythm Psychosis" Begins!」**：**"Drunken Goddess Reflux launches on December 8 at 9:30 PM (Japan time)"**；free update to Yunyun Syndrome!? Rhythm Psychosis featuring theme song "DEMON'S SHOT"；Femme Soule Keyboard avatar。
  6. **2026-10-23「Language Support Update — Now Available in 15 Languages」**："We have added 12 new languages…" 列表 15 种；**"Full voice acting is available in Japanese only."**
  7. **2026-10-16「Change to the Demo Release Plan for Drunken Goddess Reflux」**："We have decided to cancel the public release of the Drunken Goddess Reflux demo, originally scheduled for Monday, October 19, and will instead hold a closed play session for a limited number of participants." 原因：(a) 公开 demo 的 posting/streaming 限制无法妥善管理；(b) 担心 demo 内容被 **AI 或其他工具快速仿制**抢先发售；改在官方 Discord 报名、抽选的封闭线上试玩。
  8. 第三方（仅列出，不引为事实）：SteamDB「PUKEY GODDESS SHOT TRICK peaks at 128k players」（2026-12-09，"peaked at 128,399 concurrent players on 9 December 2026"）；SteamDB 周销量榜 12-15 / 12-22 期出现本作标题；PC Gamer「…sells more than 3 million copies in just 2 weeks」（2026-12-22）。注意：`PUKEY GODDESS SHOT TRICK` 是本作在日文/亚洲地区的别名（PlayGround.ru / SteamDB 使用）。
- 备注：**Steam News 里没有 Ver.1.0.2 的官方公告**（12-17 补丁只有游戏内/商店更新，社区指南与新闻站转述为官方改动）→ 1.0.2 内容标 `[Community]` 并注明官方 News 未单独发文。

### O3：A 官方 — Alliance Arts 官方网站（游戏页 + 新闻 + Fan Content Guidelines）
- URL：https://alliance-arts.co.jp/en/products/drunken-goddess-reflux/ ；https://alliance-arts.co.jp/en/news/ （新闻列表）；https://alliance-arts.co.jp/en/news-detail/2824/ （2026-05-21 公布 & 30 万愿望单）；https://alliance-arts.co.jp/en/news-detail/2794/ （2026-12-01 Fan Content & Streaming Guidelines）；https://alliance-arts.co.jp/en/news-detail/3385/ （2026-12-18 Official Goods & Collaborations）；https://alliance-arts.co.jp/en/guidelines/ ；X 账号 https://x.com/pukeygoddess
- 抓取日期：2026-12-30
- 关键内容：
  - 游戏页："Russian Roulette × Drinking Survival × Demon"；重复 Steam 文案；"Now Available"；链接 Steam Store Page、Fan Content & Streaming Guidelines (+ Full Streaming Kit)、X Account。
  - **2026-05-21 公告**："Russian roulette × drinking survival × demon… The game is scheduled for release in 2026." "surpassed 300,000 Steam wishlists within just three weeks of its announcement." "features members of the team behind Yunyun Syndrome!? Rhythm Psychosis, including WHO YOU (Fuyuki Hayashi), odyk, and Nanahira. The theme song features music by Aiobahn +81, with lyrics and vocals by DEMONDICE." 官方 X：Alliance Arts（x.com/AllianceArtsEN）与 Femme Soule 账号（x.com/pukeygoddess）。发行商 Alliance Arts Inc.（〒141-0031 东京都品川区，2022-06-01 设立）。
  - **Fan Content & Streaming Guidelines（2026-12-01）**：允许同人/二创/直播/视频（个人与法人 OK）、YouTube/Twitch 变现（Super Chat/tips OK）；NG：官方资产原样转载、训练生成式 AI、NFT、分发 3D 模型数据、众筹、鼓励未成年人饮酒、「game modification」（改游戏模组）等；⚠️ 若直播含开场动画可能被 Content ID 影响 → 变现时从标题画面开始直播、略过开场动画；fan game 不可上 Steam/Epic/主机/手机商店。发布日 **2026-04-28 更新**（英文指南页更新记录：「2026/04/28……Curated Guidelines for "Drunken Goddess Reflux"」；日文页对应列为「2026/04/28……『PUKEY GODDESS SHOT TRICK』の個別ガイドラインを追加」）。
  - **2026-12-18 Official Goods & Collaborations**：Femme Soule 亚克力立牌/贴纸、Craft Cola、不倒翁、Good Smile Plushie / Nendoroid、AmiAmi × Gift "FumoFumo Femme"、POP UP PARADE L Size、F:NEX 1/7、1/6 比例手办；**Yokohama Sky Building POP UP SHOP**；Tokyo Tower Co・Lab 联动（Ended）；bilibili 官方周边「今夜共罪」；WePlay 联动/WePlay Expo 2026（Ended）。
  - **2026-10-16 Discord Closed Playtest 公告**（两份：参与条件 + 参与方式）→ 封闭测试通过 Discord 报名。
  - 官方站新闻列表还有：2026-12-03 Fan Content Guidelines、2026-10-16 Demo 变更公告。

### O4：A 官方 — Steam 成就定义（社区成就页内嵌 JSON）+ 全局解锁率 API
- URL：https://steamcommunity.com/achievements/4150720 （Steam Community 成就页，内嵌 35 条 achievement JSON：api_name / name / description / hidden）；https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=4150720
- 抓取日期：2026-12-30
- 关键内容：**35 个成就**（TROPHY_01 … TROPHY_35）。展示 10 条（hidden=false）：First Toast（"I took your first time, Darling."，全局 97.2%）、Pukey（"Bleeeurgh..."，97.7%）、Drunken Deception（"I'll allow any kind of play."，97.2%）、Water（"There's nothing written on it! Darling, this one's a dud!"，84.7%）、Lucifabsinthe（"Heaven or Hell, it's all up to you, Darling."，81.3%）、Mammotreau（"You're starting to want something more thrilling, aren't you?"，79.6%）、Asmoretto（"Love forgives every sin, you know."，30.8%）、Leviavit（"Spit it all out and feel better, okay?"，47.4%）、Beelzebourbon（"Now your body just can't settle for normal anymore, huh?"，75.3%）、Satavodka（"Darling, you can take all your frustration out on me."，81.6%）、Belphemead（"You can leave aaall of it to me, okay?"，77.7%）、Hellspirytus（"Hehe... I just can't wait to finish you off."，75.7%）、Astaquila（"You got me drunk, so you'd better take responsibility."，4.9%）、Engagement Shot（"I vow to share a toast with my Darling for all eternity."，15.6%）、Bad Buzz（"Is it hard? Does it hurt? You could just die and be at peace."，22.2%）、Pukey Kiss（"W-Wait... a kiss...?!"，27.7%）、One-Night Stand（"Did you have sweet dreams?"，38.5%）、99（"This one... Isn't it seriously off-limits...?"，24.7%）、COCYTUS（"Puke it all out."，72.3%）、DELIRIUM（"This is where the real Hell begins, you know?"，25.4%）、Flat Broke（"It's sad, but... even in Hell, money talks."，12.7%）；隐藏 25 条：PERDITION（"Now we're together forever, aren't we?"，80.1%）、LUSSURIA（"You got a little too drunk on me, didn't you?"，22.4%）、RIVEDER LE STELLE（"Hell is waiting for you."，40.3%）、I'm In（"I'll disinfect you nice and thoroughly with my love."，5.6%）、DARLING DIED（"...D-did I make you drink too much...?"，8.9%）、SELF-POLLUTION（"Going off all by yourself is kinda lame, you know?"，2.5%）、PANDORA'S BOX（"Just die and forget all about it."，13.7%）、BEHOLD, HELL IS WITHIN YOU（"What you need is Hell."，31.4%）、GODDESS REGAINED（"Bye-bye."，15.0%）、PARADISE LOST（"Let's stay together forever and ever."，17.6%）、Silver Key（"Key of Sin. Opens and closes Hell."，87.1%）、Golden Key（"Key of Absolution. Opens and closes Hell."，66.3%）、Goddess Fragment（"Key of the Mother. Seals the demon and opens the Goddess."，26.5%）、Bunny（"Huh? Was this thing always here?"，87.0%）。
- 备注：官方**没有**为成就写"如何解锁"的官方指南；成就文字给出的是徽章名 + 台词式描述 → 触发条件定级：同名结局/钥匙/酒名成就方向由成就描述本身确认（如 Silver Key "Opens and closes Hell"），具体步骤标 `[Community]`。

### O5：A 官方 — Steam 商店页 DLC 详情（appdetails 5614660 / 5614680）+ 当前在线人数
- URL：https://store.steampowered.com/api/appdetails?appids=5614660&l=english&cc=us ；https://store.steampowered.com/api/appdetails?appids=5614680&l=english&cc=us ；https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=4150720
- 抓取日期：2026-12-30
- 关键内容：
  - **SOUNDTRACK（5614660）**：$7.99（799），release Dec 8, 2026；"This soundtrack includes 21 tracks…"：DEMON'S SHOT, PANDEMONIUM, WELCOME SHOT, VICE, BLACK MASS, DELIRIUM, BACCHANAL, VELVET WAKE, GRIM WAKE, MAD WAKE, LAST WAKE, LOUNGE, DAYDREAM, IDLE, GRACE, OMEN, CONFESSION, ABSOLUTION, RECKONING, REVELATION, BAD TRIP, DAMNATION（列表 22 行，原文字面 "21 tracks" → 以原文为准记录为 21 tracks）。
  - **DIGITAL ARTWORKS（5614680）**：$7.99（799）；"Includes a 66-page PDF, plus select illustrations and GIF animations." 访问方式：Steam Library → 右键 Drunken Goddess Reflux → Properties → DLC tab → 确认 artwork installed → Manage → Browse Local Files → Digital Artworks 文件夹。
  - 在线人数：**player_count 8,865**（2026-12-30 抓取，`result: 1`）。

### O6：A 官方 — SteamDB 记录的峰值（第三方引用 SteamDB 数据，标 C 级引述）
- URL：Steam News 转载 SteamDB「PUKEY GODDESS SHOT TRICK peaks at 128k players」（2026-12-09，gid 1851095567591094）："peaked at 128,399 concurrent players on 9 December 2026"；PC Gamer（Steam News 转载，2026-12-22）标题 "…sells more than 3 million copies in just 2 weeks"。
- 抓取日期：2026-12-30
- 关键内容：峰值 **128,399 同时在线（2026-12-09）**；周销量榜 SteamDB 12-15 / 12-22 期含本作标题。正文引用时标 `[Community]` / 来源为 SteamDB。

### O7：A 官方 — 官方 X 账号 / 官方 Discord 链接
- URL：https://x.com/pukeygoddess （Femme Soule 官方 X）；https://alliance-arts.co.jp/redirect/whoyou_discord/ （WHO YOU 官方 Discord）
- 抓取日期：2026-12-30（仅为链接存在性核对，未抓取推文内容）
- 关键内容：官方站游戏页与公告均指向这两个账号；推文正文未取 → 不引。

---

## 社区 / 媒体源（B / C 级）

### C1：B 社区 — 官方 Wiki 空缺下的多份独立攻略交叉（Drunken Goddess Reflux 英文社区指南集合）
- URL：https://drunken-goddess.wiki/guides/beginners-guide ；https://drunken-goddess.wiki/rules ；https://drunkengoddessrefluxs.wiki/guides/how-to-play/ ；https://drunkengoddessrefluxs.wiki/guides/keys/ ；https://drunkengoddessrefluxs.wiki/guides/drinks-abv/
- 抓取日期：2026-12-30
- 关键内容（多份指南交叉一致的机制，正文标 `[Community]`）：
  - 回合循环：Inspect 三杯组合与 Challenge Bonus → Change（每回合首次免费，之后花币）或 Lock In → 洗牌（玻璃杯位置隐藏）→ 打 Drunken Deception 卡 → 选一杯，Femme 从剩下的选 → 双方喝、结算 → 判定胜/负/平（双方同时到顶 = 平局重赛）。
  - **Safe gain = max intoxication − current − 1**（到顶即输，例：5/15 → 最多 +9）。
  - 玩家 LEVEL 独立于 Story Level；LEVEL 1 上限 15，每级 +1（LEVEL 20 → 34，另加灵魂）；蜡烛：LEVEL 3 / 6 / 10 各 +1（1/2/3）。
  - Story Level 1–4 各需 3 胜；Femme 上限（Normal「Straight」）：L1 6/12/18、L2 36/42/48、L3 66/72/78、L4 108/138/168；Strong（Hard）×1.5。
  - 酒 ABV：Hellmouth 1、Hellquila 5、**Water −3**、Hellspirytus 9、Astaquila = Femme 当前 intoxication 的一半；7 种 Sin Soul 招牌酒：Lucifabsinthe 1（Prideful Soul I → Heaven or Hell）、Belphemead 1（Slothful → Bell of Confusion）、Asmoretto 1（Lustful → Pukey Kiss）、Satavodka 5（Wrathful → Breakthrough）、Mammotreau 5（Greedy → Demon's Blessing）、Leviavit 5（Envious → Resetting Shot）、Beelzebourbon 5（Gluttonous → Doping）；Sin Soul 50 币。
  - 12 张卡（3 基础 + 7 House Special + 2 状态 Demon's Liver / Bad Buzz），各卡 Lv1→MAX 的阈值与效果（Check 1/13/25/37；Double Fist 2/14/26/38；Cool Off 2/14/26/38；Demon's Blessing 10/22/34/46 ×2/×3/×4/×5；Bell of Confusion 10/22/34/46 失败率 50/30/10/0%；Breakthrough 2/14/26/38；Doping 1/13/25/37 减 1/2/3/4；Heaven or Hell 2/14/26/38 硬币速度 正常/50%/25%/10%；Pukey Kiss max−4/max−3/max−2/max−1 给 0/1/2/3 张 Check；Resetting Shot 2/14/26/38 25/50/100% 加 Check）。**单一来源（一份 wiki），属社区整理 → 正文标 `[Community]` 并在无法与第二份交叉的数值旁注明 "per community datamining, unverified against the game files"**。
  - 15 条 Femme's Deception 规则 + Change 费用（Water Chaser 50；Double/Triple/Hellspirytus/Chaos Trick/Sudden Death 100；Astaquila/Brain Fog/Armageddon/Limit/Demon's Decree/Hangover/Trick Tax 200；Last Call/Femme's Blessing 300）；"Inferno Seven" 为争议规则 → `[Unconfirmed]`。
  - 钥匙：Silver Key（L1 三胜 → 镜子吞 Silver Soul，+1 hand size）、Golden Key（L2 三胜 → Golden Soul）、L3 开局 Femme 吞两把 → 三胜取回；Goddess Fragment：L3+ Overkill（Femme ≥ max+10）→ 柜台后进入房间 One Night → 花 50 币吞 Lustful Soul I → 喝 Asmoretto → 打过 Pukey Kiss 并赢 → Femme 吐出碎片。
  - 结局：Perdition（无蜡烛时输）、Darling Died（自己 Overkill 且有蜡烛 → 走洗手间楼梯，首次 50% / 之后 5% [Community]）、Self-Pollution（Cool Off 把 max 降到 0，再选一杯）、Riveder le Stelle（L3 开门且 <3 Cursed Souls）、I'm In / Cocytus（L3 收集 3 个 Cursed Soul 后开门）、Pandora's Box（按顺序看 3 幅画：Femme 的房间 → 洗手间 → 盔甲旁）、Lussuria（L3+ 第 3 次进 Femme 房间触发）、Behold, Hell Is Within You（L3 选 Close Hell 但无碎片 / 选 Fear the pain of reality）、Goddess Regained（持碎片，L4 三胜 → Close Hell 确认）、Paradise Lost（同上但 Keep Toasting 确认，解锁 99 Showdowns in Hell）、A Toast to Hell（99 Showdowns 打到 99 轮）。

### C2：B 社区 — Steam 社区指南（titles）与媒体评测摘要（仅标题，不引正文）
- URL：https://steamcommunity.com/app/4150720/guides/ （10 篇社区指南：100% Osiągnięć - Drunken Goddess Reflux；Drink like Femme Soule；Self-Pollution Achievement Guide；成就大全丨大解析；PUKEY GODDESS SHOT TRICK；Все 35 достижений / 100% Achievements [RU + EN] 等）
- 抓取日期：2026-12-30
- 关键内容：社区有独立 100% 成就指南与 Self-Pollution 专文 → 说明自我污染结局触发在两处以社区指南独立复现；具体步骤用 C1 交叉版，正文标 `[Community]`。

### C3：B 社区 — 多站点二次交叉（GameRant / TheGamer / Destructoid / VGTimes / ShowGamer）
- URL：https://gamerant.com/drunken-goddess-reflux-all-cards-upgrades-requirements-how-get-explained/ ；https://gamerant.com/drunken-goddess-reflux-all-endings-how-get-them/ ；https://gamerant.com/drunken-goddess-reflux-all-keys-how-get/ ；https://www.thegamer.com/drunken-goddess-reflux-how-to-unlock-all-achievements-guide/ ；https://www.thegamer.com/drunken-goddess-reflux-all-cards-and-abilities-guide/ ；https://www.destructoid.com/all-cards-and-their-effects-in-drunken-goddess-reflux/ ；https://vgtimes.com/guides/177769-drunken-goddess-reflux-pukey-goddess-shot-trick-all-endings-deaths-and-achievements.html ；https://showgamer.com/en/guides/9156-vse-karty-v-drunken-goddess-reflux-effekty-i-uluchsheniya
- 抓取日期：2026-12-30（页面 curl 000/403，仅取得搜索引擎摘要 → 用作「多源是否一致」的核对，不引正文）
- 关键内容（摘要级）：11 结局分类（1 真 + 1 伪真 + 2 好 + 7 坏）与 C1 一致；7 张 House Special 的 Sin Soul 命名与 C1 一致（Greedy/Slothful/Wrathful/Gluttonous/Prideful/Lustful/Envious）；Pukey Kiss 路径与 C1 一致；游戏媒体广泛报道（GameRant / Destructoid / TheGamer / HardcoreGamer / VGTimes / CriticalHits）。

### C4：C 媒体 — 补丁 Ver.1.0.2（2026-12-17）转述
- URL：https://meowdb.com/db/drunken-goddess-reflux/patch-notes ；https://drunkengoddess.wiki/updates ；https://drunken-goddess.wiki/patch-notes
- 抓取日期：2026-12-30
- 关键内容：[Community] **Ver.1.0.2（2026-12-17）**：修复部分 Windows 11 系统因 **Smart App Control** 拦截导致无法启动（0x11C7）；调整 **Strong 设定下 Astaquila 的出现率**；其他小修复。**未见于官方 Steam News** → 正文写「Ver.1.0.2 (December 17, 2026) — 官方 Steam 公告未见单独条目；下述内容来自社区补丁汇总」。
- 注：Steam News 中唯一官方补丁说明是 **Ver.1.0.1（2026-12-11）**（见 O2）。

### C5：C 媒体 — 第三方新闻（Steam News 转载）
- URL：PlayGround.ru（2026-12-09 / 12-12 / 12-20 / 12-22 / 12-28 多条，Steam News 转载）；PC Gamer（2026-12-22，Steam News 转载）标题
- 抓取日期：2026-12-30
- 关键内容（仅标题/摘要引用，标 `[Community]`）：首日 50 万份 → 12-10 破 100 万 → 12-13 200 万 → 12-15 250 万 → 12-20 300 万（"3 million in 12 days"）；**A-ART Studio 1/6 手办**；Kawaii Studio × Faith Studio 1/6 限量 99 只（2027-06）；**Yokohama Sky Building 8F POP UP STORE**（至 2027-01-11，1/1 休息；2/12–28 移至 HMV Hankyu Nishinomiya Gardens）；Roblox 克隆（Drinking Goddess / Hot Sauce Reflux / Midnight Parlor / Midnight Pandemonium，Dexerto 报道）；俄罗斯本地价 165 RUB；STEAM 首周全球畅销榜。

---

## 按页素材对照（每页 ≥2 源、≥1 官方）

| 页面 | 官方源 | 社区/媒体源 |
|---|---|---|
| beginner-guide | O1, O2, O3 | C1, C3 |
| drinks-and-abv | O1, O2, O4 | C1, C3, C4 |
| cards | O1, O2, O4 | C1, C2, C3 |
| best-builds-and-combos | O1, O2 | C1, C2, C3 |
| all-endings | O2, O3, O4, O5 | C1, C2, C3 |
| keys | O2, O4, O3, O5 | C1, C2, C3 |
| achievements-guide | O1, O2, O3, O4 | C2, C3, C5 |
| femme-soule-and-characters | O1, O2, O3, O4 | C1, C3, C5 |
| release-date-price-and-platforms-faq | O1, O2, O3, O5, O6 | C4, C5 |
| /faq, /tier-list | O1, O2, O4 | C1, C3 |
