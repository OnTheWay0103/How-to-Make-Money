# 选词评分 — 2026-11-01（PART B：#173 / #177 / #178 / #182 评分 + 12 个需求门禁候选判定）

> 岗位：候选分析员（`docs/agents/22` / `23`）
> 规则：`docs/STRATEGY-选词与评分.md` §2（四维 0–5、§2.5.1 Trends 四项、§2.6 硬否决 + 总分分流）、§3.2 六条固定查询、§3.3 域名实测、§六 成本
> 输入：`.agent/harvest-summary-2026-11-01-round2.md`（#163–#183，21 候选）+ 各 `keyword-results/{slug}.md` 词库
> 范围：本文件只覆盖 **PART B**（#173 CRYMELIGHT / #177 Hull Rupture / #178 Safari-TV / #182 Food Devils 评分 +
> #166 #167 #168 #170 #171 #174 #175 #176 #179 #180 #181 #183 需求门禁判定）。#163/#164/#165/#169/#172 由 PART A 处理，本文件不评分。
> 竞争数据：本轮 **24 条 SERP**（4 候选 × 6 条固定查询，WebSearch，hl=en）+ **24 个域名探测**（`dig @1.1.1.1` 取 IP + `curl --resolve` 直连，绕开本机 DNS 投毒）+ 2 个站点的 sitemap / MediaWiki API 实测
> 一手复取：Steam `appdetails` 4/4（`curl --resolve store.steampowered.com:443:23.77.15.30`，2026-11-01）
> 未做：未采词（词库已在）、未改 `CANDIDATE-POOL.md`（交主 Agent 合并）、未建站、未改站点文件、未 commit/push
> **不可判定项**：Google Trends 4/4 未取到（`trends.google.com/trends/api/explore` 返回 **HTTP 429**，缺会话 cookie，读不到 `timelineData`）——按 §2.5.1 记「未见 + 原因」，不编造曲线

## 一、总分表

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 |
|:--:|---|:--:|:--:|:--:|:--:|:--:|---|
| 173 | CRYMELIGHT | **2** | 5 | 4 | 4 | **15** | ❌ 放弃（需求 ≤2 硬否决） |
| 177 | Hull Rupture | **2** | 4 | 4 | 4 | **14** | ❌ 放弃（需求 ≤2 硬否决） |
| 178 | Safari-TV | **—（门禁）** | (5) | (3) | (5) | **—** | ❌ 放弃（去污后 17 条 < 20） |
| 182 | Food Devils | **2** | 4 | 4 | 4 | **14** | ❌ 放弃（需求 ≤2 硬否决） |

**分流：可建 0 / 放弃 4。**

**这一轮的核心事实**：四个候选的竞争侧全部是空位（SERP 专门站 0，域名探测只碰到 2 家），内容与生命周期也不差；
**卡死它们的是同一个机制——有效词落在 20–24 桶 = 需求 2 = §2.6 硬否决**，而 20–24 桶没有「宽松读法」
（§2.6 表格原文「需求 ≤2 | 有效词 20–24（刚过判定线）」）。这与 2026-10-31 轮 #149 Airport Contraband（23 词）的处理完全一致。
换言之：**这批候选不是「抢不到」，是「搜索需求还没长出来」**——四款都未发售（11-03～11-09），Google Suggest 还没有攻略型长尾。

## 二、硬否决逐条（MUST 先过这一步）

| # | 游戏 | 需求侧事实（`{slug}.md`） | 竞争侧事实（域名实测优先） | 否决判定 |
|:--:|---|---|---|---|
| 173 | CRYMELIGHT | 有效词 **21** → 20–24 桶 = **2**；攻略型 **0/21 = 0%**（Info/发售平台 14 + Other 7）→ 封顶 3 亦不改变桶值 | `P=0`（SERP 六条 EN 零专门站；5 个候选域名全空/未认领） | **需求 veto** |
| 177 | Hull Rupture | 有效词 **23** → 20–24 桶 = **2**；攻略型 **1/23 = 4.3%**（仅 `hull rupture guide`）→ 封顶 3 亦不改变桶值 | `P=1.0`（`hullrupture.wiki` 21 URL / 4 类 / 10-30 更新 = 1 厚） | **需求 veto** |
| 178 | Safari-TV | 脚本 59 条，去污后 **严格 17 条**（`game*` / `safari-tv *` 系）／宽松 21 条（含 4 条 TV 频道歧义词）→ **<20 门禁淘汰**；即便按 21 条也落 20–24 桶 = 2 | `P=0`（SERP 六条零专门站，中/日文全错位；5 个候选域名全空，`safaritv.com` 是企业站 1 URL 不计） | **需求门禁** |
| 182 | Food Devils | 有效词 24 → 去污 2 条 Devils Lake ND = **22** → 20–24 桶 = **2**；攻略型 **1/22 = 4.5%**（仅 `food devils characters`） | `P=1.5`（`fooddevils.wiki` 80 URL×5 语言 = 厚；`fooddevils.wiki.gg` 官方 wiki 41 篇但最后编辑 2026-08-10 = 薄） | **需求 veto** |

