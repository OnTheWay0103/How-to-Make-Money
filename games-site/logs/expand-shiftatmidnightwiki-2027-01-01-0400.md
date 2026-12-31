# 扩充记录 — shiftatmidnightwiki（2027-01-01 04:00 轮）

> 任务编号：expand-shiftatmidnightwiki-2027-01-01-0400
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）
> 准入：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1484，状态=加码）

## 1. 选题依据（两条路径都跑）

2027-01-01 抓取 Steam 讨论区 General / Bugs / Feedback 三个分版 fp1–fp3 列表（各 15 条/页，共 135 个主题），逐个解析 12 月活跃帖正文与全部回复；Steam 讨论搜索（`/discussions/search/?q=`，经 `--resolve 104.83.197.9`）本轮可用，跑了 "can't interact" / "blood moon" / "interaction bug" / "paper stuck" / "robber bear trap" 等查询；Steam News hub 重读（37 条全量，`store.steampowered.com` 经 `23.193.225.9` 可达，News API 连续超时未用）；Steam 商店页与 appdetails 重读；本机 Reddit 未重试（前日 403）：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `suddenly cant interact with some items like traps and boards`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/743820496266693982/ | 12-17 发帖；01-01 抓取 | Gripper Broth（17 Dec 2026 5:27:02 pm PST）：`has a blood moon night and left some stuff out and about, boards and traps. I randomly stopped being able to interact with most of it. weird glitch, maybe to do with item numbers? my stores deco value is in the 400s and ai have around 15-20 traps and weapons`；0 回复 |
| Steam 讨论 — `suddenly cant interact with some items like traps and boards and stocking boxes`（Bugs，同人同文） | Community | https://steamcommunity.com/app/3722330/discussions/1/743820496266694027/ | 12-17 发帖；01-01 抓取 | 同一账号 Gripper Broth 同文 5:27:47 pm PST 发到 Bugs 版；0 回复 |
| Steam 讨论 — `Interaction Bug`（Bugs；hermionekw [developer] 回复） | Official | https://steamcommunity.com/app/3722330/discussions/1/581678128090541337/ | 07-31 发帖；08-03 回复；09-04 另回复；01-01 抓取 | ryuu（31 Jul 2026 9:51:04 am PST）：`I play on PC and began playing the game with a friend, I was hosting. It was alright through the first two or three customers but then when trying to restock/interact with anything it would keep my camera/my character frozen in the interaction state, unable to press esc or move my camera. The only solution was for my friend downing me so I can get back up(but it didn't help for when I questioned customers).`；hermionekw（带 developer 徽章，08-03 3:50:03 am PST）：`Thank you for reporting, this is an issue we are aware of and are working on!`；09-04 玩家回复：`i got into a bug where you cant pick any items up and you cant interact with them everything goes right trough and its like its not physically there this happened in solo story after rejoining a save` |
| Steam 讨论 — `I can't interact with anything`（Bugs；hermionekw [developer] 回复） | Official | https://steamcommunity.com/app/3722330/discussions/1/581678128090505920/ | 07-30 发帖；07-31 回复；01-01 抓取 | Slushified Milk（30 Jul 2026 11:10:39 pm PST）：`Whenever i'm playing with a friend i qukckly lose the ability to interact with anything, and they see me stuck in place.`；hermionekw [developer]（07-31 4:12:17 am PST）：`Thank you for reporting - are you able to move? Or not able to interact with anything but the last thing you interacted with?`；OP 回（07-31 6:23:58 pm PST）：`So, I'm able to move, but I can't interact with anything. But on my friend's screen, I'm running in place.` |
| Steam 讨论 — `Robber Bug`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/743820933935164544/ | 12-24 发帖；01-01 抓取 | DarkTechObserver（24 Dec 2026 7:46:07 am PST）：`If you plant a bear trap at the rear door to the restroom during the first Blood Rain, the robber dies when he spawns in at the main door. But then when you approach the counter, the interaction still partly triggers, locking POV in whatever direction you were facing when you approached the counter. Windows, Steam`；0 回复 |
| Steam 讨论搜索 `can't interact` | Community | https://steamcommunity.com/app/3722330/discussions/search/?q=can%27t+interact | 01-01 搜索 | 返回上面两条 Gripper Broth 帖 + 旧帖 `I can't interact with anything` / `Interaction Bug` / `Interaction Bug in multiplayer` / `Slot 3 bugging out` —— 说明「陷阱/木板交互失效」是反复出现的主题，非单帖 |
| Steam 公告 `6 PLAYER LOBBIES + FIXES`（day-one patch） | Official | https://steamcommunity.com/games/3722330/announcements/detail/1839041357027013 | 07-23 发布；01-01 经 News hub 重读 | `Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.` —— 只讲 crash 后光标/按钮，不提 trap/board/item |
| Steam News hub — 37 条全量扫描 | Official | https://store.steampowered.com/news/app/3722330 | 01-01 读取（37 条） | 扫 `interact` / `trap` / `blood moon` / `blood rain` / `softlock` / `item`：`interact` 仅 1 处（07-23 day-one patch 的 crash 行）；无任何 trap、board、item 交互 bug 修复条目；`MAJOR UPDATE 1.2`（12-15）只有 `Many bug fixes and optimizations`；最新 `STEAM AWARDS FINALIST`（12-17） |
| Steam 商店页（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 01-01 抓取 | `Board Up, Lay Traps and Hide`；`interrogate each customer`；`examine their ID`；无交互规则/键位/陷阱 bug 说明 |
| Steam appdetails | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 01-01 抓取 | `Shift At Midnight` / `Bun Muen` / `Kwalee`；short_description 同一措辞 |
| GSC 查询（`logs/gsc-raw.json`，窗口 12-02→12-29） | 站内数据 | — | 01-01 读取 | `shift at midnight cant pick up items`（7 曝光，位置 1.9）、`shift at midnight glitches`（10 曝光，位置 13.1）、`shift at midnight box empty bug`（5 曝光，位置 2.6）、`won’t let me pick up`（1）、`there is no items`（1）、`robber`（1 曝光，位置 1）、`shift at midnight blood moon`（2）、`blood moon`（1）—— 无专门的 「traps can't interact」 查询；本轮选题依据为**玩家侧新鲜（12-17）+ developer 徽章承认 + 站内缺口**，GSC 只有邻近词 |
| 讨论区其它 12 月帖 | Community | https://steamcommunity.com/app/3722330/discussions/0/ · /1/ · /2/ | 01-01 抓取 | 逐条核对后未选：`9 night bug`（12-22，1 条 0 回复，读 paper 卡住——单帖无官方，太薄）、`Lost game data since last updates`（12-18，1 条 0 回复）、`Game doesnt Autosave` / `Endless mode resuming saves items disappear`（12-28，`save-*` 页已覆盖）、`Vanishing dropped items`（12-27 2 回复，`coop-items-disappearing-guide` 已写）、`Robber Bug` 已并入本页、`Linda Carver deceased?`（`net-database-wrong-info-guide` 已写）、`[Bug] inaccurate information for a driver with a report card`（回复解释为 "She's talking about her kid"，不是 bug）、`[Bug] Gambling`（吐槽帖）、`mic issues` / `GPU crashes` / `Side Pistol` / `Polish language` 均有专页或太薄 |

