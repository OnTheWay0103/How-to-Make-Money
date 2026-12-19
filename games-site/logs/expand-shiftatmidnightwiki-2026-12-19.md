# 扩充记录 — shiftatmidnightwiki（2026-12-19）

> 任务编号：EXPAND-2026-12-19-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1281，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「Steam Cloud saves missing on GeForce NOW after completing the campaign locally」（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/743820496266644026/ | 2026-12-17 发帖；2026-12-19 抓取 | Boss_Bossman：本地 Dell XPS 13 通关后，用同一 Steam 账号在 GeForce NOW（Install-to-Play）启动时存档完全消失；Steam Cloud 里两个文件都在：`0save.data`（15.19 KB，6 December）、`satm_prefs.data`（4.13 KB，15 December）；GeForce NOW 显示该游戏不支持 Steam Cloud，尽管商店页列了 Steam Cloud；SteamDB 看到 `hidecloudui = 1`、`ignoreexternalfiles = 1`（附 https://steamdb.info/app/3722330/ufs/ ）；担心 Install-to-Play 默认用临时存储。0 回复 |
| Steam 讨论区「Lost game data since last updates」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/743820496266766500/ | 2026-12-18 发帖；2026-12-19 抓取 | Lo~Gin：「since last updates, I completely lost my game data and access to the endless gamemode when i downloaded the game again」；Steam 成就证明已完成 solo；有时加入朋友 Endless 会话时两个夜晚之间崩溃。0 回复 |
| Steam 讨论区「can't save」（Bugs，含开发者回复） | Community（含 Official 开发者回复） | https://steamcommunity.com/app/3722330/discussions/1/564793766239620536/ | 2026-09-13 发帖；2026-09-17 开发者回复；2026-12-19 抓取 | bananafu：Story Mode 打到 day 7，通过菜单 "quit game" 退出并确认已存；几天后登录存档文件消失。hermionekw（Steam `[developer]` 标）2026-09-17 3:45am PST 回复：「Thanks for reporting, I have logged this」 |
| Steam 讨论区「Save is not on Cloud for Coop」（Bugs，含开发者回复） | Community（含 Official 开发者回复） | https://steamcommunity.com/app/3722330/discussions/1/581678128090377276/ | 2026-07-29 发帖；2026-07-30 开发者回复；2026-12-19 抓取 | Tak：「Coop save is not on cloud, meaning it can be lost very easily, after update we are forced to restart on Day 1 again. please make the save on cloud」。hermionekw（`[developer]`）2026-07-30 3:28am PST 回复：「Thank you for reporting, we are looking into this」 |
| Steam 讨论区「Cloud Saves」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581677784229842045/ | 2026-07-26 发帖；回复 2026-07-31 / 08-31 / 10-14 / 11-03；2026-12-19 抓取 | Tung Tung：「Please implement Steam Cloud Saves.」honeydabee（7-31）：「3rd time we started over from night 9 because we could not access the save again」；Alex K（8-31）：「after arriving from a trip (played in my laptop), now I want to play in PC and I cant LOL」；Doode（10-14）：「Please yes ! Commenting for visibility」；Sgt Pete（11-03）：「changed computers and all is lost! really in 2026?」 |
| Steam 讨论区「plans for steam cloud support?」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581678128090537440/ | 2026-07-31 发帖；2026-12-19 抓取 | Nayel：「I notice my save does not transfer over from my other PC」；honeydabee（7-31）：「Bumping, this has been a repeat issue which has been disappointing」 |
| Steam 讨论区「cloud save」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581683203528686266/ | 2026-09-25 发帖；2026-12-19 抓取 | FreakySnoozen：「is cloud save supported on this game yet?? jw so i dont have to start fresh on my laptop for when i am not able to be at my main pc」。0 回复 |
| Steam 讨论区「Did the update break anyone else's game」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581678128090384836/ | 2026-07-29 发帖；2026-12-19 抓取 | CoReY：Steam Deck 上更新当天出问题，卸载重装后「where is my save data lol. I was on night 10 now there's nothing there」（回帖更正 "can search" → "Cant"；其他回复是 Linux 联机，不是存档） |
| Steam 讨论区「Save problem」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/582804934666349497/ | 2026-08-09 发帖；2026-12-19 抓取 | inataliai：「Hello, I hosted a lobby and then on another day the save was gone :(」。0 回复 |
| Steam News API（app 3722330，39 条） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-19 读取 | 39 条。最新 2026-12-17「STEAM AWARDS FINALIST」是大奖决赛 + 冬促 10% off 通知；最新玩法更新 2026-12-15「MAJOR UPDATE 1.2」以「Many bug fixes and optimizations」+ Discord 报 bug 邀请结尾；2026-08-20「15 CUSTOMERS + BUG FIXES」含「Added cloud saves for Steam」；全部 39 条无一条提 GeForce NOW、存档掉落 bug 或 Steam Cloud 排障/迁移 |
| Steam 公告「15 CUSTOMERS + BUG FIXES」 | Official | https://store.steampowered.com/news/app/3722330/view/1841579228665914 | 2026-08-20 发布；2026-12-19 经 Steam News API 复核 | 原文含「Added cloud saves for Steam」；未说明跨设备/联机 host/GeForce NOW 的云同步行为 |
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 2026-12-15 发布；2026-12-19 经 Steam News API 复核 | 开发者 Bun Muen；列出 Relaxed/Hardcore Endless 等更新；结尾「Many bug fixes and optimizations」+「If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!」；无存档迁移/云同步/GeForce NOW 条目 |
| Steam 置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」（开发者 hermionekw） | Official | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ | 2026-07-22 发帖；2026-12-19 抓取 | 要求到 Bugs 子版（discussions/1）报 bug、到 discussions/2 提反馈，并先阅读置顶 Guide |
| Steam Bugs 版置顶帖「Guide」 | Official | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 2026-07-16 发帖；2026-12-19 抓取 | 报 bug 需写清：平台、是崩溃还是 bug、附图片或视频 |
| Steam 商店页（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-12-19（沿用站内已存记录；本机直连 store 主机超时） | 开发者 Bun Muen / 发行商 Kwalee / 发售 22 Jul 2026；「An online co-op detective horror for up to 3 players」；无存档同步或 GeForce NOW 排障说明；17 Dec 玩家称商店页列有 Steam Cloud |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-20→12-17）「该写」候选 0 条；本次选题由 Steam 讨论区真实玩家反馈驱动，不依赖 GSC。搜索线索来自 2026-12-19 当日 Steam 讨论区搜索（`save` / `cloud save` / `geforce` / `transfer` / `reinstall`）及 Bugs/General/Feedback 版第一页。

## 2. 所选问题

**「Shift At Midnight 存档丢失 / 跨设备不同步：Steam Cloud 开关与云副本、换 PC/笔记本、重装或 1.2 更新后丢档、联机 host 存档、GeForce NOW 读不到云存档」**——现有 81 篇中：
- `save-system-and-cloud-guide`（2026-10-30）只讲**存档机制与路径**：自动存档时机、Steam Cloud 存在（8-20 加）、LocalLow / userdata 路径、联机 host 存档、备份与 FAQ；**未覆盖**：换 PC/笔记本后存档不出现、GeForce NOW（Install-to-Play）读不到云存档、SteamDB 云标志、重装/更新后丢档排查、7 月—12 月的丢档报告与开发者回复；
- `bug-fixes-stuck-items-softlocks` / `restocking-stuck-guide` 等是游戏内交互/卡死，不涉及存档；
- `update-1-2-relaxed-hardcore-endless-guide` 只记 1.2 内容，未提存档丢失；
- 全站无任何页面提及 GeForce NOW、`0save.data`、`satm_prefs.data`、`hidecloudui`、`ignoreexternalfiles`、跨 PC 存档不同步或 "can't save" 帖。

选题依据：存档云同步/丢档在 Steam 讨论区从 2026-07-26 持续到 2026-12-18（9 个帖文，跨 General/Bugs 两版），其中 2026-07-30、2026-09-17 两帖获开发者 hermionekw `[developer]` 正式回复（"looking into this" / "I have logged this"），且 12-17（GeForce NOW）与 12-18（更新后丢档）是最新两例；属高频、具体、现有页面未覆盖的玩家问题。同期其他候选（12-17 血月后物品无法交互、12-18 Relaxed Endless 无法判断 doppelganger、12-19 driver report card 信息矛盾）或与现有 `bug-fixes-stuck-items-softlocks` / `emotion-scanner-missing-guide` / `driver-flamez-guide` 重叠，或仅 1 例重复散帖，优先度低于存档同步簇。

## 3. 新页

- slug：`save-not-syncing-steam-cloud-guide`
- 文件：`shiftatmidnightwiki/content/guides/save-not-syncing-steam-cloud-guide.md`
- title（51 字符）：`Shift At Midnight Save Not Syncing: Steam Cloud Fix`
- description（148 字符）：`Shift At Midnight save missing on another PC, after reinstall, or on GeForce NOW? What players report about Steam Cloud sync, co-op saves and fixes.`
- 字数：正文 1,494 split words（lint 口径字母词 1,492），800–1,500 口径内；首段 54 词（40–60）；按任务要求**不写 `#` 一级标题**（模板渲染页面 H1；线上 H1 = 1）。因无 markdown H1，lint 报 1 条预期 WARN（exit 0）
- 非文字元素（2 个）：
  1. 原创 SVG 诊断流程图：`shiftatmidnightwiki/public/images/save-not-syncing-steam-cloud-guide-diagnosis.svg`（900×620，英文标注，`<title>`/`<desc>`，正文 `![alt](/images/...)` 嵌入 + Figure 1 图注）
  2. 1 张 6 行数据表（列头：Date (2026) / Thread / What was reported / Status，每行对应真实 Steam 帖文并带层级标注）
- related（块状数组，6 个均存在）：save-system-and-cloud-guide / bug-fixes-stuck-items-softlocks / update-1-2-relaxed-hardcore-endless-guide / patch-notes-history / multiplayer-faq-guide / controller-support-steam-deck-guide
- 站内上下文链接：6 个目标（save-system-and-cloud-guide、update-1-2-relaxed-hardcore-endless-guide、patch-notes-history、bug-fixes-stuck-items-softlocks、multiplayer-faq-guide、controller-support-steam-deck-guide），全部存在

## 4. 来源清单（页面 frontmatter `sources`，共 16 条 = Official 6 + Community 9 + Editorial 1）

- **Official ×6**：Steam News API（39 条，2026-12-19 读取）；Steam 公告「15 CUSTOMERS + BUG FIXES」（08-20，含「Added cloud saves for Steam」）；Steam 公告「MAJOR UPDATE 1.2」（12-15）；置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」；Bugs 版置顶「Guide」；Steam 商店页（沿用站内已存记录）。
- **Community ×9**：GFN 丢档（12-17，Boss_Bossman）；更新后丢档（12-18，Lo~Gin）；「can't save」（09-13，bananafu；含 hermionekw `[developer]` 09-17 回复「Thanks for reporting, I have logged this」）；「Save is not on Cloud for Coop」（07-29，Tak；含 hermionekw `[developer]` 07-30 回复「Thank you for reporting, we are looking into this」）；「Cloud Saves」（07-26 + 4 条回复至 11-03）；「plans for steam cloud support?」（07-31）；「cloud save」（09-25）；「Did the update break anyone else's game」（07-29，Steam Deck 重装丢档）；「Save problem」（08-09，联机 host 存档次日消失）。
- **Editorial ×1**：流程图、报告表、排查顺序与 FAQ 综合整理。

**事实处理**：所有引文、玩家名、开发者账号与日期均与 2026-12-19 抓取的 Steam 讨论帖原始 HTML 逐条核对（含 `[developer]` 徽章与回复时间）；明确区分 20 August 2026 官方加入 Steam Cloud **之前**的 7 月报告（标注 Pre-dates cloud support）与之后的 8-31 / 9-13 / 9-25 / 11-03 / 12-17 / 12-18 报告；GeForce NOW 的 Steam Cloud 不支持提示、SteamDB 标志 `hidecloudui` / `ignoreexternalfiles` 及「Install-to-Play 默认临时存储」均标 [Community] / [Unconfirmed]，未写成官方确认；「1.2 更新导致丢档」标 [Unconfirmed]（仅 1 例玩家说法，无官方声明）；未编造任何版本号、修复日期、路径以外的数值或官方承诺；「39 条公告均未提 GeForce NOW / 云排障 / 丢档 bug」由 2026-12-19 当日获取的 39 条 Steam News 全文检索支撑（唯一另一条含 "save" 的是 2026-02-23 旧 Demo 公告，与正式版云同步无关）。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1281 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 1 WARN（WARN 为本页按任务要求未写 markdown H1，模板渲染唯一 H1；其余项 0 告警） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 72（均为存量项） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0，`✓ Compiled successfully`，95/95 static pages，`/guides/save-not-syncing-steam-cloud-guide` 已生成（SVG 文案调整后二次构建同样 exit 0） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0；共部署 2 次（首次 `shiftatmidnightwiki-h9rn359ys-zhaoq0103s-projects.vercel.app`；调整 SVG 报告栏文字防溢出后重部署 `shiftatmidnightwiki-dy1nrtgfx-zhaoq0103s-projects.vercel.app`）；HTTP 200；`logs/deploy-log.jsonl` 记 status ok；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 82；报告已写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，通过 1/1 |
| 线上验证（新页） | `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → 64.29.17.3；`curl --resolve` | ✅ HTTP 200（82,495 bytes）；`<title>Shift At Midnight Save Not Syncing: Steam Cloud Fix · Shift At Midnight Wiki</title>`；description 148 字符命中；H1 计数 1；正文标记命中（「0save.data」×4、「GeForce NOW」×56、「Diagnosis flow」×2、「Save is not on Cloud for Coop」×4、「Bottom Line」×4）；页面广告容器（`container-`）2 处 |
| SVG 资源 | `curl --resolve ... /images/save-not-syncing-steam-cloud-guide-diagnosis.svg` | ✅ HTTP 200，`image/svg+xml`，6,147 bytes；含更新后的报告栏文字 |
| sitemap | `curl --resolve ... /sitemap.xml` | ✅ HTTP 200，90 条 `<loc>`（昨日 89 +1），含 `save-not-syncing-steam-cloud-guide`；`/guides` HTTP 200 且包含该 slug |
| 站点可达性 | curl `/`、`/ads.txt`、`/sitemap.xml`、`/guides` | ✅ 全部 HTTP 200 |
| QA quick | 本记录 §6 | ✅ PASS |

## 6. QA 结论（quick 自检）

**QA 结果: ✅ PASS**（新增 1 篇；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；新文件无占位符（TODO/FIXME/lorem/TBD）/他站游戏名残留；grep 中文泄漏 0（正文与 SVG 全英文）。
- **编造检测**：新页中所有玩家名（Boss_Bossman、Lo~Gin、bananafu、Tak、Tung Tung、honeydabee、Alex K、Doode、Sgt Pete、Nayel、FreakySnoozen、CoReY、inataliai）、开发者 hermionekw（`[developer]`）、引文、日期、文件名/大小（`0save.data` 15.19 KB、`satm_prefs.data` 4.13 KB）、SteamDB 标志均与 2026-12-19 抓取的 Steam 原始 HTML 逐条核对一致；GeForce NOW 云不支持提示、云同步标志与临时存储提示均标 [Community]/[Unconfirmed]；1.2 触发丢档标 [Unconfirmed]；未虚构日期、版本号、修复承诺或官方声明。
- **内部链接与 related**：related（6 个）与正文站内链接（6 个目标）全部存在；related 为块状数组（lint 已验）。
- **写作规格**：title 51 字符（40–60）；description 148 字符（140–160）；模板渲染线上 H1 = 1（正文按任务要求不写 `#` H1，lint 相应 1 条预期 WARN）；首段 54 词（40–60）；正文 1,494 split words / 1,492 lint 字母词（800–1,500 口径内）。
- **非文字元素**：原创 SVG 流程图（英文标注 + alt + Figure 1 图注，线上 200 `image/svg+xml`）+ 6 行有列头、带来源层级的数据表；未用竞品截图或 AI 假游戏画面。
- **来源**：frontmatter `sources` 16 条 = Official 6 + Community 9 + Editorial 1，满足 ≥2 独立来源且 ≥1 官方；全部为可达 URL（store 沿用已存官方记录，其余当日实抓）。
- **基建**：build exit 0；线上新页 200；H1=1；title/description 命中；SVG 200；sitemap 含新 slug（90 条）；`/guides` 列出新页；`seo-check --live` exit 0 ERROR 0 / WARN 82；`check-ad-slots --live` exit 0 通过 1/1。
- **一致性**：与 `save-system-and-cloud-guide` 分工明确（通用存档机制/路径 vs 跨设备同步/丢档排查）并互相链接；「Steam Cloud 于 2026-08-20 加入」与官方公告和站内既有页一致；未改其他攻略页。

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：共部署 2 次（首次 `shiftatmidnightwiki-h9rn359ys-zhaoq0103s-projects.vercel.app`；调整 SVG 报告栏文字防横向溢出并重新构建后，二次部署为 `shiftatmidnightwiki-dy1nrtgfx-zhaoq0103s-projects.vercel.app`）。脚本内 `vercel inspect` 3 次仍取不到生产别名（显示「未知」），但生产域已用 `curl --resolve` 做内容级验证（新页 200 + title/description + H1=1 + 正文标记 + 更新后 SVG 200 + sitemap 90 条含新 slug + `/guides` 含新 slug）。`rootDirectory PATCH` 仍报失败，脚本按设计忽略。`logs/deploy-log.jsonl` 由部署脚本自动追加 2 行。
- **lint WARN 说明**：本页按任务要求「不要写 `#` 一级标题（模板渲染 H1）」未加 markdown H1，`lint-guides` 因此给 1 条 WARN（exit 0）；线上页面 H1 经渲染器/template 验证为 1。
- **store 可达性**：本机直连 `store.steampowered.com` 超时/不可达，商店页事实沿用站内已存官方记录；Steam News 经 `api.steampowered.com`（--resolve 直连）当日实取，讨论帖经 `steamcommunity.com` 当日实抓。
- **扩充记录位置**：按项目 `CLAUDE.md` 规则，运行产物放 `logs/`；本记录落在 `logs/`。按任务要求未写 `logs/qa-report.md`，QA 结论写入本记录 §6。
- **未触碰**：未做 git commit/push（由主 Agent 统一提交）；未触碰 `logs/expand-daily.json`、`logs/qa-report.md`、`keyword-results/*`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、其他攻略页、其他站点；未改无关 staged 文件（`godzillameleewiki` 相关文件非本任务产生，未触碰）。
- **新增资源入库提示**：新页 `.md` 与 `shiftatmidnightwiki/public/images/save-not-syncing-steam-cloud-guide-diagnosis.svg` 已用 `git add`（SVG 用 `git add -f`）加入暂存、未 commit。
