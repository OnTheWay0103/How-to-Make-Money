# 9 Kings — 素材清单

> 抓取日期：**2026-11-14**（下文所有来源的 `date` 均为抓取日期；官方公告另注发布日期）
> 站：`9kingswiki/` · 游戏：9 Kings（appid 2784470）· 1.0 发售日 2026-11-12
>
> 分级：**A 官方**（Steam 商店页、Steam 开发者公告 / Patch Notes、Steam 商店 API）/
> **B 社区**（Steam 讨论区、Reddit、第三方 wiki）/ **C 媒体**。
> 本站首批 8 页全部由 **A 级来源** 支撑；没有任何一页依赖 B 级来源作为唯一事实依据。
>
> 抓取方式说明：本机 DNS 对 `store.steampowered.com` 污染，全部请求用
> `dig +short store.steampowered.com A` 取 IP 后 `curl --resolve store.steampowered.com:443:<单个IP>` 直连；
> `api.steampowered.com` 另取 IP。`wiki.hoodedhorse.com` 返回 403（Cloudflare 挑战页），
> **官方 wiki 全文取不到**，见文末「取不到的来源」。

## 通用来源（多页共用）

### 来源 A1：Official — https://store.steampowered.com/app/2784470/9_Kings/
- 抓取日期：2026-11-14
- 关键内容（原文摘录，保留数字与专名）：
  - `Title: 9 Kings` / `Genre: RPG , Strategy` / `Developer: Sad Socket` / `Publisher: Hooded Horse , Sidekick Publishing`
  - `Release Date: Nov 12, 2026` / `Early Access Release Date: May 23, 2025`
  - 价格：`$19.99`，`SPECIAL PROMOTION! Offer ends November 26 -50%` → `$9.99`
  - 评测：`All Reviews: Very Positive (92% of 10,395)` / `Recent Reviews: Very Positive (87% of 386)`
  - 评测数按商店页抓取值 **10,395**（任务书给的 10,393 为同日更早快照，差额为抓取时点差异）
  - Features：`Single-player` / `Online PvP` / `Cross-Platform Multiplayer` / `Steam Achievements` / `Steam Trading Cards` / `Steam Cloud` / `Family Sharing`
  - `Demo Available` / `Download PC Demo`
  - Tags（含用户标签）：Strategy, RPG, Roguelike, Multiplayer, Card Game, Deckbuilding, Roguelike Deckbuilder, Roguelite, Turn-Based Combat, Card Battler, 2D, Turn-Based Strategy, Fantasy, Auto Battler, Singleplayer, Difficult, Replay Value, Dungeon Crawler, Procedural Generation, Indie
  - Languages：`English and 29 more`；`Full Audio` 仅 English，界面/字幕 30 种
  - 短描述：`A fast-paced roguelike kingdom builder. Grow your empire and fight massive battles against powerful rival kings. Break the game with thousands of insane builds to become the King of Kings.`
  - 模式描述（原文）：`Async multiplayer mode pits you against eight rival kings`;`Quest Mode introduces unique mechanics-bending challenges as you travel the known world`;`Joker Mode lets you design your own deck mixing cards from all nine kings while setting your own rules – starting gold, number of lives, decrees, and more`;`Endless Mode has you choose a king and face endless attacks`
  - 卡组机制（原文）：`Each of the kings has a different starting deck of buildings, troops, and spells, but you can loot the rival kings who attack your lands to access cards from their unique decks. Make peace with those whose units don't fit your playstyle, and declare war against kings with the powers and units you covet`
  - 系统需求（Windows 最低）：Win10 64-bit / i5-750 或 Phenom II X4 965 / 4 GB / GT 630 2GB 或 HD 6670 2GB / DX11 / 500 MB
  - macOS 最低：`macOS 12 (Monterey) or later`，其余同 Windows 档
  - 支持网站：`sadsocket.com`，客服邮箱 `report@sadsocket.com`