### 需求分档口径（本轮统一执行，便于复核）

1. 先按去污后的有效词落桶（≥60=5 / 40–59=4 / 25–39=3 / **20–24=2**）；
2. 攻略型占比 <30% → 封顶 3（发售日陷阱）；单一来源（仅 Suggest）→ 再封顶 3；
3. **封顶只是上限，不抬高桶值**：桶值 2 的候选即便封顶 3，仍取 2 → 命中 §2.6「需求 ≤2 硬否决」，内容/生命周期不可补偿。

## 三、PART B1 — 四个候选逐条

### 3.1 #173 CRYMELIGHT — 15 分（放弃：需求 ≤2 硬否决）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 3891160 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=3891160) |
| 开发 / 发行 | FURYU（Winning Entertainment Group 开发）／亚洲区 Clouded Leopard Entertainment | appdetails + 官方站 |
| 发售 | **2026-11-04**（Steam）／11-05（日区、中文版），`coming_soon=true` | appdetails 一手 |
| 价格 | `[待确认]`（appdetails 未返回 `price_overview`；候选池旧记录「页标 Free」与 `is_free=false` 冲突，**以 appdetails 为准：非免费、未定价**） | appdetails 一手 |
| 类型 | Roguelike 动作（死后世界少女赎罪；扑克牌型技能构筑） | 商店页 |
| 热度 | Popular Upcoming **#29**（侦察轮一手） | 候选池 #173 行 |

**硬门槛**：6 名具名角色（Alice / Mary / Cheshire / Mad Hatter / March Hare / White Rabbit）、扑克技能卡与牌型、
忏悔系统与素材、武器/饰品永久强化、茶会 hub、Boss（Queen）、区域、成就（Exophase 有全成就表）→ **可写，通过**。

**需求 2** — `keyword-results/crymelight.md`
- 有效词 **21**（锚定率 19.4%，108 条去重里 87 条是 `crystal light` / `crimelight` / `crymachina` 近音回退）；
- 攻略型 **0/21 = 0%**（Codes 0 / Tier 0 / Best 0 / Boss 0 / Build 0 / How-to 0 / Guide 0 / Co-op 0）→ 封顶 3；
- 页型只有 1 类能落地（FAQ 平台/试玩/版本），**发售日陷阱形态**：14 条 Info/发售平台 + 7 条 Other；
- 单一来源（仅 Suggest）→ 再封顶 3。→ **取 2（20–24 桶）**。

**竞争 5** — `P = 0`

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `CRYMELIGHT wiki` | cl.trails-game.com（官方）· baike.baidu.com（百科）· nintendolife（DB）· gematsu（DB/新闻）· digitalfoundry（DB）· pushsquare（DB）· cs.furyu.jp（官方）· ja.namu.wiki（通用 wiki，非专门）· kotaku（DB） | **0** |
| 2 | EN `CRYMELIGHT guide` | baike · gamescom.global（活动页）· player.gg（聚合）· gematsu · dekudeals（比价）· lobbies.app（聚合）· nichegamer（预览）· waytoomany.games（预览）· noisypixel（新闻）· store.steampowered | 0 |
| 3 | EN `CRYMELIGHT codes` | SEAGM×3（CDK 商城）· plati.market · 10wan.fhyx（商城）· keysforgames×2（CDK）· falasstore · 4gamer（新闻）→ **全是充值码/激活码，意图错位** | 0 |
| 4 | ZH `CRYMELIGHT 攻略` | kamigame.jp（单篇试玩报告）· keylol（论坛）· gamerguru（单篇）· **al-gest.com/crymelight（日文专属攻略页）** · sounova（预览）· nintendo.com（官方）· infoseek（新闻）· 163（新闻） | 0（EN）；**JA 1 家** |
| 5 | ZH `CRYMELIGHT wiki 恸哭幽光` | baike · PS Store · cloudedleopardent（官方）· bilibili（视频）· 17173 / 163 / esportstw（新闻）→ **中文零 wiki** | 0 |
| 6 | JA `クライムライト 攻略` | **al-gest.com/crymelight** · kamigame（单篇）· exophase（成就站）· infoseek×2 · game-news.tokyo · gamespark · nintendo store · pixmofu · namu.wiki | 0（EN）；**JA 1 家** |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `crymelight.wiki` | NXDOMAIN | — | 不计 |
| `crymelight.wiki.gg` | **401** | 未认领（wiki.gg 空白态固定 5946 字节） | 不计（记录） |
| `crymelight.guide` / `crymelightwiki.com` / `crymelight.game` | NXDOMAIN | — | 不计 |
| `crymelight.com` | 302 → `domains.atom.com` | 域名停放 | 不计 |

