# Warhammer Survivors — 素材文档（双源，每页 ≥2 源且 ≥1 官方）

> 抓取日期：**2026-11-11**（全部来源同日核对；官方公告保留原文发布日期）。
> 规则：`docs/STRATEGY-内容生产.md` §三（A 官方 / B 社区 / C 媒体）。搜索建议只证明「有人在搜」，不作事实来源；竞对正文的结构可参考、文字与数据不可引用。
> 对应矩阵：`keyword-results/warhammersurvivors-matrix.md`（8 个 P0 页）。
> **数值纪律**：官方没给的数字一律 `[Unconfirmed]`；社区数字标来源，冲突写「未定论」。

## 0. 取材方法与限制

- 抓取方式：WebFetch（服务端抓取）。
- **不可读的来源（403 / 连接中断，未采用为证据）**：Destructoid（进化、角色、物品三篇）、GameRant（进化、5 followers）、Prima Games、TheGamer（40K 进化、AoS 进化）、Game8（采访、评测）、Push Square、Rock Paper Shotgun（小队机制）、Steam 社区公告页（ECONNREFUSED）。
- **替代路径**：改用 Steam 官方新闻 RSS（`https://store.steampowered.com/feeds/news/app/3669620/`）拿到公告标题、日期与正文摘要；改用 criticalhits / howtovideogame / smartcdkeys / tposegaming / gamingally / togame.io / 163 作为 B/C 级来源。
- **因此产生的口径缺口**：Age of Sigmar 进化条数、完整 40 人名单、关卡总数三项，只有二手汇总，见 §4「未定论」。

---

## 1. 共用官方来源（A）

### A1：官方 — Steam 商店页 + appdetails（appid 3669620）
- URL：https://store.steampowered.com/app/3669620/Warhammer_Survivors/ ；https://store.steampowered.com/api/appdetails?appids=3669620&l=english
- 抓取日期：2026-11-11
- 关键内容（原样要点）：
  - 定位：officially licensed survivors-style action game，由 **Auroch Digital** 与 **Warhammer**、**poncle** 合作；像素美术；横跨 **Warhammer 40,000** 与 **Warhammer Age of Sigmar** 两个宇宙。
  - **40+ playable characters**，含 **Malum Caedo**（Boltgun）、**Sebastian Yarrick**、**Neave Blacktalon**。
  - **75+ weapons**：Boltgun、Astartes Chainsword、Whirlwind Axes，以及一罐 **Nuln Oil** 彩蛋武器。
  - "Multiple modes and stages"；点名 **Aqshy** 的 ashen plains 与废弃 **Space Hulk** 的狭窄走廊；每张图有独立敌人阵营与秘密。
  - Boss：**Great Unclean One**、**Ghazghkull Thraka**、**Vizzik Skour**，另有 **Extremis Bosses**。
  - 机制：角色有独立起始武器与起始属性；武器可与 power-ups 组合并 **evolve** 成更强形态；金币用于局外成长（future runs）；**paint pots 解锁新角色形态与秘密**；passives、power-ups、secrets、collectables。
  - 开发/发行：**Auroch Digital**（两者都是）。发售 **10 Nov, 2026**。
  - 平台（Steam 侧）：仅 Windows；categories 只有 **Single-player**、Steam Achievements、Full controller support、Steam Cloud、Family Sharing（**无 Multi-player / Co-op**）。
  - 语言 13 种（英/法/意/德/西(西)/日/韩/波/葡(巴)/俄/简中/土/乌）。
  - 最低配置：Win10 Home 64-bit、Dual Core 2.4 GHz x86-64、4 GB RAM、GTX 750、5 GB 空间。
  - 价格：国区 ¥33.00，首发 −10% = ¥29.70（优惠至 11 月 17 日）；捆绑包 4 个（Boltgun 2 / Vampire Survivors / BALL x PIT）。
  - 评价：Mostly Positive，71%（951 篇，抓取时点）。
  - 页面提供 **Download Warhammer Survivors Demo** 按钮。
- **未提及**：关卡数量、联机、主机版、Game Pass、Steam Deck、Age of Sigmar 进化条数。

### A2：官方 — Steam 新闻公告（RSS 逐条，含日期）
- 列表 URL：https://store.steampowered.com/feeds/news/app/3669620/
- 抓取日期：2026-11-11
- 逐条（只列与本项目相关的 7 条）：

