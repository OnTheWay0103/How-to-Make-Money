# 扩充记录 — shiftatmidnightwiki（2026-12-30 21:00 轮）

> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）
> 准入：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1502，状态=加码）

## 1. 所选问题

**「Shift At Midnight 图形设置项太少：玩家数出来只有约 3 个（分辨率 / gamma / V-Sync），另有帧率选项，没有纹理、阴影、特效滑条 → 常见的『把画质调低』解法在这里根本无从下手」**

- 玩家侧（2026-12-17 帖子，14 条回复）：OP `ShatteredPumpkin` 说 "game stutters like crazy on high end pc"；`HURTN4ASQUIRTN` 问 "Notice how bare bones the graphics settings are?"；`Bloody Bubba` 回 "there is like what. 3 settings we can change? it's like Bare minimum if that."；OP 列举 "yeah just resolution gamma and some other worthless thing right? oh yeah and vsync xD"，并称 "nothing really to change like literally nothing no texture quality particles bloom etc"。
- 玩家侧（2026-12-22 / 21 日）：`Bloody Bubba` "changing the FPS to 60, turning off VSynch, nothing fixes it"；`cautr` "VSync or Fullscreen/Borderless does not help fix this"。
- 官方侧：更新 1.2（12-15）只有 "Many bug fixes and optimizations"；39 条 Steam 公告全量重读无任何 graphics settings / settings menu 提及；商店页与 appdetails 系统需求未列设置项。
- 与站内共存：`stutter-fps-cap-not-working-guide`（12-24）讲 60 FPS 上限失效后的三件事；`frame-drops-slow-items-fps-guide`（12-15）讲高帧率物品慢动作；`pc-performance-guide`（8-5）讲 crash/性能通用排查 —— 均未从「设置菜单本身几乎没东西可调」这个角度写过。
- 搜索侧（GSC，12-01→12-28）：`shift at midnight lag`（4 曝光，位置 7.8）、`shift at midnight lagging`（1）、`how to reduce lag`（1）等无专页承接。

## 2. 新页

- 文件：`shiftatmidnightwiki/content/guides/graphics-settings-too-few-options-guide.md`
- title（60 字符）：`Shift At Midnight Graphics Settings: Why There's No Real Fix`
- description（153 字符）：`Shift At Midnight's settings menu is bare-bones: players count about 3 options, plus an FPS cap. No texture or shadow sliders, so what to change instead.`
- 字数（lint 口径）：约 1,379；首段 57 词（40–60）
- H1：1；H2 7 / H3 4（FAQ 4 问）
- 非文字元素：原创 SVG `public/images/graphics-settings-too-few-options-guide-flow.svg`（900×760，英文，`<title>`/`<desc>`，XML 通过，8,067 bytes，0 CJK）+ 1 张数据表（6 数据行，列头 Option players name / What it changes / Where the player said it / Source）
- related（块状数组 6 个，均存在）：`stutter-fps-cap-not-working-guide` / `frame-drops-slow-items-fps-guide` / `pc-performance-guide` / `gpu-crash-pc-restart-guide` / `controller-support-steam-deck-guide` / `patch-notes-history`
- 正文站内链接 4 个不同 slug：`stutter-fps-cap-not-working-guide`（2 次）、`frame-drops-slow-items-fps-guide`、`pc-performance-guide`
- 未改任何既有页

## 3. 来源（frontmatter `sources` 10 条 = Official 4 + Community 5 + Editorial 1）

| 层级 | 标题 | URL | 日期 |
|---|---|---|---|
| Community | Steam discussion — `game stutters like crazy on high end pc` (14 replies) | https://steamcommunity.com/app/3722330/discussions/0/743820496266684518/ | 12-17 发帖；至 12-25 回复；12-30 抓取 |
| Community | Steam discussion — `Constant Stuttering no matter what i do` | https://steamcommunity.com/app/3722330/discussions/0/743820933934976586/ | 12-22 发帖；12-30 抓取 |
| Community | Steam discussion — `Stutter/Physics Issues at FPS Higher than 60` | https://steamcommunity.com/app/3722330/discussions/0/743820756921803275/ | 12-21 发帖；12-22 回复；12-30 抓取 |
| Community | Steam discussion — `Are items supposed to slow down and like stutter when you drop them?` | https://steamcommunity.com/app/3722330/discussions/0/581678423012968861/ | 08-02 发帖；至 12-18 回复；12-30 抓取 |
| Community | Steam discussion — `Anyone experiencing GPU crashes?` | https://steamcommunity.com/app/3722330/discussions/0/743820756921635419/ | 12-19 发帖；至 12-24 回复；12-30 抓取 |
| Official | Steam store page — app 3722330 | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 12-30 访问 |
| Official | Steam appdetails — 系统需求 | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 12-30 访问 |
| Official | Steam announcement — `MAJOR UPDATE 1.2` | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 12-15 发布；12-30 重读 |
| Official | Steam News API — 39 条全量 | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 12-30 读取 |
| Editorial | 设置表 / 尝试顺序 / FAQ 综合 | https://shiftatmidnightwiki.vercel.app/guides/graphics-settings-too-few-options-guide | 12-30 |

