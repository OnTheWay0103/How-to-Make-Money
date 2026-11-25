## QA Report — 2026-11-21 04:xx CST

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇新增 guide（shiftatmidnightwiki / emotion-scanner-missing-guide）
- 结果: ✅ 全部通过（0 阻断 / 0 警告）

### 变更
- 新增: `shiftatmidnightwiki/content/guides/emotion-scanner-missing-guide.md`（1,600 词 lint 口径，10 条来源：Official 5 / Community 4 / Editorial 1）
- 交接记录: `.agent/expand-shiftatmidnightwiki-2026-11-21.md`

### 内容审核
| 项 | 结果 |
|---|---|
| 虚构检测 | ✅ 通过。核心名词（Emotoscope / emotion scanner tablet / 开发者账号 hermionekw）均可在站内既有页或 Steam 帖复核；无 PvP/DLC/New Game+ 类编造 |
| 预部署修正 | ✅ 建站稿曾写「2025 restock crate 穿过 checkout scanner」一条无来源断言，主 Agent 核对 bug-fixes 页无此记录后**已删除**再发布 |
| 模板残留 | ✅ 无其他游戏名残留（deploy 步骤 0b + 手工 grep 双重确认） |
| AI 套话/占位 | ✅ 无 |
| 诚实标注 | ✅ [Official]/[Community]/[Editorial] 三级标注；「官方名是否为 Emotoscope」「首次使用卡死是否属同一 bug」「是否有修复」均明确标未确认 |
| 内部一致性 | ✅ 与 doppelganger-guide（Emotoscope 小节）、bug-fixes（ID 扫描仪 Night 12）区分清楚，不冲突 |

### 基建检查
| 站点 | Build | Deploy | Sitemap | GA4 | GSC | SEO | AdSlots |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ exit 0 | ✅ 线上新页 200 | ✅ 含新 slug（64 URL） | ✅ G-M8577QD2NQ | ✅ google12f8715471cef7b7.html | ✅ ERROR 0 / WARN 87 | ✅ 通过 |

### 说明
- `seo-check --live` 报 ERROR 0 / WARN 87；WARN 为站内既有页的 title/description 长度、少词、静态页 canonical 缺口，按 2026-10-29 决定暂不处理。
- 首次 `vercel deploy` 因本机 DNS 把 `api.vercel.com` 解析到死 IP（76.76.21.21）而 `fetch failed`；用进程内 `dns.lookup` 覆写（`NODE_OPTIONS=--require`）指向可用 IP 后，CLI 刷新会话并部署成功。详情见本轮摘要「待人工/基础设施」。
- 无 🔴 阻断项，可提交。

## QA Report — 2026-11-25 21:xx CST

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇 guide（shiftatmidnightwiki / black-screen-stuck-kwalee-logo-guide，本轮扩充）
- 结果: ✅ 全部通过（0 🔴 / 0 🟡）

### 虚构检测（逐条对源）
- 开发者原话 4 句、两位玩家的 GPU 修复线索（2400MHz / 功耗 80%）、`sfc /scannow`、等待时长（4–5 分钟 / 20+ 分钟 / 约一小时）、重启 Steam 的有效性分歧、8 月 1 日恢复案例，均回读 Steam 原帖核实；原研究给的日期有误，已按原帖更正为 **2026-07-27**（Kwalee 卡屏）与 **2026-08-04**（无信号黑屏）。
- 官方补丁措辞（"Lots of various bug fixes and crash fixes" / "Various bug fixes and crash fixes" / "people who crash, and are then unable to interact with the cursor or any buttons in the game."）逐字回读 Steam RSS 核实。
- 未采信竞对攻略站与搜索摘要（含 allthings.how 等 AI 修复站）作为事实来源；未引用无法核实的「删 Kwalee 文件夹」步骤，改写成备份存档的警告。
- 全文无官方未发布的修复方法；每条修复均标 [Community]，官方口径单列一段。

