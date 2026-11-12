# GROUND BRANCH — 事实底稿（唯一可写入正文的事实来源）

> 抓取日 2026-11-12。全部来自官方源（Steam 商店页 / Steam 官方公告 / 官方改装站）。
> **规则：正文里的每一个具体事实都必须能在本文件找到。找不到的，写成「官方未公布 / 以当前版本设置界面为准」，MUST NOT 推测或补全。**
> 素材源文件：`keyword-results/groundbranch-sources.md`

## 0. 游戏基本盘（S1）

- 名称：GROUND BRANCH
- 开发：BlackFoot Studios、MicroProse Software；发行：MicroProse Software
- 1.0 发售：2026-07-16；平台：仅 Windows（无 Mac/Linux、无主机版公告）
- 价格：¥90（中国区页面；官方页面未列其他币种，MUST NOT 写美元定价）
- 类型标签：Action / Indie / Simulation
- Steam 简介原文：「From one of the developers behind the original Rainbow Six® and Ghost Recon® games, comes a thinking-man's first-person shooter featuring in-depth character and weapon customization. Take your time. Think ahead. Get the job done.」
- appid 16900

## 1. V1.0 主更新（S2，Build Update #064，2026-07-16）

### 总览
V1.0 含：Operations 战役 Prologue（2 个任务）、敌人 AI 重写、护甲系统、门系统重做、地图更新（2 张新图、2 张完全重制、1 张改版）、Extraction 模式、角色移动与动画重做、新武器与装备、可选月相、大量修复。

### Operations 模式
- 主菜单进入 Operations Menu，可在地图上浏览 hotspot（CIA areas of interest），也可用左下角列表。
- 新 hotspot：Northwest Pakistan（Kill or Capture），战役 Prologue 所在地。
- 新任务：01. Onyx Flame、02. Gilded Arrow，按顺序解锁；离线（单人）或在线（单人/合作）都能玩。
- 简报由 John Hawk 与团队 handler "Forge" 全程配音，文本框顶部有播放/暂停/回放控制。
- 友好 AI（friendly AI）**不在 V1.0**，官方写明将在 Chapter 1（V1.1.0）随新任务回归；在它回来之前 Operations 只能单人（离线或在线）或与他人合作。
- 新 Ready Room 建在 The Farm（Camp Peary，训练图）里，是启动快速任务、在线对局与 Prologue 行动的地方。

### 快速任务与 PvP
- 若干模式在关键事件（如任务开始时复述目标）会有 Forge 通过通讯插话。
- 新增 Moon Phase 任务参数：可在新月至满月之间选夜战亮度，部署前或 Ops Board 上选。
- 月光会投下阴影，形成近乎完美的隐蔽。

### 敌人 AI（V1.0）
- 默认瞄准点改为骨盆；只有头部可见时改瞄头，不再脱锁；高等级 AI 默认瞄胸或头。
- 最大视距从 100 m 提升到 200 m。
- 中弹（即使未察觉玩家）会产生压制与位置信息，触发逃跑，即使没有视线。
- 守卫 AI 被拴在 guard point 上，不能离开设定半径，但会朝声音转身。
- 每名 AI 一次只占一个 guard point；未占用的点会让其余 AI 待机；状态变化时释放。
- 低技能 AI 在掩体后停留更久才脱离接触（即更耐打）。
- 行为树节点从 Blueprint 迁到 C++。

### 护甲系统（V1.0）
- 硬甲 = 插板（陶瓷板），可挡数发全威力步枪弹（如 7.62 NATO），会耗尽。
- 板载具：Plate Carrier (JPC) 2 块板（前+后）；Plate Carrier (MPC) 4 块板（前/后/左/右）。
- 装/卸板：点齿轮图标 ⚙️，看屏幕左侧 Armor Inserts 区，点示意图上对应图标。
- 重量：每块前/后板 +2.85 kg；侧板各 +1 kg。
- 硬甲只保护插板覆盖面积，上身其余部位完全暴露。
- 软甲 = Kevlar 类，主要在防手枪弹（手枪或冲锋枪发射），但覆盖几乎整件物品面积。
- 所有头盔对於手枪弹有有限防护，覆盖面取决于盔壳（MICH 这类全耳罩盔覆盖面大于高切盔）。
- Body Armor（原「Bulletproof Vest」）可吸收有限次数手枪弹，可穿在两种胸挂里面。
- 软甲装上即自动生效，无需装/卸。
- Armor HUD 在姿态指示器旁（默认屏幕右下）；白=完好、黄+裂纹=受损仍可用、红+斜线=已耗尽；硬甲图标带字母 F/B/L/R。
- 隐藏：Settings › HUD › Character Status › Show Armor。
- Hit reactions：中弹会踉跄，可能打乱瞄准。

