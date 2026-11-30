# Underkeep — 素材源（2026-12-01）

> 规则：`docs/STRATEGY-内容生产.md` 第三节。每页 ≥2 个独立来源、≥1 官方。
> 层级：A 官方（Steam 商店页 / Steam 公告 / 开发者官网 / 官方视频）/ B 社区（Steam 攻略、评测、论坛）/ C 媒体。
> 抓取日期均为 **2026-12-01**（Steam API 与页面 HTML 经 `--resolve` 直连读取；本机对 store 域有 DNS 污染）。

---

## 共用来源清单

### 官方 1：Steam 商店页 + appdetails API — https://store.steampowered.com/app/2411200/Underkeep/
- 抓取日期：2026-12-01
- 关键内容（原样）：
  - `name` Underkeep，`type` game，`developers` / `publishers` 均为 Rake in Grass
  - `release_date` 5 Nov, 2026；`platforms` Windows only
  - `short_description`："Explore a dangerous fantasy world in this role-playing dungeon crawler with tactical, turn-based combat. Assemble a party of adventurers, upgrade your gear, and explore a fully handcrafted world."
  - `recommendations.total` 1764；商店页评价标签 "Very Positive"
  - `price_overview` USD 22.95 / CNY ¥89.95（`cc=us` 与默认区域分别读取）
  - `genres` Adventure / Indie / RPG；`categories` Single-player、Steam Achievements、Steam Cloud、Save Anytime、Family Sharing、Partial Controller Support（另列 DualShock / DualSense 支持）
  - `supported_languages` English, French, German, Spanish - Spain, Czech, Polish, Russian
  - `achievements.total` 32；`dlc` = 5440670（Underkeep - Supporter Pack，USD 4.99）
  - `demos` appid 4346510（Demo 仍挂在商店页）
  - 标签：Dungeon Crawler, Turn-Based Combat, Party-Based RPG, First-Person, Grid-Based Movement, CRPG, Old School, Pixel Graphics, Choices Matter 等
  - 商店页正文："Pick four adventurers whose strengths and flaws define how you survive. Synergy is everything"；"A built-in automap with custom markers"
  - PC 要求：Windows 10+ 64bit，OpenGL 3.2 compatible

### 官方 2：Steam Deck 兼容接口 — https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2411200
- 抓取日期：2026-12-01
- 关键内容：`resolved_category` 2 = **Playable**；条目含"Default controller config not fully functional"、"Controller glyphs do not match Deck device"、"Text input does not automatically invoke keyboard"。

### 官方 3：开发者官网 Underkeep 页 — https://www.rakeingrass.com/game_underkeep.php
- 抓取日期：2026-12-01
- 关键内容："Assemble a party of four adventurers…"；灵感来源 "Dungeon Master, Lands of Lore, Eye of the Beholder, Wizardry, Ishar"；"Steam version has achievements and trading cards included"；"Ports for the Nintendo Switch and other consoles are planned for 2027"。

### 官方 4：Steam 公告（经 Steam News API `ISteamNews/GetNewsForApp/v2?appid=2411200` 读取）
- 抓取日期：2026-12-01
- 「News from Underkeep: Classes, Races & Skills」 https://store.steampowered.com/news/app/2411200/view/1815034433038215
  - 规划种族：Human, Dwarf, Horemount, Raven, Elk, Yah-Ti；当时职业：Warrior, Voidcaller, Archer, Wizard，后续 Thief / Blood Mage，Paladin 在候选
  - "Every class is designed to have two specializations"；"one skill point per level, and each skill can be leveled up to five times"；Auras / Synergy skills / 被动 perk
  - ⚠️ 这是发售前计划稿，最终种族/职业以成品与补丁为准（见下）
- 「Closer to the Depths」 https://store.steampowered.com/news/app/2411200/view/1833968530894121
  - Paladin 带 Zeal 资源；种族特性；Raven mutations；三档难度可随时切换；后期区域 Underkeep Tower / Swamp / Dungeon ruins / Forgotten gardens；"multiple endings directly tied to the decisions"
- 「Release Date Revealed」 https://store.steampowered.com/news/app/2411200/view/1843481262697614
  - 2026-11-05 发售；PC 通过 Steam 与 GOG；英/捷/波/德/西/俄/法；"A Nintendo Switch version is currently planned for Q1 2027"；Demo 已更新
