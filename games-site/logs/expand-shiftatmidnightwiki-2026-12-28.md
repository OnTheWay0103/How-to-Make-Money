# 扩充记录 — shiftatmidnightwiki（2026-12-28）

> 任务编号：EXPAND-2026-12-28-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1377，状态=加码）。

## 1. 选题依据（两条路径都跑）

2026-12-28 抓取 Steam 讨论区（General / Bugs / Feedback 三个分版 p1–p2 列表 + 帖子正文与全部回复，50+ 帖 HTML；其中 12 月活跃帖 20+ 帖逐个解析）、Steam 讨论搜索（paper / relaxed / heartbeat / dumpster / payment / birthday / deceased / not in database / human penalized / NET database 等）、Steam News API（39 条全量）、Steam appdetails、本机 Reddit（403 不可达）：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Incorrect information on Linda Carver`（Bugs） | Official（开发者徽章回复）+ Community | https://steamcommunity.com/app/3722330/discussions/1/581678128090582031/ | 7-31 发帖；8-03 hermionekw [developer] 回复；12-28 抓取 | Jyggalad：`Had Linda Carver come in and when I asked about her birthday she said she was 25. Did the math and it said she was 26 but I got penalized because it said she was human.`；hermionekw [developer]：`Thank you for reporting this :]` |
| Steam 讨论 — `In german language some birthdays are wrongs.`（Bugs） | Official（开发者徽章回复）+ Community | https://steamcommunity.com/app/3722330/discussions/1/581677784229859506/ | 7-26 发帖；7-27 hermionekw [developer] 回复；12-28 抓取 | Ratatosk18：`There was this priest that said his birthday was on the 21.06. The database said his birthday was on the 22.06. So we killed him, the game said that he was a human after the shift.`；hermionekw [developer]：`Thank you for reporting - if you can list any other differences you notice we would appreciate it!` |
| Steam 讨论 — `Character bug in endless mode`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/581684201210952067/ | 10-05 发帖；12-28 抓取 | micah.crampton：`The last two times I scanned Francis Conroy's ID the computer said that he was deceased. However, when I kill him it counts as killing a human.`；0 回复 |
| Steam 讨论 — `Linda Carver deceased?`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/743821210434056157/ | 12-26 发帖；12-28 抓取 | Weizenclown654：`He said his girlfirend is Linda Carver who is deceased, so we mag dumped him and in the end of the night, the report said he was human. the night after Linda Carver walked in and we killed her ... She was a Doppelgänger BUT not because the Database said she is dead, its because the tattoo was on the wrong side.`；结尾 `So the bug is basically Linda isnt in the NET Database eventhough shes actually a customer`；0 回复 |
| Steam 讨论 — `Yvonne's birthday == not in Spring`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581681298840657068/ | 9-03 发帖；12-28 抓取 | Laughing With Salad：`Her birthday is 3/8/XX, and she says it's a "Spring birthday" which is false ... She IS human though so if you kill her for offering this false info, you get penalized :|`；0 回复 |
| Steam 讨论 — `I have a complaint about a human, Spoiler to spotting real/fake`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581677784229915186/ | 7-27 发帖；12 回复；12-28 抓取 | XelNigma：`: the computer said he had a scar on that ear ... He was not [fake]`；Woof It!：`There's a guy who says his birthday is wrong on the computer and I killed him because the game teaches you that the computer is always right up until then. He was human.`；XelNigma：`Saying the infallible computer thats updated weekly is wrong on some long term info, thats breaking the rules` |
| Steam 讨论 — `Possible mistake with a human's information?`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581678051258015989/ | 7-27 发帖；3 回复；12-28 抓取 | Calico_Magica：`Some human driver had a guitar in her car and she said it was for her son, but I looked up her last name and there was no evidence of a son existing so I shot her. But I guess she was in fact human because I got the penalty anyways. Does the database not include children?` |
| Steam 讨论 — `Teacher driver note oversight`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394779862/ | 7-23 发帖；12-28 抓取 | samson：`Driver had a note reffering to a dead person, said it was from her students, game labelled her as human`；0 回复 |
| Steam 讨论 — `[Bug] inaccurate information for a driver with a report card`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/743820496266812732/ | 12-19 发帖；12-24 回复；12-28 抓取 | SharkCK：`the report card said teachers name was Mrs. and when I asked the driver, she said that HE [the teacher] was an idiot. Killed the driver, the end results say the driver was legit and not a doppleganger.`；Darkside007：`She's talking about her kid` |
| Steam 讨论 — `judy says the wrong birthday`（General） | Official（开发者徽章回复，demo 期）+ Community | https://steamcommunity.com/app/3722330/discussions/0/591783706467976901/ | 2025-09-29 发帖；2025-10-01 beef [developer] 回复；12-28 抓取 | aquarivus：`her id says february 4th, but when you ask her about her birthday she says april 2nd.`；beef [developer]：`Thanks for the catch! Will fix next patch`（demo 期，发售前） |
| Steam News API — 39 条全量 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 12-28 读取 | 39 条全量扫描 `birthday` / `database` / `deceased` / `wrong` / `incorrect` / `report card` / `penaliz` / `NET` → 无任何公告点名 NET Database 信息错误或其修复；最新条目 `STEAM AWARDS FINALIST`（12-17）；最新玩法公告 `MAJOR UPDATE 1.2`（12-15）只有 `Many bug fixes and optimizations` + Discord 报 bug 请求 |
| Steam 公告 `MAJOR UPDATE 1.2` | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 12-15 发布；12-28 经 News API 复核 | 唯一相关句 `Many bug fixes and optimizations`，结尾 `If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!` |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 12-28 抓取（--compressed，HTTP 200） | Bun Muen / Kwalee / 22 Jul, 2026；描述 `some are not human and are in fact doppelgangers`、`Make sure they are human before you let them leave, or they will come back`；不提 NET Database 准确性 |
| Steam 讨论区其它 12 月活跃帖（stutter / GPU crash / mic / dumpster crash / Blood Moon crash / Relaxed Endless heartbeats / driver report card / robbers / payment 等） | Community | https://steamcommunity.com/app/3722330/discussions/0/ · /1/ · /2/ | 12-28 抓取 | 大多已被存量页覆盖（`frame-drops-slow-items-fps-guide`、`stutter-fps-cap-not-working-guide`、`gpu-crash-pc-restart-guide`、`mic-stops-working-mid-game-guide`、`stuck-in-dialogue-guide`、`rejoin-midgame-guide`、`save-not-syncing-steam-cloud-guide`）或仅单条 0 回复报告；其中 `[Bug] inaccurate information for a driver with a report card`、`Linda Carver deceased?`、`Incorrect information on Linda Carver` 等汇入本主题 |
| 本机 Reddit | — | old.reddit.com / www.reddit.com | 12-28 尝试 | 403 / 连接失败，不可达，无 Reddit 来源（与近几日一致） |
| Steam 商店评测 API | — | https://store.steampowered.com/appreviews/3722330 | 12-28 尝试 | 商店域 IP（104.83.198.104 / 23.54.118.* 等）裸连超时或无响应，负评 API 未取到；改用讨论区帖子（可读）作社区证据 |