### 来源 A2：Official — Steam 商店 API（appdetails），https://store.steampowered.com/api/appdetails?appids=2784470&l=english&cc=us
- 抓取日期：2026-11-14
- 关键内容：与 A1 一致的 `developers: ["Sad Socket"]`、`publishers: ["Hooded Horse","Sidekick Publishing"]`、
  `release_date: "12 Nov, 2026"`、`platforms: {windows:true, mac:true, linux:false}`、
  `price_overview: {initial:1999, final:999, discount_percent:50}`、
  `categories` 含 `Single-player / Multi-player / PvP / Online PvP / Cross-Platform Multiplayer / Full controller support / Steam Cloud / Family Sharing / Save Anytime`
- 用途：给「平台只有 Windows + macOS、没有 Linux / 主机 / 手机」这类断言做机器可读依据

### 来源 A3：Official — 9 Kings 1.0 发布公告（2026-11-12）
- https://store.steampowered.com/news/app/2784470/view/669507471507718907
- 抓取日期：2026-11-14 ｜ 发布日期：2026-11-12
- 关键内容（原文摘录）：
  - `9 Kings has officially left Early Access and launched into 1.0`；`50% launch discount`
  - 四个模式：`Singleplayer ... in dozens of difficulty levels` / `Multiplayer: fight builds from all over the world and climb the ladder` / `Quest Mode: travel across the 9 lands` / `Joker Mode: a much-requested custom mode`
  - `130+ Cards`（原本计划 81 张）；`140+ Decrees`（`Over 30 new decrees`；`Each king will finally have 9 unique decrees`）；
    `110+ Perks`（`9 perks per king, 9 rainbow perks, 9 multiplayer perks, and 18 universal perks`）；
    `80+ Quests`；`300+ Vanity Items`；`99 achievements`（本版新增 45 个）
  - `The Joker`：`After you unlock all kings, you'll also unlock the Joker`；`Hand pick your deck, disable events, choose enemy kings, preset gold, lives, and re-rolls`
  - `Daily mayhem`：`After you beat all 81 quests in any difficulty, the daily mayhem island will be unlocked!`
  - `New record system`：9 项 end-game stats 的个人纪录
  - `Random mode`：单人选择界面右上角的骰子随机选王
  - `King lore`：点国王卡可看 troubadour 描述
  - 9 张新彩虹卡：`Reflector / Reactor / Factory / Leech / Great Hall / Singularity / Accumulator / Mantra / Hound`
  - 新祝福：`Cornucopia / Reclamation`，`Yes, we finally have 9 blessings`
  - 新法令按阵营分组（原文括号标注）：`(All)` 9 条、`(Nothing)` 2 条、`(Spells)` 2 条、`(Greed)` 2 条、`(Nature)` 2 条、
    `(Blood)` 2 条、`(Nomads)` 2 条、`(Stone)` 2 条、`(Progress)` 2 条、`(Time)` 2 条
  - 新 Perk：`Prodigious / Entrepreneur / Quick (All)`、`Vigilant / Vain / Ambitious (Multiplayer)`
  - QoL：`Disable battle FX option`、`Fast UI animations option`、`1000+ troop counts were optimized`、`Controllers can now navigate throughout the entire gameplay screen`
  - 平衡：`New multiplayer season has all new rainbow cards and 50% fresh decrees`；`All decree pools are now 30% bigger`；
    `Max gold cap was increased`；`Blood CPU enemies were mildly nerfed`；`Broken plots are now level 1`
  - 成就样例（原文）：`Master of Nine: Win a run with each of the 9 Kings`、`The Conqueror: Beat all 81 quests in Quest Mode in any difficulty`、
    `United We Lag: Have an army of 9999+ units`、`It's a Trap: Have 99 traps on the field`、`Smurf: Play on Peasant difficulty with a king on level 9+`、
    `Everyone's a Critic: Get a plot to 100% crit chance`、`Brrrrrrrt: Have a tower with maxed attack speed`、
    `Overkill: Have a unit deal 99999+ damage in a single hit`、`Rake It In: Get 999 gold in a single turn`、
    `Cursed: Completely miss a blessing`、`Full-service: Have a Blacksmith, a Library, a Beacon, and a Forest buffing the same troop plot`、
    `The Last of Us: Have Mycelium's Sporeling kill a boss`、`Shrekmate: Win a battle with an army that only has Ogres`

