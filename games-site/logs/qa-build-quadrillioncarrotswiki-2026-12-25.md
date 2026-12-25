# QA Report — 2026-12-25 — quadrillioncarrotswiki（新建，BUILD-2026-12-25-quadrillioncarrotswiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings（附人工待办；0 🔴 阻断 / 2 🟡 内容小警告 + 2 🟡 模板文案残留 / 基建待办 广告位 + GSC + 图标）**
- 范围：1 站 `quadrillioncarrotswiki`（Quadrillion Carrots，appid 5152560，TryMyGames / Own It Interactive，2026-12-03 发售，$5.99 / Linux 支持，单人，32 成就），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/quadrillioncarrots-sources.md`（O1–O5 官方、C1–C5 社区，抓取 2026-12-25）+ 本轮现抓 Steam appdetails / News API / 成就全局 API / 成就页 / 商店页 / quadcarrots.wiki 页面。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| quadrillioncarrotswiki | 8 | `check-site-residue.mjs quadrillioncarrotswiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`lib/seo-config.ts` → `googleAnalyticsId: 'G-2YGSJ2MRXB'`（真 G- id，非占位）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 6 条（本站事实）；`app/faq/page.tsx` 15 条本站问答；`app/tier-list/page.tsx` 已填 5 层 PRIORITY_TIERS + What Changes + 5 条 SOURCES + Update Log（非空占位，无 `PLACEHOLDER`）；`lib/schema.ts` videoGameSchema 为 TryMyGames / Own It Interactive / 2026-12-03 / Steam, PC。
- 🟡 **模板文案残留（非阻断，建议改）**：`app/page.tsx:55-56`「Stuck on a boss or a system? / Mechanic and boss pages explain the fight …」、`app/about/page.tsx:28`「Bosses and challenges: fight structure, readable patterns…」、`app/guides/page.tsx:10`「…boss strategies…」、`lib/metadata.ts:34`「Quadrillion Carrots boss guide」—— 本站没有常规 boss（只有 Forgotten Island 的 Elden Mandrake + Steam News 提到的 boss fight），措辞偏模板。`app/page.tsx:12` 的 `// TODO(per site)` 是注释（不是正文占位符）。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | SVG | 表格行 |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|---:|
| 1 | safe-code-guide | codes | 1,600 | 56 | 160 | 54 | 1 | 5 | 3/6 | 1 | 7 |
| 2 | beginner-guide | beginner | 1,599 | 54 | 157 | 55 | 1 | 6 | 3/5 | 1 | 13 |
| 3 | great-gate-and-portal-guide | boss-or-mechanic | 1,600 | 57 | 159 | 57 | 1 | 6 | 3/5 | 1 | 9 |
| 4 | robots-and-propeller-guide | boss-or-mechanic | 1,430 | 60 | 153 | 55 | 1 | 6 | 3/5 | 1 | 14 |
| 5 | tools-and-upgrades-guide | tier-list | 1,296 | 54 | 152 | 52 | 1 | 6 | 3/6 | 1 | 14 |
| 6 | collectibles-and-targets-guide | boss-or-mechanic | 1,220 | 55 | 158 | 51 | 1 | 6 | 3/6 | 1 | 10 |
| 7 | release-date-platforms-faq | faq | 1,283 | 58 | 156 | 51 | 1 | 6 | 3/5 | 1 | 10 |
| 8 | achievements-guide | boss-or-mechanic | 1,219 | 59 | 154 | 49 | 1 | 6 | 4/5 | 1 | 12 |

