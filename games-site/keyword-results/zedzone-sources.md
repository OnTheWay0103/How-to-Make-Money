# ZED ZONE — 素材文档（每页 ≥2 源，且 ≥1 官方）

> 抓取日期：**2026-11-11**（全部来源同日抓取）。规则：`docs/STRATEGY-内容生产.md` §三。
> A 官方 / B 社区 / C 媒体。**搜索建议、竞对正文（zedzone.wiki / wikily.gg）、模型记忆一律不作事实来源。**
> 抓取方式（可复现）：本机 DNS 被污染，`curl` 直连超时，`WebFetch` 也被解析到污染 IP 失败。
> 实际用 `dig @1.1.1.1 <host>` 取真实 IP 后 `curl --resolve`：`store.steampowered.com` → `23.41.38.92`、`api.steampowered.com` → `23.54.118.35`。
> 数值纪律：官方没给的一律写 `不可判定`；C 级社区数据标版本与日期，**不得**当作当前 1.0 的事实。

## 来源索引

| ID | 级别 | 来源 | 用途 |
|---|---|---|---|
| A1 | A 官方 | Steam 商店页 + appdetails（appid 1211600） | 名称/开发/发行/日期/价格/评测/平台/语言/配置/标签/玩法 |
| A2 | A 官方 | Steam 官方公告流（ISteamNews `GetNewsForApp` v2，appid 1211600） | 1.0 内容、补丁、联机、建造、技能、MOD、路线图 |
| A3 | A 官方 | Steam 商店页内嵌官方预告片《Full Release Trailer EN》（movie id 257491430） | 画面/玩法总览的视觉佐证 |
| A4 | A 官方 | Valve `ISteamUserStats/GetNumberOfCurrentPlayers`（appid 1211600） | 在线人数 |
| C1 | C 媒体 | cheatbook.de — Zed Zone Cheats, Console Commands and Item IDs | 控制台指令与物品 ID（2023 版） |
| C2 | C 媒体 | gameplay.tips — ZED ZONE – Console Commands (Cheats)（2023-04-09） | 控制台指令与物品 ID（与 C1 交叉） |
| B1 | B 社区 | Steam 社区指南「Update Console Commands 2.0」/「Some Console Commands」、创意工坊 mod「Zedtool」 | 仅作**线索**，本轮 `steamcommunity.com` 不可达，未验证，不入矩阵素材源 |

---

## A1. 官方 — Steam 商店页 / appdetails

- URL：https://store.steampowered.com/app/1211600/ZED_ZONE/
- API：https://store.steampowered.com/api/appdetails?appids=1211600&l=english&cc=us
- 抓取日期：2026-11-11
- 关键内容（原样）：
  - `name`: **ZED ZONE**；`type`: game；`required_age`: 0；非免费。
  - `developers`: **["Leven Liu"]**；`publishers`: **["INDIECN"]**。
  - `release_date`: **"Nov 5, 2026"**，`coming_soon: false`。
  - 商店页价格区：`Release Date: Nov 5, 2026` / `Early Access Release Date: **Mar 29, 2023**`，并显示 **`Offer ends November 19`**。
  - `price_overview`: currency USD，`initial 1199` → `final 719`，`discount_percent 40`，显示 `$11.99` → `$7.19`。
  - `platforms`: **windows true / mac false / linux false**（仅 Windows）。
  - 评测（商店页内嵌数据）：`summaryGlobalNoOutliers` → **nReviews 4,109 / nReviewsPositive 3,371**（= **82.0%**），页面标签 **All Reviews: Very Positive**；近 30 天 **566 条 / 451 好评（79.7%）**，标签 **Recent Reviews: Mostly Positive**；**English Reviews: Very Positive (844)，83%**。`recommendations.total = 4109` 与之吻合。
  - `genres`: Action / Indie / RPG / Simulation。
  - `categories`: Single-player、Multi-player、Co-op、Online Co-op、LAN Co-op、**Full controller support**、**Steam Workshop**、Steam Cloud、Family Sharing。
  - 简介原文：“A great catastrophe has struck. While on a mission, your aircraft crashes and you are trapped in the Zed Zone. Zombies and monsters are everywhere. To escape, gather materials, upgrade your skills, build shelters, and defeat zombie hordes and mysterious mechs as you chase a glimmer of hope.”
  - 商店长描述要点（原文数字）：枪械 **4 个改装槽（barrel / sight / stock / shell collector）**、**40+ 配件**、8 种内置喷漆 + 8 种贴花 + 可导入自定义图；**200+ 可制作物**；**10+ 电力设施**（generator / refrigerator / electric fence / energy storage module 等）；**5 种材质块**（wood / stone / metal / glass / hay）；防御（Wood/Metal Spike Trap、Electric Fence、地雷三种、桶装炸弹、四种自动炮塔 Machine Gun / Tesla / Laser / Crossbow）；技能系统 **三大训练系 Melee / Firearms / Fitness、六个进阶方向、20+ 路线、60+ 技能**；PDA 终端主动技能 **Grapple / CAS System / Focused Laser Cannon / Western Gunslinger**；伙伴（狗）：喂养、亲和、技能、装备；可雇佣 NPC：**Rangers / Medics / Porters**，指令 Stay Here / Hold Fire / Protect Me / Fire at Will。
  - `supported_languages`：**English, Simplified Chinese, French, German, Spanish - Spain, Japanese, Korean, Polish, Portuguese - Brazil, Portuguese - Portugal, Russian, Spanish - Latin America**（12 种；仅英文有全语音？页面未标注 → 不写）。
  - `pc_requirements`：最低 **Win XP / INTEL i3 或 AMD R3 / 2 GB RAM / Nvidia GTX 660 / DirectX 10 / 300 MB**；推荐 **Win 10 / INTEL i7 或 AMD R7 / 8 GB RAM / Nvidia GTX 1060 / DirectX 11 / 500 MB**。
  - `movies` 4 条，首条 **Full Release Trailer EN（id 257491430）**；`screenshots` 20 张。
  - **未提及**：Steam Deck 兼容等级、主机版（Xbox/PS5）、折扣结束的时区、成就系统。
