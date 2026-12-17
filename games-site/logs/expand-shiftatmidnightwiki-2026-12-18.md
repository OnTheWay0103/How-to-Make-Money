# 扩充记录 — shiftatmidnightwiki（2026-12-18）

> 任务编号：EXPAND-2026-12-18-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1174，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论帖「Failed to load il2cpp」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581680955259058544/ | OP 2026-08-31；回复 2026-12-15 / 12-16；2026-12-18 抓取 | Chizkyy（8-31）：「I've just brought the game and ive had this error immediately but my friend is fine. I've tried common fizes such as deleting the game, verify its files, and see whether windows security has blocked it but nothing is working.」Arteia（12-15）：「Try solution from here, it helped me」并贴了另一个游戏（app 2139460）的 Steam 帖链接。RedclawCrimson（12-16）：「I am also having the same issue, hope the devs can fix this, I was able to play the game before the most recent update, and that when the il2cpp started showing up for me」。无开发者回复 |
| Steam 讨论帖「Loading game error」 | Community | https://steamcommunity.com/app/3722330/discussions/1/561424617165630313/ | 2026-12-16 发帖；2026-12-18 抓取 | Batman：刚在 Steam 买游戏就无法启动，报错「Failed to load il2cpp」；Windows 11 开启 Smart App Control；Event Viewer 显示 Event ID 3077，提示 Windows 阻止 GameAssembly.dll，原因是「does not meet the signing requirements」；已验文件、重装，问题仍在。0 回复 |
| Steam 公告「[IMPORTANT] Windows 11 Smart App Control Issue (Failed to load il2cpp)」（Loop Dungeon - Incremental，app 4621970） | Community（其他游戏官方） | https://steamcommunity.com/games/4621970/announcements/detail/688645594881722012 （经 https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4621970&count=100&maxlength=0&format=json 读取） | 2026-10-19 发布；2026-12-18 读取 | 另一位 Unity IL2CPP 游戏开发者说明：Windows 11 Smart App Control 把未签名的 `GameAssembly.dll` 判为不可信并阻止加载，导致「Fatal error: Failed to load il2cpp」；临时办法 Method 1（Steam 库 → 管理 → 浏览本地文件 → 全选 → 属性 → 解除锁定 → 应用 → 重启）、Method 2（Windows 安全中心 → 病毒和威胁防护 → 病毒和威胁防护更新 → 检查更新 → 重启）；永久修复是给 exe/DLL 做代码签名并更新 Unity 依赖。明确不是 Shift At Midnight 的官方声明 |
| Microsoft Learn Q&A「how to see why my files got blocked by smart app control」 | Community（平台文档） | https://learn.microsoft.com/en-au/answers/questions/6058327/how-to-see-why-my-files-got-blocked-by-smart-app-c | 2026-12-18 抓取 | CodeIntegrity 的 Event ID 3077 = 文件在 enforcement 模式下被阻止；3076 = 评估模式的「would block」；3089 = 被阻止文件的签名详情；路径 `Applications and Services Logs → Microsoft → Windows → CodeIntegrity → Operational`；应查看文件名/路径、PolicyName、PolicyId、ValidatedSigningLevel、VerificationError、Correlation ActivityID；SAC 没有「Allow this one app」例外；在 Windows 安全中心 → 应用和浏览器控制 → Smart App Control 设置里关闭会降低防护 |
| DriverEasy「Failed to load il2cpp error – 4 Fixes for Windows 10 & 11」 | Community（第三方排障站） | https://www.drivereasy.com/knowledge/failed-to-load-il2cpp-error-fixed/ | 2026-12-18 抓取 | 说明 `GameAssembly.dll` 是 Unity IL2CPP 后端生成的核心文件，错误在文件「missing, damaged, blocked, or cannot be loaded」时出现；触发原因含杀毒软件隔离、Windows 11 Smart App Control、缺 Microsoft Visual C++ Redistributable、过时的 BepInEx / MelonLoader（`winhttp.dll`、`doorstop_config.ini`）、安装损坏；重装可能无效（Windows 仍在拦截新下载的 DLL）；改过 mod 的安装验证文件可能覆盖修改文件 |
| Steam News API（app 3722330，39 条） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-18 读取 | 共 39 条。最新一条 2026-12-17「STEAM AWARDS FINALIST」是 Steam 大奖决赛通知 + 冬促 10% off，无补丁内容；最新玩法更新是 2026-12-15「MAJOR UPDATE 1.2」，结尾「Many bug fixes and optimizations」并请玩家到 Discord 报 bug；全部 39 条均未提及 il2cpp / Smart App Control / GameAssembly.dll / code-signing / 启动错误 |
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 2026-12-15 发布；2026-12-18 经 Steam News API 复核 | 开发者 Bun Muen；含 Endless 模式拆分等更新，结尾原文「Many bug fixes and optimizations」「If you come across any bugs or crashes, please join the discord and let me know! I'm only 1 guy, I can't find everything myself!」；无启动错误/IL2CPP/SAC 修复条目 |
| Steam 讨论帖（置顶）「PLEASE REPORT BUGS IN THE SUB FORUM」 | Official | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ | 2026-07-22 发帖；2026-12-18 抓取 | 开发者标识账号 hermionekw：要求到 Bugs 子版（discussions/1）报 bug、到 discussions/2 提反馈，并先阅读置顶 Guide 帖 |
| Steam 讨论帖（Bugs 版置顶）「Guide」 | Official | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 2026-07-16 发帖；2026-12-18 抓取 | 报 bug 需写清：平台、是崩溃还是 bug、附图片或视频 |
| Steam 商店页（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-12-18（沿用站内已存记录；本机直连 store 主机超时） | 开发者 Bun Muen / 发行商 Kwalee / 发售 22 Jul 2026；「An online co-op detective horror for up to 3 players」；无启动错误或 Smart App Control 排障说明 |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-19→12-16）「该写」候选 0 条；本次选题由 Steam 讨论区真实玩家反馈驱动，不依赖 GSC。

