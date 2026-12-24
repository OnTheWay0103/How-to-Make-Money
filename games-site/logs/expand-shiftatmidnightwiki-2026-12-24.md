# 扩充记录 — shiftatmidnightwiki（2026-12-24）

> 任务编号：EXPAND-2026-12-24-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

## 1. 选题依据（complaint-driven，先跑）

2026-12-24 抓取 Steam 讨论区（General / Bugs / Feedback 分页列表 + 帖内正文）与 Steam 官方源：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Constant Stuttering no matter what i do` | Community | https://steamcommunity.com/app/3722330/discussions/0/743820933934976586/ | 2026-12-22 发帖；12-24 抓取 | Bloody Bubba：`changing the FPS to 60, turning off VSynch, nothing fixes it`；`Which the demo had NO issues btw`；0 回复 |
| Steam 讨论 — `game stutters like crazy on high end pc` | Community | https://steamcommunity.com/app/3722330/discussions/0/743820496266684518/ | 12-17 发帖（回复至 12-22）；12-24 抓取 | 9 回复；`its badly optimized, very poorly`；`Same here. i guess i got what you call a "High end PC" and it sutters constantly`；对照回复 `Runs perfectly fine on my 2 year old PC on 1440p` |
| Steam 讨论 — `Stutter/Physics Issues at FPS Higher than 60` | Community | https://steamcommunity.com/app/3722330/discussions/0/743820756921803275/ | 12-21 发帖；12-24 抓取 | cautr：`At FPS higher than 60... stutter every time I hover over an interactable object`；`The issue disappears when FPS is capped to 60`；回复：`down to 30 and it hasn't done anything` |
| Steam 讨论 — `FPS drops`（Bugs 子版，开发者徽章回复） | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394715310/ | 7-22 发帖（回复至 10-11）；12-24 抓取 | Starving11：`FPS drops to 40-30 FPS or lower, when looking at objects you can interact with`；开发者徽章账号 sarahmkwalee：`We can log this to be looked in to!`；回复 `lowering the game resolution to 1080p`、`outline shader doesn't perform well at higher resolutions`、`only items that I throw... 12-15 fps` |
| Steam 讨论 — `Huge frame drops about 3/4ths of the time when hovering over anything interactable` | Community | https://steamcommunity.com/app/3722330/discussions/0/581680664978504939/ | 8-26 发帖；12-24 抓取 | RTX 5070/i5-14600K 发帖；mucky：`I think the outline shader on items causes huge performance issues on higher resolutions. It made the game unplayable at 4k. Still had some issues with it at 1440p, but totally fine at 1080p.`；`flamethrower causes lag spikes too. Drop to 15 for few seconds` |
| Steam 讨论 — `Are items supposed to slow down and like stutter when you drop them?` | Community | https://steamcommunity.com/app/3722330/discussions/0/581678423012968861/ | 8-02 发帖（回复至 12-18）；12-24 抓取 | `This seems to happen whenever the game runs over 60fps`；V-Sync 对一人有效、对两人无效 |
| Steam 讨论 — `Refund Request - Multiplayer crashes constantly + single-player stuttering...` | Community | https://steamcommunity.com/app/3722330/discussions/1/564796840407632325/ | 10-17 发帖；12-24 抓取 | `single-player mode also experiences noticeable stuttering and FPS drops` |
| Steam News API — 39 条全量 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 12-24 读取 | 39 条全量：`stutter`/`frame rate`/`fps` 0 命中；`optimizations` 仅 1 条 = `MAJOR UPDATE 1.2`（12-15）的 `Many bug fixes and optimizations` |
| Steam 公告 `MAJOR UPDATE 1.2` | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 12-15 发布；12-24 复核 | 唯一性能句 `Many bug fixes and optimizations`；结尾 `If you come across any bugs or crashes, please join the discord and let me know!` |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 12-24 访问 | Bun Muen / Kwalee / 2026-07-22；无任何 stutter / FPS cap 提及 |

**所选问题**：**「Shift At Midnight 卡顿：60 FPS 上限 + 关 V-Sync 之后仍然卡顿怎么办」** —— 12 月中下旬 Steam 讨论区高频、具体、且旧页没有回答的痛点（旧页只教「cap 60 就修好悬停/掉落卡顿」）。

