# Mycopunk — Sources

> 抓取日期统一为 **2026-11-19**（除非另标）。每页 ≥2 个独立来源、≥1 官方。
> 官方 = Steam 商店页 / Steam 官方公告 / 官方站 / PlayStation Store。
> 社区 = 攻略站、Steam 讨论、媒体实测；只用于「玩家怎么想」，不用于事实数值。

## 共用官方源

### 来源 A（Official）— Steam 商品页与 appdetails
- URL: https://store.steampowered.com/app/3247750/Mycopunk/
- URL: https://store.steampowered.com/api/appdetails?appids=3247750&l=english&cc=us
- 关键内容（原样摘录）:
  - 名称 `Mycopunk`；开发者 `Pigeons at Play`；发行商 `Devolver Digital`
  - 发售日 `Oct 20, 2026`（`coming_soon: false`）
  - 类型 `Action`, `Indie`；平台 `windows: true`（Steam 版）
  - 价格 `$14.99`（`initial 1499 / final 1499`，无折扣）
  - 分类：Single-player, Multi-player, Co-op, Online Co-op, Steam Achievements, Full controller support, DualShock/DualSense support, Steam Cloud, Family Sharing
  - 简介："Cut through fungal aliens in this hyper-customizable, mission based looter shooter. Hundreds of hand-crafted upgrades, 4-player co-op, and a little roach man."
  - 商店正文："Choose from an outrageous arsenal ... then supercharge them in a one-of-a-kind grid-based upgrade system"；"Every mission grants new mods to jam into your upgrade grids. Mix em, match em, and stack em."
  - 评测区：All Reviews `91% of the 3,644 user reviews`；Recent `86% of the 846 user reviews`（页面显示标签 Very Positive）
  - 成就总数 `48`；DLC `4129370`, `5092090`
- 用途：站点全部事实基线

### 来源 B（Official）— Steam 1.0 更新公告（含 1.0 全部改动）
- URL: https://store.steampowered.com/news/app/3247750/view/1846651706696016
- 标题：`1.0 IS HERE!!!`（2026-10-20）
- 关键内容:
  - 新雇员 Mycologist：能力 `Sporelift`、`Fungal Skewer`，被动 `infection`；"you’ll have to rescue her in **Expedition Alpha**"
  - 新任务 `Population Control`；小任务 `The Couch`
  - 新武器 `The Diffraction Driver`：ion scattergun，短距锥形，alt-fire 旋转 halo 收窄并加长；"can be unlocked with some resources after you reach level 10"
  - 新元素 `Snowball Grenade`（cryo），"unlocked from X11-B"
  - 新地区 `X11-B`（New Atlas 的 moonlet）
  - `Fulfillments`：游戏内成就系统，奖励外观；部分追溯、部分不追溯
  - 任务失败条件："If no one successfully gets in the Drop Pod, the mission is failed."
  - 敌人：Missilehead、Devastator、Amalgamation、Optical Jammer、Autocannon、Hornets、Overclocked Enemies
  - 资源/制作：Saxonite、普通资源；未发现的升级制作更贵
  - 等级门槛：`Added a minimum level requirement to Abomination Assault and Ouroboros`
  - 五名雇员分节：Glider / Scrapper / Wrangler / Bruiser / Mycologist 的升级改动

### 来源 C（Official）— Post-1.0 Roadmap
- URL: https://store.steampowered.com/news/app/3247750/view/1847920302253354
- 标题：`Post-1.0 Roadmap`（2026-11-03）
- 关键内容：3 个免费大更新；第一个 `NEMESIS` 2027 年初，含新武器（melee blade）与 dungeon（线性关卡 + 末尾 Boss）；后两个未定

### 来源 D（Official）— 最新补丁 2.0.5
- URL: https://store.steampowered.com/news/app/3247750/view/1848664643356900
- 标题：`2.0.5 - The Racetrack`（2026-11-09）
- 关键内容：Racetrack V2 回到 HUB；武器/升级修正（Diffraction Driver、Au-Si Jackrabbit、Accelerator）；Mycologist Uniform skin 掉落入 Amalgamation loot pool

