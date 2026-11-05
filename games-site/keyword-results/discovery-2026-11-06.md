# 发现报告 — 2026-11-06 美东上午轮

> 岗位：游戏侦察员（`docs/agents/11` / `12`）
> 产物：本报告 + `CANDIDATE-POOL.md` 新增 `#288–#317`
> 边界：**只发现 + 硬筛 + 入池**。本轮不评分、不填四维、不查 wiki 竞争、不采词、不建站、不 commit。

## 0. 本轮范围与时刻说明

- **标注轮次**：2026-11-06 美东上午轮（任务指定）。
- **实际开抓时刻**：本机 `CST 2026-11-06 07:39` / `America/New_York 2026-11-05 18:39 EST`。
  **该时刻不在美东 08:00–09:00 早轮窗口内**，按任务轮次标注，但如实记录，避免把「什么时候抓的」写错。
- **影响**：抓到的 `Released_DESC` 最新一批是 **2026-11-05（美东）上架**，11-06 当日新上架尚未出现；
  下一轮（美东 11-06 早/晚）应能补到 11-06 批次。
- **网络**：本机 `store.steampowered.com` DNS 被投毒（解析到无关 IP）。本轮统一先
  `dig +short @1.1.1.1 store.steampowered.com` 取真实 IP，再 `curl --http1.1 --resolve store.steampowered.com:443:<IP>`；
  实测 IP `23.45.138.131` 全程 HTTP 200。**未使用代理**。

## 1. 搜索日志（逐源 URL / HTTP / 解析行数）

| # | 来源 | URL | HTTP | 响应大小 | 解析结果 |
|---|------|-----|------|----------|----------|
| S1 | Steam Popular Upcoming | `https://store.steampowered.com/search/results/?query&start=0&count=100&dynamic_data=&sort_by=Released_DESC&snr=1_7_7_popularcomingsoon_7&filter=popularcomingsoon&infinite=1` | 200 | 183,523 B | `total_count=65037`，**100 行** |
| S2 | Steam 新发售 `Released_DESC` | `https://store.steampowered.com/search/results/?query&start={0,100,200,300,400}&count=100&sort_by=Released_DESC&infinite=1` | 200 ×5 | 210,907 / 221,690 / 212,682 / 211,381 / 207,743 B | `total_count=239303`，**500 去重 appid**（11-05 **416** / 11-04 **83** / Mar 12 **1**） |
| S3 | Steam 官方 `featuredcategories` | `https://store.steampowered.com/api/featuredcategories?cc=us&l=english` | 200 | 51,044 B | `coming_soon` **10** / `new_releases` **30** / `top_sellers` **10** |
| S4 | Steam `popularnewreleases` | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&filter=popularnewreleases&infinite=1` | 200 | 235,259 B | `total_count=304717`，**100 行**，**本轮零新增** |
| S5 | **EA 在营扫描带**（Profile 2026-11-06 新增） | `https://store.steampowered.com/search/results/?query&start=0&count=100&sort_by=Released_DESC&tags=493&filter=popularnewreleases&infinite=1` | 200 | 233,997 B | `total_count=19153`，**100 行**，产出 5 个在营 EA 候选 |
| S6 | SteamDB（第三方趋势） | `https://steamdb.info/`（`dig` 得 104.20.34.212 / 172.66.175.250） | **403** ×2 | 10,495 B（Cloudflare 挑战页） | **不可判定** |
| S7 | SteamCharts（第三方趋势） | `https://steamcharts.com/top` | 200 | 43,519 B | 页内 **0 个 app 链接**、仅 2 个 `<tr>` → **不可判定** |
| S8 | Steam Next Fest | `https://store.steampowered.com/sale/nextfest` | 200 | 1,002,350 B | 页内**无届次日期**（`LIVE NOW` 为未撤文案）→ **不可判定** |
| S9 | Steam `appdetails`（一手字段） | `https://store.steampowered.com/api/appdetails?appids=<id>&cc=us&l=english` | 200 | — | **360 个唯一 appid** 全成功（单 appid 一请求，多 appid 返回 400） |
| S10 | Steam 商店页（一手评测/价格/阶段） | `https://store.steampowered.com/app/<id>/?cc=us&l=english` | 200 ×30 | 99 KB–231 KB | **30/30 解析成功** |
| S11 | Steam 新闻 / ISteamNews（EA 更新复核） | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=<id>&count=5&maxlength=1&format=json` | 200 ×3 / **000 ×2**（25s、40s 超时） | — | 3 个成功；2 个超时改抓 `store.steampowered.com/news/app/<id>` HTML 内嵌 JSON 时间戳 |

> 备用手法（超时项）：`appid=2764460`（Sandustry）与 `appid=4173620`（I Know a Guy）ISteamNews 均超时，
> 改抓 News Hub HTML 读 `updatetime`：Sandustry `1793154073` = **2026-10-28**（Update #5 - Orbital Delivery,
> Snow Biome and Silica Extraction）；I Know a Guy `1791813250` = **2026-10-12**（Hotfix）、
> `1791720192` = **2026-10-11**（Patch v1.0.9）。两条均未编造。

## 2. 硬筛记录

### 2.1 保留（30 个，全部已入池 `#288–#317`）

