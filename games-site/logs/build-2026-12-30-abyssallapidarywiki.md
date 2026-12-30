# BUILD-2026-12-30-abyssallapidarywiki — 建站记录

- 任务：BUILD-2026-12-30-abyssallapidarywiki（2026-12-30 04:00 三轮扫描建站队列 #5，C 池；接续被 API 错误中断的前一次建站）
- 日期：2026-12-30
- 站点目录：`abyssallapidarywiki/`
- 域名：`https://abyssallapidarywiki.vercel.app`
- 游戏：**Abyssal Lapidary**（Steam appid 3797790），开发商 **Light Worm**、发行商 **XD**，**2026-12-09** 发售（Steam release_date "Dec 9, 2026"；12-04 公告 "December 9, at 7:00 PM (PST)"），Indie / RPG / Simulation，**$17.99 USD**（appdetails initial 1799 / final 1799 / discount 0；发售首两周 12% 折扣 $15.83，至 2026-12-23），Steam 平台 **Windows only**（mac false / linux false），**有 Steam Workshop**，**10 种语言**（English 全音频），**31 项成就**，无 DLC，Steam 评测 **Very Positive — 89% of 2,055**（商店页 `summaryGlobalNoOutliers` 1830 正 / 2055 总；英文 Very Positive 91% of 1,097），同时在线 **5,388**（`GetNumberOfCurrentPlayers`，2026-12-30），2026-12-17 公告销量超 **150,000 份**，每日在线数据基准日 2026-12-30
- 版本基准：**v1.0.8（December 28 Update — Controller Support & Steam Deck Optimisations）**；最新 Steam 公告 **2026-12-28「December 28 Update (v1.0.8)」**
- 关键词报告：`keyword-results/abyssallapidary.md`（2026-12-30 采集：原始建议 267 / 去重 162 / 有效词条 97 / 独立词 97 / 近重复变体 0 / 噪声率 40.1% / 品牌锚定率 59.9%）
- 前置产物：`keyword-results/abyssallapidary-matrix.md`、`keyword-results/abyssallapidary-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-30.json` buildQueue #5：Abyssal Lapidary（appid 3797790，**C 池**，发售 2026-12-09，D+20，评测 1,084，独立词 97，攻略型词 42，攻略型占比 43.3%，P_eff 1，lifecycle **长期候选**：绿灯「模拟/经营/沙盒」「创意工坊」，红灯 0，未核 3 项：更新频率 / Build·职业·卡组深度 / 评测是否集中首月）。
- 闸 1 需求：独立词 97 ≥ 20，攻略型 42 ≥ 15 — 通过。
- 闸 2 竞争：`logs/serp-verdicts.json` 2026-12-30 04:00 复核（WebSearch "Abyssal Lapidary wiki"：abyssallapidary.wiki 88 urls 厚 / abyssallapidarywiki.com 33 urls 厚 / abyssallapidary.wiki.gg 401 不可读 / abyssallapidary.com·whisperofthehouse.com·outputlag.com·Destructoid 单篇 → P_SERP=1，P_eff=max(1,1)=1<3 gate2 过）；词表全部指向本作，无撞名。差异化：全站只引官方原文（Steam appdetails / 商店页 / 13 条 Steam 公告 / Steam 评测与讨论区 / Steam API）+ 逐条标注，社区/第三方说法一律标 `[Community]`，未确认项标 `[Unconfirmed]`，不抄竞对正文。
- 闸 3 内容可写：官方源 O1–O5（Steam appdetails + 商店页 HTML、Steam News API 13 条 2026-06-12→2026-12-28、GetNumberOfCurrentPlayers、成就 31/highlighted 10、Steam Deck 兼容项与语言表）+ 社区源 C1–C4（Steam 评测 top-rated/mostrecent、讨论区 5 帖、demo 期公告）可填满 9 页且每页 ≥2 源含 ≥1 官方 — 通过。
- **生命周期**：daily-scan 判 **长期候选**（绿灯 = 模拟/经营/沙盒 + 创意工坊；未核 3 项不阻断）— 首批 9 页按 P0 照建；D+30 按 PV 复核。
- 站目录预检：`abyssallapidarywiki/` 已由 `scripts/new-site.mjs` 生成（本轮为**接续被 API 错误中断的前一次建站**：中断时 9 篇 guide、matrix/sources、页面内容已写入，只剩 lead 段位置/措辞待整理）。
- **简报前提与官方源核验**：`developers` = ["Light Worm"]、`publishers` = ["XD"]；`release_date` Dec 9, 2026；`price_overview` 1799 / 1799 / discount 0；`platforms` Windows true / mac false / linux false；`categories` Single-player, Steam Achievements, Steam Workshop, Camera Comfort, Color Alternatives, Custom Volume Controls, Playable without Timed Input, Save Anytime, Stereo Sound, Surround Sound, Steam Cloud, Family Sharing；无 `dlc` 字段、无 `demos` 字段；`achievements.total` 31；`supported_languages` 10；评测 Very Positive 89% of 2,055（英文 91% of 1,097）；同时在线 5,388；`website` 为空（官方无独立官网），`support_info` email indie@xindong.com。
- **官方源缺口记录**：① Steam 评测 API `store.steampowered.com/appreviews/3797790?json=1` 返回 000 超时 → 评测数取商店页 HTML 内嵌 `summaryGlobalNoOutliers`；② `?browsefilter=toprated` 返回 10 条全为 Recommended → 只用于引述观点，不作统计；③ 官方从未公布矿物硬度/韧性逐条数值或宝石效果倍率表 → 正文只写机制并标 `[Community]` / `[Unconfirmed]`；④ 官方公告未给出 4 棵天赋树 87 天赋完整清单 → 标 `[Community]`；⑤ 两个结局名（The Boundless Black Pool / Forget Me Not）是官方成就名，具体触发条件标 `[Community]`；⑥ SteamDB 页面 403，不引用。
- **官方源冲突/说明记录**：① Steam 商店页 HTML `bSteamDeck: false` vs `steamos_resolved_category: 2`（Playable）与 12-28 公告 Steam Deck 优化 → 正文以 Steam 商店页兼容项 Playable 为准并注明；② Steam `detailed_description` 写 "Official Launch: 10 December" vs release_date / 12-04 公告 "December 9, 7:00 PM PST" → 正文以 12-09 为准并解释时区；③ 12-04 公告 "157 types of ores" vs 12-10 公告 "150+ ore types" → 正文写 157 并注明 150+ 的另一说法；④ 06-12 playtest 公告写 8 语言 vs 商店页 10 语言 → 以商店页 10 为准。
- **竞对发现**（只用于题材，不引正文）：`logs/serp-verdicts.json` 记 abyssallapidary.wiki（88 urls）、abyssallapidarywiki.com（33 urls）、abyssallapidary.wiki.gg（401）、abyssallapidary.com、whisperofthehouse.com、outputlag.com 等。