### 门
- 新增上锁门与破门方式：爆炸物、或射击门把手。
- 门有模拟物理，会被角色推动；有伸手交互动画；在线同步改进。

### 手雷
- M67：无遮挡 5 m 内秒杀；5 m 外逐步下降；最大有效半径 15 m。
- M84 闪光弹不再穿墙致盲/致聋。

### 移动与动画
- 全部站/蹲移动动画（走、慢跑、冲刺、横移）用新动捕数据重做；速度重新调过。
- 默认 Shift = 跑（Running），步幅更稳。
- 武器操作晃动与瞄准摇摆重做。

### Extraction（PvE，V1.0 新增）
- 救援队（或单人）对抗看守一名友方人质的敌人 AI。
- 人质由 2 名 captor AI 看守，其唯一职责是看住囚犯。
- Captor 看到或听到战斗会躁动，morale 条下降且**不回满**；降满触发处决。
- 人质交互走 Command Menu（默认 K）：免费并「Follow Me」跟随；跟随时会镜像玩家速度与姿态。
- 「Move To」让人质跑到指定位置；「Take Cover」让其去最近可用掩体蹲守。
- 合作模式中人质听最后一个与其交互的玩家，便于交接。
- 每图敌人数量最少 10、最多 30。
- 当前可用地图：Airbase、Compound、Hospital、Small Town、Tanker。

### 音频
- 新 Audio Mix 设置：Headphones（更适合耳机的混音），取代旧的 Experimental。位置：Settings › Audio。
- 脚步与 foley 在混音中提高，衰减也加大。
- 武器与角色 foley 按装备重量调整。
- 任务专属对话（如 Intel Retrieval、Defuse 开始时）。

### 角色自定义
- 新增发型：Cornrows（全部女性角色）；Long B、Side Part、Slick Back（Male 01/02/04/05/06）。
- 新增胡须：Circle Beard、Full Beard、Goatee、Mustache。
- 更名：「Long Cut」(Male 01/02/04/05/06) → Long A；「Long Cut」(Male 03) → Caesar Cut；「Short Beard」→ Stubble。

### 新武器与配件（V1.0）
- 主武器：[霰弹] M500（5+1 发）与 M500 Tactical（7+1，带顶部导轨）；[突击步枪] AK-74（plum 聚合物护木）、AKS-74 与 AKS-74 (Poly)（侧折叠金属托）；[机枪] RPK（7.62×39，40 发）与 RPK-74（5.45×39，45 发），枪口初速略高于普通 AK。
- 副武器：[手枪] MK3——一体消音，.22 LR，10 发弹匣，威力不足但全游戏最安静的武器，适合在可控情况下清理哨兵。
- 配件：AN/PVS-17C MNS（独立夜视镜，4.5× 放大 + 红点，MNS = Miniature Night Sight）；RPK 40 发弹匣（兼容全部 7.62mm AK）；RPK-74 45 发弹匣（兼容全部 5.45mm AK）；AK-74 30 发弹匣 (Plum)；MK3 10 发弹匣 (.22 LR)；Rail Panel B（长/中/短三尺寸，黑与 FDE）；Vertical Grip A（黑/FDE/OD/沙色，原有两个垂直握把改为 B 与 C）。
- 装备：胸挂可内穿软甲 → Chest Rig (JAC/Armor) 与 Chest Rig (MCR/Armor)；新枪套 Leg Shroud（drop-leg）；「Bulletproof Vest」更名 Body Armor；旧「Holster」更名 Belt Mount。
- 服装：Neck Gaiter 面罩、Fingerless Gloves、Rugby Shirt / Rugby Shirt (Tucked)（肩部有魔术贴可贴章）、Running Shoes；所有裤子新增外置护膝变体（Jeans (Pads)、Tactical Pants (Pads) 等）。

### 地图（V1.0）
- [NEW] Border：美墨边境桥检查站，城市废墟；含可玩子图 Bridge、Checkpoint、Construction、Telecom；未来与 Ranch 共用 hotspot。
- [NEW] Outpost：巴基斯坦西北部山地，围绕阿边境山脊上的旧堡垒；石墙内建筑互通、视野点多、通道狭窄；墙外地形开阔、掩护稀少。目前**只能**在 Operation Gilded Arrow 中玩（完成 Onyx Flame 后解锁）。
- [NEW/REMAKE] Airbase：利比亚，John 经典 747 地图的完全重制；新增控制塔、机库、加固机堡（HAS）等；未来与 Power Station 共用 hotspot。
- [NEW/REMAKE] Hospital：Run Down 的完全重制；从废弃学校改为停用医院；含子图 Barracks、Clinic、Garage。
- [OVERHAUL] Creek：美国南部民兵营地，改为仅 PvP 与快速 PvE；矿洞入口抬成台地、建筑重排、加导航路径、大废墟换欧洲风格建筑。
- [LEVEL DESIGN] Tanker：压缩机区（俗称「山谷」）中央新增直升机坪。
- [LEVEL DESIGN] Small Town：出生点进场路线加掩体，部分建筑屋顶/雨棚结构重做。
- [LEVEL DESIGN] Rig：压载舱内部重做，加各类标识。
- [LEVEL DESIGN] The Farm：大型机库内新增 Ready Room 与生活区，外部略扩。
- 环境美术更新：Compound、Storage Facility、Depot、Tanker、Small Town、Docks 的灯光/大气/植被。
- 敌方阵营：MENA 与 Western PMC 全部新美术资产。

