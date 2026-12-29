# 扩充记录 — sephiriawiki（2026-12-30 04:00 轮）

> 任务编号：EXPAND-2026-12-30-0400-sephiriawiki
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `save-file-loading-error-recovery-guide`）
> Gate：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1214 状态=加码`）

## 1. 选题依据（complaint-driven 为主 + system-inventory 复核）

2026-12-30 04:03–04:10 抓取：Steam 讨论区 General 列表第 1–3 页（`fp=1..3`，各 15 帖）+ Bug Reports 列表（`fp=1`，15 帖）+ Bug Reports 页 2（`fp=2`，15 帖）；逐帖抓取 **17 个主题帖全文**（含近期 `Save file loading error`、`Slot says "LOAD ERROR"`、`存档出问题了（My save file is corrupted）`、`save file missing`、`lost my save??`、`When I continued the game, I encountered a save file bug`、`Save data and settings are not being saved after closing the game`、`disconnect during multiplayer`、`Loosening timing windows on multiplayer`、`Flourish Staff: Solar Blade DPS …`、`Online co-op: stuck on spinning demon miniboss`、`[Critical Issue!!] Me and my 3x friends got stuck on a level object!`、`[Unsure if a bug or just jank] S&S won't accept normal attack inputs…`、`Keyboard not working`、`Multiplayer Dropout`、`Snack Stand Quest keeps restarting`、`Does anyone know how to fix the Steam lnitialize failure?`、`옛날에 다 깬 세피리아 세이브가 … 사라졌습니다`）＋ Steam 讨论区搜索（`/discussions/search/?q=`，测 `save file` / `corrupted save` / `save deleted` / `load error` / `save data` / `save error` 六词，共 26 条结果链接，去重后 save 相关帖 11 条）；Steam 负评测列表 `negativereviews/?browsefilter=mostrecent&l=english`（10 条，10-30 → 12-28）+ 最近评测 `reviews/?browsefilter=mostrecent&l=english`（10 条，12-27 → 12-29）；Steam News API（`ISteamNews/GetNewsForApp/v2`，appid 2436940，count=200 → 114 条全量，2024-06-10 → 2026-12-04）+ Steam 商店 `appdetails`（`platforms` windows/mac、`categories` 含 Steam Cloud / Online Co-op）；置顶官方 Technical Support FAQ 帖（英文版 `discussions/0/596284150003074945/`）+ 置顶官方 bug 报告模板帖（英文版 `discussions/1/592938395265684537/`，2026-08-11 置顶）+ 英文版 bug 报告 FAQ `discussions/1/592938395265685486/`；Reddit `r/Sephiria` → 403 不可达（无 Reddit 来源）。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Save file loading error`（Bug Reports，OP 2026-11-06，1 回复 = `[developer] MegurinE` 2026-11-10） | **Official（开发者回复）** | https://steamcommunity.com/app/2436940/discussions/1/562546818251117078/ | 12-30 抓取 | OP：`It says that there was an error in my save file and could not be loaded. Says the existing save file will be deleted and a new one will be created. Is there any way to fix this or am i screwed.`；开发者回复（Steam 标记 `[developer]`）：`When that message appears, please choose No. Your save is only replaced if you choose Yes, so the original files are still there.` … `Please zip the two folders below and email them to team.horay.game@gmail.com. You can paste each path into the File Explorer address bar. 1. %USERPROFILE%\AppData\LocalLow\TEAMHORAY\Sephiria 2. %USERPROFILE%\Documents\Saved Games\Sephiria` … `We'll try to repair your save with those files. If we can't, we can make a save that matches your progress and send it to you.` |
| Steam 置顶 — `Sephiria Technical Support FAQ`（TEAM HORAY） | Official | https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/ | 置顶 2025-08-25；12-30 抓取 | `When Progress Disappears`：`Go to %USERPROFILE%\Saved Games\Sephiria\ folder` / `Finder → Go to [USERPROFILE]/Saved Games/Sephiria folder` / `Sort by modified date, then find the backup_date.sav file corresponding to the save slot you're using (Slot1, Slot2, Slot3). (Example: SLOT1backup_20250822_184201.sav) Change the file name to SLOT1.sav.`；`When Game Doesn't Run Smoothly on First Launch`：`This may be a problem caused by the inability to create save files.` + `OneDrive synchronization may prevent proper permission settings.`；`For Other Issues`：`Please report to team.horay.game@gmail.com … When sending an email, please be sure to attach the log file.` |
| Steam 置顶 — `Read this before posting a bug report`（TEAM HORAY，bug 报告模板） | Official | https://steamcommunity.com/app/2436940/discussions/1/592938395265684537/ | 置顶 2026-08-11；12-30 抓取 | `If the game crashed or froze, or a run or quest is stuck and cannot be continued, please email team.horay.game@gmail.com. Logs and save files are awkward to share as links, so email is easier.`；`Please zip the whole Sephiria folder and send it.`；Windows `Log and crash reports: C:\Users\<YourName>\AppData\LocalLow\TEAMHORAY\Sephiria`、`Save files: Documents\Saved Games\Sephiria`；macOS `~/Library/Logs/TEAMHORAY/Sephiria/Player.log`、`~/Saved Games/Sephiria`、`If it is not there, please also check this path. ~/Documents/Saved Games/Sephiria`；`The log is overwritten every time you launch the game. Please copy it before starting Sephiria again.` / `Player-prev.log is the log from the previous session. Sending both is safest.` |
| Steam 公告 — `1.1.5 Update` | Official | https://store.steampowered.com/news/app/2436940/view/694279538276827979 | 2026-12-04；12-30 News API | `Improved an issue where the entire save slot could not be loaded if part of the save data was corrupted.`；`Fixed an issue where the save file path could be set incorrectly in certain environments.`；`Fixed an issue where you could get stuck on a blank screen if a mid-run save failed to load.` + `In this case, a notice is now displayed and you are returned to the village.`；日志位置 `C: / Users / {Your_PC_Name} / AppData / LocalLow / TEAMHORAY / Sephiria` |
| Steam 公告 — `1.0.24 Update` | Official | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314344750 | 2026-08-07；12-30 News API | `Fixed a bug where backup saves could occasionally fail to load properly when save data was corrupted` |
| Steam 公告 — `1.1.0 Beta Update` | Official | https://store.steampowered.com/news/app/2436940/view/694276363007295839 | 2026-10-29；12-30 News API | `Please back up your existing save data before joining the beta test.`（链接 Save data location guide） |
| Steam 商店 appdetails（appid 2436940） | Official | https://store.steampowered.com/api/appdetails?appids=2436940&l=english | 12-30 抓取 | `platforms: windows/mac`；`categories` 含 `Steam Cloud`、`Online Co-op`；`developers/publishers: TEAM HORAY` |
| Steam 讨论 — `Slot says "LOAD ERROR"` | Community | https://steamcommunity.com/app/2436940/discussions/1/588434161796201795/ | 2026-08-05 OP；0 回复；12-30 抓取 | `I switched to my laptop to hangout with friends and now i can't play my save. What do I do?` |
| Steam 讨论 — `存档出问题了（My save file is corrupted）` | Community | https://steamcommunity.com/app/2436940/discussions/1/604170759802255024/ | 2025-10-22 OP；0 回复；12-30 抓取 | 中文 OP：存档进度清零回序章，`用官方的办法改那个备份的文件名还是不行`（AI 译文：`renaming the backup file using the official method didn't fix it`） |
| Steam 讨论 — `When I continued the game, I encountered a save file bug` | Community | https://steamcommunity.com/app/2436940/discussions/1/599664408068666440/ | 2025-09-21 OP；0 回复；12-30 抓取 | 续玩回到异样界面（`HP 200… MP 50… 12 Greater Healing Potions`），OP 自述 `uninstalling and then reinstalling the game` 后恢复，`likely caused by the SLOT1TMP.sav configuration file` |
| Steam 讨论 — `save file missing` / `lost my save??` / `Save data and settings are not being saved after closing the game` | Community | 见 sources（各帖 URL 见正文/记录） | 2025-12-27 / 2026-08-10 / 2026-08-14 各 OP；0 回复；12-30 抓取 | 同类存档读不到/被清的更多发帖（`save file missing` 韩文 1 行；`lost my save??`：`save files in the steamapps folder, but nothing in appdata`；`Save data and settings are not being saved…`：每次启动都像首次） |
| Steam 讨论 — `Does anyone know how to fix the Steam lnitialize failure?` 与 `옛날에 다 깬 … 사라졌습니다` | Community | https://steamcommunity.com/app/2436940/discussions/0/562548881469086065/ · /562548881469094265/ | 均 2026-11-29 OP；0 回复；12-30 抓取 | 后者：`다시깔고… 세이브가 로드 에러가 뜨더니 갑자기 초기화`（重装后旧存档报 load error 随后被重置） |

