# BUILD-2026-12-23-mudandblood — 建站记录

- 任务：BUILD-2026-12-23-mudandbloodwiki（2026-12-23 04:00 coordinator 轮）
- 日期：2026-12-23
- 站点目录：`mudandbloodwiki/`
- 域名：`https://mudandbloodwiki.vercel.app`
- 游戏：**Mud and Blood**（Steam appid 1391530），开发商/发行商 **urbgames**（solo developer **urb**，公告自称 urb），Steam 1.0 **2026-12-21** 正式发售（Early Access 起始 2021-11-30），top-down real-time WWII squad tactics
- 版本基准：**1.0 (December 2026)**（官方未公布具体 patch 号，正文统一写 1.0）
- 关键词报告：`keyword-results/mudandblood.md`（2026-12-22 采集：原始建议 221 / 去重 158 / 有效词条 135 / 独立词 132 / 近重复变体 3 / 噪声率 14.6% / 品牌锚定率 85.4% / 请求失败 0）
- 前置产物：`keyword-results/mudandblood-matrix.md`、`keyword-results/mudandblood-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-23.md` 建站队列 #2：Mud and Blood（appid 1391530，C 池 D+1，2026-12-21，875 评测，独立词 132，攻略型词 39，攻略型占比 28.9%，P_eff 0.5）。#1 BORE 已因闸门 3 撞名排除。
- 闸 1 需求：独立词 132 ≥ 20，攻略型词 39 ≥ 15 — 通过。
- 闸 2 竞争：`P_eff = 0.5 < 3`（`logs/serp-verdicts.json`：domain probe P=0；WebSearch 无专属 wiki/hub，仅 namu.wiki 单页 + 单篇指南；单篇攻略站不计）— 通过。
- 闸 3 内容可写：官方 Steam appdetails/商店页 + Steam News RSS 全量 10 条（含 1.0 公告）+ Steam 成就页 16 条 + Steam 讨论区 3 帖 + 社区攻略（WarpNav、GameKee、iGAMEMag），可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：daily-scan 脚本判 "未定"（无多人/无工坊 红灯 1；模拟/经营/沙盒 绿灯 1；Build/职业/卡组深度、更新频率、评测曲线 未核）。本轮不据此改变建档；已覆盖可核实的官方内容，后续按 D+30 / D+60 数据复核。
- 站目录预检：`ls -d mudandbloodwiki` 初始不存在。
- **简报前提与官方源核验**：简报写 developer "urb / Urbgames 待核实"；Steam appdetails `developers` = **["urbgames"]**、`publishers` = **["urbgames"]**，商店页 Developer/Publisher 均为 urbgames；开发者公告自称 "urb"。→ 正文/站级配置写 `urbgames`（solo developer urb）。简报的「2026-12-21 发售、875 评测、四模式 Campaign/Classic/Mazocore/Trench、16 成就、Letters Home」均与官方一致。

## 2. 事实基准（Steam appdetails / 商店页 / 公告 / 成就页，2026-12-23 抓取）