| 代号 | 标题 | 日期 | URL | 关键内容 |
|---|---|---|---|---|
| A2a | Global Release Information | 2026-11-09 | https://store.steampowered.com/news/app/3669620/view/683017363938872089 | 解锁时刻 10 Nov 2026 **10am GMT / 11am CET / 2am PST / 5am EST**；价格 **£6.39 / $7.99 / €7.49**，首发 10% 折扣；平台 **PC(Steam+GOG)、Switch 1&2、PS5、Xbox Series X\|S、iOS、Android**；愿望单 500,000 |
| A2b | Warhammer Survivors OUT NOW! | 2026-11-10 | https://store.steampowered.com/news/app/3669620/view/489361401348882899 | 发售；首周愿望单 100,000、后续数十万；**190,000+ demo 玩家**；后续会有新 champions / weapons / enemy hordes 与 post-launch news；Boltgun 2 捆绑包 |
| A2c | Feature Focus: Squad System | 2026-10-21 | https://store.steampowered.com/news/app/3669620/view/683016729753813576 | **关键词（keyword/tag）系统**：角色、武器与部分道具带标签；角色用不了的武器会由 **follower 加入并代为使用**；**跟随者不受伤、不能捡道具**；可同时有多个跟随者；官方例子 **Bastian Carthalos + Lorai, Child of the Abyss**、**The Castellan + Trooper Kozlowski** |
| A2d | Warhammer Survivors Demo storms into Steam Next Fest | 2026-10-19 | https://store.steampowered.com/news/app/3669620/view/705533459844563148 | **新 demo 自 10 月 6 日上线**；旧 demo **190,000+ 玩家**、过半游玩 >1 小时、不少人 >10 小时；新 demo 可用 **Malum Caedo、Neave Blacktalon、Trooper Kozlowski、The Legend of Catachan、Ulgromthier、Lyssa Revenya**；跨宇宙 meta-progression、平衡与 bug 修复、可跳过过场 |
| A2e | Warhammer Survivors gets the big green tick! | 2026-10-16 | https://store.steampowered.com/news/app/3669620/view/705533459844563144 | **Steam Deck verified** |
| A2f | Play as Malum Caedo in Boltgun 2 and Warhammer Survivors | 2026-10-15 | https://store.steampowered.com/news/app/3669620/view/489361401348882648 | 发售不到一个月；**40+ characters**；Caedo 同时出现在两款游戏 |
| A2g | ONE WEEK UNTIL LAUNCH! | 2026-11-03 | https://store.steampowered.com/news/app/3669620/view/683017363938872085 | 功能视频分五期：**Squad System、Faction Traits、Enemy Skills and Abilities、Pick-up Items、Status Effects** |

### A3：官方 — Auroch Digital 博客「Warhammer Survivors release date revealed!」
- URL：https://aurochdigital.com/blog/2026/10/1/warhammer-survivors-release-date-revealed （博客索引标注发布日期 **2026-10-06**）
- 抓取日期：2026-11-11
- 关键内容：
  - 发售 **10th November 2026**；价格 **£6.39 / $7.99 / €7.49**，各平台/区服可能略有差异；Steam 首周 10% 折扣。
  - 平台：**Steam、GOG、PlayStation 5、Xbox Series X|S、Nintendo Switch 1、Nintendo Switch 2、Android、iOS**。
  - 新 demo 即刻可玩，含两名新角色 **the Legend of Catachan** 与 **Lyssa Ravenya**，以及新武器与能力。
  - **上一版 demo 的进度不会继承到这一版 demo，demo 进度也不会带入正式版**。
  - 新敌人 **Gloomspite Gitz**（ravenous Squigs 到 towering Troggoths）。
  - 预购节奏：PS5 已开；Switch 1/2 自 2026-10-06 起在部分区域；Xbox 自 2026-10-27 起。
  - 文中未点名发行商（Auroch 自述为独立开发工作室）。

