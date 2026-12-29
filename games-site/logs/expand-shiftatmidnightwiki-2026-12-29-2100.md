# 扩充记录 — shiftatmidnightwiki（2026-12-29 21:00 轮）

> 任务编号：EXPAND-2026-12-29-2100-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1470，状态=加码）。

## 1. 选题依据（两条路径都跑）

2026-12-29 21:00 轮抓取 Steam 讨论区 General / Bugs / Feedback 三个分版 fp1–fp5 列表（各 15 条/页，213 个去重主题），逐个解析 12 月活跃帖（18–29 日的新帖与相关旧帖）的正文与全部回复；Steam 讨论搜索在连续请求后返回 429（本轮未抓到结果，已停手）；Steam News API（39 条全量）重读；`store.steampowered.com` appdetails 本轮多 IP 均超时（未取到）；本机 Reddit 未重试（昨日 403，不可达）：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Impossible to determine doppelgager`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/743820496266769617/ | 12-18 发帖；12-25 回复；12-29 抓取 | Soveia（18 Dec 2026 12:24:58 pm PST）：`In Relaxed Endless, I had a doppelganger come to the store. While everything checked out, they turned out to be a doppelganger anyway. The post-mission briefing revealed their heartbeat abnormally low, but the scanner was not available this shift, making the determination impossible.`；AI Kinda Guy 回复（25 Dec 2026 6:27:33 am PST）：`I'm having the same problem, like what?` + `I didn't even have the pulse scanner???`；此后再无回复、无 developer 徽章回复 |
| Steam 讨论 — `Difference between POST-STORY MODE and RELAXED ENDLESS.`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/743821458048908586/ | 12-28 发帖；12-29 抓取 | BUTCHER VANITY KANIBALISTKA（28 Dec 2026 7:04:53 am PST）：`I have just beaten the STORY MODE, and my save file became POST-STORY MODE. I think that it is similar to RELAXED ENDLESS, but when I started a fresh new RELAXED ENDLESS save, it gave me some heartbeat detector, but it is not there on my POST-STORY MODE save.`；问 `if the POST-STORY MODE and RELAXED ENDLESS have any differences? Mostly if there is some content that I will miss by just playing the POST-STORY MODE.`；0 回复 |
| Steam 公告 `MAJOR UPDATE 1.2` | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 12-15 发布；12-29 经 News API 重读 | `New doppel-detection hardware: PULSE SCANNER`；`RELAXED ENDLESS: Customer patience disabled. Quota disabled.`；`HARDCORE ENDLESS: Customer patience enabled. Death / Failing to hit quota results in losing all progress`；`Anomaly Lens and Emotiscope now disappear when you drop them`；`Many bug fixes and optimizations`；无价格/解锁/冷却/范围/可用时机，未提 heartbeat |
| Steam News API — 39 条全量 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 12-29 读取 | 扫 `pulse` / `scanner` / `heartbeat` / `doppel` / `detection`：`PULSE SCANNER` 只出现 1 次（1.2，12-15）；无公告提 heartbeat；最新条目 `STEAM AWARDS FINALIST`（12-17）；1.2 之后无玩法公告、无修复说明 |
| Steam 公告 `SHIFT AT MIDNIGHT TOMORROW!!! 11:00 AM EDT` | Official | https://store.steampowered.com/news/app/3722330/view/1838407329268961 | 7-21 发布；12-29 经 News API 重读 | `ENDLESS MODE (BETA): Infinite nights, only unlockable after completing story mode.` |
| Steam 公告 `BALANCING + BUG FIXES` | Official | https://store.steampowered.com/news/app/3722330/view/1839676055883047 | 7-29 发布；12-29 经 News API 重读 | `Removed patience in ENDLESS MODE / POST-STORY MODE`、`In ENDLESS MODE / POST-STORY MODE, monsters called "Rakes" will slowly emerge from the forest`；唯一把 ENDLESS 与 POST-STORY MODE 并列的官方文本，未定义该词 |
| Steam 公告 `30 NEW CUSTOMERS + MORE` | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 9-01 发布；12-29 经 News API 复核 | `Added Security Cameras in ENDLESS MODE`、`Re-enabled patience for ENDLESS MODE`（是 camera 不是 scanner） |
| Steam 商店页 appdetails | — | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 12-29 尝试（104.83.198.104 等超时，未取到） | 沿用站内 12-28/12-16 已溯源记录；商店页不提 Pulse Scanner 或 heartbeat |
| 讨论区其它 12 月帖（去重 213 主题） | Community | https://steamcommunity.com/app/3722330/discussions/0/ · /1/ · /2/ | 12-29 抓取 | 逐条核对后未选：`Please add an endless mode with no forest creatures`（`forest-creatures-endless-guide` 12-25 已写）、`Endless mode resuming saves items disappear`（12-28，1 条 0 回复）、`Side Pistol`（12-27，1 条 0 回复，右耳声道）、`Game doesnt Autosave`（12-28，1 条 0 回复）、`suddenly cant interact with some items...`（12-17，1 条 0 回复，deco value 400s）、`Robber Bug`（12-24，1 条 0 回复）、`crash when going near the dumpster`（12-22，1 条 0 回复）、`Game Crashing while attempting to join friend lobby`（12-19，1 条 0 回复）、`Polish language`（12-24，`translation-errors-wrong-clues-guide` 昨日已写）、`Linda Carver deceased?`（12-26，`net-database-wrong-info-guide` 12-28 已写）、`game stutters` / `GPU crashes` / `mic issues`（`frame-drops-slow-items-fps-guide` / `gpu-crash-pc-restart-guide` / `mic-stops-working-mid-game-guide` 已写）、`Vanishing dropped items` 12-27 回复（`coop-items-disappearing-guide` 已写） |
| 本机 Reddit | — | old.reddit.com / www.reddit.com | 12-29 | 昨日 403 / 不可达，未重试，无 Reddit 来源 |
| GSC 查询（`logs/gsc-raw.json`，窗口 11-30→12-27） | 站内数据 | — | 12-29 读取 | 站内已有 `shift at midnight post story mode`（10 曝光，位置 16.5）、`shift at midnight emotion detector`（12 曝光，位置 12.3），无 pulse scanner 查询（词太新，无数据） |

**所选问题（满足具体/缺口/有时间证据）**：**「Shift At Midnight Pulse Scanner（1.2 新增的 doppel-detection hardware）为什么这一班没出现；没有 Pulse Scanner 时怎么判断 doppelganger / heartbeat 是什么」**
- 2 条独立玩家报告（12-18 OP + 12-25 回复）说 Relaxed Endless 里 Pulse Scanner 这一班不可用，doppelganger 通过了所有检查，心跳只在 post-mission briefing 里显示为 `abnormally low`；另有 12-28 的 1 条报告说全新 Relaxed Endless 存档有 `heartbeat detector` 而 POST-STORY MODE 存档没有。
- 官方只有 1.2 公告的一行 `New doppel-detection hardware: PULSE SCANNER`；39 条公告全量扫不到 heartbeat、扫不到可用时机/价格/冷却；官方 1.2 同时写 `Anomaly Lens and Emotiscope now disappear when you drop them`。
- 与站内既有 92 篇全部不重复：`grep -il "heartbeat"` 站内 0 命中；`Pulse Scanner` 仅作为 1.2 总览页里一句 "not documented" 出现（`update-1-2-relaxed-hardcore-endless-guide`）；无任何页讲 Pulse Scanner 的可用性/消失场合；`post-mission briefing` 站内 0 命中。选此页与 `update-1-2` 总览页分工明确：总览讲 1.2 全量内容，本页只讲 Pulse Scanner + heartbeat 的缺口与替代检查流程。
- 搜索外部核对（WebSearch，12-29）：`thegamer` / `destructoid` / `shiftatmidnightdb` 等 doppelganger 线索页均未提 Pulse Scanner 或 heartbeat；`shiftatmidnightwiki` 站内也无此页。
- 另：`expansion-targets --verify` 通过（PV30=1470）；昨日 21:00/04:00 轮刚写过 `translation-errors-wrong-clues-guide`，今日 03:12 maintenance 轮改过 20 页 title，本页与它们主题无重叠。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/pulse-scanner-heartbeat-doppelganger-guide.md`
- title（56 字符）：`Shift At Midnight Pulse Scanner Missing: Heartbeat Clues`
- description（159 字符）：`Shift At Midnight Pulse Scanner missing? Players report Relaxed Endless shifts without it and a heartbeat shown after a miss. What is confirmed and what helps.`
- 字数：lint 口径字母词 **1,483**（800–1,500 内，lint 0 length WARN）；首段 **51 词**（40–60）。
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 9 / H3 5（线上渲染 H3 7 = 5 FAQ + Related Guides + Verification），无跳级。
- 非文字元素：原创 SVG `public/images/pulse-scanner-heartbeat-doppelganger-guide-flow.svg`（900×820，英文，`<title>`/`<desc>`，0 CJK，XML 通过，12,800 bytes；线上 `image/svg+xml` 200）+ 2 张数据表（5 行报告表 Date / Thread / Player / What they reported / Status；6 行工具对比表 Check / What it reads / Usable without the scanner? / Limit；带来源标记）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`update-1-2-relaxed-hardcore-endless-guide` / `doppelganger-guide` / `anomaly-lens-guide` / `emotion-scanner-missing-guide` / `after-night-13-guide` / `endless-mode-guide`
- 正文站内链接 6 条（6 个不同 slug）：`emotion-scanner-missing-guide`、`anomaly-lens-guide` ×2、`doppelganger-guide`、`endless-mode-guide`、`update-1-2-relaxed-hardcore-endless-guide`、`after-night-13-guide`
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 7 条 = Official 4 + Community 2 + Editorial 1）

