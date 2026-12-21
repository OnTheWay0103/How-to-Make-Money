# 改写记录 — shiftatmidnightwiki / story-walkthrough（2026-12-21）

> 任务编号：REWRITE-2026-12-21-shiftatmidnight
> 站点：`shiftatmidnightwiki`（Shift At Midnight）
> 目标页：`shiftatmidnightwiki/content/guides/story-walkthrough.md`
> URL：`https://shiftatmidnightwiki.vercel.app/guides/story-walkthrough`（slug 未改，未删页）
> 触发：`keyword-results/命中率分析.md`「掉流量的三页（复盘轮指定：优先改写，不是加页）」#1 —— PV 207、环比 -59%

## 1. Frontmatter 前后对比

| 项 | 改写前 | 改写后 |
|---|---|---|
| title | `Shift At Midnight Story Walkthrough: Complete 13-Night Guide`（60 字符） | `Shift At Midnight Story Walkthrough: 13 Nights & Endings`（56 字符） |
| description | 201 字符（超 140–160 口径） | `Complete 13-shift Shift At Midnight story walkthrough: every night's events and doppelgangers, the Night 12 call, the $250 True Ending rule and 2026 updates.`（157 字符） |
| updated / version | `2026-08-25` / `1.1` | `2026-12-21` / `2.0` |
| 正文 H1 | 0 个 markdown H1（首段为 `##`） | 1 个 `# Shift At Midnight Story Walkthrough: 13 Nights & Endings`（渲染后线上 `<h1>` = 1） |
| 正文词数（lint/SEO 口径） | 1,258 | 1,583（≥1,200；lint 800–1,600 区间内） |
| 首段词数 | —（原首段为欢迎语，不直接答问） | 47 词（40–60 口径内，直接答「13 shifts + 全文范围」） |
| related | 6 个 | 9 个（补 `all-doppelgangers-list` / `money-guide` / `update-1-2-relaxed-hardcore-endless-guide`，全部存在） |
| sources | 3 条无 URL/无日期 | 13 条含 URL + 抓取日期 + 原文摘录（Official 6 + Community 6 + Editorial 1） |

## 2. 事实更新（页面写于 2026-08-25，本轮核对到 2026-12-21）

自原页更新日以来，游戏官方更新与站点已确认事实变化：

- **2026-08-20「15 CUSTOMERS + BUG FIXES」**：15 名新顾客加入 **Story Mode 与 Endless Mode**；产品价格均一化（官方原文「Equalized product prices so getting true ending is less RNG」）；Steam 云存档；部分开局提示未随机化的问题修复。
- **2026-09-01「30 NEW CUSTOMERS + MORE」**：30 名新顾客加入 **Story Mode 与 Endless Mode**；新增电锯近战武器（其余项在公告中标注 ENDLESS MODE）。
- **2026-12-15「MAJOR UPDATE 1.2」**（截至 2026-12-21 最新玩法补丁；2026-12-17 最新公告为「STEAM AWARDS FINALIST」，非玩法）：
  - Endless Mode 拆分为 **Relaxed Endless**（关耐心、关配额）与 **Hardcore Endless**（开耐心；死亡/未达配额清空进度）——原页「Endless Mode beta runs on the same loop」已过时，已改写。
  - 所有模式（含 Story Mode）新增：2 名顾客/变体、13 名汽车顾客/变体、2 种袭击怪物、新拟态物件、新 Troublemaker、新 Thief、Laser Cannon、Pulse Scanner、Storage Room 升级、顾客耐心时间增加、**Anomaly Lens 与 Emotiscope 丢弃后消失**。
  - 标注「ENDLESS MODES ONLY」的 53 名顾客、6 个随机事件、Norbert 新登场、圣诞礼盒、2 种森林怪物只属 Endless，未写入 Story Mode 变化。