### 来源 A4：Official — Steam 新闻列表（Patch #10–#31 全量标题与日期）
- https://store.steampowered.com/news/app/2784470
- 抓取日期：2026-11-14
- 关键内容：可核对的补丁时间线（节选，均为官方公告标题原文）：
  | 日期 | 公告标题 |
  |---|---|
  | 2025-06-24 | Early Access Roadmap! |
  | 2025-07-01 | Patch #11: Meta-progression Revamp |
  | 2025-08-01 | Patch #13: King of Nomads (New cards, perks, decrees, visuals & audio system) |
  | 2025-08-21 | Patch #14: Rainbow Decrees, Nothing Makeover, QoL! |
  | 2025-10-08 | Patch #15: King of Time (New cards, perks, decrees, and gamebreaking stuff) |
  | 2025-10-18 | Patch #17: The Agency Patch (New RNG Features, Balancing, QoL, Fixes) |
  | 2025-11-11 | Patch #18: Rainbow content + Revamps + Blessings + More! |
  | 2025-11-21 | Patch #19: Quest Mode (a massive new way to play 9 Kings!) |
  | 2025-12-05 | Patch #20: Merchant, Screens, Balancing & more QoL |
  | 2026-02-04 | Patch #21: The Endless Patch (new deck, performance, controller support) |
  | 2026-03-07 | Patch #22: Treasures, New Decrees, Balancing, QoL |
  | 2026-05-08 | Patch #23: Balancing, Quest Difficulty, Preparations for Async Multiplayer! |
  | 2026-05-25 | Patch #24: Multiplayer! |
  | 2026-06-05 | Patch #27: Sabotage! Rainbow Content! Casual mode! New Rankings! |
  | 2026-07-29 | Patch #29: The big deck rework! |
  | 2026-09-15 | Patch #30: Rainbow Content, Perk Rework, QoL, Balancing! |
  | 2026-10-07 | Patch #31: New Features, Balancing, QoL |
  | 2026-11-12 | 9 Kings - 1.0 is Released! |

## 按页素材

## 9 kings beginner guide → `9kings-beginner-guide`

### 来源 A1（商店页，见上）
- 支撑：33 年一局之外的循环描述（城邦→单位→战斗）、单机/多人/Quest/Joker/Endless 五类入口、平台与价格。

### 来源 A3（1.0 公告，见上）
- 支撑：`dozens of difficulty levels`、四模式并列、`Master of Nine` 等成就给出的目标长度（打完 9 王）。

### 来源 A5：Official — Patch #17: The Agency Patch（2025-10-18）
- https://store.steampowered.com/news/app/2784470/view/535489596875604421
- 抓取日期：2026-11-14
- 关键内容（原文）：完整 9 档基础难度定义 ——
  `Peasant: CHILL` / `Squire: VERY EASY` / `Knight: EASY` / `Lord: MEDIUM-EASY` / `Baron: MEDIUM` /
  `Count: MEDIUM-HARD` / `Duke: KINDA HARD` / `Prince: PRETTY HARD` / `King: HARD` /
  `King II and on: VERY HARD` / `Kng IX I and on: POSSIBLY UNWINNABLE`；
  以及 `it's ok to chill and play on Peasant forever`、战斗 re-roll 功能。
- 支撑：新手从哪档起、难度不是线性 1–9 而是有后缀档。

### 来源 A6：Official — Patch #21: The Endless Patch（2026-02-04）
- https://store.steampowered.com/news/app/2784470/view/515231646168911571
- 抓取日期：2026-11-14
- 关键内容（原文）：`The core experience of 9 Kings consists of 33 years`；`we have successfully built armies of 99,999+ units`；
  `Full controller support`；`Once you reach year 34, be ready to face him`（Jack of Chaos）；year 66 / 99 的 Champions of Chaos。