### 内部一致性
- 未宣称游戏引擎（站内旧页写 Unity、第三方口径不一），避免不一致断言。
- 存档路径与 save-system-and-cloud-guide 一致。

### 基建健康
| 站点 | Build | Deploy | Sitemap | GA4 | GSC | SEO | AdSlots |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ exit 0（74 路由） | ✅ 新页线上 200、H1=1、广告容器 2 | ✅ 69 URL（含新 slug） | ✅ G-M8577QD2NQ | ✅ google12f8715471cef7b7.html | ✅ ERROR 0 / WARN 87 | ✅ 通过（--live） |

### 说明
- 新页指标：title 56 字符、description 159、首段 53 词、正文约 1,915 词、站内链接 9 条、sources 5 条（2 Official / 2 Community / 1 Editorial）。
- WARN 87 与改前基线相同（77 本地 / 87 线上），新页未新增任何 WARN/ERROR；canonical 与 title/description 长度按 2026-10-29 决定暂不处理。
- 无 🔴 阻断项，可提交。

## QA Report — 2026-11-26 扩充轮

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇 guide（shiftatmidnightwiki / mid-game-crash-black-screen-guide，新增）
- 结果: ✅ 全部通过（0 🔴 / 0 🟡）

### 虚构检测（逐条对源）
- 开发者回复「Thanks for reporting this, we are looking into this issue!」（hermionekw，2026-08-03）、7 位玩家短引文、发帖/回复日期、11-11 单人报告的硬件（i9-14900HX / 64GB / RTX 4080 Laptop / DX12）与已尝试步骤，均回读 Steam 原帖核实。
- 官方三条公告措辞逐字回读 Steam News API 核实：「Lots of various bug fixes and crash fixes」「If you come across any bugs or crashes, please join the discord and let me know!」「Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.」
- 未编造补丁号、崩溃率、成因或主机版结论；`-dx11`、GPU 降频/功耗限制均标为通用或未证实，未写成官方修复。
- 未把竞对攻略站/搜索摘要当事实来源；正文明确区分「启动黑屏」与「局内崩溃」两个故障。

### 内部一致性
- 存档路径 `%USERPROFILE%\AppData\LocalLow\Kwalee\ShiftAtMidnight` 与 save-system-and-cloud-guide 一致。
- 启动黑屏（Kwalee logo）与局内黑屏的边界与 black-screen-stuck-kwalee-logo-guide 一致，互链不冲突。
- 未宣称游戏引擎；未给「已修复」结论。

### 诚实标注
- 官方 / 社区 / 编辑三层标注；文末「What we could not confirm」列 5 项未确认。
- sources 7 条：3 Official（7/23、8/20、9/1 公告）+ 3 Community（含开发者回复的主帖、10 月 co-op 帖、11/11 单人帖）+ 1 Editorial。

### 基建健康
| 站点 | Build | Deploy | Sitemap | GA4 | GSC | SEO | AdSlots |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ exit 0（75 路由） | ✅ 线上新页 200、H1=1、sitemap 含新 slug | ✅ 含新 slug | ✅ G-M8577QD2NQ | ✅ google12f8715471cef7b.html | ✅ ERROR 0 / WARN 87 | ✅ 通过（部署前 + --live） |

### 说明
- 新页指标：title 57 字符、description 158、首段 52 词、正文 2,974 词、站内链接 10 条（6 个目标全部存在）、sources 7 条。
- 部署：首次 `vercel deploy` 报 `fetch failed`（本机 DNS 把 api.vercel.com 解析到死 IP 76.76.21.21）；用 `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs` 进程内覆写 dns.lookup 到 76.76.21.9、先跑 `vercel whoami` 刷新会话后重试成功。`vercel inspect` 3 次取不到 alias，改用 dig + curl --resolve 直验生产域名：新页 200、H1=1、sitemap 含新 slug。
- WARN 87 与改前基线一致，新页未新增 ERROR/WARN；canonical 与 title/description 长度按 2026-10-29 决定暂不处理。
- 无 🔴 阻断项，已部署。