### 来源 E（Official）— PS Store 商品页
- URL: https://store.playstation.com/en-ca/product/UP3643-PPSA36332_00-0420289286760563
- 关键内容:
  - 平台 PS5；发售 `20/10/2026`；发行商 Devolver Digital
  - "1 player; up to 4 players online with PS Plus"
  - 在线合作可选，需 PS Plus；未提及本地/分屏
  - 价格 `$19.99`；Deluxe Edition `$26.99`；PlayStation Plus Extra 可玩
  - Deluxe 含 Supporter Pack：5 名角色的 Chrome epic skins、Angelic/Candy Queen exotic skins、除 Plate Launcher 外全部 1.0 主武器的换弹动画
- 用途：主机平台、PS5 价格、联机人数

### 来源 F（Official）— 官方站
- URL: https://www.mycopunkgame.com/
- 关键内容：`Mycopunk - OUT NOW`、`Employee Handbook`、`Play Now`、官方 Discord/X/Bluesky 链接
- 备注：Employee Handbook PDF 为世界观设定（Roachard、SAXON、Saxitos、Maxeline），不含可玩角色数值

### 来源 G（Official）— Steam 成就页
- URL: https://steamcommunity.com/stats/3247750/achievements
- 关键内容：Steam 成就共 48 个（appdetails `achievements.total = 48`）；示例名称 `Best Teammate`, `Upgrader`, `Exotic`, `Collector`, `Overclocker`, `Hard Landing`, `Yeehawwwww!`, `Space Optimization`, `ABOMINATION!`, `Big Damage`

## beginner-guide

### 来源 1：A（Official）— Steam 商店页
- 抓取日期：2026-11-19
- 关键内容：mission based looter shooter；grid-based upgrade system；4-player co-op；HUB 为 orbital dropship，NPC 为 Roachard Cox

### 来源 2：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：撤离失败条件（没人进 Drop Pod 即任务失败）；level 10 解锁 Diffraction Driver；Fulfillments；敌人与资源调整

### 来源 3：C（Official）— 2.0.4 补丁
- URL: https://store.steampowered.com/news/app/3247750/view/1847920302240090
- 抓取日期：2026-11-19
- 关键内容："temporary upgrade storage above the upgrade grid would become unusable after filling it with 12 upgrades" → 网格上方临时栏容量 12；`cleansed upgrades` 计入 Fulfillments

## characters-guide

### 来源 1：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：五名雇员分节（Glider / Scrapper / Wrangler / Bruiser / Mycologist）；Mycologist 的 `Sporelift`、`Fungal Skewer`、`infection` passive；Bruiser 的 `Nose Dive`

### 来源 2：C（Official）— 补丁 1.0 / 1.0-and-the-Moon
- URL: https://store.steampowered.com/news/app/3247750/view/1846651706688126
- 抓取日期：2026-11-19
- 关键内容：Wrangler 升级名 `Tumbleweed`, `Landing Roll`, `Deadeye`, `Rocket Jump`, `Yank em!`；Bruiser `Get Off Mee`, `Killcode`；Scrapper `Multithread`, `Dynamite Deployment`；Glider `Star Fuel`, `Kernel Rerouter`；Mycologist `Eye of the Storm`, `Catapult`
- 另：Scrapper 的 `Grapple Pole` 见 2026-10-02 devlog；Glider 的 salvo rockets 见 1.0 公告

### 来源 3：B（Community）— 社区角色页
- URL: https://bloxodes.com/wiki/mycopunk/employees
- 抓取日期：2026-11-19
- 关键内容：Wrangler = Rocket Lasso + Air Dash；Bruiser = Hard-Light Projector + Nose Dive；Scrapper = Grapple Pole + Jetpack；Glider = Rocket Salvo + Wingsuit；Mycologist 在 Expedition Alpha 救援后解锁
- 用法：仅用于补全官方未逐条列出的能力名，正文标 `[Community]`

### 来源 4：B（Community）— Steam 讨论
- URL: https://steamcommunity.com/app/3247750/discussions/0/694249895115272223/
- 抓取日期：2026-11-19
- 关键内容：玩家讨论 Glider 是否为最强雇员（观点，不是数据）

## weapons-guide

### 来源 1：A（Official）— Steam 商店页
- 抓取日期：2026-11-19
- 关键内容：武器 + 电动工具；网格升级；元素示例（deflector shield on a chainsaw、turn yourself into a bomb）

