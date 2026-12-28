# GRIMKEEP — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-29**（除另注）。层级：**A 官方**（O1–O6） / **B 社区**（C1–C3）。
> 对应矩阵：`keyword-results/grimkeep-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述（本机 DNS 污染，`dig @1.1.1.1` 取 IP 后 `curl --resolve store.steampowered.com:443:23.193.226.117` 取得）；Steam 商店页 HTML 抓评测汇总、tag、内嵌 review summary；Steam News 用 ISteamNews API（appid 3509380，30 条，2025-04-24 → 2026-12-22；除 1 条 PlayGround.ru 第三方转载外均为 `steam_community_announcements` 官方）；官方站 grimkeepgame.com（Cloudflare 正常 200）抓 /heroes/ /dice/ /combos/ /items/ /faq/ 五个页面；PlayStation Store en-us concept 10014269 抓 PS5 价/发售日/评分。
> **竞对站不引用**：本轮未抓取任何竞对攻略站；全部来自官方源 + Steam 评测/讨论（标 Community）。
> 抓取备注：① `store.steampowered.com/appreviews` JSON 端点 302 回首页（2026-12-29）→ 评测数取商店页 HTML 内嵌 `summary_num_*`（472 正 / 569 总 / 79%）；② Steam 评测页 top-rated `?browsefilter=toprated` 返回 10 条（8 条负评）→ 只用于引述代表性玩家观点，不作统计；③ Steam 讨论区 General Discussions 147 active topics，取 8 帖逐帖 curl 读 OP + 回复；④ Steam 公告 eventcomments/<gid> 302 到列表、`/news/app/3509380/view/<gid>` 回 news hub → 公告统一引 `https://store.steampowered.com/news/app/3509380` 与 ISteamNews API；⑤ 官方站 roadmap 图经 macOS Vision OCR 读取（2026-12-29），英文原文逐项摘录；⑥ PlayStation Store 未取到文字评测，只取到 4.48 / 234 ratings 汇总。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 HTML + appdetails API
- URL：https://store.steampowered.com/api/appdetails?appids=3509380&l=english&cc=us ；https://store.steampowered.com/app/3509380/GrimKeep/
- 抓取日期：2026-12-29（appdetails `success: true`；商店页 HTML 163,963 字节）
- 关键内容（字段原样 / 原文摘录）：
  - `name`: **GrimKeep**；`steam_appid`: **3509380**；`type`: game；`is_free`: false；`required_age`: 0；`controller_support`: **full**。
  - `developers`: ["**Resolution Games**"]；`publishers`: ["**Resolution Games**"]；`website`: "https://grimkeepgame.com/"；`support_info`: url https://www.resolutiongames.com/support，email ""。
  - `release_date`: {"coming_soon": false, "date": "**Nov 30, 2026**"}；`genres`: **Adventure, Indie, RPG**。
  - `price_overview`（US）：initial **1499** / final **1499** / discount_percent **0** → **$14.99 USD**（2026-12-29 抓取时无折扣）。
  - `platforms`: **Windows true / mac true / linux false**；`controller_support`: **full**。
  - `categories`: **Single-player; Steam Achievements; Full controller support; Custom Volume Controls; Mouse Only Option; Playable at your own pace; Playable without Timed Input; DualSense Controller Support; Save Anytime; Touch Only Option; Steam Cloud; Family Sharing**。（无 Steam Workshop、无 Multi-player）
  - `dlc`: 无该字段；`demos`: 无该字段（商店页无 Demo 按钮）。
  - `achievements`: **total 30**；highlighted 10 条：Another Grim Tale / One More Chapter / An Apple a Day... Takes Your Breath Away. / Hold My Bear / Prince Ribbit / Relics of the Realm / A Grim Harvest / Frequent Dyer Club / Pocket Change / Gold Fever。
  - `supported_languages`: **16 种** — English*（全音频）, French, Italian, German, Spanish - Spain, Portuguese - Brazil, Portuguese - Portugal, Russian, Simplified Chinese, Swedish, Ukrainian, Japanese, Korean, Traditional Chinese, Polish, Turkish。
  - `recommendations.total`: **569**；商店页 HTML：`All Reviews: Mostly Positive (569)`，"79% of the 569 user reviews for this game are positive."；内嵌 `summary_num_positive_reviews: 472 / summary_num_reviews: 569`；`filter_options`: nReviewsPositive 472 / nReviewsNegative 120 / nReviewsSteamPurchase 569 / nReviewsNonSteamPurchase 23 / nReviewsYourLanguages 331；`bSteamDeck`: false（HTML 字段；官方 10-09 公告与官方站 FAQ 自称 Steam Deck Verified → 以官方公告为准，HTML 字段仅作记录）。
  - `short_description`: "GrimKeep is a roguelite dice-builder in a nightmare fairytale. Find items, roll your dice, and optimize your build to fire off massive damage. Cut through the horrors in the cursed city to get to the Princess. Then end her."
  - `about_the_game`（原文摘录）：
    - "GrimKeep is a roguelite dice-builder in a nightmare fairytale. Find items, roll your dice, and optimize your build to fire off massive damage. Cut through the horrors in the cursed city to get to the Princess. Then end her."
    - **"Big Damage Isn't Rolled. It's Built."**："Find items and try out different combinations for maximum damage." / "Roll the dice for powerful combos that fire off your items’ bonuses and multipliers." / "Tune your bag by acquiring dice with special abilities such as poison, healing or gold." / "Further enhance your build at the Crucible. Melt items and their abilities into something new." / "Outsmart the enemies by tactically using your defense, stuns, and heals. Your strategy determines how far you will make it." / "Use what you learned to optimize your next run, or try a totally different build."
    - **"A Rotten Nightmare Fairytale"**："The city is cursed and you must do what you can to set things right." / "Choose your path on the map and assess the risks and rewards at every crossroads." / "You are the hero of this fairytale. Play as The Huntress or The Beast and unlock more characters as you progress. Each with unique strengths to build and tune around." / "Take a chance at encounters with curious strangers in the city. You may or may not regret it."
    - **"What’s In the Game"**：「**200+ items with endless combinations**」「**60+ unique monsters**」「**7 playable heroes**」「**11 dice types**」「**16 hero skills to unlock**」
    - "Made With Love"：「GrimKeep is made by a small dev team and we’re pouring our hearts into this game!」
    - `detailed_description` 首行是「**Roadmap**」+ 一张图（= O4 的 2027 Q1 roadmap 图，12-22 公告内嵌图 `6faa1e86...png` 与 store 上 `949adeb3...avif` 同内容，经 OCR 核对）。
  - `pc_requirements`：Minimum — **OS Windows 10**；**Processor Intel Core i3-4130 / AMD FX-4300 or equivalent (dual-core, 2.5 GHz, SSE2)**；**Memory 4 GB RAM**；**Graphics DirectX 11 compatible, 1 GB VRAM: Intel HD Graphics 4400 / NVIDIA GeForce GT 730 / AMD Radeon R7 240 or equivalent**；**DirectX Version 11**；**Storage 1 GB**。Recommended — **OS Windows 10 / 11 64-bit**；**Processor Intel Core i5-8400 / AMD Ryzen 5 2600**；**Memory 8 GB RAM**；**Graphics NVIDIA GeForce GTX 1050 / AMD Radeon RX 560 / Intel Iris Xe, 2 GB VRAM**；**DirectX Version 11**；**Storage 1 GB**。
  - `mac_requirements`：Minimum — **OS macOS 12 Monterey or later**；**Processor Apple M1, or Intel Core i5 (2015 or later)**；**Memory 4 GB RAM**；**Graphics Metal-capable GPU (Apple M1, Intel Iris, or AMD Radeon)**；**Storage 1 GB**。Recommended — **OS macOS 13 Ventura or later**；**Processor Apple M1 or later**；**Memory 8 GB RAM**；**Graphics Apple M1 GPU or better**；**Storage 1 GB**。`linux_requirements` 全 TBD。
  - `movies`: **"GrimKeep | Gameplay Preview"** (id 257421846)、**"GrimKeep | Launch Trailer"** (id 257520873)；截图 8 张。
  - `ratings`：dejus 10 / steam_germany 12 / igrs 13（violence）；`content_descriptors` 空。
  - 商店页 `details_block`：Title: GrimKeep；Genre: Adventure, Indie, RPG；Developer: Resolution Games；Publisher: Resolution Games；Release Date: Nov 30, 2026。

