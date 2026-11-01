# 发现轮报告 — 2026-11-02

> 执行：游戏侦察员（`docs/agents/11` / `12`）
> 下游：候选分析员（`22` / `23`）
> 任务编号：SCOUT-2026-11-02 / DISCOVERY-11/02
> 本报告只做「多源发现 + 硬筛 + 证据」，**不含四维评分、不含 wiki 竞争检查、不含采词、不含建站建议**。

## 0. 本轮口径

- 扫描窗口：**2026-11-02 04:02 – 04:35 CST（UTC+8）**；对应美东 **2026-11-01 15:02 – 15:35 EST**（美东下午轮窗口内）。
- 硬筛（MUST）：跳过 AAA / 强竞技·纯体育 / 超休闲·增量 / 视觉小说·文字 AVG / 已停服 / 发售超 6 个月且无重大更新。
- 优先口径：**已发售 ≤30 天（≥ 2026-10-02）且 Steam 评测 ≥300**；未发售优先 **Popular Upcoming 有可复现排名**的候选。
- 侦察员只填候选池的 `# / 游戏 / 类型 / 上线日 / 发现日 / 证据`，结论一律 `待分析`；四维分、总分、Wiki 列留 `—`。

### 证据可信度分级

| 级别 | 含义 |
|---|---|
| **一手** | 本轮直接读 `store.steampowered.com` 的 `search/results`、`api/featuredcategories`、`api/appdetails`、商店页 `release_date` / `userReviews` / 购买区 |
| **三方** | 媒体、榜单站、SteamDB 快照；标注站点名与日期（本轮未用三方数据入池） |
| **待确认 / 不可判定** | 取不到或只有弱来源，MUST NOT 写成确定值 |

## 一、搜索日志（4 主源 + 2 补充源）

采集通道：`dig @1.1.1.1 store.steampowered.com` 取到 `104.83.198.104`，`dig @8.8.8.8` 取到 `23.199.22.120`；再 `curl --resolve store.steampowered.com:443:<IP>`。裸 curl 会超时/SSL 失败，属本机 DNS 投毒，非被墙。

| # | 来源 | 具体 URL / 接口 | 扫描时间 | 命中数 / 结果 |
|---|------|----------------|----------|--------|
| **S1** | Steam Popular Upcoming（愿望单热度序） | `https://store.steampowered.com/search/results/?filter=popularcomingsoon&start=0&count=100&infinite=1&cc=us&l=english` | 04:20 CST | **100 行**（rank 1–100）。⚠️ 先试的 `filter=popularupcoming` / `popular_upcoming` / `upcoming` 均被服务端**静默忽略**，返回的是 Popular 总榜（含 2012 年的 CS2）→ 正确参数是 `popularcomingsoon` |
| **S2** | SteamDB 趋势 | `https://steamdb.info/` | 04:07 CST | **HTTP 403（Cloudflare）**，两个 A 记录 `104.20.34.212` / `172.66.175.250` 均 403；`https://r.jina.ai/https://steamdb.info/` 读取代理超时 → **不可判定**，见 §1.1 |
| **S3** | Steam 新发售 `Released_DESC` | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&cc=us&l=english&infinite=1` | 04:03–04:04 CST | **500 行**：10-30 **186** / 10-31 **189** / 11-01 **125**；其中标题含 demo **158** 个。⚠️ 500 行只覆盖 3 天，11-02 当日批次尚未出现 |
| **S4** | Steam 官方货架（补充主源） | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 04:05 CST | `coming_soon` **10**（首页 Popular Upcoming 货架）/ `new_releases` **30** / `top_sellers` **10**；本轮 **Aniimo** 由 `top_sellers` 发现 |
| **S5** | Steam Next Fest（补充源） | `https://store.steampowered.com/sale/nextfest` | 04:10 CST | 页内原文 **October 2026 = 10-19 ~ 10-26**，**已结束**；页头仍挂 `LIVE NOW`（未撤文案）→ 本轮**无可扫的新 Next Fest**，不产出候选 |
| **S6** | Steam 即将发售（按发售日枚举） | `https://store.steampowered.com/search/results/?query&start=0&count=100&filter=comingsoon&sort_by=Released_ASC&cc=us&l=english&infinite=1` | 04:05 CST | **100 行**（11-01 ~ 11-02 档期，按发售日排序；非热度序）。用于补齐 `coming_soon` 货架候选的定档信息，不单独作为热度证据 |

