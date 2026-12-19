# 建站记录 — dumpstergangwiki（BUILD-2026-12-20-dumpstergangwiki）

- 任务编号：BUILD-2026-12-20-dumpstergangwiki
- 材料版本：2026-12-20 04:00 daily-scan 队列 #1（appid 2870790，C 池 released，2026-12-03 发售，D+16/17，1,843–1,845 评测，独立词 95 / 攻略型词 25，P_probe=1，主 Agent SERP 复核 P=max(1, 2)=2 < 3 可建）
- 词库报告：`keyword-results/dumpstergang.md`（只读，未改、未重采）
- 站点目录：`dumpstergangwiki/`
- 域名：`https://dumpstergangwiki.vercel.app`
- 形态：`--no-codes`（$9.99 买断制，无兑换码；不建 codes 页；`lib/metadata.ts` 已删 `Dumpster Gang codes` 关键词）
- 生命周期判断：脚本判 **长期候选**（绿灯：多人/合作/在线PvP、模拟/经营/沙盒；红灯 —；未核：更新频率（上线不足 90 天）、Build/职业/卡组深度、评测是否集中首月）。主 Agent 复核：1–4 人在线合作 + 发售 17 天内 3 个补丁（v1.0.1 12-09 / v1.0.2 12-17 / v1.0.2.1 12-18）持续更新，维持长期候选。

## 前置（本轮执行）