`P = 0` → **竞争 5**。⚠️ 日文 `al-gest.com/crymelight` 是本作**唯一**一家专门攻略页（按 §2.3 中文/日文站不计入英文 P，
但记录：日文侧已有第 1 家，且 kamigame 已发试玩报告 → 日文不是空位，**内容扩展不加多语言分**）。

**内容扩展 4**（20–29 页，≥4 类）：6 具名角色 / 扑克技能卡与牌型 / 武器 / 饰品 / 忏悔素材 / Boss（Queen）/ 区域 / 成就 / 茶会 hub / 版本与平台。
来源：官方站（`cl.trails-game.com`）、gematsu、kamigame 试玩报告、Exophase 全成就表、namu.wiki。未发售 → 逐条数值不可核，按 4 不给 5。

**生命周期 4**：未发售、定档 **2026-11-04**（≤8 周）；愿望单数字无一手来源 `[待确认]`，只有 Popular Upcoming #29 → 未达「wishlist 强」的一手证据，按 4。
**Trends 四项记录**（查询词 `CRYMELIGHT codes` / `CRYMELIGHT wiki`，地区 US，窗口 28 天）：
① 曲线形状 `未见` ② 28 天方向 `未见` ③ 对比基准词 `palworld wiki` ④ 取不到原因 `未取（HTTP 429，缺会话 cookie，读不到 timelineData）`。

**成本与回本**：域名 0 元（`*.vercel.app`）+ 托管 0 元（Vercel Hobby）；token 与人工 `[待确认]`（建站后回填台账）；
回本 PV = 成本 ÷ (RPM/1000)，RPM **$1–5/千次**（第三方基准，2026-08，非承诺）；口径是**组合回本**，单站 PV 不构成回本结论。

**结论**：否决判定 **需求 2 ≤2 → 硬否决** → 总分分流不适用（15 分不翻案）→ **放弃**。
**复评触发**：发售 D+7（**2026-11-11**）用 `CRYMELIGHT tier list` / `CRYMELIGHT best build` / `CRYMELIGHT boss` 复采；
有效词 ≥25 且攻略型 ≥30% 才重新进评分。**在此之前不得因「P=0 空位」翻案**——这正是 19–22 分零流量站的结构。

---

### 3.2 #177 Hull Rupture — 14 分（放弃：需求 ≤2 硬否决）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 4358660（Demo 4809240） | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=4358660) |
| 开发 / 发行 | Konfa Games（Despot's Game / Despotism 3K）／ tinyBuild | appdetails + 媒体 |
| 发售 | **2026-11-04**，`coming_soon=true` | appdetails 一手 |
| 价格 | `[待确认]`（未定价） | appdetails 一手 |
| 类型 | 基地管理 + 塔防 + Roguelite（飞船 / 人类作为资源 / 20 波外星进攻） | 商店页 |
| 热度 | Popular Upcoming **#48**；Demo ~220 条 Very Positive（**搜索摘要口径，未一手复验 → `[待确认]`**） | 候选池 + SERP |

**硬门槛**：15 种建造方块、炮塔/陷阱/路障/杀伤区、3 舰船 × 6 模式 × 4 修饰、~15 类星系、20 波 + 终局 Boss、
模块/神器/随机事件、4 篇官方 Devlog 作为一手来源 → **可写，通过**。

**需求 2** — `keyword-results/hullrupture.md`
- 有效词 **23**（锚定率 35.4%；65 条去重里 41 条是 `hullbreaker`（LoL 装备 / WoWs 舰船）、船体工程术语）；
- 攻略型 **1/23 = 4.3%**（仅 `hull rupture guide`）→ 封顶 3；
- Info/发售平台 12 + Other 10；单一来源 → 再封顶 3。→ **取 2（20–24 桶）**。

