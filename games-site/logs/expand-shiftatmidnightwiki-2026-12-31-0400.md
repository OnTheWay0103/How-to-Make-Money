# 扩充记录 — shiftatmidnightwiki（2026-12-31 04:00 轮）

> 任务编号：expand-shiftatmidnightwiki-2026-12-31-0400
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）
> 准入：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1472，状态=加码）

## 1. 所选问题

**「Shift At Midnight 抓到小偷之后卡住 / 抓完后小偷说没有东西、对话打不开：catch-cutscene 连点锁界面、追小偷时对话没有选项、小偷说没东西后打就跑」**

- 玩家侧（2026-07-25，Bugs，`List of bugs (PC)`，egg (real)）："When you catch a thief, if you button mash while the catch cutscene plays, you can sometimes get locked in the interface, and the NPC will stand there doing nothing and become uninteractable for the rest of the shift."；`SarahM`（developer 徽章，profile /id/sarahmkwalee）26 Jul 2026 2:44 am PST 回复 "Thank you so much for taking the time to log these issues! They have been passed onto the QA team to look into."
- 玩家侧（2026-07-26，Bugs，`Thief dialogue interface issue`，Tosha）："While chasing a thief, the dialogue interface opened and stayed on the screen without an opportunity to make a choice..."；"After a while I was able to fix the issue by opening and closing the dialogue history by pressing \"T\", made a choice to let him go and the interface hid."；hermionekw（developer 徽章）27 Jul 2026 5:28 am PST 回复 "Thank you for reporting! I have logged this for the team to investigate"。
- 玩家侧（2026-07-26，Bugs，`Severe lag/bugs while playing two-player, especially when reaching Night 12`，Toby_Tired）："If one player talks to a thief while the other talks to a customer at the same time, the thief's dialogue options become glitched."；hermionekw [developer] 回复 "Thank you for reporting these bugs! I have logged them to be checked"。
- 玩家侧（2026-07-23，Bugs，`screen keeps becoming uninteractable-unplayable`，Betelgeuse）：thief 对话与顾客对话同时触发 → "froze my screen and both people so my co-op person couldn't dismiss them and I have to restart entirely"；Jake Kwalee（publisher staff，无 developer 徽章）回复 "ty for the report weve had it a few times! the extra info is allways handy tyvm"。
- 玩家侧（2026-12-20，General，`Thieves`，Happy-Quokka）："What are you supposed to do when caught thieves say they don't have anything? I can't talk to them again, and if I hit them they just run away limping. Am I supposed to just kill them or something?"；唯一回复（inventordude）："you have to kill them and get +$10 of cash in the game"。
- 玩家侧（2026-07-23，General，`Stealing`，Mario Ad Noman）："Do we tell them \"You may leave\" or \"Give items back\" There are no question marks or anything so it feels odd whats the option for \"GIVE ME BACK WHAT YOU STOLE\""；回复："if they don't give the items back, kill them and the game doesn't punish you for it..." / "Treat thieves the same you would a doppleganger..."。
- 官方侧：`MAJOR UPDATE 1.2`（12-15）列 "1 New Thief"（正文唯一 thief 字样）；Steam News hub 37 个事件全量扫描只有这 1 处 thief；商店页文本无 thief 规则；更新 1.2 只说 "Many bug fixes and optimizations"；置顶帖（hermionekw）指明 Bugs 子版为官方报 bug 入口。
- 与站内共存：`thieves-shoplifters-guide`（11-19）讲「小偷是什么 / 两个对话选项 / 杀小偷是否被罚 / 在哪抓 / 合作对话冻结」；`stuck-in-dialogue-guide`（12-22）已在来源中引了 `Thief dialogue interface issue` 的 T 键 workaround，但**没有** catch-cutscene 连点锁、没有「抓完说没东西 / 打就跑」、也没有 `List of bugs (PC)` 里的按钮连点锁；`traps-disappearing`、`coop-items-disappearing` 等均未覆盖。本轮新页聚焦「抓完之后卡住」的四种形态 + 官方记录，回链旧页。
- 搜索侧：GSC 窗口 12-01→12-28 无专门的「thief stuck」词；`shift at midnight thieves`（17 曝光，位置 3.2）/ `how to catch thieves in shift at midnight game`（10 曝光，位置 8.6）指向已有 thieves 页；本轮选题依据为**玩家侧新鲜 / 官方有 developer 徽章回应**而非 GSC 曝光。