- 冲突记录：简报记 EA 首发 2023-03-30、营收稿记 1.0 为 11-06 —— 官方页为 **Mar 29, 2023** 与 **Nov 5, 2026**；与公告的 **Nov 6, 2026 (UTC+8)** 是同一时刻的时区差，不是两个发售日。
- 冲突记录：简报里「830 条评测」与「约 441 条 / 87%」都不采用 —— 官方页 **4,109 条 / 82%**。

## A2. 官方 — Steam 公告流（19 条，按日期）

- 入口：https://steamcommunity.com/app/1211600/allnews/
- 抓取方式：`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1211600&count=30&maxlength=0`（2026-11-11，HTTP 200，30 条）
- 说明：下列每条都由开发商 Leven Liu / 发行 INDIECN 发布，属官方公告；引用的 URL 是 Steam 新闻 API 返回的官方外链（`steamstore-a.akamaihd.net/news/externalpost/...`），正文与 Steam 社区公告同源。

| ID | 日期 | 标题 | 本文件引用的事实 |
|---|---|---|---|
| N1 | 2026-10-16 | ZED ZONE Full Release Nov 6 (UTC+8): CO-OP Multiplayer & CATACLYSM MODE | 正式版 **November 6, 2026 (UTC+8)**；Cataclysm 模式：僵尸潮、**Zombie King 六米高（近 20 英尺）**、两种玩法（守家 / 主动出击打 Cataclysm Events，超时则 Cataclysm Level 上升并出现新变异） |
| N2 | 2026-11-06 | Zed Zone 1.0 Is Out Now! New Island, Co-op Multiplayer & 40% Off at Launch | **1.0 全量新增**（下面单列） |
| N3 | 2026-11-06 | ZED ZONE 1.0 is out! Take on the Horde Challenge and win prizes! | Horde 模式规则（守商人 RV 营地、每波后空投、每 5 波长休息、默认守 20 波、Endless、经验/属性/技能跨局继承、单人或最多 4 人、独立排行榜）；赛事公告明确 **「trainers, console commands, save-file swapping…」属作弊会被取消资格** |
| N4 | 2026-11-04 | Zed Zone 1.0 Trailer Revealed! Launching Nov 6: Co-op, New Island & Farming! | 1.0 预告片发布；1.0 = co-op + 新岛 + 种田 |
| N5 | 2026-11-03 | Beta0.9.99.9.7 Main Island Road Planning, Tutorial, Separate Character Saves, New Vehicles, Map Waypoints | **新开局场景与教程**（"new Standard mode worlds now come with a tutorial"）；**Dormant Hordes**（医院与野外躺着的僵尸群，噪音/攻击唤醒，PDA 标记）；**角色存档与世界存档分离**（角色可带背包/装备/技能进其他地图）；**电动叉车、卡丁车/双人卡丁车、自动驾驶测试车**；**地图航点**，点小地图直接开 PDA 地图，地下层显示楼梯与出口 |
| N6 | 2026-10-23 | Beta0.9.99.9.1 Voxel Building, Bicycles, Companion Gear, Controller Support | **体素建造**首版；**自行车**；伙伴装备；手柄支持；**红/绿/蓝药剂（Dose）现在打开技能树**（避免误喝） |
| N7 | 2026-10-10 | Beta0.9.99.8.15 New Skill Tree, Power System Update, Visual Improvements | **技能树完全重做**，新增 **30+ 近战/远程/体能/科技技能**；Heavy Strike 可学（蓄力重击，二段蓄力碎骨）；科技系新增 **Solar Power / Appliances / Electric Fence**；炮塔技能当时标 "Coming Soon" |
| N8 | 2026-11-06 | 1.0.4 Patch: Co-op Room List, Exoskeleton Carry Weight, and Fixes | 1.0 首个补丁（联机房间列表、外骨骼负重） |
| N9 | 2026-11-07 | 1.0.5: Co-op Progress Kept, Clearer Font, Meal Buffs, Interactions, Boss Loot | 联机进度保留、字体、餐食 buff、Boss 掉落 |
| N10 | 2026-11-07 | 1.0.10 Patch: Co-op Fixes, Simple Mode for Voxel Building | **体素建造 Simple mode（默认）**：选墙/地板/屋顶/楼梯后拖拽放置，按所在层建造；联机物品复制/丢失修复；房间列表按版本过滤 |
| N11 | 2026-11-08 | 1.0.11 Patch: Pinned Rooms, Box Select, Hold-to-Dismantle, Co-op Fixes | **固定房间**（加入过的房间置顶、记住上次密码）、**框选**、长按拆解 |
| N12 | 2026-11-09 | 1.0.12 Patch: Auto Stair Openings, Roof Display Fixes, Co-op Item Loss Fix | **自动楼梯口**、屋顶显示修复、联机物品丢失修复 |
| N13 | 2026-11-10 | 1.0.13 Patch: Better Co-op Connections, Long-Session Lag Fix, Horde Cleanup | 配方里 **[Contaminated Water] 改为 [Water]**：脏水与净水都可用，**优先消耗脏水**（→ 游戏存在「脏水/净水」两种水，这是官方口径） |
| N14 | 2026-11-10 | 1.0.14 Patch: Co-op Progress Kept, Smoother Driving, Smarter Horde Attacks | **联机与 Horde 模式获得的等级/技能不再回滚**（读旧档也不回滚，物品按存档恢复）；客人离房主远时打物件也掉材料；驾驶卡顿优化；Horde 精英/特殊感染者会找最弱的墙破墙 |
| N15 | 2026-11-07 | Solution for "Unable to Enter Room Code" | 房间码进不去的官方处理（联机 FAQ 必引） |
| N16 | 2026-05-29 | Zed Zone MOD Support — Built-in Editor, Steam Workshop Integration, and… | MOD 系统正式上线：内置编辑器可改枪械/近战/弹药/食物/面具等；一键上传 Steam Workshop；`.zedmod` 或文件夹放入 `Mods/`；主菜单 MOD Manager；物品 ID 冲突自动重分配；支持与游戏相同的 10 种语言 |
| N17 | 2026-09-13 | Beta0.9.98 Camp Doctor, Snow Rework, Deep Performance Pass | **「Wait Here」**：不能睡时也能跳夜，**等待不等于睡觉、不会快速恢复身体状态**；修复「直接睡地上时体温/能量/生命不结算」；营火取暖只回到正常体温（不再给发烧）；营火/电暖器取暖对同伴生效；同伴会自己穿衣/喝水应对寒冷与发烧；**交易营地医生**可付费治疗全身伤口 |
| N18 | 2026-07-28 | Beta 0.9.80 Update | **季节（冬/春）**：影响降水、积雪、**环境温度**与植被；**安全区**：玩家建过的区域算安全区，僵尸不再附近刷新，敌人与 NPC 会绕行；温度单位 °C/°F |
| N19 | 2026-09-30 | ZED ZONE Full Release Roadmap \| Coming in Q4 2026 | 正式版路线图（Q4 2026） |

