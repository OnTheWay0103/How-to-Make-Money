# MUD AND BLOOD — 素材源（Sources）

> 抓取日期：**2026-12-23**（全部来源均为当日抓取/复核；Steam RSS 的 "Generated on" 为 2026-12-22 12:41 -0800）。
> 源编号：**O1–O5 官方（A 级）**；**B1–B5 社区 / 媒体（B/C 级，需要与官方交叉或标 `Community`）**。
> 写作口径：Steam 版本（appid 1391530，1.0，2026-12-21）事实以 O 级为准；旧 Flash 系列（MnB / MnB2 / MnB3 / Recon）细节只在官方公告明确提到时引用（Recon、MnB2 的 Remembrance 丝带、MnB1 为 WWI 游戏），其余社区说法标 `[Community]`。

---

## 官方源汇总（A 级）

### O1：Steam appdetails API — https://store.steampowered.com/api/appdetails?appids=1391530&l=english&cc=us
- 抓取日期：2026-12-23
- 关键内容（原样字段）：
  - `name` "Mud and Blood"；`steam_appid` 1391530；`type` "game"；`is_free` false；`coming_soon` false。
  - `developers` ["urbgames"]；`publishers` ["urbgames"]；`website` http://mudandblood.net/new/ 。
  - `release_date` {"coming_soon": false, "date": "Dec 21, 2026"}。
  - `genres`：Action、Adventure、Strategy。`categories`：Single-player、Family Sharing。
  - `price_overview`：USD initial 1299、final 1299、discount_percent 0 → **$12.99**。
  - `platforms`：windows true、mac false、linux false。`supported_languages`：English（带 full audio support 星号）。
  - `recommendations.total` **875**；`achievements.total` **16**；`demos` [{"appid": 1726680}]；`dlc` null；screenshots 13；movies 1。
  - `pc_requirements.minimum`：Windows 7；i5 series or equivalent；1 GB RAM；700 GeForce series or equivalent；DirectX 10；1 GB available space；any sound card；16:9 required for full screen。
  - `pc_requirements.recommended`：win10；i7 series or equivalent；2 GB RAM；900/10x GeForce series；DirectX 10；1 GB storage；any sound card；1080p, 16:9 recommended。
  - `short_description`："Mud and Blood, the cult classic flash real time strategy game, returns with its signature take on infantry tactics. Command a small squad through brutal battles against unfair odds. This is combat. Experience the chaos and unceremonious violence of modern war, where every decision counts."
  - 商店页 Key Features（原文标题）：Unforgiving Tactical Gameplay（No hand-holding, no second chances）；Procedural Battlefields（Each battlefield is procedurally generated）；Unrelenting Realism（Soldiers panic, weapons jam, and death is swift）；Trench Mode（large-scale trench warfare with simplified controls but heightened intensity. Build defenses, lead assaults）；Dynamic Campaign（Start at D-Day and lead your squad across Europe, facing an increasingly skilled enemy）；Deck-Building Mechanics（Collect and deploy unique unit cards, from French Resistance fighters to Airborne Troops）；Historical Accuracy Meets Chaos（realistic vehicle call signs to historically inspired enemy tactics）；Buildable Defenses（trenches, bunkers, pillboxes, and more）；Rewarding Progression（Earn campaign stars and ribbons; soldiers grow from green recruits to hardened veterans）；A Community-Driven Legacy（Built over 16 years with community input）；Brutal AI Opponents（German forces, from Fallschirmjägers to SS troops）；Festive Events and Surprises（Seasonal events like the Xmas special）。
  - About 段：Mud and Blood 主要在阿富汗 Kandahar 与 Panjway 之间的前哨创作，最初是 urb 在任务间隙用旧笔记本做的 Flash 游戏；16 年 cult classic；"Dwarf Fortress of combat"；"challenge, not comfort"；"war is not heroic. It's messy, unpredictable, and brutal"。

### O2：Steam 商店页 HTML — https://store.steampowered.com/app/1391530/ （l=english, cc=us）
- 抓取日期：2026-12-23
- 关键内容：
  - 评测：**"86% of the 875 user reviews for this game are positive"** → **Very Positive**。
  - 页内标签：Action RTS、Real Time Tactics、Difficult、Sandbox、RTS、Strategy、Top-Down、World War II、Procedural Generation、Action、Tactical、Military、Hand-drawn、Singleplayer、Class-Based、Gore、Indie、Replay Value、Adventure、2D。
  - 页内 "Developer: urbgames" / "Publisher: urbgames" / "Franchise: Mud and Blood"；**Release Date: Dec 21, 2026**；**Early Access Release Date: Nov 30, 2021**。
  - 无 Early Access 提示（已出 EA）；无折扣显示。