- `name` Mud and Blood；`steam_appid` 1391530；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["urbgames"]；`publishers` ["urbgames"]；`website` http://mudandblood.net/new/ ；Franchise: Mud and Blood。
- `release_date` **Dec 21, 2026**；商店页 **Early Access Release Date: Nov 30, 2021**。
- genres: Action, Adventure, Strategy；tags: Action RTS, Real Time Tactics, Difficult, Sandbox, RTS, Strategy, Top-Down, World War II, Procedural Generation, Action, Tactical, Military, Hand-drawn, Singleplayer, Class-Based, Gore, Indie, Replay Value, Adventure, 2D。
- `price_overview`（US）：initial 1299 / final 1299 / discount 0 → **$12.99**；iGAMEMag：£10.29 / €10.79；WarpNav（社区）：¥43.00。
- `platforms` Windows true / mac false / linux false；`supported_languages` English（full audio）；`categories` Single-player、Family Sharing。
- `recommendations.total` **875**；商店页 HTML：**86% of the 875 user reviews positive → Very Positive**。
- `achievements.total` **16**（15 可见 + 1 隐藏，7 rare）；`demos` appid **1726680**；screenshots 13；movies 1；dlc null。
- 配置：Min Windows 7 / i5 / 1 GB RAM / 700 GeForce / DirectX 10 / 1 GB / 16:9；Rec Windows 10 / i7 / 2 GB RAM / 900/10x GeForce / 1080p 16:9。
- Steam News RSS 全量 **10 条**（2023-10-22 → 2026-12-22），关键：
  - **1.0 "Mud (Mod) and Blood 1.0"**（2026-12-22）：出 EA；新 UI；主菜单直进 Campaign/Classic/Mazocore/Trench；地图跟到 Berlin；Classic Stats（Career → Classic Stats → Waves per Game，6 tab，最近 100 场）；重做 Omaha 登陆；**Letters Home**（debrief 或 Career → Memorial 点十字，含军医信/同袍记忆）；**Mazocore**（6 人、Hardcore D-Day、400+ 英里 ~85 英里连续战斗、每 sector 3 隐藏 BC、32 分钟昼夜、rain 卡壳/snow 士气、Take Charge 收编友军与 Ostruppen、1 人可胜、伤员回头救、独立存档 90 秒自动存、Shift 3x 平移）；**Trench** 周五新指挥官（12 卡、F5 重掷、Bruno 的 Panther 15 TP + 无线电手）、**M7 Priest**（15 TP、105 mm、counter-battery）、**Magdeburg Corridor** maps 300–319、German Pionier、scoped G43 25%、Squad Files 22 stats、Westpointer/Tactical Advantage、Defensive Position +1 aim / Hold Fast 翻倍 / cap +6、工具箱修理 4 秒、德军手雷炸补给堆、Counterattack Commendation、Break Through 10 人、Commander's Coins≤15 / 4 卡包 24 / 交易 / Card Book、Classic 与 Trench 共用 suspended slot、F2/F9/I/Alt/Esc、**14 个社区 mod + QuarterMaster**（Recon、German Side、3 人 co-op 18-sector campaign）、mod 禁用成就与排行榜。
  - **Moongrave**（2025-10-30）：Campaign AI 重写（SS 激进 / Luftwaffe 防守 / reload 躲树后）、Moongrave ribbon、Remembrance ribbon（事件 wave 100，效果同 MnB2）、Discipline ribbon 修复、Johnson LMG。
  - **Summer Sale Patch**（2025-06-29）：Hardcore D-Day 不再默认、新 Directives ×7（wave 50 解锁）、Officer XP fix 等。
  - **DDay patch**（2025-06-07）：Classic **Directives**（每 50 波、随机稀有度、可存可叠、TP Surge / Mass Resolve 各 5 档、wave 100 二选一 / 150 三选一）、Feldgendarmerie、Puma（载 Jägers）、Volkssturm 新 AI、Manor（Vultures Nest）、Bridges / A Bridge Too Far。
  - **Demo update**（2025-01-10）：Demo 0.4.8a、Volksgrenadiers / Luftwaffe Infantry / Officers、Trench 重做、载具机制、Siege ribbon 修复。
  - **0.4.8**（2024-12-20）：Trench 物品成本变化、17 新卡、Trench 1 恐慌可召回、工坊屋顶、Xmas event、Trench 军医 5 HP/tick。
  - **Trench Mode update**（2024-10-13）：全 Classic 载具卡、AT Rifle/Bazooka 卡、.50 cal、artillery cards、Bofors、小口径伤车辆/坦克、medics heal、德军强度/火炮下调。
  - **No Mercy 0.4.7**（2024-10-06）：Ctrl+1–6 编组、Tobruk/Pillbox/Naval Gun、Defensive Position 5 TP、Trench 重做（独立 rank/机制、预定敌方指挥官、12 组件可损、AT 步枪 10 发 20% gas、Blenkorper / AT bundle grenade、卡片稀有度：法军最常见 / 空降最稀有）。
  - **Holidays**（2023-12-23）：gib Santa → max TP ribbon、Trench Combat Mode for Classic（撤战壕 20 TP 最多 5 次、TP 上限 20）、Rush mode（首次晋升解锁，波间隔短、敌速匹配、独立 AI）、Churchill。
  - **0.4.5**（2023-10-22）：Campaign 士气条、Guerrilla Warfare ribbon 修复、roofless ruins 41% cover、frangible ammo bleed 等。