### A4：官方 — Warhammer Community 公布文「Tear through hordes of Tyranids and Skaven…」
- URL：https://www.warhammer-community.com/en-gb/articles/dmvj6ri9/tear-through-hordes-of-tyranids-and-skaven-in-upcoming-video-game-warhammer-survivors/
- 抓取日期：2026-11-11（页面未显示发布日期；与 2025-11-04 的公告视频同期，公布期内容）
- 关键内容：
  - "standalone survivors-style game"，横跨 40K 与 Age of Sigmar；**2026 年 Steam 发售**。
  - 合作方：**Auroch Digital**（Boltgun）与 **poncle**（Vampire Survivors）。
  - 公布角色：**Malum Caedo、Cadian Shock Trooper Kozlowski、Brother Luca（Space Marine Intercessor）、Neave Blacktalon、Gotrek Gurnisson、Sharynn Azurwrath**（Stormcast Eternals Vanquisher，持 celestial greatsword）；文中称只是名单的 "a fraction"。
  - 敌人：**Tyranids** 与 **Skaven**。
  - 武器：boltgun、Astartes chainsword、whirlwind axe、celestial greatsword，外加一罐 **Nuln Oil** 的暗示。
  - 机制：打怪获得经验 → 解锁新武器与 power-ups；局外解锁包括新角色、升级、武器组合与秘密。

### A5：官方 — Warhammer Community「First look: New characters and enemies for Warhammer Survivors」
- URL：https://www.warhammer-community.com/en-gb/articles/sxfxzwun/first-look-new-characters-and-enemies-for-warhammer-survivors/
- 抓取日期：2026-11-11（文章日期 **2026-04-09**）
- 关键内容：
  - 定义 "fast-paced roguelite survivors game where you battle endless hordes"。
  - 40K 角色：**Malum Caedo、Marneus Calgar、Fo'Baran（Salamanders Chaplain）、Knight-Commander Pask（驾驶 Leman Russ）、Commissar Yarrick**。
  - AoS 角色：**Neave Blacktalon、Gotrek Gurnisson、Sharynn Azurwrath**。
  - Ork 敌方单位：**Grots、Boyz、Warbikers、Bomb Squigs、Lootas、Big Mek（Shokk Attack Gun）**。
  - **Ghazghkull Mag Uruk Thraka** 被点名为 **Extremis Boss**。
  - 平台：**PS5、Xbox Series X|S、Switch 1 & 2、Steam**。

### A6：官方 — Warhammer Community 公告视频
- URL：https://www.warhammer-community.com/en-gb/videos/iau4yqjs/warhammer-survivors-announcement-warhammer/
- 抓取日期：2026-11-11（页面日期 **2025-11-04**，时长 1:33）
- 关键内容：标题 "Warhammer Survivors Announcement | Warhammer"；Auroch Digital 开发并发行，与 poncle、Warhammer 合作；2026 年推出；"pixel-vomit gameplay" + grimdark。页面本身不含玩法数值。

### A7：官方 — 新闻稿「Warhammer Survivors release date revealed」（gamespress）
- URL：https://www.gamespress.com/Warhammer-Survivors-release-date-revealed
- 抓取日期：2026-11-11（稿件日期 **2026-10-06**）
- 关键内容：
  - 发售 10 November 2026；平台 **PC(Steam+GOG)、Switch 1&2、PS5、Xbox Series X|S、iOS、Android**；**Xbox Game Pass 首发**。
  - 价格 £6.39 / $7.99 / €7.49，部分平台有 10% 发售/预购折扣。
  - demo 已在 **Steam 与 Xbox (PC)** 上线，含两名新角色 **Legend of Catachan / Lyssa Revenya**。
  - **40+ 角色**（含 Caedo）、**75+ 武器**（点名 Chainsword 与 **Orbital Bombardment**）、multiple modes and stages、敌人含 **Norn Emissary** 与 Extremis Bosses。

### A8：官方 — 新闻稿「Warhammer Survivors is out now!」（gamespress）
- URL：https://www.gamespress.com/Warhammer-Survivors-is-out-now
- 抓取日期：2026-11-11（稿件日期 **2026-11-10**）
- 关键内容：
  - 已发售；Auroch Digital 开发，与 poncle 合作；Auroch 2010 年成立、Bristol、约 100 人，同时在开发 Boltgun 2。
  - 平台同上；标准价 **£6.39 / $7.99 / €7.49**，首周 10% 后 **£5.75 / $7.19 / €6.74**。
  - **40+ 角色 / 75+ 武器 / multiple modes and stages**；Boss 点名 Great Unclean One 与 **Extremis Bosses**；像素美术。
  - **Xbox Game Pass 首发**；**Steam Deck verified**。

### A9：官方 — Steam Demo 入口（demo appid 4499200）
- URL：https://store.steampowered.com/app/4499200/ （SteamDB 记录该 appid 为 Warhammer Survivors Demo：https://steamdb.info/app/4499200/ ）
- 抓取日期：2026-11-11
- 关键内容：appid 4499200 在浏览器打开时跳回本体商店页；本体页仍显示 **Download Warhammer Survivors Demo** 按钮 → 判定 demo **截至抓取日仍在架**（以 Steam 页面下载入口为准，不以第三方记录为准）。
- **未给**：demo 的具体内容量、是否有时间限制。

