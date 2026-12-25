# 扩充记录 — shiftatmidnightwiki（2026-12-25）

> 任务编号：EXPAND-2026-12-25-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

## 1. 选题依据（complaint-driven，先跑）

2026-12-25 抓取 Steam 讨论区（General / Bugs / Feedback 分页列表 + 帖内正文与回复）、Microsoft Q&A、Steam News API 与 Steam 商店页 appdetails：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Anyone experiencing GPU crashes?` | Community | https://steamcommunity.com/app/3722330/discussions/0/743820756921635419/ | 12-19 发帖（回复至 12-24）；12-25 抓取 | Kain（12-19）：`I have a notebook with an RTX 4090 and the game just randomly crashes requiring a restarts due to the GPU becoming unresponsive. It's the absolutely only game it happens`；6 回复；GoldenSmack（12-21）：`my PC will power down without warning. Only happens when this game is running.`；Kain（12-21）：`I get a bluescreen message about my gpu before it restarts.`；SirensV（12-22）：`This just happened to me`；另有 2 条回复只谈 FPS（`maaaaaaaassive fps issues`、5060 20 FPS）；无开发者回复 |
| Steam 讨论 — `craash pc` | Community | https://steamcommunity.com/app/3722330/discussions/0/564793434686361129/ | 9-11 发帖；12-25 抓取 | 发帖人：`whole pc craashes have 7800x3d aand 9070xt other reports of this too`；回复 `Known issue and yet they have not fixed it, Which is a shame :(` |
| Microsoft Q&A — `Video DXGNRL Fatal Error when playing games.` | Community | https://learn.microsoft.com/en-us/answers/questions/6003000/video-dxgnrl-fatal-error-when-playing-games | 9-14 发帖；12-25 抓取 | mecwithadot：`This happens more frequently in certain games like Assasin's Creed Valhalla or Shift At Midnight, making it impossible to play the game.`；RTX 4060 laptop（MSI Stealth 14 Studio A13VF）；顾问读 minidump：`The minidumps indicate the driver "nvlddmkm.sys" as the cause of the crashes.`；帖主称已用 DDU 仍无效；标题简称 DXGNRL，回答链接 Bug Check 0x113 VIDEO_DXGKRNL_FATAL_ERROR |
| Steam 讨论 — `[CRITICAL] Game-Breaking Black Screen & Hard Crash on Launch / In-Game` | Community | https://steamcommunity.com/app/3722330/discussions/0/582804662258785174/ | 8-04 发帖（回复至 9-21）；12-25 抓取 | 8 回复；发帖人：`black screen (monitor loses signal). The PC remains powered on`；starry dark（5060 Ti 16GB）：`capping the clockspeed of my GPU... capped it to 2400Mhz made the game run stably`；UnL1k3（RTX 5080）：`limiting the power usage of my GPU to 80%` = `only fix that worked for me`；一条回复称重启后提示 CPU 过热（i7-10700F / RTX 4070） |
| Steam 讨论 — 置顶 `Guide`（hermionekw，开发者徽章） | Official | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 7-16 发帖；12-25 抓取 | 报错模板：`What platform you are playing on` / `If the issue is a crash or bug` / `Any images or videos to support` |
| Steam 公告 `MAJOR UPDATE 1.2` | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 12-15 发布；12-25 复核 | 仅 `Many bug fixes and optimizations`；结语 `If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!` |
| Steam News API — 39 条全量 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=40&maxlength=0&format=json | 12-25 读取 | 39 条全量：`gpu`/`bluescreen`/`restart`/`driver`/`power` 0 命中；`crash` 只出现在通用句（`Lots of various bug fixes and crash fixes` 9-01、8-20；`Various bug fixes and crash fixes` 7-29；7-23 的 `people who crash, and are then unable to interact with the cursor or any buttons`） |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 12-25 访问 | Bun Muen / Kwalee / 2026-07-22；最低 `NVIDIA GeForce GTX 1050 Ti or Equivalent` / DirectX 11；推荐 `GTX 1660 Ti (6GB)` / DirectX 12；无 GPU crash / 重启说明 |

**所选问题**：**「Shift At Midnight GPU 崩溃：PC 重启、断电或蓝屏怎么办」** —— 12 月中下旬 Steam 讨论区活跃、具体、且旧页没有回答的痛点（旧页只写游戏内的黑屏/崩溃，不写「整台 PC 掉电 / 蓝屏 / GPU 无响应」）。

