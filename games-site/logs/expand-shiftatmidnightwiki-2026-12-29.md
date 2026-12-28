# 扩充记录 — shiftatmidnightwiki（2026-12-29）

> 任务编号：EXPAND-2026-12-29-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1421，状态=加码）。

## 1. 选题依据（两条路径都跑）

2026-12-29 抓取 Steam 讨论区 General 分版 fp1–fp10（15 条/页，共 150 帖）、Bugs 分版 fp1–fp6（90 帖）、Feedback 分版 fp1–fp5（66 帖）的列表，并抓了 30+ 个 12 月活跃帖与相关帖正文及全部回复；Steam 讨论搜索（restocking / pay again / lost save / refund / gamepass / xbox / crossplay / mouse / aim / paper 等）在限流前抓到部分结果；Steam News API（39 条全量）；`store.steampowered.com` appdetails 本轮多 IP 尝试均超时（未取到，沿用站内 12-28 已溯源记录）：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `In german language some birthdays are wrongs.`（Bugs） | Official（开发者徽章回复）+ Community | https://steamcommunity.com/app/3722330/discussions/1/581677784229859506/ | 7-26 发帖；7-27 hermionekw [developer] 回复；12-29 抓取 | Ratatosk18：`There was this priest that said his birthday was on the 21.06. The database said his birthday was on the 22.06.So we killed him, the game said that he was a human after the shift.`；hermionekw [developer]：`Thank you for reporting - if you can list any other differences you notice we would appreciate it!` |
| Steam 讨论 — `German Translations has issues`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/564797030489271150/ | 10-19 发帖；12-29 抓取 | Tigragames：`Hey, the game has a wrong translation with the character Isaac he sais in german hes 21 but in english he sais 22`；`the group of friend are all german and just oone of us plays the game in german translation the rest plays it in english`；`mislead to killing inocent humans`；0 回复 |
| Steam 讨论 — `The translation is really bad...`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/564797030489141024/ | 10-18 发帖；12-29 抓取 | HardLimiter：`Like a left blinded guy said in my language "I cant see on the left eye" but at the end of the day, he should say "I am not blind".`；`For my friend, who plays in english, he said the correct sentence, that hes not blind.`；`Its not the first time, that this happened`；0 回复；未点名语种 |
| Steam 讨论 — `Polish language`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/743820933935094589/ | 12-23 发帖；12-29 抓取 | BOT obsranejaja27：`Any chance to translate game?`；0 回复 |
| Steam 公告 `UPDATED DEMO THIS STEAM NEXT FEST` | Official | https://store.steampowered.com/news/app/3722330/view/1825093633195298 | 2026-02-23 发布；12-29 经 News API 读 | `Multi-Language Support: The Shift At Midnight demo is now fully localized and playable in the following languages: English, Traditional Chinese, Simplified Chinese, Spanish, Russian, Japanese, German, French, and Brazilian Portuguese.` |
| Steam 公告 `15 CUSTOMERS + BUG FIXES` | Official | https://store.steampowered.com/news/app/3722330/view/1841579228665914 | 2026-08-20 发布；12-29 经 News API 读 | `Fixed certain UI and world issues in other languages`（紧邻 `Fixed issue with some start-of-shift notes not being randomized` 与 `Lots of various bug fixes and crash fixes`） |
| Steam News API — 39 条全量 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 12-29 读取 | 39 条全量扫描 `translat` / `other language` / `locali` → 只命中上述 2 条；最新条目 `STEAM AWARDS FINALIST`（12-17）；最新玩法公告 `MAJOR UPDATE 1.2`（12-15）只有 `Many bug fixes and optimizations` + Discord 报 bug 请求；无后续语种修复条目 |
| Steam 讨论 — `PLEASE REPORT BUGS IN THE SUB FORUM`（developer hermionekw） | Official | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ | 7-22 发帖；12-29 抓取 | 开发者徽章账号把 bug 报告指向 Bugs 子版（discussions/1）；本主题 7-26 的帖子即在 Bugs 子版 |
| Steam 商店页 appdetails | — | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 12-29 尝试（104.83.198.104 / 23.207.194.103 等均超时，未取到） | 沿用站内 `net-database-wrong-info-guide` 2026-12-28 抓取的描述句 `some customers "are not human and are in fact doppelgangers"`，来源条目注明 12-28 抓取 |
| 讨论区其它 12 月帖 & 本地抓取页 | Community | https://steamcommunity.com/app/3722330/discussions/0/ · /1/ · /2/ | 12-29 抓取 | 逐条核对后未选：restocking（`restocking-stuck-guide` 已写，且 12-29 03:12 maintenance 轮已更新 `customer-stuck-duplicate-guide`）、save/cloud（`save-not-syncing-steam-cloud-guide` 已写，含 12-18 “Lost game data since last updates”）、stutter/fps（`frame-drops-slow-items-fps-guide` 等已写）、GPU crash（`gpu-crash-pc-restart-guide` 已写）、mic（`mic-stops-working-mid-game-guide` 已写）、il2cpp（`failed-to-load-il2cpp-launch-error-guide` 已写）、crossplay/xbox（`multiplayer-faq-guide` 已写）、demo 误标（仅 1 条）、单侧耳机枪声（仅 1 条）、Night 9 读纸卡住（1 条 0 回复）、残局 platforming（`final-chase-too-hard-guide` 已写） |
| 本机 Reddit | — | old.reddit.com / www.reddit.com | 12-29 | 昨日 403 / 不可达，未重试，无 Reddit 来源 |