### 1.1 SteamDB 不可判定的具体证据

- `curl --resolve steamdb.info:443:104.20.34.212` → `HTTP 403`，body 10,516 字节，标题 `SteamDB`，Cloudflare 挑战页特征（无可解析榜单内容）。
- `curl --resolve steamdb.info:443:172.66.175.250` → 同样 `HTTP 403`。
- `https://r.jina.ai/https://steamdb.info/` → `curl (35) Recv failure: Operation timed out`，无返回。
- 结论：**本轮 SteamDB 趋势榜排名不可判定**；未用任何三方转引补数，也未据此入池。

### 1.2 一手取数规模与限流

- `api/appdetails` 成功取到 **9 个** appid（发售日 / 类型 / 价格 / 开发商 / 分类）。连续请求约 10 次后，该接口开始 `curl (28) timed out`（同一 IP 与备用 IP 均如此），**不是数据不存在**。
- 改用商店页 HTML（`/app/<id>/?cc=us&l=english`）解析 `release_date` / `userReviews` / 购买区，成功 **18 页**；仍有部分页面（如 `app/4781790`、`app/4536760`）超时，相关字段以已成功的 `appdetails` 补齐。
- 商店页 `userReviews` 的 `summary_num_positive_reviews` / `summary_num_reviews` 作为评测数与好评率的一手口径；搜索页快照仅作交叉参考，两者冲突时以商店页为准（本轮 Lacey's Flash Games 即出现 168/51% vs 183/48%）。

## 二、硬筛统计

| 阶段 | 数量 |
|---|---|
| 原始扫到条目（S1 100 + S3 500 + S4 50 + S6 100，含重复） | 750 |
| 去重后仍与候选池重复（DREADMOOR / Loftia / GRAVHOUNDS / County of Fortune / Underkeep / CRYMELIGHT / SpellChain / Stormforge 等） | 约 40 |
| S3 中为 demo / 标题含 Demo | 158 |
| S3 中非 demo 且评测 ≥30 | 3（Lacey's 168→183、REDSHIFT 110、Slowly Sliding Ducks 36） |
| S4 `coming_soon` 10 条中过硬筛 | 4（Obolus / Reveria / Deadly Match / Southern Lights） |
| S1 前 100 中新增且过硬筛 | 6（Warhammer Survivors / Dungeon Munchies 2 / Bravemech / Theos / Wall World Strategy / Meadgard） |
| **最终入池** | **13（#184–#196）** |

淘汰主因（按数量）：

1. **已在池 / 已建站**：Popular Upcoming 前 100 里约 40 个是 10-31、11-01 两轮已入池的候选（DREADMOOR #43、Loftia #44、GRAVHOUNDS #157、Casualties: Unknown #158、County of Fortune #159、Mayday #160、Ramen Shop #161、ALTEREDBLOOD+ #162、Death at Fleming Manor #170、Message From Aliens #171、Underkeep #172、CRYMELIGHT #173、Dominus Gladiatus #174、Dungeons & Dynasties #175、Traffic Architect #176、Hull Rupture #177、Safari-TV #178、Elven Huntress #179、Dungeonbound #180、ZONE L.O.S.T. #181、Food Devils #182、SpellChain #183、Stormforge #56、Drunken Goddess Reflux #52、Cozy Game Restoration #46 等）。
2. **AAA / 大厂 / 成熟 IP**：ArcheAge Chronicles、Warhammer 40,000: Dawn of War IV、Ashes of the Singularity II、Football Manager 27、Godzilla: Destroy All Monsters Melee Remastered、DreamWorks Shrek 2 Remastered、PAYDAY: Aces High、Pool of Radiance: Ruins of Myth Drannor、Melvor Idle 2（品类头部）。
3. **纯体育 / 强竞技**：just volleyball、BOOST VECTOR EX、Figure Me Out、Worst Class Ever、LYSSA: Goddess of Rage、Beat For Speed、LEGRADA（1v1 棋盘竞技）。
4. **超休闲 / 增量 / 挂机**：Mycelarium、PeeVPee、Feed The Forest、Legend of Defenders、Dirt Clicker、Potato Please、Compacted（老虎机 Roguelite，疑赌博题材）、Librarian of Aquademia（自动横版弹幕）。
5. **视觉小说 / 文字 AVG / 成人向**：IMMRAMA: Voyages of the Otherworlds（标签明写 Visual Novel）、Eternal Palace Sakura、妹調教日記、Directive 220（Interactive Fiction 为主）。
6. **叙事过短 / 硬筛边界**：DROWNSCROLL（官方自述约 45 分钟的短叙事，无系统深度）；Studs Up!（足球体育）；Outer Flame（线性、Dialogue Heavy 的 JRPG，0 评测，本轮只做定档核对未入池）；Slowly Sliding Ducks（36 条 88%，但 $1.69 小体量、无系统深度）。