### 来源 2：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：Diffraction Driver 的定位与解锁（level 10）；Snowball Grenade（cryo，X11-B）；元素与状态词（cryo、shock、acid、ignite、blood、infection、decay、rot、bees、water）

### 来源 3：C（Official）— 1.0-and-the-Moon / 1.9 / 2.0.4 补丁
- URL: https://store.steampowered.com/news/app/3247750/view/1846651706688126
- URL: https://store.steampowered.com/news/app/3247750/view/1836506165550146
- URL: https://store.steampowered.com/news/app/3247750/view/1847920302240090
- 抓取日期：2026-11-19
- 关键内容：具名武器与升级效果：Cycler（Subzero Energy）、DMLR（Stormcloud Accumulator / Concussive Wave）、Plate Launcher（Charging Port）、Trident（Plasma Arc）、Globbler（Solidified Acid / Pressure Cooker）、Carver（Turkey's Bloodlust / Sharing Lunch）、Accelerator（Confident Queen / Shake The Nest）、Gunship Cannon（Prism / Sawed Off / Tinderbox）、Swarm Launcher（Breeding Season / Guidance Array）、Lead Flinger（Phantom Limb）、Streetsweeper（Kinetic Absorbers）、Jackrabbit（Flamethrower / All Powdered Up）、Heavy Nuke（Packed Payload）
- 手雷：Photon Disc、Incendiary Grenade（Hearth & Home）、Voltaic Grenade（Livewire）、Snowball Grenade

## upgrades-guide

### 来源 1：A（Official）— Steam 商店页
- 抓取日期：2026-11-19
- 关键内容："Every mission grants new mods to jam into your upgrade grids. Mix em, match em, and stack em."；"grid-based upgrade system"；可堆叠

### 来源 2：B（Official）— 1.9 公告（Pattern Infusion）
- 抓取日期：2026-11-19
- 关键内容："Once you hit player level 13, you unlock Incursion and can start gaining Antimass Substrate"；"Antimass can be spent at the Pattern Infuser in the HUB to infuse one upgrade’s pattern into another. The more cells you remove, the more Antimass this process requires."

### 来源 3：C（Official）— 2.0.4 / 2.0.2 / 2.0.3 补丁
- 抓取日期：2026-11-19
- 关键内容：临时升级栏 12 格；`cleanse`（清洗）界面；稀有度排序；Pattern Infusion 对大/小 pattern 的数值增减；Ouroboros 中堆叠惩罚

### 来源 4：B（Community）— SteamDeckHQ / 社区讨论
- 说明：社区只用于「玩家怎么评价升级强弱」，正文标 `[Community]`

## builds-guide

### 来源 1：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：角色升级树、武器升级、exotic、turbocharge 的具体改动；单人/1–2 人时 Amalgamation 血量更低；solo 时 threat 3-4 最大敌人数下调

### 来源 2：C（Official）— 1.0-and-the-Moon
- 抓取日期：2026-11-19
- 关键内容：可组合的具名升级：Subzero Energy（Cycler，子弹施加 cryo，射速下降）、Stormcloud Accumulator（DMLR，射击生成 cryo 碎片，可叠）、Charging Port（Plate Launcher，站在板上间歇治疗）、Plasma Arc（Trident，小范围等离子弧）、Turkey's Bloodlust（Carver，消耗 blood 换伤害）、Confident Queen（Accelerator，另一把武器伤害不再补弹，弹容增加）

### 来源 3：B（Community）— 角色/职业讨论
- URL: https://deltiasgaming.com/mycopunk-all-classes-guide/
- 抓取日期：2026-11-19
- 关键内容：社区把角色按队伍定位分类（tank/support/mobility），用于队伍搭配讨论，不作为数值依据

## missions-guide

### 来源 1：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：Population Control、Expedition Alpha、The Couch、X11-B；任务失败条件；minimum level requirement to Abomination Assault and Ouroboros

### 来源 2：C（Official）— 1.9 公告
- 抓取日期：2026-11-19
- 关键内容：Incursion（限时向下推进，获得 Antimass Substrate）；Prized Possession Redux（Battery Barry）；Ouroboros Blitz："lasts only 13 rooms, drops double upgrades, and automatically equips any upgrades you pick up"

### 来源 3：C（Official）— The Roadmap to 1.0
- URL: https://store.steampowered.com/news/app/3247750/view/1839676055889174
- 抓取日期：2026-11-19
- 关键内容："added the roguelike ... mode Ouroboros along with the Ice Floes"；"added procedural levels"