### O2：A 官方 — Steam News（ISteamNews API，appid 3509380，30 条，2025-04-24 → 2026-12-22）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3509380&count=100&maxlength=0&format=json ；公告页 https://store.steampowered.com/news/app/3509380
- 抓取日期：2026-12-29（HTTP 200，30 条；29 条 `steam_community_announcements` + 1 条 PlayGround.ru 第三方转载 2026-10-07）
- 关键条目与原文摘录（按时间倒序，数字与专名原样）：
  - **2026-12-22「Patch Notes: Dec 22 - Happy Holidays!」**（gid 1852363463751845）：'Greetings keepers'；「After this patch, we'll take a break from general tweaks and improvements to start working on some larger, much needed features.」**Run History**：「Now you can go into the Grimoire, open the Runs tab, and there you'll find your completed runs listed with character, where it ended, Skill Points earned, and a details view too! Note: the Runs tab will only show runs that were started after the previous patch, version 1.4.」**Win Badge**：「Now the character select screen will show a victory icon on characters with which you have beaten the final boss. Note: This too is only tracking wins since 1.4.」**Tis' The Season**：「It's snowing… You might find gifts on your runs, as well as some seasonal treats.」**Move Skills**：「you can now drag to move the skills in the order that you like. There are only a few skills where the order matters… when you buy skills from the character view, they will automatically equip.」**Roadmap**：「We've had a lot of questions about what we're working on next, so we put together a few hints of what’s planned for early 2027.」（内嵌 roadmap 图，见 O4）**Fan Art**：The Once Prince fighting The Princess - art by ArtDeepMind；The Huntress with the items from a winning run - art by Mir；「Happy dark season, and enjoy barely surviving the frog apocalypse!」**Patch Notes 逐条**：「New Run tab in Grimoire that shows the history of completed runs.」「Badge and counter next to the characters you have completed the game with.」「Added seasonal items that are available during the month of December and January.」「Added new Snow weather effect.」「Added skill auto equip when buying or equipping if there is a free slot available.」「Added skill buy and equip animation.」「Added skill available to buy notification.」「Added the ability to move the skills in the skill slots like the items in the item slots.」「Added message when stunned at turn start and when clicking the dice.」「Added item card reveal for the Ritual and the Crucible.」「New “Reset Tutorial” option in Settings.」「Gamepad bumpers select and deselect all dice.」「Item Changes: Made unidentifiable item texts look normal after unlocking them in the Grimoire.」「Hemlock Dust changed so it differs from Poisoned Throwing Knives.」「Bug Fixes: Item hover tooltip also shows rituals added.」「Allow crucible items to trigger other items as long as they still follow the rule.」「Allow crucible items to unlock achievements.」「Allow crucible items to unlock characters.」「The “New!” banner no longer show up on already collected items.」「Fixed health bar visual desync if getting health buffs and de-buffs from skills.」「Show death health gift when choosing characters.」「Fixed item yellow activation highlight not lighting up at turn start.」「Dice are now redrawn after dying and being revived.」「Fixed the fade leaving the death screen cutting the fate text on normal and fast game speed. Added click to skip and continue.」「Fixed bug with the Right Monkey Paw item that the recovery bonus increased on every load of a save.」「Fixed passive effects not removing the same amount that was added when the item is removed.」「The Feral unlock now counts from the Attack press, so an item that ends the fight before the hit still unlocks her.」「The FPS row shows the actual refresh rate when VSync is on.」「Rigged Dice text now says it works in combat only.」
  - **2026-12-18「Updates Since Launch」**（gid 1852363463736870）：「We’ve received a lot of feedback and we’ve noted that many players are unhappy with the balancing. We have made some updates already, but we’re far from done.」「Here are the biggest updates we’ve added since launch: Enemies on the first map are a bit less challenging / Skills are less expensive to unlock / A bunch of balancing tweaks to enemies, costs, and items / 4 new skills have been added / A game speed setting has been added / A bunch of bug fixes and quality of life updates」「We will continue to work on the balancing, add new things to the game, and tweak things…」
  - **2026-12-09「Patch Notes: Dec 9, 2026」**（gid 1851729137110866）：**NEW ENEMIES**：「The Ram」「The Maggot」「The Housekeeper」；**MAP**：「Unique character icons.」（每张地图有独立角色图标）「Unique backgrounds for each map.」「Shortcut to view map from anywhere (M, Right Joystick Down or in the Pause Menu).」「Map backgrounds per level.」「Unique map character icons.」**DICE BAG**：「New Dice Bag and Discard Pile viewers.」「Ambience Slider and Status Effects tooltip tweak (Status effects tooltip now shows you the total)」「Ambience volume slider.」「Status effects total calculation on tooltip.」「Money recovered from enemy steal now shows on Summary screen.」**Item Changes**：「Wooden Horse: Changed from Rare to Legendary.」「Wolf Pelt: Added Reroll +1 on next attack when submitting Six of a kind.」「Feathers: Added +25 gold when submitting Six of a kind.」「Headstone: Added Health +20 when submitting Six in a Row.」「Wooden Stakes: Added player become Strong when submitting Six in a Row.」「Shortbow: Added Defense +25 when submitting Three Pairs.」「Arbalest: Added Round number is even: Mult +2.」「Lute: Added 15% chance to Stun the enemy when Submitting a Castle.」「Tankard: Added If the enemy is Stunned: Heal +50.」「Toy Soldier: Added Defense +25 when Submitting a Tower.」「Playdoll: Added the enemy becomes Poisoned when Submitting a Tower.」「Cat’s Boots: Overhealth is now added when the item is deleted instead of with a use button.」「The Dunce: Reduced starting gold from 200 to 50. (Since his starting item now generates gold)」**Bug Fixes**：「Dark Contract, Remove a Die, Potion of Focus and other items that use selected dice now work at Encounters and Campfires.」「Dark Contract no longer halves your Health when your dice bag is too small to lose the dice.」「Fixed the Chalice of the Fallen card in Character Select opening without its buttons.」「Fixed numbers, like the gold count, looking broken in Chinese.」「Steam: 1600×900 windowed mode now fits on 1080p screens.」
  - **2026-12-04「Patch Notes 12/04/2026」**（gid 1851095567578477）：「We've addressed the most pressing and clear concerns in two patches since launch, one each day.」「This patch focuses on a set of small, but hopefully impactful "quality of life" changes. A few shortcuts, speed setting, and differentiating the colors on the latest special dice a bit more.」**Studded Pauldron Nerf**：「Players have discovered a way to achieve Gold sums, and consequently Attack Damages in the millions, even billions… However, to get there, you need to play in a certain very repetitive way for a very, very long time. That goes against the ethos of the game. GrimKeep combats should be generally short and snappy… This is the reason why we're changing one of the key items in the billion damage strategy.」**Left and Right Monkey Paw**：「We were not happy with the design of the Monkey Paws, honestly they felt pretty boring to us so we decided to redesign them… if you really miss the old ones we might bring them back as new items」**Patch Notes 逐条**：「Full keyboard support, with a new Key Bindings page in Settings that lists the controls.」「Game Speed setting: slow, normal, fast.」「Select or unselect all dice with Tab or the right mouse button.」「Added a restart option to the pause menu that starts a new journey with the same character.」「Changed the main menu button to a new journey button in the win/defeat screen that goes directly to the character selection screen. The main menu is still reachable from the pause menu.」「Loading is more reliable on slower PCs.」「New Dice visuals for Sixes, Ones, High and Low dice.」**Item Changes**：「Extra Weight: Every round: -5 Health. 10% chance to add 1 Strong Die to your Dice Bag.」「Fake Weight: Every round: 10% chance to be Stunned. Heal 50% when Stunned.」「Medal of Valor: Heal 15% when the enemy is defeated. Health is less than 50%: Defense +50.」「Demon Crown: Max Health -50. Enemy defeated: Heal 10%, even above Max Health. Heal +10% if Infernal Amulet or Infernal Bracelet is equipped.」「Steam Axe: +1 Reroll. Only this item in item slots: Heal 25. Mult +6. Combo Points x4 and become Deadly.」「Snake Oil: Every round: You get Poisoned. 10% chance to add 1 Poison Die to your Dice Bag.」「Studded Pauldrons: All dice in attack: You become Armored.」「Left Monkey Paw: While equipped: Max Health +35. Consume: Sacrifice +1.」「Right Monkey Paw: While equipped: Heal 10% when the enemy is defeated. Consume: Sacrifice +1.」「Armored Status effect: Adds +10% of Defense per instance, to Defense when activated. (Effect Changed from 20% to 10%)」**Bug Fixes**：「Filter out, block purchase and usage of items replacing regular dice when you have none. Allows partial replacement, Ring of Midas for example.」「Disabled item dragging during attack sequences.」「Box of Secrets removes empty consumable slots before removing slots that have an item in them when the Box is removed.」「Quitting the game on Windows no longer shows a crash message.」「Discarding starting items that deal damage on discard on Character Select no longer soflocks.」「Golden Ring, Wide Hat, Crown Sigil ritual: drop Nine of a Kind from their combo conditions.」「Fix Bestiary showing Boss icon for Town Crier, Weaver and We The People.」「Healing dice purchase bottom right corner icon fixed to dice.」「Burning consumable slots no longer let you consume the item.」「Stacked pairs count for Three Pairs (six of a kind, 4+2).」
  - **2026-12-02「Patch Notes: Day 3 Update」**（gid 1851095567569470）：「We have also been tweaking a bunch of enemies on maps 2 and 3.」「Today we're adding more of those "early game skills/upgrades".」**Patch Notes**：「New Skill: Morning Coffee」「New Skill: Rigged Dice」「New Skill: Deadly」「New Skill: Armored」「Tweaked enemies on maps 2 and 3」「Encounter nodes no longer have a random chance of being a fight.」**Bug Fixes**：「Fixed loading a save made during the Princess fight's second or third stage restarting the fight from the first stage. It now resumes at the start of the stage you were on.」「Inspecting Gravedigger shop items not yet bought now shows the correct art in the inspection popup.」「Prevented instances where the player could end up with 0 health.」
  - **2026-12-01「Day 2 Patch Notes」**（gid 1850460853003905）：「the area that seems to be most in need of tweaking at the moment is balance, progression and difficulty.」「Big headline changes: Early enemies are a bit less challenging, and the Skills have been made less expensive.」「Note: The Skills are fun, and do help, but they're not the main vehicle of progression. In GrimKeep, the Skills are limited to three. They were not intended to be "grindy" or even necessary to have. Please regard them as slight variations. The more important way to progress is to find, equip, and figure out more items. When you equip a new item, it becomes unlocked. This means it'll be in rotation from the start in your next run.」「More items = better chance for good builds.」**Patch Notes**：「All Map 1 enemies, including elites and bosses have been tweaked in terms of stats and actions.」「Enemies in early map 2 have been tweaked to clearly be weaker than preceeding boss.」「Fix for the Eyes In The Fog encounter soft lock.」「Fix for enemy info text being able to enter a state where it is not fully shown.」「Navigation fix for 2nd map and later.」「Fix final boss music not restarting after revive.」「Fix for max rerolls from upgrades and skills being lost on save reload.」「New ability for Poison Throwing Knives.」「Unidentified Brew tooltip is now in line with the other unidentified objects.」「Reset death gift on every run start.」「Added “When you attack” when non-attack bonuses are applied like heal, defense or gold on Crucible items.」「Skill point cost lowered.」「Encounter fixes.」「Updated missing keywords for items.」「Made The Weaver enemy easier to fight since it was a real struggle to deal with this enemy.」「Various item flavor texts added.」「Tin Soldier item improvement.」「Change to Abacus item so that it has less card text with one less ability.」「Updated description on Golden Thread item.」
  - **2026-11-30「GrimKeep is OUT NOW!」**（gid 1850460852999050）：「The gates to the cursed city have opened.」「GRIMKEEP IS OUT NOW - 35% off for a limited time!」「Enter a city in ruins where its citizens are corrupted by a curse. A possessed princess awaits in the tower, but you’re not here to save her. You’re here to end her.」「GrimKeep is available on Steam for PC, Mac, Steam Deck and Steam Machine. To celebrate the release, the game is 35% off for a limited time!」「This started as a passion project and has grown into something we're incredibly proud to share with you all…」内嵌视频 https://www.youtube.com/watch?v=zQVaX3fLfYM（[previewyoutube=zQVaX3fLfYM;full]）：
  - **2026-11-20「DevLog #11: The Grim Personalities of GrimKeep」**（gid 1849827110432647，Henrik）：「we knew we wanted plenty of playable characters」「Each of them have a special ability which plays especially well with certain strategies. There are way more strategies than there are characters, and the character abilities are not so influential that they dictate exactly how you should play.」「**The Beast** - the first in our line-up, and one of two that are unlocked from the start. The Beast is a large hulking character with a lot of health points. His ability lets him re-roll dice as many times as you like, but after the regular few free re-rolls, he'll pay for them with health points. We felt this made him a pretty great starting character.」「**The Huntress** - the serious-faced woman in our capsule art. If The Beast tries to be noob-friendly, the second unlocked character almost does the opposite. The Huntress has the ability to retain re-rolls between rounds of combat. The idea is to build up an unusually high number of re-rolls by not using them incidentally, and then have items that benefit from that high number of saved re-rolls. This can make you feel weak at first, but your patience will be rewarded. A strategy that is not for the faint of heart, as most enemies will escalate and deal more damage the more rounds of combat that have passed.」「**The Feral** - small girl, big sword! She's the first of the locked characters, but pretty simple to unlock. Find an item that gives an extra die and figure out the rest to unlock the angriest teen this side of the keep. The Feral will give you an extra Mult for each die of six in your attack. I love the simplicity of this, and if I'm playing when my last brain cells are spent, I go for the "hur dur get sixes" strat. At least the goal is simple. It is also a style that is effective early on. So much so that we couldn't really give her a starting item to amplify that. So as the meanies we are, we opted for giving her a sword that is good when you attack with fives instead.」「We'll look for opportunities to talk about the rest of the cast later」
  - **2026-11-13「DevLog #10: New Encounters」**（gid 1849192144187831）：「This led to the addition of three special encounters; **The Duplicator, The Ritual, and The Crucible**.」**The Ritual**：「The Ritual lets you take a chance on upgrading an item with extra abilities. You can do this several times, with the same item or with different items. The thing is; each time you do it, there's an increasing risk that the item will go up in smoke. A so-called 'push-your-luck' mechanic.」「Each of the possible abilities your item can get are fairly minor. But several of them, and especially if you are lucky enough to get one that synergizes with your build, can be very powerful!」**The Duplicator**：「The Duplicator basically does what it says on the tin. Very powerful! You take the item that does the most for your build, and get a copy.」**The Crucible**：「The Crucible lets you combine two items into one. The Crucible takes the rules on two items, and violently and procedurally smashes them together. Not only that, but **any combination of two items will have two different outcomes depending on the order you put them into The Duplicator**.」「**The possible combinations are in the tens of thousands.** Many of them won't make any sense at all. Some will be slightly weaker than the original items, but now only take up one slot in your inventory, and some will be ridiculously overpowered.」「The Crucible has another little trick. **Some combinations will yield a pre-designed item, with their own handcrafted rules and icon. The recipes for these items are hinted at in the game's Grimoire, but it'll probably take a whole community to find all of them.**」（图注："A selection of difficult to find items that can be forged in The Crucible."）「See you at launch on November 30, and Happy Cruciblying!」
  - **2026-11-05「DevLog 9」**（gid 1848664643342136）：「GrimKeep ended up in the top 1% of most played demos」「the core calculations of attack and defense values were difficult to grasp」「expectations that it was about using only singular combos, and which dice combo was the primary one for scoring. Players seemed to expect the attacks to be about finding one combo and attacking with it. Since the game allows you to submit more dice, among which there might be several combos, that expectation caused players to generally make weaker attacks.」「The game has so far been picking the most valuable combo present in your dice selection, and giving you dice points only for that one combo, and then dice points for all dice that were part of any combo.」「combo Degradation」「combo upgrades」「we're currently testing some changes to the combos… If the fix works, you'll get points for all combos, both in attack and defense. We're also removing the combo degradation from the core rules (after using a combo its damage used to be reduced by half). This should make things easier to understand」「players… picked the second playable character in the demo; The Huntress. She has an ability that favors a more deliberate playstyle… she was also weaker than the others, statistically speaking. We did buff The Huntress by giving her a stronger starting item which also lets her benefit from her ability from the start.」「"Wolf Tooth Necklace", fitting both for the Huntress's backstory and ability!」「the demo (which consisted of the first map out of four)」「**Players need to reach the second map to start unlocking new items, as the items are tied to the maps initially.**」「we need to work out a final balance for launch. And the coolest thing we're doing is finalizing the final boss of the game」
  - **2026-10-27「Steam Next Fest is Done!」**（gid 1847286114049584）：「Our demo reviews landed on a "Very Positive" rating.」「We doubled our wishlist and follower count.」「GrimKeep was in the top 1% of all demos played.」「The demo was difficult. Too difficult. After the first few days, only about 12% of players had managed to defeat the boss. We scrambled during the SNF to get an update out」「By the time you’re seeing this, the GrimKeep demo is no longer available. But not to worry, the launch is very soon. About a month actually on November 30!」
  - **2026-10-23「Dev Update: Balance Pass」**（gid 1847286114036736）：「THE GAME IS VERY HARD」「In the full game, the first map, **"The Outskirts"**, is only the start of your run. Since the Outskirts is the entire demo, we made it a bit more difficult to better represent the full game.」「**The Huntress has a stronger starting item.**」「**Increased Death's free re-rolls to 3.**」「The enemies at the second half of the map, including the elites and the bosses, have had a nerfing overhaul, mainly health and damage numbers.」「**The Tumid's actions have been tweaked.**」「Gold gain has increased.」「Health costs on store items have been decreased.」「Elites appear slightly later in the map on average.」「Lower cost of buying extra re-rolls from The Gambler.」「Lower cost of resetting sacrifices at The Mystic.」「**Lowered the cost of "Rich Start I" from 5 to 3 skill points.**」「Tutorial: Added tutorial steps and UI highlighting to make it easier to discover the Sacrifice mechanic. Added tooltip to sacrifices text」「NEW Dice and Items: We have added 4 new types of dice: **Low Die - only has 1,2,3 faces. High Die - only has 4,5,6 faces. Die of 6 - only has sixes. Die of 1 - only has ones.**」「Added Unidentified Crystal item」「Added Ring of Truth item」「Added Left Monkey Paw」「Added Right Monkey Paw」
  - **2026-10-20「Demo Patch Notes: 0.0.4188」**（gid 1846651706695857）：「The Anger now becomes deadly when it acts, so its intent always shows the damage you'll actually take」「**If the enemy's next attack would kill you and you still have a sacrifice left, the sacrifices counter on the combo sheet shakes to remind you**」「The tutorial has a new step that explains sacrifices」「The Duplicator no longer traps you when your inventory is full. You can confirm leaving an item behind」「Enemies: Many enemies have shorter names (**The Infernal Grimalkin is now The Grimalkin, The Accursed Portal is now The Portal**), and enemy descriptions have been rewritten」「Small reduction of difficulty on some enemies, including bosses.」「The Huntress has a stronger starting item.」「New haptics setting: turn controller vibration on or off」「Roll selected dice setting: re-roll works with every die selected and no longer wastes a re-roll when none are selected」「Fixed saves made right at the start of a run being rejected as corrupted」「Fixed save & quit on the death screen breaking your save. Quitting there now ends the run, like give up」etc.
  - **2026-10-09「Thanks for the Feedback + Steam Deck Verified」**（gid 1846018067933444）：「we want to share that **GrimKeep is now Steam Deck verified**, yayyyy! This includes the demo too, and **you can play on PC, Mac, Steam Deck and Steam Machine. We support both controllers and keyboard and mouse.**」「it's only available until October 26.」
  - **2026-10-06「GrimKeep Demo Available Now + Release Date」**（gid 1845383656396349）：「our demo is now available here on Steam for PC and Mac」**What's In the Demo?**：「The Outskirts region, start to boss fight」「3 playable heroes - The Huntress and The Beast, plus The Feral to unlock」「Persistent upgrades that carry between journeys」**In the Full Game**：「200+ items, 60+ monsters, 7 playable heroes, 30 hero skills」「More regions beyond the Outskirts」「The Crucible - melt items and their abilities into something new」「The Ritual - add new abilities to your items」「**Shortcuts - find shortcuts in the map**」「**GrimKeep will be released on November 30, 2026 for $14.99 USD.**」「the demo available from today and throughout the event until October 26」（注：此处写 30 hero skills，商店页/官方 FAQ 写 16 hero skills；正文以商店页 16 为准并注明官方两处数字不一致）
  - **2026-08-28「#8 August Devlog: Alpha Test Results」**（gid 1842212951302780）：「we invited around 50 people」「The game has 180+ items that you can use to build your own strategies, but not all of those items are available from the start. **The unlock system works by having a starting pool of items where items are drawn at random as post-combat rewards. Once you reach the second map, they're also drawn from a pool tied to that map. Any items you put in your inventory will be 'unlocked', i.e. part of the starting pool. The more you play and use items, the more of them will be available when you start a run. This gradually expands your possible synergies.**」「we're adding more player involvement by letting you decide which upgrades you take into a run. **These can be set per character too**, so you can tweak each of the characters to their strengths.」「the player directed progression」「We'd love to discuss some version of "NewGame+"」
  - **2026-07-23「#7 July Devlog: What Happens When You Die?」**（gid 1839041357026749）：「add a die roll with **Death's Die** in GrimKeep. This die might let you continue with full health, or give you various boons for the next game, or simply give you nothing if you're unlucky.」「Death by Samuel Schultz」「See you in The Sea of the Reaper!」「every defeated player character, every 'death' if you will, is a very common exit point in the player journey. It's a source of 'churn'」
  - **2026-06-25「#6 June Devlog: Anatomy of a Fight」**（gid 1836506165548812）：「You traverse a world via a node map… The majority of nodes on this map will be combats, but there will also be random encounters, various shops, and the much needed recovery of a campfire.」「**You have 5 dice, that you will roll and re-roll, to achieve a "Combo".**」「**These Combos will be familiar to most from games like Yatzy and Poker; pairs, straights, of-a-kind, and so on. The combos give you points that go into your attack, together with the points on the dice. This score will be multiplied by a "Mult", as the final step before dealing you damage to the enemy.**」「Before that Mult however, you might also have "Items" in a small inventory. If you gather these items well, they'll interact with the components of the game, increasing various scores and the Mult, to deal higher and higher damage.」「**The enemy will show you what they'll do after your attack.** Commonly attack you back, or do a special type of attack somehow. This might affect your decisions.」「(Enemy will attack you for 40 in its round)」「**The dice you didn't submit in attack will be used in defense, counting combos and dice points in a similar way. You can also fully defend.**」「(Pair left for defense and a Three of a kind used for attack)」「You'll earn gold to spend in the shop.」「There will be special dice and status effects that go into unique strategies.」「We've proven internally that this gives enough "problem space" to beat the game in many different ways.」
  - **2025-11-03「DEVLOG 5」**（gid 1815034433003588）：art style — 2.5D，「unhealthy greens, greys, and browns」「all these 2D assets are all put together in a 3D scene in Unity」。
  - **2025-09-23「DEVLOG #04」**（gid 1811138915548312）：「GrimKeep’s core loop is combat with dice-and-combos.」「You deal damage using dice points and poker/Yatzy-style combinations. On top of that, you build an inventory of items that trigger under certain conditions and chain together for big payoffs.」「The long-term fun comes from creating builds where those items reliably trigger and synergize.」
  - **2025-06-02「DEVLOG #03」**（gid 1800991756444337）：「Our playable heroes are reimaginings of famous Brothers Grimm fairy tale characters, now older, wearier, and shaped by years of hardship since their original tales ended.」「A single defining stat: Health.」「A pre-equipped item (potentially).」「Slight variations in point values from dice combos.」「**Some civilians are still out there, hiding, surviving, and maybe a little... off.**」「**Enemies in GrimKeep are grotesque parodies of their former selves. A butcher might become a hulking beast wielding meat cleavers; a seamstress may stitch herself into something monstrous. And when they kill, they drag their victims back to the castle.**」「**Before you act, you'll get a hint about their next move, letting you adjust your strategy.**」「Example: if they're prepping to defend, it might be a good time to trigger a healing combo or buff.」
  - **2025-05-12「DEVLOG #02」**（gid 1799088287953226）：「inspired by two sources; Lovecraftian Mythos, and fairy tales. Grimm's fairytales of course」「**The Little Red Riding Hood**… now she is older… She goes by the name Red」「2.5D… two-dimensional pictures, but placed in a 3D environment!」
  - **2025-04-24「DEVLOG #01」**（gid 1797820624465619）：「The GrimKeep, team consists of only two people!」「Henrik Pettersson and David Filipe」「While you could imagine a game where all the little special rules are on the dice, that's not really what we're doing. Dice aren't natural holders of rule texts in the same way cards are. **So we've opted for a normal set of six-sided dice for the start of the game, and what you primarily manage are "Items" that react to the dice results**」「We aim to make GrimKeep enjoyable for everyone, whether they have just 10 minutes during their commute or want to immerse themselves for hundreds of hours.」
  - 其余：2026-07-13「GrimKeep Gameplay Overview Video」（内嵌视频 https://www.youtube.com/watch?v=Y5VVE-NAwJU）；2026-07-07「Join the Alpha Playtest!」；2025-10-08 / 10-10 / 10-20「Character Art」三条；2026-10-19「GrimKeep on Steam Next Fest!」；2026-10-07 PlayGround.ru 俄语第三方报道「GrimKeep выйдет 30 ноября」（非官方，只作日期旁证，不引用）。