> 边界处理：Deadly Match（点击解谜向的谋杀悬疑）、REDSHIFT（线性短叙事恐怖）、Lacey's Flash Games（Flash 小游戏合集 + 点击解谜）均在备注写疑点后入池，交分析员判，不在侦察阶段自行否决。

## 三、新候选（13 个，#184–#196）

> 评测数口径：商店页 `userReviews` 的 All Reviews 总数；好评率为 `positive / total`。未发售游戏评测数为 0，标 `0 条（未发售）`。
> 未发售价格在商店页购买区未出现（无预购/未定价），一律 `[待确认]`，MUST NOT 估算。

### A. 有 Popular Upcoming 可复现排名（6 个）

#### #184 Warhammer Survivors
- 开发/发行：Auroch Digital（自研自发，Warhammer 40,000: Boltgun 团队）· **2026-11-10** · Bullet Heaven / Roguelike 生存 · 单机
- 证据：https://store.steampowered.com/app/3669620/ ；**0 条（未发售）**；价格 `[待确认]`；**Popular Upcoming 第 12 位**
- 内容侧可见：40+ Warhammer 40K / Age of Sigmar 冠军、武器与升级路线；官方定位为「grim and dark bullet-heaven」。
- 硬筛：**留下**。非 AAA；品类为 Roguelite 生存，非纯竞技。
- 疑点：Warhammer IP 攻略生态成熟（Boltgun 2 已因需求不足被放弃），品牌词可能被 franchise wiki 吸收；竞争交分析员判。

#### #185 Dungeon Munchies 2
- 开发/发行：maJAJa · **2026-11-05 EA** · 横版动作 RPG / 刷装备 + 烹饪 · 单机
- 证据：https://store.steampowered.com/app/1460810/ ；**0 条（未发售）**；价格 `[待确认]`；**Popular Upcoming 第 63 位**
- 内容侧可见：装备掉落、等级成长、Boss、料理系统（前作已有基础框架）。
- 硬筛：**留下**。非 AAA、非竞技、非 VN。
- 疑点：续作，`Dungeon Munchies` 前作已有受众与攻略，品牌词可能与一代分流；EA 首发内容量待验。

#### #186 Bravemech: The Century War
- 开发/发行：Bravemech Studio · **2026-11-01 EA** · 机甲动作策略 RPG / 1–4 人同屏 Co-op
- 证据：https://store.steampowered.com/app/4863090/ ；**0 条（未发售）**；价格 `[待确认]`；**Popular Upcoming 第 65 位**
- 内容侧可见：侧视实时战斗、可驾驶机甲、一艘战舰与有声船员、百年战争剧情、本地 4 人。
- 硬筛：**留下**。非 AAA；本地 Co-op 不算纯竞技。
- 疑点：机甲 + 本地同屏属小众组合，需求盘子未验；`Bravemech` 为自造词，需实测搜索量。

#### #187 Theos: Cities Of Myth
- 开发/发行：Triskell Interactive / Dotemu · **2026-11-04** · 希腊神话城建 / 7 神祇 · 单机
- 证据：https://store.steampowered.com/app/3002130/ ；**0 条（未发售）**；价格 `[待确认]`；**Popular Upcoming 第 68 位**
- 内容侧可见：7 位希腊神祇、庇护所建造、市民需求、外交/经济。
- 硬筛：**留下**。非 AAA；城建模拟。
- 疑点：城建品类竞品（Cities: Skylines、Anno 系）攻略生态成熟，差异化在「神祇」分支；需求待验。

