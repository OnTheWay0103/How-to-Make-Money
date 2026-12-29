# QA (quick) — sephiriawiki — 2026-12-30 04:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/save-file-loading-error-recovery-guide.md`；新增 1 个原创 SVG `public/images/save-file-loading-error-recovery-guide-flow.svg`；未改任何既有页
- 线上：https://sephiriawiki.vercel.app/guides/save-file-loading-error-recovery-guide
- 构建报告：`logs/expand-sephiriawiki-2026-12-30-0400.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs sephiriawiki` → `✓ sephiriawiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符（SVG 用 python 计数 = 0）；无 TODO/FIXME/lorem/TBD、无 `{{` 占位符 |
| lint | ✅ | `node scripts/lint-guides.mjs sephiriawiki --changed` → exit 0，0 ERROR / 0 WARN（新页） |
| 事实标注 | ✅ | 关键事实均有来源：开发者回复 `When that message appears, please choose No…`（Steam `Save file loading error` 帖 `[developer]` 回复，10 Nov 2026）、两个文件夹路径（同帖）、`When Progress Disappears` / `backup_date.sav` / `SLOT1.sav`（置顶 Technical Support FAQ）、log 覆盖说明（置顶 bug 报告模板）、1.0.24 / 1.1.5 / 1.1.0 Beta 行（News API 原文） |
| 引文逐字核对 | ✅ | 逐句对 12-30 抓取原件核验：`When that message appears, please choose No. Your save is only replaced if you choose Yes, so the original files are still there.`、`Please zip the two folders below and email them to team.horay.game@gmail.com. You can paste each path into the File Explorer address bar.`、`We'll try to repair your save with those files. If we can't, we can make a save that matches your progress and send it to you.`、FAQ `Go to %USERPROFILE%\Saved Games\Sephiria\ folder` / `Change the file name to SLOT1.sav.` / `This may be a problem caused by the inability to create save files.` / `OneDrive synchronization may prevent proper permission settings.`、模板 `Log and crash reports:` / `Save files:` / `The log is overwritten every time you launch the game. Please copy it before starting Sephiria again.` / `Player-prev.log is the log from the previous session. Sending both is safest.` / `If it is not there, please also check this path`、1.1.5 三行与 1.0.24 / 1.1.0 引文——均在原件中逐字命中（已用脚本 grep 核） |
| 官方 vs 社区区分 | ✅ | 开发者回复标 `[Official, Steam thread]`（`[developer] MegurinE`）；OP 弹窗措辞标 `[Community]`；`backup_date.sav` 改名法标 `[Official — Technical Support FAQ]`；1.1.5 措辞 `improved` 未扩写为「已彻底修复」；「选 No 后游戏做什么」明确标 Unstated in the sources |
| 版本号 / 日期 | ✅ | 1.0.24 = 7 Aug 2026；1.1.0 Beta = 29 Oct 2026；1.1.5 = 4 Dec 2026；OP 6 Nov 2026；dev 回复 10 Nov 2026；FAQ 置顶 25 Aug 2025；模板置顶 11 Aug 2026（均为 Steam 页面/News API 的日期） |
| 写作规格 | ✅ | title 59 字符（40–60）；description 159 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 51 词（40–60）；lint 词数 **1,567**（800–1,600 内）；H2 9，无跳级；站内链接 3 条（`/guides/save-file-guide`、`/guides/crash-launch-black-screen-fix-guide`、`/guides/mid-run-save-guide`） |
| 非文字元素 | ✅ | 原创 SVG `public/images/save-file-loading-error-recovery-guide-flow.svg`（900×620，英文，`<title>`/`<desc>`，xmllint 通过，6,690 bytes，0 CJK；线上 200 `image/svg+xml` 6,690 bytes，与本地 `cmp` 一致）+ 4 张数据表（渲染 `<tr>` 合计 17）；未用竞品截图或 AI 假游戏画面 |
| 内部链接与 related | ✅ | related 5 个（`save-file-guide` / `mid-run-save-guide` / `crash-launch-black-screen-fix-guide` / `stuck-soft-lock-recovery-guide` / `coop-freeze-recovery-guide`）均存在、块状数组；正文 3 个落点均存在；线上 `/guides` 列表与 sitemap 均含新页 |
| 来源 | ✅ | 10 条 `sources` = Official 6 + Community 3 + Editorial 1；全部有 URL + 日期（含 accessed 2026-12-30）；`1.0.24` 用 News API 返回的 feed URL（已注明） |
| 重复 / 自噬 | ✅ | 与 `save-file-guide`（备份/恢复/云同步）、`mid-run-save-guide`（quit vs Forfeit、版本边界）、`crash-launch-black-screen-fix-guide`（启动崩溃）分工；不重复 12-29 两轮页 |
| lint / residue | ✅ | 同上 exit 0 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上可见 `<div id="container-` ×1 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → **exit 0**，ERROR 0 / WARN 103；findings 中 `save-file-loading-error-recovery` 0 条；无结构层 ERROR |
| 线上验证 | ✅ | `dig +short @1.1.1.1 sephiriawiki.vercel.app` → `216.198.79.195`（第 2 次部署 `sephiriawiki-jn2mmi3vj`）；`curl --resolve sephiriawiki.vercel.app:443:216.198.79.195 https://sephiriawiki.vercel.app/guides/save-file-loading-error-recovery-guide` → **HTTP 200**，79,241 bytes；`<h1` ×1；H2 10；`<tr>` 17；tables 4（构建产物）；ad container 1；`<title>` = `Sephiria Save File Loading Error: Pick No, Then Email Saves · Sephiria Wiki`；canonical 指向自身；Verification 段含新 Community 文本 |
| sitemap | ✅ | 生产域 `/sitemap.xml` → HTTP 200，**61** 条 `<loc>`，含 `save-file-loading-error-recovery-guide` 1 次；`/guides` → HTTP 200 含新 slug |
| 线上 SVG | ✅ | 生产域 `/images/save-file-loading-error-recovery-guide-flow.svg` → HTTP 200，`image/svg+xml`，6,690 bytes（与本地 `cmp` 一致） |
| JSON-LD | ✅ | 线上 `Article` 块 `headline` = 新 title，`description` 与 frontmatter 一致 |

## 诚实标注

- 弹窗完整措辞来自 Community OP 的引述（`Save file loading error` 帖，6 Nov 2026），非官方文档原文；开发者回复逐字原文引用。
- 「选 No 之后游戏会不会继续走下去」无来源说明，正文表格标注 Unstated in the sources。
- 「1.1.5 是否彻底修复」按原文写 `improved`，未扩写为已 solved。
- 1.0.24 的 URL 为 News API 返回的 feed URL（`steamstore-a.akamaihd.net/news/externalpost/...`），已在正文/记录注明。
- `Steam lnitialize failure` 帖 OP 正文只有一个 `.`，只作日期/邻近记录，不引为事实；韩文帖只按标题+OP 内容转述，不当作英文弹窗原文。