**竞争 4** — `P = 1.0`（SERP P = 0，探测 P = 1.0）

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Hull Rupture wiki` | gematsu（DB）· gamewith.jp/gamedb（日文 DB）· store.steampowered/news（官方）· tuxdb（聚合）· kotaku（DB）· ign（DB）· mmo13.ru（俄聚合）· indie-games.eu · ppe.pl · whatalaunch | **0** |
| 2 | EN `Hull Rupture guide` | store.steampowered/news（官方 Devlog）· eagle.org PDF（船体工程，**错位**）· player.gg（聚合）· steamcommunity×2（官方 Devlog 转载）· gamingcypher（单篇预览）· gamebuff.cn（**AI 生成/作弊填充页，不计**）· bungie.net（错位）· store.steampowered（Demo 页）· playground.ru（新闻） | 0 |
| 3 | EN `Hull Rupture codes` | shipstructure.org / dtic.mil PDF×3（**HULL 水动力程序，错位**）· fearlessrevolution（Cheat Engine 请求，论坛）· dekudeals · shuri.gg · player.gg · playority · indie-games.eu → **无 codes 生态** | 0 |
| 4 | ZH `Hull Rupture 攻略` | store.steampowered/news×2（官方，繁中）· steamcommunity×2（官方 Devlog）· gamingcypher · gamebuff.cn/ja（垃圾页）· tuxdb · gamebuff.cn/ar · Demo 页 | 0 |
| 5 | ZH `Hull Rupture 攻略 wiki` | store.steampowered/news · steamcommunity/games/4358660（**官方 Devlog #4 中文版**）· steamcommunity×2 · tuxdb · gamebuff.cn · gamingcypher · gamerdam · player.gg · mmo13.ru | 0 |
| 6 | JA `ハルラプチャー 攻略` | kamigame.jp · gamewith.jp · gbf-wiki.com · gameranbu.jp · nicozon ×2 · 個人ブログ ×2 → **全部是《碧蓝幻想》「ダーク・ラプチャー」高难本，意图错位不计** | 0 |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `hullrupture.wiki` | **200** | sitemap **21 loc**：hub 3（shipbuilding/economy/defense）+ entity 5（module-slots/hull-blocks/bioreactor/info-mode/gun-turret）+ guide 6（getting-started/hull-construction/move-turrets/fix-production/get-module-kits/returning-demo）+ reference 3（ship-layout/demo-changes/post-battle-shop）；lastmod **2026-10-30** | **厚 T=1**（URL ≥20、≥3 类、4 周内更新） |
| `hullrupture.wiki.gg` | **401** | 未认领 | 不计（记录） |
| `hullrupture.guide` / `hullrupturewiki.com` / `hullrupture.game` | NXDOMAIN | — | 不计 |
| `hullrupture.com` | 000（连接失败，`[不可读]`） | — | 不计（记录） |

`P = 1.0`（(0,1] → 4 分）。**SERP P = 0，探测 P = 1.0**——第 5 次出现「SERP 完全不返回该站、域名实测才看到」的结构。

**内容扩展 4**（20–29 页，≥4 类）：建造方块 15 / 炮塔·陷阱·路障 / 舰船 3 / 模式 6 / 修饰 4 / 星系类型 ~15 / 20 波与 Boss / 模块与神器 / 经济与能源 / 难度解锁。
来源：Steam Devlog #1–#4、Demo 页、Gaming Cypher 预览。舰船 3、修饰 4 <5 → 不到 5 分线。

**生命周期 4**：未发售、定档 **2026-11-04**（≤8 周）；Demo 有量（三方口径）但无愿望单一手数字 → 按 4。
**Trends 四项记录**（`Hull Rupture codes` / `Hull Rupture wiki`，US，28 天）：
① `未见` ② `未见` ③ 基准词 `palworld wiki` ④ `未取（HTTP 429，缺 cookie）`。

**成本与回本**：同 §3.1 口径（0 / 0 / `[待确认]` / `[待确认]`；RPM $1–5，第三方 2026-08，组合回本）。

**结论**：**需求 2 ≤2 → 硬否决 → 放弃**（14 分不翻案）。
**复评触发**：发售 D+7（**2026-11-11**）用 `Hull Rupture turret` / `Hull Rupture modules` / `Hull Rupture wave` 复采；≥25 词且攻略型 ≥30% 再进评分。

---

### 3.3 #178 Safari-TV — 门禁淘汰（放弃）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 5118500 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=5118500) |
| 开发 / 发行 | Mercy Games、stre1itzia ／ Blue Ocean Games | appdetails + 商店页 |
| 发售 | **2026-11-09 EA**（`coming_soon=true`），免费 Playtest 在跑 | appdetails 一手 |
| 价格 | `[待确认]`（未定价） | appdetails 一手 |
| 类型 | 1–4 人 Co-op 野生动物园经营 + 拍摄（物理卡车 / 走私 / Vlog 频道） | 商店页 |
| 热度 | **愿望单 10 万**（官方 Steam 公告标题 *100,000 WISHLISTS!!!*）；Popular Upcoming #50 | Steam 官方公告 + 候选池 |

**硬门槛**：卡车装配（物理件）、路线选择（安全 / 高危高收益）、走私品、Vlog 频道（播放量/订阅）、动物、游客需求、
车辆维修、基地升级 → **通过（边界）**：系统齐但**具名实体少**（无 wiki、无角色/物品表），逐页可核验性弱于同批其他候选。

**需求：门禁淘汰** — `keyword-results/safaritv.md`
- 脚本 59 条「有效词」，实际是**三股撞名混在一起**：马拉雅拉姆语电视台（`safari tv channel / schedule / show / sancharam / live`）、
  自然纪录片（`best safari tv shows of all time`）、Apple Safari 浏览器上 TV（`does safari work on apple tv` 等，已被脚本列入噪声）；
- 逐条复核本作词：`safari tv game*` 8 条 + `safari-tv *` 4 条 + `safari tv characters` / `is safari tv crossplay` / `safari tv game trailer` /
  `safari tv video game` / `safari tv steamdb` ≈ **严格 17 条**；把 4 条歧义（`safari tv price steam` / `safari tv ps5 game` /
  `safari tv wiki` / `safari tv guide`）都算上 = **21 条**；
- 攻略型：`is safari tv crossplay`（Co-op）+ `safari tv characters`（Boss-Characters）= **2 条，占比 9.5–11.8% <30%**；
- **判定**：严格读 17 <20 → **门禁淘汰**；宽松读 21 → 落 20–24 桶 = **需求 2 → 硬否决**。两种读法结论一致：**放弃**。

**竞争 5** — `P = 0`

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Safari-TV game wiki` | gamedata.wtf（数据站）· srec.ai（聚合）· store.steampowered/news（官方）· shuri.gg · download.com.vn（越南下载站）· apkpure（**另一款 4x4 Safari TV**，错位）· gamebrain（推荐聚合） | **0** |
| 2 | EN `Safari-TV game guide` | store.steampowered/news×2（官方 Playtest）· download.com.vn · itch.io（别作）· autom3u（IPTV 直播源）· apps.apple（别作）· trueachievements（别作）· safari-puzzle gitbook（别作）· strategywiki **1977 Gremlin 街机《Safari》**（错位）· manualzz（街机维修手册） | 0（大面积意图错位） |
| 3 | EN `Safari-TV game codes` | itch.io · srec.ai · gamedata.wtf · gbatemp（**宝可梦**金手指）· apkpure · steamcommunity（官方公告）· jeuxvideo×3（**宝可梦 Friend Safari** 好友码） | 0 |
| 4 | ZH `Safari-TV 游戏 攻略` | store.steampowered/news×2 · oppo 论坛（别作）· tieba（dohnadohna，别作）· download.com.vn · steamdata.ai · tieba · douyin · taptap（**Safari 2 TV**，别作）· 小红书（别作）→ **中文零覆盖** | 0 |
| 5 | ZH `Safari-TV 攻略 wiki` | php.cn（Safari 投屏教程）· douyin×3 · v2ex · screencommand · ima.qq → **全错位，中文零 wiki** | 0 |
| 6 | JA `サファリTV ゲーム 攻略` | logygames（Safari-Dual 桌游）· wikiwiki×3（别作）· wazap / pokemon.daihouko（**宝可梦サファリ**）· gamerch · g-takumi · nicozon → 日文零本作攻略 | 0 |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `safaritv.wiki` | NXDOMAIN | — | 不计 |
| `safaritv.wiki.gg` | **401** | 未认领 | 不计（记录） |
| `safaritv.guide` / `safaritvwiki.com` / `safaritv.game` | NXDOMAIN | — | 不计 |
| `safaritv.com` | **200** | sitemap **1 loc**（「An eCorp Venture」企业页） | 不计（非攻略站） |