---

## 2. 共用社区 / 媒体来源（B/C）

### B1：社区 — SmartCDKeys「How to Unlock All Characters」
- URL：https://smartcdkeys.com/en/blog/warhammer-survivors-how-to-unlock-all-characters
- 抓取日期：2026-11-11
- 关键内容：列出 **32 名角色**及解锁方式 —— 默认 4（Malum Caedo、Neave Blacktalon、Lorai, Child of the Abyss、Juntar Bernskyn）；金币 2（Brother Luca Amasius 200 / Sister Superior Amalia Novena 400）；挑战 10（如 Tor Garadon 累计 10,000 击杀、Max Mahon 单局 1,000 Nurglings）；**颜料罐 6**（Black Templars Castellan 需 Abaddon Black；Mephiston 需 Abaddon Black + Leadbelcher + Mephiston Red + Rakarth Flesh 等）；**战场救援 10**，含具体关卡与方位（Imperial Bastion 的 Bartosz Kozlowski 与 The Legend of Catachan、Gallowdark 的 K9 Mastiff、Ork Stronghold 的 Yarrick、Imperial Shipyard 的 Saint Celestine、The Great Parch 的 Callis / Toll、Skrappa Spill 的 Gotrek、Bloodwind Spoil 的 Rostus Oxenhammer、Under-Empire 的 Ulgromthier）。
- **可信度说明**：32 < 官方 40+，名单不全；方位描述无法在官方材料交叉验证 → 正文引用时必须写「社区整理，随版本可能变动」。

### B2：社区 — Critical Hits「Todas as fórmulas de evolução」
- URL：https://criticalhits.com.br/dicas/warhammer-survivors-todas-as-formulas-de-evolucao-e-melhores-escolhas/
- 抓取日期：2026-11-11
- 关键内容：**40K 21 条 + AoS 6 条 = 27 条**，其中两条「任意角色」配方在两个宇宙都出现，去重后 **25 条**。逐条给出「角色 → 基础武器 → 被动 → 进化结果」，例如 Chainsword + Tape Measure → Eviscerator Chainsword；Power Fist + Codex Astartes → Gauntlets of Ultramar；Fidelis + Golden Demon → Purgator Mirabilis；Storm Eagle Rocket + White Dwarf → Deathstrike Missile（任意角色）；Tempest Axes + Sabaton → Whirlwind Axes；Fyrestorm Greataxe + Kragg Blackhammer's Master Rune → Zangrom-Thaz。标 † 的两条要求被动满级（Da Lucky Stikk、Tactical Rock）。
- **可信度说明**：AoS 只列了 4 名角色专属 + 2 条通用，明显不全（见 §4 未定论）。

### B3：社区 — How To Video Game「How to Evolve Weapons」
- URL：https://howtovideogame.com/warhammer-survivors-evolve-weapons/
- 抓取日期：2026-11-11
- 关键内容：进化三步 —— **基础武器满级** + **持有配对被动**（demo 里任意等级即可）+ **开 Boss/精英掉落的宝箱**；多数进化替换原武器，少数新增武器或跟随者。demo 配方 6（40K）+ 6（AoS），其中 Nuln Oil + Hourglass → Mordant Earth 跨宇宙通用，故 12 条表项 = 11 条不同配方。正式版已确认但 demo 未出现：**Power Fist 召唤 Marneus Calgar**、**Fyrestorm Greataxe → Zangrom-Thaz / Gotrek**。Power Fist、D6 Dice、Greatblade 在 demo 中无进化。
- **可信度说明**：文章写于 demo 期，明说「正式版配方可能变动」。