引文逐条对 12-30 抓取的 5 个线程 HTML（comments_raw JSON 解码后）+ appdetails JSON + News API JSON 比对，全部命中。

## 4. 验证结果

| 项 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1502，状态=加码） |
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0（2 篇本次改动，全部通过） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（108 个静态页，含 `/guides/graphics-settings-too-few-options-guide`） |
| 本地渲染 | 检查 `.next/server/app/guides/graphics-settings-too-few-options-guide.html` | H1=1 / H2=7 / H3=6 / table=1 / tr=8 / SVG 引用 2 / `container-` 2 |
| 部署（第 1 次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（`shiftatmidnightwiki-ez892gs1i-...`；alias 读取「未知」，脚本提示看内容级验证） |
| 部署（第 2 次，QA 修正后） | 同上 | ✅ exit 0（`shiftatmidnightwiki-nwick9m9v-...`；`logs/deploy-log.jsonl` 追加 2 行 `status:"ok"`） |
| 线上验证 | `curl --resolve shiftatmidnightwiki.vercel.app:443:<IP>` | ✅ HTTP 200；title 正确；desc 158 字符；H1=1；H2=7；H3=6；table=1；tr=8；SVG 引用 2；广告容器 2；canonical 指向自身；引文命中（"collected 14 replies through 25 December 2026" / "resolution gamma and some other worthless thing" / "Many bug fixes and optimizations" / "Figure 1" / "Bottom Line"） |
| SVG 资源 | 同上 `/images/graphics-settings-too-few-options-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 8,067 bytes，与本地文件 diff 一致 |
| sitemap / `/guides` | curl | ✅ `sitemap.xml` 103 条 `<loc>` 含新 slug；`/guides` 列出新页（HTTP 200） |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（新页 0 条 ERROR；新页 `P-INTERNAL` WARN 已通过补足链接消除） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0（通过 1，失败 0） |

## 5. QA（quick，仅新页）

- 虚构检测：所有游戏特有名词（ShatteredPumpkin / Bloody Bubba / HURTN4ASQUIRTN / Ur face is my target / cautr / Meh / DjCesarWTF、RTX 4070 Ti / Ryzen 7 9850x3D / RTX 5060、Update 1.2、Pulse Scanner）均出现在 12-30 抓取的 Steam 线程 / appdetails / News API 原文中；无编造。
- 一致性：与 `stutter-fps-cap-not-working-guide`、`frame-drops-slow-items-fps-guide`、`pc-performance-guide` 的 60 FPS / V-Sync / 1080p 结论一致，未矛盾；官方系统需求与 appdetails 一致（GTX 1050 Ti min / GTX 1660 Ti rec）。
- 诚实标注：设置名称为玩家所报、非官方列表，正文已标 [Community] / [Unconfirmed]；"没有任何官方设置列表" 标 [Official]（基于 39 条公告 + 商店页 + appdetails 的扫描）。
- 模板残留：`check-site-residue` exit 0；无 CJK；无 TODO/FIXME；无 Hugo shortcode。
- 结论：**PASS**（无 ERROR、无虚构、无模板残留）。

## 6. 备注 / 待主 Agent 处理

- **未提交**（按任务要求由协调者 commit）：`shiftatmidnightwiki/content/guides/graphics-settings-too-few-options-guide.md`（新）、`shiftatmidnightwiki/public/images/graphics-settings-too-few-options-guide-flow.svg`（新）、`logs/expand-shiftatmidnightwiki-2026-12-30.md`（本文件）。
- 工具改动了工作区里其它文件，**未提交**：`logs/seo-fix-shiftatmidnightwiki.md`（`--report` 重写，日期 12-29→12-30）、`logs/whois-cache.json`（草稿/缓存抖动）、`logs/deploy-log.jsonl`（部署脚本追加 2 行）。
- 网络：steamcommunity 经 `--resolve 23.203.76.5` 可达；store.steampowered.com 需 `23.207.194.103` / `23.47.147.36`（`1.1.1.1` 给的 `104.83.198.104` 本轮超时）；Reviews API 302 未取到（未用）；Reddit JSON 403（本轮未用）。
- 本轮抓取原件在 `/tmp/shift-20261230b/`（仓库外临时目录，未删）。
- 未触碰：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`。