### N2 的 1.0 新增内容（原文要点，写稿主力素材）

- **Far Island**：修好主岛的船 → 出海去 Far Island；之后两岛可随时往返，**船舱里的物品会跟着你走**。
- **Ten New Areas**：port、RNA Lab、shopping mall、armory、automated factory、nuclear power plant、old airport、military camp 等，各带危险与奖励。
- **Island Railway**：车站叫车 + 路线图选站；每击败一个 **Area Guardian** 就给一段线路恢复供电，逐步开全岛；火车有储物空间。
- **Area Guardians**：港口、实验室、工厂各一个守卫 Boss —— **Augmented Security Captain、Corpse Amalgam、Factory Warden**；集齐三个 access device 打开 **Area 61** 大门。
- **Area 61 与结局**：地表 + 地下设施，**三阶段最终 Boss**，坐潜水器逃出到结局；通关后可继续玩当前存档。
- **Radiation**：核电站周围有辐射风暴，停留越久辐射剂量越高直到 **radiation sickness**；防毒面具、Radiation Cloak、Heavy Radiation Armor 挡一部分；**Iodine Tablets / Anti-Radiation Medicine** 延长支撑；启动电站备用冷却可削弱风暴；风暴内游荡更强的辐射变异体。
- **Heavy Firepower**：**Warden 60mm Grenade Cannon**、**84mm Recoilless Rifle**；击败港口 Boss 得 **White Falcon exoskeleton**。
- **Co-op**：**最多 8 人**（默认 4，房主可调；Horde 上限 4）；**6 位房间码 / 公开房间列表 / Steam 好友邀请 / LAN**，可设密码；直连不行时自动走**官方中继服务器**；房主可用自己的单人存档开房，加入者可新建角色或带自己的角色；倒地等队友救；房主可开**友伤**；**房主的 mod 自动同步给加入者**。
- **Farming**：种植盆 → 播种 → 浇水施肥 → 收获；**12 种作物**（corn / potatoes / tomatoes / wheat / mushrooms / blueberries 等）；户外盆下雨自动浇水，蘑菇在地下长得好；作物可做 Bread / French Fries / Tomato Sauce / Chicken and Mushroom Soup 等。
- **Cataclysm Mode**：通关 Standard 模式后解锁，单人或组队；**每 5 天一次 horde night**，**每 7 天一次限时击杀的 cataclysm 级敌人**；死了在倒地处复活；比连续存活天数，单人与组队分榜。
- **Horde Mode**：营地防守 + roguelike 成长；黄昏来袭，一波强过一波（raiders / giant creatures / cataclysm 级怪混编）；每清一波空投补给，每 5 波长休息；默认守 **20 波**通关，可开 Endless；单局获得的经验/属性点/技能继承到下一局。
- **Voxel Building**：木/石/金属/玻璃/干草块自由搭墙、地板、台阶、屋顶，可建多层，家具与工作台也能搬上楼。
- **Auto Turrets**：Crossbow / Machine Gun / Laser / Tesla 四型在**技能树**解锁。
- **New Vehicles**：bicycle、karts、electric forklift、self-driving test vehicle。
- **Tutorial**：新的 Standard 模式世界自带新手引导。
- **Characters Separate from Worlds**：角色可带背包、装备、技能进其他世界。
- **What's Next**：会继续更新，并探索 Steam Workshop 的更多可能，后续给详细 roadmap。