`P = 0` → **竞争 5**。另记：游戏品牌 `Safari-TV` 与**马拉雅拉姆语电视台 `Safari TV` 完全同名**，
英文 SERP 被电视台/纪录片/街机完全占据 → 将来即便建站也要靠 `Safari-TV game` 长锚定，属结构性品牌污染。

**（参考分，不进总分）内容扩展 3**：卡车部件 / 路线与地图 / 走私品 / Vlog 与经济 / 动物 / 游客需求 / 升级 / FAQ ≈ 12–16 页，但具名实体少、来源仅商店页与 Playtest 公告。
**（参考分）生命周期 5**：未发售、定档 11-09（≤8 周）+ **官方公告愿望单 10 万**（一手）=「wishlist 强」。
**Trends 四项记录**（`Safari-TV codes` / `Safari-TV wiki`，US，28 天）：① `未见` ② `未见` ③ 基准词 `palworld wiki` ④ `未取（HTTP 429，缺 cookie）`。

**结论**：**需求门禁（严格 17 条；宽松 21 条也只能得需求 2）→ 放弃**。参考总分（若强行按 21 词记 2 分）= 2+5+3+5 = 15，
但按 §2.6 需求 ≤2 硬否决，同样不得翻案。
**复评触发**：EA 后 D+7（**2026-11-16**）用 `Safari-TV game truck` / `Safari-TV smuggling` / `Safari-TV vlog` 复采；
有效词 ≥25 且攻略型 ≥30% 再进评分。