- 「Almost Ready to Descend」 https://store.steampowered.com/news/app/2411200/view/1846651706674046
  - 小地图可放自定义备注；英雄死亡有语音；开场/结尾旁白
- Patch 1.0.4 https://store.steampowered.com/news/app/2411200/view/1848664643350447
  - Gravewood Crypt 新增谜题雕像重置按钮；Hollowgrave Tunnels 地图空走廊修复；Caerlin Essence / Dwarven Forgebrew 读档丢失修复
- Patch 1.0.5 https://store.steampowered.com/news/app/2411200/view/1849192144179421
  - Paladin 补上 +1 wisdom；休息回蓝提高约 30–50%（随 Wisdom）；Stoneborn 的 Warrior/Paladin 起始 Strength 由 +3 改 +4；魔杖换武器降冷却 bug；Archmage's Seal 消耗法力 bug；Korr 战后对话卡死修复
- Patch 1.0.6 https://store.steampowered.com/news/app/2411200/view/1849827110427792
  - Respec Potion（Barlo 与 Brenna 商店各 1，全世界共 6 瓶）；技能等级不能超过英雄等级对应上限（例：fireball 需英雄 6 级，6 级只能解锁 1 级）；Thief 的 Cloak of Swiftness 改名 Cloak of Shadows 并改近战向；Ranger 基础命中由 DEX×10 降为 DEX×9；加入 Ring of Wisdom / Ring of the Bull 商店货
- 「One Week in Underkeep」 https://store.steampowered.com/news/app/2411200/view/1849192144188554
  - 首周 "1000 Steam reviews, with over 90% positive"
- 「The Underkeep Demo Is Live」 https://store.steampowered.com/news/app/2411200/view/1824459501607550
  - Demo 内容与「full game will deliver the real challenge」口径

### 社区 1：VoidEngineer《Underkeep Player's Guide》 — https://steamcommunity.com/sharedfiles/filedetails/?id=3834286090
- 抓取日期：2026-12-01（页面标注更新 2026-11-23，适配 patch 1.0.6）
- 关键内容（作者称取自游戏 tooltip/数据文件/战斗代码）：
  - 六种族：Human（Fast Learner +10% XP）、Dwarf（+3% 元素抗性、Infravision）、Stoneborn（不能穿胸甲，1/5/9/13 级 +1 Armor）、Raven（一好一坏随机变异）、Elk（对动物 +1 Armor）、Slugman（免疫暴击、受双倍火伤）
  - 七职业：Warrior(STR/前排)、Paladin(STR+WIS/前排)、Thief(DEX/前排)、Ranger(DEX/后排)、Wizard(WIS/后排)、Voidcaller(WIS/后排)、Blood Mage(END/后排)
  - 属性：Strength / Dexterity / Endurance / Wisdom；最高 15 级
  - 命中：近战 100% + 加成 − 敌方闪避；远程 DEX×9（1.0.6 前 ×10）；法术必中
  - 伤害公式、护甲/穿刺/锋利、暴击 ×1.75、法术暴击 ×2（仅 Blood Mage 的 Omen of the Veins）
  - 难度：Easy/Normal/Hard 改变敌方 HP 80/90/105%、伤害 65/80/100%、护甲 −2/−1/+0、暴击 ×0.5/×0.75/×1、经验 90/95/100%
  - 地图/工具：Pickaxe、Reinforced Pickaxe、Shovel、Golden Chisel、Lockpick Tools、Mortar and Pestle；传送石（portal stone）激活后可互通
  - 食物为共享数值，休息消耗食物；1.0.5 提高休息回蓝
  - Raven 变异完整表（好/坏各 16/14 条，含 5% 稀有池）
  - 后期 Boss 数值：Blood Golem（HP 360/405/473，护甲 5，吸生 20%，每回合回 10–13）、Mimic（336/378/441，咬击附带眩晕）、Archmage of the Underkeep（1760/1980/2310，5 层 Armor Shell，火/虚空/闪电三系）、Torren Malik（1600/1800/2100，Undead，带 Ashmaw/Cinderlings/Veinbiters/Witherwood Dryad）
  - 装备参考：213 件装备定义；STR 8 门槛含 Soulcleaver、Claymore、Plate Armor、Moonsteel Shield
