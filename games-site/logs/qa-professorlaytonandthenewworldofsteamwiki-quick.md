# QA Report — 2026-12-31 — professorlaytonandthenewworldofsteamwiki（新建，BUILD-2026-12-31-professorlaytonandthenewworldofsteamwiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings**（附人工待办；0 🔴 阻断；广告位 zone 未配置 = 预期人工待办 + dashboard 线上未生效 + 图标）
- 范围：1 站 `professorlaytonandthenewworldofsteamwiki`（Professor Layton and the New World of Steam，appid 3384600，LEVEL5 Inc.，2026-12-09 发售，$64.99，Adventure / Puzzle，Windows + Steam Deck + PS5 + Switch + Switch 2，9 语言，Mostly Positive 71% of 672），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/professorlaytonandthenewworldofsteam-sources.md`（O1–O13 官方、C1–C5 社区/媒体，抓取 2026-12-31）+ 本轮现抓 Steam appdetails（3384600，l=en 与 cc=us 各一次）/ 商店页 HTML / News API（8 条，其中 `steam_community_announcements` 4 条官方）/ 官方站 layton.jp/jouki（首页、game、product、faq、cross-save、guideline、patchnote 多页、topics、premiere report，日文 + 英文 en-us/en-gb）/ Steam 评测汇总。
- 任务编号：BUILD-2026-12-31-professorlaytonandthenewworldofsteamwiki（daily-scan 2026-12-31 04:00 队列 #2；C 池 D+21；评测 672；独立词 174 / 攻略型 19；SERP 复核 P_eff=0<3，见 `logs/serp-verdicts.json`）

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| professorlaytonandthenewworldofsteamwiki | 8 | `check-site-residue.mjs professorlaytonandthenewworldofsteamwiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`lib/seo-config.ts` → `googleAnalyticsId: 'G-924DTQTXPG'`（new-site.mjs 写入，真 G- id，propertyId 572043017）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 6 条（本站事实）；`app/faq/page.tsx` 16 条本站问答；`app/tier-list/page.tsx` 已填 4 层 PRIORITY_TIERS（S/A/B/C，编辑优先级，不是战力排行）+ How to Read + Sources 5 条 + Update Log（非空占位）；`lib/schema.ts` videoGameSchema = Professor Layton and the New World of Steam / LEVEL5 Inc. / 2026-12-09 / genre Adventure / OS Windows / platform Steam, PC。`--no-codes` 模板 pattern 未命中 `lib/metadata.ts`（模板变了）→ 手工删掉 `… codes` 关键词；`app/about/page.tsx` / `app/guides/page.tsx` / `app/page.tsx` 的 boss/codes 模板措辞与首页 GENRE_LINE 改为本站措辞（无 boss、无 codes，并写明不转载谜题答案）。

**合规红线（新增说明）**：LEVEL5 官方指南（2026-12-24 更新）**明令禁止**在攻略站/博客/SNS 刊登谜题及其提示、解答（即使在配信可能区间第 3 章内）；本站在词表矩阵里把 puzzle N / walkthrough 共 16 个词归入「合规不可写」，8 篇全为机制/系统/FAQ，不含任何谜题答案、谜题编号名称或解法。每篇首段与 `/tier-list` 都写明这一点。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | 表格数 | 原创SVG |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|---|
| 1 | layton-new-world-of-steam-beginner-guide | beginner | 1,560 | 57 | 158 | 57 | 1 | 7 | 3/5 | 2 | 1 |
| 2 | layton-new-world-of-steam-puzzle-system-explained | boss-or-mechanic | 1,573 | 49 | 154 | 56 | 1 | 6 | 4/6 | 2 | 1 |
| 3 | layton-new-world-of-steam-daily-puzzles | boss-or-mechanic | 1,502 | 52 | 160 | 56 | 1 | 6 | 4/5 | 3 | 1 |
| 4 | layton-new-world-of-steam-minigames-guide | boss-or-mechanic | 1,430 | 52 | 157 | 57 | 1 | 7 | 3/5 | 2 | 1 |
| 5 | layton-new-world-of-steam-characters-and-voices | faq | 1,338 | 53 | 160 | 55 | 1 | 6 | 4/5 | 1 | 1 |
| 6 | layton-new-world-of-steam-platforms-price-and-switch-2 | faq | 1,294 | 55 | 160 | 51 | 1 | 5 | 4/6 | 3 | 1 |
| 7 | layton-new-world-of-steam-updates-and-patch-notes | faq | 1,233 | 49 | 160 | 46 | 1 | 7 | 5/5 | 1 | 1 |
| 8 | layton-new-world-of-steam-cross-save-and-save-data | faq | 1,317 | 56 | 158 | 56 | 1 | 4 | 4/5 | 1 | 1 |