- 合计 **11,247 词**（lint 同口径；≥8,000）；单篇 1,219–1,600（全部 ≥1,200）；title 54–60、description 152–160；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1）；首段 49–57 词（40–60）；`related` 全部块状数组、每篇 5–6 条且指向存在 slug。
- 页型覆盖：codes（safe-code-guide，安全箱 4 符号谜题，**不是兑换码**）+ beginner + boss-or-mechanic×4（great-gate / robots-and-propeller / collectibles-and-targets / achievements）+ tier-list（tools-and-upgrades）+ faq（release-date-platforms）+ `/faq` 路由 + `/tier-list` 路由。`--no-codes` 建站（买断制无兑换码；无兑换码在 `/faq` 与 `safe-code-guide` 回答）。
- 非文字元素：每篇 ≥1 张原创 SVG（`public/images/` 共 8 张，英文标注，`<title>/<desc>`，xmllint 8/8 通过，线上 200 `image/svg+xml`）+ 数据表（每篇 3–6 张表，最大表 7–14 行，全部 ≥5 行）；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug quadrillioncarrots --check` exit 0，P0 8/8 = 100%，P1 2/4 = 50%（未落地 `patch-notes-history`、`hidden-pass-and-secrets`，D+30 前补）；矩阵外只有 `faq` + `tier-list` 路由。
- lint：`node scripts/lint-guides.mjs quadrillioncarrotswiki`（全站 + `--changed`）→ 8 篇全部通过（0 ERROR / 0 WARN）。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`5152560` cc=us）→ TryMyGames / Own It Interactive / Dec 3, 2026 / price 599→599（无折扣）/ Windows+Linux / Single-player（无多人、无 Workshop）/ 13 languages / achievements.total 32 / recommendations 3185；News API 14 条（10-19 → 12-18）；成就全局 API 32 条；成就页（Steam 返回 JS 内嵌 JSON：32 条 + hidden 0 + 描述）；商店页 HTML「English Reviews — Very Positive (89% of 1,468)」；quadcarrots.wiki 10 页（safe-code / best-upgrades / mandrakes / robot-locations / all-collectible / all-target-locations / hidden-pass-and-secrets / forgotten-island / near-new-game-plus / how-to-make-robot-angry）。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| achievements-guide.md | 32 条成就名 + 描述 + 全球完成率（逐条表）、0 hidden、Gotta Carrot Them All 29.2% 最低 / It Ain't Much 99.0% 最高、Skylight Cave vs Skylight Field、Leaping Heights [Unconfirmed]、Hidden Pass 7,777、Forgotten Island 30,000、无 targets 成就 | 成就页 JSON（脚本比对：名称 32/32 命中、描述 32/32 一致、hidden 0）、全局 API（14 条 % 与 MD 差 0.1 以内，如 97.6 vs 97.7，系取整/抓取时刻差）、News 12-04「special reward for destroying all targets」 | ✅ 一致；Leaping Heights 映射标 Unconfirmed；隐藏计数 0 与页面一致 |
| safe-code-guide.md | Barn 保险箱 4 符号每存档随机、10 glyph、重复允许、从 Symbol 10 起循环、4 区蓝卖管（Maze / Clearing / Terraced Hills / Mesas）、Field 编号 = 拨盘槽位、15 candidate pipes、给 Air Strike、每区 8/8/6 fields & 4/9/6 sell points、Call Air Support 50.2%、无兑换码 | quadcarrots.wiki/safe-code/（原文「rolled once per save file (repeats allowed)」「10 safe glyphs」「starts on Symbol 10」「Field 1 through Field 4」「holds the Air Strike tool」「15 candidate sell points in 4 zones」）+ appdetails + 成就 API | ✅ 一致；正文标注 community datamined + build 27552034、官方未描述该谜题 |
| beginner-guide.md | Skylight Field 200  carrots、Skylight Cave 改名（10-20）、Hold to Pull 1、Inventory tier 1/2 3/10、Sprint 15、Jump 50/120、Carrot Vision 100、Pitchfork 333、Rake 777、Beacon 5,000、Vacuum 6,000、Grenade Launcher 9,000、Barn 三箱 50/100/50、控制键表（E/Tab/M/V/Z/X）、卖点 30 s、前期工具价 | quadcarrots.wiki best-upgrades（「Hold to Pull for 1 coin」「Sprint unlocks for 15」「Jump costs 50 … 120 … double jump」「Carrot Vision unlocks for 100」）+ News（10-20 改名 / 10-29 30 s / 卖点）+ 成就 API | ✅ 一致；🟡 一处未见源：Inventory tier 1/2「5 → 15」「→ 50」carrots（best-upgrades 页只有价格 3 / 10 coins 一致，未见容量数字 → 建议标 [Community] 或删容量数字）；「Barn 三箱 50/100/50」与 collectibles 页表一致 |
| great-gate-and-portal-guide.md | 7 Teleport Stone 围 Barn portal、15 Chain Stone、14 Teleport + 15 Chain = 29 stone、7 unlinked 在 Great Gate Field 1 附近、12 spawn spots / 22 Mandrake、每只 7 HP、Clearing F4 / Terraced F7 / Cave F3 / Maze F1+F5 / Mesas F3+F4 / GG 5 场 ×3、8 个终极共 22 Carrot Souls（1/2/2/3/3/3/4/4）、Hidden Pass 从 Terraced Hills Field 3、Forgotten Island 30,000 +15%、Elden Mandrake、两种结局 | quadcarrots.wiki/mandrakes（「12 field-spawn spots hold 22 Mandrakes」「7 HP」「14 Teleport Stones — 7 portal-linked … and 7 … with no portal link」「15 Chain Stones」「22 Carrot Souls」）+ hidden-pass（7,777、+15% Income）+ forgotten-island（「sell all 30,000 island carrots」`Elden Mandrake Boss`）+ 成就 API | ✅ 一致（Honest：Stone 数标 community，成就有 API %） |
| robots-and-propeller-guide.md | 3 类机器人角色（Plucker/Collector/Hauler）、首轮 14 个维修点、每类 5/6/3 台（11,450 / 18,950 / 6,000）、28 个点位、10 Propeller Box、价格阶梯 450→5,000 / 450→7,500 / 1,000→3,000、升级 15,680 / 8,870 / 8,550、摸 10 次发怒、NG+ 机器人上限 30、12-12 改动（不再生成在墙里 / Plucker 避让 / Hauler 最近卖点 / 受损机器人免费重启）、12-18 闪红 SOS | quadcarrots.wiki/robot-locations（首轮 14、28 点位、10 Propeller、升级数）+ best-upgrades（机器人钱数拆分 6,000 / 11,450 / 18,950）+ angry（「pet … 10 times」「All 3 robot classes share the same threshold of 10 pets」）+ News（12-12 / 12-18 原文）+ 成就 API（92.0 / 76.7 / 39.3） | ✅ 一致；「NG+ 上限 30」、Propeller Box 分场点位、最后修复价 7,500/3,000 未在本轮抓取页逐条核到（来源标 Community） |
| tools-and-upgrades-guide.md | 8 工具（Hands/Pitchfork/Rake/Vacuum/Grenade Launcher/Beacon/Air Strike/Boomerang）、价格 333/777/5,000/6,000/9,000 合计 21,110、14 升级组 51 项 240,572 coins / 290 层、各组上限（3,254 / 9,003 / 69,320 / 4,490 / 10,670 / 11,315 / 12,680 / 16,370 / 18,000 / 25,670 / 26,700 / 8,550 / 8,870 / 15,680）、Carrot Price 0.25→0.3(1,500)→0.35(10,500)→0.4(18,000)→0.45(30,000)、8 终极 22 Souls、12 fountains 120 s、Hidden Pass +15% | quadcarrots.wiki/best-upgrades 逐项对照（表 14 组 × 14 数字全部命中；「240,572 coins across 290 paid levels」「21,110 coins」「22 Carrot Souls」「12 fountains … 120-second base」Carrot Price 四档原文命中）+ News 10-29 Toss / 12-04 移除最后 Carrot Price | ✅ 一致；🟡 一处措辞需注意：正文「the Dec 4 Day One Patch … removed the final Carrot Price upgrade — so if your build differs, trust the game's menu」与同页 Carrot Price 表（仍含 0.45/30,000 终档）并列，社区页原文也这么列（「removed the previous final」），但读者可能误解；建议加一句「community table 可能仍含被移除档位」 |
| collectibles-and-targets-guide.md | 10 figurines（Chef/King/Goggles/Ninja/Knight/Detective/Astronaut + Witch/Cowboy/Pirate）、25 targets 分区（Barn 2 / Cave 3 / Terraced 1 / Mesas 2 / Maze 3 / GG 3 / Clearing 0）、golden Grenade Launcher、20 chests 7,300、23 coin piles 414、Hidden Pass 7,777 / +15% + Collector + Witch、3 成就（93.9 / 66.7 / 29.2）、Open Sesame 92.7 | quadcarrots.wiki/all-collectible-locations + hidden-pass（「20 chests (7,300 coins)」「23 coin piles (414 coins)」「7,777 carrots」「1 field awarding a 15% global Income」）+ News 12-04（reward）+ 成就 API | ✅ 一致；figurine 位置与 target 外区分布为社区所报（正文标 Community） |
| release-date-platforms-faq.md | 2026-12-03 发售、Steam + PS5（10-28 公告原文「December 3 on Steam and PS5」）、$5.99 无折扣、Windows/Linux、单人、13 语言、32 成就、评测 Very Positive 89% of 1,468（英语）/ 全语 3,187 / 3,185 recommendations、最低 GTX 1050 / 8 GB / 5 GB、Steam Cloud、Family Sharing、Steam Deck & Steam Machine Verified（11-30）、PS5 $6.99 [Community]、demo 10-16 [Community]、无 Workshop / 无 Xbox·Switch、引擎 [Unconfirmed]（社区称 Unity）、更新时间线（12-04 / 12-12 / 12-18） | appdetails + 商店页 HTML + News API（14 条日期与标题逐条对上：10-19/10-20/10-21/10-23/10-25/10-28/10-29/11-04/11-30/12-01/12-04×2/12-12/12-18）+ 成就 API | ✅ 一致；PS5 价、demo 日期、折扣历史标 [Community]，引擎与 Steam charts 标 [Unconfirmed] |
| `/tier-list`（路由） | S/A/B/C/D 五层（Hold to Pull · Pitchfork · Collector → Carrot Price tier 1 · Inventory boxing · Sprint · Jump · Carrot Vision → Rake / robot upgrades → Grenade Launcher · Vacuum · Turbo Motor · Beacon → Fountains · Boomerang · max all）、数字与 tools 页一致（450 / 1,500 / 69,320 / 10,670 / 15,680 / 8,550 / 4,490 / 18,000 / 240,572）、成就 %（35.7 / 54.8） | 同 tools 页 + 成就 API + 社区页 | ✅ 一致；标「Editorial judgment — 数字要么有源要么标 unconfirmed」 |
| `/faq`（路由） | 15 条（发售日 / 价 / 多人 / PS5·Xbox·Switch / Steam Deck / 厂商 / 时长 / 兑换码 / 成就 / 引擎 / 手机 / 配置 / 最新更新 / demo / 非官方站） | 同 release FAQ + appdetails + News | ✅ 一致 |

- **诚实标注**：未确认项标 `[Unconfirmed]` 或 `[Community]`（精确成本、升级组数、机器人点位、Mandrake 数、收集品位置、PS5 价格、demo 日期、引擎、Leaping Heights 映射、Steam charts、game length）；冲突/过期值在正文注明（社区页成就旧值 15.7% / 20.4% 未采用，统一取 API 2026-12-25 值）。
- **内部一致性**：developer TryMyGames / publisher Own It Interactive、发售日 2026-12-03、$5.99、32 成就、13 语言、1,468 / 89%、工具价（333/777/5,000/6,000/9,000）、升级总量 240,572、Carrot Souls 22 各页一致。
- **反向虚构检查**：未声称有兑换码 / 多人 / co-op / Workshop / DLC / Season Pass / PvP / 职业；未编造未出现在源里的 Boss（Elden Mandrake 在社区页 + News「boss fight」有据）；「New Game+」在社区 ngp 页有据。
- **竞品复制**：本轮抓取的 quadcarrots.wiki 页面为数据型 wiki（表 + 短句），站点正文为原创组织（table 数字来自数据挖掘，正文叙述与 FAQ 均自写）；未发现逐段抄写。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard 注册 | GA4 | GSC 文件 | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| quadrillioncarrotswiki | ✅ 0/0（`--changed` + 全站） | ✅ | ✅ 21/21（build 报告） | ✅ ERROR 0 / WARN 1 | ✅ exit 0：ERROR 0 / WARN 13 | ✅（`quadrillioncarrotswiki-hizgsxfoa-…`；build 报告） | 12 路由 200 + 8 SVG + sitemap/robots/GSC 文件 200，guide H1=1，sitemap 16 loc | ✅ `check-dashboard-registry --site` exit 0 | ✅ G-2YGSJ2MRXB / property 571598217 | `google12f8715471cef7b7.html` 在线 200；GSC 属性待建 | ⚠️ exit 1（空 zone 预期） |

线上核验命令与结果（`dig +short @1.1.1.1 quadrillioncarrotswiki.vercel.app | tail -1` → `64.29.17.195` / `64.29.17.3`（Vercel anycast，两次解析不同 IP），`curl --resolve` 逐个）：`/` `/guides` `/faq` `/tier-list` + 8 篇 guide + `/sitemap.xml` `/robots.txt` `/google12f8715471cef7b7.html` 全 200；`<h1>` 每页 1；sitemap 16 loc 含全部 8 guide URL；8 张 SVG 线上 200 `image/svg+xml`；`/faq` 线上含「Quadrillion Carrots」、无 PLACEHOLDER；`/tier-list` 线上含「Quadrillion Carrots Tier List」。
`seo-check --live --json` 明细：ERROR 0 / WARN 13（S-CANONICAL-STATIC、L-CANONICAL×4、L-TITLE-LEN×4（`/` 24、`/guides` 37、`/faq` 30、`guides/achievements-guide` 线上 86 系模板 `%s · 站名` 追加，frontmatter 59）、L-DESC-LEN×4（`/` 163、`/guides` 132、`/faq`、`/tier-list` 177）、另 achievements desc 154→线上 164 见 build 报告）—— 均为 2026-10-29 决定暂不处理项。

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs quadrillioncarrotswiki` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空（`lib/adsterra-zones.ts` 空数组），待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 zones 文件。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建立/验证该站属性，待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 本地已注册（new-site 写入），`check-dashboard-registry --site` exit 0；线上 dashboard 是否已含新站待 coordinator commit 后确认（若 webhook 未生效，按既有做法手工 `vercel --prod` 部署 dashboard）。
4. **SEO WARN（按 2026-10-29 决定不处理）**：canonical 静态页（S-CANONICAL-STATIC + L-CANONICAL×4）、title/description 长度（L-TITLE-LEN×4、L-DESC-LEN×4）；`--live` exit 0。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **STATS**：build 未跑 `update-stats.mjs`，由主 Agent 处理。
7. **P1 候选未建**：`patch-notes-history`、`hidden-pass-and-secrets`（矩阵 P1 保留，D+30 前补）。
8. **模板文案残留（非阻断，建议 Builder 改）**：`app/page.tsx:55-56`「boss or a system / fight」、`app/about/page.tsx:28`「Bosses and challenges: fight structure」、`app/guides/page.tsx:10`「boss strategies」、`lib/metadata.ts:34`「Quadrillion Carrots boss guide」—— 本站无常规 boss 战，措辞属模板遗留。
9. **内容小警告**：`beginner-guide.md:97-98` Inventory 容量「5 → 15」「→ 50」数字本轮未见出处（价格 3/10 有源），建议标 [Community] 或删数字；`tools-and-upgrades-guide.md` Carrot Price 表含 0.45/30,000 终档但同页正文说 Day One Patch 已移除最后 Carrot Price 升级，建议加一句提示（社区表同样并列）。
10. **`--no-codes`**：`lib/metadata.ts` codes 关键词由 Builder 手工改为 `Quadrillion Carrots safe code`（模板 pattern 未命中）。

## 6. 队列 / 生命周期备注

- `logs/daily-scan-2026-12-25.json` buildQueue #1：C 池，D+21（2026-12-03 发售），1,446 评测（build 报告核为 1,468），独立词 176 / 攻略型 69 / guideShare 38.3%，P_eff=1；探测 `quadrillioncarrots.wiki` 000 / `.wiki.gg` 401 / `quadrillioncarrotswiki.com` 200（56 URL 厚站）→ 探测 1；SERP 另见 `quadrillioncarrotswiki.wiki`（33 URL 薄站）、`quadcarrots.wiki`、`whisperofthehouse.com` 等 → 主 Agent 复核 P_eff < 3。
- 生命周期：daily-scan 判「未定」（商店页 appdetails 当时不可达）；建站时 appdetails 已可达：绿灯 = 模拟/增量类 + 21 天内 4 次更新（12-04 / 12-12 / 12-18）+ 免费扩展；红灯 = 无多人、无工坊、纯单机。**周期候选倾向**，D+60 按 GSC 留存复核是否转长期维护。
- 本页未建 P1 候选（patch-notes-history / hidden-pass-and-secrets），已在矩阵保留为后续轮次。
