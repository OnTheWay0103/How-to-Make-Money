# QA (quick) — godzillameleewiki — 2026-12-30 04:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/anguirus-sonic-roar-melee-exploit-guide.md`；新增 1 个原创 SVG `public/images/godzilla-anguirus-sonic-roar-melee-exploit-flow.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/anguirus-sonic-roar-melee-exploit-guide
- 构建报告：`logs/expand-godzillameleewiki-2026-12-30-0400.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 12-21 官方公告（Anguirus 三条修改 + `NOT looking at character balance at this time`）、12-22 hotfix、10-15 演示公告（`up to 4 local players`）、Steam 商店页（`special Rage Mode strikes`）与 Steam 社区帖（11-29「Anguirus’ Sonic Roar in 4-Players versus exploit」3 评论含 carfries 12-01 回复 + OP 12-28 回帖、12-18「Kinda cool Anguirus glitch」、10-23「teamkill point farming in team melee」、11-20「Beyond The Boundary」评论、11-26「Destruction Mode Balancing」），全部逐字核对；非官方内容全部标 `[Community]` / `[Official]`；无虚构机制、无编造引文、无编造开发者回复、无点名玩家 ID。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD/placeholder` |
| 虚构检测（具名实体） | ✅ | 游戏特有名词均来自官方公告或玩家原帖：`4-player Melee`、`Melee`、`Destruction`、`Custom Battle`、`Rage`、`Sonic Roar`、`Rage power-up`、`Anguirus`、`Switch 2`、`Steam`、`Pipeworks Studios`、`Atari`、`Bug Reporting`、`house rule`；未编造角色/武器/数值（分值、计时全部无官方数字）；未编造开发者回复；未编造发布日期 |
| 引文逐字核对 | ✅ | 本地抓取原件（6 个讨论帖 html、指南评论 html、news.json 12-21/12-22/10-15、appdetails.json）`html.unescape` 后对 `sources.text` 与正文引文逐条检索：全部 FOUND。OP 原文弯撇号 `Anguirus’` 在正文写成直撇号（排版归一，未改字词） |
| 引文日期/回复数 | ✅ | 11-29 帖 OP 29 Nov @ 8:13am PST（11-29 11:36 PST 编辑），carfries 12-01 12:02pm PST，OP 12-28 6:17pm PST（3 评论）；12-18 帖 2 评论；10-23 帖 0 评论；11-26 帖 0 评论 |
| 官方数据范围限定 | ✅ | 官方引文全部来自 12-30 News API 复核 + 12-30 appdetails（cc=us, l=english）；正文写明「No official note says so as of December 30」；「tap roar no longer hits prone characters」写为 Anguirus 条目之一，并说明没有 Sonic Roar/计分条目；「NOT looking at character balance」按原文引用 |
| 内部一致性 | ✅ | 与 `custom-battle-settings-guide`（3-4 怪=Melee points-based、无回合计时设置）、`faq-content`（Melee 是 four-player score attack）、`combat-mechanics-guide`（Rage 是 pickup）、`rage-attack-locked-guide`（单机等级锁）、`december-21-update-patch-notes`（Anguirus 三条）一致；未与既有页矛盾 |
| 来源 | ✅ | 10 条 `sources` = **Official 4**（12-21 公告、12-22 hotfix、10-15 演示公告、Steam 商店 12-30 直抓）+ **Community 5**（11-29 bug 帖含开发者回复、12-18 帖、10-23 帖、11-20 指南评论、11-26 帖）+ **Editorial 1**；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 60 字符（40–60）；description 154 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 **43** 词（40–60）；lint 口径正文 **1,347** 字母词（800–1,500 内）；H2 8 / H3 0，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/godzilla-anguirus-sonic-roar-melee-exploit-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，8,559 bytes，Chrome headless getBBox 逐 text 量测 55 个 text 无溢出/贴边）+ 正文 2 张数据表（含表头共 14 行 `<tr>`，线上 `<tr>` ×14）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`custom-battle-settings-guide` / `combat-mechanics-guide` / `all-characters-guide` / `rage-attack-locked-guide` / `december-21-update-patch-notes` / `faq-content`）均存在、块状数组；正文站内链接 7 处 / 6 个落点均存在 |
| lint | ✅ | `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，0 ERROR / 3 WARN（存量：`faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1，新页不在其中）；全站 lint 25 篇 0 ERROR / 15 WARN（存量），新页 0 WARN |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上含 `container-` |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → **exit 0**，`ERROR 0 / WARN 9`；WARN 分类：`S-CANONICAL-STATIC`×1、`L-CANONICAL`×4、`L-TITLE-LEN`×3、`L-DESC-LEN`×1 —— 全部存量，`anguirus` 相关 0 条；无结构层 ERROR |
| 线上验证 | ✅ | `dig +short @1.1.1.1 godzillameleewiki.vercel.app` → `216.198.79.3` / `64.29.17.3`（双 IP 均验证）；`curl --resolve ... /guides/anguirus-sonic-roar-melee-exploit-guide` → **HTTP 200**（72,933 bytes）；`<h1` 1 次、H2 8、`<tr>` 14、table 2、SVG 引用 2；`<title>` = 新标题；description 命中；canonical 指向自身；正文含 `stacks points on every hit` |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，5,916 bytes，**33** 条 `<loc>`（原 32 + 1），`anguirus-sonic-roar-melee-exploit-guide` 命中 1 次 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/godzilla-anguirus-sonic-roar-melee-exploit-flow.svg` → HTTP 200，`image/svg+xml`，8,559 bytes |
| /guides 列表 | ✅ | 同 `--resolve` 抓 `/guides` → HTTP 200，`anguirus-sonic-roar-melee-exploit-guide` 命中；`/` → HTTP 200 |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 末行 `{"ts":"2026-12-30T04:15:04+0800","site":"godzillameleewiki","commit":"3a81a558","status":"ok","url":"https://godzillameleewiki.vercel.app"}`；新部署 `https://godzillameleewiki-b1l2pzvei-zhaoq0103s-projects.vercel.app` |
| 本地 build | ✅ | `pnpm build` exit 0，生成 `/guides/anguirus-sonic-roar-melee-exploit-guide` 静态页（h1=1、h2=8、table=2、tr=14、SVG 引用 2、canonical 指向自身、sitemap body 含该 slug） |