### O3：Steam News RSS（全量 10 条，2023-10-22 → 2026-12-22）— https://store.steampowered.com/feeds/news/app/1391530/?cc=US&l=english
- 抓取日期：2026-12-23
- 条目与要点（标题 / 链接）：
  1. **Mud (Mod) and Blood 1.0**（Tue, 22 Dec 2026 03:03:17 UTC）— https://store.steampowered.com/news/app/1391530/view/448834719639930567
     - 出 EA；新 UI；主菜单可直接进入 **Campaign / Classic / Mazocore / Trench**；顶部地图跟随小队到 Berlin，显示进度领先/落后 schedule。
     - Briefings 重做：Campaign 可看 intel 并花 promotion credits；Classic 可看当前 event 与奖励；Career 可看差多少丝带。
     - Classic Stats：**Career → Classic Stats → Waves per Game**；六个 tab；Service Totals 把上一战与生涯总和并排；图表记录最近 **100** 场；显示每波 TP、德军数量、每点 TP 击杀数、最常用部队；旧生涯数据延续；Trench 单独记分；可从 Classic 菜单或 debrief 的 Battle Records 进入。
     - Omaha 入场重做（旁边登陆艇被直接命中时士兵低头、耳鸣）。
     - **Letters Home**：Campaign 阵亡士兵可由指挥官写信给家属；debrief 或 **Career → Memorial → 点十字**查看；军医的信可提到他救过、仍在队里的士兵；官方示例（Cooper 被 MG42 击倒、P. Morris 在其旁还击；Baker 在战壕失血而死，Morris 在旁；两次巡逻后 Morris 被德军狙击手击杀，信里记住了两人）。
     - **Mazocore**：6 人；Hardcore D-Day；**400+ 英里**到德国（约 **85 英里连续战斗**）；第一张地图结束没有 debriefing；每个 sector **3 个隐藏 battle conditions**（捡情报纸或听无线电兵）；完整昼夜循环 **32 分钟**；**rain 让武器更常卡壳、snow 让士气恢复更慢**；**Take Charge**（车线旁的命令，缺人时对附近盟军士兵使用，他归你直到本局结束；可收编 Ostruppen defector）；**一个人也能通关**；若 5 人在终点、第 6 人伤在后方，要回去救；独立存档，战斗中每 **90 秒**自动存档；Shift + A/D 或方向键平移快 3 倍；reload 缺起始 perk 的新兵会补一个。
     - **Trench**：每周五中午（local time）换德军指挥官；通过侦察其单位/防御/支援呼叫拼出他的 **12 张卡**；点头像看已学到的；**F5** 在 Trench HQ 战前重掷指挥官并显示完整卡组。
     - **Bruno**：卡组里有 **Panther，15 TP**；还要付无线电兵和他呼叫支援的费用；压制无线电兵则呼叫等待；在呼叫发出前杀掉他 → Bruno 损失已花的 TP。
     - **M7 Priest**（15 TP）：Classic 中右键切换 direct/indirect fire；有远方目视目标时发射 **105 mm** 炮弹；德军有 counter-battery fire；也可作 Campaign command、Mazocore field pickup、Trench vehicle card。
     - **Magdeburg Corridor**：Campaign **maps 300–319**；成排房屋、铁路线、林带；窗口注意 Volkssturm，林线注意 StuGs。
     - **German Pionier**：黑盔卷袖；挖战壕、修车快 2 倍、捡丢弃的 Panzerfaust；Campaign 中若他退入烟里并听见棘轮声，先派 sapper。
     - 德军狙击手 **25%** 概率携带 **scoped G43**（10 发半自动），可地上捡或在德军武器箱找到。
     - Campaign 与 Mazocore 中德军步兵 reload 时更会用掩体；注意留在后面的机枪手。
     - **Squad Files** 每人追踪 **22 stats**（含 rescues、panics、time pinned）；修正了 mileage。
     - Campaign briefing：**Westpointer** 重掷你三选一的 promotion offers；**Tactical Advantage** 在首次尝试前重掷 battle conditions。
     - Campaign/Mazocore：**Hold Alt** 规划移动，松开后一起执行；Mazocore Shift 平移三倍。
     - Classic 与 Rush：每个在 **Defensive Position** 的 combat-ready 同伴给 **+1 aim**；**Hold Fast** 翻倍；上限 **+6**。
     - 自动迫击炮每轮前重新确认 sighting；Bazooka 队在开火前再检查挡路车辆；Toolbox 修理 **4 秒**。
     - Classic 与 Rush 中德军会向堆放补给扔手雷；爆炸可毁散落装备、掉落武器、未开封补给箱 → 分散放置。
     - **Counterattack Commendation**：造 Tobruk 并装 R35 炮塔 → 故意让德军缴获并使用 → 用 commando 夺回并在 **3 波内**用它杀一名德军。
     - Trench：拿下 **Trench 5** 后按右侧 **Break Through** 箭头；**先让 10 人越过敌军线的一方获胜**。
     - **Commander's Coins**：每战最多 **15**（快速占领、胜利、低损失、保持小规模）；输了保留 capture money，撤退则没收；**4 卡包 24 coins**（Supply）；每日 trade；战间 **Shift + 左键** 多余卡换每星 1 coin；赢 Trench 选奖励，输则失去 1 张装备卡；备用卡放 **Card Book** 安全。
     - **Classic 与 Trench 共用一个 suspended battle slot**：先打完 Classic 再开 Trench。
     - 坦克炮塔转向走短路；Sherman、Stuart、Churchill、M10 重画；炮组抛壳；**F2** Campaign Training（fire and movement、cover、casualty rescue）；**F9** 显示掩体与视线；**I** 查看选中士兵；**Esc/Space** 打开 Options（音频/显示/控制在四模式通用）；修大战场存档并加备份。
     - Mods：**14 个社区 mod** 在 QuarterMaster 目录（撰写时）；Gamiseus 的 **QuarterMaster** 免费 mod 管理器；Windows：Mods → Get QuarterMaster → 安装 → Mods → Browse → Installed 勾选 → 关游戏 → QuarterMaster 里 Launch；可每套配置独立存档并回 vanilla；**mod 运行关闭 Steam 成就与排行榜提交**；modding wiki 可改武器、美术、音效、battle conditions、波次、载具、阵营、菜单与任务目标。
     - 点名 mod：cheeki 的 **Recon**（4 Rangers、越南、**18 mission types**、持久战役；Ranger 可查看足迹）；HappiCroco 的 **German Side**（玩德军打 Classic）；Gamiseus 的 **Squad Tactics**；**Seasonal Events**；**TURBO**；Bunny's **Allied Assault**；**Modular Soldiers**；**Nono Lens**；**HappiCroco's Fixes**；**PerfKit**；**SaveGuard**；**HappiCroco 3-player co-op**（12 人 3 艇；**18-sector co-op Campaign** Omaha→Elbe；每人 6 人名册选 4；Classic co-op 守雷达，放 10 人过线即败；可移交 gunner；Multiplayer → Host a Lobby；co-op 生涯独立）。
  2. **Mud and Blood: Moongrave update!!**（2025-10-30）— https://store.steampowered.com/news/app/1391530/view/667221877701214215
     - Campaign 敌军 AI 按德军条令重写（SS 更激进、Luftwaffe 更偏防守等 subgroup mutators；reload 时躲树后）；Moongrave (Halloween) 丝带；下一个 **Remembrance Day**：特殊事件打到 **wave 100** 得 Remembrance ribbon，效果与 **MnB2** 相同；Johnson LMG 超稀有可拾取步枪；Land Mattresses、Bofors 使用历史呼号；Discipline ribbon 修复；Xmas/events 自动开关。
  3. **Summer Sale Patch**（2025-06-29）— https://store.steampowered.com/news/app/1391530/view/524221084670624469
     - Sarge Call Check；Fuel Hit 清理；Intel Drop Fix；Staff Car Auto-Spot；Bridge AI/刷新；MP41；**Hardcore D-Day 不再默认**；**新 Directives ×7**（Classic 打到 **wave 50** 解锁 combat directives，一次性 power-ups）；Officer XP Fix；Hold Fast 图标；Group AI 调整等。
  4. **Mud and Blood DDay patch**（2025-06-07）— https://store.steampowered.com/news/app/1391530/view/524219173974313382
     - Classic **Directives**：受 Trench Mode 启发的 one-time-use power-ups；**每 50 波**奖励；随机稀有度；可存可用；可叠加（提到 Guerrilla Warfare ribbon）；当前两类 **TP Surge** 与 **Mass Resolve**，各 **5 档**；wave 100 二选一、wave 150 三选一，以此类推。
     - 新敌人 **Feldgendarmerie**（战地宪兵，略高血量，靠近道路可改道交通，常持 MP41，红臂章绿雨衣）；**Puma Sd.Kfz. 234/2**（50mm KwK 39，载 Jägers 小队，接敌后下车）；**Volkssturm** 新 AI（轻步兵分队、钻缺口、快速撤退试探）。
     - 新地图资产 **Manor**（敌军据点：staff officers、Feldgendarmerie、精锐；MG、诡雷、车辆巡逻；清空后是装备箱金矿；Campaign 中以新 BC **Vultures Nest** 生成）。
     - **Bridges**：Classic 出现，Campaign 在 **A Bridge Too Far** 条件下出现；可破坏、掩体极少；该 BC 目标：冲到桥边解围被围空降兵，空降兵全灭或德军炸桥则失败。
  5. **The Mud and Blood Demo has been updated**（2025-01-10）— https://store.steampowered.com/news/app/1391530/view/532086714388185696
     - Demo 为 **0.4.8a**；Demo 新敌人 Volksgrenadiers、Luftwaffe Infantry、Officers；Trench Mode 重做；载具机制大改；新档曾默认 Hardcore D-Day（后被 2025-06-29 移除）；Scrounger command ability 持续一个任务每稀有度档；Siegfried ribbon 修复；FJs 在 Trench 后期可落到任意战壕。
  6. **Mud and Blood 0.4.8 - Silent Night, Violent Night**（2024-12-20）— https://store.steampowered.com/news/app/1391530/view/524204130710848041
     - Trench Mode 物品成本变化；**17 张新 Trench 卡**；Trench 1 中 panicking troops 可召回；历史车辆呼号；工坊屋顶挡 airburst 但双倍火伤与眩晕；**Xmas Special Event**；Trench 军医 **每 tick 治疗 5 HP**，成功治疗掷骰依经验；29th Trench Buff；Classic ribbons 在 game over 显示正常；Keener 成就 80% 判定修正。
  7. **Mud and Blood - Trench Mode update**（2024-10-13）— https://store.steampowered.com/news/app/1391530/view/4547038257923210411
     - Trench 加入全部 Classic 载具卡、Anti-Tank Rifle 与 Bazooka 卡；bazooka 刷屏计时器；降低德军火炮；小口径可伤车辆组件/缓慢伤坦克；军医治疗；**.50 cal**、artillery cards、**Bofors** 进 Trench 卡；降低德军战斗技能；修复无限 crewman 等。
  8. **Mud and Blood "No Mercy" mega patch**（2024-10-06，Version 0.4.7）— https://store.steampowered.com/news/app/1391530/view/4704663339706379630
     - Classic：**Ctrl + 1–6** 编组（类似 Warcraft）；Commandos 自带 frag；新防御工事 **Tobruk Cannons**、**Pillboxes**，可由 **Naval Guns** 强化；Shellscrapes 更易放置/射程增加；**Defensive Position 5 TP**（需带铲工程师）给内部士兵大量 buff。
     - **Trench Mode** 为 Classic 的 advanced 版本：独立 ranks/机制；每局面对预定德军指挥官；大图、较少微操；敌方指挥官同样获得 TP 买单位/呼叫支援；灵感来自 1917、Stickman Trench、Mud and Blood 1（WWI）。
     - 玩法：大规模部队在战壕间移动直到取胜并赢新单位；简化操作强调策略与时机。
     - 卡牌：单位以卡牌形式、不同稀有度；法国部队最常见；空降兵最强最稀有；步兵与载具。
     - **Anti-Tank Rifles**：Allies Boys Rifle / Axis PZB39；**10 发**打完丢弃；**20%** 弹药带 gas；Boys 爆裂更大可破掩体；PZB39 射程佳但伤害低。
     - 新手雷：**Blenkorper** gas grenade；**German Anti-Tank Bundle Grenade**。
     - 载具：最多 **12 个组件**可损；tank crew panic 会弃车。
     - 物品在 600 像素（半屏）内有士兵就不会消失。
  9. **Mud and Blood Holidays patch is out !!**（2023-12-23）— https://store.steampowered.com/news/app/1391530/view/3891737610810874975
     - 圣诞老人出现，gib Santa 得特殊 ribbon（提高最大 Tactical Point 上限）。
     - **Trench Combat Mode for Classic**：前线战壕指挥官；通常 6 人规则让位，部署更多；敌军波次不给 TP；撤到下一战壕得 **20 TP**，最多重复 **5 次**；没有特定丝带时 TP 上限 **20**；撤得越远德军越凶。
     - **Rush mode**：Classic 第一次晋升后解锁；波间隔大幅缩短；敌人速度与我方一致；自带 AI（用掩体、集结点重组、整体推进、隐蔽包抄、互相掩护）。
     - **Churchill** 加入。
  10. **0.4.5, a little bit of polishing**（2023-10-22）— https://store.steampowered.com/news/app/1391530/view/3704832514260921129
     - Campaign 士兵头像加 **morale bar**；Guerrilla Warfare ribbon 修复；allied howitzers 在 Battle of the Titans BC 离场修复；roofless ruins 提供 **41% cover**；带 toolbox 士兵可剪铁丝网；frangible ammo 流血 5 + (weapon.damage/10) 秒；等。

