# 发现报告 — 2026-11-10 补跑轮（原 04:00 轮 402 中断）

> 岗位：游戏侦察员（`docs/agents/11` / `12`）
> 产物：本报告 + `CANDIDATE-POOL.md` 新增 `#370–#396`（27 个，状态 `待分析`）
> 边界：**只发现 + 硬筛 + 入池**。本轮不评分、不填四维、不查 wiki 竞争、不采词、不建站、不 commit。

## 0. 本轮范围与时刻说明

- **任务编号**：DISCOVERY-2026-11-10（**补跑**）。
- **原轮**：本机 `CST 2026-11-10 04:00`（= 美东 `2026-11-09 15:00 EST` 下午轮）跑到一半因 DeepSeek
  `402 Insufficient Balance` 中断，**侦察轮零产出**，候选池无新增。
- **实际开抓时刻**：本机 `CST 2026-11-10 12:46`（首个 S1 响应落盘）；收尾 `13:02`。
  换算美东 = `2026-11-09 23:46 EST` → `2026-11-10 00:02 EST`，**不在美东 15:00–16:00 窗口内**，
  按「补跑」标注，如实记录，不假装落在原窗口。
- **时刻对结果的影响（可核验）**：
  - 抓取时美东 11-09 当日上架**已完成** → `Released_DESC` 能抓到 **11-09 的 309 条**（上一轮同刻只能抓到 11-08）；
  - 美东 11-10 上架**刚开始** → S1 的 11-10 / 11-11 / 11-12 条目仍是「即将发售」，其中 3 个（#394–#396）
    页显发售日已到（11-09）但 `coming_soon=true`，按 `未发售` 入池并标注。
- **网络**：本机 `store.steampowered.com` DNS 被投毒，`dig @1.1.1.1` = `104.119.106.101`、
  `dig @8.8.8.8` = `23.200.214.95`。本轮实测（全程 `curl --http1.1 --resolve`，**未使用代理**）：
  - **列表页**（`search/results`）：`104.119.106.101` 与 `23.45.138.131` 均可 200；
    单 IP 连续抓取后出现 **HTTP 000 超时**（S2 p300、S4、S5 各一次）→ **换 IP 复验后均 200**，
    按 Profile「单 IP 超时不等于被墙」处理，**未记为缺失**。
  - **`api/appdetails`**：`104.119.106.101` / `23.200.214.95` / `23.41.38.92` 均 000，
    仅 **`23.45.138.131`** 稳定 200；该 IP 连续请求约 8 次后也被限流，隔 1–2 分钟后恢复。
  - **`appdetails` 不支持多 appid**：`appids=a,b` 返回 **HTTP 400**（24 B），只能单个请求。
- **第三方趋势**：SteamDB 直连两 IP 均 **403 Cloudflare**；SteamCharts 200 但榜内全是老作；
  Next Fest 页面 200 但页内 0 个游戏链接 → 三项均按「不可判定」记录，**未编造任何趋势数据**。

## 1. 搜索日志（逐源 URL / HTTP / 响应大小 / 解析结果）