### 已知问题（V1.0 官方列出）
- 可能出现队伍胜负语音线错误。
- Extraction 人质在 Tanker 少数位置可能走不过去；卡住时可改道。
- 人质可能变慢，多玩家交互后更明显。
- 武器操作与移动动画仍有问题待修。
- 极少数情况下头部碰撞胶囊仍能看到墙外。

## 2. 热修（S7–S10）

### Hotfix 1（#065，2026-07-23）
- 安装体积从近 100 GB 降到 39.4 GB（改打包设置 + 纹理处理）。
- 暂时移除启动时可选 DX12 的提示，因为 DX12 会崩；仍可在 Steam 右键 → 属性 → 启动选项加 `-dx12` 自行启用，风险自负。
- 实现新的手柄/手柄配置。
- 修复 Kythera AI 插件相关崩溃。
- 武器最大晃动降低约 30%。
- 切换物品时灯/激光会自动关（此前会保持开启导致关不掉）。
- 部位伤害调整：非致命部位与四肢更不容易致死（越靠末端伤害越低）。
- 修复趴下且空手时无法向右转/看。
- 射击场（The Farm 与 Ready Room）靶距按钮长按后退仍激活的 bug 修复。
- AI 精度与反应时间调整；AI 瞄准骨调整到更可靠打躯干，让护甲更有效。
- AI 人质看尸体逻辑重做，减少卡住。
- 地图修复：Outpost 地板碰撞/破门插槽/发电机；Airbase 747 断路器；移除 Airbase 的 Defuse (Plane Only)；Hospital 阻挡体积与新断路器；City Defuse 出界插入点与炸弹朝向；Border 碰撞与门 meshlink。

### Hotfix 2（#066，2026-07-30）
- 新增 Dialogue 音量滑杆（Settings › Audio），控制 Hawk、Forge 等 NPC 无线电语音。
- 门把手破门判定区加大。
- 软甲（Body Armor 与组合）改为**首击可被步枪弹穿透**。
- 灯光/激光切物品后保持开启（上一版的临时改动），仍可之后手动关。
- Docter II 红点准星高度修复。
- AI 能听见同伴枪声并互相警戒，也能因彼此靠近而获知玩家存在。
- AI 转向速率不再被行为树覆盖，按难度设置生效。
- 修复若干 Kythera AI 崩溃；Arena 楼梯/Creek 洞口导航网格清理。

### Hotfix 2.5（#067，2026-07-31）
- 回滚导致音频中断的 VOIP 设置改动。
- 修复听服务器（Host Game）下主机切 NVG 时客户端 IR 激光/照明被关。
- 修复看表后切换射击模式音效静音；调整看表与切换射击模式动画混合时间。
- 明确说明：本次**不含** Hotfix 2 提到的 AI 行为与难度调整。

### Hotfix 3（#068，2026-08-25）
- AI 难度（Untrained 到 Veteran）重平衡。
- 晃动、恢复、疲劳三个系统联动调整，跳跃或冲刺后武器晃动明显改善。
- Outpost 进一步优化。
- **PIP Scope Resolution Scale 默认值设为 0.5**（Settings › Video › Advanced › Textures）。
- 修复 MK3 手枪上 Docter II 与 RMR 瞄具不对正。
- 调整角色网格 LOD；低/中/高阴影质量差异重调以改善低设置性能。
- **所有关卡关闭体积雾**，之后会作为独立设置回归。
- Compound 主屋一楼厨房阻挡体积导致 AI 异常，已修。
- VOIP 组件重做；移除 City 的直升机；若干性能相关改动。

## 3. V1.1.0 / Chapter 1（S5、S6）

