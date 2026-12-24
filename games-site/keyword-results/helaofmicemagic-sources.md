# HELA: OF MICE & MAGIC — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-24**（除另注）。层级：**A 官方**（O1–O8） / **B 社区**（C1–C4） / **C 媒体**（M1–M2）。
> 对应矩阵：`keyword-results/helaofmicemagic-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述；Steam 商店页 HTML 抓评测汇总、tag、价格；Steam News 用 ISteamNews API（appid 3161310 近 30 条，2026-04-17 → 2026-12-17）；Steam 成就页 HTML 内嵌 JSON 抓 30 条成就名/描述 + GetGlobalAchievementPercentagesForApp 抓全球完成率；Steam 官方讨论区置顶帖（FAQ / Controller Mapping / Steam Only Multiplayer / Patch Notes）是官方发言（带 `[developer]` 标签）。
> 竞品/攻略站正文不作为事实来源（`docs/STRATEGY-内容生产.md` 3.1）：社区攻略站（C1/C2）只用于「社区口径交叉核验」，与官方冲突时以官方为准；官方没有的精确数字在正文标 community-reported 或 [Unconfirmed]。
> 抓取备注：本机访问 store.steampowered.com 间歇 TLS 超时（DNS 投毒 / 多 IP 轮询，见 `docs/STRATEGY-挖词与词库.md`），本表中 Steam 页面均为轮询重试后成功抓到完整 HTML（storepage.html 196 KB / achievements.html 193 KB / guides.html 84 KB / discussions.html 71 KB）。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API
- URL：https://store.steampowered.com/api/appdetails?appids=3161310&l=english&cc=us ；https://store.steampowered.com/app/3161310/
- 抓取日期：2026-12-24（appdetails `success: true`；商店页 HTML 196,378 字节）
- 关键内容（字段原样）：
  - `name`: **Hela: of Mice & Magic**；`steam_appid`: **3161310**；`type`: game；`is_free`: false；`coming_soon`: false；`controller_support`: full。
  - `developers`: ["**Windup**"]；`publishers`: ["**Knights Peak**","**Boltray Games (China)**","**Shochiku**"]；`legal_notice`: "© 2026 Developed by Windup Games AB. Published by Knights Peak Interactive – a division of MY.GAMES."
  - `website`: https://www.helagame.com ；`ext_user_account_notice`: "Uses Epic Online Services (EOS) for online multiplayer features. (Supports Linking to Steam Account)"。
  - `release_date`: {"coming_soon": false, "date": "**Dec 1, 2026**"}；`genres`: Adventure, Indie。
  - `price_overview`（US）：initial **2999** / final **2999** / discount_percent **0** → **$29.99**；商店页购买区：`Buy Hela $29.99`（2026-12-24 抓取时无折扣）。
  - `platforms`: **Windows only**（mac false / linux false）。
  - `categories`: Single-player; Multi-player; Co-op; Online Co-op; Shared/Split Screen Co-op; Shared/Split Screen; **Cross-Platform Multiplayer**; Steam Achievements; Full controller support; Gamepad Recommended; Steam Cloud; Remote Play on TV; Remote Play Together; Family Sharing。
  - `supported_languages`（12 种，带 * 为完整音频）：English* (full audio), French, Italian, German, Spanish - Spain, Japanese, Korean, Portuguese - Brazil, Simplified Chinese, Traditional Chinese, Russian, Ukrainian。
  - `recommendations.total`: **669**；商店页 HTML：**All Reviews: Mixed (669) — 69% of the 669 user reviews for this game are positive**。
  - `achievements.total`: **30**；popular tags（商店页 app_tags 数据 2026-12-24）：Adventure 347, Co-op 347, Exploration 339, Puzzle 337, Cute 333, Relaxing 325, Open World 323, Wholesome 318, 3D Platformer 315, Nature 311, Atmospheric 307, Family Friendly 302, Physics 294, Local Co-Op 290, Magic 284, Third Person 282, Online Co-Op 274, Colorful 265, Nonlinear 260, Story Rich 255。
  - `short_description`: "See the world through the eyes of a brave little mouse in this enchanting 3D co-op adventure. Explore breathtaking landscapes inspired by Northern Sweden, solve puzzles, and be a force for good in a land where heartwarming storytelling and the beauty of nature intertwine."
  - 商店页「New Steam Co-op Mode」：*"You asked, we listened: Steam only multiplayer available now! … Patch 1.3.1 brings an optional Steam only co-op mode to Hela: of Mice & Magic, allowing you to play with your Steam friends with no extra sign-ups required!"*
  - 商店页 About the Game：「When the old can no longer protect the land, the small must learn to carry the tune.」… a kind witch cared for the forest and creatures, the world is falling out of harmony and the witch is growing ill; her smallest familiars venture beyond home; playing as a brave little mouse in a vast world shaped by Swedish nature; "a heartfelt 3D open-world adventure about care, courage, and discovering how much even the smallest among us can do"; 单独玩或 local split-screen / online co-op；
    – **Carry Her Kindness Into the Wild**：Gather ingredients, brew magical potions, solve environmental puzzles, lend a helping paw to animals and communities。
    – **See the World Through Tiny Eyes**：inspired by Northern Sweden — mountain trails, magical forests, lakes, misty wetlands；glide through the air, climb。
    – **Share the Journey**：solo, local split-screen with a friend, or online co-op **up to four players**；"When you play solo, the **Shade System** lets you create magical copies of yourself to assist with puzzles and interact with the world"。
    – **Meet Froggy**：magical Froggy backpack — leap, swing, glide, gather resources, interact with the environment, solve puzzles。
    – Features: Explore & Discover / Play Your Way (solo, local split-screen, online 4P) / Creative Puzzle Solving（"special properties of your remedies"）/ Relaxed Adventure / Magical Backpack / Living Playground / **Realistic Physics**。
  - `pc_requirements`：Minimum — OS Windows 10 x64；Processor Intel Core i5-8600K / AMD Ryzen 5 2600；Memory **16 GB RAM**；Graphics NVIDIA GeForce GTX 1060 6 GB / AMD Radeon RX 580 8GB；Storage **15 GB**；Additional Notes: **Split-screen: Low graphics preset 1080p @ 30 fps**。Recommended — OS Windows 11 x64；Processor Intel Core i7-12700K / AMD Ryzen 7 7800X3D；Memory 16 GB RAM；Graphics Nvidia GeForce RTX 3070 / AMD Radeon RX 6700 XT；Storage 15 GB；Additional Notes: **Single player: High graphics preset 1440p @ 40 fps, Split-screen: High graphics preset 1440p @ 30 fps**。
  - `support_info`: https://support.my.games ；`ratings`: CERO A、DEJUS 6、Steam Germany 12。

### O2：A 官方 — Steam News（ISteamNews API，appid 3161310，近 30 条，2026-04-17 → 2026-12-17）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3161310&count=30&maxlength=20000&format=json ；Steam 公告页 https://store.steampowered.com/news/app/3161310
- 抓取日期：2026-12-24（HTTP 200）
- 关键条目与原文摘录：
  - **Hela Patch 1.3.1 – Smoother Adventures Together!（2026-12-17）** — 新增 optional **Steam only** co-op mode：首次打开 Multiplayer 出现两个选项 **Steam Only**（只用 Steam 账号，不用第三方账号；选后需关闭并手动重启游戏）与 **Crossplay (default)**（EOS，需要 Epic Games account）；"players using different modes won't be able to see or join each other's sessions"；Settings → Gameplay 可切换。其它修复：**"Fixed a bug that could prevent you from progressing in Summer Memories, Dark Voice or Almost Lovers if you loaded a save created immediately after the quest's opening cutscene."**；third/fourth player 无法加入 lobby 的 bug；loading 时加入连接问题；split-screen 控制到朋友的鼠标的 bug；animations stutter；**exclusive fullscreen with DLSS enabled 时另一个窗口 focus 会 crash** 的修复。
  - **Hela's 1.3 update is live（2026-12-11）** — Stability & Multiplayer：进入 Multiplayer 菜单 crash、返回主菜单 crash、shaking off an attached tongue crash、switching to a Shade rare crash 修复。PC：支持内部渲染分辨率高于 1920×1080；退出无法关机修复；rebinding keys crash 修复。探索/导航：**"Quest markers revealed by sniffing now remain visible for 20 seconds instead of 9"**；compass 显示 tracked quest 方向；compass 不出现的修复；Requests 菜单自动展开 tracked request；**"Fast travel back to the Witch's house is now available earlier, right after leaving her home for the first time"**；新 loading screen tips（compass 与 shade shortcut）。Tutorials：Intro Cave 教程时机改进（sniffing、interacting with Broken Harmony、swinging and creating shades）；早解谜的 shade 提示；wardrobe customisation 介绍。Rituals & QoL：**"Ritual information now more clearly communicates difficulty, the number of mice required and whether rewards have already been claimed"**；completed rituals 远处更易辨认。World：collision gaps 修复（caves、customisation room）。Detailed Changelog：**"Fixed an issue where the 'Befriend a Magpie' quest could become permanently blocked after reloading the game while carrying the Shiny Rock"**；workaround = 载入故障前的存档或重开。
  - **Steam-only co-op is coming to Hela（2026-12-11）** — 预告 Steam-only 模式（"Since launch, many of you have asked for a way to play together without signing up for another account"）。
  - **A Launch Week Update from Windup Games（2026-12-04）** — 承认 launch 后的 bug，正在修；用 Hela Discord 或 Support Page 报告。
  - **Hela: of Mice & Magic - Your Magical Adventure Begins Today!（2026-12-01）** — 发售文：kind-hearted witch fallen ill；Froggy backpack 可 glide、swing、interact；magical **Remedies**；skateboard ride、raft；**Shade System** 让 solo 完全可玩；local split-screen 或 online co-op up to four players，**cross-play**。
  - **Hela and the Moomins Share a New Steam Bundle（2026-12-09）** — 与 Moomin: Midsummer Madness 联动 bundle，save 10%。
  - **Watch Hela's Playground Deep Dive（2026-11-27）** — "launches on Steam on December 1, 2026"。
  - **Every Corner Has a Story（2026-11-05）** — demo 延长到 **November 9**（原定 10 月？——原文："We have extended the Hela: of Mice & Magic demo's availability on Steam until November 9."）。
  - **Our Little Mice Made the Steam Next Fest Top 25!（2026-10-27）** — demo 排 Steam Next Fest（October 2026）**#24 of more than 8,200 demos**（top 1%）。
  - **Hela Is at Steam Next Fest!（2026-10-19）** — Steam Next Fest 10-19 → 10-26；demo 可在 **Steam Deck** 玩。
  - **Demo Trailer Revealed at IGN Fan Fest（2026-10-15）** — demo 是独立小故事（不是正篇一段）；"Online co-op is not available in the demo, but the full game will support up to four players online."
  - **Hela Unveils a Brand-New Trailer at Triple-i（2026-10-08）** — demo now available on Steam（10-08）。
  - **Brewing a Little Magic（2026-09-24）** — "brewing in Hela isn't just about selecting a recipe from a crafting menu. Each recipe is its own small, interactive experience… follow a specific sequence of actions… The process changes from one recipe to the next"；"Remedies can also open up new possibilities… changing how you interact with the world and play together with others"。
  - **Hela: Of Mice & Magic Is Coming in Q4 2026（2026-07-16）** — FAQ：platforms PC / PS5 / Xbox Series X|S / Switch 2；**Unreal Engine 5**；no traditional combat；solo / 2-player local split-screen / up to four players online；Shade System；"a maximum of two local players per device and up to four players in total"；open-world；"a handcrafted ending that remains the same for every player"；no crafting systems like item creation or base building — instead **Brewing**。
  - **Summer Game Fest – Highlights & First Impressions（2026-06-19）** — 媒体印象（PCMag、TechRaptor、But Why Tho?、Checkpoint Gaming、Gamers Heroes 等）。
  - 更早：Nature & Music Deep Dive（2026-04-17）；Endix（05-15 / 05-23）；3-hour ambient video（05-18）；June shows（06-05）。
  - 第三方转载（非官方，不作事实依据）：CGMagazine PS5 Review（2026-12-01，Steam news feed 转载）；PlayGround.ru 俄文报道。

### O3：A 官方 — Steam 商店页（评测汇总 + 价格 + tags 同一页，已并入 O1）
- 见 O1。关键数字：**Mixed (669) / 69% positive**（2026-12-24 抓取）；$29.99；30 成就；12 语言；Windows only。

### O4：A 官方 — Steam 成就页（30 条，含官方描述；2026-12-24 抓取）
- URL：https://steamcommunity.com/stats/3161310/achievements/ （HTML 内嵌 JSON：api_name / name / description / hidden）
- 全 30 条（api_name | 名称 | 官方描述 | hidden）：
  1. ACH_MEET_THE_WITCH | **Enchanté** | Meet the Witch in person | hidden
  2. ACH_MAKE_YOUR_FIRST_BREW | **Something's Brewing** | Complete your first brew | hidden
  3. ACH_RECOLLECTOR_ZIPLINE | **Down a Memory Lane** | Use the Recollector remedy to power up a zipline | hidden
  4. ACH_MEMORY_QUEST | **Everlasting Memories** | Complete Summer Memories | hidden
  5. ACH_TAILWIND_ZIPLINE | **Winds Of Change** | Use the Tailwind remedy to power up a zipline | hidden
  6. ACH_DARKVOICE_QUEST | **Unwavering Voice** | Complete Dark Voice | hidden
  7. ACH_MATCHMAKER_ZIPLINE | **Love Will Find a Way** | Use the Matchmaker remedy to power up a zipline | hidden
  8. ACH_ALMOSTLOVERS_QUEST | **Destined Lovers** | Complete Almost Lovers | hidden
  9. ACH_MAIN_QUEST | **The World Is Yours** | Finish the main story | hidden
  10. ACH_STAMINA_UPGRADE | **Whoosh!** | Fully upgrade stamina | not hidden
  11. ACH_FIRST_TRINKET | **Exploring Style** | Find a wearable trinket while exploring | not hidden
  12. ACH_BEFRIEND_HARE | **A Fast Friendship** | Learn to summon the hare | hidden
  13. ACH_BEFRIEND_MAGPIE | **A Soaring Friendship** | Learn to summon the magpie | hidden
  14. ACH_BEFRIEND_PIKE | **A Splashing Friendship** | Learn to summon the pike | hidden
  15. ACH_MOOSE_RIDE | **The Great Trek** | Complete the long loop around the world on a moose | not hidden
  16. ACH_FAIL_BREW | **Toil And Trouble** | Spoil a brew three times in a row | hidden
  17. ACH_RUNES | **Cogs Are Turning** | Complete 10 Rituals in one session | not hidden
  18. ACH_TIC_TAC | **Tic-Tac-Too-Easy!** | Finish a game of tic-tac-toe | not hidden
  19. ACH_SCORE_A_GOAL | **Goooooooal!** | Score a goal | hidden
  20. ACH_DO_A_KICKFLIP | **Little Grommet** | Nail the landing of a skateboard trick | not hidden
  21. ACH_FLOOR_IS_LAVA | **The Floor Is Lava** | Stay in the air for 3 minutes | hidden
  22. ACH_PLUNGER | **Slam Dunk** | Plunge into a burrow from 2 meters up | not hidden
  23. ACH_BOUNCER | **Time To Bounce** | Bounce on mushrooms 20 times in a row | hidden
  24. ACH_ALTERING_DRUM | **Close But No Haake** | Jump on the kick drum pedals a few times | hidden
  25. ACH_HIDDEN_BREW | **Little Chef** | Discover and successfully brew a secret recipe | hidden
  26. ACH_ARTIC_MOUSE_TRAP | **Arctic Mouse Trap** | Close the minifridge door while another mouse is inside | hidden
  27. ACH_CART_LAUNCH | **Danger Mouse** | Ride the boxcar down a hill and crash | not hidden
  28. ACH_LEARN_GLIDE | **Swish!** | Unlock the gliding ability | not hidden
  29. ACH_LEARN_DOUBLEJUMP | **Boing!** | Unlock the double jump ability | not hidden
  30. ACH_LEARN_PLUNGE | **Smash!** | Unlock the plunging ability | not hidden

### O4b：A 官方 — Steam 全球成就完成率 API（GetGlobalAchievementPercentagesForApp，2026-12-24 抓取）
- URL：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3161310
- 30 条 percent（由高到低）：ACH_MEET_THE_WITCH 78.2 / ACH_MAKE_YOUR_FIRST_BREW 69.6 / ACH_FAIL_BREW 63.2 / ACH_LEARN_GLIDE 53.9 / ACH_FIRST_TRINKET 46.5 / ACH_LEARN_DOUBLEJUMP 31.1 / ACH_LEARN_PLUNGE 26.3 / ACH_TAILWIND_ZIPLINE 26.2 / ACH_BEFRIEND_PIKE 24.5 / ACH_DARKVOICE_QUEST 23.8 / ACH_BEFRIEND_MAGPIE 22.1 / ACH_RUNES 21.2 / ACH_RECOLLECTOR_ZIPLINE 20.1 / ACH_MATCHMAKER_ZIPLINE 18.3 / ACH_FLOOR_IS_LAVA 17.9 / ACH_MEMORY_QUEST 17.8 / ACH_BEFRIEND_HARE 17.3 / ACH_ALMOSTLOVERS_QUEST 16.7 / ACH_MAIN_QUEST 11.4 / ACH_PLUNGER 7.1 / ACH_TIC_TAC 5.8 / ACH_STAMINA_UPGRADE 4.2 / ACH_SCORE_A_GOAL 4.1 / ACH_BOUNCER 3.6 / ACH_DO_A_KICKFLIP 2.2 / ACH_MOOSE_RIDE 1.8 / ACH_HIDDEN_BREW 1.7 / ACH_ARTIC_MOUSE_TRAP 1.3 / ACH_ALTERING_DRUM 1.3 / ACH_CART_LAUNCH 1.0。

### O5：A 官方 — Steam 讨论区置顶官方帖（`[developer]` 标签，2026-12-24 抓取）
- **FAQ (Launch Edition)**（EggCitedBro，2026-12-01，12-02 编辑）：https://steamcommunity.com/app/3161310/discussions/0/563675011759620302/
  - 平台：Steam、**Epic Games Store (PC)**、PlayStation Store (PS5)、Microsoft Store（**Day One on Xbox Game Pass for PC and Xbox Series X|S**）、Nintendo eShop (Nintendo Switch 2)；"All platforms launch at the same time on **Dec 1st!**"
  - **Harmony Edition** 实体：PS5 / Xbox 光盘，Switch 2 game card，printed softcover artbook，soundtrack for download，printed map。
  - **Froggy Backpack**："magical companion and main tool for traversal and interaction. Use its tongue to swing, climb, pull objects, or connect with friends; it also helps you glide, bounce, plunge, carry items, and create Shades."
  - **Shade System**："magical copies of your mouse that continue the action you were performing when they were created. They can hold objects, act as anchors, form bridges, and help with cooperative puzzles - even when you play alone."
  - **Brewing**（不是传统 crafting）：gather ingredients，follow the precise sequences in your **Magic Recipe Book**，concoct tonics to boost stamina, unlock new abilities, gain new tools。
  - **Remedies**：special magical tools created through brewing；例子：**Blower Remedy** can propel a raft。
  - **Animals**：some teach movement skills through challenges（squirrel traversal challenge…），others can become companions（earn a hare's trust to travel faster）。
  - **Map / Wayfinder**：open the map to check where ingredients can be found；place a custom marker；Wayfinder guides your mouse；change tracked objective in the game menu。
  - 物理玩具：rafts, skateboards, bubbles, balloons…；**Field Guide** in the game menu = controls + short clips。
  - 控制器：DualSense 与 Xbox mapping 见 Steam 指南 3849203099 / 3849206844；"on-screen button prompts currently display using the Xbox/Steam layout"。
  - 人数：**solo, two-player local split-screen, or online with up to four players**；"**The total team always adds up to four mice: solo players have three Shades; two human players have two; three have one; and four human players make a full team.**"
  - **Reaction Wheel** 可传送到另一个玩家或与 Shade 换位；Shades 有编号，**Q/E** 或 **D-pad Left/Right** 循环。
  - 混合：two people split-screen on one device + 在线其他人；"Split-screen supports up to two players per device, and online sessions support up to four human players in total."
  - **无内置语音聊天**；Pointer System + visual commands（默认 **G 和 F** 键盘；**RT/R1** 和 **Y/Triangle** controller）。
  - 故事：kind witch fallen ill；follow letters from people who need help, discover her memories, restore harmony。**Non-linear**；defined ending 不随早先选择改变。
  - **No combat**："You may encounter adversaries, but traditional combat is not the solution. Some can be avoided or distracted, and others might even become friends."
  - 地点：inspired by Northern Sweden — forests, meadows, misty wetlands, rocky coastlines。
  - 音乐：Frida Johansson & Henrik Oja（Unravel）；soundtrack on Spotify（album 45NyRwvTwg23HCzk3b2QSM）。
  - 角色外观：hats, neck accessories, backpack customizations, fur colours → **Customization Station**。
  - Engine：**Unreal Engine 5**；Languages：**12 种**（English, French, German, Italian, Japanese, Korean, Portuguese (Brazil), Russian, Simplified Chinese, Spanish (Spain), Traditional Chinese, Ukrainian）。
  - 联系：Knights Peak contact@knightspeak.com；creator program creators@my.games。
- **Controller Mapping – PlayStation & Xbox**（norbertlitwinski，2026-12-01）：https://steamcommunity.com/app/3161310/discussions/0/563675011759667433/ — 帖子 + 评论：开发者 12-11 回复正加 PS DualSense UI 支持，需在 Steam controller 设置里 **禁用 Steam Input**；已知限制：主菜单 P2 仍显示 Y，controller settings 仍显示 Xbox 映射。
- **Steam Only Multiplayer – A Step-by-Step Guide**（norbertlitwinski，2026-12-17）：https://steamcommunity.com/app/3161310/discussions/0/415057721650366005/
  - 首次启动后 Online Multiplayer 菜单 问选 Steam Only 还是 EOS；选 Steam Only 需关闭并重启游戏；之后 Settings → Gameplay → Online Multiplayer 可切换；切换后需再重启一次。
  - **Crossplay On/Off**（EOS 模式下）：Crossplay On = 跨平台（同版本）；Crossplay Off = 仅本平台。
  - **Public Game**（浏览列表，可搜索名字，显示人数）/ **Friends Only**（Steam Friends List 直接加入，或 Join Friend Online 用 Epic Friends；host 也可通过 Steam Friends List 邀请）。
  - Hosting：新开或 load 任何已有存档（含 solo 存档）；可设 Session visibility（Public / Friends Only）与 Crossplay。
- **Hela - Patch Notes and Updates**（norbertlitwinski，2026-12-01）：https://steamcommunity.com/app/3161310/discussions/0/563675782654069622/ — 置顶补丁汇总帖。
- **Bug Reporting & Technical Support**（norbertlitwinski）：https://steamcommunity.com/app/3161310/discussions/0/563675011759658395/ — 官方 bug 反馈入口。
- 另：中文置顶帖「Epic账号绑定与多人在线联机&防晕3D教程&反馈通道」（用户帖）：https://steamcommunity.com/app/3161310/discussions/0/563675011759641345/ （不作事实依据）。

### O6：A 官方 — helagame.com 官方网站 + support.my.games/hela
- URL：https://helagame.com/ （41,008 字节，2026-12-24 抓取，HTTP 200）；https://support.my.games/hela/ （30 KB）
- 标题：*Hela | Adventure Together on Nintendo Switch 2, PS5, Xbox Series X|S & PC*。
- 关键文案：「Your Froggy Companion — Rely on your trusty froggy backpack to glide, climb, and swing through the environment.」「Gather and Brew — Collect magical ingredients and brew potions to **heal the witch** and help the village folk.」「Play Your Way — local split-screen or online co-op, or enjoy the full adventure on your own.」「A Whole World to Explore — a seamless, handcrafted world inspired by Scandinavian landscapes.」「Become a Witch's Familiar — play as a brave little mouse on a quest to help a kind witch and the village she watches over.」
- 外链：Steam https://store.steampowered.com/app/3161310/Hela/ ；PS Store concept/10012485；Xbox https://www.xbox.com/games/store/hela/9nmbdprkk1xf ；Nintendo https://www.nintendo.com/store/products/hela-of-mice-and-magic-switch-2/ ；Discord https://discord.gg/TkTj4xNfSX ；YouTube https://www.youtube.com/@WindupGames_SE ；X https://x.com/helathegame
- 页脚：© 2026 MY.GAMES B.V.
- support.my.games/hela：My.Games 支持站（categories: In-game Issues / FAQ / Privacy Policy / Reporting and Content Moderation / Payments issues / Technical issues；有 Bug Reports 表单）。

### O7：A 官方 — 发行商官方公告（Kinda Brave Entertainment Group NV 新闻稿，2026-12-04，Cision）
- URL：https://news.cision.com/se/kinda-brave-entertainment-group-ab/r/hela--of-mice-and-magic-far-positivt-mottagande-fran-internationella-spelmedier-och-spelare,c4432910
- 抓取日期：2026-12-24（WebFetch）
- 要点：2026-12-01 全球发售；**OpenCritic 30 reviews average 78/100**；Metacritic critic: **Switch 2 83 / PC 81 / PS5 76**；Metacritic user PS5 9.1；**IGN 8/10**；PlayStation Store user 4.05/5；Steam 总结 **Mostly Positive**（文本无精确百分比）；Chart：Steam 全球 Top Sellers 高位、PS Store 多市场高位（未给销量数字）；开发者 Windup Games（Kinda Brave Entertainment Group 旗下），发行 Knights Peak。
- 冲突记录：该新闻稿的 Metacritic 分数（Switch 2 83 / PC 81 / PS5 76）与 2026-12-24 直接抓取 Metacritic 页面（**PS5 75（18 reviews）/ PC 81（15） / Xbox Series X 78（4） / Switch 2 71（7）**；user PS5 8.1 based on 71 ratings）不一致 —— 评测数仍在增长，正文以 12-24 抓取页为准并注明。

### O8：A 官方 — 官方支持站 FAQ 分类页
- URL：https://support.my.games/hela/game （In-game Issues：Bug Reports / How to create video clips/screenshots…）
- 无进一步文字 FAQ 内容（JS 驱动），用作 bug 反馈入口引用。

---

## 社区源（B 级，C1–C4）

### C1：B 社区 — helaofmicemagics.wiki（独立 fan wiki，sitemap 32 URL，最后更新 2026-11-22 / 12-06）
- URL：https://helaofmicemagics.wiki/ ；各页如 /guides/getting-started/、/guides/potion-recipes/、/guides/abilities/、/guides/achievements/、/guides/brewing-remedies/、/guides/froggy-backpack/、/players/co-op-guide/、/players/shade-system/、/updates/release-date/、/updates/harmony-edition/、/tools/system-requirements/、/tools/game-pass-and-price/、/guides/rituals/、/guides/glimmer-guide/、/guides/main-story-walkthrough/、/guides/almost-lovers/、/guides/summer-memories/、/guides/sea-cave-puzzle/、/guides/demo-walkthrough/、/guides/controls/
- 抓取日期：2026-12-24（全部 HTTP 200）
- 要点（**社区口径**，须与官方交叉；官方未证实的标 community）：
  - 版本信息：PS5 / Xbox Series X|S / Switch 2 / PC (Steam app 3161310, Epic, Xbox PC)；Game Pass day one；$29.99 / £24.99 / €29.99 list，**Steam 15% launch discount ($25.49)**（现已结束，12-24 商店页为 $29.99 无折扣）；ESRB Everyone / PEGI 3；Unreal Engine 5。
  - 流程：prologue **Arctic Tonic**（~25 Glimmer + Sticky Bun Mushrooms + Arctic Starflowers）→ **Learn to Glide**（Owl altar）→ …。
  - 社区配方表（**全部标 Community，[Unconfirmed] vs 官方**）：
    - Arctic Tonic：25 Glimmer, 3 Sticky Bun Mushroom, 5 Arctic Starflower；feed → add → gong ×2 → collect。
    - Flying Soup：25 Glimmer, Essence of Owl, 6 Cloudberry, 3 Cornflower；gong ×1 → essence → stir ×1 → berries/flower → gong ×1。
    - Recollector：50 Glimmer, Lasting Token, 5 Forget-Me-Not, 3 Resin Bead。
    - Tailwind：50 Glimmer, Strong Token, Sea Cave Rumble, 5 Devil's Teeth（25+25 feed；gong, strong token, bellows 3, stir 1, Sea Cave Rumble, feed 25, bellows 5, stir 3, 5 Devil's Teeth, gong 3, phial）。
    - Matchmaker：50 Glimmer, Bold Token, Passionate Token, 4 Longing, 5 Rose Petals。
    - Jump Mixture：25 Glimmer, Essence of Squirrel, 4 Fly Agaric, 4 Feather。
    - Plunge Boost：25 Glimmer, Essence of Fox, 6 Bone。
    - Stamina Stir：25 Glimmer, Essence of Moose, 4 Lily, 5 Ravine Ore。
    - Stamina Slurp：50 Glimmer, 5 River Waxcap, 5 Chanterelle。
    - Secret Brew (Little Chef)：25 Glimmer, 4 Seashells, 5 Field Poppies, 3 Thistles, 6 Fireflies。
  - 能力 altar 位置（社区）：Owl→Stenvattnet 东北；Squirrel→女巫屋对面/东侧；Fox→Toskahola 北；Moose→Straglaten；Hare→Harang/Haräng；Pike→Stenvattnet Lake；Magpie→Lillbacken 东侧。
  - Shade：最多 3 个（单人），PC 上 **hold Q** 创建、tap 切换、**hold Z** 清除；4 体预算表（1 人 + 3 影子 = 4）；lasso bridges / anchors / catapults / glide extension；Bumper wheel on pad。
  - 仪式：难度 1–3 星，8 Glimmer（demo）；retail 社区称每仪式 5 / 10 / 15 Glimmer（★/★★/★★★）。
  - 另外社区数据：demo 2026-10-08 上线，约 11-09 关闭；Ansjön 地区；demo 6 个仪式、4-plate Shade door、48 Glimmer 火堆。
  - 截图与视频仅作参考，不复制。

### C2：B 社区 — helawalkthrough.com（独立 walkthrough 站，sitemap 88 URL，游戏版本 1.3.1，更新 2026-12-21）
- URL：https://helawalkthrough.com/ ；/walkthrough/ /how-to-play/ /rituals/ /remedies/ /abilities/ /animal-friends/ /achievements/ /co-op/ /platforms/ /release-date/ /demo-walkthrough/
- 抓取日期：2026-12-24（全部 HTTP 200）
- 要点（**社区口径**）：
  - 主线约 **4h13m** 到结局（视频 CC 4:12:05），约 33 个仪式途中；游戏约 **99 个仪式**（该站覆盖 98）。
  - 主线门：**23 rituals + 3 Harmony**（Dark Voice / Summer Memories / Almost Lovers 各给一个 Harmony 与 remedy：Tailwind / Recollector / Matchmaker）；主线 **The Hidden Instrument** → 结局（**The World Is Yours**）。
  - 操作（PC demo 提示）：Talk/pick up/ritual **F**；Jump / double jump **Space**；Glide **hold mouse button** in air；Grab attach point & swing **hold mouse button**；Plunge **Left Ctrl** in air；Create Shade **hold Q** / swap **tap Q**；Remove Shades **hold Z**；Current objectives **Tab**；Quest log **Esc**；Skip cutscene **Space**。
  - 仪式：**golden keyhole marker** 按 F 开始；卡上显示名字、1–3 星、奖励、目标、几只鼠；demo 例：Hit all targets in time / Keep a mouse in every target；完成 **Ritual Complete!**；失败按 F reset。
  - 奖励：★5 / ★★10 / ★★★15 Glimmer（retail）；demo 8 Glimmer。
  - Remedies 表（社区）：Arctic Tonic（25 Glimmer；恢复女巫）、Flying Soup（Glide）、Stamina Sip（25；Essence of Moose ×1, Lily ×4, Ravine Ore ×5）、Jump Mixture（Double Jump）、Stamina Slurp（50）、Tailwind（50；stormy winds）、Recollector（50；move and throw fleeting objects）、Matchmaker（50；magnetic attraction）、Plunge Boost（25；Plunge）、???（secret recipe）。
  - 动物：hare / magpie / pike 可骑 / 游泳 / 飞；owls、foxes 是威胁（避免 / 分心）。
  - Steam Only / Crossplay 切换：见 O5（社区复述一致）。
  - 平台：PS5 Pro Enhanced；Xbox Series X|S Optimized（4K HDR10 60fps+）；Switch 2（game-key card 实体）；**Steam Deck Verified（2026-12-06 查）**；无 PS4 / Xbox One / 原版 Switch / macOS / Linux；Xbox 在线需 Game Pass Essential/Premium/Ultimate；PS Plus 要求 store 未写；Xbox Play Anywhere [社区]。
  - 分屏：主菜单第二手柄按 **Y** join；左键鼠 + 右手柄；Steam Remote Play Together 支持（Steam 商店 categories 有 Remote Play Together，官方）。
  - 存档：**Steam Cloud**（官方 categories）。

### C3：B 社区 — Steam 社区指南（10 条，2026-12-24 抓取 guides.html）
- URL：https://steamcommunity.com/app/3161310/guides/
- 10 条：3849363975 Dagnarus「100% Walkthrough and All 30 Achievements」；3849370696 Dagnarus「All 30 Steam Achievements」；3849356721（俄文 100%）；3849370673（俄文成就）；**3853969893 Nedax「Hela Heroes — Chipmunk & Skunk」（mod：offline solo 或 local split-screen 可玩 chipmunk / skunk）**；**3849076183 WarsheepGER「Remove Depth of Field in Hela」**；**3849190494 WarsheepGER「Disable Loud Startup Intros」**；3849676333（俄语配音 mod）；3849301708（PS 图标 mod）；3855461820 HelaPad 2.0（手柄镜头加速 [社区]）。
- 注：指南详情页正文因 Steam 频率限制未抓到（页面落回 landing），仅列表页标题/摘要可用 —— 正文不引用其未读内容。

### C4：B 社区 — Steam 讨论区（普通用户帖，2026-12-24 抓取 discussions.html）
- URL：https://steamcommunity.com/app/3161310/discussions/ （General Discussions 180 个 active topics）
- 可作线索但不作事实依据的帖子：Inverted option for glide controls；Trying to join friend on Switch 2, unknown network error；Music Box Key；Toad altar eye bug?；Chat 等。
- 另：Steam 评测汇总 Mixed 69% of 669（同 O1；具体评测文本未抓到，不引用）。

## 媒体源（C 级，M1–M2，只作旁证）

### M1：C 媒体 — Metacritic 页面
- URL：https://www.metacritic.com/game/hela-of-mice-and-magic/
- 抓取日期：2026-12-24（WebFetch）
- 要点：PS5 75（18 critic reviews；61% positive / 39% mixed / 0% negative）；PC 81（15）；Xbox Series X 78（4）；Switch 2 71（7）；User score PS5 8.1（71 ratings；70% positive / 18% mixed / 11% negative）；release Dec 1, 2026。

### M2：C 媒体 — CGMagazine PS5 Review（Steam news feed 转载摘要，2026-12-01）
- URL：https://steamstore-a.akamaihd.net/news/externalpost/CGMagazine/1850460853002794
- 摘要：collectathon 类，借 Spider-Man 荡蛛丝与 BotW 的攀爬 / 体力；"an enjoyable, and almost disgustingly cute, collectathon"；基于 Northern Sweden 的 wooded valley。仅摘要可见，非全文。

---

## 官方未公布 / 待验证（正文必须标 [Unconfirmed] 或 Community）

- 各配方的精确食材数量与 gong/stir 步数（官方 FAQ 只确认配方名与「每配方步骤不同」，食材表为社区攻略站 C1/C2）。
- 99 个仪式的完整清单与位置（社区 C2）。
- 区域名（Stenvattnet / Toskahola / Straglaten / Harang / Lillbacken / Ansjön 等）与 altar 位置 —— 社区 C1/C2。
- 全程时长（社区 playthrough 约 4h13m）；主线 23 rituals / 3 Harmony 门槛（社区 C2；官方只确认 The World Is Yours = Finish the main story）。
- 主机奖杯数量（PS/Xbox）是否同为 30 —— [Unconfirmed]，未抓到 PlayStation Trophy / Xbox Achievements 页面。
- Steam Deck Verified 评级 —— 社区 C2 称 Verified（2026-12-06 查），官方 news 只确认 demo 可在 Steam Deck 玩。
- 跨平台存档 / 跨进度 —— [Unconfirmed]（官方只列 Steam Cloud）。
- 具体评测文本（Steam）—— 未抓到，不引用。
- demo 结束日期：官方 News 说延长至 November 9；社区 C1 说约 11-09 关闭 —— 一致。
- Steam 评测：Mixed (669) 69% positive 于 2026-12-24 抓取；数值每天变化，正文须写抓取日期。
- 价格：US $29.99（Steam 12-24 无折扣）；其他区货币不同；社区说的「15% launch discount $25.49」是发售期活动，已结束。
- 发售 1.0 版号：官方称 1.3（12-11）、1.3.1（12-17），未单列 1.0 / 1.1 / 1.2 补丁帖 —— 只写 1.0 发售日 + 可见补丁。
