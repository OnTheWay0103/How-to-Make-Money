# QA (quick) — sephiriawiki — 2026-12-29

## 范围

- 本轮变更：新增 1 篇 `content/guides/skip-cutscene-dialogue-guide.md`；新增 1 个原创 SVG `public/images/skip-cutscene-dialogue-guide-flow.svg`；未改任何既有页
- 线上：https://sephiriawiki.vercel.app/guides/skip-cutscene-dialogue-guide
- 构建报告：`logs/expand-sephiriawiki-2026-12-29.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 Steam News API 全量公告（app 2436940，114 条）+ Steam 讨论区 15 个主题帖 + Steam 负评测列表 + 置顶 Technical Support FAQ；引文逐字核对；官方与社区来源分级标注；未编造机制/数值/开发者回复。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs sephiriawiki` → `✓ sephiriawiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`、无 `{{`、无 Hugo shortcode |
| 虚构检测（具名实体） | ✅ | 专名均有源：`skip cutscene messages`（0.11.7）、`Chapter 6 defeat cutscene`（1.1.0 Beta）、`ESC` 跳对话（社区帖 22 Dec 2025）、`Talk to Rylie`（站内 stuck guide 引用社区）、`Enjoy the Peace`（第 5 章社区帖）、`team.horay.game@gmail.com` / `Player.log` / `AppData/LocalLow/TEAMHORAY/Sephiria`（置顶 FAQ + 1.1.5 公告）、`5 new languages`（1.0 公告）；未编造 Boss/武器/数值；未点名玩家 ID |
| 引文逐字核对 | ✅ | 正文 25 段完整引文 + 2 段省略号拼接（`the camera close-up ... and said boss just start hitting me`）对 12-29 抓取原件（newsapi.json / 讨论 HTML html.unescape 后 / 负评测 HTML / 置顶 FAQ HTML）归一化后逐条命中（**27/27**）；`AI tools were used for parts of the translation.` 为帖中引号内原话；「skip the story」是本文对该选项的称谓（非引文，已用引号标为概念，不来源署名）；`(Machine translation may not translate proper nouns correctly. We appreciate your understanding.)` 取 0.5.0 公告原文（html.unescape 后命中） |
| 引文日期 / 回复数 | ✅ | AI Disclosure 帖：OP **18 Dec 2026 3:11pm PST**，15 条回复至 **25 Dec 2026 10:32am PST**（讨论区列表页显示 21 replies，帖内详情页只渲染 15 条评论、末条 25 Dec；sources 写「21 replies through 2026-12-25」按列表页计数，正文写「18 to 25 Dec 2026, 21 replies」）；`I know a lot of JRPG style story...` 帖：OP **18 Dec 2025**，回复 22 Dec 2:55pm PST 与 27 Dec 7:47pm PST；`does coop progress story?`：**5 Apr 2025 7:07pm PST**；`some pretty dumb mechanics`：**31 Aug 2026**；`stuck because of a bug`：**24 Oct 2026 1:11am PST**；`Stuck at chapter 5`：**5 Aug 2026**；负评测 11 Nov / 4 Dec 2026（negative 列表 `Posted:` 字段） |
| 官方数据范围限定 | ✅ | News API 114 条（2024-06-10 → 2026-12-04）中 `skip` / `cutscene` / `story progression` 相关行逐条核对；1.1.1–1.1.5 无 cutscene/story-skip 行（已核）；置顶 FAQ 搜 `cutscene`/`skip` 0 命中（已核）；1.1.0 Beta 的「Chapter 6 defeat cutscene can now be skipped」只在 `Bosses → Qliphoth` 下，正文按原文写「in Chapter 6」不扩写其他 Boss |
| 官方「未提」的限定 | ✅ | 正文写「No official story-skip option ... appears in the notes through 1.1.5」「no official page lists an ESC-for-dialogue binding」「This site found no official TEAM HORAY post describing the AI-tools disclosure in its own words」，均为对已读来源的否定性事实并带范围 |
| 内部一致性 | ✅ | 与 `coop-lag-ping-hit-timing-guide`（P2P/延迟历史）不重复，仅互链；与 `chapter-guide`（Enjoy the Peace rift 相位）不冲突，仅互链；与 `stuck-soft-lock-recovery-guide`（Talk to Rylie 触发条件）一致；与 `photosensitivity-flashing-effects-guide`（1.0 警告 + 1.1.0 标题菜单按钮）一致；与 `game-length-guide`（故事占比）一致 |
| 来源 | ✅ | 18 条 `sources` = Official 10（0.11.7 / 1.1.0 Beta / 1.0 / 1.0.31 / 1.0.23 / 1.0.24 / 0.11.5 / 0.11.4 / 0.5.0 / Technical Support FAQ）+ Community 7（JRPG story 帖 / does coop progress story 帖 / 负评测列表 / some pretty dumb mechanics 帖 / stuck 帖 / Stuck at chapter 5 帖 / AI Disclosure 帖）+ Editorial 1；全部有 URL + 日期（含 accessed 2026-12-29）+ 核实文本 |
| 写作规格 | ✅ | title 56 字符（40–60）；description 154 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 45 词（40–60）；lint 改动 0 ERROR / 0 WARN（新页）；lint 词数 **1,574**（800–1,600 内）；H2 10，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/skip-cutscene-dialogue-guide-flow.svg`（900×560，英文，`<title>`/`<desc>`，0 CJK，xmllint 通过，6,345 bytes；线上 200 `image/svg+xml` 6,345 bytes，与本地字节一致）；正文 2 张数据表（表 1「Kind of stop」表头 1 + 4 数据行；表 2「Date / Build / Official line」表头 1 + 9 数据行；渲染 `<tr>` 合计 15）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 5 个（`chapter-guide` / `coop-lag-ping-hit-timing-guide` / `stuck-soft-lock-recovery-guide` / `photosensitivity-flashing-effects-guide` / `game-length-guide`）均存在、块状数组；正文站内链接 5 个落点均存在；线上 `/guides` 列表与 sitemap 均含新页 |
| lint | ✅ | `node scripts/lint-guides.mjs sephiriawiki --changed` → exit 0，新页 0 ERROR / 0 WARN（另 3 条 WARN 均为存量页 `h1`）；`--json` 显示新页不在 warns 中 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上可见 `<div id="container-` ×1（与昨日 `coop-lag-ping-hit-timing-guide` 同构，原始计数 2 中另一处为 RSC payload） |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → **exit 0**，ERROR 0 / WARN 103；findings 中 `skip-cutscene-dialogue-guide` 0 条；无结构层 ERROR；报告头部日期为脚本输出「2026-12-28」（脚本固定写日期，与昨日报告同现象） |
| 线上验证 | ✅ | `dig +short @1.1.1.1 sephiriawiki.vercel.app` → `64.29.17.131`；`curl --resolve sephiriawiki.vercel.app:443:64.29.17.131 https://sephiriawiki.vercel.app/guides/skip-cutscene-dialogue-guide` → **HTTP 200**，86,046 bytes；`<h1` ×1；H2 10；`<tr>` 15；tables 2；SVG 引用 2；可见广告容器 1；`<title>` = `Sephiria Skip Cutscene and Dialogue: What Works in Co-op · Sephiria Wiki`；description 命中；canonical 指向自身；`Three Kinds of Story Stop` / `skip cutscene messages appeared` / `AI Disclosure` 命中 |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，**59** 条 `<loc>`，含 `skip-cutscene-dialogue-guide` 1 次；`/guides` → HTTP 200 含新 slug；`/` → HTTP 200 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/skip-cutscene-dialogue-guide-flow.svg` → HTTP 200，`image/svg+xml`，6,345 bytes（与本地同字节） |
| 部署 | ✅ | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki` → exit 0；新部署 `https://sephiriawiki-mrsk4ani7-zhaoq0103s-projects.vercel.app`（`dpl_Cc9w1fmSVA7So5kU1t4yjK4SHdGc`，status Ready）；脚本内 `vercel inspect` 取不到 alias（打「未知」）→ 手工 `vercel inspect sephiriawiki.vercel.app` 确认 alias 指向本部署；`logs/deploy-log.jsonl` 追加 1 行 `{"ts":"2026-12-29T04:13:01+0800","site":"sephiriawiki","commit":"7e99d33c","status":"ok","url":"https://sephiriawiki.vercel.app"}` |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 追加 1 行 `status:"ok"`（04:13:01） |
| JSON-LD | ✅ | 线上 `Article` 块 `headline` = 新 title，`datePublished` / `dateModified` = `2026-12-29` |