- Steam 成就页 16 条（名称/条件/全球解锁率）：Beach Day 69.1%、Classic Novice 33.7%、Campaign Novice 27.4%、It's in the game 23.7%、Classic Veteran 19.0%、Kitchen Sink 17.7%、Counter Sniper Kill 17.6%、Officer Club 16.3%、Campaign Veteran 13.3%、Campaign Master 5.1%、Le Marquis 4.6%、Classic Master 4.2%、Keener 3.7%、Victory Day 2.2%、Chunky Salsa 0.1%、隐藏成就（社区标 Airborne Challenge，6 commandos <10 分钟，0.6%）。
- 社区源：WarpNav（四模式顺序/操作/角色/战术/16 成就/¥43/1GB/English only）、GameKee（按键 11 行 + 总述：116th C 连 29th ID、330 天、6 人、TP/兵种/战术）、iGAMEMag（1.0 价格 £10.29/€10.79、模式、Mazocore、mods/co-op、配置）、Steam 讨论区 3 帖（best strat for classic / trench morale / Recovery from a Death Spiral）。

## 3. 关键词依据（与矩阵对应）

- 词库簇（132 独立词）：Guide/Beginner（9）→ `beginner-guide`；Modes/Missions（8）+ 二阶 campaign/trench → `classic-mode-guide` / `campaign-guide` / `trench-mode-guide` / `mazocore-guide`；Best/Ranking（9）+ Tier List（1）+ Build/Class（5）+ Weapons/Gear（2）→ `best-squad-guide` + `/tier-list`；Ribbons（12+）/ Medals / Awards → `ribbons-and-medals-guide`；Info/发售平台（33）+ Mods / Controls（并入 beginner）→ `release-date-platforms` + `/faq`。
- 噪声/撞名（不建页）：`bf1 through mud and blood characters` / `through mud and blood characters`（Battlefield 1 战役）；`mud and blood board game` / `movie` / `quote` / `art` / `meaning` / `com` / `cross` 等歧义词；其余见 keyword 报告噪声表。
- 矩阵：`keyword-results/mudandblood-matrix.md`（5 组 P0：Onboarding & Controls / Game Modes / Best Units & Squads / Ribbons & Achievements / Release, Platforms & FAQ；+ 1 组 P1 D+30 候选：enemies-boss-guide、series-and-mods-guide；P0 9 行 = 8 guide + `faq` 路由；`/tier-list` 路由单列编辑速查，避免空占位）。
- `node scripts/keyword-coverage.mjs --slug mudandblood --check` → **exit 0，P0 9/9 = 100%**，矩阵外 0。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/beginner-guide` | 第一小时：四模式顺序、键位、掩体 vs 隐蔽、压制/士气、TP、指挥官技能、常见错误 | beginner | 1,600 | SVG `beginner-flow.svg` + 7 表 | 53 / 153 |
| `/guides/classic-mode-guide` | Classic 无尽波次：TP、6 人规则、工事、Directives 每 50 波、Rush、Classic Stats、wave 70 墙、100 波构筑 | boss-or-mechanic | 1,418 | SVG `classic-defense.svg` + 4 表 | 56 / 157 |
| `/guides/campaign-guide` | Campaign D-Day→Berlin：巡逻、评级 A、晋升、战斗条件、兵种、St-Lô 破局、Letters Home、Magdeburg 300–319 | boss-or-mechanic | 1,567 | SVG `campaign-map.svg` + 5 表 | 54 / 156 |
| `/guides/trench-mode-guide` | Trench：5 条战壕、Break Through 10 人、Commander's Coins、卡包/Card Book、周五指挥官 Bruno、M7 Priest、士气 | boss-or-mechanic | 1,418 | SVG `trench-lines.svg` + 3 表 | 60 / 158 |
| `/guides/mazocore-guide` | Mazocore：6 人 Hardcore D-Day、400+ 英里、3 隐藏 BC、32 分钟昼夜、rain/snow、Take Charge、90 秒自动存 | boss-or-mechanic | 1,454 | SVG `mazocore-route.svg` + 3 表 | 56 / 158 |
| `/guides/best-squad-guide` | 编辑视角最佳配队/兵种/武器/反坦/载具；S/A/B/C + 每模式配队 + 反坦对比 | tier-list | 1,284 | SVG `best-squad.svg` + 5 表 | 51 / 153 |
| `/guides/ribbons-and-medals-guide` | 丝带/勋章（Career、Classic/Campaign/Trench、官方点名丝带与效果）+ 16 个 Steam 成就条件/解锁率/技巧 | boss-or-mechanic | 1,335 | SVG `ribbons-career.svg` + 4 表 | 56 / 154 |
| `/guides/release-date-platforms` | 发售 2026-12-21（EA 2021-11-30）/价格/Windows 配置/语言/评测/Demo/Mods/联机/作弊/系列背景 | faq | 1,306 | SVG `release-timeline.svg` + 6 表 | 56 / 157 |
| `/faq`（app/faq/page.tsx） | 购买前与站内 15 条问答（FAQPage JSON-LD：发售/价格/平台/配置/Demo/联机/模式/作弊/成就/丝带/评测/Flash 系列/Mazocore/Mods/非官方站） | faq | — | FAQ 组件 + 结构化数据 | 49 / 151（代码字段） |
| `/tier-list`（app/tier-list/page.tsx） | 编辑视角 S/A/B/C 4 层优先级 + What Changes This Order + 7 条 Sources + Update Log；无空占位 | tier-list | — | 4 层 tier 展示 + Sources 区 | 51 / 158（代码字段） |

- 合计 guide 正文词数：**11,382**（单篇 1,284–1,600，全部 ≥1,200；总 ≥8,000）。
- 每篇正文 1 个 markdown H1、首段 46–59 词、≥1 张原创 SVG + 13–38 行表格、5–10 条站内 `/guides/` 内链、sources 5–7 条且 Official 2–5 条；`related` 均为块状数组；H2 全部为问句式。
- 8 张原创 SVG 存于 `mudandbloodwiki/public/images/`（beginner-flow、classic-defense、campaign-map、trench-lines、mazocore-route、best-squad、ribbons-career、release-timeline），英文标注 + `<title>/<desc>` + 正文 alt + 图注，xmllint 全部通过；未使用竞品截图或 AI 生成假游戏画面。
- 模板页面已替换为新游戏内容：首页 `app/page.tsx` 6 条 FAQ_ITEMS + 3 条 QUICK_LINKS（指向 beginner-guide / classic-mode-guide / /faq）；`app/faq/page.tsx` 15 条 FAQ；`app/tier-list/page.tsx` 4 层 PRIORITY_TIERS + 7 条 Sources；`lib/metadata.ts` keywords 更新（去 codes，加 controls/ribbons/modes/mazocore）；`app/guides/page.tsx` description 已贴合本站；`app/about/page.tsx` Reference 条目改为 ribbon/achievement/unit-card 列表。

## 5. 使用的来源（URL + 抓取日期 2026-12-23）

官方（A 级，O1–O5）：
- O1 Steam appdetails API：https://store.steampowered.com/api/appdetails?appids=1391530&l=english&cc=us （名称/开发商 urbgames/发售 2026-12-21/$12.99/Windows only/English/875 评测/16 成就/Demo 1726680/配置/key features/about）
- O2 Steam 商店页 HTML：https://store.steampowered.com/app/1391530/ （86% of 875 Very Positive、tags、Early Access Release Date Nov 30 2021、Franchise Mud and Blood）
- O3 Steam News RSS 全量 10 条：https://store.steampowered.com/feeds/news/app/1391530/?cc=US&l=english
  - 1.0（2026-12-22）：https://store.steampowered.com/news/app/1391530/view/448834719639930567
  - Moongrave（2025-10-30）：…/view/667221877701214215
  - Summer Sale Patch（2025-06-29）：…/view/524221084670624469
  - DDay patch（2025-06-07）：…/view/524219173974313382
  - Demo update（2025-01-10）：…/view/532086714388185696
  - 0.4.8（2024-12-20）：…/view/524204130710848041
  - Trench Mode update（2024-10-13）：…/view/4547038257923210411
  - No Mercy 0.4.7（2024-10-06）：…/view/4704663339706379630
  - Holidays（2023-12-23）：…/view/3891737610810874975
  - 0.4.5（2023-10-22）：…/view/3704832514260921129
- O4 Steam 成就页：https://steamcommunity.com/stats/1391530/achievements （16 条，7 rare，全名称/条件/全球解锁率）
- O5 官方站点字段：http://mudandblood.net/new/ （2026-12-23 访问 `/new/` 返回平台 404；未引用站内内容）

社区（B/C 级，B1–B6）：
- B1 WarpNav 1.0 攻略：https://warpnav.com/mud-and-blood-guide （四模式顺序/操作/角色/战术/16 成就/价格 ¥43/1GB/English only）
- B2 GameKee 按键页与总述页：https://www.gamekee.com/mudandblood/666395.html 、https://www.gamekee.com/mudandblood/644663.html （键位表、116th C 连/29th ID/330 天/6 人、TP、兵种、战术）
- B3 iGAMEMag 1.0 报道（2026-12-22）：https://igamemag.com/en-gb/mud-and-blood-1-0-release/ （£10.29/€10.79、模式、Mazocore、Letters Home、指挥官、M7 Priest、Magdeburg、co-op mod、14 mods、配置）
- B4 Eikyuu Survival Hub 1.0 guide（仅搜索索引摘要；WebFetch 403，不作独立来源）：https://eikyuusurvivalhub.com/blog/mud-and-blood-1-0-launches-mazocore-classic
- B5 Steam 讨论区 3 帖（玩家内容）：best strat for classic https://steamcommunity.com/app/1391530/discussions/0/592899068296974727 ；trench morale https://steamcommunity.com/app/1391530/discussions/0/592904149587348690 ；Recovery from a Death Spiral https://steamcommunity.com/app/1391530/discussions/0/592901506443920262/
- B6 URB-Games Fandom Ribbons（仅搜索索引摘要；WebFetch 402；系列旧版）：https://urb-games.fandom.com/wiki/Ribbons

完整摘录与冲突/缺口清单见 `keyword-results/mudandblood-sources.md`。已保存的差异：developer 字段 urbgames vs 简报 urb/Urbgames；1.0 发售 2026-12-21 vs EA 起始 2021-11-30（两者都写）；$12.99 vs £10.29/€10.79/¥43.00（按来源标注）；隐藏成就条件仅社区；demo 是否已更到 1.0 `[Unconfirmed]`；完整 Steam 1.0 丝带清单/86 条说法 `[Community]`/`[Unconfirmed]`；官方站点 `/new/` 404。

## 6. 命令与退出码

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug mudandblood --name "Mud and Blood" --developer "urbgames" --publisher "urbgames" --release-date 2026-12-21 --steam-id 1391530 --domain mudandbloodwiki.vercel.app --dir mudandbloodwiki --no-codes --description "..." --genre-line "..."` | 0 | 站点生成；GA4 一次成功：propertyId **571106152** / measurementId **G-HTC3QL0R62**；dashboard 注册新增；飞书人工表补行（站点 + GA4 两列）；`--no-codes` 清掉 about/guides 文案，metadata 的 codes 关键词由人工补删 |
| Dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site mudandbloodwiki` | 0 | ✓ mudandbloodwiki 已在 dashboard 注册 |
| Guide lint | `node scripts/lint-guides.mjs mudandbloodwiki --changed` / `node scripts/lint-guides.mjs mudandbloodwiki` | 0 / 0 | 新文件 untracked 时 --changed 检 0 篇；全量检 8 篇，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs mudandbloodwiki` | 0 | ✓ 无模板残留 |
| SEO 本地 | `node scripts/seo-check.mjs --site mudandbloodwiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知缺口） |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug mudandblood --check` | 0 | P0 9/9 100%；P1 0/2（D+30 候选）；矩阵外 0 |
| 依赖安装 | `cd mudandbloodwiki && pnpm install` | 0 | pnpm v12.15.0，Done in 1.3s |
| 构建 | `cd mudandbloodwiki && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页；路由 `/` `/faq` `/tier-list` `/guides` `/guides/[slug]`(8) `/sitemap.xml` `/robots.txt` + 信任页 |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project mudandbloodwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | Created project + `.vercel/project.json` + `.env.local` |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh mudandbloodwiki` | 0 | 新部署 `mudandbloodwiki-om0t2wyke-...`，alias ● Ready；deploy-log ok |
| 部署 #2（QA 措辞修正后） | 同上 | 0 | 新部署 `mudandbloodwiki-o3xrk5bek-...`，alias ● Ready；deploy-log ok |
| 部署 #3（tier-list description 改到 158 字符后） | 同上 | 0 | 新部署 `mudandbloodwiki-rap6bpy7o-...`，alias ● Ready；deploy-log ok |
| SEO 线上 | `node scripts/seo-check.mjs --site mudandbloodwiki --live --report logs/seo-fix-mudandbloodwiki.md` | 0 | ERROR 0 / WARN 10（L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1，均暂不处理项）；报告已写 |
| 广告位（线上） | `node scripts/check-ad-slots.mjs mudandbloodwiki --live` | 1 | 预期失败：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（新站 zones 空，待飞书人工填；未改 zones） |
| 新站体检 | `node scripts/check-new-sites.mjs --site mudandbloodwiki` | 1 | 线上 200 / sitemap 16 / H1 1 / GA4 有 / 广告位 缺 / 看板 有（本地）/ 看板线上 未生效 / GSC 有 / SEO 0 ERROR；exit 1 仅因广告位与看板线上未生效（待人工/主 Agent） |
| 部署日志 | `logs/deploy-log.jsonl` 末尾三行 | — | `2026-12-23T04:51:12+0800 mudandbloodwiki ok`、`2026-12-23T04:53:26+0800 mudandbloodwiki ok`、`2026-12-23T04:55:39+0800 mudandbloodwiki ok` |

