# QA (quick) — shiftatmidnightwiki — 2026-12-30 04:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/pay-again-demo-vs-full-game-guide.md`；新增 1 个原创 SVG `public/images/pay-again-demo-vs-full-game-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/pay-again-demo-vs-full-game-guide
- 构建报告：`logs/expand-shiftatmidnightwiki-2026-12-30-0400.md`（已读）

## 结果

**QA: ✅ PASS（1/1），0 🔴 / 0 🟡**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体全部来自 12-30 抓取源：Steam 玩家 `KodaBear8T`（`Confusion on payment`，26 Dec 2026 7:42:31 pm PST；`cant find game`，26 Dec 9:45:26 pm PST）、回复者 `Mursa`（28 Dec 2026 5:24:22 pm PST）、公告作者 `hermionekw` / `Bun Muen`；app 号 `3722330` / `4050060` 来自 appdetails 与商店页；`13 randomly generated shifts` / `three pre-scripted shifts` / `a limited set of tools and weapons` 来自 demo appdetails 原文；`$9.99 USD` 来自 6-08 与 7-21 公告原文；`10%` 与 `January 4th, 2027` 来自 12-17 公告原文；`SPECIAL PROMOTION! Offer ends 4 January -10%` 来自商店页；`94% of 6,619` / `87% of 907` / `99% of 4,894` / `89% of the 28` 来自两页商店页；未编造价格、未编造 demo 内容、未把社区回复写成官方回复 |
| 引文核对（脚本） | ✅ | 正文 40+ 处带引号片段对 12-30 抓取的 2 个线程 HTML / 主商店页 / demo 商店页 / 两个 appdetails JSON / 2 篇 Steam Support FAQ（JSON 转义解码后）/ Steamworks Demos 文档 / News API JSON（去 BBCode）逐条比对，归一化后全部命中；原帖拼写（`cant find game`、小写 `i`）按原文保留；两处非逐字问句（`says I need to pay again` 为图注/FAQ 问句）不当作引文 |
| 来源 1：`Confusion on payment` | ✅ | 标题 `Confusion on payment :: Shift At Midnight General Discussions`；OP `KodaBear8T`，`26 December 2026 @ 7:42:31 pm PST`，原文逐字含 `I had played this game a couple months back and when i look into playing it today it says i need to pay is that a new detail or is that something that i had already done`；回复 `Mursa`，`28 December 2026 @ 5:24:22 pm PST`，逐字含 `It means you have either a) bought it on different account b) refunded it c) deleted game permanently from your collection d) played demo/playtest Check the Help > Support section for more information.`；回复 `DEV=False`（无 developer 徽章） ✓ |
| 来源 2：`cant find game` | ✅ | 标题 `cant find game :: Shift At Midnight Bugs`；OP 同一账号 `KodaBear8T`，`26 December 2026 @ 9:45:26 pm PST`，原文 `I played this game a few months back and i go to play it today and it says i need to pay for it again`；0 回复 ✓ |
| 来源 3：Steam 商店页 3722330 | ✅ | `Buy Shift At Midnight` `SPECIAL PROMOTION! Offer ends 4 January -10%`；`Demo Available` `Download Demo`（`steam://install/4050060`）；`Recent Reviews: Very Positive (907) - 87% of the 907`；`English Reviews: Very Positive (6,619) - 94% of the 6,619`；`Release Date: 22 Jul, 2026`；`Developer: Bun Muen` `Publisher: Kwalee` ✓ |
| 来源 4：appdetails 3722330 | ✅ | `type: game`、`is_free: false`、`price_overview.discount_percent: 10`、`demos: [{"appid": 4050060}]`、`package_groups` 仅 1 个付费选项、categories 含 `Family Sharing` / `Steam Cloud` / `Stereo Sound` ✓ |
| 来源 5：appdetails 4050060 | ✅ | `name: Shift At Midnight Multiplayer Demo`、`type: demo`、`is_free: true`、`release_date: 29 Sep, 2025`、`Game demo` 类别；详细描述逐字含 `This demo limits the gameplay to three pre-scripted shifts, while the full game will contain 13 randomly generated shifts.`、`a limited set of tools and weapons`；无 price_overview ✓ |
| 来源 6：demo 商店页 4050060 | ✅ | 购买块 `Free Demo` `Play Shift At Midnight Multiplayer Demo`；`Released 29 Sep, 2025`；`Recent Reviews: Very Positive (28) - 89% of the 28`；`English Reviews: Overwhelmingly Positive (4,894) - 99% of the 4,894` ✓ |
| 来源 7：Steam Support FAQ 7769-7771-818A-AAD1 | ✅ | 标题 `Steam Is Asking Me To Purchase a Game I Already Paid For`；正文逐字含 `If you have not recently purchased a game please see the Games are Missing from the Library article for instructions.`、`Steam may allow you to play the game while it is in the process of authorizing your credit card.`、`In the event that your credit card purchase is declined, Steam will remove the games from the Library list. The next time you try to play the game, Steam will ask if you want to attempt the purchase again.`、`You must make a valid purchase in order to play if your payment was declined for any reason.` ✓ |
| 来源 8：Steam Support FAQ 78F3-4DEB-80B4-E346 | ✅ | 标题 `Games Are Missing from my Library`；正文逐字含 `you are most likely logged into the wrong Steam account.`、`the issue is most likely that your filter is set incorrectly.`、`View > Hidden Games`、`Right-click the game > select Manage > Remove from Hidden`、收据 / purchase history 指引 ✓ |
| 来源 9：Steamworks Demos 文档 | ✅ | 逐字含 `Demos are a separate App ID that is associated with your full game's App ID.`、`Steam has the ability to provide free demos for your customers so that they can try before they buy.` ✓ |
| 来源 10–13：Steam 公告 4 条 | ✅ | `A New Update On Release`（gid 1834602721200279）逐字含 `we have locked in the price at $9.99 AND there will be a launch discount on top.`；`SHIFT AT MIDNIGHT TOMORROW!!!`（gid 1838407329268961）逐字含 `$9.99 USD with a Launch Discount.`、`STORY MODE: 13 Nights.`；`STEAM AWARDS FINALIST`（gid 1852363463731385）逐字含 `the Steam Winter Sale is running until January 4th, 2027 so you can grab Shift At Midnight with a 10% discount!`；`MULTIPLAYER DEMO OUT NOW!`（gid 1811772772369596）链接 4050060 ✓ |
| 来源 14：Steam News API 39 条 | ✅ | `count=39 total=39`；扫 `demo` / `playtest` / `free weekend` / `price` / `purchase` / `ownership`：无计费/所有权 bug 公告、无正式版免费周末；最新 `STEAM AWARDS FINALIST`（12-17）、最新玩法 `MAJOR UPDATE 1.2`（12-15） ✓ |
| 内部一致性 | ✅ | 与 `faq-content`（$9.99 / 7-22 发售 / 10% launch discount / free demo）一致，未矛盾；价格段未改既有页；与 `save-system-and-cloud-guide`（demo Proton prefix 独立）不冲突；`multiplayer-faq-guide` / `update-1-2-relaxed-hardcore-endless-guide` 引用其名不冲突 |
| 来源层级 | ✅ | 16 条 frontmatter sources = Official 13 + Community 2 + Editorial 1；正文逐处带 `[Official]` / `[Community]` / `[Editorial]`；Steam Support 与 Steamworks 文档是 Valve 官方文本 → 标 `[Official]`；`It's not in my library` 恢复路径只找到 Steam 社区讨论描述、未找到独立 Valve FAQ 文章 → 正文明确写 `documented in Steam community threads, not a Valve FAQ article we could fetch on 30 December 2026`，标 `[Community]` |
| 写作规格 | ✅ | title 51 字符（40–60）；description 160 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 51 词（40–60）；lint 口径字母词 **1,498**（800–1,500）；H2 11 / H3 5，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/pay-again-demo-vs-full-game-guide-flow.svg`（900×860，`role="img"` + `<title>`/`<desc>`，0 CJK，XML 可解析，10,669 bytes，线上 200 `image/svg+xml` 且与本地 diff 一致）；正文 2 张数据表（5 行日期报告表 + 2 行 app 对照表）；未用竞品截图或 AI 假画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 6 个（`faq-content` / `save-system-and-cloud-guide` / `save-not-syncing-steam-cloud-guide` / `beginner-guide` / `multiplayer-faq-guide` / `update-1-2-relaxed-hardcore-endless-guide`）均存在，块状数组；正文站内链接 5 条（5 个 slug）均存在 |
| 构建 | ✅ | `pnpm build` exit 0，`.next/server/app/guides/pay-again-demo-vs-full-game-guide.html` 已生成；本地渲染 H1=1，title 正确，H2=11，H3=7（含 Related Guides + Verification），table=2，tr=9，SVG 引用 ×2，`container-` ×2 |
| 部署 / 线上验证 | ✅ | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.131；`curl --resolve` → HTTP **200**（85,075 bytes）；`<h1` 计数 **1**；H2 11；H3 7；`<table` 2 / `<tr` 9；title = `Shift At Midnight Says Pay Again? Demo vs Full Game · Shift At Midnight Wiki`；description meta 160 字符命中；SVG 引用 2；`Figure 1` 命中；广告容器 2；`/images/pay-again-demo-vs-full-game-guide-flow.svg` HTTP 200 且与本地一致；sitemap HTTP 200，102 条 `<loc>` 含新 slug；`/guides` 列出新页（position 1）；canonical 指向自身 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，`ERROR 0 / WARN 80`；报告中 `pay-again` 条目 0（80 条 WARN 均存量：canonical / title·description 长度 / 存量 P-WORDS 等）；`logs/seo-fix-shiftatmidnightwiki.md` git 无 diff |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → `✅ shiftatmidnightwiki`，`共 1 站，通过 1，失败 0`，exit 0 |
| lint | ✅ | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → `8 篇（本次改动）`，`0 ERROR / 2 WARN`（2 条 WARN 均为存量页 faq-content / final-chase-too-hard-guide 的 [h1]；新页 0 条），exit 0 |
| 模板残留 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0 无残留 |
| 配置检查 | ✅ | `googleAnalyticsId: 'G-M8577QD2NQ'`（非占位）；`SITE_CONFIG.name = 'Shift At Midnight Wiki'`；未动 `lib/` |

## 诚实标注

- 官方信息来自：Steam 商店页 3722330 / 4050060、appdetails JSON ×2、Steam Support FAQ 7769-7771-818A-AAD1 与 78F3-4DEB-80B4-E346、Steamworks Demos 文档、Steam 公告 4 条（6-08 / 7-21 / 12-17 / 2025-09-29）、Steam News API 39 条全量扫描 —— 全部 12-30 现抓。
- 玩家报告只有 **1 个人（KodaBear8T）2 个帖子**，另一条是 Mursa 的社区回复 → 正文不写「多名玩家都有同样问题」，写 "Two Steam threads from the same account"；`One player posted this in two threads`。
- `It's not in my library` 恢复路径只找到 Steam 社区讨论描述（WebSearch 结果），未找到独立 Valve FAQ 文章 → 正文明确写这是社区文档化、非 Valve FAQ，标 `[Community]`，未当官方。
- 价格本地币（¥ 38.00→¥ 34.20 / RUB 465→418）来自抓到页面的本地货币渲染 → 正文只写 `$9.99 USD`（公告原文）与 `10%` / `Offer ends 4 January`（页面原文），不写本地币价，避免误导。
- `13 randomly generated shifts` 出自 demo appdetails 详细描述——正文按引文标注；主游戏商店页英文也说 `13 Nights`（7-21 公告），两者一致。
- 商店页曾显示 907 / 6,619 条评测数的变化——正文未引具体评测数（只 SVG 角标写了 94% / 87% / 99% / 89%，均来自 12-30 抓取）。

## 小注（不阻断）

- 引文核对：40+ 处引号片段全部命中（2 线程原页 + 商店页 ×2 + appdetails ×2 + Steam Support FAQ ×2 解码后 + Steamworks + News API 去 BBCode）。
- lint 词数 1,498、首段 51 词，均落 800–1,500 口径内。
- 线上 H3 计数为 7（5 个 FAQ 标题 + Related Guides + Verification），md 中 H3 5 个，非跳级。
- `logs/deploy-log.jsonl` 本轮部署脚本追加了 1 行 `shiftatmidnightwiki ... status:"ok"`；同文件另有并行 agent 的 sephiriawiki 行，本轮未 `git add` 该文件，交主 Agent 处理。
- `logs/qa-issues-{date}.json` 未写（本轮 0 🔴 / 0 🟡）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
