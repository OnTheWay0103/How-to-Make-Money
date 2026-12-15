# Guns of Eschaton — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-15**（除另注）。层级：**A 官方（O）** / **C 编辑媒体（E）** / **B 社区（B）**。
> 对应矩阵：`keyword-results/gunsofeschaton-matrix.md`（8 篇 P0 + `/tier-list` + `/faq`）。
> 规则：所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 口径冲突已记：Steam appdetails `release_date` = **Dec 7, 2026**；官方新闻稿（2026-10-15 / 2026-12-08）、PS Store、Xbox Store = **December 8, 2026**。两处均为官方口径，正文并列，不擅自只写一个。
> 社区源（GameTrek / gunsofeschatongame.wiki / gunsofeschaton-guide.wiki / Into Indie Games / Fextralife）**不作官方事实依据**，正文引用一律标 Community 或 [Unconfirmed]；Fextralife 是官方公告点名的合作 wiki，但正文与数据仍不照搬。
> 主要冲突：Xbox 商店能力标签写 “Xbox cross-platform multiplayer and co-op”，而官方 Steam 公告（Dec 8 / Dec 10 / Dec 14）明确 **no crossplay / same platform** → 正文以官方公告为准并注明冲突。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — https://store.steampowered.com/app/3734220/Guns_of_Eschaton/ ；API：https://store.steampowered.com/api/appdetails?appids=3734220&l=english&cc=us
- 抓取日期：2026-12-15（`curl` 直连成功；API 返回 `success:true`；商店页 HTML 与 API 对照）
- 关键内容：
  - 名称 **Guns of Eschaton**（steam_appid 3734220）；developer **Eschatology Entertainment**；publisher **4Divinity**；type game；is_free false；controller_support **full**；website `https://www.4divinity.com/gunsofeschaton`。
  - `release_date`：**Dec 7, 2026**（coming_soon=false）。
  - `price_overview`（cc=us）：USD **initial 4999 / final 4499**，discount_percent **10**（$49.99 → $44.99），抓取日期 2026-12-15。
  - 平台：`windows: true`、`mac: false`、`linux: false`。
  - `genres`：**Action**、**RPG**；`recommendations.total`：**597**（2026-12-15）。
  - 商店页评测摘要（HTML）：**Mostly Positive — 73% of the 597 user reviews**；共 597 条。
  - 商店页标签（HTML，抓取 20 个）：Souls-like, Co-op, Western, FPS, Action, Alternate History, Realistic, Stylized, Shooter, 3D, First-Person, Atmospheric, Online Co-Op, Investigation, Lore-Rich, Bullet Time, Character Customization, Choices Matter, Combat, Controller。
  - `categories`：Single-player(2)、Multi-player(1)、PvP(49)、Online PvP(36)、Co-op(9)、Online Co-op(38)、Steam Achievements(22)、Full controller support(28)、Steam Trading Cards(29)、Custom Volume Controls(68)、Playable without Timed Input(74)、DualShock Controller Support(55/56)、DualSense Controller Support(57/58)、Stereo Sound(69)、Surround Sound(70)、Steam Cloud(23)、Family Sharing(62)。**未列 Shared/Split Screen / Remote Play Together / Workshop**。
  - `supported_languages`：**English（full audio）**、Russian、French、German、Spanish - Spain、Japanese、Polish、Portuguese - Brazil、Simplified Chinese、Ukrainian、Belarusian、Italian、Korean、Spanish - Latin America、Traditional Chinese、Turkish（共 16 种，带 `*` 的英语标 full audio）。
  - `dlc`：**[4876450, 5130460]**（见 O3 / O2 说明：前者是付费 DLC，后者是免费 Demo）。
  - `short_description`："This soulslike FPS pulls you into an apocalyptic Western by the legendary Viktor Antonov: a land of dust, blood, and horror. Study your enemies, count your bullets, forge your own style with gunpowder and prayers. Solo or in co-op—go West, gunslinger, go West and die with the country!"
  - `about_the_game` 要点（原文关键句）：
    - "Guns of Eschaton is a **first-person soulslike shooter** set in an apocalyptic Western by legendary art director **Viktor Antonov** (Half-Life 2, Dishonored, Prey, Fallout 4, Wolfenstein: The New Order)."
    - "You are almost ordinary: fragile, outmatched, and surrounded by a dying world full of monsters... a Colt, the instincts of a killer, and the will to make it home"
    - "This is not a fast-paced shooter where victory comes from reflexes alone. **Every bullet matters.** Every gun has its own character. Every monster has a weakness."
    - "Study your enemies. Identify their weaknesses. Commit to every action with intent... adapt your tactics with **different bullet types, calculated parries and dashes**, mystic abilities granted through occult means..."
    - "**Weapons**: Wield an arsenal of **more than 20 weapons** built around the feel, limitations, and brutality of **19th-century firearms**... every weapon has a character of its own."
    - "**Builds**: Forge your own playstyle from **active and passive abilities, custom bullets, talismans, armor, consumables, and the powers of three sacramental paths**. Learn tricks from legendary gunslingers and iconic figures of the Wild West era."
    - "**Bullets**: Choose the right bullet for the right monster. **Treat your revolver cylinder as a row of consumables—or as the timeline of your battle plan.**"
    - "**You're not alone**: ... **Full-fledged single-player and co-op gameplay** allows you to experience the story your way or step into **PvP** and become a threat to others..."
    - "**Factions**: The factions you face are rooted in real mythologies - all twisted by the apocalypse."
    - "**An occult apocalyptic West**: The Wild West has fallen into a mystical and spiritual apocalypse known as **“The Burning”**. Across ruined settlements and forgotten frontiers, reality bends beneath ancient forces, competing faiths, and impossible myths."
    - "**Codex**: Use a **hand-drawn Cherokee Codex** to study enemy behavior, weak points, anatomy, rituals, and hidden rules. Lore is not just decoration; **lore is your weapon**."
    - 结尾："You will die. Inevitably. You will rise. Inevitably. **The Black Rider** will still be ahead. The world will still be burning. The revolver will still be in your hand. There is only one way to end it."
  - `pc_requirements`：
    - Minimum：64-bit Windows 10 or above；Intel Core i5-8600K or AMD Ryzen 5 2600X；16 GB RAM；NVIDIA GeForce GTX 1070 8GB or AMD Radeon RX Vega 56；DirectX 12；45 GB available space；Windows Compatible Audio Device；**SSD required**。
    - Recommended：64-bit Windows 10 or above；Intel Core i7-9700K, AMD Ryzen 7 3700X or higher；16 GB RAM；GeForce RTX 3070 8GB, AMD Radeon RX 6700 XT 12GB or higher；DirectX 12；45 GB；SSD required。
  - 媒体：`screenshots` 12 张（Steam CDN）；`movies` 7 条（Guns of Eschaton - Co-Op Trailer / Launch Trailer / Most Wanted Trailer / Release Date Trailer / Co-Op Mode Gameplay Teaser / Announcement Trailer / Gameplay Video）。
  - **Steam Deck**：appdetails 未返回 Deck 兼容字段，商店 HTML 无 “Steam Deck” 文案或徽章 → 评级 **[Unconfirmed]**（社区说法见 B 级）。

### O2：A 官方 — Steam Demo（appid 5130460）：https://store.steampowered.com/app/5130460/ ；API：https://store.steampowered.com/api/appdetails?appids=5130460&l=english&cc=us
- 抓取日期：2026-12-15（API `success:true`）
- 关键内容：
  - 名称 **Guns of Eschaton Demo**；`type`: **demo**；developer Eschatology Entertainment；publisher 4Divinity；`release_date`: **Oct 5, 2026**；免费（`price_overview` 无 / is_free 未设但为 demo）。
  - 描述要点：standalone adventure crafted just for the demo；"It is not the campaign's opening chapter, nor is it a slice of the full Guns of Eschaton experience."；完整版会从 West 到 East 横跨 burning Old South，有更大武器库、更深 buildcrafting、更多敌人/派系/地点/occult powers；列出完整版特征：more than 20 weapons（19th-century firearms）、right bullet for every monster / revolver cylinder as timeline、study enemies、abilities/custom bullets/talismans/armor/consumables/sacramental powers、occult apocalyptic West。
  - Steam 主商店页（O1 HTML）有 “Download Guns of Eschaton Demo” 入口（抓取 2026-12-15）。