### O4：Steam 成就页 — https://steamcommunity.com/stats/1391530/achievements
- 抓取日期：2026-12-23（经 WebFetch）
- 关键内容：**16 个成就（15 可见 + 1 隐藏）**，7 个稀有。全部名称/描述/全球解锁率：
  - Beach Day — "Finish the beach map in campaign mode." — 69.1%
  - Classic Novice — "Get through 10 games of 25 waves or more in classic mode" — 33.7%
  - Campaign Novice — "Finish 5 patrols in campaign with at least 5 men" — 27.4%
  - It's in the game — "Make an enemy bleed in a puddle of mud" — 23.7%
  - Classic Veteran — "Get through 25 games of 25 waves or more in classic mode" — 19.0%
  - Kitchen Sink — "Have the Germans throw the kitchen sink at you (3 or more different smoke colors)." — 17.7%
  - Counter Sniper Kill — "Have a sniper kill another sniper at a distance greater than one screen" — 17.6%
  - Officer Club — "Reach wave 100 in classic like it is 2008" — 16.3%
  - Campaign Veteran — "Finish 25 patrols in campaign with at least 5 men" — 13.3%
  - Campaign Master — "Finish 100 patrols in campaign with at least 5 men" — 5.1%
  - Le Marquis — "Get a frenchy to 100 xp" — 4.6%
  - Classic Master — "Get through 100 games of 25 waves or more in classic mode" — 4.2%
  - Keener — "Finish a campaign map with all A grades" — 3.7%
  - Victory Day — "Beat the campaign on schedule" — 2.2%
  - Chunky Salsa — "Gib three or more living enemies with a single frag, faust or rifle grenade." — 0.1%
  - 隐藏成就（页面未显示名称/条件）→ 社区源 B1 标为 **"Airborne Challenge"**，条件 "Finish a campaign map with 6 commandos in strictly under 10 minutes"，全球 0.6% ｜ **`[Community]`**