## 2. 所选问题

**「Shift At Midnight 启动报错 Failed to load il2cpp / Windows 11 Smart App Control 拦截 GameAssembly.dll」**——现有 80 篇中：
- `black-screen-stuck-kwalee-logo-guide` 只覆盖 Kwalee logo 卡住 / 启动后黑屏无信号；
- `mid-game-crash-black-screen-guide` 只覆盖进入 shift 后的游戏中崩溃；
- `pc-performance-guide` 只覆盖通用崩溃、卡顿、帧率与系统要求；
- `mods-guide` / `character-customization-guide` 只在 mod 语境提到 il2cpp（BepInEx IL2CPP），全文无任何页面提及「Failed to load il2cpp」、Smart App Control、Event ID 3077 或 GameAssembly.dll 签名拦截；
- Update 1.2（2026-12-15）上线后 24 小时内出现两个新报错帖（其中一人明确说更新前能玩、更新后才出现），另有 12-16 报告给出 Event Viewer Event ID 3077 的 Windows 系统级证据；属具体、可执行、现有页面未覆盖的启动阻断问题。

## 3. 新页

- slug：`failed-to-load-il2cpp-launch-error-guide`
- 文件：`shiftatmidnightwiki/content/guides/failed-to-load-il2cpp-launch-error-guide.md`
- title（51 字符）：`Shift At Midnight Failed to Load il2cpp: Launch Fix`
- description（157 字符）：`Shift At Midnight shows Failed to load il2cpp and will not launch? What players report after Update 1.2, how to check Smart App Control Event 3077 and fixes.`
- 字数：正文 1,463 split words（lint 口径字母词 1,371），800–1,500 口径内；首段 51 词（40–60）；1 个 markdown H1（渲染器丢弃首行，模板输出唯一线上 H1）
- 非文字元素（2 个）：
  1. 原创 SVG 诊断流程图：`shiftatmidnightwiki/public/images/failed-to-load-il2cpp-launch-error-guide-diagnosis.svg`（900×620，英文标注，`<title>`/`<desc>`，正文 `![alt](/images/...)` 嵌入 + Figure 1 图注）
  2. 1 张 5 行数据表（列头：Report / Date / What was reported / What it shows，每行对应真实 Steam 帖文或跨游戏开发者公告并带 [Community] 标注）
- related（块状数组，6 个均存在）：black-screen-stuck-kwalee-logo-guide / mid-game-crash-black-screen-guide / pc-performance-guide / mods-guide / save-system-and-cloud-guide / patch-notes-history
- 站内上下文链接：7 处、6 个目标：black-screen-stuck-kwalee-logo-guide、mid-game-crash-black-screen-guide、mods-guide、save-system-and-cloud-guide、pc-performance-guide、update-1-2-relaxed-hardcore-endless-guide

