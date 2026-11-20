# EXPAND-2026-11-18-shiftatmidnightwiki — 交接记录

> 执行体：建站协调员（expand 模式）+ 玩家反馈分析师 + QA 审核员
> 日期：2026-11-18
> 状态：✅ 已部署、全部校验 exit 0、**未 commit**（主 Agent 统一提交）

## 1. 选题

- **新页 slug**：`restocking-stuck-guide`
- **路径**：`shiftatmidnightwiki/content/guides/restocking-stuck-guide.md`
- **标题**：Shift At Midnight Stuck Restocking Screen: What Works（53 字符）
- **搜索意图**：`shift at midnight stuck restocking` / `restocking screen` / `cant move while stocking` / `shelf stuck` / `cant exit restock`
- **为什么选它**：
  1. **高频且有跨度**：两条独立讨论帖（2026-07-22 起、2026-08-29 起）覆盖 7 月到 11 月，至少 10 个不同玩家报同一症状，最后两次报告（10-17、11-07）都在开发者已称「已知」之后。
  2. **具体可核验**：有可复现步骤（2026-09-10）、有明确症状（箱子显示 empty 但货架仍亮黄叹号 / 无法移动、ESC 失效）、有两条独立可用的联机绕过办法。不需要编造任何机制。
  3. **现有 51 篇未覆盖**：全站 grep `restock` 只命中「补货节奏/配额」类写法（resource-management、shop-rating、speedrun 等）与 accessibility 页的 4:3 UI 裁切，**没有任何页面写这个锁死**。`bug-fixes-stuck-items-softlocks` 覆盖「拾取失效、卡住顾客、终局实体、夜 10 水桶」，明确不含补货交互锁。
  4. **未碰昨日主题**：昨日为 accessibility；差评里已被现有页覆盖的重复/等待/剧情/难度低一律未选。

## 2. 真实玩家反馈证据

采集方式（2026-11-18 04:00–04:10 CST）：
- `store.steampowered.com` 与 `appreviews` API **全部 IP 超时不可达**（104.119.106.101 / 2.19.229.190 / 184.30.158.110 均试过；184.30.158.110 返回 302 后落到 age gate），**未使用评测 API 数据**。
- `steamcommunity.com` 可达（200），改从 `/app/3722330/reviews/` 列表页读公开评测，翻 5 页（约 50 条），grep `restock|shelf` **零命中**——评测面不支持该主题，仅作为「不是评测热点」的旁证，未写进正文。
- `api.steampowered.com` 的 `ISteamNews/GetNewsForApp` 可达（200，36 条公告）。
- 讨论区三个子版（General / Bugs / Feedback）各翻 3 页，共 135 个主题标题，按频次聚类后选定本题。
- Reddit 直连 **403**（`www.reddit.com/.../search.json` 实测），本轮**未使用任何 Reddit 内容，也未编造**。