**所选问题（满足高频/具体/缺口）**：**「Shift At Midnight NET Database 信息错误：真实人类被误判（错误生日 / 误标 deceased / 缺记录）怎么办」**
- 10 条独立玩家帖（9 条为 2026-07-22 发售之后，跨英语 + 德语客户端），时间 2025-09-29（demo 期）→ 2026-12-26；其中 2 条得到 hermionekw（Steam developer badge）回复，1 条 demo 期得到 beef（developer badge）`Will fix next patch`；官方 39 条公告全量扫描无修复记录。
- 与站内既有 90 篇全部不重复：`grep -il "wrong info\|incorrect information\|birthday"` 仅 `new-customers-guide` 有一次 Cara Hastings 生日提示（讲的是伪造者剧情，不是 NET Database 记录出错）；`Francis Conroy`、`Yvonne`、`Judy`、`fake-flag / false flag` 站内 0 命中（仅 `doppelganger-guide` 的 Norbert 例外）。
- 另：`expander-targets --verify` 通过；上一轮 12-25 刚写 `gpu-crash-pc-restart-guide`、12-26 `mic-stops-working-mid-game-guide`、12-23 `hat-hunter-achievement-guide`，本页与其主题无重叠。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/net-database-wrong-info-guide.md`
- title（57 字符）：`Shift At Midnight NET Database Wrong Info: Humans Flagged`
- description（156 字符）：`Shift At Midnight NET Database can show wrong birthdays or missing people for real humans. Dated reports, developer replies, and what to do before shooting.`
- 字数：lint 口径字母词 **1,487**（800–1,500 内，lint 0 length WARN）；首段 **57 词**（40–60）。
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 9 / H3 6，无跳级。
- 非文字元素：原创 SVG `public/images/net-database-wrong-info-guide-flow.svg`（900×780，英文，`<title>`/`<desc>`，0 CJK，XML 通过，11,846 bytes）+ 1 张 10 行数据表（Date / Thread / What the player saw / Status，带来源标记）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`doppelganger-guide` / `all-doppelgangers-list` / `new-customers-guide` / `anomaly-lens-guide` / `characters-guide` / `beginner-guide`
- 正文站内链接 8 条：`doppelganger-guide`、`all-doppelgangers-list`、`anomaly-lens-guide`、`calendar-killer-guide`、`new-customers-guide`、`beginner-guide`、`driver-flamez-guide`（均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 14 条 = Official 6 + Community 7 + Editorial 1）

- **Official ×6**：Steam 讨论 `In german language some birthdays are wrongs.`（hermionekw, developer badge, 2026-07-27）；`Incorrect information on Linda Carver`（hermionekw, developer badge, 2026-08-03）；`judy says the wrong birthday`（beef, developer badge, 2025-10-01, demo-era）；Steam News API 39 条全量扫描；Steam 公告 `MAJOR UPDATE 1.2`；Steam 商店页 appdetails（2026-12-28 抓取）。
- **Community ×7**：Steam 讨论 `Linda Carver deceased?`（12-26）、`Character bug in endless mode`（10-05）、`Yvonne's birthday == not in Spring`（9-03）、`I have a complaint about a human ...`（7-27，12 回复）、`Possible mistake with a human's information?`（7-27）、`Teacher driver note oversight`（7-23）、`[Bug] inaccurate information for a driver with a report card`（12-19）。
- **Editorial ×1**：triage 流程、对照表、stack-clue 规则、FAQ 综合。
- **引文核对**：正文 44 处带引号片段对 12-28 抓取的线程 HTML / News API JSON / appdetails JSON / 既有已溯源页逐条比对；除标题类引号与句间拼接外全部逐字命中（见 QA 记录）。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 静态检查（inline） | 内联 python | ✅ title 57 / desc 156 / H1 1 / related 块状 / 首段 57 词 / 词数 1,487 / H2 9 H3 6 无跳级 / 表格 10 行 / 内链 8 条均存在 |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（1 篇（本次改动）） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 71（均存量，新页无条目） |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（104/104 static pages，`/guides/net-database-wrong-info-guide` 已生成） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（08:26–08:27 本地时间，新部署 `https://shiftatmidnightwiki-hlrw602dj-zhaoq0103s-projects.vercel.app` → 生产 `shiftatmidnightwiki.vercel.app`）；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"` |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 81（均存量，新页无条目）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0；`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 216.198.79.67；`curl --resolve` | ✅ HTTP 200（82,121 bytes）；title = `Shift At Midnight NET Database Wrong Info: Humans Flagged · Shift At Midnight Wiki`；description 156 字符命中；H1=1；H2=9；H3=8（渲染含 FAQ 问答标题）；tables=1；tr=11；SVG 引用 2；广告容器 1 个（`container-b65f6a7ab0748041f49868e8975efb2c`）；`I scanned Francis Conroy` / `Thank you for reporting - if you can list` / `Linda isnt in the NET Database` / `the driver was legit` / `Many bug fixes and optimizations` / `Figure 1` 命中 |
| SVG 资源 | `curl --resolve ... /images/net-database-wrong-info-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 11,846 bytes，XML 可解析 |
| sitemap / `/guides` | curl | ✅ 99 条 `<loc>` 含新 slug；`/guides` 列出新页 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**：`shiftatmidnightwiki/content/guides/net-database-wrong-info-guide.md`（新）、`shiftatmidnightwiki/public/images/net-database-wrong-info-guide-flow.svg`（新，建议 `git add -f`）、`logs/expand-shiftatmidnightwiki-2026-12-28.md`、`logs/qa-expand-shiftatmidnightwiki-2026-12-28.md`、`logs/seo-fix-shiftatmidnightwiki.md`（脚本 `--report` 覆盖生成，日期 2026-12-28）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-shiftatmidnightwiki.md` ERROR 0 / WARN 81（均存量）。
- **网络限制**：Steam 讨论区可达（steamcommunity.com 104.83.197.9 经 --resolve）；`store.steampowered.com` 的 `/appreviews` 裸连/多 IP 均超时，负评 API 未取到；appdetails 与 News API 经 `--compressed` + `--resolve` 可达；Reddit 403/连接失败不可达。Steam 讨论区搜索页带 gzip 需 `--compressed` 才能解析（本轮首次遇到）。
- **官方/事实标注**：回复带上 Steam `commentthread_author_developer` 类的账号按 Official 计（hermionekw ×2、beef ×1）；Jake Kwalee 等无徽章账号不计官方。`Yvonne`、`Francis Conroy`、`Linda Carver` 为玩家帖自述的客户名，未在官方材料确认；1.2 是否修复 `[Unconfirmed]`。`$15 per human` 罚款来自站内 `calendar-killer-guide` 已引社区来源，标 `[Community]`。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