- 支撑：一局的长度是 33 年；无尽模式从 year 34 起。

## 9 kings best strategy for each king → `9kings-kings-guide`

### 来源 A3（1.0 公告，见上）
- 支撑：9 个国王各有 9 条专属法令；升级时在 Universal 与 King perk 之间交替。

### 来源 A7：Official — Patch #19: Quest Mode（2025-11-21）
- https://store.steampowered.com/news/app/2784470/view/583906467084501234
- 抓取日期：2026-11-14
- 关键内容（原文）：9 位国王的完整名单 —— `9 King of Nothing quests` / `9 King of Spells quests` /
  `9 King of Greed quests` / `9 King of Blood quests` / `9 King of Nature quests` / `9 King of Stone quests` /
  `9 King of Nomads quests` / `9 King of Progress quests` / `9 King of Time quests`；
  `81 unique challenges`、`9 challenges per kingdom`；
  `King of Greed's advisor is the asshole you think he'd be`、`King of Nomads' aide speaks only in Haikus`；
  `Steamdeck: graphics/resolution were adjusted so the game is 100% compatible!`
- 支撑：9 王名单（唯一权威清单）+ Steam Deck 兼容结论。

### 来源 A8：Official — Patch #13: King of Nomads（2025-08-01）
- https://store.steampowered.com/news/app/2784470/view/544487282992743770
- 抓取日期：2026-11-14
- 关键内容（原文）：`Migration`（移动地块）、`Swords` / `Shields`、`Frost` 附魔、`Raptor`（第一张改变其他部队战斗行为的卡）、
  `Mob`、`Warlord`（既是 base 又是 troop）、`Camp`、`Dragon's Den`（靠摧毁地块成长的召唤建筑）；
  `King of Nomads has a troop-focused deck`，`the deck does have two building cards`。
- 支撑：Nomads 的部队中心打法与核心卡名。

### 来源 A9：Official — Patch #15: King of Time（2025-10-08）
- https://store.steampowered.com/news/app/2784470/view/534358622649452261
- 抓取日期：2026-11-14
- 关键内容（原文）：`Portal`（穿越到过去的年份并保留进度）、`Rewind`（tome，取回打过的卡）、`Regression`、
  `Adrenaline`（在场越久越快）、`Hourglass`（长战斗收益的塔）、`Bastion`（把敌人送回战场起点）、
  `Warper`（战斗中召唤）、`Amplifier`（把自身获得的每个 buff 复制给相邻地块）、`Orbiter`（受益于相邻）；
  `5 new decrees, 9 unique perks, and 9 broken decrees`；`Banisher`（rainbow perk，开局前 ban 掉一个国王）。
- 支撑：Time 的时间旅行与增益放大两条主线。

### 来源 A10：Official — Patch #14: Rainbow Decrees, Nothing Makeover（2025-08-21）
- https://store.steampowered.com/news/app/2784470/view/544492356480532639
- 抓取日期：2026-11-14
- 关键内容（原文）：`Soldier now gets +1% damage for every unit added to the troop`；
  `Paladin now gets an HP boost for every DMG boost it gets`；
  法令 `Fireball / Twinshot / Freshmen / Armory / Development`；`15 new decrees`；彩虹法令 5 条起步（`Longtermism / Wishing Well / Refraction / Payroll` 与 `Gambling`）；
  通用法令 `Rebirth / Catharsis / Weakspot / Supplies`。
- 支撑：Nothing 的专属法令与被官方点名的两条单位被动。

## 9 kings best build → `9kings-best-builds`