#### #188 Wall World Strategy
- 开发/发行：Alawar · **2026-11-11** · 巨墙殖民地模拟 + 塔防 · 单机
- 证据：https://store.steampowered.com/app/4218360/ ；**0 条（未发售）**；价格 `[待确认]`；**Popular Upcoming 第 71 位**
- 内容侧可见：殖民地资源/人口管理、科技树、zyrex 攻势防御、机械蜘蛛远征。
- 硬筛：**留下**。非 AAA；模拟/策略。
- 疑点：`Wall World` 前作为 2023 年作品，本作是续作/衍生；旧作攻略与品牌词可能分流，需分析员区分。

#### #189 Meadgard
- 开发/发行：Oddiko · **2026-11-05 EA** · 1–4 人 Co-op 维京酒馆经营 + 狩猎 · Online Co-op
- 证据：https://store.steampowered.com/app/2433560/ ；**0 条（未发售）**；价格 `[待确认]`；**Popular Upcoming 第 74 位**
- 内容侧可见：白天狩猎神秘生物、夜晚烹饪/招待、 Norse 神祇惩罚、Roguelite 元素。
- 硬筛：**留下**。非 AAA；合作经营。
- 疑点：EA 首发内容量未知；`Meadgard` 自造词，需求需实测。

### B. 仅 Steam 官方首页 `coming_soon` 货架（4 个，热度不可判定）

> 这 4 个未进入 Popular Upcoming 前 100，货架序为 Steam 官方首页 `featuredcategories.coming_soon` 的返回顺序，**不是愿望单排名**；因此只作「发现渠道 + 定档」证据，热度标不可判定。

#### #190 Obolus
- 开发/发行：briciagames · **2026-11-01** · Roguelike 卡牌构筑 / 三人小队独立牌库 · 单机
- 证据：https://store.steampowered.com/app/5100760/ ；**0 条（未发售）**；价格 `[待确认]`；官方货架第 7 条
- 内容侧可见：22 英雄、787 卡、6 地区、每名英雄独立手牌与「obols」资源。
- 硬筛：**留下**。非 AAA、非竞技、非 VN。
- 疑点：牌组构筑品类（Slay the Spire 系）攻略需求明确但竞争密集；热度不可判定。

#### #191 Reveria: Act 1
- 开发/发行：Enefium Studios · **2026-11-01** · 回合制老派奇幻 RPG / 四人小队 · 单机
- 证据：https://store.steampowered.com/app/5091340/ ；**0 条（未发售）**；价格 `[待确认]`；官方货架第 8 条
- 内容侧可见：四人队伍、地牢探索、等级与技能解锁、任务/宝藏。
- 硬筛：**留下**。非 AAA、非竞技、非 VN。
- 疑点：`Act 1` 暗示分章发售，首发内容量待验；小工作室、热度不可判定。

#### #192 Deadly Match
- 开发/发行：Belba Games PTY LTD · **2026-11-01 EA** · 第三人称谋杀悬疑 · 单机
- 证据：https://store.steampowered.com/app/4781790/ ；**0 条（未发售）**；价格 `[待确认]`；官方货架第 2 条
- 内容侧可见：小镇两起年轻女性死亡案、现场调查与线索推理。
- 硬筛：**留下（边界）**。不是视觉小说，但接近点击解谜/叙事冒险；按「拿不准就入池并标注」处理。
- 疑点：可写机制（线索链/嫌疑人/结局）需看实机；EA 内容量待验。

#### #193 Southern Lights: Broken Frequency
- 开发/发行：Glynos Interactive · **2026-11-01** · 南极科考站资源管理 + 生存策略 · 单机
- 证据：https://store.steampowered.com/app/4536760/ ；**0 条（未发售）**；价格 `[待确认]`；官方货架第 10 条
- 内容侧可见：船员管理、稀缺资源、进度与生存的取舍、未知宇宙威胁。
- 硬筛：**留下**。非 AAA、非竞技、非 VN。
- 疑点：管理/文本向，玩法深度与可核验素材规模待验；热度不可判定。

### C. 已发售（3 个）

#### #194 Lacey's Flash Games
- 开发/发行：ghosttundra / Euroclipse / Brand New Groove · **2026-10-31** · 心理恐怖 / 点击解谜 + 2000s Flash 小游戏合集 · 单机
- 证据：https://store.steampowered.com/app/3459340/ ；**183 条 / 48% Mixed**（商店页一手；搜索页同时段 168 条 / 51%，以商店页为准）；**$21.24**（原价 $24.99，首发 -15% 至 2026-11-07）
- 硬筛：**留下**。非 AAA、非竞技、非 VN；已发售 2 天，在 30 天窗口内，但评测数 <300（优先口径未完全满足）。
- 疑点：**好评率 <50%**、价格偏高；Flash 小游戏合集可能内容碎片化，攻略页型分散。