## 2. 事实基准（Steam appdetails / 商店页 HTML / News API / Steam 评测与讨论区 / Steam API，2026-12-30 抓取）

- `name` Abyssal Lapidary；`steam_appid` 3797790；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["Light Worm"]；`publishers` ["XD"]；`website` 空；`support_info` email indie@xindong.com。
- `release_date` **Dec 9, 2026**；`genres` Indie, RPG, Simulation。
- `price_overview`（US）：initial 1799 / final 1799 / discount 0 → **$17.99**；launch 12% off $15.83（2026-12-09→12-23）。
- `platforms`: Windows true / mac false / linux false。
- `categories`: Single-player, Steam Achievements, Steam Workshop, Camera Comfort, Color Alternatives, Custom Volume Controls, Playable without Timed Input, Save Anytime, Stereo Sound, Surround Sound, Steam Cloud, Family Sharing。
- `supported_languages` **10**：English（全音频）+ Simplified Chinese, Traditional Chinese, French, German, Spanish - Spain, Japanese, Korean, Russian, Portuguese - Brazil。
- `achievements.total` **31**；highlighted 10：The Red of Desire / Silver Licence / Gold Licence / Quartz Licence / The First Cervical Vertebra (hidden) / The Boundless Black Pool (hidden) / Forget Me Not (hidden) / My Precious / For a King (hidden) / The Book of Stones。
- `recommendations.total` 2055；商店页 `summaryGlobalNoOutliers` 1830 正 / 2055 总（89.1%）；英文 Very Positive 91% of 1,097；`steamos_resolved_category: 2`（Playable，4 条轻微问题）；`bSteamDeck: false`。
- `pc_requirements` Min：Win 10 64-bit / i5-8400 或 Ryzen 5 2600 / 8 GB / GTX 1650·GTX 1060 6GB·RX 570（4 GB）/ DX12 / 10 GB；Rec：Win 10/11 64-bit / i5-10400 或 Ryzen 5 3600 / 16 GB / RTX 4070 / RX 7900 XT / DX12 / 10 GB。
- About This Game 原文摘录：「A gothic management sim set in a Victorian-inspired underground metropolis. Appraise raw ores, cut exquisite gems, and craft unique jewellery for strange clients. Some stones are worth a fortune. Others stare back.」「Beneath the underground city of Fathomholm, the stones are alive.」「Master the Craft / Craft for Strange Clients / Touch the Abyss / Explore Vermilion House」。
- **Steam News 13 条（2026-06-12 → 2026-12-28，全为 `steam_community_announcements`）**：06-12 Playtest 报名；10-16 Next Fest 公开 Demo；10-16 Demo 0.2.11；10-23 Demo 0.2.15（Copper→Silver→Gold→Crystal 声望阈值 40/100/270、monocle 比较硬度/韧性、base gem value factor +30%）；10-30 Wishlist 170,000；11-20 Patchnote 0.2.20；12-04 发售日公告；12-10 发售公告（v1.0 内容 150+ ores、4 种珠宝、Master Licence Tier 9、Steam Workshop malware 警告）；12-11 V1.0.5 + Known Issues FAQ；12-14 V1.0.6（Concave Cutting 3 层 12 种、Crusher +60 kg、Leech Extraction Needles blueprint、Purification Spike blueprint、Hauyne Perfect Zone Share、Ending 2 修复、Guild Dues 上调）；12-17 150,000 份；12-18 V1.0.7；12-28 V1.0.8（手柄支持、Steam Deck 优化、Stele 效果获取方式）。
- **Steam API**：同时在线 **5,388**（2026-12-30）。
- **社区（仅交叉，标 Community）**：Steam 评测 top-rated/mostrecent、Steam 讨论区 5 帖（How not to damage gems? / Gem sizes? / First three ore anomalies in the codex / tumbler? / Does this game use AI?）。