### 来源 A11：Official — Patch #29: The big deck rework（2026-07-29）
- https://store.steampowered.com/news/app/2784470/view/676250550367421716
- 抓取日期：2026-11-14
- 关键内容（原文）：`Oblation`（扔进坑，全军 +1 unit，每扔一张再 +1）、`Chaos Oblation`（+3 per card）；
  `Mangler` 现在召唤 meat trolls（继承召唤 buff、可当 Cemetery / Demon Altar 的素材）；
  `Pagoda` 鬼数 = `9 ghosts per level + any unit destroyed`；
  `Cemetery` 骨架从地块生成，且相邻部队地块被摧毁时会生成专属 Skeleton 地块（被动）；
  `Bomber` 现在开局分散选目标；`Demon's Altar` 更名为 `Demon Altar`；
  法令 `Bloodbath`；perk `Butcher` / `Oracle`；
  Progress：`Recycler`（扔卡给相邻 +2% dmg/HP per level）、`Reinforce`（每秒 +2% HP，可超过上限）、`Converter`（每级 +1 ray）、`Mothership`、`Lab Rat`。
- 支撑：叠兵 / 召唤 / 献祭三条 build 线的卡名与机制。

### 来源 A12：Official — Patch #30: Rainbow Content, Perk Rework（2026-09-15）
- https://store.steampowered.com/news/app/2784470/view/713408417186710024
- 抓取日期：2026-11-14
- 关键内容（原文）：`27 unique rainbow cards`；perk 改动样例 ——
  `Blighted (Blood): When a Cemetery is placed, adds +1 Pile of Bones`、
  `Hunter (Stone): Trapper's traps now stun +50% longer`、
  `Arcane (Spells): Wizards gain +1% damage for every Enchantment it bears`、
  `Sorcerous (Spells): Warlocks gain +1% HP for every Tome used`、
  `Rebellious (Nomads): Mob plots now get +1 unit every year`、
  `Reptilian (Nomads): Dragon Den now gets +3% buff every destruction effect`、
  `Explosive (Blood): Bombers now start with +3 units`、`Toxic (Nature): poison ticks are now +10% faster`、
  `Exiler (Time)`、`Brutal (Time): ALL your troops now start with +1 Adrenaline stack`、
  `Gardener (Nature): Orchards +1 per plot level`、`Elven (Nature): Elves +20% damage`、
  `Jurassic (Nomads): Raptors +20% damage`、`Diabolical (Blood): Pagoda can now summon +9 Ghosts`、
  `Destructive (Time): Orbiters +50% damage`、`Wrathful (All): troops start with +10% damage`、
  `Thorough / Resilient / Elevated (Universal)`、`Authoritarian / Vigilant / Moderate (Multiplayer)`；
  彩虹卡 `Dwarf (Troop)`、`Codex`。
- 支撑：每个 build 原型的「官方承认的强化方向」，以及 perk 与 build 的绑定关系。

### 来源 A13：Official — Patch #31（2026-10-07）
- https://store.steampowered.com/news/app/2784470/view/719042355668190074
- 抓取日期：2026-11-14
- 关键内容（原文）：`Mangler now also gains HP when destroying units`；`Hourglass late game attack speed progression was rebalanced`；
  `Trapper damage was increased`、`Trebuchet damage was slightly increased`、`Elf / Soldier / Mycelium / Wizard stats were slightly buffed`；
  `Doomstower ray now has AoE effect`；`Orbiter now gains enchantments when an adjacent troop is put on the board with pre-applied enchantments`；
  `Destructive perk now gives +40% per stack`；`Enemy Ballistas / Enemy Demons were nerfed (single player/quest mode)`。
- 支撑：哪些 build 在 1.0 前夜被加强（可写「当前版本值得优先试」）。

## 9 kings best combos → `9kings-card-synergies`

### 来源 A3（1.0 公告，见上）
- 支撑：9 条祝福全部到位、9 张新彩虹卡名单、`Max gold cap was increased`。

### 来源 A14：Official — Patch #22: Treasures（2026-03-07）
- https://store.steampowered.com/news/app/2784470/view/527619081975627863
- 抓取日期：2026-11-14
- 关键内容（原文）：`You might now find treasure chests in your land! To get their loot, you must explore (unlock) the plot where it's buried`；
  `A decree and a universal perk built around the treasure chests were also added`。