### O5：Steam 商店页 FAQ / 页面信息（同 O2）与 Steam 社区公告
- 抓取日期：2026-12-23
- 关键内容：Franchise "Mud and Blood"；官方站点 http://mudandblood.net/new/ （2026-12-23 访问 `/new/` 返回平台 404 "Page Not Found"，主域仍有 Mud and Blood 品牌页；**不要引用具体站内页面内容**）；support_info URL 同上；无官网攻略文档。

---

## 社区 / 媒体源（B / C 级）

### B1：WarpNav — "Mud and Blood 1.0 开荒：四大模式、阵型与全 16 成就" — https://warpnav.com/mud-and-blood-guide
- 抓取日期：2026-12-23
- 关键内容：
  - Steam AppID 1391530；developer urbgames；**1.0 出 EA 2026-12-21**（1.0 notes 北京时间 2026-12-22）；价格 **¥43.00**；Windows 安装 **1 GB**；**English only**。
  - 推荐顺序：**Classic → Campaign → Trench → Mazocore**（Mazocore 最后，熟悉敌军与保老兵后再玩）。
  - 操作：**F2** Campaign Training（cover movement、casualty rescue）；**F9** 查掩体与视线；选中后 **I** 看详情；**Alt** 规划分头移动；Mazocore **Shift** 平移。
  - 角色：Gunner 压制+守地堡；Mortar/grenade 放有射界的有掩体开阔位；Bazooka/AT 放侧翼看装甲来路；Sniper 外圈高视野掩体，点杀军官/狙击手；Medic 二线；Officer 靠近部队；Signaller 呼叫场外支援（注意炮兵散布）；Frenchy 法国抵抗组织卡；**Westpointer** 重掷晋升/能力（抗坏随机）。
  - 战术：掩体 vs 隐蔽（树不是防弹墙；不要把 5–6 人堆一个战壕）；压制取胜（Gunner/SMG 先钉住，再狙击/反坦/炮兵收尾）；地堡不塞满，MG 地堡做锚点、侧翼散开设铁丝网、留军医路线；士气（附近死亡与重压制会让老兵抗命）；TP 与老兵（0 XP 新兵顶替老兵战力陡降）。
  - 全 16 成就（含隐藏 **Airborne Challenge**，「Finish a campaign map with 6 commandos in strictly under 10 minutes」，0.6%），以及 **Chunky Salsa** 技巧（用铁丝网+压制聚敌后一发雷/铁拳/枪榴弹多杀）。
  - 页面注明数据来自 Steam appdetails、Steam news、Steam 成就统计/API、Steam 玩家讨论（2026-12-22 查）。