| # | 日期 | 来源 / URL | 原文摘录（可核验） | 用途 |
|---|------|-----------|-------------------|------|
| 1 | 2026-07-22（帖起） | https://steamcommunity.com/app/3722330/discussions/1/581677493394710374/ | OP（Dafi）：“After my wife and I started the game and finishing the quick tutorial, while she was speaking with the next customer, I was stocking. Now I cannot move or do anything. ESC does not work.” | 形态一：软冻结 |
| 2 | 2026-07-22 | 同上，回复（Keaton） | “I encountered the same issue, get someone to kill you and revive you” | 最早的联机绕过 |
| 3 | 2026-07-23 | 同上，**开发者回复（hermionekw，带 Steam `commentthread_author_developer` 标记）** | “Thank you for reporting - I have logged this issue and we have had multiple reports so the dev is working on a fix :]” | 官方承认 #1 |
| 4 | 2026-10-17 | 同上，回复（huhndog） | “This is still an issue 3 months later” | 未修复证据 |
| 5 | 2026-10-21 | 同上，回复（Snake1k） | “Shoot the other player, it'll fix it (confirmed)” | 第二条独立绕过 |
| 6 | 2026-11-07 | 同上，回复（DogEyes） | “i just encountered it” | 最新仍复现 |
| 7 | 2026-08-29（帖起） | https://steamcommunity.com/app/3722330/discussions/1/581680955258912511/ | OP（Astro）：“Bug where you cannot escape the restocking screen” | 形态二：界面不释放 |
| 8 | 2026-09-05 / 09-06 / 09-12 | 同上，三条回复 | “stuck on restocking screen when a customer is attended at the counter” / “Same, happens to often” / “was stuck with this bug as well” | 频次（多人独立） |
| 9 | 2026-09-10 | 同上，回复（Fidoz） | 复现四步：“0. Have a box with sufficient stocking (I ended with 7 after restocking) 1. Interact with a shelf that needs restocking 2. Restock it fully 3. When shelf is fully restocked, the box shows 'empty' … but the shelf still has the yellow exclamation point above it” | 正文「如何复现」唯一依据 |
| 10 | 2026-09-17 | 同上，**开发者回复（hermionekw，同上 developer 标记）** | “This is a known issue that is being fixed, thanks for reporting guys” | 官方承认 #2 |
| 11 | 2026-10-02（旁证） | https://steamcommunity.com/app/3722330/discussions/1/581683835681614346/ | OP（Emmiz =DD）：“he randomly gets stuck and cant move or interact with anything … then it worked for him but everything bugged for me” | 仅作「联机客户端失输入」旁证，正文明确声明未提补货、不并入本 bug |
| 12 | 2026-11-18 读取 | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 36 条公告全量扫 `restock/shelf/shelves/stuck`：无一条 changelog 命名补货锁；最新 changelog 为 2026-09-01「30 NEW CUSTOMERS + MORE」，仅 “Lots of various bug fixes and crash fixes” | 支撑「无已发布修复」 |
| 13 | 2026-11-18 复核 | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 该 Bugs 版置顶帖作者 hermionekw 显示 `[developer]` 徽章，profile 76561198717462403，与 #3/#10 同一账号 | 证明两条回复确为官方 |

**开发者身份核验方法**：两条回复所在 comment 块含 `commentthread_author_link commentthread_author_developer`（Steam 官方开发者标记），且与置顶帖同一 profile ID，非「自称开发者」。

## 3. 页面规格

| 项 | 值 |
|---|---|
| 新增页数 | 1 |
| 文件 | `shiftatmidnightwiki/content/guides/restocking-stuck-guide.md` |
| 正文词数 | **1,499**（lint `countWords` 口径；落在本站 800–1,500 惯例区间上沿） |
| title | 53 字符（40–60 ✅） |
| description | 157 字符（140–160 ✅） |
| H1 | 1 个（✅，线上实测 `<h1>` 计数 = 1） |
| 首段 | 57 词（40–60 ✅） |
| 表格 | 2 个（报道时间线、联机绕过对照） |
| related | 块状数组 6 项：bug-fixes-stuck-items-softlocks / night-10-bucket-stuck-guide / save-system-and-cloud-guide / coop-strategy-guide / resource-management / solo-guide（**全部文件存在**） |
| sources | 7 条：Official 3（两条开发者回复 + News API 全量扫描）、Community 3（两条主帖 + 一条旁证帖）、Editorial 1 |
| 站内链接 | 3 个目标均存在：bug-fixes-stuck-items-softlocks、night-10-bucket-stuck-guide、save-system-and-cloud-guide |
| 图片 | 无，无 alt 缺口 |
| 编造 | 无。所有日期、引文、账号名、步骤均可在上表 URL 复核；「为何会锁」「最不破坏性的处理顺序」明确标 `[Editorial]`；Xbox 行为标 `[Unconfirmed]`；未出现价格/评分/版本号/Boss 名 |

## 4. 校验命令与 exit code

