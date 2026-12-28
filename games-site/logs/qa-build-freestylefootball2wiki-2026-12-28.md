# QA Report — 2026-12-28 — freestylefootball2wiki（新建，BUILD-2026-12-28-freestylefootball2wiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings（附人工待办；0 🔴 阻断 / 广告位 zone 未配置为预期人工待办 + GSC + 图标）**
- 范围：1 站 `freestylefootball2wiki`（FreeStyle Football 2，appid 4004820，WOORE / JOYCITY，2026-12-03 发售，$29.99，5v5 在线，25 成就），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/freestylefootball2-sources.md`（O1–O8 官方、C1–C7 社区，抓取 2026-12-28）+ 本轮现抓 Steam appdetails / 商店页 HTML / News API（45 条）/ 成就页 + 全球完成率 API / 官方站 common.js charData + translation.js / 官方 CMS API 199 / Xbox / PS Store / 官方 YouTube oembed。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| freestylefootball2wiki | 8 | `check-site-residue.mjs freestylefootball2wiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`lib/seo-config.ts` → `googleAnalyticsId: 'G-F0KB9CYLTR'`（真 G- id，非占位）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 6 条（本站事实）；`app/faq/page.tsx` 12 条本站问答；`app/tier-list/page.tsx` 已填 3 层 PRIORITY_TIERS（S/A/B）+ How to Read + 5 条 SOURCES + Update Log（非空占位，无 `PLACEHOLDER`）；`lib/schema.ts` videoGameSchema 为 WOORE / JOYCITY / 2026-12-03 / Steam, PC。`--no-codes` 手工把 `lib/metadata.ts` 的 `"FreeStyle Football 2 codes"` 替换为 `"FreeStyle Football 2 best characters"` 等（模板 pattern 未命中，同 quadrillioncarrots 先例）；`app/page.tsx` / `app/about/page.tsx` / `app/guides/page.tsx` 的模板 boss 措辞已改为本站措辞。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | SVG | 表格数(≥5行) |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|---:|
| 1 | best-characters-tier-list | tier-list | 1,547 | 58 | 156 | 57 | 1 | 6 | 5/7 | 1 | 5 (3) |
| 2 | all-characters-roster | boss-or-mechanic | 1,396 | 59 | 153 | 56 | 1 | 6 | 6/8 | 1 | 2 (2) |
| 3 | beginner-guide | beginner | 1,545 | 60 | 159 | 60 | 1 | 8 | 5/7 | 1 | 5 (3) |
| 4 | controls-and-settings | boss-or-mechanic | 1,303 | 58 | 155 | 54 | 1 | 5 | 4/7 | 1 | 5 (3) |
| 5 | shooting-and-defending-guide | boss-or-mechanic | 1,216 | 56 | 160 | 60 | 1 | 6 | 5/8 | 1 | 4 (3) |
| 6 | ranked-league-guide | boss-or-mechanic | 1,244 | 60 | 156 | 53 | 1 | 6 | 5/7 | 1 | 4 (2) |
| 7 | editions-dlc-and-reyal-guide | faq | 1,284 | 57 | 159 | 55 | 1 | 5 | 7/9 | 1 | 5 (3) |
| 8 | release-date-platforms-faq | faq | 1,406 | 59 | 151 | 59 | 1 | 5 | 7/10 | 1 | 5 (4) |
| 9 | achievements-guide | boss-or-mechanic | 1,299 | 55 | 155 | 59 | 1 | 7 | 4/6 | 1 | 7 (5) |