优先级口径：2026-11-04 后上架的新发售 / 未发售但有 Popular Upcoming 可复现排名 / **已在 EA 且近 6 个月有更新**。

| # | 游戏 | 类型 | 上线日 | 评测（一手） | 价格 | stage | 来源 |
|---|------|------|--------|--------------|------|-------|------|
| 288 | Runika: A World of Little Legends | 2D 农场沙盒 + 剧情 RPG | 2026-11-05 | **93 条 / 82% Very Positive** | $11.69 | 已发售 | S2 |
| 289 | Duat: Beyond Light & Shadow | 埃及冥界动作冒险 | 2026-11-05 | 0 条 | $19.99 | EA | S2 |
| 290 | VOIDHOLD: Squad Survival Roguelite | 科幻小队生存 Roguelite | 2026-11-05 | 0 条 | $7.99 | EA | S2 |
| 291 | Gloamfall | 像素暗黑 ARPG Roguelike | 2026-11-05 | 0 条 | $6.29 | EA | S2 |
| 292 | BLINDSIGHT | 1–4 人声呐 co-op 恐怖 | 2026-11-05 | 0 条 | $6.79 | EA | S2 |
| 293 | Dust & Diamonds | 沙漠矿场 + 定居点经营 | 2026-11-05 | 1 条（不足门槛） | $11.89 | EA | S2 |
| 294 | Ironholm: Reign of the Isles | 中世纪群岛 RTS | 2026-11-05 | 1 条（不足门槛） | $11.04 | EA | S2 |
| 295 | Baskets and Blooms | 农夫市集经营 | 2026-11-05 | 0 条 | $9.99 | EA | S2 + S3 `coming_soon` #3 |
| 296 | till death ROLLS us apart | 骰子构筑 Roguelike | 2026-11-05 | 1 条（不足门槛） | $9.89 | EA | S2 |
| 297 | Floaterra | 浮空聚落农业自动化 | 2026-11-05 | 0 条 | $11.69 | EA | S2 |
| 298 | Between Floors | 电梯异常观察恐怖 | 2026-11-05 | 0 条 | $1.99 | EA | S2 |
| 299 | Nightcap Alchemist | 1920 年代调酒 Roguelike | 2026-11-05 | 0 条 | $4.49 | 已发售 | S2 |
| 300 | Chronicles of Veldoria | 回合制 RPG / 敌人融合 | 2026-11-05 | 4 条（不足门槛） | $8.39 | 已发售 | S2 |
| 301 | Ashfall | 硬核生存动作 RPG | 2026-11-05 | 0 条 | $14.99 | 已发售 | S2 |
| 302 | Cruzado | 手绘动作 Roguelite / 塔罗与 d20 | 2026-11-05 | 0 条 | $6.99 | 已发售 | S2 |
| 303 | Imperial Kingdoms | 中世纪 4X 大战略 | 2026-11-05 | 0 条 | $13.59 | 已发售 | S2 |
| 304 | KPOP Idol Factory | K-pop 经纪公司经营 | 2026-11-05 | 0 条 | $11.99 | 已发售 | S2 |
| 305 | Cabinet Fever | 1972–1998 街机厅经营 | 2026-11-05 | 0 条 | $8.99 | 已发售 | S3 + S2 |
| 306 | Last Inspection | 第一人称验房恐怖 | 2026-11-05 | **10 条 / 100% Positive** | $9.34 | 已发售 | S2 |
| 307 | Sandustry | 可破坏地形工厂自动化 | 2026-08-13 | **3,514 条 / 97% Overwhelmingly Positive** | $19.99 | **EA 在营** | S5 + 新闻 |
| 308 | Shroom and Gloom | 第一人称蘑菇双牌组 Roguelike | 2026-09-10 | **1,486 条 / 95% Very Positive** | $14.99 | **EA 在营** | S5 + 新闻 |
| 309 | Funnel Runners | 1–8 人龙卷风 co-op 生存 | 2026-07-16 | **2,485 条 / 81% Mostly Positive** | $14.99 | **EA 在营** | S5 + 新闻 |
| 310 | The Lantern of the Laughless Saint | Morrowind 风 co-op RPG | 2026-08-17 | **1,720 条 / 90% Very Positive** | $19.99 | **EA 在营** | S5 + 新闻 |
| 311 | I Know a Guy: Shady Life Simulator | 披萨店 + 黑市生活模拟 | 2026-09-25 | **603 条 / 89% Very Positive** | $9.09 | 已发售 | S5 + 新闻 |
| 312 | Shelterra the Skyworld | 浮空大陆 JRPG | 2026-11-05（抓取时未解锁） | 0 条（未解锁） | `[待确认]` | 未发售 | S3 `coming_soon` #2 |
| 313 | TANUKI: Pon's Summer | 狸猫修神社 / 小镇生活 | 2026-11-10 | 0 条（未发售） | `[待确认]` | 未发售 | S1 #60 |
| 314 | Ski-E-O! Ski Resort Tycoon | 滑雪场经营 Tycoon | 2026-11-12 | 0 条（未发售） | `[待确认]` | 未发售（EA 计划） | S1 #89 |
| 315 | Crimson Solstice | 温馨恐怖冒险 / 多结局 | 2026-11-06 | 0 条（未发售） | `[待确认]` | 未发售 | S1 #91 |
| 316 | Lost Media Agency | 伪纪录片恐怖 / 时间线拼图 | 2026-11-06 | 0 条（未发售） | `[待确认]` | 未发售 | S1 #94 |
| 317 | Captive 3000 | 太空监狱动作冒险 RPG | 2026-11-05（抓取时未解锁） | 0 条（未解锁） | `[待确认]` | 未发售 | S1 #98 + S3 `coming_soon` #9 |