### O3：A 官方 — Steam Pay to Lose DLC（appid 4876450）：https://store.steampowered.com/app/4876450/ ；API：https://store.steampowered.com/api/appdetails?appids=4876450&l=english&cc=us
- 抓取日期：2026-12-15（API `success:true`）
- 关键内容：
  - 名称 **Guns of Eschaton - Pay to Lose DLC**；`type`: **dlc**；developer Eschatology Entertainment；publisher `4 Divinity`；`release_date`: **Dec 7, 2026**；`price_overview`（cc=us）：**$10.99**（initial=final=1099，discount_percent 0）。
  - 背景原文："The Hounds once aided a rebellion... The rebels weren't legendary marksmen or heroes... Very poor weapons. Perhaps that's why they died. The Hounds kept their weapons as mementos. Now they can be yours."
  - 内容定位："Instead of offering advantages, this collection introduces **eight equippable items** designed to make your runs more demanding... No advantages. No mercy."
  - 8 件内容（原文）：**Tough Customer**（A stubborn hammer must be forcefully cocked before every shot）；**Rabid Animal**（An unstable firearm that may discharge unexpectedly）；**Lacking Conviction**（An unreliable revolver prone to repeated misfires）；**Blind Faith**（Damaged mechanics obscure your vision with sparks and smoke when firing aimed shots）；**Unwelcome Suitor**（A cracked barrel pulls recoil to the right）；**Grumpy Auntie**（Damp ammunition may cause a delayed shot）；**The Last Ember**（A cursed talisman that punishes mistakes with hellish fire）；**Braggart's Hat**（A cool-looking hat that makes everything harder）。
  - 注：Steam `dlc` 数组里另一 appid **5130460** 的 type 是 demo（O2），不是 DLC。

### O4：A 官方 — Steam 官方公告流（Steam News API + 公告页）
- API：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3734220&count=30&maxlength=0&format=json （抓取 2026-12-15，返回 30 条）
- 抓取日期：2026-12-15（公告正文来自 News API；单条 canonical URL 已验证 HTTP 200）
- 关键公告（标题 / 日期 / URL / 要点）：
  - **2026-12-14「Guns of Eschaton Free Demo is back」** https://steamcommunity.com/games/3734220/announcements/detail/1851729137129833
    - 免费 Demo **已回到 Steam**（12-09 下架后）；"When we took it down on December 9, we said we'd bring it back once we could."
    - Demo 内容："A standalone adventure made just for the demo. It isn't the opening of the campaign"；"**About an hour** in the **Desert & Canyon of the Dead**, with **Hounds' Camp** and the **Eye Angel boss** at the end. Many players replay it to try other builds."；"**It's single-player only.** Co-op and invasions are in the full game."；"Demo progress doesn't carry over to the full game."
    - 新手要点原文："It's a slow, deliberate soulslike shooter. You **reload by hand, cock the hammer and hit weak points in the right order**. Headshots alone won't save you"；"There's **no jump button**. You **dash**, and you **climb where the game shows you**."；"Your **crosshair turns yellow** when it's on the next weak point. Make the crosshair a bit bigger in Settings and it's easier to see."；"Watch your step: **falls hurt more than you'd expect**."；"Set up the controls and field of view in Settings before you ride out."；"Need more FPS? **Lower Screen Percentage in Settings → Graphics**, or **turn on DLSS on NVIDIA cards**."（链接 DLSS guide）
    - 完整版：可 2 人合作（Steam、PlayStation、Xbox）"**There's no crossplay.**"；"**Invasions can now be turned off: Multiplayer → General → Allow Invasions.** In co-op, the Host's setting applies."；"In co-op, **story progress stays with the Host**, and the Guest keeps everything they earn for their character."；crash report `support@ee.games`。
  - **2026-12-11「Hotfix 1.0.3.3 | Unstuck Button & More」** https://steamcommunity.com/games/3734220/announcements/detail/1851729137120404
    - New：pause menu (Esc) 新增 **Unstuck** option；leave controls unbound 时保存设置/关闭菜单会警告；更新 Multiplayer 菜单里 Allow invading in co-op 设置说明。
    - Co-op：Slow Anger's Serenity 计时到点正确结束且音乐不再无限循环；Epiphany's Soul Obliteration 对 ally 生效；quest items 不再在 Host 交任务时从 Guest 背包消失；Guest 在死亡画面被 Host 踢出不再丢 HUD。
    - Weapons & Mechanics：**custom bullets no longer vanish after firing and reloading Raiders**；Hunter's **Frontier Arsenal**：selling ammo loaded in your weapons no longer costs Loadout points。
    - Enemies & Combat：enemies who call you to a duel now fight back if you shoot them before duel；**Mambo Dezòd's** health bar no longer disappears if you die during their darkness attack。
    - UI：gamepad 商店不能重复选已买物品；F 与 Esc 同按不再卡对话。
  - **2026-12-10「Co-op Progression Explained」** https://steamcommunity.com/games/3734220/announcements/detail/1851729137115840
    - invasion toggle live：**Multiplayer → General → Allow Invasions**；Guest 时 Host 设置生效；**Invasions stay on by default**。
    - **Co-op is for two players.** Host invites Guest；connect via **password**, **public matchmaking**, or **platform friends list (Steam, PlayStation, Xbox)**；**There's no crossplay**；Guest summoned at a **Campfire**；enemies get tougher；Guest stronger than Host → some stats scaled down for session；revive fallen partner with a **charge of your essence flask**；**friendly fire is on**；disconnect → Guest can rejoin without restarting。
    - Guest 带走：**Memory for every enemy and boss killed**（both players earn it）、**Experience**、unique weapons、talismans、key items、**Boss weapons**（Host trades boss trophy 时 Guest 同样获得）、own loot、**level and abilities**、**Mementos and items for the Hounds**、**Achievements**；Host 保留：story and world progress、key story decisions；Guest 可在任何进度加入 Host；Host 进度不覆盖 Guest 世界；重打 boss 得自己 trophies，已有 unique item 转为 **Recollection**。
    - Solo invasions：只在 **“Buffalo-Grip” Pills** effect active、Multiplayer 与 Allow Invasions 都开时；击败 boss 自动触发；也可自己服 pill；关掉 Allow Invasions 即可安静。
  - **2026-12-10「Hotfix 1.0.3.2」** https://steamcommunity.com/games/3734220/announcements/detail/1851729137114738
    - Multiplayer：新增 disable invasions 选项；Host 关闭时其他玩家不能入侵 co-op session。
    - Inventory：Memory fragments and recollections 按 quest/storyline 分组。
    - Bug fixes：long range enemy accuracy；**Warrior's whip attack** 方向修复；**Dynamite Bundle and Dynamite Stack** 持握穿模；Whistle 在 tutorial cutscene 退出时丢失。
  - **2026-12-09「⚔️ Co-op Invasions: What We Found and What's Coming」** https://steamcommunity.com/games/3734220/announcements/detail/1851729137111936
    - 官方数据（首发数日）：**About 3.6% of all players have been invaded**；多数只被入侵一次、少数两次；co-op 是入侵者最常出现处，**>80% of co-op players never crossed paths with one**；**Hosts win 42% vs invaders 34%**，其余 disconnect。
    - 即将加 **turn off invasions in co-op**（Host 在 Multiplayer menu 设置）。
  - **2026-12-09「Hotfix 1.0.3.1 | Co-op Campfire, Codex & More」** https://steamcommunity.com/games/3734220/announcements/detail/1851729137111485
    - Co-op Campfire：Host/Guest 都近 Campfire 时不再触发同步状态；Hounds' Camp 内另一玩家只要在 camp 内即可用 Campfire。
    - Combat & Weapons：**Quicksilver** 不再在装备 **Lazy Cock talisman** 时自行走火；**Red Dog's cylinder** 在 Campfire 休息后不再显示为空；**Nosological Survey** mark 随敌人消失；澄清 **Mercy Bullet** 描述（不是 instant kill）；澄清 **Silver Bullet** 描述；Demon Knife 体力不足时有音效 cue；Codex 目录打不开修复；若本地化修复。
    - Co-op 敌人/视觉 desync 修复。
  - **2026-12-08「Thank you, demo players! Plus what to know before you buy」** https://steamcommunity.com/games/3734220/announcements/detail/1851095567592534
    - Demo 于 **00:00 AM PT on December 9** 从 Steam 下架（后于 12-14 回归）；"once we can get the demo caught up, we'll do our best to get it back in the saddle."
    - 玩法提醒："slow, deliberate souls-like shooter... reload by hand, cock the hammer, and hit weak points in the right order. **Headshots alone won't save you**"；"**There's no jump button.** You dash, and climb where the game shows you."；"You can play the **whole game in two-player co-op**. Join a friend through your platform's friends list on Steam, PlayStation, or Xbox."；"Co-op comes with invasions... once you've been invaded, no one can invade you again for **about 30 minutes**. Think of an invader as a mini-boss."；"**No crossplay. Co-op and invasions work with players on the same platform.**"；"In co-op, story progress stays with the host... only the host can make [key decisions]. The guest still keeps all the Memories, unique weapons, talismans and other key items they earn."；"On PC, check the system requirements, and if you need more FPS, try lowering Screen percentage in Settings → Graphics or turning on DLSS on NVIDIA cards."；"Your crosshair turns yellow when it's on the next weak point in the sequence"；"Lost? Talk to everyone in **Hounds' Camp**"；falls hurt；set controls/FOV；crash logs `support@ee.games`。
  - **2026-12-08「Guns of Eschaton Is OUT NOW!🔥」** https://steamcommunity.com/games/3734220/announcements/detail/1851095567590713
    - 上市公告；提到 **Pay to Lose Edition**（"additional items designed to make your journey more challenging"）与 Steam bundle 90419。
  - **2026-12-07「A True Hunter Comes Prepared – Explore the Guns of Eschaton Wiki!」** https://steamcommunity.com/games/3734220/announcements/detail/1851095567587750
    - 官方称 "**Our Fextralife Wiki** is here to help you get ready"，链接 `https://gunsofeschaton.wiki.fextralife.com/Guns_of_Eschaton_Wiki`；预告明日 Dec 8 发售。
  - **2026-12-07「Building The Apocalypse: Behind the Scenes of Guns of Eschaton - Part 4」** https://steamcommunity.com/games/3734220/announcements/detail/1851095567586805（devlog 最终篇：hellish train、views、secrets；"launches December 8"）
  - **2026-11-13「Building The Apocalypse - Part 2」** https://steamcommunity.com/games/3734220/announcements/detail/1849192144186930（Viktor 原则 "Let's take something strange and make it even stranger"；City of Machines 的 Alchemical Energy System 基于 Great Work 四阶段 nigredo/albedo/citrinitas/rubedo；Shapeshifter；**Bèt Chenné** 左轮装填系统；train 遭遇重做）
  - **2026-11-06「Building The Apocalypse - Part 1」** https://steamcommunity.com/games/3734220/announcements/detail/1848664643345328（Creative Director **Fuad Kuliev**、CTO **Dmytro Kostiukevych**、Viktor Antonov；**Unreal Engine** 原型/测试/实现；Manhunter 的 fan、four-armed gunslinger、Eye Angel 设计迭代）
  - **2026-12-03「Guns of Eschaton Launches December 8 – Watch Our New Trailer!」** https://steamcommunity.com/games/3734220/announcements/detail/1851095567575540（"launch of Guns of Eschaton on December 8"）
  - **2026-12-02「Guns of Eschaton Is Coming to PC Gaming Show: Most Wanted!」** https://steamcommunity.com/games/3734220/announcements/detail/1851095567569850（PC Gaming Show: Most Wanted，December 3）
  - 其他非官方媒体供稿（PlayGround.ru / Rock, Paper, Shotgun / PC Gamer / CGMagazine 等）出现在同一 News API feed，属 C 级媒体，仅作线索。