- 说明：**B 级**，数值与官方补丁可交叉的部分（Paladin WIS、Ranger DEX×9、Stoneborn +4 STR、Respec）已对上；未在官方出现的数值在正文标 Community。

### 社区 2：mrbunnyban《In-depth Class Guide》 — https://steamcommunity.com/sharedfiles/filedetails/?id=3841979343
- 抓取日期：2026-12-01（更新 2026-11-23，patch 1.0.6）
- 关键内容：
  - 职业分级：Ranger "S class"、Blood Mage S、Warrior A、Paladin A、Wizard B、Void Caller B、Thief C
  - 各职业技能评级与 Build：Warrior（Soulcleaver / Oath of Bastion / 闪避流）、Paladin（Righteous Strike + Consecrated Ground）、Thief（Cloak of Shadows 必点、Shadow Lunge）、Ranger（Aimed Shot / Execution Shot、Jacob's Longbow vs Heavy Crossbow）、Wizard、Blood Mage（无限治疗 combo：Cloak of Arcane Restoration + Sun 套）、Void Caller（Aura of Blades / 坦克流）
  - 关键装备名与门槛：Soulcleaver（2H axe，10–20 + 10–20 void）、Oath of Bastion、Nightsting、Bloodletter、Nullfang、Shardpiercer、Withered Rose、Whispering 套、Helmet of Lucky Farsight、Heavy Crossbow（STR5/DEX7）、Jacob's Longbow（DEX7）
  - 属性区间表（每职业 × 六种族）
- 说明：分级与 Build 是作者判断（Editorial within Community），正文须写明"社区分级、非官方"。

### 社区 3：dj《Underkeep Area Maps: Exits, Loot, Bosses and Secrets》 — https://steamcommunity.com/sharedfiles/filedetails/?id=3836148551
- 抓取日期：2026-12-01（更新 2026-11-17）
- 关键内容：区域清单与 Boss 对应：Fangroot Forest、Village of Underkeep、Rat Nest（Rat Queen / Underfang）、Spider Cave、Hollowgrave Tunnels、Abandoned Caves（Demonclaws）、Underkeep Cemetery（The Faded）、Mausoleum（Maltherion the Sleepless Watcher / Skeleton King）、Cells of the Forgotten（Thalric the Undying Flame）、Silent Chambers（Zerethic the Heart Eater / Blood Golem）、Chambers of Endless Sleep（The Source）、Roots of Underkeep、Depths of the Broken Seal、Caerlin Woods、Wolf Lair、Gravewood Crypt（Voidblade）、Blightvein Mine（The Shattered）、Basilisk's Den（Dreadcoil of the Deep）、Grimfen、The Mireheart（The Thing + 六条 Tentacles）、The Rootgrave、Obula's Hollow、Ruins of Elderfen、Duskhollow Woods（Korr / Durok / Brenna）、Sanctum of the Last Flame（龙）、Soulforge Outer Halls / East Garden / West Garden / The Silent Riddles / The Furnace、Underkeep Tower 1–5 层、Undertower（Torren Malik + 恶魔门）
- 说明：位置与名称属可核对的游戏内容，作为 Community 来源；Boss 数值不引此篇。

### 社区 4：Wizard Worm《Underkeep Guide (Quests, Secrets, Unique Items…)》 — https://steamcommunity.com/sharedfiles/filedetails/?id=3835130748
- 抓取日期：2026-12-01
- 关键内容：章节列表（Fangroot Forest 秘密、Jacob、Caerlin Woods、Grimfen「如何让 The Thing 活着」、Roots 方尖碑、Duskhollow 矮人与龙、Soulforge 与巨人、Tower 结局）；Barlo「五只逃跑的蘑菇」任务
- 用途：仅作任务/秘密存在性的 B 级佐证，正文不抄其解法文字。

### 媒体 1：PC Gamer — https://www.pcgamer.com/games/rpg/underkeep-is-my-favorite-old-school-dungeon-crawler-since-legend-of-grimrock-and-yes-that-includes-queens-domain/
- 抓取日期：2026-12-01（Steam 新闻流转载全文摘要，原文 2026-11-06 前后）
- 关键内容：作者玩了约 4 小时称 "absolutely phenomenal"；定位为 Bard's Tale / Dungeon Master / Wizardry / Eye of the Beholder 一脉；种族含 human、dwarf、elk、stoneborn、raven（随机变异）、slugman；"fully turn-based combat"；共享分类背包、可自由标注的 automap、工具自动生效；多层互通地城 + 比预期大的地表世界。