- 支撑：地块解锁与战利品的因果关系（站位/扩张策略的官方动机）。

### 来源 A15：Official — Patch #20: Merchant（2025-12-05）
- https://store.steampowered.com/news/app/2784470/view/631194904788207271
- 抓取日期：2026-11-14
- 关键内容（原文）：`The Merchant is now called Jack of All Trades!`；`There are 3 Merchant types: Jack of Arms (Troops), Jack of Structures (Buildings/Towers), Jack of Magic (Tomes/Enchantments)`；
  `There is a re-roll button below the Merchant's name`。
- 支撑：卡牌获取渠道的三分法与重掷。

### 来源 A11 / A13（见上）
- 支撑：`Amplifier`、`Orbiter` 与相邻增益的交互；`Full-service` 成就给出的四建筑同格叠加（Blacksmith / Library / Beacon / Forest）。

## 9 kings perks → `9kings-decrees-perks`

### 来源 A16：Official — Patch #11: Meta-progression Revamp（2025-07-01）
- https://store.steampowered.com/news/app/2784470/view/544487282992742882
- 抓取日期：2026-11-14
- 关键内容（原文）：`You now have 9 slots. And you can use them in whichever way you want`；
  `The 9-level cap is now gone ... you can now level up forever`；`The required XP to level up was also reduced by 25%`；
  `you'll unlock a new perk, randomly, every time a king levels up. The unlock system will alternate between Universal and King perks`；
  `Every time you hit a level threshold for the first time (level 3, 6, 9, and so on), you will also unlock a Rainbow perk`；
  `80+ unlockable perks`；旧的 Nothing perks 改称 `Universal perks`。
- 支撑：Perk 9 槽、无等级上限、解锁交替规则、彩虹 perk 的 3/6/9 阈值。

### 来源 A10 / A3（见上）
- 支撑：法令的三层（Universal / King / Rainbow）、彩虹法令从 Royal Council 事件出现；1.0 的 140+ 法令与 110+ perk 拆分。

## 9 kings multiplayer how does it work → `9kings-multiplayer-guide`

### 来源 A17：Official — Patch #24: Multiplayer!（2026-05-25）
- https://store.steampowered.com/news/app/2784470/view/677372009606284435
- 抓取日期：2026-11-14
- 关键内容（原文）：`Async. Multiplayer. PVP.`；`Fight against 9 real kings armies`；`Climb 9 ladders, reach the top 9`；
  `Fully customize your king with 99+ vanity items`；`Complete daily missions for extra points`；
  `Your base card now has HP. You'll start with 5 cards. Diplomacy is made when a king dies. You won't lose lives in the first 3 years (Mulligans)`；
  `You will be matched with players in the same level as you`；
  `If you're one of the few to make it to year 33, you will face the final showdown`；`if you reach year 33, you'll earn +3 bonus medals`；
  `To unlock multiplayer, all you need is to have played the base game 9 times`；
  `There is now a cap on the number of cards you can have in your hand ... (36 cards!)`。
- 支撑：多人的全部规则差异、解锁条件、排位结构。

### 来源 A18：Official — Patch #27: Sabotage / Casual / Rankings（2026-06-05）
- https://store.steampowered.com/news/app/2784470/view/706647944382644559
- 抓取日期：2026-11-14
- 关键内容（原文）：`in year 25, you can now eliminate an enemy king from your run forever in multiplayer`；
  `Multiplayer now has a rainbow card rotation every season. Each season will have a pool of 9 rainbow cards`；
  `You can now turn casual mode on to play without any stress. In this mode, you won't gain or lose rank points nor medals`；
  `The Kingly Rankings will give you more reasons to compete`；`new season means all King rank points are reset`；
  `if you're a time traveler and defeated 9 of your enemies, you'll break the time continuum and get warped to year 33`。
- 支撑：赛季、casual、Kingly Rankings、sabotage 年份。