**所选问题**：**「Sephiria 的 'save file loading error' 弹窗怎么处理——选 No 还是 Yes、两个文件夹 zip 给谁、FAQ 的 `backup_date.sav` 改名法、1.0.24/1.1.5 补丁改了什么、存档/日志路径在哪」**。≥ 11 条 Steam 帖子/搜索命中（`save file` / `corrupted save` / `load error` / `save error` / `save data` / `save deleted` 六组搜索共 26 条结果链接）+ 1 条官方开发者回复 + 5 条官方公告/置顶帖/商店页（≥3 独立来源、≥1 官方）；题目具体；站内 52 篇全站 grep `save file loading` / `loading error` / `will be deleted` / `choose No` / `is only replaced` / `zip the two folders` 0 命中（`save-file-guide.md` 只讲备份/恢复流程与 1.0.24/1.0.28 两条，**没有**这条开发者回复、没有「选 No」、没有「email 两个文件夹」、没有 1.1.5 的整槽修复行）。

**system-inventory-driven（第二条路径，复核）**：官方公告里的 save/load 相关条目（1.1.5 / 1.0.24 / 1.0.21 Hotfix 的 `Save/Load Preset` / 1.1.1 / 1.1.0 Beta / 1.0 / 0.11.0 / 0.11.3 / 0.900.6 / 0.8.7 / 0.8.9 / 0.7.25&26）对比站内 52 篇：`mid-run-save-guide`（12-29 21:00 轮）已覆盖「mid-run save 机制 / quit vs Forfeit / 版本边界」；`save-file-guide`（9-12）只覆盖「位置 / 备份 / 恢复 / 云同步 / 1.0.24+1.0.28 两条」；**没有任何一页讲「弹窗本身 + 开发者回复 + 两个文件夹 + FAQ 改名法 + 1.1.5 整槽修复行」**。具备可写素材。