### B4：社区 — Tpose Gaming「Every Extremis Boss Counter」
- URL：https://tposegaming.com/warhammer-survivors-bosses/
- 抓取日期：2026-11-11
- 关键内容：
  - **6 个 Extremis Boss，全部在 25 分钟刷新**：Norn Emissary（Imperial Bastion / Desert Wasteland / Death World Invasion，克星 Gauntlets of Ultramar）、Ghazghkull Thraka（Ork Stronghold，Bale Eye）、Great Unclean One（Gallowdark / Imperial Shipyard，Weapon of the Matriarch）、Vizzik Skour（The Great Parch / Under-Empire / The Twin-Tailed City，Aqshian Firestakes）、Skarbrand（Bloodwind Spoil / The Twin-Tailed City，Uskavar the Sunderer）、Trugg the Troggoth King（Skrappa Spill / Gnarlwood，Zangrom-Thaz）。
  - **特殊关 Boss 2 个**：Mortarion（Perils of the Warp，30 分钟限时）、Nagash（Necropolis，25 分钟限时）。
  - 普通 Boss：Carnifex、Typhus、Grukk Face-Rippa、Hive Tyrant、Plague Furnace、Dankhold Troggoth、Khorgorath。
  - **关卡 14 张**，40K 7（Imperial Bastion、Desert Wasteland、Death World Invasion、Ork Stronghold、Gallowdark、Imperial Shipyard、Perils of the Warp）+ AoS 7（The Great Parch、Under-Empire、The Twin-Tailed City、Bloodwind Spoil、Skrappa Spill、Gnarlwood、Necropolis）。
  - 单局核心时长 **25 分钟**（特殊关例外）。
- **可信度说明**：唯一给出完整 Boss 表与关卡表的来源，**单一来源**，未获官方确认。

### B5：社区 — GamingAlly「How to Get 5 Followers」
- URL：https://gamingally.net/warhammer-survivors-how-to-get-5-followers/
- 抓取日期：2026-11-11
- 关键内容：跟随者进入升级池的条件是**已解锁 ≥5 名角色且各存活 5 分钟**；升级选项里武器旁有头像即代表会召唤该角色。**Lasgun → Trooper Bartosz Kozlowski**（6 级时小队共 4 人）、**Shield of Faith → Sister Superior Amalia Novena**；**Battle Cannon / Ardent Blade / Power Klaw / Mechanical Bite** 必定带操作者。凑满 5 人完成挑战解锁 **Figure Case**（死亡后重新部署，两个升级档各加一次复活，且是进化 Battle Cannon 的前置）。

### B6：社区 — ToGame「Warhammer Survivors」
- URL：https://togame.io/b/warhammer-survivors/
- 抓取日期：2026-11-11
- 关键内容：被动分四类（rate of fire / area / damage / movement）；进化 = 武器满级 + 配对被动，例 **Fidelis（Morvenn Vahl 的 Heavy Bolter）→ Purgator Mirabilis**；劝退「六把半成品武器」，主张 2–3 把主武器先做透；关卡从 Aqshy ashen plains 到 abandoned Space Hulk；敌人阵营 Tyranids、Skaven、Orks、Gloomspite Gitz、Blades of Khorne、Death Guard；Extremis Boss 收尾。
- **可信度说明**：未给固定武器槽位数量，未覆盖宝箱/金币/跟随者。

### B7：社区 — 网易号「战锤幸存者武器进化怎么解锁？21把加15把」
- URL：https://www.163.com/dy/article/LBDK3CR105561FY2.html
- 抓取日期：2026-11-11
- 关键内容：**40K 21 条进化 + Age of Sigmar 15 条 = 36 条**；机制为「武器 + 特定被动组合解锁更强版本」；前置是多解锁角色（武器随角色开放）、解锁对应被动、优先升武器。**未给逐条公式**。
- **可信度说明**：只提供计数，无逐条表；与 B2 的 AoS 6 条冲突（见 §4）。

### C1：媒体 — Gaming Route「Release Date: Nov 10 Times, Game Pass, Demo」
- URL：https://gamingroute.com/warhammer-survivors-release-date/
- 抓取日期：2026-11-11（文章更新于 2026-11-10）
- 关键内容：解锁约 **10:00 UTC**（2:00 AM PT / 5:00 AM ET / 10:00 AM London）；$7.99，首发 −10% = $7.19（至 11 月 17 日）；Game Pass Ultimate / PC Game Pass 首发；demo 自 **2026-05-21** 起提供、存档不继承。
- **冲突**：文中称「No PS5 or Nintendo Switch version has been announced」，与 A2a / A3 / A7 / A8 全部冲突 → **以官方为准**，C1 只取「解锁时刻」这一条。

---

## 3. 页面级来源映射（每页 ≥2 源，≥1 官方）

### 3.1 warhammer-survivors-beginner-guide

#### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 支撑事实：角色有独立起始武器/属性；武器 + power-ups 可进化；金币是局外成长货币；paint pots 解锁形态与秘密；passives / power-ups / collectables 的存在。