## 3. 关键词依据（与矩阵对应）

- 词库簇（97 独立词 / 97 有效词条）：beginner guide / beginner tips / starter guide / walkthrough / how to make money（→ `abyssal-lapidary-beginner-guide`）；skill tree / skills / abilities / talents / skill points / best skill tree（→ `abyssal-lapidary-licenses-and-skill-tree` + `/tier-list`）；ores / gem guide / gem effects / best gems / minerals / anachronite / hush stone / blind mans candle / pyramid rock / malachite / color guide（→ `abyssal-lapidary-ores-and-gems`）；best cut / faceting / cuts / gem cutting / faceting table / cut guide / jewelry guide / best jewelry（→ `abyssal-lapidary-gems-and-cuts`）；steles / stele rites / unity stele / catalyst stele / radiant stele / rituals（→ `abyssal-lapidary-steles-rites`）；best merchants / best shop allure / merchants / mineral sources / where to buy ores / ore merchants / auction / best way to make money（→ `abyssal-lapidary-merchants-and-sources`）；crafting / blueprints / crafting guide / upgrades / upgrade license / tool guide / best early tools / crusher / corruption（→ `abyssal-lapidary-crafting-and-blueprints`）；endings / endings guide / ending 2 / how many endings / achievement guide / achievements（→ `abyssal-lapidary-endings-and-achievements`）；release date / release time / price / price history / steam deck / demo / steam key / steamdb / switch / xbox / ps5 / console / gamepass / review reddit（→ `abyssal-lapidary-release-date-price-and-platforms`）。**不做 codes 页**（`abyssal lapidary codes` 无有效词，--no-codes 建站）。
- 噪声/撞名（40.1%，不建页）：`abyssal build poe` / `abyssal lantern osrs` / `abyssal lament` 等。
- 矩阵：`keyword-results/abyssallapidary-matrix.md`（7 组 MECE：入门与执照 / 矿石宝石切割 / Steles 仪式 / 商人与矿源 / 制作与蓝图 / 结局与成就 / 购买信息；P0 9 行 = 9 篇 guide 全覆盖；`/faq` 与 `/tier-list` 路由单列；P1 4 行未建：abyssal-lapidary-steles-unity-catalyst-radiant / abyssal-lapidary-aura-and-awareness / abyssal-lapidary-mineral-hunter-leads / abyssal-lapidary-workshop-mods；P2 3 行：abyssal-lapidary-awakening-corruption / abyssal-lapidary-troubleshooting / abyssal-lapidary-update-history）。
- `node scripts/keyword-coverage.mjs --slug abyssallapidary --check` → **exit 0，P0 9/9 = 100%**；输出另列「矩阵外的页 - faq」——脚本只解析 ≥5 单元格的行，矩阵 `/faq` 路由行是 4 单元格（同行站点同构），属脚本口径产物，不影响 exit 0；本轮顺手补了 `/faq` 一条 mods/Steam Workshop 问答（对齐矩阵 `/faq` 目标词 `abyssal lapidary mods` / `steam workshop`）。

