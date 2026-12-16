# TYR — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-16**（除另注）。层级：**A 官方** / **B 社区与媒体**。
> 对应矩阵：`keyword-results/tyr-matrix.md`（P0 8 篇 + P1 `ikarus-guide` + `/tier-list` + `/faq`）。
> 口径：所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 抓取通道说明：本机 DNS 对 Steam 有投毒，`store.steampowered.com` 用 `dig +short @8.8.8.8` 取真实 IP 后 `curl --resolve`；`appreviews` 端点返回 302 不可用，评测数取商店页 HTML 的公开摘要（O5）。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 + appdetails API
- URL：https://store.steampowered.com/app/2445260/Tyr/ ；https://store.steampowered.com/api/appdetails?appids=2445260&l=english&cc=us
- 抓取日期：2026-12-16（HTTP 200；API success:true）
- 关键字段：
  - `name`: **Tyr**；`steam_appid`: **2445260**；`type`: game；`is_free`: **true**。
  - `developers`: ["**Stoke Games**"]；`publishers`: ["**Stoke Games**"]；`legal_notice`: "© 2026 Stoke Games"；`support_info.email`: hello@stoke.games；`website`: https://playtyr.com。
  - `release_date`: {"coming_soon": false, "date": "**Sep 2, 2026**"}。
  - `genres`: Action / Indie / Strategy / Free To Play / Early Access。
  - `categories`（完整）：Multi-player、PvP、Online PvP、Steam Trading Cards、In-App Purchases、Camera Comfort、Color Alternatives、Custom Volume Controls、Playable without Timed Input、DualShock Controller Support、DualSense Controller Support、**Partial Controller Support**、Family Sharing。
  - `platforms`: {"windows": true, "mac": false, "linux": false} → **仅 Windows**。
  - `short_description`: "Don't hold W. Tyr is a multiplayer tank shooter where positioning, trigger discipline, and the right build are what's needed to win."
  - `detailed_description` 要点（原文可核）：tank shooter where **positioning, strategic decision-making, and mastery of unique abilities** win；TANKS：specialized armored vehicles and pilots，**treaded and hover tanks**；CUSTOMIZATION：每车独立 **tech tree**、**ammo & component slots**，满级解锁 **keystone tech** 改变 personal meta；ABILITIES：examples — **blink** several vehicle lengths、**sonar pulse** to spot enemies、**overcharge its engine to ram**；ASYMMETRIC VISION：only visible when within range or while making enough noise；STRATEGY：run and gun gets punished by careful positioning and slow, deliberately placed shots to disable enemies。
  - `supported_languages`: **English**（`*` 完整音频）、German、French、Polish、Portuguese - Brazil、Russian、Spanish - Latin America。
  - `dlc`: [**4812130**]（Tyr Founder's Pack）；`movies`: 8（含 "Tyr Quickstart Guide" 257392459、"Terrapin Trailer"、"Core Trailer - New Map"、"Tyr Early Access Release Trailer"、"Tricera Trailer" 等）；`screenshots`: 13。
  - `pc_requirements.minimum`：64-bit；OS **Windows 10/11 (64-bit)**；Processor **Intel Core i7-8700K / AMD Ryzen 5 5600X**；Memory **8 GB RAM**；Graphics **NVIDIA GeForce GTX 1070 / Radeon RX 580**；DirectX 12；Network **Broadband Internet connection**；Storage **4 GB**。
  - `pc_requirements.recommended`：Windows 10/11 (64-bit)；同 CPU；**16 GB RAM**；**NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600 XT**；DirectX 12；Broadband；4 GB。
  - 商店页 popular tags：Free to Play、Action、Indie、Tanks、Strategy、PvP、Vehicular Combat、Early Access、Team-Based、Multiplayer、Futuristic、Tactical、Shooter、Sci-fi、Third Person、Third-Person Shooter、3D、Military、Stylized、Hero Shooter。