### 社区 5：HowLongToBeat — https://howlongtobeat.com/game/183162
- 抓取日期：2026-12-01
- 关键内容：Main Story 10h 9m；Main + Sides 约 17–18h（17h 50m / 18h 2m / 17h 5m / 18h 28m 数个条目）；Completionist 53h 50m。样本量小，正文标 "community polls, small sample"。

### 社区 6：Steam 评测（商店页 review 模块，英文 top-rated 第 1 页）
- 抓取日期：2026-12-01
- 关键内容：多条评测提到"mid ending / 另外两个结局"→ 支持三结局口径；有评测批评任务回访与装备属性门槛；一条评测称"接近 50 小时慢慢探索"。

---

## underkeep beginner guide

### 来源 1：A — Steam 商店页
- URL：https://store.steampowered.com/app/2411200/Underkeep/
- 抓取日期：2026-12-01
- 关键内容：grid-based movement + turn-based combat；"Pick four adventurers"；automap；Single-player；Save Anytime；Windows 10+ 64bit / OpenGL 3.2。

### 来源 2：A — Steam 公告「Almost Ready to Descend」
- URL：https://store.steampowered.com/news/app/2411200/view/1846651706674046
- 抓取日期：2026-12-01
- 关键内容：minimap 可放自定义 notes（标记可疑墙、待回头处）；死亡有语音；开场/结尾旁白。

### 来源 3：B — VoidEngineer《Underkeep Player's Guide》"The Golden Rules"
- URL：https://steamcommunity.com/sharedfiles/filedetails/?id=3834286090
- 抓取日期：2026-12-01
- 关键内容：频繁存档；战前休息（消耗食物）；药水不占行动；"Once anyone acts, you're rooted"；后排近战需 Reach；搜刮垃圾堆/空心树/坟墓（要铲子）；激活每块传送石；复活要金币；难度可随时切换。

### 来源 4：C — PC Gamer
- URL：https://www.pcgamer.com/games/rpg/underkeep-is-my-favorite-old-school-dungeon-crawler-since-legend-of-grimrock-and-yes-that-includes-queens-domain/
- 抓取日期：2026-12-01
- 关键内容：共享分类背包、可自由标注 automap、工具自动生效；完全回合制，近身前可自由走位。

---

## underkeep classes

### 来源 1：A — Steam 商店页
- 关键内容：party of four；"Synergy is everything: a good team deepens your strategy, a bad one seals your grave"；标签 Class-Based / Party-Based RPG / Character Customization。

### 来源 2：A — 官方公告「News from Underkeep: Classes, Races & Skills」+ Patch 1.0.5 / 1.0.6
- URL：https://store.steampowered.com/news/app/2411200/view/1815034433038215 ；https://store.steampowered.com/news/app/2411200/view/1849192144179421 ；https://store.steampowered.com/news/app/2411200/view/1849827110427792
- 关键内容：一技能点/级、技能可升 5 级；每职业两个专精方向；Paladin 的 Zeal；1.0.5 补 Paladin +1 WIS、Stoneborn +4 STR；1.0.6 Ranger 命中 DEX×9、Thief 披风改名 Cloak of Shadows。

### 来源 3：B — VoidEngineer 指南（Classes at a Glance / Class Deep Dives）
- 关键内容：七职业定位、主属性、站位、核心技能与解锁等级（重击类技能多在英雄 6 级解锁）；各职业装备属性门槛。

### 来源 4：B — mrbunnyban 指南（逐职业属性区间与技能评级）
- 关键内容：各职业在六种族下的推荐掷点区间；技能评级（如 Cloak of Shadows 必点、Righteous Strike 为核心）。

---

## underkeep best party

### 来源 1：A — Steam 商店页
- 关键内容："Pick four adventurers whose strengths and flaws define how you survive. Synergy is everything"。

### 来源 2：A — 官方公告「Closer to the Depths」
- 关键内容：种族特性（race traits）加入以增加队伍多样性；Raven mutations 设计意图是"fun and unpredictable"；三档难度。