### 来源 A13（Patch #31，见上）
- 支撑：赛季法令池构成 `18 universal decrees, 6 rainbow decrees, and 6 decrees for each king`；
  `Post-game base review`（赛后看对手王国）；排行榜里可看 top 玩家核心数据。

## 9 kings secret boss → `9kings-secret-bosses`

### 来源 A6（Patch #21，见上）
- 支撑：`Jack of Chaos` 在 year 34 出现、自带 Chaos 牌组（`14 new Tomes`）、`9 Chaos decrees` 从 year 33 后开始出现、
  `Champions of Chaos` 在 year 66 与 99。

### 来源 A7（Patch #19，见上）
- 支撑：Quest Mode 81 关、9 大陆、`Jack of Rainbows` 作为某关唯一敌人（原文 `A challenge where your only enemy is the Jack of Rainbows`）。

### 来源 A3（1.0 公告，见上）
- 支撑：`daily mayhem` 解锁条件（打完 81 关任意难度）。

### 来源 A19：Official — Patch #23（2026-05-08）
- https://store.steampowered.com/news/app/2784470/view/502856256328827989
- 抓取日期：2026-11-14
- 关键内容（原文）：`There is now an option to select the difficulty of quest mode`；
  `Knight difficulty will be more forgiving to encourage experimentation`；`Chaos difficulty gives enemies a stat boost`；
  `King difficulty is the intended quest experience`。
- 支撑：Quest Mode 的三档难度（Knight / King / Chaos），让「秘密关」的难度口径可说清。

## 9 kings 1.0 update → `9kings-1-0-update-guide`

### 来源 A3（1.0 公告，见上）
- 支撑：1.0 内容清单、99 成就、QoL、平衡改动。

### 来源 A4（新闻列表，见上）
- 支撑：Early Access 期间 0.5 → 1.0 的补丁时间线（Patch #03–#31），可核对每条的日期与标题。

### 来源 A20：Official — 1.0 定档公告（2026-09-16）
- https://store.steampowered.com/news/app/2784470/view/684138824811414749
- 抓取日期：2026-11-14
- 关键内容：官方标题原文 `9 Kings - 1.0 Releases on November 12, 2026!`（日期与 1.0 公告一致，互为交叉验证）。

## 只有社区来源的结论（本批刻意不写进正文）

以下常见说法**没有**找到官方依据，正文一律不采用，也不用 B 级来源硬撑：

- 「哪个国王最强」「S 级国王」——官方从未发布强度榜；Patch #14 只开玩笑说 `Every king shall be S-Tier one day`。
- 「Demon Altar overwork 是什么机制」——词表有 `9 kings demon altar overwork`，官方公告里没有 "overwork" 一词。
- 「secret boss 的具体名单」——官方称之为 Jack of Chaos / Champions of Chaos，从不使用 "secret boss" 这一说法；
  本站写的是「官方命名的终局敌人」，并明确说明这是社区叫法。
- 「更新排期」——官方只说 1.0 是完整版，没有任何 2027 年路线图。

## 取不到的来源

| 来源 | 状态 | 处理 |
|---|---|---|
| `https://wiki.hoodedhorse.com/9_Kings`（发行商官方 wiki） | **403**，Cloudflare「Enable JavaScript and cookies to continue」挑战页；换 UA 仍 403 | 未使用。全站改由 Steam 商店页 + 官方公告支撑 |
| `https://hoodedhorse.com/games/9kings` | **403**（同上） | 未使用 |
| `https://www.sadsocket.com` | 200，但页面为 Squarespace + JS 渲染，正文抓不到（静态 HTML 只有 22 行文本） | 仅在正文里作为「开发者官网」引用其存在，不引内容 |
| Steam 商店页 `appreviews` 接口 | 302 跳登录页 | 改用商店页 HTML 里的评测摘要（10,395 / 92%） |
| `api.steampowered.com` ISteamNews | 直连失败，`--resolve` 到 `104.119.189.240` 后 200 | 已用于取回 Patch #11–#31 正文，原文摘录见上 |