### O2：A 官方 — Steam News API（官方公告 52 条，2025-10-28 → 2026-12-10）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2445260&count=60&maxlength=0&format=json
- 抓取日期：2026-12-16（HTTP 200，52 条）
- 时间线（标题 / 关键点，逐条可核）：
  - **2026-05-18 / 05-29 / 06-12 / 06-25 / 07-10 / 07-16 / 07-30 / 08-13** 系列 playtest 公告：公开 playtest 窗口反复延长（7/10 公告 "playtest now ends August 16th, 2026"；8/13 "Full Stack weekend, our next playtest"）。
  - **2026-07-30**「Tyr's latest patch adds Seeker, Vehicle Mastery, and more」：**Seeker** 进 Alpha Program（小型轻坦，速度/侦察/追踪；能力部署 **snitch** 追查并 ping 范围内最近敌人，无敌人时 loiter 并在探测到目标后激活；Alpha 车用 WIP 模型）；**Vehicle Mastery** 21–30 级称号；新皮肤 Arbalest Zero / Maul Reentry / Atlas Kingmaker / Kestrel Venom；不删档。
  - **2026-08-13**「Full Stack weekend…」：Rook 炮盾弱点装甲 60→50mm；**Helio** 前部内甲/车尾/炮塔后部更易辨认，炮塔 "ear" 装甲 65→45mm；Tempest 最大速度 44→46、倒车 20→28；Ikarus 俯冲循环削弱。
  - **2026-08-27**「Tyr enters Early Access on September 2nd, 2026」：EA 9/2；**免费游玩**，只卖外观，不出售坦克/付费内容/booster；**Founder's Pack $14.99**（3,000 Gold + Founder 称号 + Golden Founder 吊饰；100 Gold = $1；$30 价值）；EA 计划约 **12 个月**，EA 结束后不再以现形式提供 Founder's Pack；**不删档**；Ranger 出 Alpha；新增 3 个组件：**Redirector Gear**（车体旋转 +10%，装填时翻倍）、**Overflow Shunt**（每持 10 能量 +1% 伤害）、**Cascade Gate**（>50 能量用技能后 15 秒内所有能量获取 +35%）；**ping wheel**（按住 T，小地图 V，点击 ping）；Medals；碰撞重构；PlayTyr.com 社区目录；月度锦标赛 $1,300/$700/$250/$250。
  - **2026-09-02**「Tyr is now available in Early Access」：EA 上线；所有时间在线；无 pay-to-win；Founder's Pack；不卖高级弹药/消耗品；无 Battlepass。
  - **2026-09-04**「[UPDATED] Weekend Ranked timing & Ranger's graduation」：Ranked 需至少 **2 台 20 级坦克**；**仅 20 级坦克可进 Ranked**；**Alpha Program 坦克不可进**；Ranked Teams 需 **8 人满队**；Ranked Solo/Duos 周末窗口；Ranger 出 Alpha，Alpha 进度保留、进正式阵容后需重新解锁。
  - **2026-09-10**「Week one of Early Access…」：首周目标 1,000 同时在线，实际 3,000–4,000，无付费营销；Discord 要求将移除（9/24 实装）；Siphon Shells 治疗 20→18；Seeker 履带装甲 12→16mm；Ikarus 增强。
  - **2026-09-18**「Ranked Solo / Duos is now live…」：仅 20 级坦克可打 Ranked，至少 2 台 20 级；Ranked Teams 周日 3 小时；squads 永久扩到 8 人（下周）。
  - **2026-09-24**「Tyr gets new map (Core), full Squad support, Discord decoupling and more」+ Patch Notes 9/24：**Core 地图**（夜晚工业废墟：报废铁路场、半埋管道、窄巷；中心庭院适合重坦；可绕铁轨/crystal field 侧翼；山丘适合狙击）；**Standard 队列 Squad 最多 8 人**、匹配优先等大 squad；**Clan 无需 Discord**（Clan Scans/排行榜/成员列表；可选用 Discord 聊天；Alpha Program 仍需 Discord）；组件改动 Kinetic Absorber 1→1.5s、Hull Bellows 75→85、Redirector Gear 10→12%、Shell Charger 7.5→8.5；replays 默认存最近 10 局；XeSS 3.2.0 + DLSS/FSR；12 个新 horns；2 个 kill effects；Alecto 等平衡。
  - **2026-09-30**「Patch Notes 9/30/26」：区域加速器 Global Accelerators 欧洲灰度；ping 报告改进。
  - **2026-10-08**「Mid-month balance…」+ Patch Notes 10/8：**Weakness Analyzer 1s→0.5s**（临时）；**Ark 能力冷却 7s→14s**；**Atlas 基础装填 13s→14s**，装填节点 0.3/0.6/0.9/1.2/1.5 → 0.2/0.4/0.6/0.8/1.0，两个血量节点下调；**Ranger Regenerative Suspension 能量 2→3**；**Ikarus** Flight Form Aim +30%→+40%，Shell Damage 节点 1/2/3/4/5→2/4/6/8/10；**10/15 平衡理念文**（「增加 viable choices」而非把所有车削平；Atlas 保留重甲、Ranger 保机动、Alecto + Weakness Analyzer 坦承反应太慢；组件跨车共享导致互动复杂）。
  - **2026-10-22**「Tricera joins the roster, Contracts arrive, and Ranked resets」+ Patch Notes 10/22：**Tricera 转正**（重坦，上装甲极强、下车体脆弱，找 hull-down 位；**Smoke Wall** 烟墙阻止敌人透过烟点亮；新组件 **Densifier**：弹开敌方炮弹 +16 最大生命并治疗等量，被击中触发一半；Primeval 皮肤）；**Contracts**（同时 1 个；助攻、用指定坦克/职业打伤害、累积胜场等；奖励 Silver/Salutes/Gold/外观掉落；完成可解锁契约图作主菜单背景）；**Ranked Pre-Season 1** 开启（约 2 个月一季；奖励：Gold 50 Gold、Platinum 称号+50 Gold、Diamond 称号+50 Gold、Master 称号+100 Gold、Grandmaster 称号+250 Gold；按赛季最高段位发奖）；Clan 上限 20→50；**系统改动**：黄色护甲阈值 10%→25% 装甲厚度并调整各车厚度、**灌木伪装加成 50%→40%**、**穿灌木被发现时间 4s→8s**、**开火失去伪装 (5+0.6×Camo)→(15+0.4×Camo)**、伪装上限在开火失伪装之后生效、Last Stand 触发 3 人→4 人（仍要求多 2 敌）、悬停倾斜修复（静止才行）、禁入区改为倒计时 10s 后灼烧；**Glade 原型图**仅 Custom Games；Win 侧交换；**Deadeye 更名 Parallax**；Alecto 血量 1000→1050 等。
  - **2026-11-09**「Tyr gets a small balance patch and a new Alpha Program tank is coming soon」+ Patch Notes 11/9：**Parallax 穿深 80mm→70mm**；**Valor 治疗 150%→160% 基础弹伤**；**Hull Bellows 85→95**；新 Contract；Ranked MMR 计算回退到 Pre-season 1 之前，duo 双方按高分者 MMR 计算；预告新 Alpha 坦克与 Salutes 改进、德语本地化。
  - **2026-11-19**「Terrapin, new cosmetics, better pings...」+ Patch Notes 11/19：**Terrapin 进 Alpha**（首台 casemate/无炮塔：慢速装甲坦歼，固定炮有少量左右射界，高穿深高单发伤害；能力展开侧甲板直到被 3 发击穿或取消）；**Map Influence**（Influence Chit 来自 Territory Scans 与 Contract 挑战奖励；点模式旁 Influence 选图；多人影响时 **garage rating** 高者生效，其余不扣 Chit）；**garage rating**（坦克/组件/弹药/外观都计入）；Last Stand 触发 4 人→3 人（仍 +2 敌）；**Weakness Analyzer 1.0s→1.5s**；**Fabricator 只造三级弹**；**Duplicator 只复制副弹**；**Adaptive Hardening 叠满 20s→40s**；ping 改进（小地图 ping wheel、ping feed 5 条）；FoV 步长 5；Expand Minimap Hold/Toggle；12 个新 horns（7 Gold / 5 scans）、16 个稀有皮肤（仅 scans/caches）；Contracts 时长延长、要求下调；Alecto 生命 1000→1050；Wind Valley 灌木调整；Glade 地图调整。
  - **2026-11-24**「A first look at The Ignite Update and a new map, Expanse」：EA 三个月回顾（首月 DDoS 攻击）；**The Ignite Update** 预告；**Expanse** 地图（大型开放地图、起伏地形、重坦走廊、大桥与隧道下掩体、适合狙击）；改每周 dev 更新；**Ranked 不开放 Map Influence**（即将改）；降低 Influence Chit 扫描掉率。
  - **2026-12-03**「Meet Pyre: A new Alpha tank coming in the Ignite Update」+ Patch Notes 12/3：**Alecto** 炮塔炮盾 40→22mm、车体 12→11mm（HE 可 overmatch）；**Phantom** 俯仰 -5/+5→-8/+8；**Seeker** 能力消耗 40→33；**Tempest** 能力消耗 33→25；**Terrapin Shell Break** 基石能量 6→10；新增语言 **西语（拉美）/法语/波兰语/葡语（巴西）/俄语**；修复 Atlas 俯角 -10 度；**Pyre** 新 Alpha 中坦（正面装甲不错、尾部有大型油箱等致命弱点；能力投掷**火焰迫击炮**：不伤坦克但清灌木、留下焦土减速所有坦克（敌我皆然）；克制 Ark 等灌木位）；**Salute Banners**；Ignite 本月晚些时候上线。
  - **2026-12-10**「Fuse to graduate from Alpha Program, and Tyr's Holiday Event previewed」：**Ignite Update 2026-12-17 上线**（"our biggest update to Tyr yet"）：Expanse、Salute Banners、**Pyre**、**Fuse 从 Alpha 转正**（进入解锁轨道，可用 Experience 或 Silver 解锁；保留 Alpha 进度/科技树；可进 Ranked 与锦标赛；新 Spec Ops 皮肤/语音/吊饰）、**新 Ranked 赛季**、**节日活动**（打比赛、完成 Territory Scans 解锁节日外观；元旦登录送 fireworks kill effect）；Ignite 后团队短暂休假，**2027-01 月中平衡补丁**回归；12/12 锦标赛：4 轮瑞士轮 + 8 队单败淘汰，瑞士轮每胜每人 25 Gold，总奖金 $2,500（1st $1,300 / 2nd $700 / 3rd $250 / 4th $250）。

