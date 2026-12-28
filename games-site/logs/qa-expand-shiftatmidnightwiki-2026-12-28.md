# QA (quick) — shiftatmidnightwiki — 2026-12-28

## 范围

- 本轮变更：新增 1 篇 `content/guides/net-database-wrong-info-guide.md`；新增 1 个原创 SVG `public/images/net-database-wrong-info-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/net-database-wrong-info-guide
- 构建报告：`logs/expand-shiftatmidnightwiki-2026-12-28.md`（已读）

## 结果

**QA: ✅ PASS（1/1）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；新文件内无他站游戏名；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体全部来自 12-28 抓取的帖子原文：Steam 玩家 `Ratatosk18` / `Jyggalad` / `micah.crampton` / `Weizenclown654` / `Laughing With Salad` / `XelNigma` / `Woof It!` / `Calico_Magica` / `samson` / `SharkCK` / `Darkside007` / `aquarivus` / `beef`、开发者徽章账号 `hermionekw`、帖中客户名 `Linda Carver` / `Trey` / `Francis Conroy` / `Yvonne` / `Judy` 均逐条对上帖子原文；`Nathan Calloway` / `Tommy Delgado` / `Catherine` / `Harold Brant` / `The Dentist` 来自站内既有已溯源页（`all-doppelgangers-list` / `new-customers-guide`）；日期、`$15` 罚款（站内 `calendar-killer-guide` 已引社区来源）、`21.06` / `22.06` / `25` / `26` / `3/8` 均对上来源；未编造开发者修复承诺或回复 |
| 引文核对（脚本） | ✅ | 正文 44 处带引号片段对 12-28 抓取的 14 个源（线程 HTML / News API JSON / appdetails JSON / 站内已溯源页）归一化后比对：未命中仅 6 处且均为结构原因——2 处为标题式引号（H1 `NET Database wrong info` 与 H2 `the database is never wrong`）、3 处是两段原文被 `while`/`driver said` 等连接词拼接（`"Mrs." while the driver said "HE"` 等）、1 处为正则跨段拼接残留；逐句人工复核拼接口的每一段引号本身均逐字命中（`Mrs.`、`HE`、`same` 等） |
| 来源 1：`Incorrect information on Linda Carver` | ✅ | 标题 `Incorrect information on Linda Carver :: Shift At Midnight Bugs`；OP 时间戳 `2026-07-31 20:51:17 PST`（12-28 抓取为 `2026-08-01 03:51 UTC`）；OP 原文逐字含 `Had Linda Carver come in and when I asked about her birthday she said she was 25. Did the math and it said she was 26 but I got penalized because it said she was human.`；回复 `hermionekw` 带 `commentthread_author_developer` 徽章，时间 `2026-08-03 10:53 UTC`，原文 `Thank you for reporting this :]` ✓ |
| 来源 2：`In german language some birthdays are wrongs.` | ✅ | 标题 `In german language some birthdays are wrongs. :: Shift At Midnight Bugs`；OP `Ratatosk18`，`2026-07-26 11:52:00 am PST`（`18:52 UTC`）；OP 原文逐字含 `There was this priest that said his birthday was on the 21.06. The database said his birthday was on the 22.06. So we killed him, the game said that he was a human after the shift.`；`hermionekw` [developer] 回复 `2026-07-27 11:09 UTC`：`Thank you for reporting - if you can list any other differences you notice we would appreciate it!` ✓ |
| 来源 3：`judy says the wrong birthday`（demo 期） | ✅ | OP `aquarivus`，`2025-09-29 23:22 UTC`（`4:22:52 pm PST`）；OP 原文 `her id says february 4th, but when you ask her about her birthday she says april 2nd.` ✓；`beef` 带 developer 徽章，`2025-10-01 05:48 UTC`：`Thanks for the catch! Will fix next patch` ✓；明确标为 demo 期/发售前 |
| 来源 4：Steam News API 39 条 | ✅ | `count=39 total=39`；脚本扫描 39 条正文，`birthday`/`database`/`deceased`/`wrong`/`incorrect`/`report card`/`penaliz`/`NET` 无任何条目指向 NET Database 准确性或修复；最新条目 `STEAM AWARDS FINALIST`（12-17）✓；1.2 日期/内容 `Many bug fixes and optimizations` 与 Discord 结语逐字 ✓ |
| 来源 5：Steam appdetails | ✅ | `Bun Muen`（dev）/ `Kwalee`（pub）/ `22 Jul, 2026`；描述逐字含 `some are not human and are in fact doppelgangers`、`Make sure they are human before you let them leave` ✓（12-28 `--compressed` HTTP 200 抓取） |
| 来源 6：`Linda Carver deceased?`（12-26） | ✅ | OP `Weizenclown654`，`2026-12-26 4:58:25 am PST`（`12:58 UTC`）；OP 原文逐字含 `Trey` / `girlfirend is Linda Carver who is deceased` / `the report said he was human` / `the night after Linda Carver walked in and we killed her` / `She was a Doppelgänger BUT not because the Database said she is dead, its because the tattoo was on the wrong side` / `Linda isnt in the NET Database eventhough shes actually a customer`；0 回复 ✓ |
| 来源 7：`Character bug in endless mode`（10-05） | ✅ | OP `micah.crampton`，`2026-10-05 4:33:25 pm PST`（`23:33 UTC`）；原文逐字含 `The last two times I scanned Francis Conroy's ID the computer said that he was deceased. However, when I kill him it counts as killing a human.` ✓；0 回复 |
| 来源 8：`Yvonne's birthday == not in Spring`（9-03） | ✅ | OP `Laughing With Salad`，`2026-09-03 7:44:22 pm PST`；原文逐字含 `Her birthday is 3/8/XX, and she says it's a "Spring birthday" which is false ... She IS human though so if you kill her for offering this false info, you get penalized :|` ✓ |
| 来源 9：`I have a complaint about a human`（7-27，12 回复） | ✅ | OP `XelNigma`，`2026-07-27 8:09:05 am PST`；OP 原文 `a bandage on his head covering his left ear` / `the computer said he had a scar on that ear` / `NET raid that almost hit him` / `He was not.` ✓；回复 `Woof It!` 原文 `There's a guy who says his birthday is wrong on the computer and I killed him because the game teaches you that the computer is always right up until then. He was human.` ✓；`XelNigma` `Saying the infallible computer thats updated weekly is wrong on some long term info, thats breaking the rules` ✓ |
| 来源 10：`Possible mistake with a human's information?` | ✅ | OP `Calico_Magica`，`2026-07-27 10:16:16 pm PST`；原文逐字含 `Some human driver had a guitar in her car and she said it was for her son, but I looked up her last name and there was no evidence of a son existing so I shot her. But I guess she was in fact human because I got the penalty anyways. Does the database not include children?` ✓；3 回复 |
| 来源 11：`Teacher driver note oversight` | ✅ | OP `samson`，`2026-07-23 1:03:39 pm PST`；原文逐字 `Driver had a note reffering to a dead person, said it was from her students, game labelled her as human` ✓；0 回复 |
| 来源 12：`[Bug] inaccurate information for a driver with a report card` | ✅ | OP `SharkCK`，`2026-12-19 12:13:55 am PST`；原文逐字含 `the report card said teachers name was Mrs. and when I asked the driver, she said that HE [the teacher] was an idiot. Killed the driver, the end results say the driver was legit and not a doppleganger.` ✓；回复 `Darkside007`（12-24）`She's talking about her kid` ✓ |
| 内部一致性 | ✅ | 与 `doppelganger-guide` 的「Trust the computer」原则不冲突（新页明确引用并补充 caveat）；与 `new-customers-guide`（Cara Hastings 生日提示）、`all-doppelgangers-list`（Linda Carver 纹身、Nathan Calloway、Tommy Delgado/Catherine）、`calendar-killer-guide`（$15 罚款）、`driver-flamez-guide`、`beginner-guide` 的表述不矛盾 |
| 来源层级 | ✅ | 14 条 frontmatter sources = Official 6 + Community 7 + Editorial 1；3 个 `[Unconfirmed]`，多处 `[Community]`/`[Editorial]`；developer 徽章账号按 Official 计（`commentthread_author_developer` 类实测存在），无徽章账号按 Community 计 |
| 写作规格 | ✅ | title 57 字符（40–60）；description 156 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 57 词（40–60）；lint 口径字母词 **1,487**（800–1,500）；H2 9 / H3 6，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/net-database-wrong-info-guide-flow.svg`（900×780，`role="img"` + `<title>`/`<desc>`，0 CJK，XML 可解析，11,846 bytes，线上 200 `image/svg+xml`）；正文 1 张 10 行数据表（Date / Thread / What the player saw / Status）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 6 个（`doppelganger-guide` / `all-doppelgangers-list` / `new-customers-guide` / `anomaly-lens-guide` / `characters-guide` / `beginner-guide`）均存在，块状数组；正文站内链接 8 条（7 个不同 slug：`doppelganger-guide` / `all-doppelgangers-list` / `anomaly-lens-guide` / `calendar-killer-guide` / `new-customers-guide` / `beginner-guide` / `driver-flamez-guide`），均存在 |
| 构建 | ✅ | `pnpm build` exit 0，104/104 static pages，`/guides/net-database-wrong-info-guide` 已生成 |
| 部署 / 线上验证 | ✅ | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app` → 216.198.79.67；`curl --resolve` → HTTP **200**（82,121 bytes）；`<h1` 计数 **1**；H2 9；H3 8；`<table` 1 / `<tr` 11；title = `Shift At Midnight NET Database Wrong Info: Humans Flagged · Shift At Midnight Wiki`；description meta 156 字符命中；SVG 引用 ×2；`Figure 1` ×2；广告容器 1 个（`id="container-b65f6a7ab0748041f49868e8975efb2c"`）；`/images/net-database-wrong-info-guide-flow.svg` HTTP 200 `image/svg+xml` 11,846 bytes；sitemap HTTP 200，99 条 `<loc>` 含新 slug；`/guides` 列出新页 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --json` → exit 0，summary `{"errors":0,"warns":81}`；findings 中 `net-database` 条目 0；81 条 WARN 均存量（canonical / title·description 长度 / 存量 P-WORDS），无新页条目 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → `✅ shiftatmidnightwiki`，`共 1 站，通过 1，失败 0`，exit 0 |
| lint | ✅ | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → `1 篇（本次改动）`，`0 ERROR / 0 WARN`，exit 0 |
| 模板残留 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0 无残留 |

## 诚实标注

- 官方信息来自：2 条 hermionekw [developer] 回复、1 条 demo 期 beef [developer] 回复、News API 39 条全量扫描、1.2 公告、商店页 appdetails（12-28 抓取）。1.2 是否修掉这些记录错误未确认，正文标 `[Unconfirmed]`。
- 全部 10 条帖子中，2 条获开发者回复；其余 8 条无开发者回复，逐处标 `[Community]`。
- `$15 per human` 罚款引用站内 `calendar-killer-guide` 的社区来源，正文标 `[Community]`。
- `Nathan Calloway` / `Tommy Delgado` / `Catherine` / `Harold Brant` 为站内已溯源页（`all-doppelgangers-list` / `doppelganger-guide`）的既有名单，不是本轮新发现。
- `Yvonne` / `Francis Conroy` / `Linda Carver` 为客户名（玩家帖子所述），未在官方材料确认。

## 小注（不阻断）

- 引文核对中 6 处「未命中」均为结构原因（标题式引号 / 拼接连接词 / 正则跨段），逐段人工复核全部逐字命中，不构成引文失实。
- 首段 57 词、lint 词数 1,487，均落在 800–1,500（任务口径）与 lint 800–1,600 之内。
- 线上 H3 计数为 8（含 FAQ 的 `###` 标题 + 正文），与 md 中 H3 6 个的差异来自渲染器/模板额外标题结构，非跳级。
- `logs/qa-issues-{date}.json` 未写（本轮 0 🔴 / 0 🟡）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