### O5：A 官方 — 4Divinity 官方产品页：https://www.4divinity.com/gunsofeschaton
- 抓取日期：2026-12-15（HTTP 200，Wix 页面，实取可见文本）
- 关键内容：
  - "AVAILABLE NOW For Consoles"；描述同一 Steam 短描述（soulslike FPS, apocalyptic Western by Viktor Antonov; "Solo or in co-op—go West, gunslinger..."）。
  - Pay to Lose DLC 说明与 8 件清单（与 O3 一致）：Tough Customer / Rabid Animal / Lacking Conviction / Blind Faith / Unwelcome Suitor / Grumpy Auntie / The Last Ember / Braggart's Hat；"No advantages. No mercy. Just eight more ways to suffer."
  - 版权：©2026 4Divinity Pte. Ltd.；Guns of Eschaton 与 Eschatology Entertainment 商标属 Eschatology Entertainment LTD。

### O6：A 官方（发行商新闻稿）— GamesPress 两篇
- 抓取日期：2026-12-15（WebFetch 成功）
- **「No Rest. No Peace: Guns of Eschaton Launches December 8, 2026」** https://www.gamespress.com/No-Rest-No-Peace-Guns-of-Eschaton-Launches-December-8-2026
  - 发布：dateline **October 15, 2026**（页面发布 10-16）；Launch **December 8, 2026**；平台 **PC, PlayStation 5, Xbox Series X|S**；Developer Eschatology Entertainment；Publisher 4Divinity（GCL Global Holdings Ltd. 的 publishing arm，Nasdaq: GCL）。
  - 定位："Western Soulslike FPS"；主角沿 "The Hound's Path"；features：Every bullet counts（Codex、timed parries、occult abilities）、Build your legendary gunslinger（progression、firearms、ammo types、powers、talismans、armor、consumables、synergies）、FPS gunplay meets Soulslike combat、Explore an occult apocalyptic West、Find your own way through the end times、Ride alone or together（full solo progression or co-op built around coordination）。
  - 预告片 `https://youtu.be/s0Oy3C-9bXE`；wishlist pages Steam/PlayStation/Xbox。
- **「Guns of Eschaton is Out Now on PC, PlayStation 5, and Xbox Series X|S」** https://www.gamespress.com/Guns-of-Eschaton-is-Out-Now-on-PC-PlayStation-5-and-Xbox-Series-XS
  - 发布 **December 8, 2026**；平台 PC / PS5 / Xbox Series X|S；Eschatology Entertainment 是 **75 professionals across eight countries** 的 remote studio；backers **GEM Capital, The Games Fund, KRAFTON**；CEO and Creative Director **Fuad Kuliev** 引语（"We've spent years building Guns of Eschaton..."）。
  - Combat built around "limited ammunition and slower reload speeds"、enemy study via Codex、precise timing、parries；buildcrafting：firearms、ammunition types、occult powers、talismans、armor、consumables、active/passive abilities；setting "The Burning"、travel along "the Hound's Path"；solo or **two-player co-op**。