## 7. 部署与线上复验结果（2026-12-23）

- DNS：`dig +short @1.1.1.1 mudandbloodwiki.vercel.app A` → `64.29.17.3`、`216.198.79.3`（后续 64.29.17.195 等），全部用 `curl --resolve`。
- 生产 alias（`vercel inspect mudandbloodwiki.vercel.app`）：最终指向 deployment `mudandbloodwiki-rap6bpy7o-zhaoq0103s-projects.vercel.app`（status ● Ready，Aliases 含 `https://mudandbloodwiki.vercel.app` 与 `https://mudandbloodwiki-zhaoq0103s-projects.vercel.app`）。两次中间 inspect（首次部署与措辞修正后）也确认 ● Ready + 两个 alias。
- 逐页 HTTP/H1（线上）：`/` `/guides` `/faq` `/tier-list` `/about` `/contact` `/privacy` `/terms` 各 200 h1=1；8 篇攻略全部 200 h1=1；未知路径 `/__missing_xyz` 404 h1=1（真 404）。
- 静态资源：`/sitemap.xml` 200（**16 条 loc**：首页、`/guides`、`/faq`、`/tier-list`、`/about`、`/privacy`、`/terms`、`/contact` + 8 篇攻略）；`/robots.txt` 200（`Allow: /`，`Sitemap: https://mudandbloodwiki.vercel.app/sitemap.xml`）；`/google12f8715471cef7b7.html` 200；`/icon.png` 200；8 张 `/images/*.svg` 全部 200。
- 内容级验证：8 篇攻略逐页 grep 关键小节/事实文本全部命中（F9、Directive reward track、R100 pretty often、Magdeburg Corridor、Letters Home、Bruno、Break Through、90 seconds、Take Charge、Chunky Salsa、Airborne Challenge、Counterattack Commendation、Dec 21, 2026、1726680）；`/faq` grep "Does Mud and Blood have multiplayer or co-op?" + `FAQPage` JSON-LD；`/tier-list` grep "Core four for a six-man squad"；首页含 GA4 `G-HTC3QL0R62`；攻略页 canonical 指向自身、JSON-LD 完整、SVG `<img alt=...>` 完整；QA 修正后的 4 处措辞已在线上生效（Several players argue / WarpNav warns against stacking / single-player by design / community guides say the Medic）。
- `logs/seo-fix-mudandbloodwiki.md`：ERROR 0 / WARN 10（均为已知不处理项：静态页 canonical 与线上 title 长度）。tier-list description 最初 168 字符触发 L-DESC-LEN WARN，已改为 158 字符并重部署，WARN 由 11 降到 10。

