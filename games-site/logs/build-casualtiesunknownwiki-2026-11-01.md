# 建站交接 — casualtiesunknownwiki（BUILD-2026-11-01）

> 站点：Casualties: Unknown（候选池 #158，四维 3/2/5/5 = 15 分）
> 上线日：2026-11-01（本机 CST 04:18 / 04:20 两次部署，`.agent/deploy-log.jsonl` 各记 `status=ok`）
> 生产地址：https://casualtiesunknownwiki.vercel.app
> Vercel 项目：`casualtiesunknownwiki`（`prj_eNFq9y0cuOsZXMXNnbNmLM4Cx01F`）
> 状态：已部署、线上验收通过；**未 commit、未 push**（按任务要求留给主 Agent）

## 一、前置交付物

| 文件 | 内容 | 检查 |
|---|---|---|
| `keyword-results/casualtiesunknown-matrix.md` | MECE 页型表 + 9 行 P0 页面清单 + 边界说明（codes 页口径、不建逐层 walkthrough、5 vs 11 层双口径） | ✅ |
| `keyword-results/casualtiesunknown-sources.md` | S1–S13 来源（官方 9 条 / 社区 2 条 / 独立媒体 2 条）+ 逐页来源对照 + 6 条写作红线 | ✅ |

词库沿用 `keyword-results/casualtiesunknown.md`（165 词，2026-10-31 采集），未重新采集。

## 二、页面清单与字数

7 篇 guide（全部通过 `lint-guides`，每篇 ≥1,200 词、title 40–60、description 140–160、唯一 H1、首段 40–60 词、`related` 块状数组）：

| 页面 | 页型 | 词数 | title | desc | 内链 |
|---|---|---|---|---|---|
| `beginner-guide` | 新手 | 1,582 | 50 | 159 | 4 |
| `console-commands-and-cheats` | codes（无兑换码 → 控制台作弊） | 1,514 | 52 | 152 | 4 |
| `medical-and-injury-guide` | 核心机制 | 1,515 | 58 | 149 | 4 |
| `moodles-and-health-panel-guide` | 核心机制 | 1,372 | 50 | 154 | 5 |
| `layers-and-endings-guide` | 世界/Boss | 1,447 | 44 | 153 | 6 |
| `characters-and-unlock-guide` | 角色 | 1,363 | 47 | 147 | 6 |
| `multiplayer-and-coop-guide` | 联机 | 1,362 | 47 | 150 | 4 |

**Guide 合计 10,155 词**（≥8,000 ✅），另加两个静态页：

- `/faq`：13 条已核验问答（发售/价格/平台/Demo/联机/兑换码/时长/层数结局角色/成就/中文/mod/Unchipped），JSON-LD FAQPage
- `/tier-list`：4 档开局优先级（S/A/B/C，15 项），每条注明 INT 门槛与理由，不排角色战力
- `/`：首页 5 条 FAQ + 动态 guide 卡片（7 篇全覆盖）

5 类页型齐备：codes / 新手 / tier list / 核心机制（含 boss）/ FAQ ✅

## 三、门禁结果

| 检查 | 命令 | 结果 |
|---|---|---|
| 指南 lint | `node scripts/lint-guides.mjs casualtiesunknownwiki` | ✅ exit 0（7 篇全过） |
| 模板残留 | `node scripts/check-site-residue.mjs casualtiesunknownwiki` | ✅ exit 0 |
| 生产构建 | `pnpm build` | ✅ exit 0（20 个静态页） |
| SEO 本地 | `node scripts/seo-check.mjs --site casualtiesunknownwiki` | ✅ exit 0（ERROR 0 / WARN 1） |
| SEO 线上 | `node scripts/seo-check.mjs --site casualtiesunknownwiki --live --report .agent/seo-fix-casualtiesunknownwiki.md` | ✅ **exit 0**（ERROR 0 / WARN 11） |
| 广告位（本地+线上） | `node scripts/check-ad-slots.mjs casualtiesunknownwiki --live` | ❌ **exit 1** — 见下「人工缺口」 |

线上 WARN 全部属于 2026-10-29 已决定暂不处理的两类：`L-CANONICAL/S-CANONICAL-STATIC`（静态页无 canonical）与 `L-TITLE-LEN/L-DESC-LEN`（模板后缀 `· Casualties: Unknown Wiki` 使 title 变长；`/guides` 列表页 description 132 字符）。修复清单已落 `.agent/seo-fix-casualtiesunknownwiki.md`，无 ERROR。

**广告位 exit 1 的原因（不是站点缺陷）**：`lib/adsterra-zones.ts` 由模板空置，广告代码唯一入口是飞书「站点台账(人工)」两列 → 20:00 `adsterra-sync.mjs` 写入。任务明确禁止手改该文件或编造广告代码，故按人工缺口上报，与 `deadlydaysroadtripwiki`（2026-10-31）同口径。布局挂载本身已符合规范：`global` 在 `app/layout.tsx`，`guide` 由 `PageAdBanner` 在 layout 层渲染并按 `/guides/*` 排除，未在任何页面复制 `<AdsterraSlot>`。