## 4. 页面矩阵（9 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/abyssal-lapidary-beginner-guide` | 新手上手：Vermilion House / Fathomholm 设定、日常四问、头几天做什么、执照门槛、Awareness 与猫、早期错误、demo 存档继承（lead 43 词） | beginner | 1,538 | 2 表（2 张 ≥5 行） | 56 / 149 |
| `/guides/abyssal-lapidary-licenses-and-skill-tree` | 执照与天赋：licence 阶梯、Guild Dues、声望、Allure、技能点、4 棵天赋树（lead 58 词） | boss-or-mechanic | 1,597 | 5 表（4 张 ≥5 行） | 53 / 157 |
| `/guides/abyssal-lapidary-ores-and-gems` | 矿石全貌：157 种矿石、Hardness/Toughness、gem level/quality、gem effects、官方点名矿物、特殊矿石与 anomalies、Codex（lead 55 词） | boss-or-mechanic | 1,576 | 3 表（3 张 ≥5 行，含 14 行矿物表） | 57 / 158 |
| `/guides/abyssal-lapidary-gems-and-cuts` | 切割台：解锁、切法、Concave Cutting、容差、评分、Muscle Memory、cut estimates、珠宝、stele 所需（lead 59 词） | boss-or-mechanic | 1,549 | 5 表（5 张 ≥5 行） | 60 / 149 |
| `/guides/abyssal-lapidary-steles-rites` | Steles 仪式：解锁、Unity/Catalyst/Radiant、共享规则、准备、Black Stele、收益（lead 55 词） | boss-or-mechanic | 1,269 | 4 表（2 张 ≥5 行） | 60 / 143 |
| `/guides/abyssal-lapidary-merchants-and-sources` | 商人与矿源：官方点名商人、完整商人图、appointments、拍卖、执照分级、谁收购、Allure、消费规划（lead 51 词） | boss-or-mechanic | 1,416 | 7 表（5 张 ≥5 行） | 57 / 148 |
| `/guides/abyssal-lapidary-crafting-and-blueprints` | 制作链：工具、Crafting Blueprints、Crusher、处理台、upgrades/upgrade license、先做/先买、Steam Workshop（lead 52 词） | boss-or-mechanic | 1,463 | 6 表（5 张 ≥5 行） | 59 / 157 |
| `/guides/abyssal-lapidary-endings-and-achievements` | 两个结局（The Boundless Black Pool / Forget Me Not）、触发、隐藏成就、31 成就、bug 史、时长、前置（lead 56 词） | boss-or-mechanic | 1,398 | 7 表（4 张 ≥5 行） | 56 / 141 |
| `/guides/abyssal-lapidary-release-date-price-and-platforms` | 购买前 FAQ：12-09 发售、$17.99、demo、平台、Steam Deck、手柄、语言、配置、评测、在线、Steam key/SteamDB、AI、codes（lead 40 词） | faq | 1,233 | 7 表（5 张 ≥5 行） | 54 / 153 |
| `/faq`（app/faq/page.tsx） | 18 条购买前问答（本轮新增 mods/Steam Workshop 条）+ FAQPage JSON-LD | faq | — | FAQPage JSON-LD | title 53（线上含模板后缀 77）/ desc 155 |
| `/tier-list`（app/tier-list/page.tsx） | 4 层 PRIORITY_TIERS（S/A/B/C）：S = 放大镜/点凿+锤/弧凿+铲/Crystalmonger/委托；A = Silver 执照、Hand Drill、Precision Chisel、Crusher、Stele Rites；B = Concave Cutting、Hauyne、Jewellery Presets、展示柜、Mineral Hunter；C = Crystalmonger Supply IV、Leech 针+蓝图、Purification Spike、Master Licence、Steam Workshop + How to Read + 7 条 Sources + Update Log | tier-list | — | 4 层 tier 展示 + Sources | title 58（线上含模板后缀 82）/ desc 155 |

