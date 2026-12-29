# QA (quick) — shiftatmidnightwiki — 2026-12-29 21:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/pulse-scanner-heartbeat-doppelganger-guide.md`；新增 1 个原创 SVG `public/images/pulse-scanner-heartbeat-doppelganger-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/pulse-scanner-heartbeat-doppelganger-guide
- 构建报告：`logs/expand-shiftatmidnightwiki-2026-12-29-2100.md`（已读）

## 结果

**QA: ✅ PASS（1/1），0 🔴 / 0 🟡**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体全部来自 12-29 抓取帖：Steam 玩家 `Soveia`（`Impossible to determine doppelgager`，18 Dec 2026 12:24:58 pm PST）、`AI Kinda Guy`（同帖 12-25 回复，6:27:33 am PST）、`BUTCHER VANITY KANIBALISTKA`（`Difference between POST-STORY MODE and RELAXED ENDLESS.`，28 Dec 2026 7:04:53 am PST）；官方作者 `Bun Muen`（1.2 公告）；`Pulse Scanner` / `Anomaly Lens` / `Emotiscope` / `NET Database` / `EmotiScope` 均在公告或站内既有页有据；日期（12-15 / 12-18 / 12-25 / 12-28 / 7-21 / 7-29 / 9-01）逐条对上来源；未编造 Pulse Scanner 价格/解锁/输出；未把 heartbeat 写成官方机制（标 `[Community]` / `[Unconfirmed]`） |
| 引文核对（脚本） | ✅ | 正文 33 处带引号片段（≥3 字符）对 12-29 抓取的 2 个线程 HTML / Steam News API JSON（去 BBCode）逐条比对，归一化后 **33/33 命中**（含 `New doppel-detection hardware: PULSE SCANNER`、`I didn't even have the pulse scanner???`、`heartbeat abnormally low`、`gave me some heartbeat detector`、`RELAXED ENDLESS: Customer patience disabled. Quota disabled.` 等）；标题错字 `doppelgager` 按原帖保留 |
| 来源 1：`Impossible to determine doppelgager` | ✅ | 标题 `Impossible to determine doppelgager :: Shift At Midnight Bugs`；OP `Soveia`，`18 December 2026 @ 12:24:58 pm PST`，原文逐字含 `In Relaxed Endless, I had a doppelganger come to the store. While everything checked out, they turned out to be a doppelganger anyway. The post-mission briefing revealed their heartbeat abnormally low, but the scanner was not available this shift, making the determination impossible.`；回复 `AI Kinda Guy`，`25 December 2026 @ 6:27:33 am PST`，`I'm having the same problem, like what?` / `I didn't even have the pulse scanner???`；1 条回复、无 developer 徽章 ✓ |
| 来源 2：`Difference between POST-STORY MODE and RELAXED ENDLESS.` | ✅ | 标题 `Difference between POST-STORY MODE and RELAXED ENDLESS. :: Shift At Midnight General Discussions`；OP `BUTCHER VANITY KANIBALISTKA`，`28 December 2026 @ 7:04:53 am PST`；原文逐字含 `I have just beaten the STORY MODE, and my save file became POST-STORY MODE`、`it gave me some heartbeat detector, but it is not there on my POST-STORY MODE save`；0 回复 ✓ |
| 来源 3：`MAJOR UPDATE 1.2` | ✅ | `https://store.steampowered.com/news/app/3722330/view/1851729137134092`（gid 1851729137134092 与 News API url 一致）；原文逐字含 `As promised, here is the Q4 Endless Mode update.`、`Endless Mode has been split into 2 modes:`、`RELAXED ENDLESS:` / `HARDCORE ENDLESS:` 两句、`New doppel-detection hardware: PULSE SCANNER`、`Anomaly Lens and Emotiscope now disappear when you drop them`、`Many bug fixes and optimizations` ✓ |
| 来源 4：Steam News API 39 条 | ✅ | `count=39 total=39`；扫 `pulse` / `scanner` / `heartbeat` / `doppel` / `detection`：`PULSE SCANNER` 仅 1 条（1.2，12-15）；无 heartbeat 条目；最新 `STEAM AWARDS FINALIST`（12-17）；1.2 之后无玩法公告 ✓ |
| 来源 5：`SHIFT AT MIDNIGHT TOMORROW!!!` | ✅ | 原文逐字含 `ENDLESS MODE (BETA): Infinite nights, only unlockable after completing story mode.`（gid 1838407329268961）✓ |
| 来源 6：`BALANCING + BUG FIXES` | ✅ | 原文逐字含 `Removed patience in ENDLESS MODE / POST-STORY MODE`，以及 `In ENDLESS MODE / POST-STORY MODE, monsters called "Rakes" will slowly emerge from the forest`；gid 1839676055883047 ✓ |
| 来源 7：`30 NEW CUSTOMERS + MORE` | ✅ | 原文含 `Added Security Cameras in ENDLESS MODE`（1.2 sources 的 News API 扫描句明说这是 camera 不是 scanner）；`Re-enabled patience for ENDLESS MODE` ✓ |
| 内部一致性 | ✅ | 与 `update-1-2-relaxed-hardcore-endless-guide` 的 1.2 引用一致（同一句子、同一 `Pulse Scanner` 未确认口径）；与 `anomaly-lens-guide`（EmotiScope / Anomaly Lens 分工）、`emotion-scanner-missing-guide`、`doppelganger-guide`（叠 2–3 条矛盾）、`after-night-13-guide`（Post-Story 无官方定义、`[Unconfirmed]`）表述不冲突；两处 "EmotiScope" 命名与站内既有页一致，官方引文按公告原文小写 `Emotiscope` 照引 |
| 来源层级 | ✅ | 7 条 frontmatter sources = Official 4 + Community 2 + Editorial 1；正文逐处带 `[Official]` / `[Community]` / `[Editorial]` / `[Unconfirmed]`；1.2 的 `New doppel-detection hardware: PULSE SCANNER` 为唯一官方 Pulse Scanner 依据，全文未把它之外的细节写成确认事实 |
| 写作规格 | ✅ | title 56 字符（40–60）；description 159 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 51 词（40–60）；lint 口径字母词 **1,483**（800–1,500）；H2 9 / H3 5，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/pulse-scanner-heartbeat-doppelganger-guide-flow.svg`（900×820，`role="img"` + `<title>`/`<desc>`，0 CJK，XML 可解析，12,800 bytes，线上 200 `image/svg+xml` 且与本地 diff 一致）；正文 2 张数据表（5 行报告表 + 6 行工具对比表）；未用竞品截图或 AI 假画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 6 个（`update-1-2-relaxed-hardcore-endless-guide` / `doppelganger-guide` / `anomaly-lens-guide` / `emotion-scanner-missing-guide` / `after-night-13-guide` / `endless-mode-guide`）均存在，块状数组；正文站内链接 6 条（6 个 slug）均存在 |
| 构建 | ✅ | `pnpm install` → `Already up to date`；`pnpm build` exit 0，`.next/server/app/guides/pulse-scanner-heartbeat-doppelganger-guide.html` 已生成；本地渲染 H1=1，title 正确，H2=9，H3=7（含 Related Guides + Verification），table=2，tr=13，SVG 引用 ×2，`container-` ×2 |
| 部署 / 线上验证 | ✅ | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.131；`curl --resolve` → HTTP **200**（gzip 18,408 bytes 传输 / 解压 77,359 bytes）；`<h1` 计数 **1**；H2 9；H3 7；`<table` 2 / `<tr` 13；title = `Shift At Midnight Pulse Scanner Missing: Heartbeat Clues · Shift At Midnight Wiki`；description meta 命中；SVG 引用 2；`Figure 1` 命中；广告容器 1 个（`id="container-b65f6a7ab0748041f49868e8975efb2c"`）；`/images/pulse-scanner-heartbeat-doppelganger-guide-flow.svg` HTTP 200 且与本地一致；sitemap HTTP 200，101 条 `<loc>` 含新 slug；`/guides` 列出新页；canonical 指向自身；`/`、`/ads.txt` 均 200 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，`ERROR 0 / WARN 80`；报告中 `pulse-scanner` 条目 0（80 条 WARN 均存量：canonical / title·description 长度 / 存量 P-WORDS 等） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` 与 `--live` → `✅ shiftatmidnightwiki`，`共 1 站，通过 1，失败 0`，均 exit 0 |
| lint | ✅ | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → `7 篇（本次改动）`，`0 ERROR / 4 WARN`（4 条 WARN 均为存量页，新页 0 条），exit 0 |
| 模板残留 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0 无残留 |
| 配置检查 | ✅ | `googleAnalyticsId: 'G-M8577QD2NQ'`（非占位）；`public/google12f8715471cef7b7.html` 存在；`SITE_CONFIG.name = 'Shift At Midnight Wiki'` |