#### 来源 2：A — A2c Feature Focus: Squad System
- 抓取日期：2026-11-11（公告日期 2026-10-21）
- 支撑事实：关键词系统与跟随者规则（不受伤、不捡道具）——新手必须知道的「拿不起的武器不是废牌」。

#### 来源 3：B — B6 ToGame
- 抓取日期：2026-11-11
- 支撑事实：被动四分类；先做透 2–3 把武器而不是摊六把；进化需要配对被动。

#### 来源 4：B — B5 GamingAlly
- 抓取日期：2026-11-11
- 支撑事实：跟随者解锁门槛（≥5 角色 + 各存活 5 分钟）、Lasgun/Shield of Faith 的召人规则。

> 覆盖判断：4 源、2 官方，够写 1,500 词。**缺口**：官方无「前 2 小时」的节奏描述，走位/绕圈类建议来自 B6，正文需标 Community。

### 3.2 warhammer-survivors-characters

#### 来源 1：A — A1 Steam 商店页 / appdetails
- 抓取日期：2026-11-11
- 支撑事实：**40+ playable characters**；点名 Malum Caedo、Sebastian Yarrick、Neave Blacktalon；角色有独立起始武器与起始属性；两个宇宙。

#### 来源 2：A — A2f 官方公告（2026-10-15）
- 抓取日期：2026-11-11
- 支撑事实：再次确认 **40+ characters**，Caedo 同时出现在 Boltgun 2。

#### 来源 3：A — A5 Warhammer Community（2026-04-09）
- 抓取日期：2026-11-11
- 支撑事实：40K 侧 Calgar / Fo'Baran / Pask（Leman Russ）/ Yarrick；AoS 侧 Neave / Gotrek / Sharynn。

#### 来源 4：A — A4 Warhammer Community（公布期）
- 抓取日期：2026-11-11
- 支撑事实：Kozlowski、Brother Luca、Sharynn 的定位（Stormcast Vanquisher / celestial greatsword）；官方称公布名单只是 "a fraction"。

#### 来源 5：B — B1 SmartCDKeys
- 抓取日期：2026-11-11
- 支撑事实：32 人逐条名单与解锁方式（作为「已知名单」，**不得写成完整名单**）。

> 覆盖判断：5 源、4 官方。**风险**：官方只给 40+ 与零星名字，B1 只有 32 条 → 正文写「截至抓取日可核实的 X 名」，其余标 `[Unconfirmed]`，MUST NOT 凑满 40。

### 3.3 warhammer-survivors-unlock-guide

#### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 支撑事实：金币用于局外成长（future runs）；**paint pots 解锁新角色形态与秘密**。

#### 来源 2：B — B1 SmartCDKeys
- 抓取日期：2026-11-11
- 支撑事实：解锁方式五类（默认 / 金币 200·400 / 挑战 10 条 / 颜料罐 6 条 / 救援 10 条）与具体条件、关卡方位。

#### 来源 3：B — B5 GamingAlly
- 抓取日期：2026-11-11
- 支撑事实：Figure Case 由 5 跟随者挑战解锁，且是 Battle Cannon 进化的前置 —— 说明「解锁」与「构筑」互相咬合。

> 覆盖判断：3 源、1 官方，够写 1,500 词。**缺口**：官方未公布逐角色解锁表，B1 是唯一完整表 → 每条写「社区整理」。

### 3.4 warhammer-survivors-weapon-evolutions

#### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 支撑事实：武器可与 power-ups 组合并 **evolve** 成更强形态；75+ 武器；点名 Boltgun / Astartes Chainsword / Whirlwind Axes。

#### 来源 2：A — A7 官方新闻稿（2026-10-06）
- 抓取日期：2026-11-11
- 支撑事实：官方把 **Orbital Bombardment** 作为武器名举例 —— 与社区表中的「Whirlwind Battery + Liquid Green Stuff → Orbital Bombardment」对得上，可作进化系统存在的官方锚点。

#### 来源 3：B — B2 Critical Hits
- 抓取日期：2026-11-11
- 支撑事实：40K 21 条逐条公式（角色/基础武器/被动/结果）。

#### 来源 4：B — B3 How To Video Game
- 抓取日期：2026-11-11
- 支撑事实：进化三步（满级 + 被动 + 宝箱）；demo 11 条不同配方；部分进化新增武器/跟随者而非替换。

#### 来源 5：B — B7 网易号
- 抓取日期：2026-11-11
- 支撑事实：40K 21 + AoS 15 = 36 的计数口径（与 B2 的 AoS 6 冲突，见 §4）。