### O7：A 官方 — PlayStation Store（US）：https://store.playstation.com/en-us/concept/10016017
- 抓取日期：2026-12-15（WebFetch 成功）
- 关键内容：
  - Release date **December 8, 2026**；Platform PS5；publisher **4Divinity Pte Ltd**；genre Shooter。
  - Price/Editions：**Standard Edition $49.99**；**Pay to Lose Edition $59.99**（includes game + Pay to Lose DLC）。
  - ESRB **Mature**: Blood, Language, Partial Nudity, Use of Drugs and Alcohol, Violence, Users Interact。
  - Online：**PS Plus is required for online play**；**supports up to three online players with PS Plus**；online play optional；1 player offline；PS5/PS Portal cloud streaming requires Premium。
  - Accessibility：8 项（volume controls、basic subtitles、stick sensitivity/inversion、play without button holds or adaptive trigger effects、control/tutorial reminders 等）；Voice English；14 screen languages。
  - 描述要点：first-person soulslike shooter set in apocalyptic Western；art direction Viktor Antonov；20+ 19th-century-style weapons；builds using abilities、custom bullets、talismans、armor、consumables、**three sacramental paths**；hand-drawn **Cherokee Codex**；full solo and co-op progression；PvP。
  - Player rating：**3.76 / 5 from 295 ratings**（非媒体评分）。

### O8：A 官方 — Xbox Store（US）：https://www.xbox.com/en-US/games/store/_/9NC7Z1Z6HW8R
- 抓取日期：2026-12-15（WebFetch 成功）
- 关键内容：
  - Release date **12/8/2026**；Price **From $49.99**；Editions：**Guns of Eschaton $49.99+**；**Pay to Lose Edition $59.99+**（includes base game + Pay to Lose DLC；DLC separately **$10.99**）。
  - Capabilities：**Online co-op (2–2)**；**Online multiplayer (2–3)**；**Xbox cross-platform multiplayer and co-op**（与官方 Steam 公告 no crossplay 冲突，见文末）；Single player；Achievements；Presence；**Cloud saves**；**Xbox Play Anywhere**；Handheld Optimized；4 accessibility features；14 supported languages。
  - **Console online multiplayer requires an eligible Game Pass plan**（是联网订阅条件，不是 Game Pass 入库）。
  - 描述要点：first-person soulslike shooter; 20+ 19th-century-inspired weapons; specialized ammunition; parries; dashes; mystic abilities; talismans, armor, consumables; **three sacramental paths**; solo and co-op progression; PvP; hand-drawn Cherokee Codex。

---

## 编辑媒体源（C 级，仅作口碑与对照，不作官方事实）

### E1：C 编辑 — Metacritic：https://www.metacritic.com/game/guns-of-eschaton/
- 抓取日期：2026-12-15（WebFetch 成功）
- 关键内容：**PC critic score 76 based on 16 critic reviews**；**PS5 71 based on 9 critic reviews**；**Xbox Series X: TBD based on 5 critic reviews**；PC **user score 8.0 from 22 user ratings**；页面列出 7 个媒体分数示例：100, 80, 78, 75, 70, 65, 65。评分动态变化，正文写 checked 2026-12-15。OpenCritic 同日未能直接读取 → **[Unconfirmed]**。

### E2：C 编辑 — PC Gamer 评测：https://www.pcgamer.com/games/fps/guns-of-eschaton-review/
- 抓取日期：2026-12-15（URL 在 Steam News API 中列于 2026-12-07；直接 WebFetch 只返回导航壳，正文未取得）
- 可核实信息：标题 **"Guns Of Eschaton review: A game world whose systems keep stacking, and whose intrigue keeps growing"**（Steam News feed，2026-12-07）。评分与其他细节未从页面正文核实 → 不引用具体数字；仅在 `review-roundup` 标注标题与日期。

### E3：C 编辑 — Creative Bloq 评测：https://www.creativebloq.com/reviews/guns-of-eschaton-review-viktor-antonovs-high-noon-hell-is-worth-the-pain
- 抓取日期：2026-12-15（WebFetch 成功；文章日期 **4 December 2026**；平台 PS5）
- 关键内容（原文摘录）：verdict："striking, strange western"、"deliberate, methodical gunplay"、"rewards patience and skill"；"**Overloaded boss fights can turn tense duels into slogs.**"；"**Clever weak-spot sequences make every shot count**"；"**Flexible builds drawing on all six Hounds.**"；"**Tough bosses can push you into grinding**"；"**Slow, fiddly opening hours.**"；"**Rewarding exploration, secrets and side stories.**" 未给出数字评分（excerpt 中无）。"six Hounds" 是官方商店页未列、但媒体评测确认的数量依据。

---

## 社区源（B 级，仅作社区线索/交叉核对，不作官方事实依据）

### B1：B Community — Fextralife 合作 wiki：https://gunsofeschaton.wiki.fextralife.com/Guns_of_Eschaton_Wiki
- 抓取日期：2026-12-15（官方 Steam 公告 2026-12-07 点名 "Our Fextralife Wiki" 并链接该 URL；本机直接抓取返回 000，未读正文、未引用其内容）
- 用途：仅证明官方合作 wiki 存在；正文/数据不照搬。另有多个独立社区 wiki（如 GameTrek、gunsofeschatongame.wiki、gunsofeschaton-guide.wiki、gunshot...）均非官方，只作线索。

### B2：B Community — GameTrek 社区攻略（WebFetch 2026-12-15 成功）
- **All Archetypes (Hounds) Guide**（页面显示 Last Updated **December 11, 2026**）：https://gmtreks.com/guns-of-eschaton/page/01M9B9BRAVN5PM72THPXADETG9
  - 六个 Hounds 表（社区整理）：**Sheriff (The Fool)**—parry duelist，Red Dog / Burden of Choice，Duelist Stance，Parry→Bullet Time；**Hunter (The Hermit)**—enemy researcher，Scoped Rifle / Burden of Choice，Enemy Research、See Through Walls、Special Ammo Preparation；**Deadeye (The Empress)**—trick shot，Duster，Coin/Bell Ricochets、Trick Shot Chains；**Warrior (Justice)**—close-range brawler，Ogoun / Unlikely Allies / Tomahawk；**Reverend (The Devil)**—chamber enchanter，any six-chamber revolver (Red Dog or Slow Anger) / Burden of Choice，Benedicto Armorum，explosive/plague/draining enchantments；**Bokor (The Magician)**—voodoo debuffer，Red Dog / Slow Anger，Plague and Curse Bullets，Gris-Gris Talismans。
  - 系统：Hounds = 能力池而非锁死职业；10 abilities each / 60 total / up to 5 equipped at once（社区）；Hounds' Camp NPC 分工（Hunter 武器升级；Deadeye 升级 Essence/Dust Flasks；Warrior 卖/装 Hound abilities；Bokor 卖 Gris-Gris/Curses；Reverend 卖 materials/rings/outfits/consumables/prayers）。
  - 命名弹药：Armor-Piercing Rounds、Silver Bullet、Wrath Rounds、Plague and Curse Bullets（社区）；命名武器：Red Dog、Burden of Choice、Scoped Rifle、Duster、Ogoun、Unlikely Allies、Tomahawk、Slow Anger（社区）。
  - 新手排序（社区）：Tier 1 Sheriff；Tier 2 Hunter, Warrior；Tier 3 Deadeye, Reverend, Bokor。
- **Beginner Tips & Tricks**：https://gmtreks.com/guns-of-eschaton/page/01M9B98EJKXJZA6A59K0F15G33
  - 社区细节：Codex 对准敌人翻到弱点顺序页（开书时不能射击）；Sequence Points 必须按序，乱序伤害低（例：Serviteur 左腿→右腿；Severed Lawman 左腿→左臂→头）；**Hunter's Vision** 教程后解锁，PC 默认 **Q**；**Stamina 只被防御动作消耗**（dodge/parry/sprint），射击不耗；parry 时机看敌人**武器闪光/上膛声**，成功时出现两条幽灵手臂；perfect parry 触发 **Bullet Time**；可以在装弹动画中 parry；初始 Duster 为六发左轮、逐发装填；特殊弹逐发装入弹巢，普通弹耗 Dust、特殊弹不耗 Dust；火堆（Campfire）恢复生命/Healing Flask/Dust、刷新区域敌人、快速旅行；**Memories** 死亡掉落、需回收；Campfire 升级三属性 Essence / Dust / Stamina；Hounds' Camp 通过 Campfire travel menu 进入；六 Hounds 与 10 abilities each（社区）。