### B2：GameKee — 按键页 https://www.gamekee.com/mudandblood/666395.html 与 总述页 https://www.gamekee.com/mudandblood/644663.html
- 抓取日期：2026-12-23（按键页更新者 CHO1919，2025-06-15；总述页为系列/较早版本介绍，**标 `[Community]`**，Steam 1.0 未确认的细节不写成官方事实）
- 按键（中文页译）：A/D 左右平移（或方向键）；1–6 选士兵（再点移动，Campaign）；左键点选；**7 全选**（含载具）；**F9** 战术视野（掩体百分比/视野遮蔽）；**Tab** 显隐 UI（Classic 仅小地图）；**Alt+1–6 / Alt+左键** 延迟移动（松开 Alt 一起动）；**Backspace** 取消选择/行动（可取消通讯兵呼叫）；**Esc** 暂停（Classic 为 Space）；**H** 停止所有行动；**F3** 分辨率/无边框；**F4** 全屏/窗口。
- 总述：玩家指挥 **Company C, 116th Regiment, 29th Infantry Division**，从诺曼底到易北河 **330 天**，通常 6 人小队；Campaign 胜利 = 全体到达地图右侧，全灭 = 团灭，存活者撤回起点 = Retreat（保留小队，耗一天）；Classic 无尽波，放 10 名德军突破或全灭 = 失败，50+ 波算强。
- TP：Classic 核心资源，用于招募、升级武器/装备、建工事、呼叫无线电支援、叫载具。
- 兵种：Rookie（Springfield）、Light Infantry（移速 +10%、卡宾枪）、Heavy Infantry（半自动步枪、中远压制）、Officer（士气/凝聚，后期可叫装甲）、Medic（唯一无需道具救濒死；周期治疗）、Engineer（排雷/剪铁丝、bazooka/TNT/炸药/喷火）、Signalman（重电台、较慢、经验解锁支援）、Special Forces（SAS 训练的 29th、+20 HP、不恐慌）、Scout（双倍视野、探伏击、提升炮兵精度）、Sniper（最远射程）、Machine Gunner（全自动压制）、Sapper（工事/地雷）、Intelligence Officer（审俘/取情报）。
- 战术：fire and movement 交替掩护；无压制不包抄；遇强火力先赢对射；被压制的掩体敌人需近身才打得到；宽度展开；步枪对 SMG 拉距；MG 别留最后排；狙击+侦察搭配；迫击炮/炮兵散布；**约 3:1 兵力**攻点；载具优先打载具、步兵优先打步兵；道路危险；撤退合法；新兵逐步上阵；补给箱 20+ 永久强化物品；工兵/工兵可看雷；老兵勋章被击中消耗；喷火/手雷清据点。