### O3：A 官方 — Steam DLC appdetails（Tyr Founder's Pack，appid 4812130）
- URL：https://store.steampowered.com/api/appdetails?appids=4812130&l=english&cc=us
- 抓取日期：2026-12-16
- 关键字段：`name`: **Tyr Founder's Pack**；`type`: dlc；`is_free`: false；`price_overview`: **$14.99**（1499 USD）；`release_date`: **Sep 2, 2026**；`short_description`: "The Tyr Founder's Pack is a way to support development and get some cool stuff in the process."

### O4：A 官方 — Steam Deck 兼容性 API
- URL：https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2445260
- 抓取日期：2026-12-16（HTTP 200）
- 关键字段：`resolved_category`: **2（Playable）**；`resolved_items` 提示：默认手柄配置非完全可用、手柄图标不匹配 Deck 设备、文本输入不自动调出键盘、界面文字不清晰（InterfaceTextIsNotLegible）。

### O5：A 官方 — Steam 商店页 HTML 公开评测摘要
- URL：https://store.steampowered.com/app/2445260/Tyr/
- 抓取日期：2026-12-16
- 关键内容：All Reviews **Very Positive**，**4,292 user reviews**；页面显示 **763 user reviews**（近期窗口）；公开标签含 Free to Play / Tanks / PvP / Vehicular Combat / Early Access / Team-Based / Tactical / Third-Person Shooter / Hero Shooter。