## 8. 配置与台账状态

- **GA4**：propertyId **571106152** / measurementId **G-HTC3QL0R62**；`lib/seo-config.ts` 的 `googleAnalyticsId` 已由脚本写入（未手改）；`dashboard/lib/sites.ts` 已注册（`check-dashboard-registry` exit 0）；飞书「站点台账(人工)2026-12」已由脚本补 `mudandbloodwiki` 行（站点 + GA4 两列）。
- **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号尚未建属性/验证（待人工或主 Agent 按 profile 7 流程处理），之后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
- **广告位**：`lib/adsterra-zones.ts` 保持模板空值（未手改）；待人工在飞书填两个广告位代码，20:00 `sync-ledger-manual.mjs` 回填+部署。`check-ad-slots --live` exit 1 属预期。
- **看板线上**：本地已注册；dashboard 需主 Agent commit + push 后线上才生效（`check-new-sites` 报「看板本地已注册但线上未生效」）。
- **图标**：`public/icon.png` 仍为模板图标。
- **未手改**：`lib/adsterra-zones.ts`、广告组件、`keyword-results/CANDIDATE-POOL.md`、`keyword-results/mudandblood.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`logs/qa-report.md`、`logs/delivery-*.json`、`logs/daily-scan-*`、其他站点目录。`lib/seo-config.ts` 仅由 new-site/ga4 脚本写入；`lib/metadata.ts` 为内容层关键词修正（去 codes）。

## 9. QA 快速结论（docs/agents/05 + 06）

**QA 结论：PASS（附人工待办）** — 详见 `logs/qa-build-mudandbloodwiki-2026-12-23.md`

- Residue：✅ Clean（`check-site-residue` exit 0；无 `{{UPPER_SNAKE}}`、无模板源站身份、无他站游戏名/域名、无 Hugo shortcode、无中文标记；`--no-codes` 的 metadata 残留已清理）。
- 事实/编造核查（8/8 篇全量 + `/faq` + `/tier-list` 对照 O1–O5 / B1–B6）：所有数值/具名实体均可落到来源；官方未公布的 Steam Deck / demo 1.0 状态 / 第三方 trainer / 完整 1.0 丝带清单 / 隐藏成就条件 / 部分冷却数值均标 `[Unconfirmed]` 或 `[Community]`；社区玩家 anecdote 具名标 Community；复核中修正 4 处归属/措辞并重跑门禁。
- 格式：8 篇 title 51–60、desc 153–158、H1=1、首段 46–59 词、词数 1,284–1,600、内链 5–10 条、sources 5–7 条（Official 2–5）、8 张 SVG + 13–38 行表；`related` 块状数组。
- 基建：build exit 0；deploy exit 0（三次，最终 `mudandbloodwiki-rap6bpy7o-...`）；线上全部 200/H1=1、sitemap 16 条、真 404；SEO `--live` exit 0（ERROR 0 / WARN 10）；dashboard 本地注册 exit 0；ad-slots 空 zone 预期 exit 1。

## 10. 待人工 / 待主 Agent 事项

1. **Git 提交**：本任务按约束未执行 `git add` / `git commit` / `git push`；新增/修改：`mudandbloodwiki/`、`keyword-results/mudandblood-matrix.md`、`keyword-results/mudandblood-sources.md`、`logs/seo-fix-mudandbloodwiki.md`、`logs/build-2026-12-23-mudandblood.md`、`logs/qa-build-mudandbloodwiki-2026-12-23.md`；脚本自动写：`.agent/ga4-ids.json`、`dashboard/lib/sites.ts`、`logs/deploy-log.jsonl`、`logs/new-site-ga4.json`（若生成）、飞书台账行。注：`public/` 资源受全局 `~/.gitignore_global` 的 `Public/` 规则影响，commit 时需 `git add -f mudandbloodwiki/public/`（含 8 张 SVG + icon + google html）；`mudandbloodwiki/.env.local` 是 `vercel link` 生成的本地文件（gitignored），勿提交。
2. **广告位（人工）**：在飞书「站点台账(人工)2026-12」的 `mudandbloodwiki` 行填写两个广告位代码；`check-ad-slots.mjs` 目前 exit 1 属预期。MUST NOT 手改 `lib/adsterra-zones.ts`。
3. **GSC（人工/主 Agent）**：在 GSC 账号（zhaoq8278@gmail.com，ego profile 7）为 `https://mudandbloodwiki.vercel.app` 建属性并验证（验证文件已在线 200），随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
4. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册；需 coordinator 提交并推送，Dashboard 部署后 `/api/traffic` 才会出现新站。
5. **图标**：`public/icon.png` 仍为模板图，建议后续换官方风格图标。
6. **new-site.mjs 小缺陷**：`--no-codes` 的 `lib/metadata.ts` strip 正则未匹配模板当前关键字行（`"{{GAME_NAME}} codes",`），本次手工清理；建议后续修脚本避免下一个 `--no-codes` 站漏掉 codes 关键词。
7. **SEO WARN（不阻塞，按 2026-10-29 决定不处理）**：静态页 canonical 缺口；title/description 长度 WARN（含模板后缀导致的线上 title 长度）；`seo-check --live` exit 0。