## 4. 来源清单（页面 frontmatter `sources`，共 11 条 = Official 5 + Community 5 + Editorial 1）

- Official — Steam News API（app 3722330，39 条，2026-12-18 读取）：最新 1.2（12-15）只有「Many bug fixes and optimizations」+ Discord 报 bug 邀请；12-17 为大奖通知；全部未提 il2cpp/SAC/GameAssembly/签名。
- Official — Steam 公告「MAJOR UPDATE 1.2」（2026-12-15）：原文引文与 Discord 报 bug 邀请。
- Official — Steam 置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」（hermionekw，2026-07-22）：Bugs 子版与反馈版指引。
- Official — Steam Bugs 版置顶帖「Guide」（2026-07-16）：报 bug 需填平台 / 崩溃或 bug / 图视频。
- Official — Steam 商店页（app 3722330，沿用站内已存记录）：开发者/发行商/发售日/3 人联机。
- Community — Steam 讨论帖「Failed to load il2cpp」（OP 2026-08-31 + 12-15/12-16 回复）。
- Community — Steam 讨论帖「Loading game error」（2026-12-16，Batman，Smart App Control + Event ID 3077）。
- Community — Steam 公告「[IMPORTANT] Windows 11 Smart App Control Issue (Failed to load il2cpp)」（Loop Dungeon - Incremental，app 4621970，2026-10-19；跨游戏开发者说明与临时办法）。
- Community — Microsoft Learn Q&A（CodeIntegrity Event 3077/3076/3089 含义、日志路径、SAC 无单应用例外、关闭降防护）。
- Community — DriverEasy「Failed to load il2cpp error – 4 Fixes for Windows 10 & 11」（GameAssembly.dll、通用原因与 mod/杀毒排查）。
- Editorial — 诊断流程图、报告表、修复顺序与 FAQ 综合整理。

**事实处理**：所有 Steam 帖文引文、作者、日期均与 2026-12-18 抓取的帖文原文逐条核对（含 OP 与回复作者/时间）；Loop Dungeon 公告明确标注为「另一个游戏」，未写成 Shift At Midnight 官方声明；Microsoft Q&A / DriverEasy 明确标注为通用平台/第三方资料；「Update 1.2 触发」标注为 [Unconfirmed]（仅 1 例玩家报告）；未编造任何版本号、修复承诺、代码签名时间表或未见于来源的数值；「1.2 后仍无官方修复/无公告提及」由 39 条 Steam News 全文检索支撑。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1174 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，2 篇改动全部通过，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 72（均为存量项） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0，`✓ Compiled successfully`，94/94 static pages，`/guides/failed-to-load-il2cpp-launch-error-guide` 已生成（内容修订后二次构建同样 exit 0） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0；共部署 2 次（首次 `shiftatmidnightwiki-5pzq6ivuo-zhaoq0103s-projects.vercel.app`，删去一句无来源的 Smart App Control 重新启用表述后重部署 `shiftatmidnightwiki-2v28oz9td-zhaoq0103s-projects.vercel.app`）；HTTP 200；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live` | ✅ exit 0，ERROR 0 / WARN 82 |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，通过 1/1 |
| 线上验证（新页） | `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → 64.29.17.131；`curl --resolve` | ✅ HTTP 200；`<title>Shift At Midnight Failed to Load il2cpp: Launch Fix · Shift At Midnight Wiki</title>`；description 157 字符命中；H1 计数 1；正文标记命中（「Event ID 3077」×4、「Loop Dungeon」×5、「Bottom Line」、「diagnosis.svg」）；修订句「check Microsoft's guidance for your Windows version」命中、旧句「older Windows 11 installs」不存在 |
| SVG 资源 | `curl --resolve ... /images/failed-to-load-il2cpp-launch-error-guide-diagnosis.svg` | ✅ HTTP 200，`image/svg+xml`，5,669 bytes |
| sitemap | `curl --resolve ... /sitemap.xml` | ✅ HTTP 200，89 条 `<loc>`（昨日 88 +1），含 `failed-to-load-il2cpp-launch-error-guide`；`/guides` HTTP 200 且含该 slug |
| 站点可达性 | curl `/`、`/ads.txt`、`/sitemap.xml`、`/guides` | ✅ 全部 HTTP 200 |
| QA quick | 本记录 §6 | ✅ PASS |