---

## 社区与媒体源（B 级，用于补充与对照，不作官方事实）

### B1：B 社区 — TyrHQ（tyrhq.com 专属攻略站）
- URL：https://www.tyrhq.com/guides/advanced-spotting-guide ；https://www.tyrhq.com/guides/armor-and-modules ；https://www.tyrhq.com/builds/browse
- 抓取日期：2026-12-16（站点被 Vercel Security Checkpoint 保护，正文经 WebSearch 摘要读取，标社区来源）
- 可引用要点：Advanced Spotting Guide 提到 **400m 基础点亮**、**80% 伪装上限**、灌木与视线规则、全车伪装评级表；Armor & Modules 提到各车穿深范围 **50mm（Ikarus/Fuse）至 90mm（Ark）**、摆角、弱点、**7 类模块**（ammo rack、engine、treads 等）；builds/browse 为社区分享的每车构筑。
- 口径：这些具体数值**未在 Steam 官方公告中逐条出现**，正文一律标 "community-reported"。

### B2：B 媒体 — Destructoid「Tyr tanks tier list: Best ones to use」
- URL：https://www.destructoid.com/tyr-tanks-tier-list/
- 抓取日期：2026-12-16（WebSearch 摘要）
- 要点：S-tier Ikarus、Ark、Atlas；A-tier Alecto、Kestrel、Arbalest、Tempest、Valor、Fortis；B-tier Phantom、Rook、Maul（榜单为媒体编辑观点，非官方数据）。