| 步骤 | 命令 | 结果 |
|---|---|---|
| Guide lint（本次改动） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | **exit 0**，0 ERROR / 0 WARN（最终态「全部通过 ✅」） |
| 部署 #1 | `./deploy-wiki-site.sh shiftatmidnightwiki` | 完成（日志 `status:"ok"`）；退出码未捕获 |
| 部署 #2（修正字数后） | 同上 | 完成（日志 `status:"ok"`）；退出码未捕获 |
| 部署 #3（取退出码） | 同上 | **exit 0**；`logs/deploy-log.jsonl` 追加 `{"ts":"2026-11-18T04:12:21+0800",...,"status":"ok"}`；脚本提示 `vercel inspect` 3 次取不到 alias（既有已知问题），故按内容级验证判定 |
| 部署 #4（加第二张表后） | 同上 | **exit 0**；日志 `{"ts":"2026-11-18T04:14:02+0800",...,"status":"ok"}` |
| 部署 #5（压到 1,499 词后，**最终线上版本**） | 同上 | **exit 0**；日志 `{"ts":"2026-11-18T04:15:38+0800",...,"status":"ok"}` |
| SEO live（最终部署后） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | **exit 0**，ERROR 0 / WARN 87（全部为存量页 title/description 长度、字数、静态页 canonical 等已知不处理项，新页未出现在任何 WARN 中） |
| 广告位 live（最终部署后） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | **exit 0**，1 站通过 / 0 失败 |
| 线上页面（最终） | `dig +short @1.1.1.1` → `216.198.79.3` / `64.29.17.3`；`curl --resolve … /guides/restocking-stuck-guide` | 两个 IP 均 **HTTP 200**，74,750 bytes；`<h1>` 计数 = **1**；命中 `If the restocking action traps you`、`Down the stuck player, then revive them`、`Not one bad install` |
| Sitemap（最终） | `curl --resolve … /sitemap.xml` | **HTTP 200**，60 条 URL，含 `https://shiftatmidnightwiki.vercel.app/guides/restocking-stuck-guide` |
| 重复检查 | 52 篇 frontmatter title/description 两两比对 | 新页相对其余 51 篇**无重复 title、无重复 description** |
| 模板残留 | 部署脚本 0b 步 | `✓ shiftatmidnightwiki 无模板残留` |

> 说明：`logs/deploy-log.jsonl` 与 `logs/seo-fix-shiftatmidnightwiki.md` 的时间戳为脚本自动写入；seo 报告标题日期按 UTC 显示为 2026-11-17（本机 CST 为 11-18 04:1x），非笔误。

## 5. QA 结论（quick）

- **✅ PASS**，无 🔴 阻断、无 🟡 待修。
- **虚构核查**：逐条比对正文引文与上表 URL 原文，10 处直接引语全部一致（含错别字 `happens to often` 原样保留）；未出现任何未在来源中出现的 Boss / 武器 / 角色 / 版本号 / 评分 / 价格。
- **一致性核查**：正文「游戏只在换班或主要剧情节点存档」与站内 `save-system-and-cloud-guide` 一致；「拾取失效是另一个 bug」与 `bug-fixes-stuck-items-softlocks` 的分工一致，未产生内容自噬；夜 10 水桶指向独立页。
- **残留核查**：无中文、无 `{{UPPER_SNAKE}}`、无他站名；`related` 为块状数组。
- **限定语**：推断段落标 `[Editorial]`，Xbox 行为标 `[Unconfirmed]`，「无已发布修复」限定为「截至 2026-11-18 读取的 36 条公告中无一条命名该问题」，未写成「永远不会修」。
- 非阻断备注：
  1. 线上 `<title>` 为 53 + ` · Shift At Midnight Wiki`（25）= 78 字符，属模板全站既有行为，按 2026-10-29 决定不处理。
  2. 本条 bug 的**联机绕过**（击倒/击杀队友后复活）只有玩家自述「confirmed」，开发者未背书；正文已如此标注，未升级为事实。
  3. `store.steampowered.com` 与 appreviews API 本轮不可达，**未使用评测数据**；评测面零命中仅作旁证，未写进正文。

## 6. 待人工事项

- **无必须人工处理的阻断项。**
- 若主 Agent 需要更长的时间线，可后续再翻 Bugs 版更深页数（当前已翻 3 页 / 16 条主题），不影响本页结论。
- 提交：按任务要求**未执行** `git commit` / `git push`，改动留在工作区。

## 7. 改动文件清单

- 新增：`shiftatmidnightwiki/content/guides/restocking-stuck-guide.md`
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-18.md`（本文件）
- 追加：`logs/qa-report.md`（本节 QA 摘要）
- 重写：`logs/seo-fix-shiftatmidnightwiki.md`（seo-check `--report` 自动生成）
- 运行产物：`logs/deploy-log.jsonl`（deploy 脚本自动追加 3 条）
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、任何 layout/组件、其它站点目录