## 四、部署与线上验证

部署命令：`./deploy-wiki-site.sh casualtiesunknownwiki`（两次，第二次含 icon 与 tier-list description 修正）

- 第一次：https://casualtiesunknownwiki-jbnx3yess-zhaoq0103s-projects.vercel.app
- 第二次：https://casualtiesunknownwiki-6l8nsrub1-zhaoq0103s-projects.vercel.app
- 生产别名：https://casualtiesunknownwiki.vercel.app （HTTP 200）

线上实测（`dig @1.1.1.1` + `curl --resolve --compressed`）：

| 项 | 结果 |
|---|---|
| 15 条页面路由状态码 | 全部 200（`/`、`/guides`、`/faq`、`/tier-list`、`/about`、`/contact`、`/privacy`、`/terms`、7 篇 guide） |
| 404 | `/this-page-should-404` → **404** ✅ |
| H1 | 抽查首页、`/faq`、`/tier-list`、两篇 guide 均为 **1 个** ✅ |
| sitemap | 15 条（8 静态 + 7 guide）✅ |
| robots.txt | `Allow: /`，Sitemap 指向正确 ✅ |
| related 渲染 | `beginner-guide` 页渲染 4 条相关推荐 ✅ |
| GSC 文件 | `/google12f8715471cef7b7.html` → 200 ✅ |
| `/guides` 列表 | 7 篇全部列出 ✅ |
| 图标 | `/icon.png` 200（已用 `generate-site-icons.py casualtiesunknownwiki` 生成差异图标，hue=147） |

## 五、内容口径与偏差说明

1. **codes 页按「无兑换码」写**：`new-site.mjs --no-codes` 已剥离模板 codes 散文位；本作 $22.99 买断、无内购、无兑换入口，故 `console-commands-and-cheats` 第一段直接回答「没有兑换码」，主体写控制台命令（社区 wiki 逐条记录），并标「正式版是否保留 `[Unconfirmed]`」。这是任务「覆盖 codes 页型」与「MUST NOT 编造」两条约束的可行交集，已在 matrix 边界说明 1 中记录。
2. **5 层 vs 11 层双口径**：所有涉及层数的页面均写「Demo 5 层 / 正式版 11 层（10 主层 + 第 11 短层 + 额外结局段）」。
3. **未公开的数据一律标缺口**：Milky/Dune 数值、通关时长、Boss 血量、正式版中文支持、mod 与正式版兼容性均写 `[Unconfirmed]` 或「not published」，未编造。
4. **`related` 只放 guide slug**：`tier-list` / `faq` 是静态路由，放进 `related` 会触发 `lint-guides` 的 `related-missing` ERROR（首次构建时踩到并已修）。正文里仍可用 `/tier-list`、`/faq` 链接。

## 六、人工待办（MUST 人工完成，Agent 不代填）

| # | 事项 | 唯一入口 | 影响 |
|---|---|---|---|
| 1 | GA4：建 Property + Web Stream（URL 填 `https://casualtiesunknownwiki.vercel.app`），把 Dashboard 服务账号加为**读取者** | 飞书「站点台账(人工)2026-11」`GA4-measurementID` / `GA4-propertyID` 两列 | 不填 = 无 PV 记录，D+30 观察闸无数据 |
| 2 | GSC：添加资源并验证（验证文件已在 `public/`，可直接用 HTML 文件验证），提交 sitemap | GSC 后台 | 影响 D+30 收录检查 |
| 3 | Adsterra：两个广告位代码（global Social Bar + guide Native Banner） | 飞书「站点台账(人工)2026-11」广告位列 | 不填 = 无广告收入；填后 20:00 自动写入并部署 |
| 4 | 看板注册 | 由第 1 步自动带入（`sync-ledger-manual.mjs` 写 `dashboard/lib/sites.ts`） | 未填 GA4 前看板无此站 |
| 5 | 站点台账行 | 飞书「站点台账(人工/自动化)2026-11」新增 `casualtiesunknownwiki` 行（裸域名） | 分级/止损统计依赖 |

## 七、给主 Agent 的提交提示

未 commit。待提交内容：

```
casualtiesunknownwiki/                       （新站，node_modules/.next/.vercel 均已被 .gitignore 排除）
keyword-results/casualtiesunknown-matrix.md
keyword-results/casualtiesunknown-sources.md
.agent/build-casualtiesunknownwiki-2026-11-01.md
.agent/seo-fix-casualtiesunknownwiki.md
.agent/deploy-log.jsonl                      （部署脚本自动追加 2 条）
```

建议 commit message：`feat(casualtiesunknown): build wiki site (7 guides, 10.1k words, live)`

本地已清理 `node_modules/` 与 `.next/`（pnpm 全局 store 可秒级重建）；QA 复验前在站内 `pnpm install` 即可。注意本机 pnpm 12 会对 `unrs-resolver` 的 build script 报 `ERR_PNPM_IGNORED_BUILDS`，但依赖已装好，重跑 `pnpm install --config.strict-dep-builds=false` 或直接 `pnpm build` 均正常。