### B3：B 媒体 — tposegaming「Tyr Tanks Guide All 18 Tanks, Abilities and Best Builds」
- URL：https://tposegaming.com/tyr-tank-game-guide-all/
- 抓取日期：2026-12-16（WebSearch 摘要）
- 要点：列 18 台坦克（6 轻 / 7 中 / 5 重）及能力/构筑；部分能力映射与官方公告一致（Alecto blink、Ikarus flight、Phantom cloak、Ark bush、Valor heal、Tempest teleport、Ranger ramp、Atlas sonar、Fortis mines 等），其余在正文只引用官方已确认表述。

### B4：B 社区 — Steam 讨论区「Ranking the tanks for casual」
- URL：https://steamcommunity.com/app/2445260/discussions/0/564794139170015429
- 抓取日期：2026-12-16（WebSearch 摘要）
- 要点：玩家讨论 Phantom、Fortis 在休闲局的表现，与媒体榜单存在分歧 → 正文只作为「社区存在分歧」的佐证。

### B5：B 社区 — tyrstats.com / Steam 讨论区
- URL：https://tyrstats.com/ranked
- 抓取日期：2026-12-16（WebSearch 摘要）
- 要点：第三方排位数据站存在（仅作社区工具提及，不引用其数字）。

---

## 事实缺口清单（[Unconfirmed]）

1. **正式版（1.0）发售日期**：官方只写到 EA 计划约 12 个月（2026-08-27 公告），未公布具体日期。
2. **开发引擎**：Steam 页面与公告未说明（词表有 `tyr game engine`，不写猜测）。
3. **官方总坦克数**：官方公告按补丁逐台提及，未给「当前共 N 台」总数表；本页按逐条公告计数并标「截至 2026-12-16」，社区媒体称 18 台（口径含/不含 Alpha 不同）。
4. **默认键位全表**：官方只确认 T ping wheel、V 小地图、W 前进（slogan）；其余键位未公布。
5. **每车完整数值面板（HP/装甲全表/穿深）**：官方补丁只公布改动项；TyrHQ 等社区站的数值标 "community-reported"。
6. **评测百分比**：商店页 HTML 给出评级 Very Positive 与 4,292 条总数；精确好评率未在 API 中返回，不写精确百分比。
7. **Alpha Program 参与方式**：官方要求加入 Discord 提供反馈（2026-09-04 公告）；具体频道/流程未公开。
8. **升级与解锁速率的精确公式**：官方仅说明 XP/Silver/Gold、Career Boosts、unlock track，未公开具体数值。
9. **Expanse / Pyre / Ignite Update 上线后的数值**：2026-12-17 上线，本页撰写时（12/16）只写官方已公布内容，标注「上线后以游戏内为准」。
10. **Steam 创意工坊/Mod 支持**：未在 Steam categories 或公告中出现。
