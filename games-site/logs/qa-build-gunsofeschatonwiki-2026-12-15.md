# QA Quick Report — gunsofeschatonwiki — 2026-12-15

- **Mode**: quick（按 `.claude/skills/quality-assurance.md`）
- **Scope**: 1 site, 8 new guides (`gunsofeschatonwiki/content/guides/*.md`) + infrastructure recheck
- **QA 结果**: ✅ **PASS (内容 8/8)** | ⚠️ WARN 13（SEO，非阻断） | ⚠️ 1 项待人工（广告位 zone ID，飞书台账空） | 🔴 FAIL 0

## 执行摘要

8 篇新稿全部通过虚构检测、模板残留扫描、内部一致性检查与诚实标注检查；未发现编造 Boss/武器/评分/机制。基础设施：本地 build / 部署 / 线上 8 篇 200 / H1=1 / sitemap 8 slug / seo-check --live exit 0 / dashboard 注册 exit 0 均通过。唯一非绿项是 `check-ad-slots.mjs` 因 `lib/adsterra-zones.ts` 的 `global` / `guide` 两个 zone ID 为空（飞书人工台账两列未填，按任务 MUST NOT 不改该文件）；渲染层挂载已核对无误。

## 虚构检测（每页专名核对）

| 专名 / 事实 | 层级 | 核对来源 | 判定 |
|---|---|---|---|
| Guns of Eschaton / Eschatology Entertainment / 4Divinity / 2026-12 | Official | Steam appdetails 3734220；4Divinity press release | ✅ |
| Dec 7 (Steam) vs Dec 8 (press/PS/Xbox) release dates | Official，冲突并列 | O1 API vs O6/O7/O8 | ✅ 如实并列 |
| $49.99 / $44.99 (-10%) / $59.99 / $10.99 | Official | Steam API；Steam DLC 4876450；PS Store；Xbox Store | ✅ |
| 20+ weapons, 19th-century firearms, manual reload, cock hammer, weak points in order | Official | Steam store；Dec 14 Steam announcement | ✅ |
| Cherokee Codex、The Burning、Black Rider、Viktor Antonov、three sacramental paths | Official | Steam store about/descriptions | ✅ |
| 六 Hounds 名称（Sheriff/Hunter/Deadeye/Warrior/Bokor/Reverend）与 Tarot | Community | Creative Bloq "six Hounds"；GameTrek（2026-12-11）；gunsofeschatongame.wiki | ✅ 全页标 Community/[Unconfirmed] |
| Hatchet 支线（Sheriff's Revenge、Hanged Man 三件物品、Warrior/Bokor） | Community | Into Indie Games（WebFetch 2026-12-15） | ✅ 全页标 Community；Hunter/Reverend quest / aetos 标 [Unconfirmed] |
| Demo app 5130460、约 1 小时、Desert & Canyon of the Dead、Eye Angel boss、single-player | Official | Steam Demo API；Dec 14 announcement | ✅ |
| Red Dog / Quicksilver / Bèt Chenné / Slow Anger / Dynamite Bundle/Stack / Demon Knife / Whistle / Mercy Bullet / Silver Bullet / Nosological Survey / Hunter's Frontier Arsenal / Buffalo-Grip Pills | Official | Steam announcements Dec 9–11；devlog Part 2；Dec 10 co-op post | ✅ |
| 2-player co-op / no crossplay / Host-Guest 进度 / Allow Invasions / 3.6% invasion / 42% vs 34% | Official | Steam announcements Dec 8–14；Hotfix 1.0.3.2 | ✅ |
| Metacritic 76 PC (16) / 71 PS5 (9) / user 8.0 (22)；Steam Mostly Positive 73% of 597；PS 3.76 (295) | Editorial / Official | Metacritic WebFetch；Steam store HTML | ✅ 标注 checked 2026-12-15 |
| OpenCritic 分数 / 游戏时长 20–30h / Steam Deck Unsupported / gamescom / 实体盘 | 未核实 | — | ✅ 全页标 [Unconfirmed] / Community，未写成事实 |
| Pay to Lose 8 件 handicap 清单 | Official | Steam DLC 4876450；4Divinity 产品页 | ✅ |
| DLC 数量更正（1 付费 DLC + 1 Demo，而非 2 个 DLC） | Official | Steam appdetails `dlc` + app 5130460 type=demo | ✅ 已在建站记录与矩阵记录冲突 |