### O3：A 官方 — 官方站 grimkeepgame.com（2026-12-29 抓取，全部 HTTP 200）
- URL：https://grimkeepgame.com/ ；子页 /heroes/ /dice/ /combos/ /items/ /faq/。PlayStation 链接 https://store.playstation.com/en-us/concept/10014269/
- 抓取日期：2026-12-29（HTTP 200；首页 64,840 字节；/heroes/ 43,927 字节；/dice/ 24,009；/combos/ 29,408；/items/ 42,058；/faq/ 47,847）
- `<title>`: "GrimKeep: A grimdark roguelite dice-builder"；meta description："GrimKeep is a grimdark roguelite dice-builder from Resolution Games, out now on Steam and PlayStation 5. Find items, roll your dice, and build for damage big enough to end the Princess."
- **首页**：「Big Damage Isn't Rolled. It's Built.」「01 Forge dice synergies — Weld faces, rig probabilities, stack triggers. Get the right dice together and a single reroll cascades into a turn that ends the fight before it starts.」「02 Scavenge items — Pry cursed trinkets from a city of monsters. Every item rewrites a rule. The dangerous ones rewrite three, and dare you to keep them.」「03 Choose your route — **Each floor is a branching map of nodes: Fights, Shops, Elites, Events. Every path closes another.**」「A hand-drawn 2D world where the fairy tales rotted through. Dark fantasy meets Lovecraftian horror in every alley, under a sky that never clears. The evil spreads from the castle at its center, and the Princess inside it is the source.」「**The Huntress and The Beast are yours from the first run. The rest, you unlock.**」
- **/heroes/「Heroes: all 7 playable characters」**：「Seven playable heroes, each starting a run with different health, gold and a perk that changes what is worth building.」
  - **The Beast** — "We're all monsters, but he can't hide it." | Stats: **250 HP, 100 Gold** | Perk: **Unlimited Rerolls: can get extra Rerolls, but they cost 10 Health.** | Starts With: **Red Rose** (Common; Three in a Row: Mult +2) — "A flowery declaration of devotion also comes with thorns."
  - **The Huntress** — "Hunts the beasts that hunt mankind." | **200 HP, 150 Gold** | Perk: **Tactical Fighter: Keeps unused Rerolls between Attacks.** | Starts With: **Wolf Tooth Necklace** (Rare; Every unused Reroll: Mult +1 and Defense -1. — "A memento of an old vengeance.")
  - **The Feral** — "Some say her rage is too cold. Some say it's too hot. She says it's just right." | **150 HP, 200 Gold** | Perk: **Feral Power: Mult +1 for each 6 in Attacks.** | Starts With: **Claymore** (Common; Each die of 5: Dice Points +32 — "Cleave or be undone.")
  - **The Once Prince** — "A frog. A man. Neither. Both." | **100 HP, 1000 Gold** | Perk: **Full Regeneration: Heals fully at the end of combat.** | Starts With: **Crown** (Rare; Three of a Kind: Combo Points: +100 — "The king’s burden is the prize of the usurper.")
  - **The Prisoner** — "In a world of horrors, she still prefers freedom." | **150 HP, 300 Gold** | Perk: **Underdog's Determination: Become Deadly when under 50% Health.** | Starts With: **Shackles** (Rare; For each die in attack: +5 Dice Points, +5 Health. — "The mind can't be imprisoned.") **Plus 2 consumable slots instead of 1.**
  - **The Tailor** — "The original "fake it til you make it" guy." | **175 HP, 800 Gold** | Perk: **Giant's Bane: Enemy Health is more than 2000: Defense +50.** | Starts With: **Smooth Rock** (Rare; If the enemy's Health is more than 2000: Mult is doubled. — "Dodge this!")
  - **The Dunce** — "Somehow exactly what you see, yet more than meets the eye." | **150 HP, 200 Gold** | Perk: **Lucky Dunce: Starts with 7 dice, but only 4 item slots.** | Starts With: **Feathers** (Rare; Six of a Kind: Mult +7 — "Stones to sink, feathers to soar.")
  - （注：12-09 补丁把 The Dunce starting gold 从 200 降到 50，但官方站 /heroes/ 仍写 200 — 两处官方数据不一致，正文以补丁为最新并标注冲突）