**分布**：已发售 **24**（19 个 11-05 新上架 + 5 个 EA 在营）；未发售 **6**。
**评测门槛提示**：本轮 19 个 11-05 新上架里只有 2 个 ≥10 条评测（Runika 93、Last Inspection 10），
其余 0–4 条 → 复盘口径为「**需求不可判定**」，MUST NOT 当「无需求」定论（与 11-05 轮同因：Suggest 收录滞后）。

### 2.2 排除（代表性）

| 类型 | 例子 | 理由 |
|------|------|------|
| AAA / 大厂 | S3 `top_sellers` 与 S4 榜内的成熟商业作品 | 已有成熟 wiki 生态 |
| 池内已有 | 见 §3 去重命中 | 不重复入池 |
| 上线 >6 个月且无大版本更新 | S2 中 11-03 及更早、无 1.0/大版本记录的作品 | Profile 硬筛 |
| 无 Popular Upcoming 排名的未发售品 | S3 `coming_soon` 货架后排 | 热度不可判定，且未发售几乎必卡有效词门槛（Profile 2026-11-06 规则） |
| 视觉小说 / 超休闲 / 纯竞技 | S1/S2 中对应标签作品 | Profile 硬筛 |
| 已停服 | 本轮未见 | — |

## 3. 去重