### 来源 3：B — VoidEngineer 指南（Races / Recommended starter parties）
- 关键内容：六种族特性与取舍；三套推荐开局：Classic（Warrior+Paladin / Wizard+Voidcaller）、Hunter's Pack（Warrior+Thief / Ranger+Blood Mage）、Holy Order（Paladin+Thief / Voidcaller+Wizard）；前后排规则与"多数敌人只打前排"。

### 来源 4：C — PC Gamer
- 关键内容：确认六种族构成（含 stoneborn、raven、slugman）与"classes are standard"。

---

## underkeep builds

### 来源 1：A — Patch 1.0.6
- 关键内容：Respec Potion（Barlo/Brenna 各 1、全世界 6 瓶）；技能等级受英雄等级限制；Ranger DEX×9；Cloak of Shadows 改近战命中。

### 来源 2：A — Patch 1.0.5
- 关键内容：Stoneborn Warrior/Paladin +4 STR；休息回蓝 +30–50%；Paladin +1 WIS；item skill 修复。

### 来源 3：B — mrbunnyban 指南（逐职业 Build 与装备）
- 关键内容：Warrior 的 Soulcleaver 流与 Oath of Bastion 流；Paladin 的 Righteous Strike + Consecrated Ground；Thief 的 Cloak of Shadows + Shadow Lunge + Mark the Dead；Ranger 的 Aimed Shot / Execution Shot + Jacob's Longbow；Blood Mage 的"零耗"组合（Cloak of Arcane Restoration + Sun 套 + 6 WIS）；Void Caller 的 Aura of Blades / 坦克流。

### 来源 4：B — VoidEngineer 指南（Skill Tables / Damage Bonuses）
- 关键内容：技能 1–5 级数值与解锁等级；伤害加成"同类相加、异类相乘"；标记（Hunter's Prey / Mark the Dead）在最外层相乘；法术不暴击（除 Blood Mage）。

---

## underkeep best weapons

### 来源 1：A — Steam 商店页
- 关键内容：装备与属性、Character Customization、Inventory Management 标签；"upgrade your gear"。

### 来源 2：A — Patch 1.0.5 / 1.0.6
- 关键内容：魔杖换武器导致冷却缩短的 bug 修复；Archmage's Seal 消耗法力 bug；Ring of Wisdom / Ring of the Bull 进店；Thief 披风改版。

### 来源 3：B — VoidEngineer 指南（Reference: Equipment Stats & Requirements）
- 关键内容：213 件装备定义；STR 8 门槛（Soulcleaver、Claymore、Plate Armor、Moonsteel Shield）；DEX 7（Heavy/Light Crossbow、Jacob's Longbow、Whispering Armor）；WIS 8（Staff of the Archmage）；18 件双属性要求；Raven 变异完整表与 5% 稀有池。

### 来源 4：B — mrbunnyban 指南（武器与套装推荐）
- 关键内容：Soulcleaver 为最强近战（10–20 物理 + 10–20 void）；Oath of Bastion 按护甲加伤；远程三选一（Jacob's Longbow / Light Crossbow / Heavy Crossbow）；Whispering 套与命中饰品。

---

## underkeep boss guide

### 来源 1：A — Patch 1.0.4 / 1.0.5
- URL：https://store.steampowered.com/news/app/2411200/view/1848664643350447 ；https://store.steampowered.com/news/app/2411200/view/1849192144179421
- 关键内容：Gravewood Crypt 谜题重置按钮；Hollowgrave Tunnels 地图修复；Korr 战后对话卡死；"no critical issues, and the game seems very stable"（1.0.4 口径）。

### 来源 2：A — Steam 商店页
- 关键内容：回合制、Souls 无关；"face encounters where planning matters as much as courage"。

### 来源 3：B — VoidEngineer 指南（Boss Stat Blocks / Enemy Resistances）
- 关键内容：Blood Golem、Mimic、Archmage of the Underkeep、Torren Malik 的 HP/护甲/攻击/抗性/免疫；抗性规则（Void 无抗性；毒至少 1 点；Bleed 不吃抗性但可免疫）。

### 来源 4：B — dj《Area Maps》
- 关键内容：Boss → 区域对应（见共用来源 3 清单）。

---

## underkeep maps