| # | 来源 | URL | HTTP | 响应大小 | 解析结果 |
|---|------|-----|------|----------|----------|
| S1 | Steam Popular Upcoming（即将发售） | `https://store.steampowered.com/search/results/?query&start=0&count=100&dynamic_data=&sort_by=Released_DESC&snr=1_7_7_popularcomingsoon_7&filter=popularcomingsoon&cc=us&l=english&infinite=1` | 200 | 184,217 B | `total_count=1895`，**100 行**；发售日分布 **11-10 = 41 / 11-11 = 38 / 11-12 = 21** |
| S2 | Steam 新发售 `Released_DESC` | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&cc=us&l=english&infinite=1` | 200 ×5 | 209,280 / 218,005 / 212,708 / 204,348 / 206,287 B | `total_count=239,013`，**500 行**；日期分布 **11-09 = 309 / 11-08 = 136 / 11-07 = 55** |
| S3 | Steam 官方 `featuredcategories` | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 200 | 50,610 B | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** / `specials` **10** |
| S4 | Steam `popularnewreleases`（热度新品） | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&filter=popularnewreleases&cc=us&l=english&infinite=1` | 200 | 209,280 B | **与 S2 第 1 页 `cmp` 逐字节相同** → 服务端本轮忽略 `filter`，**不构成独立榜单**，净增 0 |
| S5 | **EA 在营扫描带**（Profile 2026-11-06） | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&tags=493&filter=popularnewreleases&cc=us&l=english&infinite=1` | 200 | 213,504 B | `total_count=14,573`，**100 行**；发售日分布 **11-06 = 49 / 11-09 = 28 / 11-08 = 12 / 11-07 = 8 / 11-05 = 3** |
| S6 | SteamDB（第三方趋势） | `https://steamdb.info/`（`dig` 得 `104.20.34.212` / `172.66.175.250`） | **403** ×2 | 10,260 B（Cloudflare 挑战页） | **不可判定**（未编造 SteamDB 数据） |
| S7 | SteamCharts（第三方趋势） | `https://steamcharts.com/top`（`dig` 得 `104.26.15.100`） | 200 | 43,697 B | 服务端渲染 **25 条 `/app/<id>` 链接**：CS2 / Dota2 / PUBG / Rust / ARC Raiders / Cyberpunk 等老作与长线服务型 → **零候选** |
| S8 | Steam Next Fest | `https://store.steampowered.com/sale/nextfest` | 200 | 70,020 B | 页面为 **February 2027 届预告**，`grep 'app/'` = **0 命中**，游戏位由 JS 动态渲染 → **不可判定（页内无链接）** |
| S9 | Steam `appdetails`（一手字段） | `https://store.steampowered.com/api/appdetails?appids=<id>&cc=us&l=english` | **200 ×186**（1 条传输截断） | 8–30 KB/个 | 187 个目标：**186 完整**；`3445440 Fablery` 返回 12,288 B 截断（未采用）。**多 appid 请求返回 400，不可批量** |
| S10 | Steam 商店页（一手评测） | `https://store.steampowered.com/app/<id>/?cc=us&l=english` | **200 ×27** | 100–200 KB | 27 个入池候选**全部**取到评测摘要（`No user reviews` / `N user reviews` / 好评率） |

> 说明：S4 与 S2 第 1 页**逐字节相同**（`cmp` 无差异），与上一轮「已恢复差异」不同 → 本轮的
> `popularnewreleases` 维度**没有独立信息量**，去重后净增 0，如实记录。
> S6/S7/S8 三项第三方趋势**全部不可用**，本轮**没有任何第三方趋势数据**，候选排序不依赖趋势。

## 2. 硬筛记录

### 2.1 漏斗

| 阶段 | 数量 | 说明 |
|------|------|------|
| 五源抓取行数 | 700 | S1 100 + S2 500 + S5 100（S4 与 S2 p0 逐字节相同，计入 0） |
| 去重后 universe | **656** appid | 跨源重复 44 |
| 与池内重复（appid 命中） | **43** | 未重复入池（见 §4） |
| fresh | **613** | |
| 名称级剔除 Demo / 原声 / 加值包 / DLC / 编辑器 | **114** | `demo` / `soundtrack` / `supporter pack` / `character pack` / `artbook` / `editor` 等 |
| 价格 < $4.99 或 Free | **321** | 首轮优先集门槛（与上轮口径一致，非永久否定） |
| 进入 `appdetails` 核实 | **178** + **9**（S3 `coming_soon` 补抓）= **187** 请求 | 一手取 type / 价格 / 发售日 / EA 标识 / 品类 / 开发商 |
| `appdetails` 有效响应 | **186** | 172 个 `type=game` / **14 个 `type=dlc`**（名称未拦住，靠一手 type 剔除）；1 条截断 |
| 进商店页复核评测 | **27** | 27/27 HTTP 200，评测数**全部一手** |
| **最终入池** | **27** | `#370–#396` |