- **gunsofeschatongame.wiki — Character Creation and Archetypes**：https://www.gunsofeschatongame.wiki/en/gameplay/character-creation
  - 社区结论：无外观自定义（"Gunslinger with No Name" 固定主角；外观改造未宣布），自定义是构筑层（archetype、passives、gloves、talismans、sacramental paths、attribute points）；Demo 有两个 archetype：The Sheriff 主动技能 **Quick and the Dead**；The Deadeye 前 Buffalo Bill 表演明星、Hounds 射击教练；talismans 例：Eagle Bone Whistle、Rooster Feathers；三条 sacramental paths 是最重的 build 承诺；build 方向提到 dynamite economy、three schools of magic、shotgun-and-whip melee、glass-cannon Fanaticism。
- **gunsofeschaton-guide.wiki — Best Builds**：https://gunsofeschaton-guide.wiki/guides/guns-of-eschaton-best-builds
  - 社区整理 5 个 Hounds（Sheriff、Hunter、Deadeye、Reverend、Bokor；未列 Warrior）；角色定位、co-op 配对建议（Sheriff+Hunter；Deadeye+Reverend；Bokor+Sheriff；Hunter+Reverend）；提到 Prayer Book（预设次序放技能）、Medallion（同时触发两个技能）；**未给出三条 sacramental paths 的名称**；Deadeye 于 **October 19, 2026** 加入 Demo（页面称 Build 3）；页面明确不给伤害数字/冷却/Dust 数值。
- **Into Indie Games — All Side Quests in Hatchet**：https://intoindiegames.com/walkthroughs/tips-tricks/guns-of-eschaton-all-side-quests-in-hatchet/
  - 社区整理 4 个 Hatchet 支线：
    1. **Sheriff's Quest**：Hound's Camp 的 Sheriff 选项 "About your Revenge"（到 Hatchet 后）；Rival's Corpse Camp → 废墟屋 → 过桥 → 左侧空地 → 记忆 → Doomed Lawman；需 Mercy Bullet 或 Illusory Realm 击杀 → 回 Hound's Camp。
    2. **Warrior's Quest**：Tyrant's Depot campfire 附近的 Warrior；矿道 → Mines Outpost → Bottomless Pit → Sacred Descent → Fog Gate → boss **Promethean**（建议 Dynamite Cluster）；之后处理 metal roots 心脏 → 回 Hound's Camp。
    3. **Bokor's Quest**：Town Hall 小房间的 Bokor；找 apprentice（Old Church，Iron Horse 后，Nightmare Realm 可见）；矿道隧道 → 谷仓 → Fog Gate → boss **Butcher**；回 Hound's Camp。
    4. **Hanged Man's Quest**：大 Saloon 脚手架旁倒挂的 Hanged Man（阳台上）；收集三件物品：**Doc's Old Revolver**（Saloon 后门蓝光）、**Silver Case**（往 Sheriff 任务方向沿铁轨、绞架附近帐篷左侧）、**Paper Flower**（Ragged Overlooks campfire 下铁轨向左、Horseshoe 敌人附近）。
  - 页面提醒 "Some of these quests can be easy to miss"；未提 Hunter/Reverend 任务；未列奖励。
- **Steam Community 页面**：https://steamcommunity.com/app/3734220/reviews/ 与 https://steamcommunity.com/app/3734220/discussions/ （curl 2026-12-15 HTTP 200；客户端渲染，未摘录具体帖子正文）→ 社区口碑与讨论入口，不作事实断言。
- **Steam Deck 社区说法**：多个社区指南页面称 Valve 标记 Unsupported，但 official Steam appdetails/商店 HTML 未返回 Deck 字段（O1）→ 正文写 [Unconfirmed]，不引用具体社区页面数字。

---

## 单页素材分节（P0 8 页，每页 ≥2 源且 ≥1 官方）

## release-date-platforms（目标词：guns of eschaton release date / console release date / ps5 / xbox release / release time）

### 来源 1：A 官方 — O1 Steam 商店页/API（appid 3734220）
- 抓取日期：2026-12-15
- 关键内容：`release_date` **Dec 7, 2026**（coming_soon=false）；平台 windows true / mac false / linux false；PC 最低/推荐配置（O1 明细）；`supported_languages` 16 种；`categories` 含 Single-player、Online Co-op、Online PvP、Steam Cloud、Family Sharing、Full controller support，不含 Shared/Split Screen；`genres` Action, RPG；评测 Mostly Positive 73% of 597。

### 来源 2：A 官方 — O2 官方新闻稿（GamesPress，Oct 15 / Dec 8）+ O7 PS Store + O8 Xbox Store
- 抓取日期：2026-12-15
- 关键内容：**December 8, 2026** 同步登陆 **PC（Steam）、PlayStation 5、Xbox Series X|S**；PS Store 页面 Release date December 8, 2026、ESRB Mature、voice English、14 screen languages、8 accessibility features；Xbox Store Release date 12/8/2026、14 supported languages、Handheld Optimized、Xbox Play Anywhere、Cloud saves。

### 来源 3：B 社区 — O4 Steam 官方公告（Dec 3 / Dec 7 / Dec 8 / Dec 14）
- 抓取日期：2026-12-15
- 关键内容：官方公告多次写 "launching December 8"（Dec 3、Dec 7 devlog "launches December 8"、Dec 8 "launching today"）；Dec 14 公告写 full game on Steam, PlayStation and Xbox；具体解锁小时与时区未在官方源中给出 → **[Unconfirmed]**。PS4/Xbox One/Switch 版本未公告 → **[Unconfirmed]**。

## price-editions-dlc（目标词：guns of eschaton steam price / ps5 price / gamepass / physical release / xbox store）

### 来源 1：A 官方 — O1 Steam API（cc=us，2026-12-15）
- 抓取日期：2026-12-15
- 关键内容：base **$49.99** → **$44.99**（-10%，discount_percent 10）；`dlc` = [4876450, 5130460]；Steam bundle 90419（Pay to Lose Edition，见 Dec 8 公告链接）。

### 来源 2：A 官方 — O3 Steam Pay to Lose DLC API（4876450）
- 抓取日期：2026-12-15
- 关键内容：**$10.99**，type dlc，release Dec 7 2026；8 件 handicaps 清单（O3 明细）；无 any advantages。

### 来源 3：A 官方 — O7 PS Store + O8 Xbox Store + O5 4Divinity 页
- 抓取日期：2026-12-15
- 关键内容：PS5 **Standard $49.99 / Pay to Lose Edition $59.99**；Xbox **$49.99+ / Pay to Lose Edition $59.99+ / DLC $10.99**；Xbox 备注 "Console online multiplayer requires an eligible Game Pass plan"（非入库）；Game Pass 未列入（Xbox Store 页面未见 Game Pass 入库标识）→ 截至 2026-12-15 未在 Game Pass [Official]；实体盘无官方公告 [Unconfirmed]（4Divinity 仅链数字商店）。

### 来源 4：A 官方 — O2 新闻稿（Oct 15 / Dec 8）
- 抓取日期：2026-12-15
- 关键内容：发行商 4Divinity（GCL Global Holdings 的 publishing arm）；无价格或实体版披露；宣传页指向 Steam/PlayStation/Xbox wishlist。