**同轮其它候选的取舍**（未写，留作后续轮）：
- `Loosening timing windows on multiplayer`（11-29，4 回复）—— `coop-lag-ping-hit-timing-guide`（12-28 页）已覆盖多人时序/延迟主题。
- `Flourish Staff: Solar Blade DPS nearly halves above ~150% attack speed`（11-15，11 回复）—— 单武器数值帖，上轮已列。
- `disconnect during multiplayer`（22 Oct，2 回复，2 条 `same problem`）—— `coop-freeze-recovery-guide` / `coop-lag-ping-hit-timing-guide` 已覆盖「断线 → 无 reconnect → 全队 run 失败」。
- `Online co-op: stuck on spinning demon miniboss`（11-01，0 回复）—— 单 bug 帖无回复。
- `[Critical Issue!!] Me and my 3x friends got stuck on a level object!`（10-23，1 回复）—— 与 `stuck-soft-lock-recovery-guide` / `floor-3-boss-table-trap-guide` 同主题。
- `Keyboard not working`（9-21，1 回复）—— 单帖，1 条「Windows Defender Smart App Control」回复，证据不足。
- `Snack Stand Quest keeps restarting`（9-24，1 回复）—— 单帖，1 条 `Talk to the guy that gave you the quest` 回复，与 `stuck-soft-lock-recovery-guide` 主题部分重合。
- `Multiplayer Dropout`（9-27，0 回复）—— 与 `coop-freeze-recovery-guide` 同主题。
- `AI Disclosure`、`Mid Run Save a thing?`、`Controller doesn't work on Mac`、`Stuck On the Table after the 3rd boss` —— 前两轮已覆盖（12-29）。
- `Toughness Stat`（11-08，4 回复）/ `Is Defense useless?`（11-01，1 回复）/ `bro why is dodge chance even capped`（10-30，5 回复）/ `What exactly is the Frost Relic?`（11-14，6 回复）—— 数值/组合讨论帖，**README 注释：这些是玩家自测数值，无官方数值源**，不足成页（本轮未写）。
- `This or Dungreed?`（12-11，9 回复）—— 对比/评价帖非玩法。