---

### 3.4 #182 Food Devils — 14 分（放弃：需求 ≤2 硬否决）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 2861730（Demo 4690190） | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=2861730) |
| 开发 / 发行 | Studio Daimon（意大利，Path of the Midnight Sun 团队） | appdetails + 媒体 |
| 发售 | **2026-11-03**（`coming_soon=true`；部分媒体写 11-05 / 11-06 → **以 Steam 为准，11-03**） | appdetails 一手 |
| 价格 | `[待确认]`（未定价；媒体口径 ~$19.99） | appdetails 一手 |
| 类型 | 战术 RPG × Roguelite × 餐厅经营 × 恋爱（1 Devil + 最多 4 人类） | 商店页 |
| 热度 | Popular Upcoming **#60**；Demo 3–4 小时序章、Very Positive（**三方口径 `[待确认]`**） | 候选池 + SERP |

**硬门槛**：5 Food Devils（Poison / Vegan / Hunter / Fisher / Dessert）、4 人类职业（Warrior / Shielder / Mage / Healer）、
200+ 技能与酸甜咸「风味三角」、4 生物群系、9 个具名敌人（Basiliskew / Chawkoal / Cura / Daimons / Emberabbit / Raknabulb /
Scaramagus / Syndeer / Tomoilo / Tortlumber）、Devil Contracts、Calories & Hunger、Master Rule、餐厅与家具、恋爱线、成就
→ **可写，通过**（官方 wiki 41 篇也证明内容面成立）。

**需求 2** — `keyword-results/fooddevils.md`
- 脚本 24 条，去污 2 条（`food devils lake` / `food devils lake nd` = 北达科他 Devils Lake）→ **22 条**，落 20–24 桶 = **2**；
- 攻略型 **1/22 = 4.5%**（仅 `food devils characters`）→ 封顶 3；
- Info/发售平台 6 + Other 15；单一来源 → 再封顶 3。→ **取 2**。