- `node scripts/new-site.mjs --slug dumpstergang --name "Dumpster Gang" --developer "Coyote House Games" --publisher "Curve Games" --release-date 2026-12-03 --steam-id 2870790 --domain dumpstergangwiki.vercel.app --no-codes --description "..."` → 生成站点
- GA4 自动建属性成功：measurementId **`G-NY18GSVB73`** / propertyId **`571014670`**；`lib/seo-config.ts` 已写入；`dashboard/lib/sites.ts` 新增 Dumpster Gang Wiki；`.agent/ga4-ids.json` 更新；飞书「站点台账(人工)2026-12」已补 `dumpstergangwiki` 行（站点 + GA4 两列）
- `--no-codes` 警告 `lib/metadata.ts` 未找到 codes 文案 → 手工删除 `"Dumpster Gang codes"` 关键词；未手改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`
- `node scripts/check-dashboard-registry.mjs --site dumpstergangwiki` → exit 0；dashboard 手工兜底部署（Root Directory=`.`，RULE-006）→ 线上 `/api/traffic` 已生效（`check-new-sites.mjs` 看板线上=有）

## 核验发现：简报前提与官方源

- Steam appdetails（2026-12-20，经逐 IP `--resolve` 抓取）：Coyote House Games / Curve Games；$9.99 USD / €9.99 / £7.99；发售 2026-12-03（PC：Steam / Xbox on PC / PC Game Pass）；1–4 人在线合作（Single-player / Multi-player / Co-op / Online Co-op，Full controller support，Steam Cloud，Family Sharing；无 Cross-Platform Multiplayer 标签、无 Workshop 标签）；10 种语言；27 个成就；9 截图、2 视频；1,845 条评测 94% Very Positive。
- Steam News API：17 条（含 3 条第三方俄语转载）；官方公告要点 v1.0.1（12-09）、v1.0.2（12-17）、v1.0.2.1（12-18 区域联机修复）、Steam Deck Verified（12-15 官方公告）、Demo 2026-10-19 上线（appid 4895870；suburban home / rural farm / forest training grounds + 外观）、主机版 2027 年 3 月（无具体日）。
- 官方成就统计给出 10 个主线任务名 + 完成率（Welcome to the Gang 88.3% → Belly of the Beast 21.2%）；官方点名 hat 例子：Viking helmet / traffic cone / jester hat / umbrella hat / crown hat；官方确认 dumpster shop、Jimothy body type、campfire/roast marshmallows、base 偷窃物品永久保留、trampolines/pianos 解锁。
- Xbox Wire 开发者访谈（2026-12-18）：jester/umbrella hat 能力、反击 Exterminator（投掷、跳上去咬/抓、香蕉皮、高尔夫球杆）。
- 竞争复核已落盘 `logs/serp-verdicts.json`（dumpstergang P=2；探测 dumpstergang.wiki 67 URL 厚站 + SERP dumpstergangs.wiki 22 URL 厚站 + wikily.gg 多页 hub 薄站；无 Fextralife/Game8/Fandom 专属 hub）。
- 撞名/噪声：词库已剔 81 条空白噪声（dumpster diving / dumpster rental / gang beasts crossplay 等）；`Trash Day` 是另一款浣熊合作游戏（appid 3314580），不混写。

## 本轮产出

### 1. 页面矩阵与素材

| 文件 | 说明 |
|---|---|
| `keyword-results/dumpstergang-matrix.md` | 8 个 MECE 分组（发售平台 / Demo / 配置与 Deck / 入门 / 联机跨平台 / 任务流程 / 帽子解锁 / Exterminator）、8 篇 P0、`/tier-list` 编辑优先级页、`/faq` 10 条、P1 页 2 个（dumpster-gang-vs-trash-day / updates-patch-notes）、100/100 词覆盖台账 |
| `keyword-results/dumpstergang-sources.md` | 官方源 O1–O8（Steam appdetails、Steam News 14 条官方、成就统计、Demo appdetails、官方站/press kit、主机公告、Xbox Wire 访谈、开发者排障贴）/ 社区媒体源 C1–C10；每页 ≥2 独立来源且 ≥1 官方；事实缺口清单 |
| `logs/build-dumpstergangwiki-research.md` | 事实包（按主题整理，含玩家原话/URL/日期 + [Unconfirmed] 清单） |

### 2. 8 篇攻略（`dumpstergangwiki/content/guides/`）

| # | slug | 页型 | 词数 | 非文字元素 | title 字符 | desc 字符 |
|---|---|---|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,475 | 3 表（10/8/6 行） | 58 | 154 |
| 2 | demo-guide | faq | 1,255 | 2 表（7/7 行） | 57 | 160 |
| 3 | pc-requirements-steam-deck | faq | 1,324 | 4 表（6/7/8/6 行） | 59 | 156 |
| 4 | beginner-guide | beginner | 1,509 | 3 表（6/7/10 行） | 48 | 148 |
| 5 | multiplayer-crossplay | faq | 1,457 | 3 表（10/5/7 行） | 52 | 159 |
| 6 | missions-walkthrough | boss-or-mechanic | 1,529 | 2 表（10/6 行） | 56 | 153 |
| 7 | hats-and-unlocks | boss-or-mechanic | 1,358 | 3 表（5/6/6 行） | 56 | 149 |
| 8 | exterminator-guide | boss-or-mechanic | 1,318 | 3 表（6/5/6 行） | 59 | 148 |
|  | **合计** |  | **11,225** | 每篇 ≥1 个 ≥5 行有列头数据表；无竞品截图、无 AI 假图 |  |  |

全部 8 篇 ≥1,200 词，总词数 11,225（≥8,000）；每篇首段 41–52 词；每篇 ≥4 条站内攻略链接；每篇 sources 含 ≥1 Official 级来源（实测 5–8 条 Official，7–10 条 total）；`related` 均为块状数组（4–5 条）。`/faq` 10 条（带来源口径）、`/tier-list` 5 层编辑优先级（S/A/B/C/D）+ 8 行依据表 + Sources；首页 FAQ 6 条。

### 3. 验证与部署

| # | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs dumpstergangwiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs dumpstergangwiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 3 | `node scripts/seo-check.mjs --site dumpstergangwiki`（本地） | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知不追项） |
| 4 | `node scripts/keyword-coverage.mjs --slug dumpstergang --check` | 0 | P0 8/8 覆盖率 100% |
| 5 | `cd dumpstergangwiki && pnpm install && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页生成；8 篇 guide SSG 全部生成 |
| 6 | `node scripts/check-dashboard-registry.mjs --site dumpstergangwiki` | 0 | ✓ 已在 dashboard 注册；dashboard 手工兜底部署 Ready 后线上生效 |
| 7 | `vercel link --yes --project dumpstergangwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | `.vercel/project.json`：projectId=`prj_sYVeYO5v3qOzdHQ4W1cTmgW4wJAC`，orgId=`team_Mwrd2QP7hPgKN6pawiY5tOCm` |
| 8 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh dumpstergangwiki` | 0 | 新部署 `https://dumpstergangwiki-6wogf74dm-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；alias inspect 3 次返回「未知」（已知现象，已内容级复验） |
| 9 | `node scripts/seo-check.mjs --site dumpstergangwiki --live --report logs/seo-fix-dumpstergangwiki.md` | 0 | ERROR 0 / WARN 12（L-TITLE-LEN×4、L-CANONICAL×4、L-DESC-LEN×3、S-CANONICAL-STATIC×1；均 WARN，canonical/长度不追） |
| 10 | `node scripts/check-ad-slots.mjs dumpstergangwiki --live` | 1 | ❌ 仅因 zones 为空（zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID）。按红线未改 `lib/adsterra-zones.ts`；待人工飞书填广告位后 20:00 回填 |
| 11 | `node scripts/check-new-sites.mjs`（部署后复核） | — | 3 站中仅 dumpstergangwiki 广告位缺（人工），其余全绿；看板线上=有 |

### 线上验证证据（2026-12-20，部署后）

- `dig @1.1.1.1 +short dumpstergangwiki.vercel.app A` → `64.29.17.67`；`curl --resolve` 复验
- 12 个页面 URL（`/`、`/faq`、`/tier-list`、`/guides`、8 篇 `/guides/<slug>`）均 **HTTP 200 / H1=1 / 含 GA4 `G-NY18GSVB73`**；`sitemap.xml` 16 个 `<loc>`；`robots.txt` 200
- 未注入 `ca-pub`（AdSense 暂缓）

### QA 结论（quick）

**QA 结果: ✅ PASS**（8 篇新增攻略 + 2 路由页 + 首页 FAQ；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；无他站游戏名/模板描述残留；无中文泄漏（仅代码注释模板文件）；无 TODO/FIXME/lorem/TBD。
- **编造检测**：所有官方数字/名称/日期与 2026-12-20 抓取的 Steam appdetails / ISteamNews / 成就统计 / Xbox Wire 访谈逐条核对；社区口径与低可信第三方内容均标 `[Community-reported]` / `[Unconfirmed]`（跨平台、分屏、Demo 时长、存档继承、存储占用、主机价格、Shinies/Voucher 数值、Jimothy 步骤、Santa's hat、rodeo ride、guard dog 喂食、apple cider 等）；`dumpster gang how to make apple cider` 诚实写无官方/可靠来源，未编造步骤；未写 codes 页/兑换码。
- **内部链接与 related**：8 篇正文内链目标均存在；related 全部为块状数组且 slug 存在；无重复 title/description。
- **写作规格**：8 篇 title 48–59 字符（40–60）；description 148–160（140–160）；正文 1,255–1,529 词（≥1,200）；首段 41–52 词；H1=1（正文首行 `#`，渲染器剥离，线上实测 H1=1）。
- **非文字元素**：每篇 2–4 张 ≥5 行有列头数据表；未用竞品截图或 AI 假图。
- **来源**：每篇 sources 5–8 条 Official + Community/Media，满足 ≥2 独立来源且 ≥1 官方。
- **基建**：build exit 0；线上 12 页 200 / H1=1 / GA4 命中；sitemap 16 条；`seo-check --live` exit 0 ERROR 0 / WARN 12；`check-ad-slots --live` FAIL 仅因 zones 为空（待人工飞书回填）；dashboard 线上已生效。