## 诚实标注

- 「Sonic Roar 刷分」来自**单个** bug 帖（11-29，3 评论）+ 同一批人（10+ 人轮换）的 house rule；不是高频讨论，正文未把它写成「全体玩家共识」。
- 开发者 carfries 只回 `Thanks for letting us know, we'll take a look.`，**未**确认是 bug；正文写「a developer replied they would look into it」。
- 「no other move does this for any character」是 OP 自述，标 [Community]。
- 「Sonic Roar 是 Anguirus 的 Rage 技能」来自 12-18 帖原文（`Anguirus' sonic roar ability in Rage`）。
- 10-23 teamkill 帖是演示期发的、0 回复，正文标 [Community] 并注明日期。
- 未编造开发者回复；12-21 公告、12-22 hotfix 无开发者对该问题的回应。

## 已知限制（不阻断）

- 讨论帖为 Steam 社区内容（玩家自述），已在 sources 标 `Community`。
- Reddit 403 不可达（无 Reddit 来源）；Steam 讨论区搜索中途 429，改用翻页索引补扫。
- 未用 vision 做视觉人工目检，改用 Chrome headless getBBox 文本量测 + xmllint。
- 未重跑 `pnpm build` 全量路由对比（本轮做了 build + 生成页 HTML 检查，部署脚本自身做 lint/SEO/residue 门禁）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（S-CANONICAL-STATIC×1、L-CANONICAL×4）、title/description 长度 WARN（L-TITLE-LEN×3、L-DESC-LEN×1）：不处理。
- `--changed` lint 的存量 WARN（`faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1）：本轮不处理，新页不在其中。

## 给主 Agent 的备注

- 既有页 `controller-rebinding-guide`（12-23）写「Rebindable Keys Don't Work」帖「no developer reply as of December 23」，但 12-30 抓取可见 carfries 12-23 回复「We have pushed a hotfix live that should resolve this.」；`audio-sound-fix-guide`（12-21）未收 12-29 新回复。本轮未改既有页，供下轮决定。