- **/dice/「Dice: the dice types explained」**：「Each die rolls a value from 1 to 6… The type of die determines what activating that die actually does」「Every type activates differently.」
  - **Regular / Normal** — "The baseline die. No special effect when activated"
  - **Strong** — "Adds +10 to Combo Points when activated."
  - **Deadly** — "Adds +1 to Mult when activated."
  - **Poison** — "Poisons the enemy when activated. Poison deals 2% of the target's Max Health at the start of its turn for each stack"
  - **Armored** — "Adds +10 to Defense when activated."
  - **Gold** — "Adds +10 to Gold when activated."
  - **Healing** — "Heals +3% of Max Health when activated."
  - **High** — "Only rolls 4, 5 or 6."
  - **Low** — "Only rolls 1, 2 or 3. Fewer faces means more matches, and the Knife pays +40 Dice Points for every 1."
  - **Sixes** — "Always rolls 6. Every one brings a Royal Court closer, and The Feral gains Mult +1 for each 6 she attacks with."
  - **Ones** — "Always rolls 1. Two of them make a guaranteed Pair, and with the Knife each one adds +40 Dice Points."
  - 「The eleven dice types」
- **/combos/「Combos and the damage formula」**：「Every attack produces a damage number from three values working together: **Dice Points | Base value from dice faces rolled + Combo Points | Added by the combo you hit × Mult | Multiplies everything above it**」「A Deadly die raises Mult. A Strong die raises Combo Points. The combo you roll determines base Combo Points before any items trigger.」**The full combo chart as it appears in-game**：
  | Combo | 基础 CP | 说明 |
  |---|---|---|
  | High Value | 0 CP | Singles：单骰提交即 High Value，不论点数 |
  | Pair | 5 CP | Two dice showing the same number. |
  | Two Pairs | 10 CP | Two separate pairs in a single roll. |
  | Three Pairs | 40 CP | Three pairs at once. |
  | Three in a Row | 20 CP | Any three consecutive numbers. |
  | Four in a Row | 25 CP | Four consecutive numbers. |
  | Five in a Row | 35 CP | Five dice in sequence. |
  | Six in a Row | 50 CP | All six dice in sequence. |
  | Three of a Kind | 15 CP | Three dice showing the same number. |
  | Four of a Kind | 20 CP | Four matching dice. |
  | Five of a Kind | 30 CP | Five matching dice. |
  | Six of a Kind | 45 CP | All six dice showing the same face. |
  | **Royal Court** | **100 CP** | All six dice showing a 6. The highest base Combo Points in the game. |
  | Full House (Forms) | 25 CP | Three of a Kind plus a Pair in the same roll. |
  | Castle | 40 CP | Three of a Kind plus another Three of a Kind in the same roll. |
  | Tower | 40 CP | Four of a Kind plus a Pair in the same roll. |
  - 分组标题：Singles / Pairs / Straights / Kinds / Forms（"Hybrid patterns that combine two structures in one roll."）；共 16 个 combo 名（13 + 3 Forms）。