**查重**：`black-screen-stuck-kwalee-logo-guide`（11-25）写启动黑屏与显示器无信号（**PC 保持通电**）；`mid-game-crash-black-screen-guide`（11-26）写局内黑屏崩溃、有开发者确认；`pc-performance-guide` 写校验文件/驱程/叠加层/`-dx11`/虚拟内存等通用修复；`frame-drops-slow-items-fps-guide` 与 `stutter-fps-cap-not-working-guide` 写高帧率悬停/掉落慢动作与 60 帧上限。**没有**任何页回答「整台 PC 断电 / 蓝屏后重启 / GPU 无响应」的 12 月新投诉。全站 grep `gpu crash` / `bluescreen` / `bsod` / `power down` / `743820756921635419` 均为 0 命中。新页 slug：`gpu-crash-pc-restart-guide`，在正文里与两个崩溃页明确分工并回链旧页。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/gpu-crash-pc-restart-guide.md`
- title（55 字符）：`Shift At Midnight GPU Crash: PC Restarts or Blue Screen`
- description（149 字符）：`Shift At Midnight GPU crashes: players report the PC powers down, restarts or blue-screens. What the threads say, what to try, and what is confirmed.`
- 字数：lint 口径字母词 **1,508**（800–1,600 内，0 length WARN）；首段 **48 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 5，无跳级。
- 非文字元素：原创 SVG `public/images/gpu-crash-pc-restart-guide-flow.svg`（900×760，英文，`<title>`/`<desc>`，0 CJK，XML 通过）+ 1 张 6 行数据表（Symptom / What it looks like / First thing to check / Where the guide is）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`black-screen-stuck-kwalee-logo-guide` / `mid-game-crash-black-screen-guide` / `pc-performance-guide` / `frame-drops-slow-items-fps-guide` / `stutter-fps-cap-not-working-guide` / `patch-notes-history`
- 正文站内链接：`black-screen-stuck-kwalee-logo-guide`、`mid-game-crash-black-screen-guide`（各 2 次）、`stutter-fps-cap-not-working-guide`、`pc-performance-guide`、`frame-drops-slow-items-fps-guide`（共 8 条，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 9 条 = Official 4 + Community 4 + Editorial 1）

- **Official ×4**：Steam 公告 `MAJOR UPDATE 1.2`；Steam News API 39 条全量扫描；置顶 Bugs 子版报错模板（开发者徽章 `hermionekw`）；Steam 商店页 appdetails。
- **Community ×4**：Steam 讨论 `Anyone experiencing GPU crashes?`（12-19，6 回复）；`craash pc`（9-11）；Microsoft Q&A `Video DXGNRL Fatal Error when playing games.`（9-14，含 `nvlddmkm.sys` / Bug Check 0x113）；Steam 讨论 `[CRITICAL] Game-Breaking Black Screen & Hard Crash on Launch / In-Game`（8-04，8 回复）。
- **Editorial ×1**：三症状分流图、症状对照表、步骤顺序、FAQ 综合。
- **引文核对**：正文全部带引号片段对 12-25 抓取原件归一化/去标签逐条命中（脚本核对）；改稿时把表格里一处转述引号 `"becomes unresponsive"` 改为原文 `"becoming unresponsive"` 并重部署。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 静态检查（inline） | `git status --porcelain content/guides` 内联脚本 | ✅ title 55 / desc 149 / H1 1 / related 块状 |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 1 WARN（`forest-creatures-endless-guide.md` 存量超字数告警，非本轮文件） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 71（均存量，新页无条目） |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（102/102 static pages，`/guides/gpu-crash-pc-restart-guide` 已生成） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" bash deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0 ×3（21:17:12 初版 → `...-i3nkomhzf-...`；21:19:13 改 1 处引号后 → `...-nqljjdyvd-...`；21:21:04 改 1 处 sources 措辞后 → `...-maia0lbld-...`）；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 3 行 `status:"ok"` |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 81（均存量，新页无条目）；无结构层 ERROR |
| 广告位（本地/线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki [--live]` | ✅ exit 0；`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 216.198.79.131 / 64.29.17.195 / 64.29.17.131；`curl --resolve` | ✅ HTTP 200（77,603 bytes）；title = `Shift At Midnight GPU Crash: PC Restarts or Blue Screen · Shift At Midnight Wiki`；description 命中；H1=1；H2=8；tables=1；tr=7；SVG 引用 2；广告容器 1 个（`id="container-b65f6a7ab0748041f49868e8975efb2c"`，与 stutter 页一致）；`Anyone experiencing GPU crashes` / `bluescreen message about my gpu` / `nvlddmkm.sys` / `Many bug fixes and optimizations` / `power down without warning` 命中；`becoming unresponsive`（改稿后）命中 |
| SVG 资源 | `curl --resolve ... /images/gpu-crash-pc-restart-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 10,567 bytes |
| sitemap / `/guides` | curl | ✅ 97 条 `<loc>` 含新 slug（前值 95 + 12-25 的 forest-creatures + 本页）；`/guides` 列出新页 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**：`shiftatmidnightwiki/content/guides/gpu-crash-pc-restart-guide.md`（新）、`shiftatmidnightwiki/public/images/gpu-crash-pc-restart-guide-flow.svg`（新，建议 `git add -f`）、`logs/expand-shiftatmidnightwiki-2026-12-25.md`、`logs/seo-fix-shiftatmidnightwiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 3 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-shiftatmidnightwiki.md` 头部日期为脚本当日输出（2026-12-25），内容 ERROR 0 / WARN 81。
- **网络限制**：Steam 新闻 API 首次返回被截断（16384 字节），重试后取回 39 条全量；Steam 讨论搜索页仍返回 Error 不可用，改从 General / Bugs / Feedback 分页列表抓取。Reddit 仍 403 不可达。
- **作者/事实标注**：`craash pc` 的 7800X3D + RX 9070 XT 为发帖人自述；Microsoft Q&A 为独立顾问读 minidump 的判断，非 NVIDIA 官方结论；GPU 上限 2400 MHz / 80% 来自 8-04 黑屏帖的社区玩家，非官方修复。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