## 诚实标注

- 官方信息来自：Steam 公告 `MAJOR UPDATE 1.2`（12-15）、`SHIFT AT MIDNIGHT TOMORROW!!!`（7-21）、`BALANCING + BUG FIXES`（7-29）、Steam News API 39 条全量扫描（12-29）；12-29 当天 Steam 商店 appdetails 主机不可达，未新抓，文中未引 appdetails 细节。
- `heartbeat` 只在 2 条玩家帖里出现（12-18 post-mission briefing 的 `abnormally low` + 12-28 全新 Relaxed Endless 存档的 `heartbeat detector`），39 条公告全量扫不到 → 正文只标 `[Community]` / `[Unconfirmed]`，未写成官方机制。
- 28 Dec 帖主没有点名 Pulse Scanner，正文写 `whether they are the same is [Unconfirmed]`。
- `the Pulse Scanner reads heartbeats` 是玩家推断，用斜体+ `[Unconfirmed]` 标出，未当引文。
- `post-mission briefing` / `heartbeat` 站内既有 92 篇 0 命中（grep），故本页是站内首次覆盖。

## 小注（不阻断）

- 引文核对 33/33 命中（2 个线程原页 + News API JSON 去 BBCode）。
- lint 词数 1,483、首段 51 词，落在 800–1,500（任务口径）与 lint 800–1,600 之内。
- 线上 H3 计数为 7（5 个 FAQ 标题 + Related Guides + Verification），md 中 H3 5 个，非跳级。
- `logs/seo-fix-shiftatmidnightwiki.md` 由脚本 `--report` 重新生成，仅日期行由 `2026-12-28` 变为 `2026-12-29`（git diff 1 行）。
- `logs/deploy-log.jsonl` 本轮部署脚本追加了 1 行 `shiftatmidnightwiki ... status:"ok"`；同文件另有并行 agent 的 godzillameleewiki / sephiriawiki 行，本轮未 `git add` 该文件。
- `logs/qa-issues-{date}.json` 未写（本轮 0 🔴 / 0 🟡）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