- **逐夜假人名单不再写成「稳定可规划」**：原页称「per-shift doppelganger lists are consistent enough to plan around」；因 2026-08-20 / 09-01 / 12-15 三次更新向 Story Mode 新增顾客（共 47 名：15 + 30 + 2/变体，另有 13 名汽车顾客），且社区页面明确说明 lineup 随种子变化，改写为「社区记录的参考节点，非固定脚本」并在多处标注 `[Community]`。
- **删除无官方依据的设定**：原页首段与 sources 称「rural 1993 American gas station in Midnight Town — Steam store page and official description」；2026-12-21 实取 Steam appdetails，商店页无 `1993` / `Midnight Town` 字样，改为「rural gas station」并移除虚假官方归属（同站其他页未改）。
- **Endless 解锁与时点**：保留官方「ENDLESS MODE (BETA): Infinite nights, only unlockable after completing story mode」（2026-07-21 公告），补注 Update 1.2 的 Relaxed/Hardcore 拆分并链接站内新页。
- **保留并明确分级的社区事实**：夜次脚本事件（Shift 2 发电机、Shift 4 气泵与老鼠、Shift 5 血雨/正确巴士、Shift 6 森林肢体、Shift 7 牙医/盗贼/Louisa Mari 名陷阱、Shift 9 音乐盒与假 Clyde、Shift 10 墓地任务与 $250 手术揭示、Shift 11 Andal Khan 名陷阱、Shift 12 自我替身与 Clyde 来电、Shift 13 群体战与 Clyde 终结牙医）、三结局条件与个人资金规则均标 `[Community]`；社区指南给出的 $10 日薪 + 10% 分成数值标 `[Unconfirmed]`（与站内 `money-guide` 一致，不写成官方数字）。
- **原页关于 Shift 13「some early community versions described "a stranger"」** 保留为括注（AllThings.How 2026-07-29 版仍写 "a stranger"），当前社区指南一致写 Clyde。

## 3. 来源（URL + 抓取日期）

### Official（6 条）
1. Steam News API — `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json`（2026-12-21 读取，39 条；本轮经 `--resolve api.steampowered.com:443:96.17.96.6` 取到）
2. Steam store page appdetails — `https://store.steampowered.com/api/appdetails?appids=3722330&l=english&cc=us`（2026-12-21 抓取，HTTP 200；本轮经 `--resolve store.steampowered.com:443:23.215.121.240`）
3. Steam 公告「I added PETS to Shift At Midnight!」— `https://steamcommunity.com/games/3722330/announcements/detail/1836506165580910`（2026-07-08 发布；2026-12-21 经 News API 复核）
4. Steam 公告「15 CUSTOMERS + BUG FIXES」— `https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914`（2026-08-20 发布；2026-12-21 复核）
5. Steam 公告「30 NEW CUSTOMERS + MORE」— `https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679`（2026-09-01 发布；2026-12-21 复核）
6. Steam 公告「MAJOR UPDATE 1.2」— `https://store.steampowered.com/news/app/3722330/view/1851729137134092`（2026-12-15 发布；2026-12-21 复核）

### Community（6 条，均为 2026-12-21 抓取）
1. CheckpointGuides「All Doppelgangers by Night」— `https://checkpointguides.com/shift-at-midnight-all-doppelgangers-night-list/`（发布 2026-10-10，更新 2026-10-12；Night 1–12 名单与「lineup 会变」提示）
2. CheckpointGuides「All Endings Guide」— `https://checkpointguides.com/shift-at-midnight-all-endings-guide/`（发布 2026-10-12；三结局表、个人资金、Night 12 来电、击杀真 Clyde 后果、Night 13 追逐）
3. shiftatmidnight.wiki「13-shift walkthrough」— `https://shiftatmidnight.wiki/guide/shifts/`（明确说明是常见种子而非固定脚本；Night 1/2/9 名单、Night 12 路由、Night 13 追逐）
4. shiftatmidnight.wiki「customers & NPCs」— `https://shiftatmidnight.wiki/guide/customers/`（2026-08/09 顾客新增、汽车顾客、Clyde 与 Norbert）
5. shiftatmidnight.co「Story Mode Roadmap」— `https://shiftatmidnight.co/guides/story-mode-roadmap/`（最后复核 2026-09-11；13 shifts 生成内容、四阶段框架）
6. AllThings.How「Speedrun Walkthrough: All 13 Shifts」— `https://allthings.how/shift-at-midnight-speedrun-walkthrough-all-13-shifts-and-the-true-ending/`（更新 2026-07-29；逐夜事件与 $250 揭示时点）

