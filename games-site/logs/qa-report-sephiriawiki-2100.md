# QA (quick) — sephiriawiki — 2026-12-29 21:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/mid-run-save-guide.md`；新增 1 个原创 SVG `public/images/mid-run-save-guide-flow.svg`；未改任何既有页
- 线上：https://sephiriawiki.vercel.app/guides/mid-run-save-guide
- 构建报告：`logs/expand-sephiriawiki-2026-12-29-2100.md`（已读）

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 Steam News API 全量公告（app 2436940，114 条）+ Steam 讨论区 16 个主题帖 + Steam 负评测列表 + 置顶 Technical Support FAQ；引文逐字核对；官方与社区来源分级标注；未编造机制/数值/开发者回复。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs sephiriawiki` → `✓ sephiriawiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`、无 `{{`、无 Hugo shortcode |
| 虚构检测（具名实体） | ✅ | 专名均有源：`1.1.5` / `1.1.1` / `1.1.0 Beta` / `1.0` / `1.0.19` / `0.900.6` / `0.8.7` / `0.8.9` / `0.7.25 & 26` / `0.7.24` / `0.7.50` / `0.7.31` / `0.11.0` / `0.11.3`（News API）、`Alchemy` combo（1.1.1 原文）、`Fruit Skewer`（0.900.6 原文）、`subspace shops`（0.8.9 原文）、`inventory expansion event room`（0.8.7 原文）、`SlotName+TMP.sav` / `SLOT1TMP.sav` / `SLOT?TMP.sav`（0.11.0 原文）、`backup_date.sav` / `SLOT1.sav` / `SLOT1backup_20250822_184201.sav`（FAQ 原文）、`Askard`（负评测原文）、`Saved Games/Sephiria`（FAQ 原文）、`Documents`（0.11.0 原文）、`%USERPROFILE%\Saved Games\Sephiria\`（FAQ 原文）、`team.horay.game@gmail.com`（0.11.3 原文，仅 sources）；未编造 Boss/武器/数值；未点名玩家 ID |
| 引文逐字核对 | ✅ | 正文 31 段带引号片段中，**26 段为来源原文逐字命中**（对 12-29 抓取原件：newsapi.json 去 BBCode / 讨论 HTML 渲染文本（`&quot;` 还原为 `"`）/ negrecent.html / faq.html 归一化后比对；含 bookcase 帖回复 #3 原话 `I mean, "quit" restarts at the start of the floor for me. It's only "Forfeit" that kills the run. ...`、Mid Run Save 帖解答回复 `If you quit a game, it'll return at the start of the latest area.`）；另 5 段为概念性引号非原文：`Save and Quit`（正文否定性说法「No announcement or FAQ read for this page names a "Save and Quit" button」）、`was not saved` / `not applied when loading`（对公告措辞的概述）、`start of the latest area` / `the floor`（对上一句的转述）。首轮 4 条 MISS 均为显示形式差异（`Due to this change, ` 前缀省略、`SlotName+TMP.sav` 为 BBCode 去 `[u]` 标签后的原形、`remove the SLOT?TMP.sav file while Sephiria is running ,` 原帖有空格、FAQ 的 `(Example: ...)` 非 `e.g.`），已按原文修正正文；`e.g.` 形式已从正文删除。原表格里的 `it's only "Forfeit" that kills the run` 转述已改为不带引号的纯叙述，避免出现非逐字的引号片段 |
| 引文日期 / 回复数 | ✅ | `Mid Run Save a thing?`：OP 2025-04-04 22:17:28 PST，解答回复 2025-04-04 22:39:51 PST，12-28 两条（11:59:44 / 12:46:42 PST），HTML 共 3 条评论（#3 只渲染为「Originally posted by …」引文气泡，无正文，正文与 sources 均如实说明）；`Got stuck in the border of a bookcase`：OP 2026-10-19 20:49:28 PST，回复 #4 2026-10-23 08:55:21 PST，末条 2026-10-31；负评测 8 Nov 2026（70.1h）/ 7 Nov 2026（26.4h、31.6h）/ 30 Oct 2026（49.2h），与列表页 `Posted:` 字段一致 |
| 官方数据范围限定 | ✅ | News API 114 条（2024-06-10 → 2026-12-04）中 `mid-run` / `mid-save` / `intermediate save` 条目逐条核对；`multiplayer mid-save` 仅 0.7.25 & 26 一条；1.1.2–1.1.5 无 mid-save 之外的 story 相关行（已核）；置顶 FAQ 搜 `mid-run` / `quit` / `Forfeit` 0 命中（已核，仅在 `When Progress Disappears` 讲 `backup_date.sav`） |
| 官方「未提」的限定 | ✅ | 正文写「No announcement or FAQ read for this page names a "Save and Quit" button」「no later note in the feed mentions a multiplayer mid-save again」「no answer appears in the thread read on 29 December 2026」，均为对已读来源的否定性事实并带范围 |
| 版本号 / 日期 | ✅ | 0.8.7 = 13 Aug 2025、0.8.9 = 4 Sep 2025、0.900.6 = 14 Oct 2025、0.11.0 = 25 Mar 2026、1.0 = 31 Jul 2026（1.0.19 节同日）、1.1.0 beta = 29 Oct 2026、1.1.1 = 30 Oct 2026、1.1.5 = 4 Dec 2026，均与 News API `date` 转 UTC 一致（美东/UTC 差 1 天内，写 UTC 日期）；`0.11.0` 的 `SlotName+TMP.sav` 例子原帖为 `SLOT1TMP.sav` ✓ |
| 内部一致性 | ✅ | 与 `save-file-guide`（路径 `%USERPROFILE%\AppData\LocalLow\TEAM HORAY\Sephiria`）不冲突 — 新页引用时故意不给路径名，只指「see the Save File Guide」；与 `stuck-soft-lock-recovery-guide`（「不要 Forfeit」）一致；与 `floor-3-boss-table-trap-guide`（quit 回楼层起点）一致；与 `coop-freeze-recovery-guide`（无 reconnect）一致；与 `patch-1-0-31-build-changes-guide`（1.0.31 的 Barnacle 改动）不重复 |
| 来源 | ✅ | 15 条 `sources` = Official 11（1.1.5 / 1.1.1 / 1.1.0 Beta / 1.0 / 0.900.6 / 0.8.7 / 0.8.9 / 0.7.25 & 26 / 0.11.0 / 0.11.3 / Technical Support FAQ）+ Community 3（Mid Run Save 帖 / bookcase 帖 / 负评测列表）+ Editorial 1；全部有 URL + 日期（含 accessed 2026-12-29）+ 核实文本 |
| 来源 URL 实测 | ✅ | 7 条 `store.steampowered.com/news/app/2436940/view/<id>`（694279538276827979 / 694276363007297537 / 694276363007295839 / 692016318956700220 / 498334899948749235 / 532126482488624647 / 528749598024400966）逐一 `curl --resolve store.steampowered.com:443:104.83.197.9` → 200 且标题分别为 1.1.5 / 1.1.1 / 1.1.0 Beta / 1.0 / 0.900.6 Beta / 0.11.0 / 0.11.3 对应公告；0.8.7 / 0.8.9 / 0.7.25 & 26 三条当前 hub 无对应 view 页（构造 view id 返回 Hub 首页），sources 用 ISteamNews 返回的 feed URL 并在 sources text 中说明 |
| 写作规格 | ✅ | title 60 字符（40–60）；description 154 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 48 词（40–60）；lint 改动 0 ERROR / 0 WARN（新页）；lint 词数 **1,563**（800–1,600 内）；H2 7，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/mid-run-save-guide-flow.svg`（900×580，英文，`<title>`/`<desc>`，0 CJK，xmllint 通过，6,142 bytes；线上 200 `image/svg+xml` 6,142 bytes，与本地 `cmp` 一致）；正文 2 张数据表（表 1「Exit path」表头 1 + 3 数据行；表 2「Version boundaries」表头 1 + 5 数据行；渲染 `<tr>` 合计 10）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 5 个（`save-file-guide` / `stuck-soft-lock-recovery-guide` / `floor-3-boss-table-trap-guide` / `coop-freeze-recovery-guide` / `game-length-guide`）均存在、块状数组；正文站内链接 3 个落点（`save-file-guide` / `coop-freeze-recovery-guide` / `multiplayer-connection-fix-guide`）均存在；线上 `/guides` 列表与 sitemap 均含新页 |
| lint | ✅ | `node scripts/lint-guides.mjs sephiriawiki --changed` → exit 0，新页 0 ERROR / 0 WARN（另 1 篇 `skip-cutscene-dialogue-guide` 上轮页同为 0） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上可见 `<div id="container-` ×1（与既有页同构，原始计数 2 中另一处为 RSC payload） |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → **exit 0**，ERROR 0 / WARN 103；findings 中 `mid-run-save-guide` 0 条；无结构层 ERROR |
| 线上验证 | ✅ | `dig +short @1.1.1.1 sephiriawiki.vercel.app` → `64.29.17.67`（最新部署 `sephiriawiki-jms0b60tp`）；`curl --resolve sephiriawiki.vercel.app:443:64.29.17.67 https://sephiriawiki.vercel.app/guides/mid-run-save-guide` → **HTTP 200**，78,501 bytes；`<h1` ×1；H2 8；`<tr>` 10；tables 2；SVG 引用 2；可见广告容器 1；`<title>` = `Sephiria Mid-Run Save: Quit vs Forfeit, What Reloads & Co-op · Sephiria Wiki`；canonical 指向自身；`Quit or Forfeit` / `current news hub` / `SlotName+TMP.sav` 命中 |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，**60** 条 `<loc>`，含 `mid-run-save-guide` 1 次；`/guides` → HTTP 200 含新 slug；`/` → HTTP 200 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/mid-run-save-guide-flow.svg` → HTTP 200，`image/svg+xml`，6,142 bytes（与本地 `cmp` 一致） |
| 部署 | ✅ | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki` → exit 0（三次：21:14:25 首次、21:16:19 改 sources 措辞后、21:18:44 去掉转述引号后）；脚本内 `vercel inspect` 取不到 alias（打「未知」）→ 手工 `vercel inspect sephiriawiki.vercel.app` 确认 status Ready、url = `sephiriawiki-jms0b60tp-zhaoq0103s-projects.vercel.app`（本部署）；`logs/deploy-log.jsonl` 追加 3 行（21:14:25、21:16:19、21:18:44，均 `status:"ok"`） |
| JSON-LD | ✅ | 线上 `Article` 块 `headline` = 新 title，`description` 与 frontmatter 一致 |

## 诚实标注

- 「quit 回到最新区域起点」是 Steam 标记的解答回复（2025-04-04）与 2026-10-23 回复的原话，正文与 sources 均标 `[Community]`，未写成官方键位/官方承诺。
- 「联机无 mid-run save」不是官方原话：官方只有 0.7.25 & 26 一条「multiplayer mid-save function」rollback + 1.0 的「kicked can no longer rejoin」；正文明确写「no confirmed mid-run resume」「community-reported」。
- 1.0 的 EA mid-run save 断裂按 1.0.19 原文照录（`cannot be continued in the official version; the run will end and you will return to town`），未扩写为「EA 存档全部失效」。
- 1.1.5 的「notice + 回到村庄」是原文；「the run you were in is gone」是该页编辑写出的后果描述（sources 未声称官方如此定义，正文语境是「with a notice, ... is gone」），已标注为编辑综合。
- `Mid Run Save a thing?` 帖 12-28 的第 3 条评论在 HTML 中只渲染引文气泡，无正文；正文如实写「no answer appears in the thread read on 29 December 2026」，未编造该回复内容。
- 正文表下原写「Every row is an Official Steam announcement (links in the source list at the end of the page).」，因该句在页面上无可见链接、改为纯陈述「Every row is an Official Steam announcement (links in the source list at the end of the page).」（sources 在 Verification 区渲染，不显示 URL，因此未保留外链说法）。
- 未点名任何玩家 ID（评测/讨论只给 URL）。

## 已知限制（不阻断）

- Reddit `r/Sephiria` 403 不可达，无 Reddit 来源。
- `store.steampowered.com` 仅 `104.83.197.9` 可连（`104.83.198.104` 超时），公告页均需 `--resolve`；`steam.com` 的 News Hub 异步加载只给 50 条 events，0.8.7 / 0.8.9 / 0.7.25 & 26 的 view URL 无法取得，sources 用 News API feed URL 并在 `text` 里说明。
- Steam 讨论区搜索端点仍 429（限流，沿用上轮结论），改用版块列表 `fp=1..3` 穷举；`app/2436940/discussions/2/` 返回 0 帖（不存在第二通用区）。