### 2.2 硬筛排除（代表性）

| 类型 | 例子 | 理由 |
|------|------|------|
| 加值包 / DLC（一手 `type=dlc`） | `ZDSimulator - Shevchenko-Pomichna Route`、`The Hero's Legacy: Exalted Pack / Legacy Pack`、`ORION: Prelude - Progression Pass`、`VALHALLA ARCHIVE: CCG - Archivist Pack / Pioneer Pack` | 非独立游戏 |
| AAA / 大厂 / 授权 IP | **DreamWorks Shrek 2 Remastered**（$26.99）、**Football Manager 27**（$53.99）、**Project Motor Racing: World Endurance Pack** | 已有成熟 wiki 生态 / 属加值包 |
| 成人向 | **Evenicle - Next Fragment Medica**（$25.99）、`GymPup`、`MISHA - Mood Wardrobe` | 类型 + 变现合规风险 |
| VR 独占 | **Arcane Architect**（VR 塔防）、**Crystal Commanders**（VR RTS，含 1v1 在线对战） | VR 受众窄、攻略需求低 |
| 视觉小说 / 叙事短篇 | **TORAWASE: The Girl in the Mirror**、**The Great Sassanelli – An Interactive Novel**、**Metro Resonance**（页显 30 分钟流程） | 类型硬筛 / 内容体量不足 |
| 工具 / 非游戏 | `Foundry`（Game Development）、`Agentia`（Audio/Video Production）、`RPG Portrait Generator`、`Spiroshader`、`Piano Glow`、`Virtual Pager by K3N`、`Errant Ant`（Education/Utilities） | 不产出攻略需求 |
| 纯竞技 / 对战向 | **Shademarch**（async PvP 自走棋）、**Another Card Game**（MMO 卡牌）、**DNA FIGHT**（格斗 + 换装）、`Battle Runes of Metalaria`（LAN PvP）、`Rotaliate`（Elo 排行竞速） | 攻略需求以 meta 数据为主，非单页攻略 |
| 超休闲 / 放置 / 三消 / 找物 | **The Cinder Throne**（Idler RPG）、**Tainted Tide**（三消战斗）、`Crystal Cascade`、`Rogue Runes`、`Math Marsh`、`Santa's Workshop: Tidy Up` | 无可拆解系统 |
| 内容薄 / 短体验 | `ROK Reserve Force`（描述仅一句）、`Leviticus`（弹幕小品）、`VOXFRAG`、`ColdBurn`（街机射击）、`Beach Side Chaos`（横版清关） | 内容体量不足 |
| 老作 / 重发 | **Signs of Life**（appid `263200`，2014 年首上）、**Avalon: Legacy Edition**（1998 DOS 重制） | 发售超 6 个月且无重大更新 |
| 已建站 | **DREADMOOR**（appid `3629430`，11-09 EA） | 池内 **#43 已建站**（dreadmoorwiki），不重复入池 |

> 说明：$4.99 门槛沿用上轮「首轮优先集」口径，**不是永久否定**——这些候选仍在 Steam 榜内，
> 后续轮次可再评估；本轮不入池只为控制下游分析量。

## 3. 新增候选详表

> 字段口径：名称 / 发售日 / 价格 / 品类 / EA 标识 / 开发商 均为本轮 `appdetails` 一手读取（S9）；
> **评测数与好评率为商店页一手读取（S10，27/27 HTTP 200）**；愿望单 Steam 不公开 → **全部不可判定**。
> 「系统可拆解点」来自商店页 `short_description` 与品类，仅作**留下理由**，**不是供给已核验**，下游按双源规则复核。