#### #195 REDSHIFT
- 开发/发行：Gravity Interactive · **2026-10-30** · 心理恐怖叙事 / 「闭眼切换现实层」调查 · 单机 · **Free To Play**
- 证据：https://store.steampowered.com/app/3851950/ ；**110 条 / 80% Very Positive**（商店页一手）；免费
- 硬筛：**留下（边界）**。非 AAA、非竞技、非 VN；已发售 3 天，评测 110 <300。
- 疑点：官方描述为 short psychological narrative、标签 `Linear`；可写独立性可能不足，交分析员判。

#### #196 Aniimo
- 开发/发行：Pawprint Studio · **2026-09-15** · 开放世界抓宠 RPG / F2P 多人 · Online Co-op / PvP / PvE
- 证据：https://store.steampowered.com/app/4126040/ ；**14,074 条 / 71% Mostly Positive**（商店页一手，10,062 条好评）；免费；商店页含 `Season 1: Departure with the Wind Part 2` 运营活动
- 硬筛：**留下**。非纯竞技；开放世界抓宠 + 合作/PvE 为主。
- 疑点：上线已 **48 天**，超出「≤30 天」优先窗口（仍在 6 个月内）；F2P 长线运营、体量接近 AA，攻略生态可能已被大站/官方 wiki 占据（**本岗不查 wiki，未核**）。

## 四、不可判定项（MUST NOT 当 0 或估算）

| 项 | 原因 | 影响 |
|---|---|---|
| **SteamDB 趋势榜排名** | 直连 `104.20.34.212` / `172.66.175.250` 均 HTTP 403 Cloudflare；`r.jina.ai` 代理超时 | S2 整源不可用；未用三方转引补数 |
| **愿望单数量（全部候选）** | Steam 不公开 wishlist 数；本轮无 SteamDB 一手页 | 未发售候选的热度只用 Popular Upcoming 排名或官方货架序，MUST NOT 写 wishlist 数字 |
| **未发售候选价格（10 个）** | 商店页无购买区 / `appdetails.price_overview` 缺失 | 一律 `[待确认]`；不得按同类游戏估价 |
| **Next Fest 新候选** | October 2026 已于 10-26 结束；页头 `LIVE NOW` 为未撤文案 | 本轮无 Next Fest 供给 |
| **11-02 当日新发售批次** | `Released_DESC` 500 行只到 11-01；11-02 批次尚未出现 | 11-02 当日上架游戏本轮未覆盖 |
| **Obolus / Reveria / Deadly Match / Southern Lights 的热度** | 不在 Popular Upcoming 前 100；官方 `coming_soon` 货架序不等于愿望单排名 | 仅作发现与定档证据，热度不可判定 |
| **部分商店页字段** | `app/4781790`、`app/4536760` 等页面多次超时；`api/appdetails` 连续请求后被限流 | 已用成功返回的 `appdetails` / 商店页交叉补齐；取不到的字段标 `[待确认]`，未估算 |
| **评测数与好评率的时间漂移** | Lacey's 搜索页 168/51% vs 商店页 183/48% | 候选池与报告统一采用商店页快照（183/48%） |

## 五、交接口径（给候选分析员）

- 本轮 13 个候选全部 `待分析`，**未评分、未查 wiki、未采词**。
- 建议优先处理顺序（仅按证据强度，不是评分）：
  1. **Aniimo**（14,074 条 / 71%，唯一评测 ≥300 的已发售候选；但上线 48 天，需先判长线运营站的竞争与内容时效）。
  2. **Warhammer Survivors / Theos / Wall World Strategy / Meadgard / Dungeon Munchies 2 / Bravemech**（Popular Upcoming 前 100，排名可复现）。
  3. **Lacey's / REDSHIFT**（已发售但评测 <300，且一个 Mixed、一个短叙事，需求侧风险高）。
  4. **Obolus / Reveria / Deadly Match / Southern Lights**（热度不可判定，建议采词前先确认是否值得跑 21 次请求）。
- 复采建议：未发售候选在 **release + 7d** 复看评测数；`Deadly Match`、`Bravemech`、`Meadgard`、`Dungeon Munchies 2` 为 EA，首发内容量以商店页更新为准。