**所选问题（满足高频/具体/缺口）**：**「Shift At Midnight 非英语客户端的翻译错误：德语生日/年龄不一致、另一语言的错误台词导致误杀人类」**
- 3 条独立 bug 帖 + 1 条语种请求，跨 2 个语种（德语 + 帖主自称的 “my language”），时间 2026-07-26 → 2026-12-23；其中 7-26 帖子得到 hermionekw（Steam developer badge）回复；官方 39 条公告全量扫描只有 1 条语种修复行（8-20）；官方 2-23 demo 公告给出 9 个本地化语种清单。
- 与站内既有 91 篇全部不重复：`grep -il "translation|german|localiz"` 站内无任何专门页（只有 `controller-support-steam-deck-guide` 的 “Input translation” 一处无关用词）；`net-database-wrong-info-guide` 引用了同一 7-26 帖子但定位不同（记的是 NET Database 自身记录错误；本页明确写明「同一线程、用英文版判定属于哪类问题」并把两者的区别写成独立一节）。`Isaac`、`HardLimiter`、`Tigragames` 全站 0 命中。
- 另：`expansion-targets --verify` 通过；昨日 12-28 刚写 `net-database-wrong-info-guide`，今日 03:12 maintenance 轮刚改过 `customer-stuck-duplicate-guide` / `faq-content` 等 5 页 title，本页与它们主题无重叠。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/translation-errors-wrong-clues-guide.md`
- title（58 字符）：`Shift At Midnight Translation Bug: Wrong Clues In Dialogue`
- description（157 字符）：`Shift At Midnight translation errors can change doppelganger clues: a German birthday mismatch, Isaac's age and a wrong line in another language. What helps.`
- 字数：lint 口径字母词 **1,492**（800–1,500 内，lint 0 length WARN）；首段 **51 词**（40–60）。
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 9 / H3 7，无跳级。
- 非文字元素：原创 SVG `public/images/translation-errors-wrong-clues-guide-flow.svg`（900×780，英文，`<title>`/`<desc>`，0 CJK，XML 通过，11,578 bytes）+ 1 张 6 行数据表（Date / Thread / Language / What the player reported / Status，带来源标记）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`net-database-wrong-info-guide` / `doppelganger-guide` / `anomaly-lens-guide` / `new-customers-guide` / `characters-guide` / `faq-content`
- 正文站内链接 8 条（6 个不同 slug）：`net-database-wrong-info-guide` ×3、`doppelganger-guide`、`anomaly-lens-guide`、`new-customers-guide`、`characters-guide`、`faq-content`（均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 9 条 = Official 5 + Community 3 + Editorial 1）

