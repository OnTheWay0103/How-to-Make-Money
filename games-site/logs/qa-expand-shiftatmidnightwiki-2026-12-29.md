# QA (quick) — shiftatmidnightwiki — 2026-12-29

## 范围

- 本轮变更：新增 1 篇 `content/guides/translation-errors-wrong-clues-guide.md`；新增 1 个原创 SVG `public/images/translation-errors-wrong-clues-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/translation-errors-wrong-clues-guide
- 构建报告：`logs/expand-shiftatmidnightwiki-2026-12-29.md`（已读）

## 结果

**QA: ✅ PASS（1/1）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体全部来自 12-29 抓取的帖子原文：Steam 玩家 `Ratatosk18`（German birthday）、`Tigragames`（German Translations has issues）、`HardLimiter`（The translation is really bad...）、`BOT obsranejaja27`（Polish language）；开发者徽章账号 `hermionekw`；帖子中角色名 `Isaac`、`priest` 来自原帖；dates `21.06` / `22.06` / `21` / `22` 及公告日期（2026-02-23 / 2026-08-20 / 2026-12-15）逐条对上来源；未编造开发者修复承诺，未把无徽章 `Jake Kwalee` 算官方 |
| 引文核对（脚本） | ✅ | 正文 32 处带引号片段对 12-29 抓取的 4 个线程 HTML / Steam News API JSON / 站内已溯源 appdetails 行逐条比对，归一化后 **32/32 命中**（含 `Fixed certain UI and world issues in other languages`、`Thank you for reporting - if you can list any other differences you notice we would appreciate it!`、`to detailed`、`Its not the first time, that this happened` 等原拼写）；`were human` / `was a human` 与底稿一致 |
| 来源 1：`In german language some birthdays are wrongs.` | ✅ | 标题 `In german language some birthdays are wrongs. :: Shift At Midnight Bugs`；OP `Ratatosk18`，`2026-07-26 11:52:00 am PST`；OP 原文逐字含 `There was this priest that said his birthday was on the 21.06. The database said his birthday was on the 22.06.So we killed him, the game said that he was a human after the shift.`；回复 `hermionekw` 带 `commentthread_author_developer` 徽章，`2026-07-27 4:09:48 am PST`，原文 `Thank you for reporting - if you can list any other differences you notice we would appreciate it!` ✓ |
| 来源 2：`German Translations has issues` | ✅ | 标题 `German Translations has issues :: Shift At Midnight Bugs`；OP `Tigragames`，`2026-10-19 2:26:34 pm PST`；OP 原文逐字含 `the game has a wrong translation with the character Isaac he sais in german hes 21 but in english he sais 22`、`all german and just oone of us plays the game in german translation the rest plays it in english`、`mislead to killing inocent humans`；0 回复、无 developer 徽章 ✓ |
| 来源 3：`The translation is really bad...` | ✅ | 标题 `The translation is really bad... :: Shift At Midnight General Discussions`；OP `HardLimiter`，`2026-10-18 9:52:36 am PST`；OP 原文逐字含 `I cant see on the left eye`、`I am not blind`、`For my friend, who plays in english, he said the correct sentence, that hes not blind.`、`Its not the first time, that this happened`；0 回复；帖子未点名语种（正文按「another language」表述）✓ |
| 来源 4：`Polish language` | ✅ | 标题 `Polish language :: Shift At Midnight General Discussions`；OP 用户名 `BOT obsranejaja27`，`2026-12-23 5:14:29 pm PST`；原文 `Any chance to translate game?`；0 回复 ✓ |
| 来源 5：Steam News API 39 条 | ✅ | `count=39 total=39`；脚本扫描 39 条正文中的 `translat` / `other language` / `locali`，仅 2 条命中：`UPDATED DEMO THIS STEAM NEXT FEST`（2026-02-23）语种列表 + `15 CUSTOMERS + BUG FIXES`（2026-08-20）`Fixed certain UI and world issues in other languages`；最新条目 `STEAM AWARDS FINALIST`（2026-12-17）✓；1.2（12-15）只写 `Many bug fixes and optimizations` 与 Discord 求助句 ✓ |
| 来源 6：`UPDATED DEMO THIS STEAM NEXT FEST` | ✅ | 原文逐字含 `Multi-Language Support: The Shift At Midnight demo is now fully localized and playable in the following languages: English, Traditional Chinese, Simplified Chinese, Spanish, Russian, Japanese, German, French, and Brazilian Portuguese.` ✓ |
| 来源 7：`15 CUSTOMERS + BUG FIXES` | ✅ | 原文逐字含 `Fixed certain UI and world issues in other languages`，且前后两条为 `Fixed issue with some start-of-shift notes not being randomized` 与 `Lots of various bug fixes and crash fixes` ✓ |
| 来源 8：`PLEASE REPORT BUGS IN THE SUB FORUM` | ✅ | `https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/`（developer hermionekw，2026-07-22）；该帖把 bug 报告指向 Bugs 子版（discussions/1），与上轮同一来源 ✓ |
| 内部一致性 | ✅ | 与 `net-database-wrong-info-guide` 的溯源/结论不冲突（该页把 German birthday 线程列为 10 条 NET Database 报告之一，本页明写「同一线程、用英文版判定是哪类问题」）；与 `doppelganger-guide`（叠 2–3 条矛盾）、`anomaly-lens-guide`、`new-customers-guide`、`characters-guide`、`faq-content` 的表述不矛盾 |
| 来源层级 | ✅ | 9 条 frontmatter sources = Official 5 + Community 3 + Editorial 1；正文带 `[Unconfirmed]` 1 处（8 月 20 日修复是否覆盖 7 月报告）、多处 `[Community]`/`[Editorial]`；developer 徽章账号按 Official 计，无徽章账号按 Community 计 |
| 写作规格 | ✅ | title 58 字符（40–60）；description 157 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 51 词（40–60）；lint 口径字母词 **1,492**（800–1,500）；H2 9 / H3 7，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/translation-errors-wrong-clues-guide-flow.svg`（900×780，`role="img"` + `<title>`/`<desc>`，0 CJK，XML 可解析，11,578 bytes，线上 200 `image/svg+xml`）；正文 1 张 6 行数据表（Date / Thread / Language / What the player reported / Status）；未用竞品截图或 AI 假画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 6 个（`net-database-wrong-info-guide` / `doppelganger-guide` / `anomaly-lens-guide` / `new-customers-guide` / `characters-guide` / `faq-content`）均存在，块状数组；正文站内链接 8 条（6 个不同 slug：`net-database-wrong-info-guide` ×3、`doppelganger-guide`、`anomaly-lens-guide`、`new-customers-guide`、`characters-guide`、`faq-content`），均存在 |
| 构建 | ✅ | `pnpm build` exit 0，`.next/server/app/guides/translation-errors-wrong-clues-guide.html` 已生成；本地渲染 H1=1，title 正确，SVG 引用 ×2，`container-` ×2（1 个实际广告容器 + 1 处 RSC 数据） |
| 部署 / 线上验证 | ✅ | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.3；`curl --resolve` → HTTP **200**（18,321 bytes）；`<h1` 计数 **1**；H2 9；H3 9（渲染含 FAQ 问答标题）；`<table` 1 / `<tr` 7；title = `Shift At Midnight Translation Bug: Wrong Clues In Dialogue · Shift At Midnight Wiki`；description meta 命中；SVG 引用 ×2；`Figure 1` 命中；广告容器 1 个（`id="container-b65f6a7ab0748041f49868e8975efb2c"`）；`/images/translation-errors-wrong-clues-guide-flow.svg` HTTP 200 `image/svg+xml` 11,578 bytes；sitemap HTTP 200，100 条 `<loc>` 含新 slug；`/guides` 列出新页；canonical 指向自身 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，`ERROR 0 / WARN 80`；报告中 `translation-errors` 条目 0（80 条 WARN 均存量：canonical / title·description 长度 / 存量 P-WORDS 等） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → `✅ shiftatmidnightwiki`，`共 1 站，通过 1，失败 0`，exit 0 |
| lint | ✅ | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → `2 篇（本次改动）`，`全部通过`，exit 0（含 2026-12-29 维护轮改过 updated 的 1 篇存量页，无 ERROR） |
| 模板残留 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0 无残留 |