> 覆盖判断：5 源、2 官方，够写 1,600 词。**纪律**：AoS 条数写「社区口径 6–15 条，未定论」；逐条表只列 B2/B3 明确给出的公式；通用配方（Nuln Oil、D6 Dice、Storm Eagle Rocket）单独标注。

### 3.5 warhammer-survivors-followers-squad

#### 来源 1：A — A2c 官方 Feature Focus: Squad System（2026-10-21）
- 抓取日期：2026-11-11
- 支撑事实：关键词系统；角色用不了的武器由 follower 代为使用；**跟随者不受伤、不能捡道具**；可多个跟随者；官方例子 Bastian Carthalos + Lorai、The Castellan + Trooper Kozlowski。

#### 来源 2：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 支撑事实：passives/power-ups 体系；角色独立起始武器 —— 解释为什么不同角色能/不能拿某类武器。

#### 来源 3：B — B5 GamingAlly
- 抓取日期：2026-11-11
- 支撑事实：跟随者入池门槛；Lasgun 6 级共 4 人；Shield of Faith 召 Amalia；四种武器必带操作者；5 人挑战与 Figure Case。

> 覆盖判断：3 源、2 官方，够写 1,300 词。**注**：A2c 只说「可多个跟随者」，**未给上限**；「5 人」是 B5 的挑战设计，不是官方上限。

### 3.6 warhammer-survivors-bosses

#### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 支撑事实：Boss 点名 **Great Unclean One、Ghazghkull Thraka、Vizzik Skour**；存在 **Extremis Bosses**；每张图有独立敌人阵营。

#### 来源 2：A — A5 Warhammer Community（2026-04-09）
- 抓取日期：2026-11-11
- 支撑事实：**Ghazghkull Mag Uruk Thraka** 是 Extremis Boss；Ork 单位表（Grots/Boyz/Warbikers/Bomb Squigs/Lootas/Big Mek）。

#### 来源 3：A — A7 官方新闻稿
- 抓取日期：2026-11-11
- 支撑事实：敌人含 **Norn Emissary**；Extremis Bosses 存在。

#### 来源 4：B — B4 Tpose Gaming
- 抓取日期：2026-11-11
- 支撑事实：6 个 Extremis 的刷新时间（25 分钟）、出现关卡、克制武器；Mortarion / Nagash 特殊关；7 个普通 Boss；14 张关卡名单。

> 覆盖判断：4 源、3 官方，够写 1,600 词。**纪律**：官方只确认 4 个 Boss 名与「Extremis」概念；**刷新时间、关卡对应、克制武器全部来自 B4 单一来源**，正文必须标 Community / `[Unconfirmed]`。

### 3.7 warhammer-survivors-demo

#### 来源 1：A — A2d 官方公告（2026-10-19）
- 抓取日期：2026-11-11
- 支撑事实：新 demo 自 **2026-10-06** 上线；旧 demo 190,000+ 玩家、过半 >1 小时；新 demo 6 名角色（Caedo、Blacktalon、Kozlowski、Legend of Catachan、Ulgromthier、Lyssa Revenya）；跨宇宙 meta-progression。

#### 来源 2：A — A3 Auroch 博客（2026-10-06）
- 抓取日期：2026-11-11
- 支撑事实：两名新冠军 + 新武器/能力；**旧 demo 进度不继承到新 demo，demo 进度也不进正式版**。

#### 来源 3：A — A7 官方新闻稿（2026-10-06）
- 抓取日期：2026-11-11
- 支撑事实：demo 在 **Steam 与 Xbox (PC)** 上线。

#### 来源 4：A — A1/A9 Steam 页面
- 抓取日期：2026-11-11
- 支撑事实：截至抓取日商店页仍有 **Download Warhammer Survivors Demo** 入口（demo appid 4499200，打开跳回本体页）。

#### 来源 5：C — C1 Gaming Route
- 抓取日期：2026-11-11
- 支撑事实：首版 demo 自 **2026-05-21** 起提供（补充时间线，非官方）。

> 覆盖判断：5 源、4 官方，够写 1,300 词。**纪律**：「demo 是否永久保留」官方未承诺，写「截至 2026-11-11 仍可下载」。

### 3.8 warhammer-survivors-release-date-platforms

#### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 支撑事实：发售 10 Nov 2026；Windows；最低配置；13 种语言；国区价格 ¥33（−10% = ¥29.70）；Steam 功能仅 Single-player。