### B3：iGAMEMag — "Mud and Blood 1.0: Price, New Modes and Letters Home"（2026-12-22，David Ware）— https://igamemag.com/en-gb/mud-and-blood-1-0-release/
- 抓取日期：2026-12-23
- 关键内容：1.0 **2026-12-21** 出 EA；PC（Steam）；价格 **£10.29 / $12.99 / €10.79**；solo dev **urb** / **urbgames**，近 20 年；AppID 1391530；俯视 WWII 小队游戏，指挥移动、挖壕、射击；Campaign 从诺曼底海滩到柏林；士兵获得经验、丝带、技能，死亡永久；模式 Campaign / Classic / Mazocore / Trench；**single-player by design**；Letters Home；Mazocore（6 人、Hardcore D-Day、400+ 英里/约 85 英里连续战斗、3 个隐藏战斗条件、32 分钟昼夜、雨卡壳/雪士气、Take Charge、1 人存活即胜、90 秒自动存档）；新菜单地图；Classic Stats 最近 100 场图；重做 Omaha 登陆（邻艇被直接命中）；Trench 每周五中午新德军指挥官，首位 **Bruno**（Panther）；M7 Priest 机动力炮；Magdeburg Corridor（Campaign maps 300–319）；新敌 German Pionier（挖壕、修车）；**无官方 co-op**，HappiCroco 做 3 人 co-op mod（18 区战役），需 free **QuarterMaster**，三人同版本；发布时 **14 个社区 mod**（含越南、德军阵营）；mod 禁用成就与排行榜；配置 Windows 7+、i5、1 GB RAM、GeForce 700、1 GB 存储。