## demo-guide（目标词：guns of eschaton demo / demo length / demo boss / demo weapons / demo console / demo coop）

### 来源 1：A 官方 — O2 Steam Demo API（5130460）
- 抓取日期：2026-12-15
- 关键内容：**Guns of Eschaton Demo**，type demo，release **Oct 5, 2026**，Eschatology Entertainment / 4Divinity；standalone adventure not the campaign's opening；full game 的武器/弹药/研究/构筑/世界描述。

### 来源 2：A 官方 — O4 Steam 公告（Dec 14 回归 / Dec 8 下架与买家须知）
- 抓取日期：2026-12-15
- 关键内容：**2026-12-14 Demo 回归 Steam**；约 **1 小时**、**Desert & Canyon of the Dead**、**Hounds' Camp**、**Eye Angel boss**；single-player only；co-op/invasions 只在本体；demo progress 不继承；玩法提醒（手工装弹/扳锤/弱点顺序、准星变黄、可放大准星、无跳跃、dash、攀爬提示、坠落伤害、Controls/FOV 设置、Screen Percentage / DLSS）；12-09 00:00 PT 下架原因（demo 落后本体）。

### 来源 3：A 官方 — O1 Steam 主商店页（Demo 下载入口）
- 抓取日期：2026-12-15
- 关键内容：Steam 主商店页有 "Download Guns of Eschaton Demo" 区块；主游戏商店无 console demo 声明；PS Store/Xbox Store 页面（O7/O8）也未列出 demo → 主机 Demo **[Unconfirmed]**；Demo 联机/合作不支持（O4 Dec 14 明确 single-player only）；Demo 奖励/进度继承：否（O4）。

## beginner-guide（目标词：guns of eschaton guide / walkthrough / gameplay / gameplay trailer / ps5 gameplay）

### 来源 1：A 官方 — O1 Steam 商店页（about/Codex/weapons/bullets/builds）
- 抓取日期：2026-12-15
- 关键内容：first-person soulslike shooter；"Every bullet matters"；manual reload + cock hammer + hit weak points in right order（O4 Dec 14）；Cherokee Codex（weak points/anatomy/rituals/hidden rules）；20+ weapons；custom bullets；three sacramental paths；The Burning；Black Rider；单人/合作/PvP。

### 来源 2：A 官方 — O4 Steam 公告（Dec 8 / Dec 14 / Hotfix 1.0.3.1–1.0.3.3 / Dec 10 合作进度）
- 抓取日期：2026-12-15
- 关键内容：无跳跃；dash；只在提示处攀爬；坠落伤害高；准星在下一个弱点上变黄；设置里可放大准星；FOV/Controls 设置；Screen Percentage/DLSS；Memories 与 Campfire（Dec 10：击杀敌人与 boss 得 Memory，Guest 带走 Memories、essence flask 复活）；Hounds' Camp 对话提示；首周修 bug 列表（custom bullets、Frontier Arsenal、Quicksilver/Lazy Cock、Red Dog cylinder、Nosological Survey、Mercy/Silver Bullet 描述、Demon Knife、Warrior whip、Dynamite 持握、Unstuck option）。

### 来源 3：B 社区 — B2 GameTrek Beginner Tips；B2 gunsofeschatongame.wiki character-creation；E1 PC Gamer 评测
- 抓取日期：2026-12-15
- 关键内容：社区：Stamina 只被防御动作消耗；parry 时机看武器闪光/上膛声；perfect parry → Bullet Time；可在 reload 中 parry；特殊弹逐发装入弹巢；普通弹耗 Dust、特殊弹不耗；Campfire 恢复/刷新敌人/快速旅行；Memories 死亡掉落可回收；三属性 Essence/Dust/Stamina；Campfire smoke plumes 指路；无任务标记/详细地图；Hounds' Camp 经 Campfire travel menu 进入；六 Hounds。
- E1 PC Gamer 标题（2026-12-07）："A game world whose systems keep stacking, and whose intrigue keeps growing"（细节未从正文核实，仅标题）。

## weapons-bullets-guide（目标词：guns of eschaton weapons / weapons list / demo weapons）

### 来源 1：A 官方 — O1 Steam 商店页（weapons / bullets / builds）
- 抓取日期：2026-12-15
- 关键内容：**more than 20 weapons** built around 19th-century firearms；every weapon has a character/limitations；"Choose the right bullet for the right monster"；"Treat your revolver cylinder as a row of consumables—or as the timeline of your battle plan"；builds 提到 **custom bullets**；start "a Colt"；factions rooted in real mythologies。

### 来源 2：A 官方 — O4 Steam 公告（Dec 14 回归 / Dec 8 买家须知 / Hotfix 1.0.3.1/1.0.3.2/1.0.3.3）
- 抓取日期：2026-12-15
- 关键内容：reload by hand、cock the hammer、hit weak points in the right order；**Mercy Bullet** 与 **Silver Bullet** 描述澄清（Hotfix 1.0.3.1；Mercy 不是 instant kill）；**Quicksilver** + **Lazy Cock talisman** 修复；**Red Dog's cylinder** 修复；**Nosological Survey** mark 修复；**Hunter's Frontier Arsenal**（Loadout points）修复；**custom bullets** 修复（不再在 firing and reloading Raiders 后消失）；**Demon Knife** 体力不足音效；**Warrior's whip** 修复；**Dynamite Bundle / Dynamite Stack** 持握修复；**Bèt Chenné** 装填系统（devlog Part 2）；**Slow Anger's Serenity**（Hotfix 1.0.3.3）；**Whistle** 教程丢失修复。

### 来源 3：A 官方 — O3 Pay to Lose DLC（4876450）
- 抓取日期：2026-12-15
- 关键内容：8 件 handicap 装备举例——Tough Customer（stubborn hammer must be forcefully cocked before every shot）、Rabid Animal（unstable firearm may discharge unexpectedly）、Lacking Conviction（unreliable revolver prone to repeated misfires）、Blind Faith（sparks/smoke obscure vision on aimed shots）、Unwelcome Suitor（cracked barrel pulls recoil right）、Grumpy Auntie（damp ammo delayed shot）、The Last Ember（cursed talisman）、Braggart's Hat——说明游戏内确实有 hammer cocking、aimed shots、recoil 等武器机制。

### 来源 4：B 社区 — B2 GameTrek Beginner Tips/All Archetypes；B2 gunsofeschaton-guide.wiki builds；B3 Steam 社区页面
- 抓取日期：2026-12-15
- 关键内容：社区列弹药（Armor-Piercing Rounds、Silver Bullet、Wrath Rounds、Plague and Curse Bullets 等）与武器名（Duster、Burden of Choice、Ogoun、Tomahawk、Unlikely Allies 等）；社区称起始 Duster 为六发左轮（Colt Army Model 1860 conversion）、特殊弹逐发装填、普通弹耗 Dust、特殊弹不耗 Dust、可 fanning、coin ricochet；**以上非官方，正文标 Community，不写伤害数字**。官方未公布完整武器列表/伤害数值 → [Unconfirmed]。

## hounds-builds（目标词：guns of eschaton characters / character creation / main character / sheriff quest / hunter quest / reverend quest / side quests / hanged man）

### 来源 1：A 官方 — O1 Steam 商店页（about / builds / factions / Codex + Character Customization tag）
- 抓取日期：2026-12-15
- 关键内容：主角是 fragile、outmatched 的 gunslinger，有 Colt、killer instincts、will to make it home；The Burning；Black Rider 在前方；Builds = active/passive abilities、custom bullets、talismans、armor、consumables、**three sacramental paths**；"Learn tricks from legendary gunslingers and iconic figures of the Wild West era"；factions rooted in real mythologies；Cherokee Codex；Steam 标签含 **Character Customization**。官方商店页/PS/Xbox 页面未列 Hounds 具体名称、未描述自由外观创建器。