### 来源 1：A — Steam 商店页
- 关键内容："A built-in automap with custom markers keeps track of mysteries, locked doors and places you swear you'll return to later"。

### 来源 2：A — 官方公告「Almost Ready to Descend」/「Closer to the Depths」
- 关键内容：小地图备注；后期区域 Underkeep Tower / Swamp / Dungeon ruins / Forgotten gardens。

### 来源 3：B — dj《Area Maps》
- 关键内容：完整区域清单与连通关系（见共用来源 3）。

### 来源 4：B — VoidEngineer 指南（Exploration, Tools & Fast Travel）
- 关键内容：六种工具解锁的地形；传送石激活；地图图例；压力板/推箱/可疑墙/可破坏物。

---

## underkeep faq

### 来源 1：A — Steam appdetails API
- 关键内容：发售 2026-11-05；Windows；Single-player；7 种语言；32 成就；Steam Cloud；Save Anytime；DLC Supporter Pack；Demo appid 4346510；价格 USD 22.95 / CNY 89.95；1764 条评测、Very Positive。

### 来源 2：A — 官方公告「Release Date Revealed」
- 关键内容：Steam + GOG；Switch 版计划 2027 Q1；七种语言与手柄支持口径。

### 来源 3：A — Steam Deck 兼容接口
- 关键内容：Playable（默认手柄配置非完全可用、图标不匹配、文本输入不自动弹键盘）。

### 来源 4：B — HowLongToBeat
- 关键内容：Main Story 10h 9m；Main + Sides 约 17–18h；Completionist 53h 50m（样本小）。

---

## tier list

### 来源 1：B — mrbunnyban 指南
- 关键内容：Ranger S、Blood Mage S、Warrior A、Paladin A、Wizard B、Void Caller B、Thief C（patch 1.0.6 口径）。

### 来源 2：B — VoidEngineer 指南
- 关键内容：技能数值与机制支撑分级（如 Blood Mage 的骨头/HP 机制、Ranger 的远程命中与标记乘算）。

### 来源 3：A — Patch 1.0.5 / 1.0.6
- 关键内容：Ranger 命中削弱、Thief 披风加强、Paladin 修正——说明分级随补丁变化。

---

## underkeep puzzle solutions

### 来源 1：B — Steam 社区单谜题攻略
- URL：https://steamcommunity.com/sharedfiles/filedetails/?id=3839167151 （Soulforge West Garden SE）、…?id=3839141420（West Garden NW）、…?id=3838793394（Duskhollow Woods 五压力板）、…?id=3838804706（Sanctum of the Last Flame）、…?id=3839162087（Soulforge East Garden NW）、…?id=3839116471（Mausoleum 入口）
- 抓取日期：2026-12-01
- 关键内容：存在可解的独立谜题，各自有解法页；本篇只写谜题在哪、需要什么、失败会怎样，解法文字不抄。

### 来源 2：B — dj《Area Maps》
- 关键内容：谜题所在房间与机关类型（四季火盆、盲廊、八火盆、石像、配重板、隐藏按钮）。

### 来源 3：A — Patch 1.0.4
- 关键内容：Gravewood Crypt 谜题雕像可重置。

---

## underkeep endings

### 来源 1：A — 官方公告「Closer to the Depths」
- 关键内容："the game will feature multiple endings directly tied to the decisions you make throughout your adventure"。

### 来源 2：B — dj《Area Maps》Undertower
- 关键内容：最终战在 Undertower，Torren Malik 在恶魔门前；"How to reach the good ending is in the notes"。

### 来源 3：B — Steam 评测
- 关键内容：有玩家称"mid ending"+ 另外两个结局 → 三结局口径（非官方数量）。

---

## underkeep food and alchemy

### 来源 1：A — Patch 1.0.5
- 关键内容：休息回蓝 +30–50%（随 Wisdom）。

### 来源 2：A — 官方公告「News From the Depths」
- 关键内容：炼金设计目标"不想让炼金变成强制"，新增多种药水。

### 来源 3：B — VoidEngineer 指南（Food, Resting, Alchemy & Money）
- 关键内容：食物是全队共享数值；休息与挖坟消耗食物；配方（治疗/法力/体力、Cure Poison、Frostvein、Thunderwake、Mindwell、复活、永久法力上限）。