## 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|---|
| 1 | 🟡 待人工 | gunsofeschatonwiki | `lib/adsterra-zones.ts` | 广告位配置 | `check-ad-slots.mjs` exit 1：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。飞书「站点台账(人工)2026-12」gunsofeschatonwiki 行两列广告位代码为空；按任务 MUST NOT 不手改 zones 文件。layout 已挂 `ADSTERRA_ZONES.global` + `<PageAdBanner />`，PageAdBanner 渲染 guide 位并排除 `/guides/*`，GuideLayout 内联 guide 位（静态结构正确） | 人工在飞书台账填两列广告位代码，20:00 `sync-ledger-manual` 自动回填并部署后复跑 `check-ad-slots --live` |
| 2 | 🟢 建议 | gunsofeschatonwiki | `app/faq/page.tsx` 等静态页 | SEO WARN | seo-check live WARN 13：L-TITLE-LEN 5（`/` 21、`/guides` 34、`/faq` 79 等）、L-CANONICAL 4、L-DESC-LEN 3、S-CANONICAL-STATIC 1 | 按 2026-10-29 口径 canonical 与长度 WARN 暂不处理；指南页 title 49–55、description 151–160 均达标 |
| 3 | 🟢 建议 | gunsofeschatonwiki | `public/` | 资源 | `ads.txt` 线上 404；模板未内置 ads.txt（参考站 stagetourwiki/public 同样只有 google*.html + icon.png） | 与模板/参考站一致，记录不改 |
| 4 | 🟢 建议 | gunsofeschatonwiki | 多页 | 诚实标注 | Hounds 名称、Hatchet 支线、Steam Deck、游戏时长、gamescom、区域定价、实体版、三条 path 名称等均标 [Community]/[Unconfirmed] | 保持；D+30 复核后更新 |

- 未写共享 `logs/qa-issues-2026-12-15.json` / 未跑 `feishu-report --qa --apply`：同轮有并行子 Agent 建 redball4wiki，避免共享文件互相覆盖，由主 Agent 统一收口。

## 内部一致性

- 发售日：8 篇攻略 + FAQ + 首页 + tier-list 均写「Steam Dec 7 / 官方新闻稿与 PS/Xbox Dec 8 并列」，无单边断言。
- 价格：$49.99 → $44.99（-10%）、PS5 $49.99/$59.99、Xbox $49.99+/$59.99+/DLC $10.99、Steam DLC $10.99 在各页一致。
- 合作：2 人、无 crossplay、无 couch co-op、Host/Guest 进度、入侵开关路径 `Multiplayer → General → Allow Invasions` 在 `coop-crossplay`、`/faq`、首页 FAQ、`review-roundup` 一致。
- 补丁：Hotfix 1.0.3.1 (12-09) / 1.0.3.2 (12-10) / 1.0.3.3 (12-11) 内容在 `beginner-guide`、`weapons-bullets-guide`、`review-roundup` 一致；游戏版本标 1.0.3.3。
- 评测：Metacritic 76 PC / 71 PS5、Steam 73% of 597、PS 3.76 (295) 在 `review-roundup`、`/faq`、首页 FAQ、`price-editions-dlc` 一致。
- 角色：六 Hounds 名称拼写统一；全站标注 Community，无官方化措辞。

## 模板残留与语言

- `node scripts/check-site-residue.mjs gunsofeschatonwiki` → exit 0，无模板残留。
- QA 技能跨站游戏名 grep（SpiritVale / Witchspire / The Mound 等 30+ 名）→ 0 命中。
- 中文检查：`content/guides/*.md` 与新建页面/组件 0 中文；仅 `app/sitemap.ts`、`components/ReactMarkdown.tsx` 模板自带中文注释（与其它在运营站一致）。
- 指南正文 H1 恰 1 个、related 块状数组、sources ≥2 含 Official、首段 40–55 词（每篇 40–55，符合 40–60）。

## 基建检查