## A3. 官方 — 官方预告片

- Steam 商店页内嵌 **《Full Release Trailer EN》**（movie id **257491430**），随 appdetails `movies[]` 返回，2026-11-11 可见。
- 用途：画面/氛围/玩法总览的视觉佐证；**不用它做数值来源**（视频里没有价格、评测、配置）。

## A4. 官方 — 在线人数

- URL：https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=1211600
- 抓取日期：2026-11-11 10:58 UTC
- 关键内容：`{"response":{"player_count":6684,"result":1}}` → **6,684 人同时在线**。
- 纪律：这是**瞬时值**，写稿必须带「截至 2026-11-11 10:58 UTC」；MUST NOT 当峰值或日均。`steam charts` 的历史曲线官方没有 → 不可判定。

## C1. 媒体 — cheatbook.de（控制台指令）

- URL：https://www.cheatbook.de/files/zedzone.htm
- 抓取日期：2026-11-11（页面内容为 **2023 年**游戏早期版本）
- 关键内容（原文）：“Press “~” Tilde key to open the console.” / “After entering the command line, press “Enter” key to execute.”；指令 **`AddItem [Item ID]`、`AddChar [Character ID x Character Number]`、`AddResearchpoint [Number]`、`AddVehicle [Vehicle ID]`**；示例 “additem 100” = 一盒霰弹、“addchar 1×10” = 10 只感染者；物品 ID 例：**Wood 0、Ignition Tool 21、Lock Picker 50、Screwdriver 52、Firearm Repair Kit 53、Vehicle Repair Kit 55、Grindstone 57、12 Gauge Ammo 100、First Aid Kit 221、Katana 330、Shotgun 400**。
- 用途：控制台页的主表；**版本敏感** —— 2023 年 ID，1.0 后是否变动官方未公布，写作时每条标「待 1.0 实测」，MUST NOT 写成当前版本事实。

## C2. 媒体 — gameplay.tips（控制台指令，与 C1 交叉）

- URL：https://gameplay.tips/guides/zed-zone-console-commands-cheats.html
- 抓取日期：2026-11-11（文章日期 **April 9, 2023**）
- 关键内容：与 C1 同一套指令与示例（`additem 100`、`addchar 1x10`、`AddResearchpoint 100`、`AddVehicle 5`），并给出更长 ID 表（含 **Grindstone 57**、Infected ID 1/2/4/5/6/7/10/40/50/100/110/120/300）。
- 用途：**只用于交叉验证 C1**（两家独立站点同表 → 2023 版可信）；同样**不能证明 1.0 仍有效**。