- **Official ×4**：Steam 公告 `MAJOR UPDATE 1.2`（12-15，Pulse Scanner / Relaxed-Endless / 掉落消失三条）；Steam News API 39 条全量扫描（12-29）；Steam 公告 `SHIFT AT MIDNIGHT TOMORROW!!!`（7-21，Endless 解锁规则）；Steam 公告 `BALANCING + BUG FIXES`（7-29，`ENDLESS MODE / POST-STORY MODE` 字样）。
- **Community ×2**：Steam 讨论 `Impossible to determine doppelgager`（12-18 OP + 12-25 回复）、`Difference between POST-STORY MODE and RELAXED ENDLESS.`（12-28）。
- **Editorial ×1**：fallback 检查顺序、工具对比表、`do not shoot on one clue` 规则、FAQ 综合。
- **引文核对**：正文 33 处带引号片段（≥3 字符）对 12-29 抓取的 2 个线程 HTML / News API JSON（去 BBCode）逐条比对，**33/33 全部命中**；原帖拼写（`doppelgager` 标题错字）按原文保留。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 静态检查（inline） | 内联 node | ✅ title 56 / desc 159 / H1 1 / related 块状 6 个均存在 / 首段 51 词 / 词数 1,483 / H2 9 H3 5 无跳级 / 表格 2 张 11 行 / 内链 6 个 slug 均存在 / sources 7 = Official 4 + Community 2 + Editorial 1 / 正文 0 CJK |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，`7 篇（本次改动）`，`0 ERROR / 4 WARN`（4 WARN 均为存量页：faq-content / final-chase-too-hard-guide / outdoor-tasks-forest-guide，新页 0 条） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（`无模板残留`）；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`、无 Hugo shortcode |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 70（均存量，`--json` findings 中 `pulse-scanner` 0 条） |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0（`Already up to date`；106/106 static pages，`.next/server/app/guides/pulse-scanner-heartbeat-doppelganger-guide.html` 已生成；本地渲染 H1=1、H2=9、H3=7、table=2、tr=13、SVG 引用×2、`container-`×2） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（21:14 本地时间，新部署 `https://shiftatmidnightwiki-q51p8s94g-zhaoq0103s-projects.vercel.app` → 生产 `shiftatmidnightwiki.vercel.app`）；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"` |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（均存量，新页 0 条）；无结构层 ERROR |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` 与 `--live` | ✅ 均 exit 0；`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.131；`curl --resolve` | ✅ HTTP 200（gzip 18,408 bytes 传输 / 解压 77,359 bytes）；title = `Shift At Midnight Pulse Scanner Missing: Heartbeat Clues · Shift At Midnight Wiki`；description meta 159 字符命中；H1=1；H2=9；H3=7；tables=2；tr=13；SVG 引用 2；广告容器 1 个（`id="container-b65f6a7ab0748041f49868e8975efb2c"`）；`New doppel-detection hardware: PULSE SCANNER` / `I didn't even have the pulse scanner` / `heartbeat abnormally low` / `RELAXED ENDLESS: Customer patience disabled` / `Figure 1` / `Bottom Line` 命中；canonical 指向自身 |
| SVG 资源 | `curl --resolve ... /images/pulse-scanner-heartbeat-doppelganger-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml`，解压 12,800 bytes，与本地文件 `diff` 一致，XML 可解析 |
| sitemap / `/guides` | curl | ✅ `sitemap.xml` 101 条 `<loc>` 含新 slug；`/guides` 列出新页（HTTP 200） |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**：`shiftatmidnightwiki/content/guides/pulse-scanner-heartbeat-doppelganger-guide.md`（新）、`shiftatmidnightwiki/public/images/pulse-scanner-heartbeat-doppelganger-guide-flow.svg`（新，建议 `git add -f`）、`logs/expand-shiftatmidnightwiki-2026-12-29-2100.md`、`logs/qa-report-shiftatmidnightwiki-2100.md`、`logs/seo-fix-shiftatmidnightwiki.md`（`--report` 重新生成，仅日期行 `2026-12-28`→`2026-12-29` 变化，git diff 1 行）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行；**该文件本轮同时被并行 agent 追加了 godzillameleewiki / sephiriawiki 的行，本轮未 git add 它**）。
- **网络限制**：Steam 讨论列表/线程经 `--resolve steamcommunity.com:443:104.83.197.9` 可达（首次连接被 reset 一次，重试即 200）；讨论搜索页本轮连续 429（`/discussions/search/?q=`），未取到搜索结果；`store.steampowered.com` appdetails 多 IP 均超时未取到（沿用站内 12-28 已溯源记录并在 sources 注明）；Reddit 未重试。
- **官方/事实标注**：`heartbeat` 仅在 2 条玩家帖里出现（18 Dec post-mission briefing + 28 Dec "heartbeat detector"），39 条公告全量扫不到 → 全文标 `[Community]` / `[Unconfirmed]`；"the Pulse Scanner reads heartbeats" 为玩家推断，标 `[Unconfirmed]`；28 Dec 帖主未点名 Pulse Scanner，正文写 `whether they are the same is [Unconfirmed]`；1.2 的 `New doppel-detection hardware: PULSE SCANNER` 原文大写照引。
- **清理**：本轮抓取原件在 `/tmp/shift-20261229b/`（仓库外临时抓取文件，未删）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`（主 Agent 处理）、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 push。