**查重**：`frame-drops-slow-items-fps-guide`（12-15）写的是「>60 FPS 悬停/掉落慢动作 + cap 60 通常有效」；`pc-performance-guide`（10-30）写崩溃/黑屏/VRAM/network 等；`controller-support-steam-deck-guide` 写手柄/Deck。**没有**任何页回答「cap 60 + V-Sync off 后仍卡顿」的 12 月新投诉与后续步骤。新页 slug：`stutter-fps-cap-not-working-guide`，与旧页分工明确并回链旧页。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/stutter-fps-cap-not-working-guide.md`
- title（57 字符）：`Shift At Midnight Stutter: When a 60 FPS Cap Won't Fix It`
- description（148 字符）：`Shift At Midnight stutter that survives a 60 FPS cap and V-Sync off? What Dec 2026 players reported, the fixes beyond the cap, and how to report it.`
- 字数：lint 口径字母词 **1,600**（800–1,600 内，0 length WARN）；首段 **54 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 10 / H3 6，无跳级。
- 非文字元素：原创 SVG `public/images/stutter-fps-cap-guide-flow.svg`（900×700，英文，`<title>`/`<desc>`，0 CJK，XML 通过）+ 1 张 5 行数据表（Step / What / Who reported / Caveat）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`frame-drops-slow-items-fps-guide` / `pc-performance-guide` / `controller-support-steam-deck-guide` / `bug-fixes-stuck-items-softlocks` / `update-1-2-relaxed-hardcore-endless-guide` / `patch-notes-history`
- 正文站内链接：`frame-drops-slow-items-fps-guide`、`pc-performance-guide`、`multiplayer-faq-guide`、`controller-support-steam-deck-guide`（均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 11 条 = Official 3 + Community 7 + Editorial 1）

- **Official ×3**：Steam 公告 `MAJOR UPDATE 1.2`；Steam News API 39 条全量扫描；Steam 商店页 appdetails。
- **Community ×7**：7 条 Steam 讨论帖（见 §1 表），含开发者徽章回复帖 `FPS drops`。
- **Editorial ×1**：triage 表、步骤顺序、FAQ 综合。
- **引文核对**：全部引文对 12-24 抓取原件归一化/去标签逐条命中（2 处转述引号已在改稿中修正为逐字原文并重部署）。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 1 WARN（`endings-explained-guide.md` 存量 h1 告警，非本轮文件） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 71（均存量） |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（100/100 static pages，`/guides/stutter-fps-cap-not-working-guide` 已生成） |
| 部署 | `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs zsh deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0 ×2（04:07:28 初版 → `...-2i0zvcql2-...`；04:08:59 修正引号后 → `...-2uqass5dp-...`）；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 2 行 `status:"ok"` |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 81（均存量，新页无条目）；无结构层 ERROR |
| 广告位（本地/线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki [--live]` | ✅ exit 0；`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.67；`curl --resolve` | ✅ HTTP 200（79,333 bytes）；title/description 命中；H1=1；H2=10；tables=1；tr=6；SVG 引用 2；广告容器 1；`Two posters describe` / `Constant Stuttering` / `We can log this to be looked in to` / `Many bug fixes and optimizations` 命中 |
| SVG 资源 | `curl --resolve ... /images/stutter-fps-cap-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 7,120 bytes |
| sitemap / `/guides` | curl | ✅ 95 条 `<loc>`（前值 94 +1）含新 slug；`/guides` 列出新页；首页 200 |
| QA quick | `logs/qa-expand-shiftatmidnightwiki-2026-12-24.md` | ✅ PASS |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**：`shiftatmidnightwiki/content/guides/stutter-fps-cap-not-working-guide.md`（新）、`shiftatmidnightwiki/public/images/stutter-fps-cap-guide-flow.svg`（新，建议 `git add -f`）、`logs/expand-shiftatmidnightwiki-2026-12-24.md`、`logs/qa-expand-shiftatmidnightwiki-2026-12-24.md`、`logs/seo-fix-shiftatmidnightwiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 2 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-shiftatmidnightwiki.md` 头部日期为脚本输出的 2026-12-23（沿用），内容 ERROR 0 / WARN 81。
- **网络限制**：Reddit 仍 403 不可达；Steam 讨论搜索页返回 Error 不可用，改从分页列表抓取。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页；未 git add / commit / push。