---

## 页面 1：`zed-zone-beginner-guide`（新手 / 第一小时到第一周）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：开局设定“your aircraft crashes and you are trapped in the Zed Zone”；玩法闭环“gather materials, upgrade your skills, build shelters, and defeat zombie hordes and mysterious mechs”；200+ 可制作物、10+ 电力设施、四种炮塔；三种训练系与 PDA 技能。

### 来源 2：A — N2 + N5（官方公告）
- 抓取日期：2026-11-11
- 关键内容：N5 —— “new Standard mode worlds now come with a tutorial”，出生点周边为新教程重排；**Dormant Hordes**（医院/野外躺着的僵尸群，噪音或攻击唤醒，PDA 标记，清完转灰）；N2 —— “Tutorial: new Standard Mode worlds now come with a beginner's guide”；1.0 才有的开局分岔（单人 / 最多 8 人 co-op / Horde / Cataclysm 解锁条件）。

### 来源 3：A — A3 官方预告片
- 用途：首屏画面与「俯视 2D 像素 + 僵尸/机械体」的视觉确认。

### 冲突 / 待验证
- 「前 2 小时最优顺序」属编辑部结论（基于官方系统清单推导），不是官方文档 → 写作时标明是建议，不伪装成官方设定。

---

## 页面 2：`zed-zone-survival-guide`（水 / 睡眠 / 体温 / 季节 / 辐射）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：建造项含 **wells（水井）**；生存向系统（烹饪/药品/化学实验）；技能系 Fitness；200+ 可制作物。

### 来源 2：A — N13（1.0.13）+ N17（0.9.98）+ N18（0.9.80）+ N2（1.0）
- 抓取日期：2026-11-11
- 关键内容：
  - N13：配方把 **[Contaminated Water] 改成 [Water]**，脏水净水都能用、**优先用脏水** → 官方确认存在「脏水 / 净水」两种水。
  - N17：**「Wait Here」可跳夜但不能替代睡觉**（“Waiting is not sleeping — it does not quickly restore your physical condition”）；修复「直接睡地上时体温/能量/生命不结算」→ 睡觉要睡床/睡袋；营火取暖只回到正常体温；交易营地医生可付费治疗全身伤口。
  - N18：**季节（冬/春）影响降水、积雪、环境温度与植被**；温度单位 °C/°F。
  - N2：**辐射风暴**、radiation sickness、防毒面具/Radiation Cloak/Heavy Radiation Armor、Iodine Tablets/Anti-Radiation Medicine、启动备用冷却削弱风暴。

### 来源 3：B（未验证，仅写作时可选）— Steam 社区「烧水」攻略
- 搜索结果指向 itemlevel.net / 日文攻略，称「Camp Fire + Cooking Hob，用脏水产出净水，需要 Cooking Pot」。**本轮 itemlevel.net 被 Cloudflare 拦截（HTTP 403），未能核验原文** → 写作时标 `Community（待游戏内验证）`，MUST NOT 写成官方机制。
- 结论：本页**证据链由 A1 + N13/N17/N18/N2 四条官方源满足**，「烧水的具体步骤」单列为待验证项。

---

## 页面 3：`zed-zone-base-building`（体素建造 / 电力 / 防御 / 地图）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：**5 种材质块**（wood / stone / metal / glass / hay）；**10+ 电力设施**（generators、refrigerators、electric fences、energy storage modules）；防御 Wood/Metal Spike Trap、Electric Fence、三种地雷、桶装炸弹、**四种自动炮塔**（Machine Gun / Tesla / Laser / Crossbow）；wells / furniture / storage / furnaces / workbenches。

### 来源 2：A — N6 + N10 + N11 + N12（官方补丁）
- 抓取日期：2026-11-11
- 关键内容：N6 体素建造首版；N10 **Simple mode（默认）**：选墙/地板/屋顶/楼梯拖拽放置，按所在层建造，还有进阶模式；N11 **固定房间 / 框选 / 长按拆解**；N12 **自动楼梯口**、屋顶显示修复。

### 来源 3：A — N5 + N18（地图与安全区）
- 抓取日期：2026-11-11
- 关键内容：N5 **地图航点**、点小地图开 PDA 地图、地下显示当前层与楼梯出口；N18 **安全区**：玩家建过的区域算安全区，僵尸不再附近刷新，敌人与 NPC 绕行。

---