**所选问题（满足高频/具体/缺口）**：**「Shift At Midnight 陷阱、木板、散落物品突然交互不了（can't interact with items / traps）」**
- 12-17 玩家报告：Blood Moon 夜后留下的 boards 和 traps「randomly stopped being able to interact with most of it」，猜测与 item numbers / 装饰值 400s / 15–20 个陷阱武器有关；同文发到 General 与 Bugs 两个版。
- 7 月两帖（07-30 / 07-31）有 **hermionekw [developer]** 回复：`this is an issue we are aware of and are working on!`，并追问细节 —— 官方（developer 徽章）承认交互 bug 存在；4 Sep 回复描述 rejoin 后「items go right trough」。
- 搜索面显示同类交互失效帖反复出现（`can't interact` 搜索 10 条）。
- 官方 37 条公告全量无 trap/board/item 交互修复条目；最近公告 12-15 `MAJOR UPDATE 1.2` 仅 `Many bug fixes and optimizations`。
- **与站内既有 99 篇查重**：`grep -il "traps and boards\|boards and traps\|item numbers"` 仅命中 `endings-guide` / `final-chase-too-hard-guide`（均为供应来源句，非本节内容）；`grep -il "I can't interact with anything\|Slushified\|ryuu"` 0 命中；`running in place` 0 命中；`interaction state` 仅 `night-10-bucket-stuck-guide` 的桶交互一表行。 `bug-fixes-stuck-items-softlocks` 讲**晚期（Night 7–8 后）拾取失效**、`forest-limbs-stuck-guide` 讲**森林肢体**、`restocking-stuck-guide` 讲**补货卡死**、`stuck-escape-menu-mouse-cursor-guide` 讲**菜单/光标**、`night-10-bucket-stuck-guide` 讲**桶** —— 均未从「Blood Moon 后陷阱/木板/散落物品交互失效」这个角度写。本页在「Which page fits your failure」一节给明确分流，与旧页分工清晰。