### 待人工处理（本轮必须报给用户）

1. **Adsterra 广告位**：在飞书「站点台账(人工)2026-12」`dumpstergangwiki` 行填 `global`（Social Bar 14）与 `guide`（Native Banner 21）两个代码，20:00 `sync-ledger-manual.mjs` 自动回填并部署；之后复跑 `node scripts/check-ad-slots.mjs dumpstergangwiki --live` 复验 exit 0。
2. **GSC**：在 GSC 为 `dumpstergangwiki.vercel.app` 建属性并验证（验证文件已在 `public/`）；`gsc-submit-sitemaps.mjs` 每日自动提交（验证后自动补提）。
3. **既有**：`gunfirerebornbuildswiki` / `steclassbuildswiki` 在 GSC 里没有属性（sitemap 提交跳过），待人工在 GSC 建属性并验证。

### 备注

- 本轮同一 day 还有 `Rejected Draft`（B 池，appid 4574820，40/15，P=max(1,0)=1<3）通过复核并已 `serp-verdict --set` 回写（P=1，TTL 30 天），本轮未建（写作产能：1 站/轮），下一轮窗口仍在会重排。
- 笔记：`logs/build-dumpstergangwiki-research.md` 提到若干 P1 候选页（dumpster-gang-vs-trash-day / updates-patch-notes）留 D+30 前按数据补；`/tier-list` 已标注非官方强度榜，是编辑优先级列表。