| # | 游戏 | 类型 | 上线日 | 价格 | 阶段 | 评测（一手） | 系统可拆解点（侦察级） | 疑点 |
|---|------|------|--------|------|------|------|------------------------|------|
| 370 | Heavensmith: Dungeon Unbound | 回合制地牢 RPG + 村庄经营（EA）（起源工作室） | 2026-11-08 | $7.19 | EA | 12（91%） | 五职业技能树 / 材料决定装备属性 / 5 人队伍 / Boss 战 / 村庄建设与同伴羁绊 | 评测仅 12 条，样本小 |
| 371 | Renegades | 队伍 RPG + 卡组构筑战斗（EA）（Asarion Games） | 2026-11-09 | $11.24 | EA | 0 | 五英雄各自独立卡组 / 每战选 3 人 / 章节化王国崩坏战役 | 0 条评测，战斗深度未验证 |
| 372 | Warehouse Bots | 仓库物流自动化模拟（Short Story Games） | 2026-11-09 | $12.74 | 已发售 | 2 | 机器人车流调度（路牌+信号灯）/ 订单管理 / 仓库扩建 / 仓储分区 / 设备升级 | 2 条评测；通用词 Warehouse 撞名 |
| 373 | Industry Unbound：无界工业 | 无限画布工厂自动化策略（EA）（TU HENGYU） | 2026-11-09 | $5.94 | EA | 0 | 采矿与物流路由 / 电力平衡 / 供给聚落 / 科技研究 / 自维持行星工业 | 0 条评测；中英名混排，锚定词需人工核 |
| 374 | The Ant Game | 蚂蚁殖民地实时模拟（EA）（devappler） | 2026-11-06 | $9.99 | EA | 2 | 气味觅食路径 / 自主挖巢 / 育幼 / 与甲虫蜘蛛及敌对蚁群争夺 | 2 条评测 |
| 375 | Deadlight: A Zombie Chronicle | 末日幸存者管理生存（EA）（ZiBa Entertainment） | 2026-11-06 | $7.19 | EA | 5 | 每日工作分派 / 外出搜粮搜燃料 / 夜间守门 / 逐人代价的道德取舍 | 与 2012 年同名《Deadlight》撞名，采词须加副标题锚定 |
| 376 | Aldmark Calls for Aid | 中世纪守城策略（EA）（Studio Miley） | 2026-11-09 | $12.74 | EA | 4 | 城墙与野战双向指挥 / 轮间点烽火选援军 / 败仗跨轮留痕 | 4 条评测 |
| 377 | BULWARK: Hold the Heart | 实时守城 RTS（潮水防守）（Revexa Games） | 2026-11-09 | $11.99 | 已发售 | 0 | 经济建造 / 编队与网格热键 / 25 关战役 / 三阵营 | **与池内 #259 `Bulwark`（2D 塔防，已因需求门禁放弃）撞词**，不同游戏；BULWARK 为生造词 |
| 378 | Project Tomorrow | 基地建造生存 + 地形改造（EA）（Advance Nine） | 2026-11-09 | $5.94 | EA | 29（100%） | 地形改造 / 制作链 / 基地防御 / 废土复苏 | 29 条评测为本轮最高，但样本仍小 |
| 379 | MultiScope Air Traffic Control | 进近雷达管制模拟（EA）（Scope Studios） | 2026-11-07 | $16.99 | EA | 16（93%） | 排序与间隔 / 语音或面板下达指令 / 冲突调配 | 题材极窄；缩写 ATC 撞名 |
| 380 | The Nugget | 澳洲内陆淘金勘探生存（EA）（OverLKD Studio） | 2026-11-08 | $11.99 | EA | 1 | 探测器调参 / 挖靶 / 洗矿 / 食物水热燃料 / 营地维护 | 1 条评测；The Nugget 通用名撞名严重 |
| 381 | Mystery Cargo: Auction Tycoon | 盲盒货柜拍卖经营（daiyongxiang） | 2026-11-09 | $5.99 | 已发售 | 1 | 竞价博弈 / 刮开逐件揭货 / 留用或转卖 | 1 条评测 |
| 382 | Byte Store Simulator | 游戏店 + 网吧经营（EA）（Nova Lima Studio） | 2026-11-08 | $8.99 | EA | 0 | 进货上架 / 定价 / 收银 / 网吧机位排布 / 店装设计 | 0 条评测；与池内 #356 TechStore Simulator 同赛道 |
| 383 | Console Repair Simulator | 主机维修店经营（EA）（Lazy Brothers） | 2026-11-08 | $5.99 | EA | 0 | 收售议价 / 拆机逐螺丝 / 故障诊断换件 / 翻新评级转卖 | 0 条评测 |
| 384 | Football Academy Simulator | 足球青训学院经营（EA）（Kiki Games） | 2026-11-06 | $11.04 | EA | 21（90%） | 训练计划 / 球员成长 / 器材租赁 / 设施维护 / 体育用品店 | Football 类词竞争厚，需分析员核 |
| 385 | Kebab Dynasty | 烤肉店经营模拟（GoudaGuy） | 2026-11-08 | $6.49 | 已发售 | 0 | 定价 / 雇工 / 出餐 / 清洁 / 装修升级 | 0 条评测；餐饮模拟同质化严重 |
| 386 | 问道九州 | 像素修仙 RPG（WU HUI CHEN） | 2026-11-09 | $15.00 | 已发售 | 0 | 炼气→渡劫境界 / 200 技能 72 术法 / 御剑十域 / 自建宗门（建筑·弟子·守山门） | 中文名，英文攻略需求与本地化待核；0 条评测 |
| 387 | Striving for supremacy in the Three Kingdoms | 三国题材策略（CXC STUDIO） | 2026-11-06 | $13.49 | 已发售 | 36（97%） | 势力经营 / 外交与战争 / 历史剧本 | 超长英文名 + Three Kingdoms 通用词，SERP 污染重 |
| 388 | Slimies | 俯视动作 Roguelike（Ghoul Cave） | 2026-11-09 | $7.19 | 已发售 | 1 | 吸收进化 / 每轮成长 / 解锁史莱姆与道具做构筑 | 1 条评测；Slimies 为生造词 |
| 389 | Da Bridge Troll | Roguelike 生存模拟（巨魔守桥）（Staple Studios） | 2026-11-09 | $8.99 | 已发售 | 0 | 吃 / 收过路费 / 放行 三角权衡 / 饥饿·贪婪·声望 / 捕食者或守护者分支 | 0 条评测 |
| 390 | Revenant Survivors | 暗黑风割草动作 Roguelite（EA）（Mongma Studio） | 2026-11-09 | $9.59 | EA | 2 | 吸魂成长 / 偷 Boss 技能 / 夺舍 Boss / 装备构筑 | 2 条评测；Survivors 类词竞争厚 |
| 391 | The Hero's Legacy | 像素 ARPG + 弹幕合作（EA）（CraftingBenchGames） | 2026-11-09 | $13.39 | EA | 6 | 掉落与 BD 构筑 / 软核与硬核分离 / 单机·联机·LAN·四人分屏 | 6 条评测；通用名撞名 |
| 392 | Obsidian Tower | Roguelike 塔防（六边程序地图，EA）（Tsundoku Enterprises） | 2026-11-08 | $7.99 | EA | 0 | 弩/喷火/特斯拉/迫击炮塔 / 火毒冰电组合 / 波间抽卡 | 0 条评测 |
| 393 | Tome of Talis: A Dice Conquest Game | 骰子 Roguelite 构筑（Technopath Games） | 2026-11-09 | $12.74 | 已发售 | 3 | 骰子招募 / 法术施放 / 指挥官挑战线 | 3 条评测；Talis 生造词 |
| 394 | Scrapline | 第三人称波次生存 Roguelite 射击（Tenth Studio） | 2026-11-09（页显，未解锁） | `[待确认]` | 未发售 | 0 | 武器形态（反弹/炮塔/燃烧/爆破）/ 20 角色取舍 / 打捞经济 | 页显 11-09 但 `coming_soon=true`、无价格；价格与需求不可判定 |
| 395 | TALES: INK GUARDIAN | 2D Roguelike（墨与植物主题，EA）（OSSE） | 2026-11-09（页显，未解锁） | `[待确认]` | 未发售 | 0 | 技能+遗物+植物能力三系组合 / 每轮随机构筑 | 页显 11-09 仍未解锁；价格不可判定 |
| 396 | Ironline | 交通公司经营（铁路/电车/轮船/邮机，EA）（John Nicholson） | 2026-11-09（页显，未解锁） | `[待确认]` | 未发售 | 0 | 铺轨与线路规划 / 城镇增长 / 矿山农场工厂产业链连接 | 页显 11-09 仍未解锁；价格不可判定 |