## 2. 新页

- 文件：`shiftatmidnightwiki/content/guides/thief-stuck-after-catching-guide.md`
- title（59 字符）：`Shift At Midnight Thief Stuck After Catching: Dialogue Lock`
- description（148 字符）：`Caught a thief in Shift At Midnight and got stuck? The catch-cutscene lock, the thief dialogue with no buttons, and the limp-run thief: dated fixes.`
- 字数（lint 口径）：**1,500**；首段 **52 词**（40–60）
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 9 / H3 4（FAQ 4 问）
- 非文字元素：原创 SVG `public/images/thief-stuck-after-catching-guide-flow.svg`（900×880，英文，`<title>`/`<desc>`，XML 通过，11,366 bytes，0 CJK）+ 2 张数据表（日期报告表 6 数据行 Date / Forum / Thread / Player / What was posted / Outcome；官方记录表 6 数据行 Question / What the record says / Confidence）
- related（块状数组 6 个，均存在）：`thieves-shoplifters-guide` / `stuck-in-dialogue-guide` / `advanced-tactics` / `enemy-bestiary` / `bug-fixes-stuck-items-softlocks` / `coop-strategy-guide`
- 正文站内链接 7 个不同 slug：`save-system-and-cloud-guide`、`stuck-in-dialogue-guide`、`accessibility-options-guide`、`coop-strategy-guide`、`thieves-shoplifters-guide`、`boss-tactics`、`advanced-tactics`
- 未改任何既有页

## 3. 来源（frontmatter `sources` 12 条 = Official 8 + Community 3 + Editorial 1）

| 层级 | 标题 | URL | 日期 |
|---|---|---|---|
| Official | Steam discussion — `List of bugs (PC)`（Bugs；developer 徽章 SarahM 回复） | https://steamcommunity.com/app/3722330/discussions/1/581677784229815527/ | 07-25 发帖；07-26 回复；12-31 抓取 |
| Official | Steam discussion — `Thief dialogue interface issue`（Bugs；developer 徽章 hermionekw 回复） | https://steamcommunity.com/app/3722330/discussions/1/581677784229872579/ | 07-26 发帖；07-27 回复；12-31 抓取 |
| Official | Steam discussion — `Severe lag/bugs while playing two-player, especially when reaching Night 12`（developer 徽章 hermionekw 回复） | https://steamcommunity.com/app/3722330/discussions/1/581677784229860108/ | 07-26 发帖；07-27 回复；12-31 抓取 |
| Official | Steam discussion — `screen keeps becoming uninteractable-unplayable`（publisher staff Jake Kwalee 回复） | https://steamcommunity.com/app/3722330/discussions/1/581677493394813303/ | 07-23 发帖；07-24 回复；12-31 抓取 |
| Official | Steam discussion — pinned `PLEASE REPORT BUGS IN THE SUB FORUM`（developer 徽章 hermionekw） | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ | 07-22 发帖；12-31 抓取 |
| Official | Steam announcement — `MAJOR UPDATE 1.2` | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 12-15 发布；12-31 经 Steam News hub 重读 |
| Official | Steam News hub — 37 events scanned | https://store.steampowered.com/news/app/3722330 | 12-31 读取 |
| Official | Steam store page — app 3722330 | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 12-31 访问 |
| Community | Steam discussion — `Thieves`（General；OP + 1 reply） | https://steamcommunity.com/app/3722330/discussions/0/743820756921714596/ | 12-20 发帖；12-20 回复；12-31 抓取 |
| Community | Steam discussion — `Stealing`（General；两选项 + 2 回复） | https://steamcommunity.com/app/3722330/discussions/0/581677493394796899/ | 07-23 发帖；07-24 回复；12-31 抓取 |
| Community | 站内 `thieves-shoplifters-guide`（对照） | https://shiftatmidnightwiki.vercel.app/guides/thieves-shoplifters-guide | 11-19 发布；12-31 重读 |
| Editorial | 四形态分诊顺序 / 恢复表 / FAQ 综合 | https://shiftatmidnightwiki.vercel.app/guides/thief-stuck-after-catching-guide | 12-31 |

引文逐条核对 12-31 抓取的线程 HTML（`comments_raw` / 内嵌 JSON）与 news.json / store.html：正文 39 个双引号片段命中 36 个（3 个为 markdown 链接语法或站内 accessibility 页短语，非外部引文）。原帖拼写（`button mash`、`weve had it a few times!`、`doesnt` 等）照原文保留。