## 6. QA 结论（quick 自检）

**QA 结果: ✅ PASS**（新增 1 篇；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；新文件无占位符（TODO/FIXME/lorem/TBD）/他站残留；grep 中文泄漏 0（全英文，含 SVG）。
- **编造检测**：新页中所有玩家名（Chizkyy、Arteia、RedclawCrimson、Batman）、日期、引文均与 2026-12-18 抓取的 Steam 帖文原文核对一致；Loop Dungeon 公告明确标为其他游戏开发者说明；Microsoft Learn Q&A / DriverEasy 的事实为 2026-12-18 实抓内容；无虚构数值、修复承诺或版本号；1.2 触发关系与跨游戏办法均标 `[Community]` / `[Unconfirmed]` / 非本游戏官方确认。
- **内部链接与 related**：related（6 个）与正文站内链接（7 处 / 6 个目标）全部存在；related 为块状数组（lint 已验）。
- **写作规格**：title 51 字符（40–60）；description 157 字符（140–160）；markdown H1 = 1（线上 H1 = 1）；首段 51 词（40–60）；正文 1,463 split words / 1,371 lint words（800–1,500 口径内）。
- **非文字元素**：原创 SVG 流程图（英文标注 + alt + Figure 1 图注，线上 200 `image/svg+xml`）+ 5 行有列头数据表（每行带来源/层级标注）；未用竞品截图或 AI 假游戏画面。
- **来源**：frontmatter `sources` 11 条 = Official 5 + Community 5 + Editorial 1，满足 ≥2 独立来源且 ≥1 官方。
- **基建**：build exit 0；线上新页 200；H1=1；title/description 命中；SVG 200；sitemap 含新 slug（89 条）；`/guides` 列出新页；攻略页广告容器由 `check-ad-slots --live` 验证 pass 1/1；`seo-check --live` exit 0 ERROR 0 / WARN 82；GA4 ID 非占位（G-M8577QD2NQ）；GSC 验证文件存在；`SITE_CONFIG.name` = Shift At Midnight Wiki。
- **一致性**：与 `black-screen-stuck-kwalee-logo-guide`（logo 卡住/黑屏无信号）、`mid-game-crash-black-screen-guide`（游戏中崩溃）分工明确并互相链接；「1.2 无官方 il2cpp 修复」与 39 条 Steam News 一致；未改其他攻略页。

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：共部署 2 次（第 1 次 `shiftatmidnightwiki-5pzq6ivuo-zhaoq0103s-projects.vercel.app`；删去一句无来源引用的「旧版 Windows 11 关闭 SAC 后需重置才能重开」表述并改引 Microsoft 指引后，二次构建并部署为 `shiftatmidnightwiki-2v28oz9td-zhaoq0103s-projects.vercel.app`）。脚本内 `vercel inspect` 3 次仍取不到生产别名（显示「未知」），但生产域已用 `curl --resolve` 内容级验证（新页 200 + 最新修订句 + title/description + H1=1 + SVG 200 + sitemap 89 条含新 slug + `/guides` 含新 slug），alias 实际正确。`rootDirectory PATCH` 仍报失败，脚本按设计忽略。`logs/deploy-log.jsonl` 由部署脚本自动追加 2 行。
- **store 可达性**：本机直连 `store.steampowered.com` 超时，Steam 商店页事实沿用站内已存官方记录，公告与讨论帖经 `api.steampowered.com` 与 `steamcommunity.com` 当日实抓复核。
- **扩充记录位置**：按项目 `CLAUDE.md` 规则，运行产物放 `logs/`；本记录落在 `logs/`。按任务要求未写 `logs/qa-report.md`，QA 结论写入本记录 §6。
- **未触碰**：未做 git commit/push（由主 Agent 统一提交）；未触碰 `logs/expand-daily.json`、`logs/qa-report.md`、`keyword-results/*`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、其他站点；未改其他攻略页；未删改无关文件（`logs/deploy-log.jsonl` 仅由部署脚本自动追加）。
- **新增资源入库提示**：`shiftatmidnightwiki/public/images/failed-to-load-il2cpp-launch-error-guide-diagnosis.svg` 为新增 `public/` 资源，主 Agent 提交时按 `CLAUDE.md` 规则注意用 `git add -f`（`~/.gitignore_global` 的 `Public/` 规则可能静默排除 `public/`）。