**查重**（站内 52 篇，全站 grep `save file loading` / `loading error` / `will be deleted` / `choose No` / `is only replaced` / `zip the two folders` / `new one will be created` / `backup_date` / `SLOT1backup`）：
- `save-file-guide`：讲位置/备份/恢复/云同步 + 1.0.24/1.0.28 两条；**没有**开发者的弹窗回复、没有「选 No」、没有「email 两个文件夹」、没有 1.1.5 的整槽修复行。
- `mid-run-save-guide`：讲「quit vs Forfeit / mid-run save 存什么 / 版本边界」；只在 1.1.5 节引了「整槽 / 路径 / mid-run save 失败」三行，**没有**讲弹窗答案与两个文件夹。
- `crash-launch-black-screen-fix-guide`：讲启动崩溃/黑屏，不涉及存档加载弹窗。
- `stuck-soft-lock-recovery-guide`：讲卡死与进度回退，不涉及该弹窗。
- **结论：新页 `save-file-loading-error-recovery-guide`，与 `save-file-guide`（普通备份/恢复）、`mid-run-save-guide`（quitting 语义与版本边界）、`crash-launch-black-screen-fix-guide`（启动崩溃）分工；正文互链；未改既有页（本轮无 related 回填）。**

## 2. 新页规格

- 文件：`sephiriawiki/content/guides/save-file-loading-error-recovery-guide.md`
- title（59 字符）：`Sephiria Save File Loading Error: Pick No, Then Email Saves`
- description（159 字符）：`What to do when Sephiria says your save file could not be loaded: choose No instead of Yes, zip the two folders the developers name, and email them for repair.`
- 字数：lint 口径字母词 **1,567**（800–1,600 内，0 length WARN）；首段 **51 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 9，无跳级。
- 非文字元素：原创 SVG `public/images/save-file-loading-error-recovery-guide-flow.svg`（900×620，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,690 bytes）+ 4 张数据表（「choose No or Yes」表头 1 + 3 数据行；「Two folders」表头 1 + 2 数据行；「patch notes」表头 1 + 4 数据行；「Where the files live」表头 1 + 4 数据行；渲染 `<tr>` 合计 17）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，5 个均存在）：`save-file-guide` / `mid-run-save-guide` / `crash-launch-black-screen-fix-guide` / `stuck-soft-lock-recovery-guide` / `coop-freeze-recovery-guide`
- 正文站内链接：3 个落点（`save-file-guide`、`crash-launch-black-screen-fix-guide`、`mid-run-save-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 10 条 = Official 6 + Community 3 + Editorial 1）

- **Official ×6**：`Save file loading error` 帖的 `[developer] MegurinE` 回复（OP 2026-11-06 / 回复 2026-11-10，Steam 页面带 `[developer]` 徽章，12-30 抓取）、置顶 `Sephiria Technical Support FAQ`（2025-08-25 置顶，12-30 访问）、置顶 `Read this before posting a bug report` 模板（2026-08-11 置顶，12-30 访问）、`1.1.5 Update`（2026-12-04）、`1.0.24 Update`（2026-08-07，feed URL）、`1.1.0 Beta Update`（2026-10-29）。
- **Community ×3**：`Slot says "LOAD ERROR"` 帖（`/588434161796201795/`，2026-08-05 单帖 0 回复）、韩文存档重置帖 `옛날에 다 깬 … 사라졌습니다`（`/562548881469094265/`，2026-11-29，0 回复）、`Does anyone know how to fix the Steam lnitialize failure?`（`/562548881469086065/`，2026-11-29，0 回复）。
- **Editorial ×1**：选择顺序、两个文件夹的用途表、email 清单的综合。
- **URL 说明**：`1.0.24` 的 store.steampowered.com/view 页面在旧 id 段无独立 view 页（News API 给的是 `steamstore-a.akamaihd.net/news/externalpost/...` feed URL），sources 用 feed URL；`1.1.5` / `1.1.0 Beta` 用 `store.steampowered.com/news/app/2436940/view/<id>`。
- **引文核对**：正文引号片段均逐字核对于 12-30 抓取原件（讨论 HTML 经 `html.unescape` 归一化、News API 去 BBCode、置顶 FAQ/模板去标签）；正文未引用的来源（grep 命中的 6 条同类帖）只作为选题证据，不在 sources 里冒充引用；`Slot says "LOAD ERROR"` 与韩文帖的 URL 已实测 200 且日期一致。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0，3 篇（新页 + 今日 `updated` 撞日口径的另 2 篇）全部通过，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ `✓ sephiriawiki 无模板残留`，exit 0 |
| seo-check（本地，部署脚本 0d 步） | `node scripts/seo-check.mjs --site sephiriawiki` | ✅ 通过，ERROR 0 / WARN 92（均存量） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0（66/66 static pages，`/guides/save-file-loading-error-recovery-guide` 已生成；产物 H1=1、H2=10、tables=4、tr=17、SVG 引用 2、可见广告容器 1、canonical 指向自身） |
| 部署（第 1 次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` | ✅ exit 0；新部署 `https://sephiriawiki-5lk5ahp5n-zhaoq0103s-projects.vercel.app`（dpl_66quB6dZpYfnkKqB1PsKqYvGihCL，Ready）；脚本内 `vercel inspect` 取不到 alias（「未知」）→ 手工 `NODE_OPTIONS=… npx vercel inspect sephiriawiki.vercel.app` 返回同一 deployment；`logs/deploy-log.jsonl` 写入一行（04:08:43，`status:"ok"`） |
| 构建 + 部署（第 2 次，拆 Community 来源为 3 条后） | `cd sephiriawiki && pnpm build` → `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` | ✅ build exit 0；部署 exit 0；新部署 `https://sephiriawiki-jn2mmi3vj-zhaoq0103s-projects.vercel.app`（dpl_2urPbpTcoqcmR7xmtxB54HvLdhFR，Ready）；`vercel inspect sephiriawiki.vercel.app` → alias 指向 `sephiriawiki-jn2mmi3vj`（本次部署）；04:09:49 创建 |
| seo-check（线上） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 103（均存量；报告中 `save-file-loading-error-recovery` 0 条）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页，第 2 次部署后） | `dig +short @1.1.1.1 sephiriawiki.vercel.app`（216.198.79.195）+ `curl --resolve … /guides/save-file-loading-error-recovery-guide` | ✅ HTTP 200（79,241 bytes）；`<title>` = `Sephiria Save File Loading Error: Pick No, Then Email Saves · Sephiria Wiki`；H1=1；H2=10；`<tr>`=17；SVG 引用 2；可见广告容器 1；`When that message appears, please choose No` 命中；Verification 段含新 Community 来源文本（`Korean OP (29 Nov 2026)`）；canonical 指向自身 |
| 线上验证（SVG） | `curl --resolve … /images/save-file-loading-error-recovery-guide-flow.svg` | ✅ HTTP 200，`image/svg+xml`，6,690 bytes（本地 `cmp` 一致） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，61 条 `<loc>`（= 53 篇 + 静态页），含 `/guides/save-file-loading-error-recovery-guide` 1 次 |
| `/guides` 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `save-file-loading-error-recovery-guide` |
| JSON-LD | 线上 HTML | ✅ `Article` 块 headline = 新 title，description 一致 |