- 合计 **12,240 词**（lint 同口径；≥8,000）；单篇 1,216–1,547（全部 ≥1,200）；title 55–60、description 151–160；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1）；首段 53–60 词（40–60）；`related` 全部块状数组、每篇 6 条且指向存在 slug。
- 页型覆盖：tier-list（best-characters-tier-list）+ beginner（beginner-guide）+ faq（editions-dlc-and-reyal-guide、release-date-platforms-faq）+ boss-or-mechanic×5（all-characters-roster / controls-and-settings / shooting-and-defending-guide / ranked-league-guide / achievements-guide）+ `/faq` 路由 + `/tier-list` 路由。**代码页型**：没有 codes 页（词表 Codes 0 条；官方站 FAQ 有「게임 내 쿠폰 입력 메뉴」但 2026-12-28 前无任何可用兑换码）→ `--no-codes` 建站；「有没有兑换码」在 release-date-platforms-faq 和 `/faq` 回答。
- 非文字元素：每篇 ≥1 张原创 SVG（`public/images/` 共 9 张，英文标注，`<title>/<desc>`，xmllint 9/9 通过，线上 200 `image/svg+xml`）+ 数据表（每篇 2–7 张表，其中 ≥5 行的 2–5 张）；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug freestylefootball2 --check` exit 0，P0 9/9 = 100%（8 guide + `/faq` 路由），P1 0/5（未落地，D+30 前按数据补）；矩阵外只有 `faq` 路由。
- lint：`node scripts/lint-guides.mjs freestylefootball2wiki --changed` → exit 0，全部通过（0 ERROR / 0 WARN）；全站同。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过（title/desc 无重复）。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`4004820` cc=us）→ WOORE / JOYCITY / Dec 3, 2026 / price 2999→2999（无折扣）/ Windows only / 9 languages / 25 achievements / recommendations 1070；商店页 HTML「All Reviews: Mostly Positive (1,070)」「72% of the 1,070 user reviews」；News API 45 条（2026-03-16 → 2026-12-22，官方 44 + PlayGround.ru 外链 1）；成就页 SSR JSON 25 条（hidden 0）+ 全局 API 25 条百分比；DLC appdetails 5004890 / 5004900 / 5533390 / 5874800 + demo 4599930；官方站 common.js charData（10 角色）+ translation.js char-*-desc（英文）+ CMS board 199 / 108 / 98 / 88；Xbox 商店 JSON-LD + 页面文案；PS Store JSON-LD + 文案；Steam 官方 YouTube oembed 3 条。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| best-characters-tier-list.md | S 级 Queen Swift / Thor / Pitbull / Butter / Son；A 级 Chris / Jelly / Sanchez / Lena / Mukamba / Tarantula；B 级 Qri；12-15 / 12-8 / 12-22 的数值（Max Speed 88→87、Ball Control 69→67、Offensive Determination 95→93；Defensive Work Rate 93→89、Stamina 73→69；Pass Interception 79→77、Ground Pass 81→80、Through Pass 73→70；Shot Power 84→88；Attacking Work Rate 85→90；First Touch 76→78；Mid-Range Shots 70→68、77→74；Quick Delivery Service 5→7s、−20→−40；Marigold Sprint +40→+60；Qri Walk 90→80s；Air Flare Kick 120→110s；Tarantula Sliding Tackles 87→89；Qri Mid-Range Shots 85→77 / Shooting Accuracy 80→82 / Max Speed 81→83 / First Touch 85→87；Sanchez 75→80 / 70→75；Lena 70→75） | News API Dec 15 / Dec 8 / Dec 22 原文逐项；charData 位置；translation.js 名；Ultimate Edition 8 个 Character Holograms 名 | ✅ 一致；S/A/B 明确标 [Editorial]（「JOYCITY publishes no official ranking」）；Thor 位置在证据里找不到 → 已改为 [Unconfirmed]（见下修正） |
| all-characters-roster.md | 10 角色名 + 位置（Qri/Swift/Butter FW；Sanchez/Jelly/Chris/Pitbull MF；Mukamba/Lena/Tarantula DF）+ 官方英文简介（Mukamba / Jelly / Sanchez / Queen Swift / Chris / Butter / Tarantula / Pitbull / Qri / Lena）+ 技能名（Quick Delivery Service / Mjolnir Header / Marigold Sprint / Qri Walk / Air Flare Kick / Hustle Block / White Eagle's Clutch / Blind Spot Shooter / Bombing Queen / Killer Move / 8 hologram）+ 7,000 Reyal 必得招募 + Qri 12-01 免费 + Son 不能招募 + S 级解锁 Lena 传 [Unconfirmed] + character creation「无」[Unconfirmed] | common.js charData 10 条（id/pos/name）；translation.js char 文案逐条；News Dec 17（Lounge / 7,000 / Son）；Dec 1（Qri）；Steam store editions；DLC 5874800（MLSPA） | ✅ 一致；Thor 在 Dec 8/15/22 平衡条目有名有技能，但 charData 无 Thor、官方任何源未给位置 → 正文表写 `[Unconfirmed]` 位置、明说「官方源互相矛盾」；Quinn 仅 June 10 demo 公告出现 → 已标 [Unconfirmed]；「S 级解锁 Lena」来自玩家帖 [Community] + [Unconfirmed] |
| beginner-guide.md | 5v5、Rookie 12-17 起纯 AI、solo Squad 规则；Teamwork Rating 12-22 B 起步（原 C+）；12-17 新手任务 S→A×5、Season Mission S 8→1；Reyal 赛后表（League 100/80/60；Casual 70/50/30；Rookie 50/30/10）；20 场 Casual 解锁 League；Story Mode 10–20h（Xbox）；12-17 改动（标题界面 Story 快捷键 / Training 顺序 / 半场 / 重开 / 局内任务显示 / Practice Match 1 Solenos 5→3 次防守 / Round 5 Hamden 长传战术）；12-8 AI 不进 Casual；wishlist 1,000/2,000 Reyal；Twitch 30m 300 / 2h 600；7,000 Reyal 返还 | appdetails（categories）；News Dec 17 / Dec 22 / Dec 9 / Dec 8 / Dec 1 / Oct 26；Xbox 描述；官方站 Drops 文案；C2 玩家帖 | ✅ 一致；「20 分钟/场 → 约 100 胜」为明示的算术推算；「Rookie 不出钱」有官方 C+ 门槛佐证 |
| controls-and-settings.md | Full controller support / Gamepad Recommended / DualShock / DualSense；洗 shield/press 改键修复（Dec 17）；ESC 离场；0.2s→0.3s 输入窗口；表情重复受限 + Tactical Sign / Team Order 不受影响；OVR 移除 + 六属性雷达（Speed/Shooting/Passing/Dribbling/Defense/Physical）；动作名（pass/through pass/lob pass/shoot/mid-range shot/header/direct kick/Freestyle Kick/Dash Dribble/sprint/Killer Move/emote/tackle/slide tackle/intercept/block/heading contest/GK/Ready/Shield/Team Order）；Static camera 无官方选项 [Unconfirmed]；WASD 未确认 [Unconfirmed]；Steam Deck 标 [Unconfirmed]（store 硬件兼容数据含「single-player gameplay requires an active internet connection」） | appdetails categories；News Dec 22 / Dec 17 / Dec 9 / Dec 8 / demo June 10-19；Steam store 硬件兼容块；Steam 讨论标题；Steam 评测 | ✅ 一致；「0.30 s = 50% longer」为算术；键位映射全篇写未公布 [Unconfirmed] |
| shooting-and-defending-guide.md | 12-10 Season 0 平衡原文（中距离头球更难进 / 无盯防中距离更常进 / 射门力量影响被封堵 / 精度影响变小 / 基础射门能力提升 / 小角度更少进 / 受压减速更少）；12-15 30m→26m；12-22 角度阈值 27°(≤8m) 10°→14°(≥25m)；12-9 Heading Contest / Dash Dribble；Tarantula Sliding Tackles 87→89；Qri Mid-Range Shots 85→77；成就名（Block 30 shots / 10 key defenses / 30 successful defenses / 1000 successful defenses / 20 good runs / 10 assists / POM 10）；Jelly throughball bug 帖 [Community]；GK 头球抱怨 [Community] | News Dec 22 / Dec 15 / Dec 9 / Dec 8 / June 17-19 / June 12；成就页描述；C1 评测；C2 帖子 | ✅ 一致；「intercepts attempted immediately after a pass is released」已按官方原文「Decreased the effectiveness of Intercepts attempted immediately after a pass is released」修正；「高阈值 = 更多位置算小角度」为明示的推理 |
| ranked-league-guide.md | 开赛 12-10 08:00 UTC；20 场 Casual（放弃不算）；7 档 20 级（Legendary / World Class / All-Star 1–4 / Pro 1–5 / Semi-Pro 1–3 / Rookie 1–3 / Amateur 1–3）；无定级赛 Amateur 0 LP 起步；降级最多 1 级/场；降级保护 3/2/1 + Amateur 不掉；三连胜加成；平局影响；LP 不低于 0；AFK −16 LP；不匹配 AI；Solo/Duo；12-15 LP 规则（技巧、Duo 增减、平局不变）；12-22 Top 100 回放、百分位、Son 解禁、Verification Match；Reyal 表 B+ 门槛 | News Dec 9 06:50（Preseason Opening）逐条；官方站 board 199 原文；News Dec 22 / Dec 17；store categories | ✅ 一致；SL 档描述标 [Editorial]；「season 起止日期未公布」[Unconfirmed] |
| editions-dlc-and-reyal-guide.md | Standard $29.99 / Deluxe $39.99（Steam DLC $10）/ Ultimate $69.99（Steam DLC $40）；Deluxe 内容（FEROX 3 件、Ticket×2、Deluxe License、Prism 500、Reyal 5,000）；Ultimate 额外（Lifetime Free Ultimate Items、Premium Pass Ticket、Death Game Set 4 件、Character Holograms 8、Ultimate License、Prism 2,000、Reyal 13,000）；Player Pass $29.99（Son + 3 名，每 3 月 1 名）；Son standalone $11.99；Son 不能招募 / Pass 与 standalone 互斥规则；Prism 档 5 款（525/1,100/2,300/6,000/12,500）；Outfit 价格（Reyal 1,500/1,000/1,200/650/350；Prism 190/125/150）；Rana Store 礼包（1,010/660/570 Prism）；Game Pass 收录；PS 「In-game purchases required」「up to 10 online players」；Free Weekend 12-25~27 PST | appdetails + detailed_description；DLC appdetails 4 条；News Dec 22 / Dec 17 / Dec 9 / Dec 1；Xbox 页；PS Store；C1 评测 | ✅ 一致；「70,000 Reyal ≈ 1,000 Casual wins」算术；「Ultimate 是否含 Player Pass」写未宣布 + [Unconfirmed]；用户评价标 [Community] |
| release-date-platforms-faq.md | 2026-12-03 10:00 UTC；抢先 11-30 10:00 UTC；价格三档；Steam Windows only；Xbox Series X|S / Xbox PC / Cloud / Handheld / Play Anywhere；Game Pass 收录；PS5 $29.99 + PS Plus；9 语言（EN/KR 全音频）；25 成就；4.5 评测 72% of 1,070；408 同时在线（12-28 API）；推荐配置；Steam Deck 兼容数据（单机需联网 / Frame 反作弊不支持）；更新史（12-23 / 12-17 / 12-9 / 12-8 / 12-3 / 12-1 / 11-30）；demo 12-25~27；Next Fest 6 月；Prime OBT 9-4~8；CBT 5-8~9；兑换码（有输入菜单无公布码） | appdetails；商店页 HTML；News 全部相关条；Xbox/PS 页；GetNumberOfCurrentPlayers；demo appdetails 4599930；官方站 Drops FAQ | ✅ 一致；「无 PS4/Switch/手机」「无本地双人」「Reddit 无官方 sub」均标 [Unconfirmed]；「no Xbox One 版」[Unconfirmed]；官网预购横幅与现价冲突已在 sources 记录、正文按现价 |
| achievements-guide.md | 25 成就全部名称 + 描述 + 全球百分比（逐条表）；0 hidden；Freestyle Football Master 0.5% 最低 / Freestyle Football Debut 93.1% 最高；POM = Player of the Match；ACHIEVEMENT_GoodOffence_20；Veteran 500 场；Round 5 Hamden、Practice Match 1 Solenos 5→3；PS5 奖杯未找到 [Unconfirmed] | 成就页 JSON（脚本比对：名称 25/25 命中、描述 25/25 一致、hidden 0）、全局 API（25/25 百分比一致）、News Dec 17 | ✅ 一致；「20 分钟/场 → 166 小时」标 [Editorial estimate]；「key defense 官方未定义」[Unconfirmed] |
| `/tier-list`（路由） | S/A/B 三层（Queen Swift FW / Thor / Pitbull MF / Butter FW / Son FW；Chris / Jelly / Sanchez / Lena / Mukamba / Tarantula；Qri）；Sources 5 条；Update Log 2026-12-28 | 同 tier list 页 + News Dec 15/22 + 官方站 charData | ✅ 一致；与 guide 同口径（Thor 位置 [Unconfirmed]） |
| `/faq`（路由） | 12 条（发售日 / 价格 / 是否免费 / 多人 / crossplay / PS5·Xbox / Game Pass / 本地多人 / 配置 / 角色数 / 兑换码 / 最新更新） | 同 release FAQ + appdetails + News + Xbox + PS | ✅ 一致 |

- **诚实标注**：未确认项标 `[Unconfirmed]` 或 `[Community]`（Thor 位置、Quinn、S 级解锁 Lena、static camera、WASD、Steam Deck badge、PS5 奖杯、key defense 定义、Xbox One、Reddit、本地双人、Ultimate 是否含 Pass、key bindings、Freestyle Move 组合、赛季结束日等）；冲突/过期值在正文注明。
- **QA 修正（本轮自查）**：① 初稿写 Thor 为「forward」——官方源（charData、News、官方站 JS）都查无 Thor 位置 → 已改成 `[Unconfirmed]`（all-characters-roster 正文/表、best-characters-tier-list 表与段、`/tier-list` 路由、roster-positions.svg 去 Thor FW）；② 重引「intercept attempted…」→ 改为官方原文；③ 「All other match result rules remain unchanged」→ 官方原文「will remain unchanged」；④ 「Defensive Work Rate 93 → 89 / Pass Interception 79 → 77」补官方冒号；⑤ Steam Deck 初稿写「no Verified badge」→ 按 Steam 硬件兼容数据改为如实描述 + [Unconfirmed]。
- **内部一致性**：WOORE / JOYCITY、2026-12-03、$29.99、25 成就、9 语言、1,070 / 72%、7,000 Reyal、7 档 20 级、1.0 等各页一致；Thor 位置全站统一 [Unconfirmed]。
- **竞品复制检查**：抓了 freestylefootball2.wiki / .org 只读 sitemap 与少量页面用于题材确认，**正文、数字、角色属性表均未引用**；本页内容全部来自官方源 + Steam 评测/讨论（标 Community）。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard 注册 | GA4 | GSC 文件 | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| freestylefootball2wiki | ✅ 0/0（`--changed` + 全站） | ✅ | ✅ 22/22（build 报告） | ✅ ERROR 0 / WARN 1 | ✅ exit 0：ERROR 0 / WARN 12 | ✅（`freestylefootball2wiki-kex7w5thx-…`；build 报告） | 17 路由 200 + 9 SVG + sitemap/robots/GSC 文件 200，guide H1=1，sitemap 17 loc | ✅ `check-dashboard-registry --site` exit 0 | ✅ G-F0KB9CYLTR / property 571749826 | `google12f8715471cef7b7.html` 在线 200；GSC 属性待建 | ⚠️ exit 1（空 zone 预期） |

线上核验命令与结果：`dig +short @1.1.1.1 freestylefootball2wiki.vercel.app | tail -1` → `64.29.17.131` / `216.198.79.67`（两次解析），`curl --resolve` 逐个：`/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact` + 8 篇 guide + 9 张 SVG `/sitemap.xml` `/robots.txt` `/google12f8715471cef7b7.html` `/icon.png` 全 200；`<h1>` 每页 1；sitemap 17 loc；`/guides/beginner-guide` 含 `G-F0KB9CYLTR` 与新小节「The Teamwork Rating: Your Most Important Score」；`/tier-list` 线上含「Thor is a header specialist…」；`/faq` 线上含「Does FreeStyle Football 2 have redeem codes」。
`seo-check --live --json` 明细：ERROR 0 / WARN 12（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5、L-DESC-LEN×2）—— 均为 2026-10-29 决定暂不处理项；其中 guide 线上 title 长度长于 frontmatter 是模板 `%s · 站名` 追加所致（同 quadrillioncarrots 先例，frontmatter 55–60 合规）。

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs freestylefootball2wiki --live` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 zones 文件；layout 已挂两个位（`PageAdBanner` + `ADSTERRA_ZONES.global`）。
2. **GSC**：模板验证文件在线 200；GSC 属性待人工/主 Agent 建并验证，之后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已注册（new-site 写入），`check-dashboard-registry --site` exit 0；线上 dashboard 需 main agent 确认并部署。
4. **SEO WARN（不处理）**：canonical（S-CANONICAL-STATIC + L-CANONICAL×4）、title/description 长度（L-TITLE-LEN×5、L-DESC-LEN×2）。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **STATS**：未跑 `update-stats.mjs`（按任务要求不动 STATS，交主 Agent）。
7. **P1 候选未建**：patch-notes-history / maps-guide / laptop-specs-guide / story-mode-guide / get-reyal-prism-guide（矩阵 P1 保留，D+30 前补）。
8. **`--no-codes`**：`lib/metadata.ts` codes 关键词由 Builder 手工改（模板 pattern 未命中）。
9. **数据来源提醒**：角色技能/属性数值只来自官方补丁说明的被调整项，官方未公布全量属性表；Thor 位置、key defense 定义等标 [Unconfirmed]。