### 来源 2：A 官方 — O4 Steam 公告（Dec 10 合作进度 / Dec 9 入侵 / Hotfix 1.0.3.1–1.0.3.3 / O3 DLC 文案）
- 抓取日期：2026-12-15
- 关键内容：**Hounds' Camp**（Dec 8/9/10/14 公告提及）；"items for the Hounds"（Mementos，Dec 10）；DLC 文案 "The Hounds once aided a rebellion..."；**Hunter's Frontier Arsenal**、**Nosological Survey**、**Slow Anger's Serenity**、**Epiphany's Soul Obliteration** 等能力/武器名出现在 hotfix 中；Co-op Guest 带走 Memories、talismans、items for the Hounds、levels/abilities。

### 来源 3：C 编辑 — E3 Creative Bloq 评测
- 抓取日期：2026-12-15
- 关键内容："Flexible builds drawing on **all six Hounds**"（确认存在 6 个 Hounds 的数量依据，但未列名）；"Clever weak-spot sequences make every shot count"；"Rewarding exploration, secrets and side stories"。

### 来源 4：B 社区 — B2 GameTrek All Archetypes（2026-12-11 更新）+ gunsofeschatongame.wiki character-creation + gunsofeschaton-guide.wiki builds + Into Indie Games Hatchet side quests
- 抓取日期：2026-12-15
- 关键内容：
  - 六 Hounds 名称/塔罗/定位（Community）：Sheriff (The Fool)、Hunter (The Hermit)、Deadeye (The Empress)、Warrior (Justice)、Reverend (The Devil)、Bokor (The Magician)；各自动作/被动、签名武器见 B2 明细。
  - 社区称 Hounds 是能力池（每 10 个、共 60、可装备 5 个）——数字/机制仅社区；两条社区源（GameTrek 列 6 个，guide.wiki 列 5 个未写 Warrior）不一致 → 名称标 Community/[Unconfirmed]。
  - 外观：gunsofeschatongame.wiki 称无外观自定义、主角固定（"Gunslinger with No Name"）、只有 archetype 半永久选择 —— Community，官方未确认 → [Unconfirmed]。
  - 支线（Hatchet，Community）：Sheriff's Quest（"About your Revenge" / Doomed Lawman / Mercy Bullet 或 Illusory Realm）、Warrior's Quest（Promethean）、Bokor's Quest（Butcher）、Hanged Man's Quest（Doc's Old Revolver、Silver Case、Paper Flower）；页面未列 Hunter/Reverend 任务、未列奖励 → Hunter quest / Reverend quest **[Unconfirmed]**；`aetos` **[Unconfirmed]**。

## coop-crossplay（目标词：guns of eschaton co op how many players / couch co op / is it coop / crossplay / will be multiplayer / cross platform）

### 来源 1：A 官方 — O4 Steam 公告（Dec 14 回归 / Dec 10 Co-op Progression Explained / Dec 8 买家须知 / Dec 9 Invasions / Hotfix 1.0.3.2/1.0.3.3）
- 抓取日期：2026-12-15
- 关键内容：**two-player co-op**；Host/Guest；password / public matchmaking / platform friends list（Steam/PlayStation/Xbox）；**no crossplay**；Guest summoned at Campfire；enemies tougher；stronger Guest stats scaled down；revive with essence flask charge；friendly fire on；reconnect without restart；Guest keeps Memories/XP/unique weapons/talismans/key items/boss weapons/loot/level/abilities/Mementos & items for Hounds/achievements；Host keeps story & world progress & key decisions；invasions toggle **Multiplayer → General → Allow Invasions**（default on，Host applies）；solo invasion 仅在 Buffalo-Grip Pills 效果期 + 两开关开；击败 boss 自动触发或自行服 pill； invaded 后约 30 分钟不能再被入侵（Dec 8 口径）；官方统计 3.6% 玩家被入侵、>80% co-op 玩家没遇过、Host 42% vs Invader 34%（其余 disconnect）；Hotfix 1.0.3.2 加关闭入侵选项，1.0.3.3 更新设置说明。

### 来源 2：A 官方 — O1 Steam 商店页（categories）
- 抓取日期：2026-12-15
- 关键内容：categories 含 Single-player、Multi-player、PvP、Online PvP、Co-op、Online Co-op、Steam Cloud、Family Sharing；**无 Shared/Split Screen** → 无本地分屏/沙发合作公告；`about_the_game`："Full-fledged single-player and co-op gameplay ... step into PvP"。

### 来源 3：A 官方 — O7 PS Store / O8 Xbox Store
- 抓取日期：2026-12-15
- 关键内容：PS Store：PS Plus required for online play；up to **three online players** with PS Plus；online play optional；1 player offline。Xbox Store：Online co-op **(2–2)**；Online multiplayer **(2–3)**；Xbox cross-platform multiplayer and co-op（与官方公告冲突，正文注明）；console online multiplayer requires eligible Game Pass plan；cloud saves；Xbox Play Anywhere。

### 来源 4：B 社区 — B3 Steam Community reviews/discussions
- 抓取日期：2026-12-15（HTTP 200，仅作社区入口）

## review-roundup（目标词：guns of eschaton review / review metacritic / review ign / review reddit / ps5 review / game length / steam deck / wiki）

### 来源 1：A 官方 — O1 Steam 商店页/API（评测摘要、recommendations、标签）
- 抓取日期：2026-12-15
- 关键内容：**Mostly Positive — 73% of the 597 user reviews**（HTML 抓取）；`recommendations.total` 597；标签 Souls-like, Co-op, Western, FPS, Action, Alternate History, Realistic, Stylized, Shooter, 3D, First-Person, Atmospheric, Online Co-Op, Investigation, Lore-Rich, Bullet Time, Character Customization, Choices Matter, Combat, Controller；Steam Deck 评级未返回 [Unconfirmed]。

### 来源 2：C 编辑 — E1 Metacritic
- 抓取日期：2026-12-15
- 关键内容：PC **76**（16 critic reviews）；PS5 **71**（9 critic reviews）；Xbox Series X **TBD**（5 critic reviews）；user **8.0**（22 ratings）；样本分数 100, 80, 78, 75, 70, 65, 65。OpenCritic 未直接读取 [Unconfirmed]。

### 来源 3：C 编辑 — E2 PC Gamer（标题经 O4 Steam News feed 确认，2026-12-07）+ E3 Creative Bloq（2026-12-04，PS5）+ O4 Steam News 里的 Rock Paper Shotgun 标题（2026-12-08）
- 抓取日期：2026-12-15
- 关键内容：PC Gamer 标题 "A game world whose systems keep stacking, and whose intrigue keeps growing"；Creative Bloq verdict 原文（"striking, strange western" / "deliberate, methodical gunplay" / "Overloaded boss fights can turn tense duels into slogs" / "Clever weak-spot sequences make every shot count" / "Flexible builds drawing on all six Hounds" / "Tough bosses can push you into grinding" / "Slow, fiddly opening hours" / "Rewarding exploration, secrets and side stories"）；Rock, Paper, Shotgun 标题 "Guns of Eschaton, the occultic Western Soulslike FPS from the late art director of Half-Life 2 and Dishonored, is out now"；PC Gamer 数字评分未直接核实，不引用。

### 来源 4：A 官方 — O4 Steam 公告（devlog Part 1 Unreal Engine；Hotfix 1.0.3.1–1.0.3.3；Dec 7 Fextralife Wiki）
- 抓取日期：2026-12-15
- 关键内容：**Unreal Engine**（Part 1 devlog 原文 "prototyping, testing, and implementation in Unreal Engine"）；首周 3 个 hotfix（1.0.3.1 / 1.0.3.2 / 1.0.3.3）修武器/合作/入侵/UI bug；官方公告（2026-12-07）称 Fextralife wiki 为 "Our Fextralife Wiki"；FAQ / wiki 相关词归 `/faq` 与本页说明（本站为独立非官方站）。