#### 来源 2：A — A2a Global Release Information（2026-11-09）
- 抓取日期：2026-11-11
- 支撑事实：解锁时刻 10am GMT / 11am CET / 2am PST / 5am EST；£6.39 / $7.99 / €7.49；平台 PC(Steam+GOG)、Switch 1&2、PS5、Xbox Series X|S、iOS、Android；500,000 愿望单。

#### 来源 3：A — A2e 官方公告（2026-10-16）
- 抓取日期：2026-11-11
- 支撑事实：**Steam Deck verified**。

#### 来源 4：A — A7 / A8 官方新闻稿
- 抓取日期：2026-11-11
- 支撑事实：**Xbox Game Pass 首发**；首周折扣后价格 $7.19 / £5.75 / €6.74；平台清单与 A2a 一致。

#### 来源 5：C — C1 Gaming Route
- 抓取日期：2026-11-11
- 支撑事实：解锁约 10:00 UTC（与 A2a 的 10am GMT 一致，可作交叉验证）。
- **冲突说明**：C1 称 PS5/Switch 未公布 → 与 A2a/A3/A7/A8 冲突，**以官方为准**，C1 只用于解锁时刻。

> 覆盖判断：5 源、4 官方，够写 1,400 词。

---

## 4. 冲突与未定论（写正文前必须回看）

| 项 | 说法 A | 说法 B | 处理 |
|---|---|---|---|
| 发行商 | Steam/appdetails、A7、A8：**Auroch Digital 开发兼发行** | 任务书写「Games Workshop 发行」；A4/A6 表述为 "in partnership with Warhammer" | **以 Steam + 新闻稿为准**：发行商 = Auroch Digital；Games Workshop 是 IP 授权方（Warhammer 品牌方）。正文不得写 "published by Games Workshop" |
| 关卡数量 | 官方：只说 "multiple modes and stages"，**无数字** | B4：14 张（40K 7 + AoS 7）；另有 Hobby Table 关卡仅见于搜索摘要、无直读来源 | **`[Unconfirmed]`**：写「社区统计 14 张，官方未公布总数」，MUST NOT 写 15+ |
| AoS 进化条数 | B2：6 条（逐条可读） | B7：15 条（仅计数）；搜索摘要引 Destructoid/GameRant 为 15；任务书的 18 无来源 | **未定论**：写「40K 21 条（两源一致）；AoS 6–15 条，未定论」，逐条表只用 B2/B3 可读条目 |
| 角色总数 | 官方：40+ | B1：32 名逐条 | 写「官方 40+，截至抓取日可核实 32 名」，**不凑数** |
| 平台 | 官方四处一致：PC/PS5/Xbox/Switch 1+2/iOS/Android | C1：PS5 与 Switch 未公布 | **以官方为准**，C1 记冲突 |
| 联机 | Steam categories 仅 Single-player；全部官方公告未提 co-op | 词库有 3 条联机词 | 写「首发为单人；官方未宣布联机」，不做联机页；若官方后续公布再改 |
| 「15+ 关卡」 | 任务书要求核实 | 无任何官方或可直读来源给出 15+ | **不可判定**，MUST NOT 写进正文当事实 |

## 5. 「不可判定」清单（正文不得当事实写）

1. **关卡总数与关卡解锁顺序** —— 官方未公布；B4 的 14 张为单一社区来源。
2. **Age of Sigmar 进化总条数** —— 6 / 15 / 18 三种说法，未定论。
3. **完整 40+ 角色名单** —— 官方只给 40+ 与十来个名字；B1 只到 32。
4. **每局武器槽上限** —— 中文攻略常说 6 把，B6 未给数字，官方未提 → `[Unconfirmed]`。
5. **Hobby Table 关卡是否存在** —— 仅搜索摘要提及，无直读来源。
6. **demo 的长期可用性** —— 官方未承诺保留，只能写「截至 2026-11-11 可下载」。
7. **各平台是否同日上线** —— 官方公告写同日，但未给各平台具体解锁时刻（只有 PC 端时刻）。
8. **联机 / co-op** —— 官方从未提及；absence 不等于永久没有，写「首发无」而非「永远没有」。
9. **销量 / 在线人数** —— 官方只给愿望单与 demo 玩家数，未给销量；MUST NOT 估算。
10. **评分聚合（Metacritic 等）** —— 未直读，只有搜索摘要；如需引用必须重新抓取并标日期。