### Editorial（1 条）
- 站内 `https://shiftatmidnightwiki.vercel.app/guides/story-walkthrough`：阶段框架、更新对照表、路线图 Figure 1、checklist 与 FAQ 综合。

> 采集限制：WebFetch 对 Destructoid / Deltias 返回 403（未引用其正文）；`shiftatmidnightwiki.wiki` 的 walkthrough 内容与多方冲突且 Search 摘要提示可能不可靠，本轮未采用；Reddit 未使用。官方商店页与 News API 为本轮实取，公告引文逐条来自 2026-12-21 的 News API 响应。

## 4. 非文字元素

1. **原创 SVG 路线图（新增）**：`shiftatmidnightwiki/public/images/story-walkthrough-13-night-roadmap.svg`
   - 900×780，英文标注，`<title>`/`<desc>` + `role="img"`；含 13 夜四阶段（1–4 / 5–8 / 9–12 / 13）、每夜关键事件与假人、Night 12 抉择与 Night 13 结算三结局
   - 正文嵌入：`![Shift At Midnight 13-night story roadmap with four phases, per-shift beats, the Night 12 decision and the ending check](/images/story-walkthrough-13-night-roadmap.svg)` + Figure 1 图注
   - `xmllint --noout` 通过；CJK 0；线上 `/images/story-walkthrough-13-night-roadmap.svg` → HTTP 200，`image/svg+xml`，11,239 bytes
2. **数据表**：更新对照表（3 行 × 4 列，每行标 `[Official]`）、Night-by-Night Quick Reference（13 行 × 3 列）、Campaign Phase Overview（4 行 × 3 列）、Three Endings at a Glance（3 行 × 4 列）——线上共 4 张表 27 个 `<tr>`
3. 未使用竞品截图、未使用 AI 生成假游戏画面

## 5. 命令与退出码

| 步骤 | 命令 | 结果 |
|---|---|---|
| lint（全站） | `node scripts/lint-guides.mjs shiftatmidnightwiki` | ✅ exit 0，0 ERROR / 25 WARN（均为存量其他页缺 markdown H1；本页 0 告警） |
| lint（改动集） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，全部通过（5 篇：本页 + 同日他任务改动） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（无模板残留） |
| SEO（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 71（均存量；本页无告警） |
| 广告位（本地） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0（通过 1 / 失败 0） |
| 依赖安装 | `cd shiftatmidnightwiki && pnpm install` | ✅ exit 0（Already up to date） |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（Compiled successfully；97/97 static pages；`/guides/story-walkthrough` 已生成） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0；新部署 `https://shiftatmidnightwiki-frznjxpri-zhaoq0103s-projects.vercel.app`；`vercel inspect` 3 次仍取不到生产别名（显示「未知」），已按内容级验证；rootDirectory PATCH 失败按脚本设计忽略；`logs/deploy-log.jsonl` 追加 1 行；dashboard 已注册 |
| SEO（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 81（均存量项）；报告写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0（共 1 站，通过 1，失败 0） |
| 线上页面 | `dig +short shiftatmidnightwiki.vercel.app @1.1.1.1` → `216.198.79.195`；`curl --resolve ... /guides/story-walkthrough` | ✅ HTTP 200，102,470 bytes |
| 线上 SVG | `curl --resolve ... /images/story-walkthrough-13-night-roadmap.svg` | ✅ HTTP 200，`image/svg+xml`，11,239 bytes |

## 6. 线上验证（内容级）