- **Official ×5**：Steam 讨论 `In german language some birthdays are wrongs.`（hermionekw, developer badge, 2026-07-27）；Steam 公告 `UPDATED DEMO THIS STEAM NEXT FEST`（2026-02-23，语种清单）；Steam 公告 `15 CUSTOMERS + BUG FIXES`（2026-08-20，`Fixed certain UI and world issues in other languages`）；Steam News API 39 条全量扫描（12-29）；Steam 讨论 `PLEASE REPORT BUGS IN THE SUB FORUM`（developer hermionekw）。
- **Community ×3**：Steam 讨论 `German Translations has issues`（10-19）、`The translation is really bad...`（10-18）、`Polish language`（12-23）。
- **Editorial ×1**：检查顺序、与英文版对照、别单凭一句译文开枪的规则、FAQ 综合。
- **引文核对**：正文 32 处带引号片段对 12-29 抓取的 4 个线程 HTML / News API JSON / 站内 12-28 已溯源 appdetails 行逐条比对，32/32 逐字命中；原帖拼写（`sais`、`oone`、`to detailed`、`inocent`）按原文保留。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 静态检查（inline） | 内联 node | ✅ title 58 / desc 157 / H1 1 / related 块状 / 首段 51 词 / 词数 1,492 / H2 9 H3 7 无跳级 / 表格 6 行 / 内链 8 条均存在 |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，`2 篇（本次改动）`，全部通过（含 12-29 maintenance 轮 updated 过今天的 1 篇存量页） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 70（均存量，新页无条目） |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（104/104 static pages，`/guides/translation-errors-wrong-clues-guide` 已生成；本地渲染 H1=1、table=1、tr=7、SVG×2、container- ×2） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（04:18 本地时间，新部署 `https://shiftatmidnightwiki-snn1d1et6-zhaoq0103s-projects.vercel.app` → 生产 `shiftatmidnightwiki.vercel.app`）；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"` |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（均存量，新页无条目）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0；`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.3；`curl --resolve` | ✅ HTTP 200（18,321 bytes）；title = `Shift At Midnight Translation Bug: Wrong Clues In Dialogue · Shift At Midnight Wiki`；description meta 157 字符命中；H1=1；H2=9；H3=9（渲染含 FAQ 问答标题）；tables=1；tr=7；SVG 引用 2；广告容器 1 个（`container-b65f6a7ab0748041f49868e8975efb2c`）；`I cant see on the left eye` / `Fixed certain UI and world issues in other languages` / `Thank you for reporting - if you can list any other differences` / `German Translations has issues` / `15 CUSTOMERS + BUG FIXES` / `Figure 1` 命中；canonical 指向自身 |
| SVG 资源 | `curl --resolve ... /images/translation-errors-wrong-clues-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 11,578 bytes，XML 可解析 |
| sitemap / `/guides` | curl | ✅ 100 条 `<loc>` 含新 slug；`/guides` 列出新页 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**：`shiftatmidnightwiki/content/guides/translation-errors-wrong-clues-guide.md`（新）、`shiftatmidnightwiki/public/images/translation-errors-wrong-clues-guide-flow.svg`（新，建议 `git add -f`）、`logs/expand-shiftatmidnightwiki-2026-12-29.md`、`logs/qa-expand-shiftatmidnightwiki-2026-12-29.md`、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- `logs/seo-fix-shiftatmidnightwiki.md` 由脚本 `--report` 覆盖生成，内容与 HEAD 一致（git 无 diff），日期行仍是脚本的 UTC `2026-12-28`。
- **网络限制**：Steam 讨论列表/线程经 `--resolve steamcommunity.com:443:104.83.197.9` 可达；讨论搜索页在连续请求后会返回 429，本轮抓到部分结果后停手；`store.steampowered.com` appdetails 多 IP 均超时未取到（沿用站内 12-28 已溯源记录并在 sources 注明 12-28）；Reddit 未重试（昨日不可达）。
- **官方/事实标注**：`hermionekw` 带 Steam `commentthread_author_developer` 徽章按 Official 计；无徽章的 `Jake Kwalee` / 其他回复不计官方。`Isaac`、`priest` 是玩家帖子里的角色称呼，站内既有角色页未列此名，正文只引述原帖。8-20 语种修复是否覆盖 7-26 报告标 `[Unconfirmed]`。`The translation is really bad...` 的语种原文未点名，正文写 “another language”。
- **清理**：本轮抓取原件在 `/tmp/shift-20261229/`（仓库外临时抓取文件，未删）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`（本轮 built，不追加 skips）、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