## 2. 新页

- 文件：`shiftatmidnightwiki/content/guides/cant-interact-with-items-traps-guide.md`
- title（59 字符）：`Shift At Midnight Can't Interact With Traps or Items: Fixes`
- description（159 字符）：`Items, traps and boards stop highlighting in Shift At Midnight. Dated Steam reports, the developer reply, what to try first, and whether any patch names a fix.`
- 字数（lint 口径）：**1,249**（800–1,600）；自然词 ~1,296（≥1,200）；首段 **55 词**（40–60，直接给答案）
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 7 / H3 6（线上渲染 = 4 FAQ + Related Guides + Verification）
- 非文字元素：原创 SVG `public/images/cant-interact-with-items-traps-guide-flow.svg`（900×820，英文，`<title>`/`<desc>`，xmllint 通过，11,168 bytes，0 CJK，文本不溢出框体）+ 1 张数据表（5 数据行 + 表头，共 7 行：Report / What the player described / Trigger they named / Supported by）
- related（块状数组 6 个，均存在）：`bug-fixes-stuck-items-softlocks` / `forest-limbs-stuck-guide` / `restocking-stuck-guide` / `stuck-escape-menu-mouse-cursor-guide` / `night-10-bucket-stuck-guide` / `thief-stuck-after-catching-guide`
- 正文站内链接 6 个不同 slug：`save-system-and-cloud-guide`、`bug-fixes-stuck-items-softlocks`、`forest-limbs-stuck-guide`、`restocking-stuck-guide`、`stuck-escape-menu-mouse-cursor-guide`、`night-10-bucket-stuck-guide`
- 未改任何既有页

## 3. 来源（frontmatter `sources` 10 条 = Official 5 + Community 4 + Editorial 1）

| 层级 | 标题 | URL | 日期 |
|---|---|---|---|
| Official | Steam discussion — `Interaction Bug`（Bugs；hermionekw [developer] 回复） | https://steamcommunity.com/app/3722330/discussions/1/581678128090541337/ | 07-31 发帖；08-03 回复；09-04 另回复；01-01 抓取 |
| Official | Steam discussion — `I can't interact with anything`（Bugs；hermionekw [developer] 回复） | https://steamcommunity.com/app/3722330/discussions/1/581678128090505920/ | 07-30 发帖；07-31 回复；01-01 抓取 |
| Official | Steam announcement — `6 PLAYER LOBBIES + FIXES`（day-one patch） | https://steamcommunity.com/games/3722330/announcements/detail/1839041357027013 | 07-23 发布；01-01 重读 |
| Official | Steam News hub — 37 events scanned | https://store.steampowered.com/news/app/3722330 | 01-01 读取 |
| Official | Steam store page — app 3722330 | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 01-01 访问 |
| Community | Steam discussion — `suddenly cant interact with some items like traps and boards`（General） | https://steamcommunity.com/app/3722330/discussions/0/743820496266693982/ | 12-17 发帖；01-01 抓取 |
| Community | Steam discussion — `suddenly cant interact with some items like traps and boards and stocking boxes`（Bugs；同人同文） | https://steamcommunity.com/app/3722330/discussions/1/743820496266694027/ | 12-17 发帖；01-01 抓取 |
| Community | Steam discussion — `Robber Bug`（Bugs） | https://steamcommunity.com/app/3722330/discussions/1/743820933935164544/ | 12-24 发帖；01-01 抓取 |
| Community | Steam Discussions search — `can't interact` | https://steamcommunity.com/app/3722330/discussions/search/?q=can%27t+interact | 01-01 搜索 |
| Editorial | 分诊顺序 / 尝试清单 / FAQ 综合 | https://shiftatmidnightwiki.vercel.app/guides/cant-interact-with-items-traps-guide | 01-01 |

引文逐条核对 01-01 抓取的线程 HTML（`comments_raw` / OP content）与 news hub / store.html：正文 20 处双引号片段 **20/20 命中**（两处初稿转写错误已改回原文：`goes right trough` 保留原拼写、`"aware of and are working on"` 改为原句片段）。developer 徽章已用 `commentthread_author_developer` 类确认（hermionekw 两帖均带）。