## 5. 备注 / 需主 Agent 或人工处理

- **本轮已 commit**（commit hash 见最终回报）：`sephiriawiki/content/guides/save-file-loading-error-recovery-guide.md`、`sephiriawiki/public/images/save-file-loading-error-recovery-guide-flow.svg`（`git add -f`）、`logs/expand-sephiriawiki-2026-12-30-0400.md`、`logs/qa-report-sephiriawiki-0400.md`。**未 commit** `logs/deploy-log.jsonl`（部署脚本追加、含并行站行）与 `logs/whois-cache.json`（非本轮产生）。
- **未发现结构层 ERROR**；`logs/seo-fix-sephiriawiki.md` 为 `--report` 覆盖生成（头部日期 2026-12-29 为脚本输出），ERROR 0 / WARN 103。
- **网络限制**：Reddit `r/Sephiria` 403 不可达；Steam 讨论区搜索端点本次可达（返回结果），`store.steampowered.com/api/appdetails` 直连 200；`store.steampowered.com/news/app/.../view/...` 页消息页未逐条 curl 复核（News API 的 urls 与 gid 已核）。
- **数据口径提示**：「选 No 后原来文件仍在」为开发者回复原文，未扩写为「选 No 后操作一定成功」；「选 Yes 会删旧档」只按原文 `Your save is only replaced if you choose Yes` 写，弹窗完整措辞来自 Community OP 的引述；1.1.5 只写「improved …」未扩写成「已彻底修复」；`1.0.24` 用 feed URL。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 push。