- 合计 guide 正文词数：**13,039**（lint 口径；单篇 1,233–1,597，全部 ≥1,200）；lint 0 ERROR / 0 WARN；静态检查 9/9 通过。
- H1 全 1；`related` 块状数组 8 条且全部指向存在 slug；sources 6–7 条且官方 4–7 条；**非文字元素 = 数据表**（每篇 2–7 张表，每篇至少 2 张 ≥5 行；未使用竞品截图或 AI 生成假游戏画面；未加 SVG，与 grimkeepwiki / motocrossthegamewiki 同口径）。
- **本轮修复（接续中断建站）**：① 9 篇 guide 的 lead 段都在 H1 之后，但全部以 `**` 开头 → `seo-check.mjs` 的 `firstParagraph()` 跳过 `^[-*|>]` 开头的块，量到的是正文第一个普通段落（曾报 P-LEAD-LEN ×3：beginner 81 / merchants 12 / release 26）。已把 9 条 lead 的首个加粗前移为普通文本开头（加粗保留在后文），并核实 9 篇真实 lead 均在 40–60 词（43/52/56/59/58/51/55/40/55）；seo-check 本地 WARN 从 4 降到 1（仅剩已知的 S-CANONICAL-STATIC）。② `release-date-price-and-platforms` 有一处重复小标题 `### Frequently asked questions` → 已删。③ `/faq` 补一条 mods/Steam Workshop 问答（对齐矩阵目标词）。
- **数字来源口径**：价格/平台/语言/配置/评测/成就取 2026-12-30 appdetails + 商店页 HTML；同时在线取同日 `GetNumberOfCurrentPlayers`；公告要点取 Steam News API 原文；评测/讨论区观点标 `[Community]`；未确认项标 `[Unconfirmed]`；官方未公布数值（硬度/韧性、倍率、天赋全表）未编造。

## 5. 使用的来源（URL + 抓取日期 2026-12-30）

官方（A 级，O1–O5）：
- O1 Steam appdetails：https://store.steampowered.com/api/appdetails?appids=3797790&l=english&cc=us ；商店页：https://store.steampowered.com/app/3797790/Abyssal_Lapidary/
- O2 Steam News：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3797790&count=100&maxlength=0&format=json （13 条，2026-06-12→2026-12-28）；公告页 https://store.steampowered.com/news/app/3797790
- O3 在线人数：https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=3797790 （5,388）
- O4 Steam 成就（appdetails highlighted）：https://store.steampowered.com/api/appdetails?appids=3797790&l=english&cc=us （total 31，highlighted 10）
- O5 Steam 商店页 Steam Deck 兼容项 / 语言表：https://store.steampowered.com/app/3797790/Abyssal_Lapidary/ （`steamos_resolved_category: 2` Playable，10 语言全 Full Audio）