- Intel Report #034（2026-10-29）：**V1.1.0（含 Chapter 1）定于 11 月 12 日发布**，仍在 UE4。
- 内容：新 Operations hotspot **Persian Gulf**，含 3 个任务，地图为 **Tanker、Rig、Docks**（Docks 为任务做了小改）；首个战役专属 Ready Room；AI 更新（空闲动画、人质与 HVT 行为等）；shoulder-tapping（肩拍）；动画改进；音频调整；新武器与配件；face paint 等。
- 新 hotspot 自 V1.1.0 起各有独立 Ready Room。Northwest Pakistan hotspot（V1.0 上线）会在当地民居内的临时作战中心做简报与整备。
- 民用 AI：在关卡里游荡，发现威胁后跑向最近的**警报面板**按下，再找预定藏身点；警报面板是新的可交互 actor，玩家与 AI 都能触发，拉响警报会发出正式的游戏事件。
- 新 HVT 原型（抓捕机制）：无武装高价值目标由其 AI 小队看守，守卫全倒后 HVT 投降跪下，玩家可上前收押，收押后加入该玩家队伍。
- 友好 AI 原本计划在 Chapter 1（V1.1.0）到位，官方明确说需要更久，Chapter 1 时仍不可用。
- UE5 迁移：GROUND BRANCH 将迁到 Unreal Engine 5.8；V1.1.0 **仍在 UE4**；UE5 迁移是「near-future endeavor」，细节后续公布。

## 4. 改装（S3，官方 wiki.groundbranch.com）

- 两大类：
  1. **非资产 mod（Quick Create）**：在游戏内 Modding → Quick Create 菜单里手工组装「staged mod」文件夹，打包并上传到创意工坊。
  2. **资产 mod（Mod Kit / SDK）**：用 Unreal Engine 4 资产（贴图、材质、静态/骨骼网格、音效）做更高级的 mod，在 Mod Kit 里创建、打包、上传。
- Mod Kit 只能通过 **Epic 游戏商店免费获取**（UE 授权限制），在 Epic 库里搜 GROUND BRANCH 找到 Mod Kit；SDK 含基础系统但不含地图与资产，提供占位网格（如武器）以便调用标准动画与音效。
- SDK 首次随 1034 版本发布；**当前仅支持武器 mod**，其他类型以后加。
- Quick Create 流程：建议用默认 Staged Mod 位置（用户名含非标准 Unicode 字符会破坏 Steam 上传器）；新建 Staged Mod 文件夹会自动建好子文件夹；未完成的 mod 在游戏内显示为 **Mod ID #0** 可随时测试；满意后用最后一屏创建并上传创意工坊；要改已发布的 mod 用 Replace Existing Mod 找到它再传，**Staged Mod 文件夹里当前的内容会整体覆盖**旧 mod；标题/描述/截图可在 Steam 创意工坊网页编辑；要分享或用于服务器需把可见性设为 Public 或 Unlisted。
- 非资产文件类型表（典型位置 / 扩展名 / 说明）：
  | 类型 | 位置 | 扩展名 | 说明 |
  |---|---|---|---|
  | Mission | `GroundBranch/Mission/<Map>/` | `.mis` | 用游戏内任务编辑器创建 |
  | Game mode | `GroundBranch/GameMode/` | `.lua` | 游戏模式 Lua 脚本 |
  | LuaScript | `GroundBranch/Lua/` | `.lua` | 通用/库 Lua 脚本 |
  | Mutator | `GroundBranch/Mutator/` | `.lua` | Mutator Lua 脚本 |
  | Localization | `GroundBranch/Localization/<lang>/` | `.csv` | 本地化文本查表 |
  | Patch | `GroundBranch/Patches/<Category>` | `.png` | 章/臂章图片 |
  | Custom Kit | `GroundBranch/CustomKit/` | `.kit` | 自定义装备 json |
  | AI Loadout | `GroundBranch/AILoadouts/<Type>` | `.kit` | AI 配装 |
- 官方改装站栏目：Quick Create 菜单、非资产文件类型与「condensed」文件名、游戏模式 mod（任务编辑器指南、Lua 库指南）、Patch mod、Mod Kit 安装/概览/内容类型/新建物品/Wwise 自定义音效/创建·打包·上传/武器 mod。
- 社区页（/community）只有少量社区链接（Kits 教程、Steam 上的 patch 创建指南），尚无 Unreal modding 内容。

## 5. 可直接引用的官方数字白名单

- 5 m / 15 m（M67）；2.85 kg / 1 kg（护甲板）；100 m → 200 m（AI 视距）；100 GB → 39.4 GB（安装体积）；30%（晃动降低）；0.5（PIP Scope Resolution Scale 默认）；2 / 4 块板（JPC / MPC）；5+1 / 7+1（M500）；40 / 45 发（RPK / RPK-74）；10 发（MK3）；4.5×（AN/PVS-17C）；10–30 敌人（Extraction）；2 名 captor；3 个任务 / 3 张图（Persian Gulf：Tanker、Rig、Docks）；11 月 12 日（V1.1.0 排期）。

**白名单之外的一切数值（伤害、后坐力、TTK、护甲耐久、射速、价格折扣百分比、玩家数）MUST NOT 出现在正文。**