- URL：`https://shiftatmidnightwiki.vercel.app/guides/story-walkthrough` → HTTP 200（IP 216.198.79.195，`--resolve`）
- `<title>`：`Shift At Midnight Story Walkthrough: 13 Nights &amp; Endings · Shift At Midnight Wiki`（新标题已生效）
- meta description：新描述已生效（原始 157 字符；HTML 实体转义后 162 字符）
- `<h1>` 数量：**1**
- 章节：H2 ×10、H3 ×20（无跳级）；新章节 `What Changed in Story Mode Since Launch` / 关键词 `Update 1.2`（20 次）/ `Relaxed`（8 次）均命中
- 非文字元素：SVG `<img>` 命中（含 alt，`story-walkthrough-13-night-roadmap.svg` ×2：img src + 内嵌引用）；`Figure 1` ×4；`<table>` 4、`<tr>` 27
- 广告容器：攻略页 `id="container-` **恰好 1**（`check-ad-slots --live` 通过）
- CJK 字符：0

## 7. QA 结论（quick，按 docs/agents/05 + 06）

**QA 结果：✅ PASS**（1 篇改写；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；本页 md 与 SVG 无 CJK / TODO / FIXME / TBD / lorem / Hugo shortcode / 外站链接 / 他站名残留。
- **编造检测**：所有具名实体（13 夜假人、Clyde、Norbert、Dentist、Herbert、Guillermo、Marionette 等）与数值（13 shifts、$250、$10/10% 标 `[Unconfirmed]`）均来自本轮 2026-12-21 抓取的官方公告/商店页与社区来源；官方 39 条公告中未提及的剧情人名均标 `[Community]`；删除了商店页不支持的「1993 / Midnight Town — Steam store page 官方」归属；未虚构补丁号、伤害数值或未公布日期。
- **写作规格**：title 56 字符（40–60）；description 157 字符（140–160）；markdown H1 = 1、线上 `<h1>` = 1；首段 47 词（40–60）；正文 1,583 词（≥1,200、lint ≤1,600）；站内攻略链接 9 个（全部存在）；related 块状数组 9 个（全部存在）。
- **来源**：frontmatter sources 13 条 = Official 6 + Community 6 + Editorial 1，满足 ≥2 独立来源且 ≥1 官方；全部带 URL 与日期。
- **非文字元素**：原创 SVG（英文标注 + alt + Figure 1 图注，线上 200 `image/svg+xml`，XML 校验通过）+ 4 张数据表（均带列头，更新表每行标来源）。
- **基建**：build exit 0（97 static pages）；deploy exit 0；线上 200、H1=1、新标题/新章节/SVG/表格命中；SVG 200；`seo-check --live` exit 0（ERROR 0 / WARN 81 均存量）；`check-ad-slots --live` exit 0。
- **一致性与范围**：未改 URL slug，未删页，未加 noindex；未触碰其他站/其他攻略页/`logs/expand-daily.json` / `keyword-results/CANDIDATE-POOL.md` / `lib/seo-config.ts` / `lib/adsterra-zones.ts`；未执行 git add / git commit；未杀进程。

## 8. 备注 / 待主 Agent 处理

- **提交清单（本任务新增/改动）**：
  - `shiftatmidnightwiki/content/guides/story-walkthrough.md`（改写）
  - `shiftatmidnightwiki/public/images/story-walkthrough-13-night-roadmap.svg`（新；注意 `git add -f` 避开全局 `public/` 忽略规则）
  - `logs/seo-fix-shiftatmidnightwiki.md`（seo-check `--report` 生成）
  - `logs/rewrite-2026-12-21-shiftatmidnight.md`（本文件）
  - `logs/deploy-log.jsonl`（部署脚本自动追加）
- **未解决的遗留**：无阻塞项。全站 71/81 条 WARN 均为存量页面（title/description 长度、词数、canonical 等，按 2026-10-29 决定暂不处理）；`vercel inspect` 生产别名读取 3 次仍为空（与 2026-12-21 同日其他部署一致），已用内容级验证确认生效。
- **setting 口径**：原页提到的「1993 / Midnight Town」未出现在 2026-12-21 的 Steam 商店页，本页已移除该设定表述；站内其余 11 篇仍写着这两个词（本任务范围仅限本页，未联动修改）。