### B4：Eikyuu Survival Hub — "Mud and Blood 1.0 Launch: Mazocore Mode, Classic Stats & Memorials [Guide]" — https://eikyuusurvivalhub.com/blog/mud-and-blood-1-0-launches-mazocore-classic
- 抓取日期：2026-12-23（站点对本机 WebFetch 返回 403 Cloudflare；仅搜索索引摘要可读，**只用于与 O3 官方 1.0 公告交叉印证，不单独作为新事实来源**）
- 搜索摘要与 O3 一致：四模式；Mazocore 400 英里/85 英里、32 分钟昼夜、雨/雪、Take Charge、伤员回头、90 秒自动存；Classic Stats 6 tab、最近 100 场；Trench 每周五指挥官、12 卡、F5 重掷；M7 Priest；Magdeburg 300–319。

### B5：Steam 讨论区（玩家内容，标 `Community`）
- 抓取日期：2026-12-23
- **"What is the current \"best\" strat for classic?"** — https://steamcommunity.com/app/1391530/discussions/0/592899068296974727
  - 共识：无统一 best；系统会硬克制强构筑；约 **wave 70** 后极不公平，高强度依赖 RNG（玩家 11mgc11 称 blitz 与 wave count/15000 公式有关，平均 77 波，70 波后 nasty blitz 概率大增 — 玩家说法，非官方）。
  - Ocho（#14）"R100 pretty often"：开局工程师；上/下路建 trench；**HQ tent 罩 4 riflemen + trench + engineer**，5 人全上 **Ranger training**；加 **Sarge** 到 6 人；precision artillery 打装甲；trench/HQ 上 **camo-net**；攒 **Churchill** 放前面吸火不挡视野；加 gunner 或 officer + 几个 Frenchies 当肉盾留在 HQ tent；对面建 **pillbox 上 naval gun**；把 Sarge 和多余兵塞进 trench/HQ（6 人在 HQ tent 最佳）；M10 放后方；Frenchies 放 Sarge 前面。
  - Indiana_Jones（#13）"100 waves pretty consistently"：林线位置 trench + HQ tent + cam-net，工程师 screen 在稍后；第二条林线 2 个 trench 同配置；**2–3 波伞兵**（带伞兵徽章 6 人而非 4 人）；派一队伞兵前压，把原来 5 个老兵轮换回后排；**halftrack** 快速增援；**4 个 .50 cal gunner** 分散（有时每 trench 1 个保 cam-net 覆盖，2 个在坑外凑 6 人）；后方 AT gun；1–2 个 Frenchies 捡反坦武器；开局名单 close protection、工程师、1–2 bazooka、gunner、medic、commando 或 rifleman；后期 4 个 medic（每 trench 1、后排 2）；低铁丝网+林线外铁丝网。
  - Hakari（#7）：100 后只靠 "broken mechanics"（刷补给箱 + 带 T20 的狙击手，可能 M10）；称多数载具不值，Churchill/Sherman 花 ~20 TP 浪费，空中支援除精准打击外无用。
  - Most_Triumphant（#9）：全员 Ranger，升级 gunner 武器，TP 花在治疗；载具太贵太慢。
  - Boar（#1/#5）：便宜单位似乎挨打更少；40mm 自动炮被射程压制；AT gun 射程好但伤害差。
  - PsychedelicBurger（#6）：约 wave 25 有 V1 blitz、约 wave 42 有 sniper blitz（signaler 死后没钱补）。
  - hunterrwilliamson（#12）：100+ 时 armored recce 会发现 cam net 下部队；配置多 trench + cam nets、HQ tent + 4 medics、TP 生成 tent + 6 Frenchies、mortars、minefield、mobile artillery。
  - Bellusci（OP）：花了昂贵配置（4 个 tier-3 步枪 + 枪榴弹狙击手，ENG/OFFICER/2 MEDS/SCOUT/COMMANDO，Ranger，3 trenches，M10，halftrack howitzer）约 wave 71 被 counter-artillery、3 辆坦克、2 辆半履带、掷弹兵、2 mobile AT 团灭。
- **"Could the troops not be so cowardly in trench mode?"** — https://steamcommunity.com/app/1391530/discussions/0/592904149587348690
  - 士气比数量重要；多放低质量兵无效；投更好士兵 + officers 提士气；OP 用法军只当炮灰、不超过部队 **1/10**；不要对刚退回来的兵反复下令冲锋；先集结在第一、第二战壕，再一起推或第一线先动、第二线稍后跟上（caligulasAquarium 被采纳答案），用 **3+ Greyhounds** 保持压力；OP 部队 Bazooka 1st + paras + 29th + 2 辆 Greyhound；德军士气同样脆；保持压力，别把炮灰混进主攻。
