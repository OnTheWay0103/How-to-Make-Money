# QA (quick) — shiftatmidnightwiki — 2026-12-25

## 范围

- 本轮变更：新增 1 篇 `content/guides/gpu-crash-pc-restart-guide.md`；新增 1 个原创 SVG `public/images/gpu-crash-pc-restart-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/gpu-crash-pc-restart-guide
- 构建报告：`logs/expand-shiftatmidnightwiki-2026-12-25.md`（已读）

## 结果

**QA: ✅ PASS（1/1）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；新文件内无他站游戏名；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体全部来自来源原文：Steam 玩家 `Kain` / `GoldenSmack` / `SirensV` / `ShatteredPumpkin` / `Bloody Bubba` / `DjCesarWTF`、`craash pc` 发帖人 `Magicapple` 与回复 `Mannyrue`、8-04 帖 `Booty Warrior` / `starry dark` / `UnL1k3` / `Icy` / `War Inc.`、Microsoft Q&A `mecwithadot`、开发者徽章账号 `hermionekw`、更新作者 `Bun Muen`；数值（RTX 4090 / 4060 / 5060 Ti 16GB / 5080、7800X3D、RX 9070 XT、2400Mhz、80%、20 FPS）、日期均逐条对上来源；未编造开发者修复承诺或回复 |
| 引文核对（脚本） | ✅ | 正文 22 条带引号片段对 2026-12-25 抓取的 5 个来源页面（GPU 帖、craash pc 帖、置顶 Guide、8-04 帖、Microsoft Q&A）+ News API JSON 归一化后**全部命中（missing 0）**；截断引号（`...`）按前缀命中 |
| 来源 1：GPU 帖 `743820756921635419` | ✅ | 标题 `Anyone experiencing GPU crashes? :: Shift At Midnight General Discussions`；OP 时间戳 `19 December, 2026 @ 6:23:17 pm PST`（= frontmatter 所写 6:23:17 pm PST）；OP 原文含 `RTX 4090 … requiring a restarts due to the GPU becoming unresponsive`；6 回复，作者与时间：`GoldenSmack` 21 Dec 12:52、`Kain` 21 Dec 22:41、`SirensV` 22 Dec 08:29、`ShatteredPumpkin` 22 Dec 08:54、`Bloody Bubba` 22 Dec 13:13、`DjCesarWTF` 24 Dec 07:45 —— 与正文「六个回复 / 21-24 December / 22 日 `maaaaaaaassive fps issues` / 24 日 5060 20 FPS」一致；无开发者徽章回复 |
| 来源 2：`craash pc` 帖 `564793434686361129` | ✅ | 标题 `craash pc :: Shift At Midnight General Discussions`；OP `whole pc craashes have 7800x3d aand 9070xt other reports of this too`（`Magicapple`）；1 回复 `Mannyrue` `Known issue and yet they have not fixed it, Which is a shame :(`；时间戳 `2026-09-12T04:34:20Z` / `2026-09-12T15:27:38Z`（= 帖子 9-11 美西时间 / 回复 9-12），与 frontmatter「11 September / 1 reply 12 September」一致 |
| 来源 3：Steam News API 39 条 | ✅ | `count=39 total=39`；脚本扫描 `gpu / crash / bluescreen / restart / driver / power` —— `gpu` 0 命中、`crash` 仅 5 条（1.2 `Many bug fixes and optimizations`+结语、9-01 与 8-20 `Lots of various bug fixes and crash fixes`、7-29 `Various bug fixes and crash fixes`、7-23 `people who crash … cursor or any buttons`）、`restart`/`driver` 仅 2-23 demo 公告的无关语境（`the driver is a Doppelganger` / `restart from scratch`）→ 正文「没有公告点名 GPU 崩溃 / 蓝屏 / 驱动故障 / 整机重启」为**真**；最新条目 `STEAM AWARDS FINALIST` 2026-12-17 ✓；1.2 gid `1851729137134092` ✓，日期 2026-12-15 ✓，含 `Many bug fixes and optimizations` 与结语逐字 ✓，`discord.com/invite/shiftatmidnight` ✓ |
| 来源 4：置顶 Guide（Bugs 子版） | ✅ | `hermionekw` 帖；引文 `What platform you are playing on` / `If the issue is a crash or bug` / `Any images or videos to support` 逐字 ✓；发帖时间戳 `1784195055` = 2026-07-16 ✓；带 developer 徽章标记 ✓ |
| 来源 5：Steam 商店页 appdetails | ✅ | `Bun Muen`（dev）/ `Kwalee`（pub）/ `22 Jul, 2026`；`An online co-op detective horror for up to 3 players`；最低 `GTX 1050 Ti or Equivalent` + `DirectX: Version 11`；推荐 `GTX 1660 Ti (6GB) or Equivalent` + `DirectX: Version 12` ✓ |
| 来源 6：Microsoft Q&A | ✅ | 标题 `Video DXGNRL Fatal Error when playing games.`；`mecwithadot` 原文逐字含 `My screen blinks and the audio buzzes … Assasin's Creed Valhalla or Shift At Midnight`；`MSI Stealth 14 Studio A13VF` / `4060 RTX Laptop` ✓；顾问回复 `The minidumps indicate the driver "nvlddmkm.sys" as the cause of the crashes.` ✓；帖主称 `I have indeed used a DDU in safe mode …` ✓；日期 2026-09-14 ✓；`0x113 VIDEO_DXGKRNL_FATAL_ERROR` 链接存在 ✓ |
| 来源 7：8-04 黑屏帖 `582804662258785174` | ✅ | OP 时间戳 `4 August, 2026 @ 10:38:34 pm PST`；OP 原文逐字含 `Whenever I launch the game … monitor loses signal … The PC remains powered on … hard reset my PC every time`；`GPU: NVIDIA GeForce RTX 4060` / `Windows 10 (64-bit)` ✓；8 条回复（作者与时间）：Booty Warrior 8-15（RTX 4070，原文拼写 `40700`）、starry dark 8-16 `capped it to 2400Mhz made the game run stably`、Icy 8-29 `my CPU was overheatet`（`i7-10700F` / `RTX 4070`）、UnL1k3 9-07 `limiting the power usage of my GPU to 80%` = `only fix that worked for me`、War Inc. 8-20 与 9-21；无开发者回复 ✓。正文「a 5060 Ti owner / a 5080 owner」与原文 `5060Ti 16GB` / `Gigabyte RTX 5080 Aero OC` 对得上 |
| 改稿后的引号 | ✅ | 线上渲染 `becoming unresponsive` ×6（19 日 OP 引文与转述，原文）；`becomes unresponsive` ×2（仅一处正文列表项 `GPU becomes unresponsive, the game needs a restart.` 的 HTML + RSC 双份，为**转述非引号**，不构成引文失实，见「小注」） |
| 内部一致性 | ✅ | 与 `black-screen-stuck-kwalee-logo-guide`（PC 保持通电）、`mid-game-crash-black-screen-guide`（局内黑屏）、`pc-performance-guide`（`-dx11`/叠加层/校验）、`frame-drops-slow-items-fps-guide`、`stutter-fps-cap-not-working-guide` 分工一致，正文链回旧页；全站 grep `gpu crash` 仅新页命中，无冲突 |
| 来源层级 | ✅ | 9 条 frontmatter sources = Official 4 + Community 4 + Editorial 1；3 个 `[Unconfirmed]` + 多处 `[Community]`/`[Editorial]` 标注，无未标注的推断 |
| 写作规格 | ✅ | title 55 字符（40–60）；description 149 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 49 词（40–60）；lint 口径字母词 ~1,491–1,508（800–1,600，0 length WARN）；H2 8 / H3 5，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/gpu-crash-pc-restart-guide-flow.svg`（900×760，`role="img"` + `<title>`/`<desc>`，0 CJK，XML 可解析，10,567 bytes，线上 200 `image/svg+xml`）；正文 1 张表（6 行数据 + 表头，带来源标记）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 6 个（`black-screen-stuck-kwalee-logo-guide` / `mid-game-crash-black-screen-guide` / `pc-performance-guide` / `frame-drops-slow-items-fps-guide` / `stutter-fps-cap-not-working-guide` / `patch-notes-history`）均存在，块状数组；正文站内链接 8 条（4 个 slug），均存在 |
| 构建 | ✅ | 构建报告：`pnpm build` exit 0，102/102 static pages，`/guides/gpu-crash-pc-restart-guide` 已生成；部署 2 次（21:17:12 / 21:19:13，deploy-log 两行 `status:"ok"`） |
| 部署 / 线上验证 | ✅ | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app | tail -1` → 64.29.17.3；`curl --resolve` → HTTP **200**（77,541 bytes）；`<h1` 计数 **1**；H2 8；`<table` 1 / `<tr` 7；title = `Shift At Midnight GPU Crash: PC Restarts or Blue Screen · Shift At Midnight Wiki`；description meta 149 字符命中；SVG 引用 ×2；`Figure 1` ×2；广告容器 1 个（`id="container-b65f6a7ab0748041f49868e8975efb2c"`，与 stutter 页一致）；`/images/gpu-crash-pc-restart-guide-flow.svg` HTTP 200 `image/svg+xml` 10,567 bytes；sitemap HTTP 200，97 条 `<loc>` 含新 slug；`/guides` 列出新页 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --json` → exit 0，summary `{"errors":0,"warns":81}`；findings 中 `gpu-crash` 条目 0；81 条 WARN 均存量（canonical / title·description 长度），无新页条目 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → `✅ shiftatmidnightwiki`，exit 0 |
| lint | ✅ | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → `2 篇（本次改动）`，`0 ERROR / 1 WARN`（WARN 为 `forest-creatures-endless-guide.md` 存量超字数，非本轮文件） |

## 诚实标注

- 「没有官方公告点名 GPU 崩溃 / 蓝屏 / 驱动故障 / 整机重启」已用 News API 39 条全量扫描证实，正文逐处带 `[Official]` 归因；1.2 是否修复 → 标 `[Unconfirmed]`。
- 三条整机症状（断电 / 蓝屏重启 / GPU 无响应）逐条归 `[Community]`，并明确「do not treat them as one bug」。
- 2400 MHz / 80% 两个上限写明来自 8-04 **黑屏帖**（其中 PC 保持通电），并标 `[Unconfirmed]`「12 月帖玩家尚未报告是否有效」。
- Microsoft Q&A 明确写为「independent advisor」（非 NVIDIA 官方结论）；`craash pc` 的 7800X3D + RX 9070 XT 写为「poster's own setup」。
- 修复步骤全段标明「None of these is an official fix」。

## 小注（不阻断）

- 正文与表格写「GPU "becoming unresponsive"」时，(a) 正文 19 日引文用了 `becoming unresponsive`（原文），(b) 表格 / FAQ 中 1 处转述含 `becomes unresponsive` 未加引号（为转述而非引文），不构成引文失实。如主 Agent 愿意可统一为原文 `becoming`，属 🟢 措辞，不阻断。
- 手算英文词数（~1,491）与构建报告（1,508）差 ~17 词，是正则口径差异，均落在 800–1,600 内；lint 0 length WARN 为准。
- 构建报告称线上 IP `216.198.79.131 / 64.29.17.195`，本轮 QA 取到 `64.29.17.3`（Vercel 任一播 IP），页面内容一致，非缺陷。
- 来源 `Steam announcement — MAJOR UPDATE 1.2` 的 frontmatter URL 为 `store.steampowered.com/news/.../view/1851729137134092`：直接 curl 会落回通用 News Hub（无正文），但 gid 与 API 条目一致且内容逐字命中，URL 正确。
- `logs/qa-issues-{date}.json` 未写（本轮 0 🔴 / 0 🟡，无 P1 行需登记）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