## 11. 未解决 / 说明

- **Steam News API 不可达**：`api.steampowered.com/ISteamNews` 本机 curl 超时（DNS 解析正常但连接失败；WebFetch 也 30s 无响应），改用官方 `store.steampowered.com/feeds/news/app/1391530/` RSS 拿到全量 10 条公告（含 1.0），gid 链接来自 RSS 的 `<link>`，格式与既有站一致。
- **Steam 成就页 / 社区讨论**：Steam 社区直连被本机网络影响时改用 WebFetch 成功（成就页 16 条含解锁率；3 个讨论帖均有内容）。
- **namu.wiki / Fandom**：WebFetch 403/402，仅用搜索索引摘要；namu.wiki 内容未被采用为独立来源，Fandom 丝带页只作 `[Community]` 背景并标未核实。
- **deploy-wiki-site.sh 别名检查**：两次部署脚本内 `vercel inspect` 均打印「取不到生产别名」（与参考站同样现象），但手工 `vercel inspect` 复核 aliases 正确、部署 Ready、线上内容级验证全部通过；`deploy-log.jsonl` status ok。按规则记录，不改脚本。
- **`lint-guides.mjs --changed` 对新站检 0 篇**：因新站未 git add，`git status --porcelain` 看不到未跟踪的 content 文件；已改用 `node scripts/lint-guides.mjs mudandbloodwiki` 全量检 8 篇（0 ERROR / 0 WARN）作为证据，建议主 Agent 知悉（部署脚本第 0 步 `--changed` 对新站同样检 0 篇）。
- **版本号**：官方未给 1.0 具体 build 号，站内 version 统一写 `1.0 (December 2026)`。
- 未编辑 `logs/expand-daily.json`、`keyword-results/CANDIDATE-POOL.md`、`keyword-results/mudandblood.md`、`lib/adsterra-zones.ts`、`STATS-游戏站点统计.md`、`logs/qa-report.md`、`logs/delivery-*.json`、`logs/daily-scan-*`、其他站点。