- **"Recovery from a Death Spiral"** — https://steamcommunity.com/app/1391530/discussions/0/592901506443920262/
  - St. Lo 卡关 20–29 次，65 损失；隐藏喷火兵团灭；掩体被打光。
  - 建议：**Scout + 1–2 个压制单位（gunner、SMG）** 是破屋最低配置（otterslide823）；单列交替跃进（leapfrog in single file，短跃、一人动）（Komrade Kody）；伤员后送（Mikut）；Plagued Volf 规则：伤员回起点或跟 medic 留在远后方 → 6 人里 2 人不能用、4 人前进；再伤 1 人 → 带 3 人撤退；没 medic 则伤 3 人撤；视界决定一切（AI 重写，旧 Flash 经验如开阔地造工事会送），藏在树篱、密林线、石头后——"Anything that can't SEE you can't shoot at you"，让敌人走进你的视线先开火；装甲等靠近再 bazooka 冒出；进攻方先进入敌方视线；H-Hour / A Bridge Too Far 较易因 82nd 伞兵主动冲吸引火力（Mikut）；重开战役/重掷 battle conditions（otterslide823 重置 40–50 次）；Hardcore D-Day 会有友军波 + 3 辆 Sherman 在几分钟内（Mikut — 玩家说法）；Training 模式可练 10 轮（可能消耗下一条丝带，不确定 — 玩家说法）；Sapper 2 级解锁可建掩体（玩家说法）。

### B6：URB-Games Fandom — Ribbons（仅搜索摘要，页面 WebFetch 402）
- 抓取日期：2026-12-23（仅搜索索引摘要）
- 关键内容：丝带是给指挥官的（部队奖是 Medals）；摘要称约 **86 条**（含 Classic/Campaign，含 0.3.5 从 MnB2 移植的 Classic 丝带）；举例 Bronze/Silver/Gold Star（50/75/100 波 → 1%/2%/3% 额外士兵）、Guerrilla Warfare（TP 上限 +3）、Survival（+1 max TP）、Tactical Point 相关（圣诞雪橇丝带）等。**该页覆盖系列旧版本，具体条数/效果未在 Steam 1.0 逐一核实 → 正文只用官方公告点名的丝带，其余标 `[Community]` 或 `[Unconfirmed]`。**

---

## 冲突 / 缺口记录（写作时并列标注，不二选一）

1. **开发者写法**：简报写 "urb / Urbgames"；Steam appdetails 的 `developers`/`publishers` 与商店页均为 **urbgames**（全小写）。正文写 developer/publisher **urbgames**（solo developer **urb** 在公告里自称 urb）。→ 以官方 appdetails 为准。
2. **发售日与 EA 起始**：Steam `release_date` = **Dec 21, 2026**（1.0）；商店页另有 **Early Access Release Date: Nov 30, 2021**。→ 正文两者都写（1.0 发售日 2026-12-21；EA 始于 2021-11-30）。
3. **价格**：appdetails $12.99（无折扣）；iGAMEMag 另给 £10.29 / €10.79；WarpNav 记国区 ¥43.00（社区）。→ 正文以美元为准，其它标来源。
4. **评测数**：`recommendations.total` 875；商店页 "86% of the 875 user reviews ... Very Positive"。→ 一致。
5. **隐藏成就**：Steam 成就页隐藏条件；社区源 B1 给 "Airborne Challenge" + 6 commandos <10 分钟 + 0.6%。→ 正文写 `[Community]`。
6. **Demo**：Store appdetails `demos` = appid **1726680**；2025-01-10 公告说 Demo 已更到 0.4.8a；Steam 1.0 之后 Demo 是否仍同步 1.0 未说明 → 标 `[Unconfirmed]`。
7. **作弊/控制台/Steam key**：官方商店页、公告、成就页均无作弊码/控制台/trainer 说明；无官方兑换码。→ 正文写 "No official cheat codes or console commands are documented as of 2026-12-23"；第三方 trainer/cheat engine 未核实，标 `[Unconfirmed]`；`steam key` 仅指 Steam 激活码。
8. **Ribbons 总数 86**：来自 B6 搜索摘要（系列旧版），Steam 1.0 未逐一确认 → 正文写 `[Community]` / `[Unconfirmed]`。
9. **Mazocore / 1.0 细节**：以 O3 官方 1.0 公告为准；社区源只作交叉。
10. **Site official URL**：http://mudandblood.net/new/ 返回平台 404；不在正文引用其页面内容，只写官方链接字段。