**分布**：本轮 27 个候选 = **EA 15**（370/371/373/374/375/376/378/379/380/382/383/384/390/391/392）
+ **1.0 已发售 9**（372/377/381/385/386/387/388/389/393）+ **未发售 3**（394/395/396）。
未发售候选按 Profile 预期大概率卡在「需求不可判定」，下游不应期待 ≥20 可归因数，除非有可核验 demo。

### 3.1 阶段标注（Profile 2026-11-06 MUST）

- `stage: EA` / `stage: 已发售` / `stage: 未发售` 已写入池内每行「证据」列。
- **EA 更新活跃度未复核**（本轮未跑 S11 `ISteamNews`）→ 15 个 EA 候选是否「在营（3 个月内仍有更新）」
  标 `[待确认]`，下游如需可按 appid 补查（`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=<id>&count=5`）。

### 3.2 已一手核实但本轮未入池（次优先，供分析员按需取用）

> 这 9 个都过了硬筛且有 `appdetails` 一手字段，只是与已入池候选**同赛道重复**，本轮各赛道只取一个代表。
> **未写入候选池**，若主 Agent 判断需要，请再次派发入池（避免侦察员单轮把池水位推得太高）。

| appid | 游戏 | 类型 | 上线日 / 价格 | 未入池理由 |
|-------|------|------|---------------|------------|
| 5401840 | ALife: Becoming | 科幻自动化沙盒（EA） | 2026-11-09 / $6.69 | 与 #373 Industry Unbound 同为自动化赛道 |
| 5056320 | Fantorob | 机器人组装 + 回合制怪物养成 RPG | 2026-11-09 / $7.00 | 与 #370/#371 RPG 赛道重复 |
| 4993270 | Palisade | 实时领地对推策略 | 2026-11-09 / $11.04 | 与 #376/#377 守城/对推赛道重复 |
| 4981220 | Loop Defense: Acquisition Protocol | 科幻塔防（自设计敌人路线） | 2026-11-09 / $5.59 | 与 #392 Obsidian Tower 塔防赛道重复 |
| 4541350 | Fraga | 回合制战术 Roguelite（凯尔特神话） | 2026-11-09 / $6.79 | 战术类已由 #369 之外的同类覆盖 |
| 5345650 | ASCENT: MASKLINGS | 3D 动作 Roguelite | 2026-11-09 / $8.99 | 与 #388/#390 动作 Roguelite 重复 |
| 5200930 | Dice Kingdoms | 骰子 Roguelike 策略 | 2026-11-09 / $8.09 | 与 #393 骰子构筑重复 |
| 5451020 | Gotching | 生物本能养成（17 种本能 / 跨轮变异感知） | 2026-11-08 / $4.99 | 机制独特但极窄，留作备选 |
| 4987630 | Billionth Soul | 世代飞船殖民地卡牌构筑 | 2026-11-09 / $6.99 | 与 #393 卡牌构筑重复 |