- **去重键**：Steam appid 优先；无 appid 时用规范化游戏名（小写、去标点）。
- **对照对象**：`CANDIDATE-POOL.md` 内 **276 个已有编号行**（#1–#287）的 appid + 名称；
  另对 `dashboard/lib/sites.ts`、`.agent/build-history.json` 做名称级比对。
- **终检**：30 个新候选对上述三处均 `HITS=NONE`。
- **本轮命中（未重复入池，代表性）**：
  - **S1 Popular Upcoming**：DREADMOOR #43、Worst Class Ever、Carry On Together #210、Drawquarium #223、Warhammer Survivors #184、Casualties: Unknown、Safari-TV #178、HANDS OVER #79、Elven Huntress #179、Annihilated #80、Wall World Strategy、Metro Anomaly #206、Dumpster Gang #83、Dungeonbound、Oboro no Ichi #247、Dear Passengers、Main Sequence #201、Drunken Goddess Reflux #52、It's About Pirates #251、Spirit Crossing #199、Stormforge #56、Farm & Feast #252、DERELIKT #204、Emberville #42、Malignus #81、Trafficity #254、Slotbound #257、Frostrail #85、Neo Junk City #249、PITH #250、Mortuus #203、Never Be Alone #84、Tenebrarium #255、Cinema Manager #283、Hillthorn #256、Potion-making #279、Salt and Soil #280、Fleets of Valor #281。
  - **S2 `Released_DESC`**：Maria IV #286、Chivalware #285、Ashen Legacy #284、Pre-Warp Age #282、Underkeep、Airframe Ultra #200。
  - **S4 `popularnewreleases`**：Probably Stolen、Aniimo、Moon Sweepers、Enshrouded、Queen's Domain、Scam With Your Friends、Loftia、How to Fish、over the hill。
  - **S5 EA 扫描带**：Enshrouded、Dungeons & Dynasties、Japanese Ramen Simulator、GONE Fishing、Geoplanetical、WORKS #226、ALTEREDBLOOD+、Silica #230。

## 4. 不可判定项（MUST NOT 编造）

| 项 | 来源 | 原因 |
|----|------|------|
| SteamDB 趋势榜 | S6 | HTTP 403 ×2（Cloudflare 挑战页，104.20.34.212 / 172.66.175.250） |
| SteamCharts 榜单 | S7 | HTTP 200 但页面已无服务端渲染榜单，0 个 app 链接、2 个 `<tr>` |
| Next Fest 届次/日期 | S8 | HTTP 200，页内无届次日期，`LIVE NOW` 为未撤文案 |
| 愿望单数字（全部候选） | — | Steam 不公开，**全部不可判定** |
| 未发售/未解锁价格 | S1/S3 | Shelterra、Captive 3000 抓取时未解锁；TANUKI / Ski-E-O / Crimson Solstice / Lost Media Agency 未发售 → `[待确认]` |
| ISteamNews（2 个） | S11 | 超时（000）；已用 News Hub HTML 内嵌时间戳替代，未编造 |
| 11-06 当日新上架 | S2 | 抓取时美东仍 11-05 18:39，11-06 批次尚未出现 |

## 5. 交接

- **下游**：候选分析员（`docs/agents/22` / `23`）。
- **入池状态**：`#288–#317` 全部 `待分析`，四维/总分/Wiki 均 `—`。
- **建议优先复采**（不由侦察员定分，仅按 Profile「EA 在营优先于未发售」给排序依据）：
  5 个 EA 在营候选（#307–#311）评测数 603–3,514，Suggest 已可能有收录，**优先于 6 个未发售候选**。
- **复采时点**：未发售候选按发售/解锁 **D+7** 复采；11-05 新上架候选按 **D+7（2026-11-12）** 复采。
- **MUST NOT**：不得把本报告的一手评测数当作需求证据（评测 ≠ 搜索量），需求判定归采词轮。