## 页面 4：`zed-zone-weapons`（枪械改装 / 配件 / 磨刀石 / 1.0 重武器）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：**4 个改装槽：barrel / sight / stock / shell collector**；**40+ 配件**（scopes、night vision scopes、thermal sights、suppressed barrels、muzzle suppressors、tactical stocks、Christmas-exclusive shell collector 等）；**8 种内置喷漆 + 8 种贴花 + 可导入自定义图**；技能系含 blades / spears / crossbows / firearms。

### 来源 2：A — N2（1.0 新重武器）+ N7（近战技能）
- 抓取日期：2026-11-11
- 关键内容：**Warden 60mm Grenade Cannon**、**84mm Recoilless Rifle**；击败港口 Boss 得 **White Falcon exoskeleton**；N7 Heavy Strike（蓄力重击，二段蓄力碎骨）、Polearm Mastery / Blade Mastery。

### 来源 3：C — C1 + C2（磨刀石物品 ID）
- 抓取日期：2026-11-11（原文 2023）
- 关键内容：**Grindstone = 物品 ID 57**（两家一致）。用途：支撑 `zed zone grindstone` 这个词的搜索意图（玩家在找磨刀石是什么/ID）。
- 纪律：**2023 版 ID，1.0 后可能变动** → 写作标 `[Unconfirmed]` 并给「控制台 `additem 57` 自测」的方法，不写成当前版本事实。

---

## 页面 5：`zed-zone-best-build`（技能树 / 属性 / 三套 build）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：**三大训练系 Melee / Firearms / Fitness**，**六个进阶方向**，**20+ 路线**，**60+ 技能**；“Using your PDA Terminal, you'll gradually unlock more skills”；PDA 主动技能 **Grapple / CAS System / Focused Laser Cannon / Western Gunslinger**；属性 Strength / Agility / Constitution（补丁里提到三者经验获取速度减半 → 属性系统存在）。

### 来源 2：A — N7（技能树重做）+ N2（炮塔解锁）+ N6（药剂）
- 抓取日期：2026-11-11
- 关键内容：N7 技能树完全重做、**30+ 新技能**、Heavy Strike、Solar Power / Appliances / Electric Fence；N2 四型炮塔在**技能树**解锁；N6 红/绿/蓝药剂现在**打开技能树**（原为误喝）；N2 Horde 模式单局经验/属性点/技能**跨局继承** → 这是三套 build 的官方依据。
- 属性经验：N7 原文 “Strength, Agility and Constitution now gain attribute experience at half the rate” → 属性（力量/敏捷/体质）确实存在且可练。

---

## 页面 6：`zed-zone-console-commands`（控制台 / 作弊 / 物品 ID）

### 来源 1：A — N3（官方赛事公告）
- 抓取日期：2026-11-11
- 关键内容（原文）："Confirmed use of trainers, **console commands**, save-file swapping, account boosting, or doctored screenshots will result in disqualification" → **官方承认游戏里有 console commands**，且在排行榜赛事中属违规。

### 来源 2：C — C1 cheatbook.de
- 抓取日期：2026-11-11（原文 2023）
- 关键内容：`~` 开控制台、Enter 执行；`AddItem [Item ID]`、`AddChar [Character ID x Character Number]`、`AddResearchpoint [Number]`、`AddVehicle [Vehicle ID]`；示例 `additem 100` / `addchar 1×10` / `AddResearchpoint 100` / `AddVehicle 5`；物品 ID 表（Wood 0 … Grindstone 57 … Shotgun 400）。

### 来源 3：C — C2 gameplay.tips
- 抓取日期：2026-11-11（原文 2023-04-09）
- 关键内容：与 C1 同一套指令 + 更长的 Item ID 与 Infected ID 表 → **交叉验证 2023 版指令集**。

### 待验证 / 风险
- **1.0 后指令与 ID 是否仍有效：官方没有说明** → 每条标「2023 版，1.0 待实测」，并写清单机/联机/排行榜的后果（N3）。
- B1（Steam 社区「Update Console Commands 2.0」、创意工坊 Zedtool）本轮 `steamcommunity.com` 不可达，**未验证**，只作线索，不引用其内容。
- 写作红线：MUST NOT 把控制台说成官方支持的玩法；MUST NOT 教刷榜。

---

## 页面 7：`zed-zone-multiplayer`（8 人 co-op / 房间 / 常见错误）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：categories 明确 **Multi-player / Co-op / Online Co-op / LAN Co-op**；Steam Cloud / Workshop / Family Sharing。