## 4. 与池内去重命中（appid 43 个 + 名称 1 个，未重复入池）

**appid 命中 43 个**（`store.steampowered.com/app/<id>` 与池内既有行比对）：
`724930 Last Chickenburg`(#355) / `1818480 Midwest 90: Rapid City` / `2210880 Please Handle Gently`(#350) /
`2378230 Neo Junk City` / `2487190 Main Sequence`(#201) / `2638080 Annihilated`(#80) /
`2822740 ONE FENIX DOWN`(#341) / `2948120 Cursed Profit`(#345) / `3051060 天启异境`(#358) /
`3129790 Pocket Legend`(#366) / `3218570 TANUKI: Pon's Summer` / `3433110 Cinema Theater Tycoon`(#338) /
`3504050 Hillthorn` / `3609100 Hero Slayers` / `3669620 Warhammer Survivors` / `3710120 Potion-making` /
`4077320 Cardaire`(#365) / `4096910 Void Reaver`(#342) / `4114080 StateOS`(#364) / `4145780 Abracademia`(#362) /
`4165740 Vena`(#363) / `4218360 Wall World Strategy` / `4521650 Farm & Feast` / `4559930 Oboro no Ichi` /
`4576490 Casualties: Unknown`(#306) / `4611240 Music Manager`(#340) / `4658010 The Resonance Initiative` /
`4684790 Vossarium`(#351) / `4685680 Italian Street Food Simulator` / `4726670 Direlands`(#343) /
`4755250 ROMUL`(#346) / `4864810 Wild Hive`(#339) / `4911350 Gods of the Grid`(#353) /
`5037170 Timberline Factory` / `5041480 Crowns of Medieval Europe` / `5118500 Safari-TV`(#178) /
`5175310 Worst Class Ever` / `5179680 The Last Helm`(#349) / `5201710 Graduate School Simulator`(#354) /
`5209760 Warlords`(#359) / `5388400 The City`(#348) / `5452650 Draemony`(#344) / `5467860 TechStore Simulator`(#356)

**名称命中（appid 去重漏网）1 个**：`3629430 DREADMOOR` → 池内 **#43 已建站**（dreadmoorwiki），
`appdetails` 确认 11-09 EA 上线、$17.99、36 条评测（97%）→ **已建站，不重复入池**。

**同名误命中 3 个**（grep 命中但非同一游戏，已人工排除）：
`DIG`（命中叙述文本中的 "dig 取 IP"）/ `Rend`（命中叙述文本）/ `Greedy`（命中 #240 Greedy Little Kingdoms）。

## 5. 疑点与 `[待确认]` 汇总

1. **评测数全部一手可取**（本轮 S10 通道稳定，27/27 HTTP 200）——这是本轮相对上轮的改善；
   但**新游评测量普遍 0–6 条**，`评测 0` **MUST NOT** 当「无需求」定论（Suggest 收录滞后 7–14 天）。
2. **愿望单全部不可判定**：Steam 不公开，本轮无第三方可信估算，一律未写。
3. **EA 更新节奏未复核**：S11 `ISteamNews` 本轮未跑，15 个 EA 候选「是否在营」标 `[待确认]`。
4. **撞名风险（采词时必须人工核锚定词）**：`Deadlight`（2012 同名作）、`BULWARK`（**池内 #259 Bulwark 已放弃**）、
   `Renegades`、`The Nugget`、`The Hero's Legacy`、`MultiScope ATC`、`Warehouse`、`Three Kingdoms`。
5. **中文团队 / 中文名**：`问道九州`、`Industry Unbound：无界工业` 的英文攻略需求与本地化程度待核。
6. **页显发售日已过但仍未解锁**：`#394 Scrapline` / `#395 TALES: INK GUARDIAN` / `#396 Ironline`，
   三者 `coming_soon=true` 且无 `price_overview` → 价格与可玩性均 `[待确认]`，复采时先复核解锁状态。
7. **第三方趋势全缺**：SteamDB 403、Next Fest 页内无链接、SteamCharts 全老作 → 本轮**零趋势数据**，
   候选顺序仅为榜位 + 品类 + 价格，**未使用任何趋势推断**。

## 6. 边界声明

- 本轮**未给四维分数、未跑 6 条 SERP 竞争查询、未采关键词、未建站、未 commit**。
- 所有候选均带 **Steam 商店页证据链接**；未核实字段一律 `[待确认]`，**未编造** wishlist / 评测 / CCU / 价格 / 发售日。
- 报告中每个数字都可追溯到 §1 的某条请求（HTTP 码 + 字节数）或本次落盘的一手响应。
- 数据仅供下游候选分析员（`22` / `23`）初筛与评分。