| 检查项 | 结果 | 证据 |
|---|---|---|
| Build | ✅ | `cd gunsofeschatonwiki && pnpm build` exit 0，Compiled successfully，21/21 static pages |
| Deploy | ✅ | `deploy-wiki-site.sh gunsofeschatonwiki` exit 0；新部署 `https://gunsofeschatonwiki-lbo5ffaff-zhaoq0103s-projects.vercel.app`；`logs/deploy-log.jsonl` 记录 `status: ok`；alias Inspect 显示未知属已知现象，已用内容级验证 |
| 线上攻略页 8/8 | ✅ | 见下（全部 HTTP 200，`<h1>` 数 =1，title 正确） |
| 线上路由 | ✅ | `/` 200 h1=1、`/faq` 200 h1=1、`/tier-list` 200 h1=1 |
| sitemap | ✅ | 200，16 条 `<loc>`，其中 8 条 `/guides/<slug>`，与 8 篇攻略一致 |
| robots / GSC 文件 | ✅ | `/robots.txt` 200；`/google12f8715471cef7b7.html` 200 |
| SEO 本地 | ✅ | `seo-check.mjs --site gunsofeschatonwiki` exit 0，ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知） |
| SEO 线上 | ✅ | `seo-check.mjs --site gunsofeschatonwiki --live --report logs/seo-fix-gunsofeschatonwiki.md` exit 0，ERROR 0 / WARN 13；S-PLACEHOLDER 0 |
| Dashboard 注册 | ✅ | `check-dashboard-registry.mjs --site gunsofeschatonwiki` exit 0；GA4 `G-FDX2K084GM` / property `570015970` |
| 广告位 | ❌ 待人工 | `check-ad-slots.mjs gunsofeschatonwiki` exit 1（仅 zone ID 缺，见发现 #1）；渲染层结构正确 |
| 静态结构检查（title/desc/H1/related） | ✅ | 8 篇 title 46–55、description 151–160、H1=1、related 块状、sources 含 Official |
| 词数 | ✅ | 8 篇 1,205–1,582 词，总 10,820 词（≥8,000，单篇 ≥1,200） |
| 非文字元素 | ✅ | 每篇 ≥1 个 ≥5 行有列头数据表（数据行数见建站记录） |

## 线上内容级验证（2026-12-15，dig @1.1.1.1 + curl --resolve）

| URL | HTTP | H1 | Title（页面渲染） |
|---|---|---|---|
| `/guides/release-date-platforms` | 200 | 1 | Guns of Eschaton Release Date and Platforms Guide · Guns of Eschaton Wiki |
| `/guides/price-editions-dlc` | 200 | 1 | Guns of Eschaton Price, Editions and DLC Guide · Guns of Eschaton Wiki |
| `/guides/demo-guide` | 200 | 1 | Guns of Eschaton Demo Guide: Length, Boss and Tips · Guns of Eschaton Wiki |
| `/guides/beginner-guide` | 200 | 1 | Guns of Eschaton Beginner Guide: Combat and First Hours · Guns of Eschaton Wiki |
| `/guides/weapons-bullets-guide` | 200 | 1 | Guns of Eschaton Weapons and Bullet Types Guide · Guns of Eschaton Wiki |
| `/guides/hounds-builds` | 200 | 1 | Guns of Eschaton Hounds, Builds and Characters Guide · Guns of Eschaton Wiki |
| `/guides/coop-crossplay` | 200 | 1 | Guns of Eschaton Co-op, Crossplay and Invasions Guide · Guns of Eschaton Wiki |
| `/guides/review-roundup` | 200 | 1 | Guns of Eschaton Review Roundup and Player Reception · Guns of Eschaton Wiki |

内容级抽查（证明是本次新部署）：`beginner-guide` 含 "a face or appearance editor is unconfirmed"；`hounds-builds` 含 "Burden of Choice (Community)"；`coop-crossplay` 含 "3.6% of all players"。

## 审核结论

- 内容层：✅ PASS（无 🔴 虚构/残留/一致性阻断）。
- 基建层：✅ 除广告位 zone ID 外全部通过；广告位等待人工在飞书台账填两列代码（20:00 自动回填部署）。按任务约束未手改 `lib/adsterra-zones.ts`。
- 非阻断提醒：`check-ad-slots --live` 在 zone ID 未回填前不会执行 live 分支（静态失败），回填后需复跑。
