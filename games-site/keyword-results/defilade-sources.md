# DEFILADE — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-31**（除另注）。层级：**A 官方**（O1–O4） / **B 社区**（C1–C3）。
> 对应矩阵：`keyword-results/defilade-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：本机 DNS 对 store.steampowered.com / steamcommunity.com 有污染，均用 `dig` 取 IP 后 `curl --resolve` 取得：
> store.steampowered.com → 23.193.226.117（appdetails + 商店页 HTML）；steamcommunity.com → 23.41.37.9（讨论区 + 评测页）。
> Steam News 用 ISteamNews API（appid 5246700，38 条，2026-09-22 → 2026-12-29；其中 25 条 `steam_community_announcements` 官方 + 13 条 PlayGround.ru / SteamDB 第三方转载，第三方只作旁证不引用）。
> Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述；`GetNumberOfCurrentPlayers` 取同时在线。
> **竞对站不引用**：本轮未抓取任何竞对攻略站（`defilade.wiki` / `defilade-rts.wiki` / `defilade.rest` / `defilade.wikitactics.com` 仅出现在讨论区链接里，未访问）；全部来自官方源 + Steam 评测/讨论（标 Community）。
> 抓取备注：① Steam 评测聚合 `store.steampowered.com/appreviews` JSON 端点本机不可达（000）→ 评测数取商店页 HTML 内嵌 `summary_num_positive_reviews 4170 / summary_num_reviews 5120` 与「81% of the 5,120 user reviews」；② appdetails `recommendations.total` 9318 为全语言含非 Steam 购买（`filter_options` nReviewsPositive 7990 / nReviewsNegative 1844 / nReviewsSteamPurchase 9318 / nReviewsNonSteamPurchase 516）→ 正文以商店页「Very Positive — 81% of 5,120」为主，并注明两数字的差异；③ Steam 讨论区 General Discussions **1,914 active topics**（页面 `pagetotal`），取首页 15 帖 + 3 个置顶官方帖全文 + 3 个玩家帖回复；④ 评测页 top-rated 与 mostrecent 各取 10 条（英文）；⑤ 商店页 HTML 内嵌 `bSteamDeck: false`（无 Steam Deck 标记，官方渠道未见 Deck 验证声明 → [Unconfirmed]）；⑥ 官方未发布兵种/载具数值表与胜率表，正文数值只用公告原话；⑦ 官方 Discord 链接只在 2026-09-22 公告里出现（`discord.gg/chDHHJvj5`），未验证是否仍有效。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API
- URL：https://store.steampowered.com/api/appdetails?appids=5246700&l=english&cc=us ；https://store.steampowered.com/app/5246700/Defilade/
- 抓取日期：2026-12-31（appdetails `success: true`；商店页 HTML 147,498 字节）
- 关键内容（字段原样 / 原文摘录）：
  - `name`: **Defilade**；`steam_appid`: **5246700**；`type`: game；`is_free`: false；`required_age`: 0。
  - `developers`: ["**RBGames**"]；`publishers`: ["**RBGames**"]；`website`: "https://www.patreon.com/cw/RBGames777"；`support_info`: email "rbuhrgames@gmail.com"。
  - `release_date`: {"coming_soon": false, "date": "**Dec 15, 2026**"}；商店页另标 "Early Access Release Date: Dec 15, 2026"、页面含 "Early Access Game" 区块。
  - `genres`: **Strategy, Early Access**。
  - `price_overview`（US）：initial **1900** / final **1900** / discount_percent **0** → **$19.00 USD**（2026-12-31 抓取时无折扣）。
  - `platforms`: **Windows true / mac true / linux false**。
  - `categories`: **Single-player; Multi-player; PvP; Online PvP; Co-op; Online Co-op; Family Sharing**。（无 Steam Workshop、无 Steam Achievements 字段）
  - `dlc`: **[5383330]**（经 appdetails 核对 = **Defilade Playtest**，type game，发行 2026-10-23，无价格 → 不是内容 DLC）；`demos`: 无该字段。
  - `achievements`: 无该字段；`metacritic`: 无该字段。
  - `supported_languages`: **English\*, Simplified Chinese**（\* = full audio support）→ **2 种语言**。
  - `recommendations.total`: **9318**（全语言含非 Steam）；商店页 HTML `summary_num_positive_reviews: 4170` / `summary_num_reviews: 5120` → 「**Very Positive** ... **81% of the 5,120 user reviews for this game are positive.**」；`filter_options`: nReviewsPositive 7990 / nReviewsNegative 1844 / nReviewsSteamPurchase 9318 / nReviewsNonSteamPurchase 516 / nReviewsYourLanguages 5347；`bSteamDeck`: false。商店页 `<meta itemprop="reviewCount" content="5120">`、`ratingValue 9 / bestRating 10`。
  - `short_description`: "Defilade is an ambitious real-time strategy game that brings a never-before-seen smart AI soldier system to the genre. Set in the modern day, it has three factions (West, East and Rebels) fighting it out from advanced trench warfare to urban combat to the desert plains."
  - `about_the_game`（原文摘录，小标题「**SOLDIERS THAT THINK & PLAN**」）：
    - "The soldiers think a lot and i mean a lot! Almost every single object, vehicle even trees standing or blown off, gets used as cover. They heal, plan rescues, execute deep trench warfare, garrison buildings and roof tops, fight in tunnel systems and medic teams even use stretchers to pick wounded up from the battlefield. When one of the medics gets killed the other medic will put down he's stretcher and drag the soldier."
    - "When a soldier gets shot in a failed rescue attempt, another soldier will try to throw a rope at him to pull him to safety."
    - "Soldiers have multiple different real world Drill simulation tactics coded into them, when it's on auto they will choose the most appropriate drill for the situation on hand and execute it automatically."
    - "**The frontlines mode features a massive large scale conflict mode where you can see the front change in real time.**"
    - "**Building complex trench systems anyway you want! With additional defenses like: Mines, Barbwire, Tank traps, Machine gun nests, tank trenches, trench bunkers, netting to protect from FPV drone strikes.**"
    - "**The Rebel faction is a bit like a wild card**, they have a lot of improvised weaponry which you could find in real life situations as well. They can dig advance tunnel networks and conduct guerrilla warfare on their opponents. They can plant IED's, they have land drones that explode, you can even stack RPG' units and Anti Air units on any vehicle and they will shoot at everything!"
    - "**Multiplayer matches are underway and it is the most fun!**"
  - **AI Generated Content Disclosure**（商店页原文）：「In-game text, buildings and some fx, art and animations were made or translated with the help of AI tools. The soldier models are all human made including the vehicles, all sounds and weapons and the voices are real people and the music is composed and performed by me. Also about 99% of all animations was made from real mocap human performances. Most of the explosions and smoke are simulated in our own 3D particle generator software, tuned against footage of real explosions with the help of AI tools **Nothing is generated by AI while you play.**」
  - **Mature Content Description**：「A realistic modern war game. Soldiers are shot, wounded and killed, with blood and bodies left on the battlefield, and prisoners are taken and questioned. There is no mutilation or torture.」
  - `pc_requirements` Minimum — OS **Windows 10 (64-bit)**；Processor **Intel Core i5-6500 / AMD Ryzen 3 1300X (4 cores)**；Memory **8 GB RAM**；Graphics **4 GB VRAM, Vulkan support: NVIDIA GeForce GTX 1650 / AMD Radeon RX 570**；Storage **10 GB available space**。Recommended — OS **Windows 11 (64-bit)**；Processor **Intel Core i7-10700 / AMD Ryzen 7 5800X**；Memory **16 GB RAM**；Graphics **NVIDIA RTX 3060 / AMD RX 6700 XT, 8 GB**；Storage **10 GB**。
  - `mac_requirements` Minimum — Requires an Apple processor；**macOS 13 Ventura**；**Apple M1 or newer (Apple Silicon only)**；**8 GB RAM**；**Apple Silicon GPU**；**10 GB available space**。Recommended — **macOS 13 Ventura or later**；**Apple M2 Pro**；**16 GB RAM**；Apple Silicon GPU；10 GB。`linux_requirements` 空。
  - `movies`: **"Defilade Steam Trailer"** (id 257430914)；截图 10 张。
  - `ratings`：dejus 14 (Violência) / steam_germany 16 (Drastische Gewalt)；`content_descriptors` ids [2, 5] + 上面的 Mature Content Description。
  - 商店页 tags（HTML `app_tag`）：Action RTS, Artificial Intelligence, Base Building, Early Access, Indie, Isometric, Modern, Multiplayer, Old School, RTS, Real Time Tactics, Resource Management, Sandbox, Simulation, Singleplayer, Strategy, Tactical, Top-Down, Violent, War。
  - 商店页 `details_block`：Release Date: Dec 15, 2026；Developer: RBGames；Publisher: RBGames；Early Access Release Date: Dec 15, 2026。

### O2：A 官方 — Steam News（ISteamNews API，appid 5246700，38 条，2026-09-22 → 2026-12-29）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5246700&count=100&maxlength=0&format=json ；公告页 https://store.steampowered.com/news/app/5246700
- 抓取日期：2026-12-31（HTTP 200，38 条；25 条 `steam_community_announcements` 官方，作者 RBGames + 13 条第三方（PlayGround.ru 12 / SteamDB 1））
- 关键条目与原文摘录（按时间倒序，数字与专名原样）：
  - **2026-12-29 17:36「AI Soldier Logic & Balances Update!」**（gid 1852363463775421，author RBGames）：
    - 「This is the biggest change to the soldiers since early access started. More than a hundred small fixes to how they pick cover, when they move and when they stay. Your soldiers and the enemy both play by them.」
    - 「Soldiers in a trench, in a house or on a roof stay there when you order them to shoot somebody they can already hit. Before, they climbed out and ran at him.」「Clicking the same enemy again no longer starts the whole attack over.」「Wounded soldiers who lie under fire are pulled in with a rope from cover. Before, one after the other ran out to them and died.」
    - 「Soldiers you send into a building now go through all of it, floor by floor, up to the roof, until nobody is left. The whole squad goes in.」「CLEAR BUILDING, the button, clears the whole building too.」「Soldiers going out onto a roof now gather under its door, go out together, and throw their grenades first.」「When the first soldiers of a HOUSE ASSAULT are hit, the rest of the squad goes in.」「It is still a hard fight. One squad against a building full of enemies often loses, so bring more.」
    - 「**AI SUPPLY is now called DIFFICULTY. It goes from extremely easy at 25 percent to extremely hard at 400 percent. 100 percent is the game as it was. GAMBIT V2 is still the opponent you start with.**」
    - Balance: 「Air defence is 10 percent stronger.」「The Grad reaches 20 percent further, and its rockets spread 15 percent wider.」「The howitzer reaches 15 percent less far.」「The howitzer stops firing at a unit that has left its range.」
  - **2026-12-29 00:43「Patch Fixes: v0.1.281」**（gid 1852363463773104）：「FPV drones come back slower at a base. A base now gives its drone pilots one new drone every 15 seconds, and all the pilots there share it. Before, every pilot got a new one each second...」「A base keeps up to 4 drones ready...」「Ammo, grenades and rockets come back as fast as before.」
  - **2026-12-28「Defilade Ancient Desert Ruins Map」**（gid 1852363463772791）：「The desert is a whole new map now, in SKIRMISH and in FRONTLINES, in single player and in multiplayer. In SKIRMISH that is the DESERT map and every desert from the map generator.」「There are real mountains, valleys, passes and dry rivers now. No more flat sand.」「Most of these maps have two mountains with old halls inside them. Soldiers and tanks can fight right through them. Bombs, missiles and shells do not get through the rock, but FPV drones can fly in.」「In a skirmish, one of the flags is inside a mountain.」「You can build bases, barracks and factories on top of the hills.」「There are old mud houses, castles and a broken city wall. You can go into them and up on the roofs, and they break.」「There are oases, a river and water wheels.」「Now and then a sandstorm rolls over the new desert as a wall of dust... Nobody can see inside the storm. Soldiers, vehicles, aircraft and drones on both sides are blind until the worst of it has passed.」「In multiplayer, everyone gets the same storm at the same time.」「Your saved desert matches and FRONTLINES wars stay on the old desert. Start a new one to see the new map.」「Graphics cards with 4 GB of memory or less keep the old desert. So do Macs with 8 GB and very old graphics cards.」「If it runs badly on your PC, press L and send me a report.」「You can no longer dig a trench in water.」
  - **2026-12-26「Patch Fixes: v0.1.277」**（gid 1852363463765512，9.9k 字）：「This update is all about fixes. Most of them come straight from your reports.」—— 新增：+/− 缩放、REBELS 在 tunnel view 点 tunnel barracks、bug 报告 1,500 字符且带「whether your game is modded」；修复分 Saves / Soldiers / Vehicles / Building and supply / DEFEND and FRONTLINES / Online and teammates / Screen and menus 七类（如「Soldiers no longer wall themselves in when they build a ring of concrete walls.」「Soldiers now dig a trench forward from inside it when the enemy is near. They no longer climb out into the fire.」「ATGM teams now fire on their own at targets they can see.」「Sniper teams now walk to the rally point of their barracks.」「In matches with 3 or more sides, bases and ammo trucks now resupply the soldiers of every side.」「When the driver dies, a soldier who rides inside now takes over.」等）。
  - **2026-12-25 15:18「GAMBIT AI Update: v0.1.275」**（gid 1852363463762918）：「GAMBIT, the new AI commander, is now in the game for everyone. He is the first bot in SKIRMISH, from 1v1 to 3v3 and in matches with three sides, in single player and in a lobby.」「He gathers his army before he attacks, comes around the side and raids your bases.」「All the other bots are still on the list.」
  - **2026-12-25 11:41「THE CHRISTMAS UPDATE: The Biggest Speed Update So Far!」**（gid 1852363463762420）：「This is the biggest speed update so far. Battles run a lot faster, and the bigger the fight, the more you will feel it, alone and online. The bottleneck is finally over!」「Defend and Frontlines now run on a second core on Windows, like Skirmish does.」「For that you need about 6 GB of free memory when you press start, and 8 GB on the largest maps.」「A skirmish takes several GB less memory and starts much sooner, and the game itself starts faster.」「Sandbox and Watch the AI Play have this speed too.」**NEW**：「Realistic Autumn V2: a new map generator with real autumn farmland, lakes, hills, towns and a city, and a new map every time.」「New explosions」「Better selection: click a soldier or a vehicle and you only get that one... For a whole squad, click it on the list at the top left or double click one of its soldiers.」「Pull down: you can take down your own buildings, towers and outposts now. Press PULL DOWN on one twice, then select some soldiers and right click it. You get half of what a building cost...」「**Army cap: it is off by default now. You can still set one in a skirmish or in a lobby, including small ones of 35 and 50 each.**」「Online: a match now always runs on the PC of the player who made the lobby...」「Infantry mode is coming soon to single player. The playtesters are on it right now.」
  - **2026-12-21「Patch Fixes + Direct Fire and Tunnel Barracks: v0.1.261」**（gid 1852363463747631）：「tanks have direct fire again. select a tank, press f or the direct fire button and the turret follows your mouse, left click fires one round where you point」「tanks now reverse the way you draw. right click and hold on your tank, drag the path you want behind it and let go」「rebels can now dig a barracks into a tunnel wall. It trains squads 4 times slower than one up top, and they come out underground」「an ied now takes 4 seconds to set instead of 11」「the one-way drone is easier to shoot down, every hit on it does 35% more」「the one-way drone costs 1700 supply for the east and 1900 for the rebels」「the rebels scud costs 2200 supply」「a change in the engine for the crash on amd radeon rx 5000 cards」。
  - **2026-12-20「Patch Fixes + Saved Games: v0.1.256」**（gid 1852363463742965）：「SAVED GAMES are now in the game. save a match from the pause menu with SAVE GAME and carry on with it later with LOAD GAME... it works in skirmish, the sandbox, FRONTLINES and DEFEND」「saving is for single player matches. it is off while you host or join a match」「RECOVER PREVIOUS SAVE brings back the one before it」。
  - **2026-12-19「The demo has been officially decommissioned」**（gid 1852363463741730）：「The demo has been officially decommissioned. It had become very outdated in every aspect and was no longer a true representation of the early access version.」
  - **2026-12-18「Patch Fixes + Balance + Map Edge: v0.1.250」**（gid 1852363463738732）：「tanks are 20% stronger. it takes 3 shells into the front to destroy one, or 4 rockets」「tanks reach 10% further, the main gun 115 m at soldiers and 264 m at vehicles」「The BMP and the Bradley reach 20% further with every gun, the cannon 115 m and the missile 216 m, 194 m in skirmish」「a tank shell that hits a BMP-3 destroys it. The Bradley still takes 2」「mortars reach twice as far, 250 m, in every mode but FRONTLINES」「A direct hit from a mortar, a rocket, a missile, a tank shell, artillery or a bomb now kills a soldier outright」「air defence is 15% more effective. the Gepard and the ZU-23 do more damage to aircraft and the Kub and Verba missiles fly truer」「the ATGM TEAM costs 700 in skirmish, down from 1000」「ammo trucks are 20% stronger and cost 150 more, 308 in skirmish and 750 in FRONTLINES. 2 rockets still destroy one」「A tank you order onto a soldier inside a building now fires into the room he is in」「the wiki has the new numbers」。
  - **2026-12-17「Patch Fixes + Wiki + Stop Order: v0.1.249」**（gid 1852363463733247）：「WIKI on the main menu. it explains every game mode, supply, orders, how soldiers fight, the wounded, prisoners and ranks, and it has a page for every building, defence and unit. under each unit it shows the card of every side that has it and what it costs」「STOP. select men, squads or vehicles and press H and they stop where they are and hold there」「drone operators have a FLY IT YOURSELF button on their card」「FILL SCREEN is now on by default」「the tutorial text stays up long enough to read」。
  - **2026-12-17「Patch Fixes + Waiting For Players: v0.1.248」**（gid 1852363463730565）：「it waits up to ten minutes for players who are loading」「quick matches hosted on windows now run the battle inside the game itself」。
  - **2026-12-17「Patch Fixes + Quick Match + Ambulance Medics + Pop Smoke: v0.1.247」**（gid 1852363463728771）：「press quick match on the multiplayer page, pick 1v1 or 2v2 and skirmish rts, frontlines or any game, and the game finds you players on the same version as you」「everyone has fifteen seconds to accept」「the ambulance now has its own medics... they go into houses and up the stairs onto roofs to get guys out」「the medics have no weapons and a green cross on top of the helmet. they take less damage and everyone shoots them last」「the ambulance pops smoke towards the enemy as it drives in and while its medics are out」「vehicles now fire real smoke grenades out of their launchers... POP SMOKE... it hides the vehicle from ATGM teams and rocket men」「every game in the list now shows its version」。
  - **2026-12-16「Patch Fixes + KA-52: v0.1.246」**（gid 1852363463726218）：「the KA-52 attack helicopter joins the east, bought at the helipad」「the one way drone has its own card for the east and the rebels」。
  - **2026-12-16「Patch Fixes + DEFEND Bridgeheads: v0.1.244」**（gid 1852363463725135）：「the waves bring bridge tanks now. a wave that has no way over the river to you brings a bridge tank, lays its own bridge and comes over it」「even with the bridges standing, from the second wave on a wave can lay a bridge of its own away from them and come at you from the side」「if one of your men sees the bridge tank at the river you hear where they are laying it, on your left, on your right, in front of you or behind you」「knock out the bridge tank before it lays and that wave loses its crossing」。
  - **2026-12-16「Patch Fixes + Big Battle Performance: v0.1.243」**（gid 1852363463724890）：「soldiers far off your screen now cost the game much less」「when a big battle drags your frames down the game now lightens its own load」。
  - **2026-12-16「Patch Fixes + DEFEND Bridgeheads: v0.1.242」**（gid 1852363463722504）：「the v0.1.242 update was posted but it was not pushed to the game. everything from it is in now」+ 同 244 内容。
  - **2026-12-15「Patch Fixes + Lobby Search: v0.1.240」**（gid 1851729137134983）：「the multiplayer page has a search box under HOST A GAME. type the start of the hosts steam name and you get their games from anywhere」「a fix for a crash to desktop in frontlines」。
  - **2026-12-15「Patch Fixes: v0.1.239」**（gid 1851729137134350）：「a fix for the long freeze as a match starts... on amd cards most of all」。
  - **2026-12-15「Defilade Early Access Is Finally Here!」**（gid 1851729137134248，6.9k 字）：「Early access is out now, on the newest build with everything since the demo came out two weeks ago. thats over 30 updates and over 500 changes」；**DEFEND**：「a new mode where you set up on a generated map and hold your HQ against waves of the enemy. take the full time to dig in or skip the wait with START NOW, and in co-op everyone joins the west and the waves get stronger the more friends you bring. thick red marker arrows on the map show where each wave is coming in from.」；**ECHELON**：「ECHELON is the general you play against by default now in SKIRMISH and FRONTLINES... it sends its squads out in pairs and gives each pair a vehicle when it has them, checks the whole route before a group goes, comes straight down the middle, swings wide or hits you on both sides at once, and comes back for the flags you took behind it. the other generals are still there to pick, with DEM new among them, a general that answers the tricks people used to beat the AI with wider flanks, a lot of mines and surprises」；**BOTS IN EVERY SEAT**：「the side page in single player SKIRMISH now has seats for anything from 1v1 up to 3v3... in a multiplayer lobby the host can put bots in any free seat on either team」；**JETS AND STRIKES**：「build a jet on your helipad and call it in on a ring, the SU-35 for the east and the A-10 Warthog for the west. it fires two missiles at the worst thing in the ring or walks its cannon through the men in it, and the A-10s cannon is a real GAU-8 recorded on the range. the same helipad builds the guided bomb, the napalm strike that burns a strip of the map and the mine drop, where a B-52 seeds a line with mines nobody on the ground can see, and the carpet bomb is in FRONTLINES now too」；**AFTER ACTION REPORT**：「when a match ends press ANALYSE and the battle comes back as a report on paper, the map drawn up with every squads route, where each man fell and who held what at every moment... every man gets his own portrait... one page reads the AI generals mind, his plans stuck on the map as sticky notes with marker arrows」；**MAP GENERATOR**：「set the ground and the time of day, where DUSK carries a FRONTLINES war on into the night... EASTERN FRONT VILLAGE also comes in LARGE and EXTRA LARGE now, with seven and ten villages and a flag in each」；**ZOOM**：「zoom out until the whole map is in view and it is still the real battle all the way out」；**TRENCHES**：「curved walls with a lip of earth, rough timber, plank floors and sandbags along the edge, and big shells and bombs now batter them and cave them in... the blast wall is new, you drag it out in a line and can stack it two high」；**SIMPLIFIED CHINESE**：「nearly every word on screen is in simplified chinese now... LANGUAGE is the first thing on OPTIONS」；**AND A LOT MORE**：「TACTICAL RETREAT, a squad pops smoke and falls back in two halves... hold CTRL with a unit picked to see exactly what it can see」「a HOTKEYS page where every key can be changed」「a C-RAM on every HQ that shoots down rockets, shells, bombs and drones」「the bridge tank in FRONTLINES on every map with a river」「passwords and kick in multiplayer lobbies, and an army cap for every player」「FRONTLINES wars of about an hour, with supply coming in by lorry, and a war you leave with QUIT TO MAIN MENU carries on on the same map」「one right click puts your men into a vehicle」「AI SUPPLY, to make the AI easier or harder」「the multiplayer lobby list shows up to 50 games at a time」「the A-10... the east has its own voice actors」；**BEING FIXED RIGHT NOW**：「the long freeze as a match starts. on some pcs, amd cards most of all... dont close it, give it time and it carries on」「the crash and bug reports since launch are being read」。
  - **2026-12-01「Demo is out now!」**（gid 1850460853005115）—— 正文仅内嵌视频。
  - **2026-10-22「Defilade Demo | 200K Wishlists | Loads of New Updates!」**（gid 1847286114032316，4.5k 字）：「200,000 wishlists in just over a month」「The demo is coming soon」；SQUADS AND ORDERS：「Make your own squads and pick them with the number keys」「Formations, or AUTO picks one for the ground ahead」「Squads split into fire teams, one covers while the other moves up」「New orders: ATTACK MOVE and SECURE AREA」「Waypoints, and Shift-click to add to your selection」「Drag to set which way your tanks face」「Turn the camera with Q and E」；THE AI COMMANDER：「Rebuilt, and it only knows what its own men have seen」「It scouts, gathers its army and attacks together」「It counters your army and remembers where it lost men」「It fights for the capture points and builds closer to the front」「It guards its supply trucks and raids yours」「Late in a match it can build its own nuke」；SOLDIERS：「New motion capture cover animations at walls, corners and trenches」「They go prone: dives, crawls and rolls」「Soldiers look their rank, veterans end up in full armour」「Rifles jam now and then (still working on this one)」「Blind fire round corners」「Mortar teams set up and fire by themselves」；RAGDOLLS AND WOUNDS：「Shot in the leg, he limps until he bandages it」；LOOKING AFTER EACH OTHER：「Rope rescue: a guy throws a rope from cover and hauls the wounded man in」「Medics lift the wounded out of trenches on a stretcher」「Free your own captured men」「Tank crews who bail out stay with you as soldiers」；TRENCHES AND DEFENCES：「Draw tank traps and barbed wire like you draw a trench」「Camo nets hide your men from drones」「Dig your tank in so only the turret shows」「Bunkers, and machine guns on the trench edge」；EXPLOSIONS AND THE NUKE：「The tactical nuke: sirens, a blinding flash, the shockwave and the mushroom cloud」「It launches from a missile silo, and the enemy gets 3 minutes to destroy it」「Red smoke goes up where it's going to land」；AIR AND VEHICLES：「BLUE gets the Apache: Hellfires, rockets and a 30mm gun」「BLUE gets the Black Hawk: 12 men, fast rope and door gunners」「Air strikes come from a B-52 now, and you can shoot it down」「New Bradley and Leopard 2A4 models」；BASES：「Manpower runs out now, so the capture points matter」；ALSO NEW, BUT NOT IN THE DEMO：「New maps: Snow Farms, Countryside and Rivers」「Bridges break apart and fall into the river, and men can drown」「A bridge tank that lays a new bridge」「The rebels can lay ambushes」。
  - **2026-10-04「Over 100 000 Wishlists in 2 weeks!」**（gid 1845383656392190）：「Getting over 100 000 WishLists on Steam in less than two weeks」「Adding a Grasslands and Rivers Map!」
  - **2026-09-29「70 000 WishLists in Week 1」**（gid 1844751498235535）：「Wow! 70 000 WishLists in week one!」
  - **2026-09-22「12,000 WishLists in 17 hours: Thank you!」**（gid 1844115010504637）：「Defilade's Steam page went live yesterday, and 17 hours later 12,000 of you had wishlisted it」「come say hi on our Discord: https://discord.gg/chDHHJvj5」

### O3：A 官方 — 开发者 Steam 讨论区置顶帖（3 帖，作者 RBGames [developer]）
- URL：
  - https://steamcommunity.com/app/5246700/discussions/0/574934148152608460/ 「Defilade Dev Disclaimer」（376 回复）
  - https://steamcommunity.com/app/5246700/discussions/0/569305916520853323/ 「The Truth About Defilade's AI Soldiers」（134 回复）
  - https://steamcommunity.com/app/5246700/discussions/0/565928125943345249/ 「It's finally here guys!」（55 回复）
- 抓取日期：2026-12-31
- 关键内容（原文摘录）：
  - **Defilade Dev Disclaimer**：「Defilade is a very ambitious project… doing things that haven't really been done before... it was never meant to be a point and click type of RTS. The AI soldiers have a lot of variables happening constantly… They get pinned, they get hurt, they lose their nerve, they run low on ammo, and every single one of them is making his own call in the moment. None of it is scripted. It's also CPU hungry… This is what's actually going on with them…」
    - 「Every guy spawns with his own aggression, discipline, patience and reaction time, so no two react the same」
    - 「They have names and ranks and get promoted for what they do in the fight, veterans shoot straighter, recover quicker and jam less」
    - 「Rounds cracking past them pin them down, they keep their heads down and sometimes blind fire over the wall」
    - 「Morale builds up… soldiers dying next to them, getting hit, low ammo, getting flanked, a tank rolling up, when they break they run, and if they're cut off they surrender」
    - 「In buildings nobody surrenders, it gets fought out」
    - 「They only know what they or their squad spotted or heard, stay out of sight long enough and they lose you」
    - 「Orders aren't instant, under fire they move cover to cover and a pinned guy waits a few seconds before he pushes on」
    - 「There are multiple assault drills at the bottom middle when a squad is selected. The default is more of a "follow orders even if I die", the rest are based on real world military drills.」
    - 「They drag the wounded to cover and the medic gets to work, sometimes they even throw a rope to pull a guy in」
    - 「A friendly helps up a guy knocked down by a blast, and wounded guys patch themselves up behind cover」
    - 「They run low on ammo and one guy grabs the ammo box and hands it out」「Rifles jam and they clear it behind cover」「They call out, talk and even argue about which side to flank」「They scatter from grenades and get back in position」「Aimed shots at range, bursts up close」「I'm still working on the CQB combat, it's still very new」
    - 「please report it with the "L" hotkey」
  - **The Truth About Defilade's AI Soldiers**：「I know a lot of you guys are asking for 4v4 and 5v5... This is why even 2v2 is a big ask at the moment, let alone 3v3, 4v4 or 5v5.」**算力对比**：「In a basic RTS example, a unit might perform one visibility check against an enemy. In Defilade, a single soldier can evaluate 26 different cover positions, checking whether he's hidden when crouching and whether he can see the enemy when peeking out.」表：**1 soldier — 1 vs. 52 checks / 10 soldiers — 10 vs. 520 checks / 100 soldiers — 100 vs. 5,200 checks / 500 soldiers — 500 vs. 26,000 checks**；「every single building, every floor and every room can be accessed... Even vehicles are recognised as moving cover」；测试：「I ran a test with 100 soldiers against 100 soldiers, with absolutely no graphics being rendered. In just 10 seconds, the AI performed: 36,300 evaluations of potential cover positions / 20,669 checks to determine whether something was physically blocking a line through the environment / 5,980 of those checks specifically to determine whether soldiers could hide behind cover or peek out」「That's over 2,000 individual line checks every single second.」「You can turn your graphics all the way down and your CPU still has to do all those calculations.」
  - **It's finally here guys!**：EA 后 2 日内补丁时间线（2026-12-02 → 12-15）：「EVERY UPDATE SINCE THE DEMO — 2 december, v0.1.205 to v0.1.209: AI SUPPLY on the skirmish page... 3 december, v0.1.210 to v0.1.212: TACTICAL PAUSE, press SPACE in any single player match and keep giving orders while the battle stands still... 4 december... 13 december, v0.1.232: ECHELON... 14 december, v0.1.233 to v0.1.235: DEFEND... 15 december, v0.1.236 to v0.1.238: simplified chinese...」；「the multiplayer lobby list shows up to 50 games at a time」。
  - 另有 2026-12-02 发布的「The demo has been officially decommissioned!」（gid 519766412986986907，20 回复），未取全文。

### O4：A 官方 — Steam 在线人数 API
- URL：https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=5246700
- 抓取日期：2026-12-31
- 关键内容：`{"response":{"player_count":13118,"result":1}}` → 同时在线 **13,118**。

---

## 社区源（B 级，仅交叉/引用观点，标 Community）

### C1：B 社区 — Steam 评测页（top-rated 与 mostrecent，英文）
- URL：https://steamcommunity.com/app/5246700/reviews/?browsefilter=toprated&p=1&b=english ；https://steamcommunity.com/app/5246700/reviews/?browsefilter=mostrecent&p=1&b=english
- 抓取日期：2026-12-31（top-rated 10 条 / mostrecent 10 条；均标 "Early Access Review"）
- 关键内容（原文摘录）：
  - top-rated #1（Recommended, 1.9 hrs, 15 Dec）：「Great concept... THO I AM MISSING A SAVE BUTTON... Hopefully this feature arrives soon」（12-20 存档已上线）
  - top-rated #2（Recommended, 20.7 hrs, 16 Dec）：「It's a MIX... when a conflict takes place between 1/2 squads vs 1/2 enemy squads, yup, it's amazing all right... The problem is when the game gets to the stage it's supposed to be ready for - medium/large scale battles... Your soldiers forget what trenches are for sooo they stay out in the open」
  - top-rated #3（Recommended, 23.6 hrs, 17 Dec）：「good game for early access only issues that I have with the game are the AI pathfinding and RPG squads not shooting a target unless you pray 17 times」
  - top-rated #4（Not Recommended, 1.0 hrs, 15 Dec）：「this supposedly "smart AI" is just not smart. Units make stupid movements, move at a snails pace, or stop in random positions」
  - top-rated #5（Recommended, 16.5 hrs, 18 Dec）：「THE POTENTIAL IS THERE... I'd wait a bit to buy it. Let them work out the AI issues first... ESPECIALLY with the sandbox mode which allows you to just watch two AI armies fight and intervene how you like」「Optimization is a serious issue as well on larger battles」
  - top-rated #6（Recommended, 20.4 hrs, 21 Dec）：「For those of us who grew up playing Men of War, Company of Heroes and similar titles, Defilade feels like a breath of fresh air」「the developer continues to shoot updates」
  - top-rated #8（Recommended, 20.8 hrs, 27 Dec）：「9.5/10 Very excited to see where this goes」
  - top-rated #9（Not Recommended, 34.7 hrs, 15 Dec）：「it comes to mechanized infantry combat, light armour engagements, modern trench warfare, drones and supply line management」
  - top-rated #10（Recommended, 33.8 hrs, 24 Dec）：「I had a rifleman named Ryan... a cinematic masterpiece with old school RTS sprinkled on top」
  - mostrecent（30 Dec）：Not Recommended 7.7 hrs「Ai Slop」；Recommended 5.0 hrs「good use of AI」；Recommended 3.2 hrs「A very promising game... I look forward to seeing global tournaments for it」；Recommended 58.6 hrs「Been playing RTS for years. This game thought of it all.」；Recommended 1.6 hrs「Broken arrow should be ashamed.」；Not Recommended 5.4 hrs「Feels more like a simulation rather than a game... you don't really know what your troops are doing, it's very automated, and you also need to really understand the tactics you have in the options」「LOS is really hard to read」；Recommended 6.4 hrs「One of the best isometric RTS of modern warfare evermade!」；Recommended 11.9 hrs「just wish I could have extra large maps or XXL maps」；Recommended 25.5 hrs「very cool Rts game i reccomend」
  - 说明：以上为玩家个人观点，与官方事实冲突时以官方为准。

### C2：B 社区 — Steam 讨论区（General Discussions，1,914 active topics）
- URL：https://steamcommunity.com/app/5246700/discussions/
- 抓取日期：2026-12-31（首页 15 帖；逐帖读 OP 与回复：Worth buying?/supporting? / The enemy AI is just being cheaters now / Favorite way to play against AI? / Player units seem to reuse to take action without being baby-sat / C&C Generals dream? / Making soldiers use trenches / What is the difference between the different AIs? / We need barrel artillery for the REDFOR / Suggestion: Additional Ideas for Trench's and Rebel Tunnels）
- 关键内容：
  - 「Worth buying?/supporting?」：「I played a lot of Men of War: Assault Squad 2. This scratches the same itch. Game just launched a week ago, but has already improved quite a bit.」「Play against bots, train and have fun. Then after like 5h, try mp. Best rts game, not perfect, but It feels alive and is improving by the days.」[Community]
  - 「The enemy AI is just being cheaters now」（20 回复）：「They are running through the fog of war to go straight to your HQ and destroy trucks there... Your ATGM doesn't want to fire on the tank right in front of them... Your tank isn't firing back on their tank...」；回复：「From my experience, manually firing AT units is the most effective... you can't just plant them somewhere and hope they'll work correctly on their own」「I agree, the gambit AI is just annoying to play against」；「I would argue Defilade shares more DNA with World in Conflict / Wargame: Red Dragon / Broken Arrow / WARNO」[Community]
  - 「Favorite way to play against AI?」：「just watch bottom of the screen where trucks come in now, u have ai spawning there and their troops running all the way down the side maps」「Tremch」「I typically play legacy conquest (no tickets) on a medium map, with the AI having a slight to moderate advantage in the map layout」[Community]
  - 「Making soldiers use trenches」：「I clear out a piece of trenches, I do heavy suppressive fire, I drop off troops, order them to enter the trench, half the time some of them refuse to do so and get hit」；回复：「I've had some success using the "assault trench" order... Pulled up with a Bradley, disembark, give the order」「If you just right click them they will essentially go there and die trying. You need to either select auto first and then give the order so they pick the assault type themselves, or you need to select the trench assault」[Community]
  - 「What is the difference between the different AIs?」：「There is Gambit, Echelon, Spearhead, Dem, but there seem to be no help texts.」；回复：「Gambit comes round the side, raids your bases and supply road, and can attack from 3:30. Echelon attacks steadily with squads and vehicles, even against the odds. Spearhead builds up and waits until it is about 1.8 to 1 ahead. Dem goes at 1.5 to 1 and lays a lot of mines.」[Community, 引自第三方 wiki 链接]
  - 「Player units seem to reuse to take action without being baby-sat」：「AI AT units: Auto fire at max range against my vehicles every time with great accuracy / My AT units: Refuse to shoot anything at any range unless I tell them to manually」；回复：「The usual reason for a silent ATGM team is that it is still packed. Use DEPLOY ATGM or hold right click and drag before the tanks come, because setup takes 20 seconds. Keep it more than 45 m from a base too, or the launcher stays empty after two shots. Your drone men never pick vehicles by themselves, you have to right click the target.」[Community]
  - 「We need barrel artillery for the REDFOR」：「The Grad has low damage and range.」；回复：「Grad is not that bad into west howitzer if it can get a shot off」「They already have the best artillery in the game, the TOS」[Community]
  - 首页其余 topic 标题：「C&C Generals dream?」「Suggestion: Allow Players to Modify Supply Routes」「Suggestion: Additional Ideas for Trench's and Rebel Tunnels」「[RU] Русификатор текста」「Making soldiers use trenches」「What is the difference between the different AIs?」「PINNED: The demo has been officially decommissioned!」[Community]

### C3：B 社区 — 商店页/官方站之外的玩家实测汇总（来自 C1/C2，非独立源）
- 本项不单独列 URL；仅用于把 C1/C2 中的「玩家实测」与官方数字分开标注。

---

## 按关键词分节（与矩阵 P0 行对应）

## defilade beginner guide / defilade tips / defilade tips and tricks / defilade rts tips / defilade game guide / defilade guide reddit / defilade gameplay

### 来源 1：A 官方 — Steam 商店页 appdetails（O1）
- 抓取日期：2026-12-31
- 关键内容：「Defilade is an ambitious real-time strategy game that brings a never-before-seen smart AI soldier system to the genre. Set in the modern day, it has three factions (West, East and Rebels) fighting it out from advanced trench warfare to urban combat to the desert plains.」「SOLDIERS THAT THINK & PLAN」「Soldiers have multiple different real world Drill simulation tactics coded into them, when it's on auto they will choose the most appropriate drill for the situation on hand and execute it automatically.」「Building complex trench systems anyway you want!」

### 来源 2：A 官方 — 2026-12-15 EA 上线公告（O2）
- 抓取日期：2026-12-31
- 关键内容：DEFEND / ECHELON / BOTS IN EVERY SEAT / JETS AND STRIKES / AFTER ACTION REPORT / MAP GENERATOR / ZOOM / TRENCHES / SIMPLIFIED CHINESE / AND A LOT MORE（TACTICAL RETREAT、CTRL 看视野、HOTKEYS 页、C-RAM、bridge tank）逐条原文（见 O2）。

### 来源 3：A 官方 — 置顶帖「Defilade Dev Disclaimer」（O3）
- 抓取日期：2026-12-31
- 关键内容：「Orders aren't instant, under fire they move cover to cover and a pinned guy waits a few seconds before he pushes on」「There are multiple assault drills at the bottom middle when a squad is selected. The default is more of a "follow orders even if I die", the rest are based on real world military drills.」「please report it with the "L" hotkey」

### 来源 4：A 官方 — 2026-10-22 Demo 公告（O2）与 2026-12-29 平衡公告（O2）
- 抓取日期：2026-12-31
- 关键内容：「New orders: ATTACK MOVE and SECURE AREA」「Waypoints, and Shift-click to add to your selection」「AI SUPPLY is now called DIFFICULTY. It goes from extremely easy at 25 percent to extremely hard at 400 percent」「CLEAR BUILDING, the button, clears the whole building too」「Soldiers in a trench, in a house or on a roof stay there when you order them to shoot somebody they can already hit」

### 来源 5：B 社区 — Steam 讨论区（C2）与 Steam 评测（C1）
- 抓取日期：2026-12-31
- 关键内容：「Use DEPLOY ATGM or hold right click and drag before the tanks come, because setup takes 20 seconds. Keep it more than 45 m from a base too, or the launcher stays empty after two shots」「Play against bots, train and have fun. Then after like 5h, try mp.」「I've had some success using the "assault trench" order」[Community]

## defilade ai / defilade game ai / defilade rts ai / defilade ai types / defilade ai reddit

### 来源 1：A 官方 — 置顶帖「The Truth About Defilade's AI Soldiers」（O3）
- 抓取日期：2026-12-31
- 关键内容：26 cover positions → 1 vs 52 checks；1/10/100/500 soldiers 表；100v100 10 秒 36,300 / 20,669 / 5,980；「over 2,000 individual line checks every single second」；「2v2 is a big ask at the moment」；「Every single building, every floor and every room can be accessed」「Even vehicles are recognised as moving cover」（见 O3 全文）。

### 来源 2：A 官方 — 置顶帖「Defilade Dev Disclaimer」（O3）
- 抓取日期：2026-12-31
- 关键内容：每个士兵 4 项个人属性、名字/军衔/晋升、压制、士气、投降（建筑内不投降）、只知所见所闻、订单非即时、drills、伤员/绳索/医疗、弹药/卡壳（见 O3 全文）。

### 来源 3：A 官方 — 2026-12-29 AI Soldier Logic 公告（O2）
- 抓取日期：2026-12-31
- 关键内容：「More than a hundred small fixes to how they pick cover」「Soldiers you send into a building now go through all of it, floor by floor, up to the roof」「When a squad stops, the soldiers look out in every direction」「One squad against a building full of enemies often loses, so bring more」

### 来源 4：A 官方 — 2026-12-25 GAMBIT AI 公告（O2）与 2026-12-15 ECHELON/DEM 公告（O2）
- 抓取日期：2026-12-31
- 关键内容：「GAMBIT, the new AI commander... He gathers his army before he attacks, comes around the side and raids your bases」「ECHELON... sends its squads out in pairs」「DEM... answers the tricks people used to beat the AI with wider flanks, a lot of mines and surprises」

### 来源 5：B 社区 — Steam 讨论区（C2）
- 抓取日期：2026-12-31
- 关键内容：「Gambit comes round the side, raids your bases and supply road, and can attack from 3:30. Echelon attacks steadily with squads and vehicles, even against the odds. Spearhead builds up and waits until it is about 1.8 to 1 ahead. Dem goes at 1.5 to 1 and lays a lot of mines.」（回复，引第三方 wiki）「The usual reason for a silent ATGM team is that it is still packed... setup takes 20 seconds」[Community]

## defilade game modes / defilade modes / defilade modes explained / defilade rts factions / defilade game factions / defilade game units / defilade rts units / defilade unit guide

### 来源 1：A 官方 — Steam 商店页（O1）
- 抓取日期：2026-12-31
- 关键内容：三阵营（West, East and Rebels）；Rebels 原文（improvised weaponry / tunnel networks / IED / land drones explode / stack RPG+Anti Air on any vehicle）；frontlines mode「massive large scale conflict mode where you can see the front change in real time」；categories Single-player / Multi-player / PvP / Online PvP / Co-op / Online Co-op。

### 来源 2：A 官方 — 2026-12-15 EA 上线公告（O2）
- 抓取日期：2026-12-31
- 关键内容：DEFEND 模式原文；ECHELON；1v1 up to 3v3；SU-35 / A-10 Warthog；guided bomb / napalm strike / mine drop B-52 / carpet bomb；BLUE Apache / Black Hawk（10-22）；Bradley、Leopard 2A4（10-22）；KA-52（12-16）；bridge tank；C-RAM；FRONTLINES「wars of about an hour」。

### 来源 3：A 官方 — 各补丁公告（O2，2026-12-16 → 12-29）
- 抓取日期：2026-12-31
- 关键内容：Quick Match 1v1 or 2v2（12-17）；lobby search（12-15）；Gepard / ZU-23 / Kub / Verba（12-18）；Grad / TOS / howitzer（12-19 + 12-29）；BMP-3 / Bradley（12-18）；MAXXPRO / KOZAK（12-26）；ATGM TEAM 700（12-18）；Scud（12-21）；ammo truck（12-18）。

### 来源 4：B 社区 — Steam 讨论区（C2）
- 抓取日期：2026-12-31
- 关键内容：「I played a lot of Men of War: Assault Squad 2. This scratches the same itch.」「World in Conflict / Wargame: Red Dragon / Broken Arrow / WARNO」「I typically play legacy conquest (no tickets) on a medium map」「They already have the best artillery in the game, the TOS」[Community]

## defilade trenches / defilade building / defilade cover / defilade shields / defilade defenses

### 来源 1：A 官方 — Steam 商店页（O1）
- 抓取日期：2026-12-31
- 关键内容：「Mines, Barbwire, Tank traps, Machine gun nests, tank trenches, trench bunkers, netting to protect from FPV drone strikes」「garrison buildings and roof tops, fight in tunnel systems」「Almost every single object, vehicle even trees standing or blown off, gets used as cover」

### 来源 2：A 官方 — 2026-12-15 EA 上线公告（O2）
- 抓取日期：2026-12-31
- 关键内容：TRENCHES 原文（curved walls / timber / sandbags / big shells cave them in / blast wall stack two high）；「hold CTRL with a unit picked to see exactly what it can see」「a house coming down blows smoke out of its walls floor by floor as it falls」「rebels can dig a barracks into a tunnel wall」（12-21）「the blast wall」（12-13 时间线）。

### 来源 3：A 官方 — 2026-12-28 沙漠图公告（O2）、2026-12-29 AI 公告（O2）、2026-12-26 修复公告（O2）
- 抓取日期：2026-12-31
- 关键内容：新沙漠（mountains / old halls / flag inside a mountain / sandstorm / build on hills / old mud houses / castles / broken city wall）；「CLEAR BUILDING」「HOUSE ASSAULT」「A held roof still costs men」「soldiers going out onto a roof ... throw their grenades first」；「You can no longer dig a trench in water」「Camo nets hide your men from drones」（10-22）「hesco, fob walls, wire and tank traps still stop men on foot」（12-21）「Dig your tank in so only the turret shows」（10-22）。

### 来源 4：B 社区 — Steam 讨论区（C2）
- 抓取日期：2026-12-31
- 关键内容：「I clear out a piece of trenches, I do heavy suppressive fire... half the time some of them refuse to do so and get hit」「I've had some success using the "assault trench" order... Pulled up with a Bradley, disembark, give the order」[Community]

## defilade guided bomb / defilade air strike / defilade helicopter / defilade tanks / defilade vehicles / defilade drone

### 来源 1：A 官方 — 2026-12-15 EA 上线公告（O2）
- 抓取日期：2026-12-31
- 关键内容：JETS AND STRIKES（SU-35 / A-10 / GAU-8 / guided bomb / napalm strike / mine drop / carpet bomb）；「a C-RAM on every HQ that shoots down rockets, shells, bombs and drones」「the bridge tank in FRONTLINES on every map with a river」「one right click puts your men into a vehicle」「the tactical nuke... it launches from a missile silo」（10-22）「the enemy gets 3 minutes to destroy it」。

### 来源 2：A 官方 — 2026-12-18 平衡公告（O2）与 2026-12-21 Direct Fire（O2）与 2026-12-29 v0.1.281（O2）
- 抓取日期：2026-12-31
- 关键内容：坦克 20% 更强 / 3 shells 或 4 rockets / 主炮 115 m 对步兵 264 m 对载具 / BMP Bradley 115 m、216 m（skirmish 194 m）/ 迫击炮 250 m / air defence 15% / Gepard ZU-23 Kub Verba / ATGM TEAM 700 / ammo truck 308（skirmish）750（FRONTLINES）；Direct Fire（F）；tunnel barracks；IED 4 秒；one-way drone 1700/1900/2200；FPV 每 15 秒 1 架、最多 4 架；「Air defence is 10 percent stronger」「Grad 20 percent further, spread 15 percent wider」「howitzer 15 percent less far」。

### 来源 3：A 官方 — 2026-12-17 救护车/烟雾公告（O2）与 12-16 KA-52（O2）
- 抓取日期：2026-12-31
- 关键内容：ambulance medics / POP SMOKE / KA-52 / one way drone card / DEFEND bridge tank。

### 来源 4：B 社区 — Steam 评测（C1）与讨论区（C2）
- 抓取日期：2026-12-31
- 关键内容：「Your ATGM doesn't want to fire on the tank right in front of them」「They already have the best artillery in the game, the TOS」「ATGM... setup takes 20 seconds... 45 m from a base」[Community]

## defilade update / defilade updates / defilade update today / defilade game update / defilade early access / defilade release date / defilade rts release date

### 来源 1：A 官方 — Steam News 全部 25 条官方公告（O2）
- 抓取日期：2026-12-31
- 关键内容：12-29 / 12-28 / 12-26 / 12-25 / 12-21 / 12-20 / 12-19 / 12-18 / 12-17 ×3 / 12-16 ×4 / 12-15 ×3 / 12-01 / 10-22 / 10-04 / 09-29 / 09-22 逐条要点（见 O2）。EA 15 天 25 条官方公告，其中 12-15 → 12-29 约 20 条。

### 来源 2：A 官方 — 置顶帖「It's finally here guys!」（O3）
- 抓取日期：2026-12-31
- 关键内容：12-02 → 12-15 每日补丁时间线（v0.1.205 → v0.1.238）逐条（见 O3）。

### 来源 3：A 官方 — Steam 商店页「Early Access Release Date: Dec 15, 2026」（O1）
- 抓取日期：2026-12-31
- 关键内容：release_date Dec 15, 2026；Early Access 标签；「Early Access Game」。

### 来源 4：B 社区 — Steam 评测（C1）与讨论区（C2）
- 抓取日期：2026-12-31
- 关键内容：「the developer continues to shoot updates」「improving by the days」[Community]

## defilade release date / price / ps5 / xbox / steam / steam deck / review / steam charts / player count / demo / steam key

### 来源 1：A 官方 — Steam appdetails 与商店页 HTML（O1）
- 抓取日期：2026-12-31
- 关键内容：Dec 15, 2026 / $19.00（1900/1900/0）/ Windows + macOS / 2 语言（English, Simplified Chinese）/ Very Positive 81% of 5,120（summary 4170/5120）/ recommendations 9318 / categories / platforms / pc & mac requirements / movies / screenshots / AI disclosure / Mature Content / ratings / dlc 5383330 = Defilade Playtest / no demos / no achievements / no metacritic。

### 来源 2：A 官方 — 2026-12-19「demo decommissioned」（O2）与 2026-12-15 EA 上线公告（O2）
- 抓取日期：2026-12-31
- 关键内容：「The demo has been officially decommissioned. It had become very outdated in every aspect」「Early access is out now, on the newest build with everything since the demo came out two weeks ago」；「the multiplayer lobby list shows up to 50 games at a time」；「the game is $19.00」via appdetails。

### 来源 3：A 官方 — Steam 在线人数 API（O4）
- 抓取日期：2026-12-31
- 关键内容：13,118 current players。

### 来源 4：B 社区 — Steam 评测（C1）与讨论区（C2）
- 抓取日期：2026-12-31
- 关键内容：Steam 评测「Very Positive」来源社区感受；「Worth buying」帖观点（Men of War 类似 / improving by the days）；「Broken arrow should be ashamed.」[Community]

## defilade multiplayer / defilade co op / defilade demo coop / defilade demo multiplayer / defilade max players / defilade players / how many players is defilade / defilade player count / defilade multiplayer not working

### 来源 1：A 官方 — Steam 商店页 appdetails（O1）
- 抓取日期：2026-12-31
- 关键内容：categories 含 Single-player / Multi-player / PvP / Online PvP / Co-op / Online Co-op / Family Sharing；store 描述「Multiplayer matches are underway and it is the most fun!」；CPU 说明「even 2v2 is a big ask at the moment」（置顶帖）。

### 来源 2：A 官方 — 2026-12-15 EA 上线公告（O2）
- 抓取日期：2026-12-31
- 关键内容：「seats for anything from 1v1 up to 3v3」「in a multiplayer lobby the host can put bots in any free seat on either team」「in co-op everyone joins the west」「passwords and kick in multiplayer lobbies, and an army cap for every player」「the multiplayer lobby list shows up to 50 games at a time」。

### 来源 3：A 官方 — 2026-12-17 Quick Match / Waiting For Players、2026-12-15 Lobby Search、2026-12-25 Christmas update、2026-12-26 v0.1.277（O2）
- 抓取日期：2026-12-31
- 关键内容：Quick Match 1v1 or 2v2 / fifteen seconds to accept / ten minutes wait；lobby 搜索框；version 显示；filters；host 的 PC 跑比赛；2v2v2 1v1v1 离开规则；「A 2v2v2 or 1v1v1 no longer ends for everyone when the players of a beaten side leave」；「saving is for single player matches」。

### 来源 4：A 官方 — GetNumberOfCurrentPlayers（O4）
- 抓取日期：2026-12-31
- 关键内容：13,118。

### 来源 5：B 社区 — Steam 讨论区/评测（C2, C1）
- 抓取日期：2026-12-31
- 关键内容：「Play against bots, train and have fun. Then after like 5h, try mp. Best rts game」[Community]