### 来源 4：C（Official）— FREEZE & FESTER
- URL: https://store.steampowered.com/news/app/3247750/view/1841579228678901
- 抓取日期：2026-11-19
- 关键内容：The Swamp 地区（caves、industrial pipelines、forests）；cryo 先导；ice mound；Lottery Larry 进 HUB

## coop-guide

### 来源 1：A（Official）— Steam 商店页
- 抓取日期：2026-11-19
- 关键内容：categories = Single-player, Multi-player, Co-op, Online Co-op；**没有** Shared/Split Screen；商店页写 "4-player co-op"

### 来源 2：E（Official）— PS Store
- 抓取日期：2026-11-19
- 关键内容："1 player; up to 4 players online with PS Plus"；未列本地/分屏

### 来源 3：C（Official）— 1.8.6 / 1.9.4 / 1.0 补丁
- 抓取日期：2026-11-19
- 关键内容：Ouroboros 进行中的 lobby 可加入；Blitz 在玩过一局 Ouroboros 后开放；solo threat 3-4 敌人上限下调；Amalgamation 在 1–2 人 lobby 血量更低；team revive screen

### 来源 4：B（Community）— 跨平台核查
- URL: https://howtovideogame.com/mycopunk-crossplay/
- 抓取日期：2026-11-19
- 关键内容：无 crossplay/cross-save；开发者 2025 年只称"希望"未来支持；1.0 公告与两家商店均未列跨平台
- 用法：正文以「两家商店都没有 Cross-Platform Multiplayer 标记」为主证据，社区结论标 `[Community]`

## progression-guide

### 来源 1：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：level 10 解锁 Diffraction Driver；minimum level requirement to Abomination Assault and Ouroboros；Fulfillments 追溯规则；Backlog / Overtime Assignment

### 来源 2：C（Official）— 1.9 公告
- 抓取日期：2026-11-19
- 关键内容：player level 13 解锁 Incursion 与 Antimass Substrate；Pattern Infuser；武器 level 32 奖励 second Incursion（1.9 段）

### 来源 3：C（Official）— 2.0.1 / 2.0.4 补丁
- 抓取日期：2026-11-19
- 关键内容：Fulfillments 修复（relay towers、Saxito bags、Cranius、Bunker Buster 成就）；cleansed upgrades 计入 Fulfillments

## /faq

### 来源 1：A（Official）— Steam 商店页 + appdetails
- 抓取日期：2026-11-19
- 关键内容：发售日、价格、平台（Steam Windows）、语言、配置要求、48 成就、评测数

### 来源 2：E（Official）— PS Store
- 抓取日期：2026-11-19
- 关键内容：PS5 版 20/10/2026、$19.99、Deluxe $26.99、PS Plus Extra、1–4 人在线

### 来源 3：F（Official）— 官方站
- 抓取日期：2026-11-19
- 关键内容：OUT NOW；官方渠道（Discord/X/Bluesky/Instagram/TikTok）

### 来源 4：B（Community）— SteamDeckHQ
- URL: https://steamdeckhq.com/game-reviews/mycopunk/
- 抓取日期：2026-11-19
- 关键内容：Steam Deck 实测约 30 FPS、render scale 50%、FidelityFX 放大、约 4–4.5 小时续航（OLED）；Valve 官方兼容标签未在商店元数据中取到 → 正文标 `[Community]`

## /tier-list

### 来源 1：B（Official）— 1.0 公告
- 抓取日期：2026-11-19
- 关键内容：Mycologist 能力；Bruiser Nose Dive；四名初始雇员的能力/升级分节

### 来源 2：B（Community）— 角色页与讨论
- URL: https://bloxodes.com/wiki/mycopunk/employees
- URL: https://steamcommunity.com/app/3247750/discussions/0/694249895115272223/
- 抓取日期：2026-11-19
- 关键内容：Wrangler/Bruiser/Scrapper/Glider 的能力名与玩家强度讨论；Glider 被普遍视为新手强势选择

## 明确不采用的来源

- Google Suggest（只证明有人在搜，不证明事实）
- 竞对攻略站正文（结构可参考，文字与数值不引用）
- 其他 games-site 站点内容（跨站污染）
- 模型记忆或常识推断