## 4. 验证结果

| 项 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1472，状态=加码） |
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（新页 1,500 词） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（无模板残留）；新 md / SVG 0 CJK |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0（109 个静态页，含 `/guides/thief-stuck-after-catching-guide`） |
| 本地渲染 | `.next/server/app/guides/thief-stuck-after-catching-guide.html` | H1=1 / H2=9 / H3=6 / table=2 / tr=14 / SVG 引用 2 / `container-` 2 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（新部署 `https://shiftatmidnightwiki-75cid2web-zhaoq0103s-projects.vercel.app`；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"` 04:18:59） |
| 线上验证（新页） | `curl -L --resolve shiftatmidnightwiki.vercel.app:443:216.198.79.67` | ✅ HTTP 200（82,486 bytes）；title 含新标题；desc 148 字符命中；H1=1；H2=9；table=2；tr=14；SVG 引用 2；`container-` 2；canonical 指向自身；引文命中（`button mash while the catch cutscene plays` / `opening and closing the dialogue history` / `run away limping` / `passed onto the QA team` / `I have logged them to be checked` / `Figure 1` / `Bottom Line`） |
| SVG 资源 | 同上 `/images/thief-stuck-after-catching-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 11,366 bytes，与本地文件 diff 一致 |
| sitemap / `/guides` | curl | ✅ `sitemap.xml` 104 条 `<loc>` 含新 slug；`/guides` 列出新页（HTTP 200） |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（均存量；新页 0 条 WARN） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0（通过 1，失败 0） |

## 5. 快速 QA（quick，仅新页）

- 虚构检测：所有游戏特有名词与引文（egg (real) / SarahM / hermionekw / Tosha / Toby_Tired / Betelgeuse / Happy-Quokka / Jake Kwalee / Mario Ad Noman / inventordude、`List of bugs (PC)`、`Thief dialogue interface issue`、`Thieves`、`Stealing`、`1 New Thief`、+$10、T 键）均出现在 12-31 抓取的 Steam 线程 / News hub / 商店页原文中；无编造。
- 一致性：与 `thieves-shoplifters-guide`（两个选项 / 杀不罚 / 合作重叠冻结）、`stuck-in-dialogue-guide`（T 键 workaround、Esc 无效）的结论一致，未矛盾；「+$10」与「杀小偷不罚」均标 `[Community]` / `[Unconfirmed]`，与旧页一致。
- 诚实标注：developer 回复、Jake Kwalee 为 publisher staff（无 developer 徽章）已区分；「1.2 未提 thief bug fix」基于 37 条 Steam News hub 事件扫描；「无开发者 fix 公告」基于线程与 news 扫描，均写明检查日期 31 December 2026。
- 模板残留：`check-site-residue` exit 0；无 CJK；无 TODO/FIXME；无 Hugo shortcode。
- 结论：**PASS**（无 ERROR、无虚构、无模板残留）。

## 6. 备注 / 需主 Agent 或人工处理

- **未提交**（按任务要求由协调者 commit）：`shiftatmidnightwiki/content/guides/thief-stuck-after-catching-guide.md`（新）、`shiftatmidnightwiki/public/images/thief-stuck-after-catching-guide-flow.svg`（新）、`logs/expand-shiftatmidnightwiki-2026-12-31-0400.md`（本文件）。
- **工具改动了工作区里其它文件，未提交**：`logs/deploy-log.jsonl`（部署脚本追加 1 行，同时含并行 agent 的 godzillameleewiki 行）、`logs/seo-fix-shiftatmidnightwiki.md`（`--report` 重写，内容与 HEAD 一致，git 无 diff）、`logs/whois-cache.json`（缓存抖动）。`logs/seo-fix-sephiriawiki.md` 也显示 modified 但属并行 agent，非本轮改动。
- **网络**：steamcommunity 本轮经 `--resolve 23.41.37.9` / `104.83.197.9` 可达（`23.203.76.5` 本轮超时）；store.steampowered.com 经 `23.207.194.103` 可达；`api.steampowered.com` 与讨论搜索页连续 429/超时未取到（News 改读 `store.steampowered.com/news/app/3722330` 得到 37 个事件）；Steam 评测 API 返回 HTML 非 JSON 未用；Reddit 未重试。
- **抓取原件**：`/tmp/shift-20261231/`（仓库外临时目录，未删）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页；未 commit / push。