- **/items/「Items: every rarity and effect」**：「A selection from the **200+ items** in the full game. The rest you find in the run.」（filter 标签 All | Legendary | Rare | Uncommon | Common）逐条原文（45 件：Legendary 4 / Rare 14 / Uncommon 9 / Common 18）：
  - **Legendary**：Unidentified Brew — Consume to get Max health +50；Unidentified Potion — Consume to increase dice slots by 1；Unidentified Scroll — Consume to get an extra Item Slot；Burning Torch — Each die in an attack: Mult +1 and Health -2.
  - **Rare**：Banner — Five of a Kind: Mult +6；Chipped Cup — Any Straights combo: For each die in attack: Mult +1；Crown — Three of a Kind: Combo Points: +100；Flower Crown — Each unused Reroll: Health +3；Infernal Amulet — Lose 5% Health: Dice Points x3. Mult +2；Pearl Necklace — Any Straights combo: Combo Points x2；Ringmail — Defense: x2；Serrated Blade — 25% chance: Mult x5；Skull — Five in a Row: Combo Points: +150；Wide Hat — Any Kinds combo: Combo Points x2；Wolf Tooth Necklace — Every unused Reroll: Mult +1 and Defense -1；Shackles — For each die in attack: +5 Dice Points, +5 Health；Smooth Rock — If the enemy's Health is more than 2000: Mult is doubled；Feathers — Six of a Kind: Mult +7.
  - **Uncommon**：Full Purse — +1 Reroll；Golden Apple — Pay 50 gold, heal 50 points；Vampiric Mask — Every round: Health -3. Heal 25% when the enemy is defeated；Gambler's Grogg — Special Dice are activated an additional time；Golden Ring — Any Kinds combo: Mult +2；Kite Shield — Defense: +30, Mult: +1；Surgeon's Knife — Every Round: Lose 5% Health and become Deadly；Surgeon's Needles — Health is less than 50%: Mult +3 and Heal 20；Ferry Coins — Any Straights combo: Mult +2.
  - **Common**：Hand Mirror — Three of a Kind: Mult +2；Looking Glass — Five of a Kind: Combo Points: +150；Pickaxe — Four of a Kind: Combo Points: +125；Red Rose — Three in a Row: Mult +2；Beggar's Staff — Per unused Item slot: Mult +1；Wolfskin Cloak — Attack with 5 or more dice: Reroll +2 next attack；Zweihander — Each die of 6: Dice Points +30；Buckler — Defense: +20, Dice Points +20；Bag of Deathly Things — While equipped: 2 extra Deadly dice. Any attack with 4 or more dice: You become Deadly；Bag of Defence — While equipped: 4 extra Armored Dice. Any attack with 4 or more dice: You become Armored；Bag of Gold — While equipped: 3 extra gold dice. Any attack with 4 or more dice: +20 Gold；Bag of Poison — While equipped: 3 extra Poison Dice. Any attack with 4 or more dice: the enemy becomes Poisoned；Bag of Strength — While equipped: 3 extra Strong Dice. Any attack with 4 or more dice: You become Strong；Bag of Healing Herbs — While equipped: 3 extra Healing dice. Any attack with 4 or more dice: Heal +10%；Infernal Bracelet — Lose 5% Health: Combo Points are doubled；Leering Buckle — Defense is halved, Mult +5；Knife — Each die of 1: Dice Points +40；Claymore — Each die of 5: Dice Points +32.
  - 另有「? | More items — More items, consumables and cursed trinkets are hidden in the Keep. You'll find them in the run.」
- **/faq/「GrimKeep FAQ: release date, platforms, price and runs」**，原文摘录：
  - "GrimKeep is a grimdark roguelite dice-builder from Resolution Games… It plays like a roguelite deckbuilder, except the thing you build is a bag of dice."
  - "**GrimKeep came out on November 30, 2026, on Steam and PlayStation 5, and is available now.**"
  - "**Is there a GrimKeep demo? No.** The free GrimKeep demo was on Steam during Steam Next Fest in October 2026 and has since been taken down."
  - "GrimKeep took part in Steam Next Fest, **October 19 to 26, 2026**, where its free demo was **among the top 1% of most-played demos**."
  - "**What platforms is GrimKeep on?** GrimKeep is out on Steam for **Windows, macOS, Steam Deck and Steam Machine**, and on **PlayStation 5**."
  - "**How much does GrimKeep cost?** GrimKeep costs **US$14.99** on Steam and PlayStation 5."
  - "**What are GrimKeep's system requirements?** … The Windows minimum is **Windows 10 (64-bit), an Intel Core i3-4130 or AMD FX-4300, 4 GB of RAM, a DirectX 11 graphics card with 1 GB of VRAM (GeForce GT 730, Radeon R7 240 or Intel HD Graphics 4400) and 1 GB of storage.** Mac requirements are on the Steam page."
  - "**Does GrimKeep work on Steam Deck and Steam Machine? Yes. GrimKeep is Steam Deck Verified and Steam Machine Verified**, so the Steam version plays on both."
  - "**Does GrimKeep support controllers? Yes.** GrimKeep has **full controller support on PC, including the PlayStation DualSense**, and you can also play with mouse and keyboard."
  - "**What languages is GrimKeep available in?** GrimKeep's interface is available in **15 languages**: English, French, Italian, German, Spanish (Spain and Latin America), Portuguese (Brazil and Portugal), Russian, Simplified Chinese, Traditional Chinese, Swedish, Ukrainian, Japanese and Korean. The voice-over is in English."（注：Steam appdetails 列 16 种 — 官方站写 15，两处官方数字不一致：Steam 另列 Turkish；正文以 Steam 16 为准并注明）
  - "**Is GrimKeep a roguelike or a roguelite?** … Strictly, it is a roguelite: each run is self-contained, and what you unlock carries into the next one."
  - "**What is a dice-builder?** A dice-builder is a roguelite where the thing you build over a run is your bag of dice: **you add dice, upgrade them, change their type and cut the ones that dilute your odds.** GrimKeep adds poker-style combos on top, so the same roll can score very differently depending on what you built around it."
  - "**Is GrimKeep like Slay the Spire?** … a roguelite run across a branching map of fights, elites, shops and events, with items that trigger in combat, turn-based fights and a build you shape as you go."
  - "**Is GrimKeep just luck? No.** The dice in GrimKeep are random, but what goes into your bag is your choice… Big damage isn't rolled. It's built."
  - "**Is GrimKeep single-player? Yes.** GrimKeep is a single-player game: one run, your build, your decisions."
  - "**How does a run in GrimKeep work?** A GrimKeep run crosses a branching map of the cursed city. You pick your route through fights, elites, shops and events, build your bag as you go, and push toward the keep at the center, where the Princess waits. **Depending on how you play, a run lasts anything from a coffee break to one to three hours.**"
  - "**Do I need fast reflexes to play GrimKeep? No.** Every fight in GrimKeep is turn-based."
  - "**Is GrimKeep hard?** GrimKeep is built to kill you, and a lost run starts over from the beginning. What you unlock stays unlocked…"
  - "**What happens when you die in GrimKeep?** When you die in GrimKeep, the run is over and the next one starts fresh. What you unlocked carries over. Runs unlock new heroes, items and encounters, so even a death moves you forward."
  - "**Can I save and quit in the middle of a GrimKeep run? Yes.** GrimKeep saves your run as you move across the map. **If you quit in the middle of a fight, the run is waiting when you come back, but that fight starts over.**"
  - "**How is damage calculated in GrimKeep?** Every attack in GrimKeep scores **(Dice Points + Combo Points) × Mult**."
  - "**What is the best combo in GrimKeep? The highest base combo in GrimKeep is the Royal Court: all six dice showing a 6, worth 100 Combo Points.** Base values are only the start. Items add to specific combos, and **the Crown alone adds +100 Combo Points to Three of a Kind.**"
  - "**How do rerolls work in GrimKeep? A reroll in GrimKeep lets you throw dice again before you commit an attack, and holding one back can be worth more than spending it.** The Huntress keeps unused rerolls between attacks, and the Wolf Tooth Necklace adds +1 Mult for each reroll you don't spend, at the cost of 1 Defense each."
  - "**What do the dice types in GrimKeep do?** GrimKeep has **11 dice types**…"
  - "**Which GrimKeep hero should I play first?** You start GrimKeep with **two heroes**. The Huntress (200 HP) keeps unused rerolls between attacks, which rewards patience. The Beast (250 HP) can take extra rerolls, but each one costs 10 Health. **The other five heroes unlock as you play.**"
  - "**What is the Crucible in GrimKeep?** The Crucible is where you further enhance your build in GrimKeep: melt items and their abilities into something new."
  - "**Who is the Princess in GrimKeep?** The Princess is the source of the evil in GrimKeep. It spreads from the castle at the center of the city and turns everyone it reaches into wretched parodies of life. Fairy tales usually send the hero to rescue the princess. **GrimKeep sends you to end her.**"
  - "**Is GrimKeep a horror game?** GrimKeep is dark fantasy with Lovecraftian horror in its world and its monsters… You play it as a turn-based strategy roguelite."
  - "**Is GrimKeep's art hand-drawn? Yes.** GrimKeep is hand-drawn 2D throughout."
  - "**Is GrimKeep made with generative AI? No.** GrimKeep is a fully artisanal, handcrafted game."
  - "**How many heroes, items and dice types are in GrimKeep?** GrimKeep has **200+ items with endless combinations, 60+ unique monsters, 7 playable heroes, 11 dice types, and 16 hero skills to unlock.**"
  - "**Who makes GrimKeep?** GrimKeep is made by a small team at **Resolution Games**, the studio behind Demeo x Dungeons & Dragons: Battlemarked, Demeo, Spatial Ops, Angry Birds VR, Blaston, Bait! and Racket Club."
  - 页面还含「Is GrimKeep in Steam Next Fest?」与「When does GrimKeep come out?」等条目。