## 诚实标注

- 「skip prompt 只在可跳过时出现」的依据是 0.11.7 的一条 fix 行；正文没有说「prompt 永远可靠」，只说 fix 后 prompt 才「mean what it says」。
- 「ESC 跳对话」是社区帖回复原话（22 Dec 2025），正文与 sources 均明确标为玩家习惯、非官方键位表；未写成官方 binding。
- 「第 6 章 defeat cutscene 首次通关后可在重复击败后跳过」是 1.1.0 Beta 公告原文，未扩写到其他 Boss 或第 6 章之外。
- AI 翻译争议：官方公告只有 0.5.0 `machine translation` 与 1.0「5 new languages + refining translation quality」；「Steam 页面披露 AI tools」来自玩家说法，正文明确写「本页未找到官方自述」并列为 player report。
- 「故事占比 <5% / 可按钮杀」是 2025-12-27 玩家回复，标为 Community；未作为官方口径。
- 负评测作者未点名，来源只给 listing URL；讨论帖只引 OP 与回复原话，未抄玩家 ID。
- 删除过一句未经来源支持的断言（"players get blocked in the tutorial"），并移除了「skip tutorial 键位」类无源说法；不保留 [Unconfirmed] 标记（本页无未确认的机制数值）。

## 已知限制（不阻断）

- Reddit 403 不可达，无 Reddit 来源；Steam 讨论区搜索端点 429（限流），改用 `app/2436940/discussions/?q=` 结果页（gidforum=0 未指定时兜底）与版块列表页穷举主题。
- Steam 评测 API（appreviews）不可用；评测来自 `steamcommunity.com/app/2436940/negativereviews/?browsefilter=mostrecent&l=english` 与 `toprated` 列表页，分页参数被缓存（各页返回同一组 10 条），负评测覆盖 10 条。
- `store.steampowered.com/api/appdetails` 需 `dig @1.1.1.1` 取 IP 后 `--resolve`（本机 DNS 污染）；首轮 04:03 取到（21,405 bytes，仅作语言/分类佐证，未写入本页 sources），04:05 之后连接失败；12 语言支持已由 1.0 公告 `Support for 12 languages` 复核。
- 置顶 FAQ 页在抓取时多次返回精简版（部分版本只含前 3 节），用 12-28 完整版 + 12-29 版本双向核对（12-29 版含完整 For Other Issues 段，`team.horay.game@gmail.com` 命中）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（`L-CANONICAL`×4、`S-CANONICAL-STATIC`×1）、title/description 长度 WARN（`P-DESC-LEN`×31、`P-TITLE-LEN`×24、`L-TITLE-LEN`×5、`L-DESC-LEN`×2）、`P-WORDS`×25、`P-LEAD-LEN`×10、`P-INTERNAL`×1：均为存量页，不处理。
- 全站 lint 的 3 条存量 WARN（存量页缺 markdown H1）：不处理，新页不在其中。