社区（B 级，C1–C4）：
- C1 Steam 评测 top-rated：https://steamcommunity.com/app/3797790/reviews/?browsefilter=toprated&p=1&b=english
- C2 Steam 讨论区：https://steamcommunity.com/app/3797790/discussions/ （读 5 帖）
- C3 Steam 评测 mostrecent：https://steamcommunity.com/app/3797790/reviews/?browsefilter=mostrecent&p=1&b=english
- C4 Steam News 里的 demo 期内容（已并入 O2）

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 站点生成 + GA4（前一轮） | `node scripts/new-site.mjs … --dir abyssallapidarywiki --no-codes` | 0 | 站点生成；GA4 一次成功：**propertyId 571984810 / measurementId G-LDGE1XRZZF**；`dashboard/lib/sites.ts` 写入（Abyssal Lapidary Wiki）；`.agent/ga4-ids.json` 写入；`check-dashboard-registry.mjs --site abyssallapidarywiki` exit 0 |
| 12 文件检查 | 逐个 `[ -e ]` 检查 36 个必需文件 | — | 全部存在（package.json/tsconfig/vercel.json、lib×4、app×9+信任页×4、components×11、content/home-content.md、public/google12f8715471cef7b7.html 等）；`package.json` name=abyssallapidarywiki；`vercel.json` installCommand=pnpm install；`GoogleAnalytics.tsx` 从 `SITE_CONFIG.googleAnalyticsId` 读；Header/Footer/信任页站名/邮箱正确；Footer 含 Privacy/Terms 链接 |
| 残留 grep | `grep -rn "SpiritVale\|Witchspire\|mistfall\|aincrad\|The Mound\|Skills & Raids" abyssallapidarywiki/ --include="*.tsx" --include="*.ts"` | — | 空（0 匹配）；`check-site-residue.mjs` 也 exit 0 |
| 内容修复 | 9 篇 lead 段改为普通文本开头（加粗保留）、删除 release-date 重复 `### Frequently asked questions`、`/faq` 增 mods/Steam Workshop 问答 | — | 真实 lead 词数 43/52/56/59/58/51/55/40/55（全 40–60）；seo-check 本地 P-LEAD-LEN 消失 |
| lint | `node scripts/lint-guides.mjs abyssallapidarywiki` | 0 | 全部通过（9 篇，0 ERROR / 0 WARN）；`--changed`（deploy 第 0 步）同样 9 篇通过 |
| 静态检查 | 内联脚本（title/description 长度、H1、related 块状） | 0 | 9/9 通过；title 53–60、desc 141–158、H1 全 1 |
| 残留 | `node scripts/check-site-residue.mjs abyssallapidarywiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug abyssallapidary --check` | 0 | P0 9/9 = 100%；「矩阵外 - faq」为脚本只解析 ≥5 单元格行的口径产物（同行站点同构） |
| SEO 本地 | `node scripts/seo-check.mjs --site abyssallapidarywiki` | 0 | ERROR 0 / WARN 1（仅 S-CANONICAL-STATIC，已知缺口，暂不处理） |
| build | `pnpm install` + `pnpm build` | 0 | `✓ Compiled successfully`；22/22 静态页（9 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/_not-found、/robots.txt、/sitemap.xml、favicon）；构建产物 HTML 17 个内容路由 `<h1` 全 = 1；guide 构建 HTML 含 lead、`G-LDGE1XRZZF`、canonical、Article JSON-LD；`/faq` 含 FAQPage JSON-LD 与 Malware mods 新答案 |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns/preload.cjs" vercel link --yes --project abyssallapidarywiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | 创建 `prj_0YA2LVM7YkXXA4vdzQY0gyqDj4Sk` + `.vercel/project.json` + `.env.local`（gitignored）；preload 已重建（dns.lookup + dns.promises.lookup，含 opts.all，api.vercel.com → 64.239.123.193）；`vercel whoami` = ontheway0103 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns/preload.cjs" zsh ./deploy-wiki-site.sh abyssallapidarywiki` | 0 | `abyssallapidarywiki-ljjypy9sf-zhaoq0103s-projects.vercel.app`；HTTP 200；deploy-log ok（2026-12-30T12:55:44+0800）；脚本内 `vercel inspect` 3 次取不到 alias → 手工 `vercel inspect abyssallapidarywiki.vercel.app` 确认 **status Ready、target production、Aliases 含 `https://abyssallapidarywiki.vercel.app`** |
| 线上验证 | `dig @1.1.1.1 +short abyssallapidarywiki.vercel.app` → 216.198.79.67 + `curl --resolve` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、9 篇 guide、`/about`、`/privacy`、`/terms`、`/contact`、`/icon.png`、`/google12f8715471cef7b7.html`、`/sitemap.xml`、`/robots.txt` 全部 **200**；18 个 HTML 路由 `<h1` 全 = 1；sitemap **17 loc**（8 静态 + 9 guide）；robots `Allow: /` + 同 origin Sitemap；不存在路径 **404**；`/faq` 含 "Malware mods"；beginner 页含新 lead；`/` 含 `G-LDGE1XRZZF` |
| SEO 线上 | `node scripts/seo-check.mjs --site abyssallapidarywiki --live --report logs/seo-fix-abyssallapidarywiki.md` | 0 | ERROR 0 / WARN 11（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5、L-DESC-LEN×1（/guides 列表页）；均为 WARN 口径暂不处理项）；报告已写 `logs/seo-fix-abyssallapidarywiki.md` |
| 广告位 | `node scripts/check-ad-slots.mjs abyssallapidarywiki --live` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列）；layout 的 PAGE/GLOBAL 挂载与 GuideLayout 的 GUIDE 挂载已核对 |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site abyssallapidarywiki` | 0 | ✓ 已在 dashboard 注册 |
| build-history / STATS / delivery | 未动（按任务要求交主 Agent） | — | — |

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `abyssallapidarywiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；确认线上 dashboard 是否含新站（若 webhook 未自动生效，按既有做法手工部署 dashboard）。
4. **STATS / build-history / delivery**：未跑 `node scripts/update-stats.mjs`、未写 build-history、未写 delivery（按任务要求交主 Agent）。
5. **`public/icon.png`** 仍为模板图标。
6. **P1 候选未建**：abyssal-lapidary-steles-unity-catalyst-radiant、abyssal-lapidary-aura-and-awareness、abyssal-lapidary-mineral-hunter-leads、abyssal-lapidary-workshop-mods（矩阵 P1 行保留，D+30 前按数据补）；P2：abyssal-lapidary-awakening-corruption、abyssal-lapidary-troubleshooting、abyssal-lapidary-update-history。
7. **本地 `.env.local` / `.vercel/` 不入库**；commit 时若受全局 gitignore 影响需 `git add -f abyssallapidarywiki/public/`（`public/google*.html`、`public/icon.png`）。
8. 本轮未跑 git commit / push（主 Agent 统一提交）。
9. **生命周期**：daily-scan 判长期候选（绿灯 = 模拟/经营/沙盒 + 创意工坊）；未核 3 项（更新频率 / Build·职业·卡组深度 / 评测是否集中首月）不阻断 — 首批 9 页照建，D+30 按 PV 复核。
10. **官方源冲突记录**（已写进正文/记录）：bSteamDeck false vs Playable 兼容项；"Official Launch: 10 December" vs Dec 9；157 vs 150+ ores；8 vs 10 语言 → 均按较新官方源或商店数据明示并注明冲突。
11. **数据来源提醒**：矿物硬度/韧性逐条数值、宝石效果倍率、4 棵天赋树全表、结局具体触发条件、SteamDB 数据均标 `[Community]` / `[Unconfirmed]`；竞对站只用于题材确认，未引用任何正文或数值。
12. **seo-check 首段检测盲区（规则闭环建议）**：`scripts/seo-check.mjs` 的 `firstParagraph()` 用 `/^[-*|>]/` 跳过列表块，会连带跳过以 `**`（加粗）开头的普通段落 → 若 lead 段以 `**` 开头，P-LEAD-LEN 量的是正文后面第一个普通段落（同行站点 grimkeepwiki 也有以 `**` 开头的 lead）。本轮已把本站 9 条 lead 改为普通文本开头规避；脚本本身未改（交主 Agent 决定是否修正则）。