### 来源 2：A — N2（1.0 联机规则）+ N14 + N15 + N8/N9/N10/N11/N12（联机修复）
- 抓取日期：2026-11-11
- 关键内容：N2 **最多 8 人（默认 4，房主可调；Horde 上限 4）**、**6 位房间码 / 公开房间列表 / Steam 好友邀请 / LAN**、密码、**直连失败走官方中继**、房主用自己的存档开房、加入者新建或带自己的角色、倒地等救、房主可开友伤、**房主 mod 自动同步**；N14 联机与 Horde 的等级/技能**不再回滚**、客人离房主远也能拿材料；N15 房间码进不去的官方处理；N8 房间列表；N10 房间列表按版本过滤（提示谁该更新）；N11 固定房间/记住密码；N12 联机物品丢失修复。
- 用途：直接回答「为什么我进不去房间」「进度会不会丢」「能不能带自己的角色」。

### 口径提醒
- 预发布公告（N1，2026-10-16）写「up to four players」，1.0（N2）改为「up to 8 (4 by default)」——以 **N2 为准**，并说明默认 4 人的原因（房主可调）。

---

## 页面 8：`zed-zone-release-date`（发售 / 价格 / 平台 / 评测 / 在线 / 配置）

### 来源 1：A — A1 Steam 商店页
- 抓取日期：2026-11-11
- 关键内容：`Release Date: Nov 5, 2026`；`Early Access Release Date: Mar 29, 2023`；`$11.99 → $7.19（40% off）`；`Offer ends November 19`；**仅 Windows**；**4,109 条评测 / 3,371 好评（82%）Very Positive**，近 30 天 566 条 / 79%；12 种语言；最低/推荐配置（见 A1）；Full controller support；Steam Workshop / Cloud / Family Sharing。

### 来源 2：A — N1 + N2（官方公告的日期口径）
- 抓取日期：2026-11-11
- 关键内容：N1/N2 均写 **November 6, 2026 (UTC+8)**；N2 写 “40% off for the first two weeks”；N3 的赛事时间写 **November 5, 23:00 – November 15, 08:00 PST (UTC-8)**。
- 冲突处理：商店页 Nov 5（美区展示）与公告 Nov 6（UTC+8）**是同一时刻的时区差**；写作写「Nov 5, 2026（美区）/ Nov 6 (UTC+8)」并说明，不二选一。

### 来源 3：A — A4 Valve 官方在线人数 API
- 抓取日期：2026-11-11 10:58 UTC
- 关键内容：**6,684 人在线**（瞬时值，须带时间戳）。

### 不可判定（MUST 原样写，MUST NOT 猜）
- **Steam Deck 兼容等级**：官方商店页/API 未返回 → 不可判定。
- **Xbox / PS5 / 主机版**：官方只有 Windows、无任何主机公告 → 可以写「官方无主机版」，**不能**写「以后会出」或给日期。
- **折扣结束时间的具体时区**：页面只写 `Offer ends November 19` → 时区不可判定。
- **历史峰值在线 / 日均**：官方无 → 不可判定（第三方 steamcharts/steamdb 不作事实来源）。
- **成就系统**：appdetails 无 achievements 字段 → 不写「有/没有」，如需写标 `不可判定`。

---

## P1 页面的素材（先登记，D+30 前不动笔）

### `zed-zone-vehicles`
- A1：商店描述未单列载具；categories 无。
- N6：**自行车**；N5：**电动叉车、卡丁车/双人卡丁车、自动驾驶测试车**（选地图目的地后自己开）；N2：**修船去 Far Island、船舱物品随身、Island Railway 车站与路线图**；N14：**驾驶卡顿优化**；N17：雪地车辙/脚印。
- 结论：素材 ≥2 官方，可写。

### `zed-zone-character-creation`
- A1：角色/技能/装备系统；可雇佣 NPC（Rangers / Medics / Porters，指令 Stay Here / Hold Fire / Protect Me / Fire at Will；可救起倒地同伴）。
- N5：**角色存档与世界存档分离**，角色带背包/装备/技能跨图；N2：加入者可**新建角色或带自己的角色**，房主可用单人存档开房。
- 结论：素材 ≥2 官方，可写；「创建界面有哪些外观/特质选项」官方未列 → 标不可判定或写稿前实机核。

### `zed-zone-mods`
- A1：**Steam Workshop** 标签。
- N16：内置 MOD Editor（枪械/近战/弹药/食物/面具等；参数/贴图/预览/本地化四个面板；一键上传 Workshop）、`.zedmod` 与 `Mods/` 目录、主菜单 MOD Manager、ID 冲突自动重分配、10 种语言。
- N2：**房主的 mod 自动同步给加入者**。
- 结论：素材 ≥2 官方，可写。

### `zed-zone-patch-notes`
- N8–N14（1.0.4 → 1.0.14，2026-11-06 → 11-10）、N19 路线图（2026-09-30）、N1/N2 的 1.0 内容。
- 结论：素材充足；`apocalypse ahead` / `2024` 两个旧词需在写作前确认指向（可能是旧版本名或旧视频标题）→ 未确认前不建页，矩阵已标 P1。

