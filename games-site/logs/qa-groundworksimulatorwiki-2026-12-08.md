# QA quick — Groundwork Simulator Wiki (groundworksimulatorwiki) — 2026-12-08

> 任务: BUILD-2026-12-08-GROUNDWORK ｜ 站点域名: https://groundworksimulatorwiki.vercel.app/
> 级别: quick（建站协调员自检 + 线上抽样），0 🔴 判定通过。

## 结论

**PASS（0 🔴）** — 站点已部署并线上验证可用。唯一未自动达成项是 Adsterra 两个广告位的 zone ID（🟡 人工飞书回填，见下），属新站建站流程的既定人工步骤，不阻断上线。

## 检查项与证据

| # | 检查 | 方法 | 结果 |
|---|------|------|------|
| 1 | 跨站/模板残留 | `node scripts/check-site-residue.mjs groundworksimulatorwiki` | ✅ exit 0，无残留 |
| 2 | frontmatter/正文机械校验 | `node scripts/lint-guides.mjs groundworksimulatorwiki` | ✅ 8 篇全过，0 ERROR / 0 WARN |
| 3 | SEO 本地层 | `node scripts/seo-check.mjs --site groundworksimulatorwiki` | ✅ ERROR 0（仅 1 条已知 canonical WARN） |
| 4 | SEO 线上层 | `node scripts/seo-check.mjs --site groundworksimulatorwiki --live --report logs/seo-fix-groundworksimulatorwiki.md` | ✅ exit 0，ERROR 0（11 条 WARN 全为「title/desc 长度 + canonical」既定不处理项） |
| 5 | 线上 H1 唯一 | `curl --resolve` 抓首页 + 2 篇抽样攻略 | ✅ 每页 `<h1>` 数 = 1 |
| 6 | sitemap 完整 | `curl .../sitemap.xml` | ✅ 200，16 条 `<loc>`，8 篇 guide 全含 |
| 7 | robots | `curl .../robots.txt` | ✅ `Allow: /`，Disallow 仅 /admin/ /api/internal/ |
| 8 | 每页 sources ≥2 且 ≥1 官方 | frontmatter 统计 | ✅ 8/8 篇 = 4 源 / 3 官方 |
| 9 | related 块状数组且目标存在 | 脚本比对 | ✅ 8/8 块状数组，指向全部存在 |
| 10 | 无编造数值 | 人工 + 源码核对 | ✅ 机器功率/重量/售价、坐标、成就数未公布项均写 [Unconfirmed]；机器型号（WL-19 / 960 / AH-66 / motor grader）取自官方 patch notes |
| 11 | 无中文泄漏到渲染层 | grep 内容/app | ✅ 仅代码注释含中文（不影响渲染） |
| 12 | codes 语义残留 | 人工扫 about/guides/metadata | ✅ 已清（FAQ 保留「无 codes」的诚实回答） |
| 13 | 广告位渲染层接线 | `node scripts/check-ad-slots.mjs groundworksimulatorwiki --live` | 🟡 结构全对（layout 挂 global + PageAdBanner、PageAdBanner 渲染 guide 且排除 /guides/、GuideLayout 内联 guide）；**仅「zone 无广告 ID」两项未过** |
| 14 | Dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site groundworksimulatorwiki` | ✅ exit 0 |
| 15 | GA4 | new-site.mjs 自动建 | ✅ propertyId 567909267 / measurementId G-815F21N072 |

## 🟡 未自动达成项（人工，按流程）

1. **Adsterra 两个广告位 zone ID**（`global` Social Bar + `guide` Native Banner）：唯一入口是飞书「站点台账(人工)」两列，20:00 的 `sync-ledger-manual.mjs` 调 `adsterra-sync.mjs` 写 `<site>/lib/adsterra-zones.ts` 并部署。填之前 `check-ad-slots.mjs` 会报 `zone ... 无广告 ID`（owner 规则：MUST NOT 手改 zones 文件、MUST NOT 编造广告代码，故此处不代填）。
2. **GSC**：`public/google12f8715471cef7b7.html` 已在站内；在飞书人工表标 `GSC=是` 后，`gsc-auth.mjs --status` 对账 + `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
3. （GA4 已完成，无需人工。）

## 抽样线上验证记录

- `dig @1.1.1.1 +short groundworksimulatorwiki.vercel.app` → 216.198.79.3
- `/` → 200，h1=1，title `Groundwork Simulator Wiki`
- `/guides/beginner-guide` → 200，h1=1，title `How to Play Groundwork Simulator: Beginner Guide · Groundwork Simulator Wiki`，正文 H2「The Core Loop in Plain English」命中
- `/guides/wash-plant-and-water-guide` → 200，h1=1，正文「Water Pump Pro」命中
- `logs/deploy-log.jsonl` 最新行：`status":"ok"`，site=groundworksimulatorwiki

## 已知非阻塞 WARN（无需处理）

- 静态页 title 偏短（首页 25、/guides 38、/faq 31 字符）：属既定「title/desc 长度暂不处理」口径。
- 静态页缺 canonical、/faq description 125 字符：同上，2026-10-29 决定暂不处理。