### O4：A 官方 — 2027 Q1 Roadmap 图（Steam 12-22 公告内嵌 + Steam store detailed_description）
- URL：https://clan.steamstatic.com/images/45576167/6faa1e86d7db89953b293be69189171020e924c5.png （12-22 公告内嵌 `6faa1e86...png`）；store 同图 https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3509380/extras_big/949adeb310edd47b925da1dc45151b3d.webp?t=1797954333
- 抓取日期：2026-12-29（PNG 3299×852，234,501 字节；经 macOS Vision OCR 读取，OCR 文本见下）
- 关键内容（OCR 原文，标题「**2027 Q1 Roadmap**」，左上角标 "2026"，右上角标 "2027"，中部 "**(Approximate timeline)**"）：
  - **Patch 5**：New Tutorial / Run History / Victory Badge / Bug Fixes
  - **Major update**：New Character — **The Piper** + Items / **CORRUPTION MODE** / New Character — **The Soldier** + Items / New Character — **The Stranger** + Items
  - 「Approximate timeline」= 官方声明这不是硬日期，时间线为近似值。

### O5：A 官方 — PlayStation Store 页面（PS5）
- URL：https://store.playstation.com/en-us/concept/10014269/
- 抓取日期：2026-12-29（HTTP 200，437,215 字节；需 `dig` 取 IP + `curl --resolve store.playstation.com:443:184.29.88.33`）
- 关键内容：`"name":"GrimKeep","category":"Full Game","description":"Grimdark roguelite dice-builder"`；`"price":14.99,"priceCurrency":"USD"`；`"releaseDate":"2026-11-30T05:00:00Z"`；`"platforms":["PS5"]`；页面：GrimKeep / RESOLUTION GAMES / PS5 / **Average rating 4.48 stars out of five stars from 234 ratings** / $14.99 / Offline play enabled / 1 player / Remote Play supported / PS5 and PS Portal cloud streaming supported only with Premium subscription / PS5 Version / Vibration function and trigger effect supported (DualSense wireless controller) / Fantasy Violence / ratings 分布 72% 15% 5% 4% 3%。sku `HP5328-PPSA28614_00-0346992814483352`。

### O6：A 官方 — Steam 在线人数 API
- URL：https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=3509380
- 抓取日期：2026-12-29
- 关键内容：`{"response":{"player_count":142,"result":1}}`

---

## 社区源（B 级，仅交叉/引用观点，标 Community）

### C1：B 社区 — Steam 评测页（top-rated 与 mostrecent，英文）
- URL：https://steamcommunity.com/app/3509380/reviews/?browsefilter=toprated&p=1&b=english ；https://steamcommunity.com/app/3509380/reviews/?browsefilter=mostrecent&p=1&b=english
- 抓取日期：2026-12-29（top-rated 10 条 / mostrecent 10 条；top-rated 页 10 条中 8 条 Not Recommended）
- 关键内容（原文摘录）：
  - top-rated #1（Recommended, 6.2 hrs, 30 Nov）：「It's okay-mid… Gameplay consists of rolling dice to try and make combos that give you points, finding ways to modify mult, and doing damage while trying to avoid damage through healing items and unused dice giving block… the overall vibe of the enemies doesn't feel great. Dice that are unused in combos count towards block, but by the end of the first floor, you might have like 300 health and enemies can deal 90-200 damage, and they have upwards of 2000 health… My biggest general problem with dice games is that there's not much interesting to do with the dice outside of just rerolling them」
  - top-rated #2（Not Recommended, 2.0 hrs, 30 Nov）：「One cheapest upgrade costs 10 points. I got 0 and 0 points for two failed runs (both times wiped on boss) and 3 points for a successful run.」
  - top-rated #3（Not Recommended, 24.3 hrs, 2 Dec）：「There are only three levels, all of which are essentially the same, with one or two new monsters and a different boss. After defeating the third boss, the game simply ends」
  - top-rated #4（Recommended, 4.2 hrs, 1 Dec）：「I got a run where I beat the final boss… after my first 2 runs and taking the time to understand how combo points are built vs multipliers, every run after I have at least beat the first boss, which nets you 3 progression points.」
  - top-rated #7（Not Recommended, 14.1 hrs, 6 Dec）：「it's pretty much like playing Darkest Dungeon: The Slot Machine… There are so many interlocking levels of RNG… The scaling of the Damage Per Turn ramps up so quickly between levels that most builds are simply invalidated.」
  - top-rated #9（Not Recommended, 1.1 hrs, 1 Dec）：「at least with the cover-art character the huntress, the best thing to do is to defend yourself until your multiplier shoots up to 20x and then you oneshot the enemy.」
  - top-rated #10（Not Recommended, 42.7 hrs, 30 Nov）：「to unlock the 3rd character you need 6 dice. Remember what I said about starting with 5 and complete RNG as to being able to get more?」「start with 2 playable characters, but the second is just objectively better than the first」[Community]
  - mostrecent #1（Recommended, 25.8 hrs, 27 Dec）：「Its a fun dark twist on fairytale tropes」；#3（Not Recommended, 11.2 hrs, 26 Dec）：「I can't get anything close to the videos on the store page… I definitely can't pull off the ridiculous numbers.」；#4（Recommended, 19.2 hrs, 26 Dec）：「Has a nice pool of objects, dice and events that makes the game feel new even through multiple playthroughs. And the devs listen to the users」；#6（Recommended, 60.6 hrs, 25 Dec）：「allows us to build different dice bags with a selection of different dice. There's poker style combos that connect with items to allow multiplier boost」；#7（Recommended, 59.6 hrs, 25 Dec）：「The mechanics are actually very deep with many different build strategies. It took me a while to beat the boss the first time」；#8（Not Recommended, 30.0 hrs, 25 Dec）：「Enemy scaling is insane. It is very hard to heal… unlocking other characters is way to hard. For some you need specific items」；#9（Not Recommended, 10.4 hrs, 25 Dec）：「I'm mostly looking at Slay the Spire and Darkest Dungeon 2 as my comparison points」
  - 说明：以上为玩家个人观点，与官方事实冲突时以官方为准。

### C2：B 社区 — Steam 讨论区（General Discussions，147 active topics）
- URL：https://steamcommunity.com/app/3509380/discussions/
- 抓取日期：2026-12-29（列出 15 条 topic；逐帖 curl 8 帖读 OP + 回复）
- 关键内容：
  - 「Wyvern is ♥♥♥♥♥♥♥♥」（2 回复，12-25）：OP「Every attack is pierce plus poison? Really? Game hates any tank builds and forces you to just highroll giga attack on turn one」；回复「Tank build is legitimate as long as you can withstand periodic pierce attacks, that is at least minor healing ability is a must.」「I've basically broke the game by just hitting up every dice buying place on the maps and buying as many healing dice as possible every time…」[Community]
  - 「Tale Continues Acheivement」（3 回复，12-06）：OP 问「Block a 1000 damage attack」怎么拿；回复「Huntress + Ghost Soap, Death's Door, & Ringmail… Armored Status is the main way to scale over 1k… Act 4 one of the last 3 non-Elites is a knight that uses block」「Got it! went for Dunce. Got Armor dice early, gamblers grog… used crucible to merge spike shield and armor bag. Duplicated it…… Cannoner since he can't pierce」[Community]
  - 「Share your largest hits!」（25 回复，12-01 起）：回复提到「Royal Court build, got lucky with a 5x mult proc」「~60K using 5 dice」「about 250K」「109k with a royal court build, but I did once luck into a poison build that let me applied 10~20 stacks of poison per turn」「Highest I've got so far was about 250K… I like to play frog - I think he's probably the most OP」[Community]
  - 「Favorite Encounter?」（OP：「Personally I like Eyes in The Fog or Horrid Altar.」）[Community]
  - 「Whats your fastest victory run?」（OP 29:35；回复 36:00）[Community]
  - 「Ideas」（OP 提「Multiple Crucible Uses」；官方回复「Just wanted to let you know what we've seen this and will keep it in mind!」）[Community]
  - 「sacrificing combo to stun?」「Smooth rock?」「Portal enemy」「关于吹笛人之笛的反馈」（中文帖：The Piper's flute / 「吹笛人之笛」在 Crucible 合成时结果反直觉）[Community]
  - 其他 topic 标题：「GrimKeep won't launch – Windows Smart App Control (Error 0x11C7)」（16 回复）、「Some small nitpicks」（10 回复）、「Devs- Great update (Dec 22)」、「Suggestion: Buy and Use consumable」、「Leave the demo up so we can try it」。

### C3：B 社区 — Steam 商店页 / 官方站之外的玩家实测汇总（来自 C1/C2，非独立源）
- 本项不单独列 URL；仅用于把 C1/C2 中的「玩家实测」与官方数字分开标注。

---

## 按关键词分节（与矩阵 P0 行对应）

## grimkeep beginner guide / grimkeep how to sacrifice / grimkeep gameplay / grimkeep guide

### 来源 1：A 官方 — Steam 商店页 appdetails（O1）
- 抓取日期：2026-12-29
- 关键内容：「GrimKeep is a roguelite dice-builder in a nightmare fairytale.」「Big Damage Isn't Rolled. It's Built.」「Find items and try out different combinations for maximum damage.」「Roll the dice for powerful combos that fire off your items’ bonuses and multipliers.」「Tune your bag by acquiring dice with special abilities such as poison, healing or gold.」「Outsmart the enemies by tactically using your defense, stuns, and heals.」「Choose your path on the map and assess the risks and rewards at every crossroads.」「Play as The Huntress or The Beast and unlock more characters as you progress.」「200+ items with endless combinations / 60+ unique monsters / 7 playable heroes / 11 dice types / 16 hero skills to unlock」