---

## 全局检查

- 每个 P0 页 ≥2 独立来源且 ≥1 官方 ✅（页面 1–5、7、8 为 A+A；页面 6 为 A+C+C，官方源只证明「控制台存在」，指令表标版本敏感）
- 所有 URL 均带抓取日期 2026-11-11 ✅
- 竞对正文（zedzone.wiki / wikily.gg）**零引用** ✅（只在矩阵里做结构对照）
- 搜索建议（`keyword-results/zedzone.md`）只用于选题，不作事实来源 ✅
- 不可判定清单已列在页面 8，写稿 MUST 原样保留。

---

## 成稿对应（2026-11-11 建站，`zedzonewiki/`）

> 8 篇已落盘，frontmatter `sources` 每条都带 URL + 抓取日期，页面底部由 `GuideLayout` 渲染 Verification/Sources 段。
> 下表只做「页面 ↔ 指南文件 ↔ 主要来源」的对应，明细仍以上面各节与本表下方的 frontmatter 为准。

| 矩阵页 | 指南文件 | 主要官方源 | 补充源 | 状态 |
|---|---|---|---|---|
| `zed-zone-beginner-guide` | `content/guides/zed-zone-beginner-guide.md` | A1 Steam 商店页；N5 教程/Dormant Hordes/角色存档分离；N2 1.0 总览 | Editorial（节奏与顺序建议） | ✅ |
| `zed-zone-survival-guide` | `content/guides/zed-zone-survival-guide.md` | A1 水井/建造；N13 脏水↔净水；N17 睡眠/营火/医生；N18 季节/安全区；N2 辐射/农业 | Community（烧水配方，标 [Unconfirmed]） | ✅ |
| `zed-zone-base-building` | `content/guides/zed-zone-base-building.md` | A1 五种材质/10+ 电力/四类炮塔；N10 Simple mode；N11 框选/长按拆解；N12 自动楼梯口；N18 安全区；N5 PDA 航点 | Editorial（布局与建造顺序） | ✅ |
| `zed-zone-weapons` | `content/guides/zed-zone-weapons.md` | A1 四改装槽/40+ 配件；N2 Warden 60mm/84mm/白隼外骨骼；N7 Heavy Strike | C1+C2（Grindstone ID 57，2023 版，标 [Unconfirmed]） | ✅ |
| `zed-zone-best-build` | `content/guides/zed-zone-best-build.md` | A1 三系/六方向/20+ 路线/60+ 技能；N7 技能树重做；N2 炮塔解锁/Horde 继承；N6 药剂开技能树 | Editorial（三套 build 与优先级） | ✅ |
| `zed-zone-console-commands` | `content/guides/zed-zone-console-commands.md` | N3 官方把 console commands 列为作弊；N16 MOD 系统 | C1+C2（2023 指令与物品 ID，标 [Unconfirmed]） | ✅ |
| `zed-zone-multiplayer` | `content/guides/zed-zone-multiplayer.md` | A1 联机标签；N2 8 人/房间码/中继/mod 同步；N14 进度不回滚；N10 版本过滤；N13 连接；N15 房间码 | Editorial（排障顺序/分工建议） | ✅ |
| `zed-zone-release-date` | `content/guides/zed-zone-release-date.md` | A1 日期/价格/平台/评测/配置/语言；N1+N2 日期口径；A4 在线人数 6,684（2026-11-11 10:58 UTC） | Editorial（购买建议）；Steam Deck/成就/主机版标不可判定 | ✅ |

### 站点级页面（非矩阵页）

- `app/faq/page.tsx`：8 条 FAQ，逐条标来源（Steam 商店页 / 1.0 公告 / Horde 公告）。
- `app/page.tsx`：首页 4 条 FAQ（日期/价格/平台/联机），与 /faq 同源。
- `app/tier-list/page.tsx`：4 层解锁优先级 + Sources 段（A1 / N7 / N2 + Editorial），不是角色/武器排行。

### 建站时的事实核验记录

- 官方页复核结果：发售日 **Nov 5, 2026（美区）** / 公告 **November 6, 2026 (UTC+8)**（同一时刻）；EA **Mar 29, 2023**；价格 **$11.99 → $7.19（40% off，Offer ends November 19）**；评测 **4,109 / 3,371 好评（82.0%）Very Positive**；平台 **仅 Windows**；在线 **6,684**（2026-11-11 10:58 UTC）。
- 简报里的「评测 830 / 441」与「EA 2023-03-30」不采用，理由见 §A1 冲突记录。
- `zedzone.wiki` / `wikily.gg` 正文零引用，只用于矩阵 §4 的差异化对照。