## 诚实标注

- 官方信息来自：1 条 hermionekw [developer] 回复（2026-07-27）、Steam News API 39 条全量扫描（2026-12-29）、2 月 23 日 demo 语种列表、8 月 20 日 changelog 的语种修复行、1.2 公告、pinned Bug 报告帖；12-29 当天 Steam 商店 appdetails 主机不可达，未新抓，文中「some customers "are not human and are in fact doppelgangers"」句沿用站内 `net-database-wrong-info-guide` 2026-12-28 抓取记录。
- 4 条社区线程中只有 26 Jul 那条拿到开发者回复，其余 3 条 0 回复，逐处标 `[Community]`。
- 8 月 20 日「Fixed certain UI and world issues in other languages」是否覆盖 7 月的德语生日报告，公告未说明，正文标 `[Unconfirmed]`。
- `The translation is really bad...` 帖主未写明自己的语言（只说 my language / our main language），正文按「another language」处理，未替其定语种。
- `21.06` / `22.06` 与 `21` / `22` 为原帖给的数字；`Isaac`、`priest` 是原帖里的角色称呼，站内既有角色页未列此名，正文只做引述、不展开。

## 小注（不阻断）

- 引文核对 32/32 命中（4 个线程原页 + News API JSON + 站内已溯源 appdetails 行）；原帖拼写错误（`sais`、`oone`、`to detailed`、`inocent` 等）逐字保留。
- lint 词数 1,492、首段 51 词，落在 800–1,500（任务口径）与 lint 800–1,600 之内。
- 线上 H3 计数为 9（含 FAQ 的 `###` 标题 + 渲染器额外标题），md 中 H3 7 个，非跳级。
- `logs/seo-fix-shiftatmidnightwiki.md` 由脚本 `--report` 覆盖生成，内容与 HEAD 一致（无 diff），日期行仍为脚本 UTC 的 `2026-12-28`。
- `logs/qa-issues-{date}.json` 未写（本轮 0 🔴 / 0 🟡）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