### 来源 2：A 官方 — 官方站 /combos/ 与 /faq/（O3）
- 抓取日期：2026-12-29
- 关键内容：「(Dice Points + Combo Points) × Mult. Dice Points come from the faces you rolled, Combo Points from the combo you hit, and Mult multiplies the total.」「The Huntress (200 HP) keeps unused rerolls between attacks… The Beast (250 HP) can take extra rerolls, but each one costs 10 Health.」「GrimKeep is built to kill you, and a lost run starts over from the beginning. What you unlock stays unlocked」「a run lasts anything from a coffee break to one to three hours」「Every fight in GrimKeep is turn-based. You get as long as you need to read the board and commit.」「If you quit in the middle of a fight, the run is waiting when you come back, but that fight starts over.」

### 来源 3：A 官方 — Steam News「#6 June Devlog: Anatomy of a Fight」（2026-06-25，O2）
- 抓取日期：2026-12-29
- 关键内容：「You have 5 dice, that you will roll and re-roll, to achieve a "Combo".」「The enemy will show you what they'll do after your attack.」「The dice you didn't submit in attack will be used in defense, counting combos and dice points in a similar way. You can also fully defend.」「There will be random encounters, various shops, and the much needed recovery of a campfire.」

### 来源 4：A 官方 — Steam News「DevLog 9」（2026-11-05）与「Day 2 Patch Notes」（2026-12-01）（O2）
- 抓取日期：2026-12-29
- 关键内容：「Players seemed to expect the attacks to be about finding one combo and attacking with it. Since the game allows you to submit more dice, among which there might be several combos, that expectation caused players to generally make weaker attacks.」「the game has been picking the most valuable combo present in your dice selection, and giving you dice points only for that one combo, and then dice points for all dice that were part of any combo.」「after using a combo its damage used to be reduced by half」「The Skills are limited to three… The more important way to progress is to find, equip, and figure out more items. When you equip a new item, it becomes unlocked. This means it'll be in rotation from the start in your next run.」

### 来源 5：A 官方 — Steam News「Demo Patch Notes 0.0.4188」（2026-10-20）与「Dev Update: Balance Pass」（2026-10-23）（O2）
- 抓取日期：2026-12-29
- 关键内容：「If the enemy's next attack would kill you and you still have a sacrifice left, the sacrifices counter on the combo sheet shakes to remind you」「The tutorial has a new step that explains sacrifices」「Added tutorial steps and UI highlighting to make it easier to discover the Sacrifice mechanic. Added tooltip to sacrifices text」「Lower cost of resetting sacrifices at The Mystic」「Increased Death's free re-rolls to 3.」「Lowered the cost of "Rich Start I" from 5 to 3 skill points.」

### 来源 6：B 社区 — Steam 讨论区「Share your largest hits!」/ Steam 评测（C1, C2）
- 抓取日期：2026-12-29
- 关键内容：「Consume: Sacrifice +1」是 12-04 公告里 Monkey Paw 的词条（官方，非社区）[见 O2 Dec 04]；社区侧：「Tank build is legitimate as long as you can withstand periodic pierce attacks, that is at least minor healing ability is a must.」[Community]

## grimkeep crucible / grimkeep crucible guide / grimkeep crucible recipes / grimkeep crucible combinations / grimkeep crucible combos / grimkeep crucible items

### 来源 1：A 官方 — Steam News「DevLog #10: New Encounters」（2026-11-13，O2）
- 抓取日期：2026-12-29
- 关键内容：「The Crucible lets you combine two items into one. The Crucible takes the rules on two items, and violently and procedurally smashes them together. Not only that, but any combination of two items will have two different outcomes depending on the order you put them into The Duplicator.」「The possible combinations are in the tens of thousands. Many of them won't make any sense at all. Some will be slightly weaker than the original items, but now only take up one slot in your inventory, and some will be ridiculously overpowered.」「Some combinations will yield a pre-designed item, with their own handcrafted rules and icon. The recipes for these items are hinted at in the game's Grimoire, but it'll probably take a whole community to find all of them.」「The Ritual lets you take a chance on upgrading an item with extra abilities… each time you do it, there's an increasing risk that the item will go up in smoke.」「The Duplicator basically does what it says on the tin… You take the item that does the most for your build, and get a copy.」

### 来源 2：A 官方 — Steam 商店页（O1）+ 官方站 /faq/（O3）
- 抓取日期：2026-12-29
- 关键内容：「Further enhance your build at the Crucible. Melt items and their abilities into something new.」「The Crucible is where you further enhance your build in GrimKeep: melt items and their abilities into something new.」

### 来源 3：A 官方 — Steam News「Patch Notes: Dec 22」（2026-12-22，O2）
- 抓取日期：2026-12-29
- 关键内容：「Added item card reveal for the Ritual and the Crucible.」「Allow crucible items to trigger other items as long as they still follow the rule.」「Allow crucible items to unlock achievements.」「Allow crucible items to unlock characters.」「Made unidentifiable item texts look normal after unlocking them in the Grimoire.」

### 来源 4：A 官方 — Steam News「Demo Patch Notes 0.0.4188」（2026-10-20）与「Day 2 / Day 3 」「Patch Notes 12/04/2026」（O2）
- 抓取日期：2026-12-29
- 关键内容：「The Duplicator no longer traps you when your inventory is full」「Encounter nodes no longer have a random chance of being a fight.」（12-02）「Added “When you attack” when non-attack bonuses are applied like heal, defense or gold on Crucible items.」（12-01）「Golden Ring, Wide Hat, Crown Sigil ritual: drop Nine of a Kind from their combo conditions.」（12-04）

### 来源 5：B 社区 — Steam 讨论区（C2）
- 抓取日期：2026-12-29
- 关键内容：「used crucible to merge spike shield and armor bag. Duplicated it.」「Ideas: Multiple Crucible Uses — Getting to the Crucible is already a journey, so being limited to one merge per run feels a bit restrictive.」（玩家观点；「一次 run 只能熔一次」为社区说法，官方未明文 → [Unconfirmed]）「关于吹笛人之笛的反馈」：玩家报告 Crucible 合成结果与预期不符。 [Community]

### 来源 6：A 官方 — 官方站 /items/（O3）
- 抓取日期：2026-12-29
- 关键内容：45 件道具原词条（见 O3 全表）——其中可被 Crucible 拼接的「规则模板」如「Three of a Kind: Combo Points: +100」「Six of a Kind: Mult +7」「Every unused Reroll: Mult +1 and Defense -1」「If the enemy's Health is more than 2000: Mult is doubled」。

## grimkeep unidentified items / grimkeep unidentified brew / grimkeep unidentified crystal / grimkeep unidentified scroll / grimkeep dice combos

### 来源 1：A 官方 — 官方站 /items/（O3）
- 抓取日期：2026-12-29
- 关键内容：Unidentified Brew — Legendary — 「Consume to get Max health +50」；Unidentified Potion — Legendary — 「Consume to increase dice slots by 1」；Unidentified Scroll — Legendary — 「Consume to get an extra Item Slot」；另 45 件全表见 O3。

### 来源 2：A 官方 — 官方站 /dice/ 与 /combos/（O3）
- 抓取日期：2026-12-29
- 关键内容：11 种骰子效果 + 16 个 Combo 基础 CP（见 O3 表）。

### 来源 3：A 官方 — Steam News「Dev Update: Balance Pass」（2026-10-23）与「Day 2 Patch Notes」（2026-12-01）（O2）
- 抓取日期：2026-12-29
- 关键内容：「Added Unidentified Crystal item」「Added Ring of Truth item」「Added Left Monkey Paw」「Added Right Monkey Paw」「Low Die - only has 1,2,3 faces. High Die - only has 4,5,6 faces. Die of 6 - only has sixes. Die of 1 - only has ones.」；「Unidentified Brew tooltip is now in line with the other unidentified objects.」（12-01）；「Hemlock Dust changed so it differs from Poisoned Throwing Knives.」（12-22）；「Rigged Dice text now says it works in combat only.」（12-22）

### 来源 4：A 官方 — Steam News「Patch Notes 12/04/2026」（O2）
- 抓取日期：2026-12-29
- 关键内容：「Stacked pairs count for Three Pairs (six of a kind, 4+2).」「Armored Status effect: Adds +10% of Defense per instance, to Defense when activated. (Effect Changed from 20% to 10%)」「New Dice visuals for Sixes, Ones, High and Low dice.」

### 来源 5：B 社区 — Steam 讨论区「Tale Continues Acheivement」（C2）
- 抓取日期：2026-12-29
- 关键内容：「Armored Status is the main way to scale over 1k; there is an armor that gives you Armored when an Armor Die is activated, though I am a huge fan of Enchanted Mirror.」「Damage getting that high is going to come from later rounds as they escalate.」[Community]

### 来源 6：A 官方 — Steam News「Demo Patch Notes 0.0.4188」（O2）
- 抓取日期：2026-12-29
- 关键内容：「Fixed your dice hand and bag getting out of sync (e.g. Unidentified Potion with an empty bag), and dice getting lost during discards」

## grimkeep best build / grimkeep all items

### 来源 1：A 官方 — 官方站 /items/ 全表（O3）
- 抓取日期：2026-12-29
- 关键内容：45 件道具的名字 / rarity / 原文效果（见 O3）。

### 来源 2：A 官方 — Steam 商店页与官方站 /heroes/（O1, O3）
- 抓取日期：2026-12-29
- 关键内容：「Big Damage Isn't Rolled. It's Built.」；每个英雄的「Starts With」起手道具；「The Huntress and The Beast are yours from the first run.」

### 来源 3：A 官方 — Steam News「Patch Notes 12/04/2026」（2026-12-04）（O2）
- 抓取日期：2026-12-29
- 关键内容：「Players have discovered a way to achieve Gold sums, and consequently Attack Damages in the millions, even billions… changing one of the key items in the billion damage strategy」「Left Monkey Paw: While equipped: Max Health +35. Consume: Sacrifice +1.」「Right Monkey Paw: While equipped: Heal 10% when the enemy is defeated. Consume: Sacrifice +1.」「Studded Pauldrons: All dice in attack: You become Armored.」「Steam Axe: +1 Reroll. Only this item in item slots: Heal 25. Mult +6. Combo Points x4 and become Deadly.」等 13 条 item changes；「Demon Crown: … Heal +10% if Infernal Amulet or Infernal Bracelet is equipped.」