- 合计 **11,247 词**（lint 同口径；≥8,000）；单篇 1,233–1,573（全部 ≥1,200）；title 49–57、description 154–160；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1）；首段 46–57 词（40–60）；`related` 全部块状数组、指向存在 slug。
- 页型覆盖：beginner（g1）+ boss-or-mechanic×3（puzzle / daily / minigames）+ faq×4 + `/faq` 路由 + `/tier-list` 路由。**无 codes 页**（买断制 $64.99，官方无兑换码）→ `--no-codes` 建站；「有没有 codes」在 `/faq` 回答。
- 非文字元素：每篇 1 张原创 SVG（`public/images/*.svg`，英文标注 + alt + 图注）+ 1–3 张数据表（每篇 ≥1 个非文字元素）；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug professorlaytonandthenewworldofsteam --check` → P0 8/8 = 100%（exit 0）；P1 2/6 = 33%（4 篇待 D+30 补：release-date-price / physical-edition / demo / review）；P2 0/1（walkthrough notes，合规不可写，不建页）。
- lint：`node scripts/lint-guides.mjs professorlaytonandthenewworldofsteamwiki` → exit 0，全部通过（0 ERROR / 0 WARN）。`--changed` 因目录 untracked 计 0 篇，全站口径 8/8 通过。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过（title/desc 无重复）。
- seo-check 本地：exit 0（ERROR 0 / WARN 1 = S-CANONICAL-STATIC 已知缺口，按 2026-10-29 决定暂不处理）。
- seo-check --live：exit 0（ERROR 0 / WARN 13：L-DESC-LEN×4、L-TITLE-LEN×4、L-CANONICAL×4、S-CANONICAL-STATIC×1 —— 均属 canonical / 长度暂不处理项）。
- build：`pnpm install && pnpm build` exit 0；21/21 静态页；`/` `/faq` `/tier-list` `/guides` `/guides/[slug]` `/about` `/contact` `/privacy` `/terms` `/robots.txt` `/sitemap.xml`。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`3384600` l=en 与 cc=us）→ LEVEL5 Inc. / release 9 Dec 2026（US）/ price CNY 268 / USD 64.99 / platforms windows true、mac/linux false / categories Single-player, Steam Achievements, Steam Trading Cards, DualSense, Steam Input, Partial Controller Support, Steam Cloud, HDR available, Family Sharing / genres Adventure / recommendations 672 / achievements 43 / screenshots 9 / movies 2 / dlc [] / pc_requirements（Win 11 64bit, i3-10100F, 8GB, GTX1050Ti, DX12, 22GB）；商店页 HTML「Mostly Positive」「71% of the 672 user reviews」、Steam Deck Playable；News API 8 条（4 条官方 steam_community_announcements：12-08 release times、12-09 pre-order bonus、12-09 out now、12-10 v1.0.1a）；官方站 layton.jp/jouki 多种页面（JP + EN）。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| beginner-guide.md | Dec 10 2026 JST；$64.99；3 save files + autosave；Coindar / fast travel；Steam Deck / PS Portal；Game Overview 原话；Secret Content 路径；v1.0.2 Esc 退出；v1.0.3 鼠标 | O1, O4, O5, O6, O9 | ✅ 一致 |
| puzzle-system-explained.md | QuizKnock / Takushi Izawa；more puzzles than ever；43 achievements；Secret Content 4 项（Daily Puzzle / Puzzle Index / Layton's Challenges / Top Secret）；guideline 条款原话；v1.0.3 例題页 | O1, O4, O5, O8, O9 | ✅ 一致 |
| daily-puzzles.md | over a year；Secret Content 三步；没订阅也能玩；Nintendo Account 关联；错过可补；v1.0.1a 修复；v1.0.2 计数 bug；v1.0.3 调整 | O1, O3, O5, O6, O9 | ✅ 一致 |
| minigames-guide.md | Sir Steeps's Café Stand / Falcon and the Curious Egg / Go! Robo-Duck! Go!；Reversal/Evolution/Fusion；三小游戏日文名；Falcon 大塚明夫 | O1, O4, O5 | ✅ 一致；「哪些章解锁」标 [Unconfirmed] |
| characters-and-voices.md | 大泉洋 / 今田美桜 / 吉岡里帆 / 高杉真宙 / 小手伸也 / 山寺宏一 / 大塚明夫 / 佐藤ミケーラ倭子；Sunday（吉岡茉祐）；Elida/Ellie（吉岡里帆 一人分饰两角）；Sir Steeps / King Gunman Joe / Eggmuffin 章节名；テーマ曲 The New World 久石譲/幾田りら | O1, O4, O5, O10, O12 | ✅ 一致；英文配音 [Unconfirmed] |
| platforms-price-and-switch-2.md | $64.99 / £53.98 / 7,920 yen / ¥268；Switch→Switch 2 不能升级；Switch 2 版不能上 Switch；实体版仅日本；Switch 2 是 game-key card；实体版预购码仅日区 eShop；PS5 可 PS Portal；Steam Deck；PC 配置；11 首特典曲目；12-10 首发 50 万 | O1, O2, O4, O6, O11 | ✅ 一致 |
| updates-and-patch-notes.md | v1.0.1a 12-10 Steam；v1.0.2 12-17 PS5/Steam、12-21 Switch、HDR 修复、Daily 计数；v1.0.3 12-29 公告 12-30 上线、例題页、鼠标；PS5 12-24 拍摄至 Ch3；Switch 12-7 日刊功能 | O3, O4, O9, O8 | ✅ 一致 |
| cross-save-and-save-data.md | Epic Games account；上传/下载步骤；Nintendo Switch Online 付费要求；Switch↔Switch 2 需各自有；特典不随跨存档；NSO 云备份；Steam Cloud；时间不对导致卡住 | O3, O6, O7, O9 | ✅ 一致 |

**结论**：8/8 篇全部证据链可追溯；官方未公布未写的项均标 [Unconfirmed]；无虚构 Boss / 武器 / 评分 / 价格 / 系统。

## 4. 基建健康检查

| 项 | 结果 |
|---|---|
| `pnpm install && pnpm build` | ✅ exit 0（Next.js 16.3.4，21/21 静态页） |
| `check-site-residue.mjs` | ✅ exit 0 |
| `lint-guides.mjs` | ✅ exit 0，0 ERROR / 0 WARN |
| `seo-check.mjs --site`（本地） | ✅ exit 0，0 ERROR / 1 WARN (S-CANONICAL-STATIC) |
| `seo-check.mjs --site --live --report logs/seo-fix-...md` | ✅ exit 0，0 ERROR / 13 WARN（length/canonical 暂不处理） |
| `check-ad-slots.mjs --site`（本地） | ❌ exit 1：`zone global/SocialBar 无广告 ID` / `zone guide/NativeBanner 无广告 ID` —— **预期人工待办**（飞书「站点台账(人工)」填两列广告位代码，20:00 sync-ledger-manual 会回填并部署） |
| `check-ad-slots.mjs --site --live` | ❌ 同左（zones 为空，待人工） |
| `deploy-wiki-site.sh` | ✅ exit 0；deploy-log 追加 `status:"ok"`（04:50:05）；HTTP 200；H1=1；sitemap 16 loc |
| `vercel inspect` / alias | ⚠️ Vercel 把 production alias 截断成 `professorlaytonandthenewworldofstea.vercel.app`（35 字符）；手工 `vercel alias set` 的完整名会 302 SSO；已通过 Vercel API `POST /v10/projects/:id/domains` 把 `professorlaytonandthenewworldofsteamwiki.vercel.app` 加为项目 domain，实测 200（非 SSO） |
| `check-dashboard-registry.mjs --site` | ✅ exit 0（`dashboard/lib/sites.ts` 已注册 G-924DTQTXPG / propertyId 572043017） |
| `check-new-sites.mjs` | ⚠️：广告位缺（人工）、看板本地已注册但线上未生效（dashboard 需重新部署，与 defiladewiki 同为 D+0 状态）、GSC 属性**有**、SEO 0 |
| `keyword-coverage.mjs --slug ... --check` | ✅ exit 0（P0 100%） |
| `update-stats.mjs` | ✅ STATS-游戏站点统计.md 已更新（新站第 132 行 + summary 132/132、1877 篇） |
| `ga4` | ✅ G-924DTQTXPG / propertyId 572043017（new-site.mjs 自动建；飞书人工表已补 GA4 两列） |
| `ca-pub` | ✅ 0 命中（AdSense 暂缓，新站不注入） |
| 线上验证 | `/` `/guides` `/faq` `/tier-list` `/about` `/contact` `/privacy` `/terms` `/sitemap.xml` `/robots.txt` `/google12f8715471cef7b7.html` `/icon.png` 全部 200；8 篇 guide 全部 200 H1=1；8 张 SVG 全部 200 image/svg+xml；不存在的路径 404；sitemap 16 loc（8 静态 + 8 guide） |

## 5. 待人工事项

1. **广告位**：飞书「站点台账(人工)」该行填两个广告位代码（`global` Social Bar / `guide` Native Banner）→ `check-ad-slots.mjs --live` 才会 exit 0。
2. **GSC**：验证文件 `public/google12f8715471cef7b7.html` 已部署、check-new-sites 显示 GSC「有」；提交 sitemap 由 `gsc-submit-sitemaps.mjs` 自动跑（按 11-30 规则）。
3. **dashboard 重新部署**：`dashboard/lib/sites.ts` 已加注册，线上 dashboard 尚未重新部署（与 defiladewiki 共享此状态，主 Agent 统一部署）。
4. **图标**：`public/icon.png` 仍是模板图，可换。
5. **D+30 前补页**：P1 4 篇（release-date-price / physical-edition / demo / review）+ P2 walkthrough notes（**合规不可写，不建**）。

## 6. 结论

**QA 结果：✅ PASS (8/8) | ⚠️ WARN (广告位待人工 + dashboard 未重部署 + 图标) | 🔴 FAIL (0)**

无虚构内容、无模板残留、无跨站污染、无 CJK 残留（8 篇全英文 0 CJK：日文原文引述已改为英文意译，声优/角色名用罗马字；三处 frontmatter sources 中的日文也已去掉）、无中文标记泄漏。

**部署后复验**：CJK 清理后重新 build + 部署（04:56、04:57 两次 `deploy-wiki-site.sh` OK，deploy-log `status:"ok"`）；seo-check --live 重跑 exit 0（0 ERROR / 13 WARN）；线上 `characters-and-voices` 页面 CJK=0；16 条路由全部 200 H1=1；sitemap 16 loc。