## 4. 验证结果

| 项 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1484，状态=加码） |
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，全部通过（新页 1,249 词） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（无模板残留）；新 md / SVG 0 CJK |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（110 个静态页，含 `/guides/cant-interact-with-items-traps-guide`） |
| 本地渲染 | `.next/server/app/guides/cant-interact-with-items-traps-guide.html` | H1=1 / H2=7 / H3=6 / table=1 / tr=6 / SVG 引用 2 |
| 本地 SEO | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 70；新页 0 条 WARN |
| 本地广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0（通过 1，失败 0） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（首次 `Not authorized`，脚本自动 `vercel whoami` 刷新后重试成功；新部署 `https://shiftatmidnightwiki-676j46avy-zhaoq0103s-projects.vercel.app`；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"` 04:10:28） |
| 线上验证（新页） | `curl --resolve shiftatmidnightwiki.vercel.app:443:216.198.79.195` | ✅ HTTP 200（72,180 bytes）；title 含新标题；desc 159 字符；H1=1；H2=7；H3=6；table=1；tr=6；SVG 引用 2；`id="container-"` = 1；canonical 自指；引文命中（`I randomly stopped being able to interact with most of it` / `we are aware of and are working on` / `running in place` / `Figure 1` / `Bottom Line`） |
| SVG 资源 | 同上 `/images/cant-interact-with-items-traps-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 11,168 bytes，与本地文件 diff 一致 |
| sitemap / `/guides` | curl | ✅ `sitemap.xml` 105 条 `<loc>` 含新 slug；`/guides` 列出新页（HTTP 200） |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（均存量；新页 0 条 WARN） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0（通过 1，失败 0） |

## 5. 快速 QA（quick，仅新页）

- 见 `logs/qa-shiftatmidnightwiki-quick.md`：**PASS**，0 🔴 阻断、0 新增 🟡 警告。
- 虚构检测：全部人名、引文、日期、标题（Gripper Broth / ryuu / Slushified Milk / DarkTechObserver / hermionekw、`suddenly cant interact…`、`Interaction Bug`、`I can't interact with anything`、`Robber Bug`、`6 PLAYER LOBBIES + FIXES`）均出现在 01-01 抓取的 Steam 原文；无编造。
- 诚实标注：玩家猜测（item numbers / deco value 400s）标 `[Unconfirmed]`；官方确认仅限 developer 徽章回复与公告原文，带 `[Official]`。

## 6. 备注 / 需主 Agent 或人工处理

- **未提交**（由主 Agent 统一 commit）：`shiftatmidnightwiki/content/guides/cant-interact-with-items-traps-guide.md`（新）、`shiftatmidnightwiki/public/images/cant-interact-with-items-traps-guide-flow.svg`（新）、`logs/expand-shiftatmidnightwiki-2027-01-01-0400.md`（本文件）、`logs/qa-shiftatmidnightwiki-quick.md`（新）。
- **注意**：`public/images/*.svg` 受 `~/.gitignore_global` 的 `Public/` 规则影响，commit 时须 `git add -f shiftatmidnightwiki/public/images/cant-interact-with-items-traps-guide-flow.svg`（Profile「MUST 新增 public/ 下任何资源后用 git add -f 强制暂存」）。
- **工具改动了工作区里其它文件，未提交**：`logs/deploy-log.jsonl`（部署脚本追加 1 行 `shiftatmidnightwiki` 04:10:28，同文件另有并行 agent 的 cpm2wiki 行）、`logs/seo-fix-shiftatmidnightwiki.md`（`--report` 重写，WARN 80 与上一轮一致，新页 0 命中）、`logs/whois-cache.json` 等缓存抖动。
- **网络**：steamcommunity 本轮经 `--resolve 104.83.197.9` 可达（`23.41.37.9`、`23.203.76.5` 超时）；`store.steampowered.com` 经 `23.193.225.9` / `23.207.194.103` 可达（`news` hub 经 `23.193.225.9` 取到）；`api.steampowered.com` News API 超时，改用 Steam News hub 页面内嵌 37 条全量数据；Steam 讨论搜索本轮可用（需 Referer 头）；Reddit 未重试。
- **抓取原件**：`/tmp/shift-20270101/`（仓库外临时目录，未删）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/daily-scan-*`；未改任何既有攻略页；未 commit / push。