**竞争 4** — `P = 1.5`（SERP P = 0，探测 P = 1.5）

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Food Devils game wiki` | monstervine（新闻）· indiegametw（DB）· steamdb×2 · razer deals · es.kotaku（新闻）· polygon（访谈）· store.steampowered×3 | **0** |
| 2 | EN `Food Devils game guide` | nichegamer（预览）· retrocade（内容站单篇）· indiegametw · store.steampowered（Demo 页）×2 · thebigbois（预览）· razer · pixmofu（新闻） | 0 |
| 3 | EN `Food Devils game codes` | steamdb · tuxdb · playnomore · gamemad（新闻）· gamedata.wtf · appagg · store.steampowered → **无 codes 生态** | 0 |
| 4 | ZH `Food Devils 游戏 攻略` | nichegamer · **ali213 下载页（含机制说明，单篇）** · retrocade · store.steampowered（Demo）· store.steampowered/news（官方 changelog）· thebigbois · pixmofu · rogueliker（访谈）· wukeer（转载） | 0 |
| 5 | ZH `Food Devils 攻略 wiki` | caimogu（社区帖）· store.steampowered · steamcommunity（官方新闻）· gao7（新闻）· yahoo tech · auone（新闻）· foro3d×2 · upcominggames → **中文零 wiki** | 0 |
| 6 | JA `フードデビルズ 攻略` | news.yahoo.co.jp（ファミ通转）· monstervine · yahoo 检索页 · wikiwiki / atwiki / gamerch / steamcommunity（**全部别作**）→ 日文零本作攻略 | 0 |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `fooddevils.wiki` | **200** | sitemap **80 loc = 16 页 × 5 语言**（en / de / es / ja / pt-br）；getting started 3、devils & contracts 2、recipes、demo & saves、release & platforms、topics 2 → ≥3 类 | **厚 T=1**（多语言模板站，与 10-29～10-31 连抓的 `.wiki` 站同一结构） |
| `fooddevils.wiki.gg` | **200** | MediaWiki **41 篇正文 / 683 页**（Adventurers / Biomes / Contracts / Devils / Enemies / Recipes / Skills / Status Effects / Flavor Triangle …）；最近编辑 **2026-08-10** | **薄 t=1**（>8 周未更新） |
| `fooddevils.guide` / `fooddevilswiki.com` / `fooddevils.game` | NXDOMAIN | — | 不计 |
| `fooddevils.com` | 000（连接失败，`[不可读]`） | — | 不计（记录） |

`P = 1 + 0.5 = 1.5` → (1,2] → **竞争 4**。**敏感性**：若把官方 wiki 判厚（41 篇、结构完整，但 12 周未更新）→ `P=2.0` → 竞争 3，
总分 13 —— 仍被需求否决，结论不变。**SERP P = 0 vs 探测 P = 1.5**，同 §3.2。

**内容扩展 4**（20–29 页，≥4 类）：5 Devils / 4 职业 / 4 群系 / 10 具名敌人 / 200+ 技能与风味三角 / 配方 / Contracts 与 Codex Clauses / Master Rule / Calories-Hunger / 餐厅与家具 / 恋爱线 / 成就。
来源：Steam 商店页 + Demo changelog、官方 wiki（41 篇）、Polygon 访谈、nichegamer 预览。

**生命周期 4**：未发售、定档 **2026-11-03**（≤8 周）；Demo 3–4h 有口碑但愿望单无一手数字 → 按 4。
**Trends 四项记录**（`Food Devils codes` / `Food Devils wiki`，US，28 天）：
① `未见` ② `未见` ③ 基准词 `palworld wiki` ④ `未取（HTTP 429，缺 cookie）`。

**成本与回本**：同 §3.1 口径（0 / 0 / `[待确认]` / `[待确认]`；RPM $1–5，第三方 2026-08，组合回本）。

**结论**：**需求 2 ≤2 → 硬否决 → 放弃**（14 分不翻案；官方 wiki 若判厚 → 13 分，同样放弃）。
**复评触发**：EA 后 D+7（**2026-11-10**）用 `Food Devils best build` / `Food Devils contracts` / `Food Devils recipes` / `Food Devils tier list` 复采；
有效词 ≥25 且攻略型 ≥30% 再进评分。

---

## 四、PART B2 — 12 个需求门禁候选（逐个一句）

| # | 游戏 | 复核后有效词 | 结论与复采条件 |
|:--:|---|---|---|
| 166 | CRACK | **约 9**（脚本 82，锚定率 75.2% 是假阳性） | `放弃`。`crack` 是高频通用词，82 条里绝大多数是 `crack chicken` / `crack price oil` / `crack cream` / `trivia crack` / `wikihow crack neck`，真本作只有 `crack game*` 系 9 条。**结构性撞名，不复采**。 |
| 167 | Groundwork Simulator | **18**（差 2） | `放弃`。10-22 EA 已发售，D+7 已过；可择日复采一次，锚定 `Groundwork Simulator gold` / `… mining`，≥20 再进评分。 |
| 168 | Brick by Brick | **13** | `放弃`。10-15 已发售，D+7 已过；副标题长且「brick by brick」是通用词组，复采价值低。 |
| 170 | Death at Fleming Manor | **11** | `放弃`。未发售（11-03）→ **release+7d = 2026-11-10 复采**。 |
| 171 | Message From Aliens | **约 12** | `放弃`。今日（11-01）发售；`message from aliens hoax` 系非游戏词分流 → **release+7d = 2026-11-08 复采**。 |
| 174 | Dominus Gladiatus | **19**（差 1） | `放弃`。未发售（11-05）→ **release+7d = 2026-11-12 复采**（最接近线，优先复采）。 |
| 175 | Dungeons & Dynasties | **15** | `放弃`。11-03 EA → **release+7d = 2026-11-10 复采**。 |
| 176 | Traffic Architect | **7** | `放弃`。11-03 发售 → D+7 = 2026-11-10 可复采，但交通细分品类盘小、「traffic architect」是通用短语，预期收益低。 |
| 179 | Elven Huntress: Sunveil | **5** | `放弃`。11-06 发售 → D+7 = 2026-11-13 可复采；副标题 `Sunveil` 零建议、主名撞「elven」通用词，复采价值低。 |
| 180 | Dungeonbound | **0** | `放弃`。**结构性撞名**：`Dungeonborne`（在运营搜刮游戏）+ `Dungeon Bound`（LitRPG 小说 1–7 部 / audiobook / characters wiki）。**不复采**。 |
| 181 | ZONE L.O.S.T. | **1**（`ZONE LOST` 探针 65 条去重仅 3 条可能指本作） | `放弃`。两种写法（带点 / 空格）都已试过，均远低于 20。**不复采**。 |
| 183 | SpellChain | **约 4** | `放弃`。13 条里只有 `spellchain` / `demo` / `game` / `steam` 4 条是本作，其余是 MTG / Monster Train / Shadowverse 的「spell chain」机制词。**结构性撞名，不复采**。 |

> 汇总：12 个全部 `放弃`；其中 **8 个留「发售后 D+7 复采」窗口**（167 / 168 已发售且 D+7 已过、可择日补采；170→11-10、171→11-08、174→11-12、175→11-10、176→11-10、179→11-13），
> **4 个不再复采**（166 / 180 / 181 / 183 结构性撞名）。复采门槛统一：有效词 ≥20（争取 ≥25）且攻略型 ≥30% 才重新进评分。

## 五、方法层结论与边界

1. **本轮 4 个「过了 20 词门」的候选全灭，且不是竞争的锅**：竞争 5 / 4 / 5 / 4（P = 0 / 1.0 / 0 / 1.5），内容 4 / 4 / 3 / 4，生命周期 4 / 4 / 5 / 4 ——
   四维里只有「需求」是 2。**20–24 词 = 需求 2 = 硬否决**是 §2.6（2026-10-28）写死的口径，20–24 桶**没有宽松读法**，
   与 10-31 轮 #149（23 词）处理一致。这是「新游发售前一周，攻略型长尾尚未形成」的典型形态，不是执行偏差。
2. **域名实测依旧是唯一可靠手段**：24 条 SERP 里，`hullrupture.wiki`（21 URL / 4 类 / 10-30 更新）与 `fooddevils.wiki`（80 URL × 5 语言）
   **一条都没进前 10**。若只看 SERP，两个候选都会拿到 P=0（竞争 5），实际是 4。这是 10-28 起连续第 5 次复现同一结构
   （`/hub|/guide|/entity|/reference` + 多语言 + 发售前 1–4 天铺满）。
3. **官方 wiki 的厚薄要用「最后编辑时间」判**：`fooddevils.wiki.gg` 有 41 篇正文、结构完整（Recipes/Contracts/Devils/Enemies/Skills/Flavor Triangle），
   但 MediaWiki `recentchanges` 显示最后编辑 **2026-08-10**（12 周前）→ 按 §2.3「>8 周未更新 = 薄」计。若不看时间只看篇数，会误判成 2 家厚站（P=2.0）。
4. **Wiki.gg 的 401 是「未认领」而不是「有站」**：`crymelight.wiki.gg` / `hullrupture.wiki.gg` / `safaritv.wiki.gg` 三个全部返回 401 + 5946 字节空白态，
   与 10-30 记录的 `undermire.wiki.gg` 401 同形 → 不计分。
5. **Safari-TV 是「去污判死」的样本**：脚本 59 条有效词，去污后严格 17 条，**马拉雅拉姆语电视台 + 自然纪录片 + Apple Safari** 三股撞名占了 42 条。
   这类「品牌 = 现成媒体名」的候选，脚本锚定率 49.6% 完全不可信，必须人工逐条看实体。同理 #166 CRACK、#183 SpellChain、#180 Dungeonbound。
6. **Trends 4/4 不可判定**：`trends.google.com/trends/api/explore` 返回 HTTP 429（缺 cookie），四项字段按「未见 + 原因」记录，未编造曲线。
   四款都未发售（11-03～11-09），Trends 在此阶段本就不该有 `{game} codes` / `{game} wiki` 的序列。
7. **成本口径不变**：域名/托管 0 元（`*.vercel.app` + Vercel Hobby），token 与人工建站后回填台账；回本按组合口径、RPM $1–5/千次
   （第三方基准，2026-08，非承诺），单站 PV 不构成回本结论。
8. **给主 Agent 的边界提示（不是边界分，是批量风险）**：本轮 4 个全灭 + PART A 的 5 个，若 PART A 也没有 ≥25 词的候选，
   当日建站量会是 0。这不是漏跑，是这一批候选（Popular Upcoming 榜 29–60 名、发售前 2–8 天）**需求侧整体没起来**。
   建议把复采窗口集中到 **11-08～11-13**（5 个候选的 release+7d 落在这一周），届时一批重跑比现在逐个补分更省。