### 来源 5：B 社区 — B3 Steam 社区评测/讨论 + B1 Fextralife wiki
- 抓取日期：2026-12-15（HTTP 200 / 官方公告链接；内容未摘录）
- 关键内容：仅作社区口碑入口与 wiki 存在证明；不引用社区数值/说法为事实。游戏时长无官方数字 → 第三方评测约 20–30 小时 **[Community/Unconfirmed]**；gamescom 2026 参展未核实（已知 Galaxies Autumn Showcase 2026-10-15 与 PC Gaming Show: Most Wanted 2026-12-03）→ **[Unconfirmed]**。

## 模板路由 /tier-list 素材（非独立 P0 页）

### 来源 1：A 官方 — O1 Steam 商店页（Codex / bullets / builds / parries and dashes）
- 抓取日期：2026-12-15
- 关键内容：Codex；"calculated parries and dashes"；"Every bullet matters"；revolver cylinder as consumables/timeline；three sacramental paths；build 组成；20+ weapons。

### 来源 2：A 官方 — O4 Steam 公告（Dec 14 Demo / Dec 8 买家须知 / Dec 9 入侵统计 / Hotfix 1.0.3.1）
- 抓取日期：2026-12-15
- 关键内容：weak points in right order、准星变黄、no jump/dash、入侵统计 3.6% / 82% 不遇 / Host 42% vs 34%、Mercy/Silver Bullet 描述澄清、talisman Lazy Cock、Quicksilver、Red Dog、Nosological Survey。

### 来源 3：C 编辑 — E3 Creative Bloq；B 社区 — B2 GameTrek Beginner Tips
- 抓取日期：2026-12-15
- 关键内容：E3 "Clever weak-spot sequences make every shot count"；B2 社区 parry 时机、Bullet Time、Stamina、Dust 消耗、Campfire/Memories 细节——在 tier-list 页均标 Community，不写官方未公布的数值。

## 模板路由 /faq 素材（非独立 P0 页）

### 来源 1：A 官方 — O1 Steam 商店页/API + O2 Demo API + O3 DLC API
- 抓取日期：2026-12-15
- 关键内容：steam_appid 3734220；release Dec 7 2026；$49.99 / $44.99（-10%）；平台 Windows only；16 语言；categories；recommendations 597；Demo appid 5130460（Oct 5 2026）；DLC 4876450 $10.99（8 items）；dlc 数组含义澄清。

### 来源 2：A 官方 — O6 新闻稿 + O7 PS Store + O8 Xbox Store + O5 4Divinity
- 抓取日期：2026-12-15
- 关键内容：December 8, 2026 发售 PC/PS5/Xbox Series X|S；PS5 $49.99 / $59.99；Xbox $49.99+ / $59.99+ / DLC $10.99；PS Plus / Game Pass plan online requirement；ESRB M；three sacramental paths；20+ weapons；Cherokee Codex；no crossplay（O4）。

### 来源 3：A 官方 — O4 Steam 公告（全部关键公告）
- 抓取日期：2026-12-15
- 关键内容：Demo 回归（Dec 14）；合作 2 人无跨平台（Dec 10/14）；入侵开关（Hotfix 1.0.3.2 / Dec 10/14）；单机入侵 Buffalo-Grip Pills（Dec 10）；首周 hotfix 内容；Fextralife wiki 公告（Dec 7）；Unreal Engine（devlog Part 1）；FOV/准星/DLSS 设置（Dec 14）。

### 来源 4：C 编辑 — E1 Metacritic + E3 Creative Bloq；B 社区 — B2 GameTrek / gunsofeschatongame.wiki / Into Indie Games
- 抓取日期：2026-12-15
- 关键内容：Metacritic 76 PC / 71 PS5 / user 8.0；Creative Bloq 优缺点；社区 Hounds 六原型、社区支线、社区 Steam Deck 说法（标 Community/Unconfirmed）。

---

## 事实缺口清单（[Unconfirmed] / 需复核）

1. **发售日口径冲突**：O1 Steam API `release_date` = **Dec 7, 2026**；O6 官方新闻稿 / O7 PS Store / O8 Xbox Store = **December 8, 2026**（PC/PS5/Xbox Series X|S 同步）。正文并列；具体解锁时刻与时区 **[Unconfirmed]**。
2. **区域定价**：只核到 Steam 美区 $49.99/-10% $44.99、PS5 美区 $49.99/$59.99、Xbox 美区 $49.99+/$59.99+/DLC $10.99、Steam DLC $10.99；其余区域价（CNY/GBP/EUR/AUD 等）未逐一核实 **[Unconfirmed]**。
3. **Steam 折扣截止日**：Steam API 只给 discount_percent 10，未给截止日期 **[Unconfirmed]**。
4. **实体版**：无官方实体盘公告；Play-Asia 等占位 SKU 非官方 **[Unconfirmed]**。
5. **Game Pass**：截至 2026-12-15 Xbox Store 未见 Game Pass 入库标识；「主机联网需合格 Game Pass 计划」只是订阅条件 → 不入库 [Official]；未来是否加入 **[Unconfirmed]**。
6. **Steam Deck**：appdetails/商店 HTML 未返回 Deck 评级；社区页面称 Unsupported **[Community/Unconfirmed]**。
7. **主机 Demo**：官方只宣布 Steam Demo；PS/Xbox Store 未见 Demo **[Unconfirmed]**。
8. **完整武器清单 / 伤害数值 / 解锁成本**：官方未公布；社区清单（Duster、Burden of Choice、Ogoun 等）只标 Community **[Unconfirmed]**。
9. **Hounds 名称与机制**：官方商店页未列六 Hounds 名称；Creative Bloq 评测确认「six Hounds」；六名与 Tarot、签名武器来自社区（GameTrek 列 6 个、guide.wiki 列 5 个未写 Warrior）→ 全部标 Community/[Unconfirmed]。
10. **三条 sacramental paths 的名称**：官方只确认数量 3；名称未公布 **[Unconfirmed]**。
11. **自由外观创建器 / 捏脸**：官方未见描述；Steam 标签 Character Customization 可能指构筑；社区称无外观自定义 **[Community/Unconfirmed]**。
12. **Hunter quest / Reverend quest / aetos**：已核社区来源（Into Indie Games Hatchet 支线）只列 Sheriff / Warrior / Bokor / Hanged Man，未列 Hunter/Reverend 任务；`aetos` 无可靠对应 → **[Unconfirmed]**，不编造。
13. **完整 Boss 名单与顺序**：官方只确认 Demo 结尾 Eye Angel；社区名单互相矛盾（Glutton/Iron Horse/Promethean/Butcher 等只标 Community）→ 不建 Boss 专页。
14. **评测分数**：Metacritic 2026-12-15 读取 PC 76（16）/ PS5 71（9）/ Xbox TBD（5）；用户 8.0（22）；OpenCritic 未读取 [Unconfirmed]；PC Gamer 数字分未核实。分数动态变化，正文写日期。
15. **流程时长**：官方商店未公布；第三方评测约 20–30 小时主线 **[Community/Unconfirmed]**。
16. **跨平台冲突**：Xbox Store 标签写 “Xbox cross-platform multiplayer and co-op”，官方 Steam 公告（Dec 8/10/14）明确 no crossplay / same platform → 正文以官方公告为准并注明冲突。
17. **Gamescom 2026**：未核实参展；已知为 Galaxies Autumn Showcase（2026-10-15）与 PC Gaming Show: Most Wanted（2026-12-03）[Official]。
18. **DLC 数量**：简报称 2 个 DLC；实际 Steam `dlc` 数组 = 4876450（付费 DLC $10.99）+ 5130460（Demo，type=demo）→ 1 个付费 DLC + 1 个 Demo [Official]。