### 来源 4：A 官方 — Steam News「Patch Notes: Dec 9, 2026」（2026-12-09）（O2）
- 抓取日期：2026-12-29
- 关键内容：「Wolf Pelt: Added Reroll +1 on next attack when submitting Six of a kind.」「Feathers: Added +25 gold when submitting Six of a kind.」「Headstone: Added Health +20 when submitting Six in a Row.」「Wooden Stakes: Added player become Strong when submitting Six in a Row.」「Shortbow: Added Defense +25 when submitting Three Pairs.」「Arbalest: Added Round number is even: Mult +2.」「Lute: Added 15% chance to Stun the enemy when Submitting a Castle.」「Tankard: Added If the enemy is Stunned: Heal +50.」「Toy Soldier: Added Defense +25 when Submitting a Tower.」「Playdoll: Added the enemy becomes Poisoned when Submitting a Tower.」「Wooden Horse: Changed from Rare to Legendary.」「Cat’s Boots: Overhealth is now added when the item is deleted」「The Dunce: Reduced starting gold from 200 to 50. (Since his starting item now generates gold)」

### 来源 5：B 社区 — Steam 讨论区「Share your largest hits!」「Tale Continues Acheivement」（C2）
- 抓取日期：2026-12-29
- 关键内容：「Royal Court build, got lucky with a 5x mult proc」「109k with a royal court build, but I did once luck into a poison build that let me applied 10~20 stacks of poison per turn」「Huntress + Ghost Soap, Death's Door, & Ringmail… Armored Status is the main way to scale over 1k」[Community]

## grimkeep all characters / grimkeep best character / grimkeep best class / grimkeep how to unlock characters / grimkeep how to unlock all characters / grimkeep how to unlock the ones prince

### 来源 1：A 官方 — 官方站 /heroes/ 全 7 英雄（O3）
- 抓取日期：2026-12-29
- 关键内容：HP / Gold / Perk / Starts With 全表（见 O3 heroes 节原文）。

### 来源 2：A 官方 — Steam News「DevLog #11: The Grim Personalities of GrimKeep」（2026-11-20）（O2）
- 抓取日期：2026-12-29
- 关键内容：The Beast / The Huntress / The Feral 的机制文字；「The Feral - small girl, big sword! She's the first of the locked characters, but pretty simple to unlock. Find an item that gives an extra die and figure out the rest to unlock the angriest teen this side of the keep.」「the character abilities are not so influential that they dictate exactly how you should play」「a delaying tactic when playing as The Feral, which is typically an aggressive character.」

### 来源 3：A 官方 — Steam News「Patch Notes: Dec 22」（2026-12-22）与「Dev Update: Balance Pass」（2026-10-23）（O2）
- 抓取日期：2026-12-29
- 关键内容：「The Feral unlock now counts from the Attack press, so an item that ends the fight before the hit still unlocks her.」「The character select screen will show a victory icon on characters with which you have beaten the final boss. Note: This too is only tracking wins since 1.4.」「Show death health gift when choosing characters.」（12-22）「Lowered the cost of "Rich Start I" from 5 to 3 skill points.」（10-23）

### 来源 4：A 官方 — Steam News「DevLog 9」（2026-11-05）与「#8 August Devlog」（2026-08-28）（O2）
- 抓取日期：2026-12-29
- 关键内容：「We did buff The Huntress by giving her a stronger starting item which also lets her benefit from her ability from the start.」「"Wolf Tooth Necklace", fitting both for the Huntress's backstory and ability!」「a lot of you picked the second playable character in the demo; The Huntress」「These can be set per character too, so you can tweak each of the characters to their strengths.」

### 来源 5：A 官方 — Steam News「Dev Update: Balance Pass」（2026-10-23）（O2）
- 抓取日期：2026-12-29
- 关键内容：「The Huntress has a stronger starting item.」「Lower cost of resetting sacrifices at The Mystic.」「Lower cost of buying extra re-rolls from The Gambler.」

### 来源 6：B 社区 — Steam 讨论区与评测（C1, C2）
- 抓取日期：2026-12-29
- 关键内容：「to unlock the 3rd character you need 6 dice」「second is just objectively better than the first」「I like to play frog - I think he's probably the most OP」「Got it! went for Dunce.」[Community]

## grimkeep roadmap / grimkeep update / grimkeep patch notes

### 来源 1：A 官方 — 2027 Q1 Roadmap 图（O4）
- 抓取日期：2026-12-29
- 关键内容：Patch 5（New Tutorial / Run History / Victory Badge / Bug Fixes）；Major update（The Piper + Items / CORRUPTION MODE / The Soldier + Items / The Stranger + Items）；Approximate timeline.

### 来源 2：A 官方 — Steam News 全部 30 条（O2）
- 抓取日期：2026-12-29
- 关键内容：12-22 / 12-18 / 12-09 / 12-04 / 12-02 / 12-01 / 11-30 / 11-20 / 11-13 / 11-05 / 10-27 / 10-23 / 10-20 / 10-19 / 10-09 / 10-06 等逐条要点（见 O2）。

### 来源 3：A 官方 — Steam 商店页 detailed_description 首行 Roadmap（O1）
- 抓取日期：2026-12-29
- 关键内容：详细描述开头「Roadmap」+ 同图。

### 来源 4：B 社区 — Steam 讨论区「Devs- Great update (Dec 22)」（C2）
- 抓取日期：2026-12-29
- 关键内容：「Love the stats and stuff you added with the latest update. Great Job」[Community]

## grimkeep bosses / grimkeep final boss

### 来源 1：A 官方 — Steam News 各补丁公告（O2）
- 抓取日期：2026-12-29
- 关键内容：「NEW ENEMIES: The Ram / The Maggot / The Housekeeper」（12-09）「The Infernal Grimalkin is now The Grimalkin, The Accursed Portal is now The Portal」（10-20）「Made The Weaver enemy easier to fight」（12-01）「The Anger now becomes deadly when it acts, so its intent always shows the damage you'll actually take」（10-20）「The Tumid's actions have been tweaked」（10-23）「Fix Bestiary showing Boss icon for Town Crier, Weaver and We The People」（12-04）「Fixed loading a save made during the Princess fight's second or third stage restarting the fight from the first stage」（12-02）「Fix final boss music not restarting after revive」（12-01）「All Map 1 enemies, including elites and bosses have been tweaked in terms of stats and actions」（12-01）「Enemies in early map 2 have been tweaked to clearly be weaker than preceeding boss」（12-01）「the final boss of the game」（11-05）「After defeating the third boss, the game simply ends」（C1 review）

### 来源 2：A 官方 — Steam News「#6 June Devlog」与「DEVLOG #03」（O2）
- 抓取日期：2026-12-29
- 关键内容：「The enemy will show you what they'll do after your attack.」「Before you act, you'll get a hint about their next move, letting you adjust your strategy.」（DEVLOG #03）「as you progress towards the central castle of this corrupted, fallen city, the monsters grow increasingly difficult」（#6）

### 来源 3：A 官方 — 官方站 /faq/（O3）
- 抓取日期：2026-12-29
- 关键内容：「The Princess is the source of the evil in GrimKeep. It spreads from the castle at the center of the city and turns everyone it reaches into wretched parodies of life.」「push toward the keep at the center, where the Princess waits」

### 来源 4：B 社区 — Steam 讨论区「Wyvern is …」「Tale Continues Acheivement」/ Steam 评测（C1, C2）
- 抓取日期：2026-12-29
- 关键内容：「Every attack is pierce plus poison? Really?」（Wyvern topic，社区命名）「Act 4 one of the last 3 non-Elites is a knight that uses block」「Cannoner since he can't pierce」「enemies can deal 90-200 damage, and they have upwards of 2000 health」（评测#1，第一层末）「block a 1000 damage attack」（成就描述，社区帖）[Community]

### 来源 5：A 官方 — Steam 商店页（O1）
- 抓取日期：2026-12-29
- 关键内容：「60+ unique monsters」「Cut through the horrors in the cursed city to get to the Princess. Then end her.」

## grimkeep release date / price / ps5 / review / steam / steam charts / steam key / switch / demo / metacritic / reddit

### 来源 1：A 官方 — Steam appdetails 与商店页 HTML（O1）
- 抓取日期：2026-12-29
- 关键内容：Nov 30, 2026 / $14.99 / Windows + macOS / 16 langs / Mostly Positive 79% of 569 / achievements 30 / no demo / platforms / categories / movies / screenshots / pc_requirements / mac_requirements。

### 来源 2：A 官方 — Steam News「GrimKeep is OUT NOW!」（2026-11-30）与「Demo Available Now + Release Date」（2026-10-06）与「Thanks for the Feedback + Steam Deck Verified」（2026-10-09）与「Steam Next Fest is Done!」（2026-10-27）（O2）
- 抓取日期：2026-12-29
- 关键内容：「GrimKeep is available on Steam for PC, Mac, Steam Deck and Steam Machine.」「35% off for a limited time!」「GrimKeep will be released on November 30, 2026 for $14.99 USD.」；「Steam Deck Verified」；「the demo available from today and throughout the event until October 26」；「the GrimKeep demo is no longer available」。

### 来源 3：A 官方 — 官方站 /faq/（O3）
- 抓取日期：2026-12-29
- 关键内容：「GrimKeep came out on November 30, 2026, on Steam and PlayStation 5」「Is there a GrimKeep demo? No.」「Steam Deck Verified and Steam Machine Verified」「US$14.99 on Steam and PlayStation 5」「15 languages」（对 Steam 16 的差异见上）

### 来源 4：A 官方 — PlayStation Store（O5）
- 抓取日期：2026-12-29
- 关键内容：PS5 / $14.99 / 2026-11-30 / 4.48 stars from 234 ratings / Offline play enabled / 1 player / Remote Play supported / DualSense / Fantasy Violence。

### 来源 5：A 官方 — Steam 在线人数 API（O6）
- 抓取日期：2026-12-29
- 关键内容：142 当前在线。

### 来源 6：B 社区 — Steam 评测（C1）
- 抓取日期：2026-12-29
- 关键内容：玩家评价总体褒贬不一（top-rated 页 10 条中 8 条 Not Recommended）：难度、RNG、进度慢是主要负面点；正面集中美术、骰子构筑、内容量。metacritic 未在官方渠道见到 → [Unconfirmed]。
