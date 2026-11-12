# SULFUR Wiki 建站报告 — 2026-11-02

## 结论

- **建站：成功**。站点目录 `sulfurwiki/`，线上地址 https://sulfurwiki.vercel.app/
- **首批页面：8 篇攻略 + 1 个静态 FAQ 页**，攻略正文合计 **12,296 词**（单篇 1,421–1,641 词）。
- **本地 SEO：PASS（ERROR 0 / WARN 1）**；**线上 SEO：PASS（ERROR 0 / WARN 10）**。
- **广告位：未通过（预期内）**。模板生成的 `lib/adsterra-zones.ts` 两个 zone 为空，需等飞书「站点台账(人工)」回填 Adsterra 代码后由 20:00 回填脚本注入，未手改。
- GA4 measurement ID **保持为空**，未编造。

## 建站参数

| 项 | 值 |
|---|---|
| 候选 | #164 SULFUR（19 分，可建） |
| Steam appid | 2124120 |
| 开发商 / 发行商 | Perfect Random / Perfect Random |
| 发售日 | 2026-10-28（1.0） |
| 价格 | $29.99 |
| 类型 | Modern old-school action-adventure roguelite |
| 目录 | `sulfurwiki/` |
| 域名 | `sulfurwiki.vercel.app` |
| 代码页 | **不建**（游戏无兑换码系统，`--no-codes`） |
| GA4 | 空（待人工建 property 后回填） |
| AdSense | 空（项目级暂缓） |

生成命令：

```bash
node scripts/new-site.mjs --slug sulfur --name "SULFUR" --developer "Perfect Random" --publisher "Perfect Random" --release-date 2026-10-28 --steam-id 2124120 --no-codes --description "SULFUR game guides: oils, scrolls, attachments, Town and Castle walkthroughs, the St. Lucia boss fight, beginner tips, and answers to common questions." --genre-line "Modern old-school action-adventure roguelite"
```

## 页面清单与规格自检

| 页面 | slug | title 长度 | description 长度 | 正文词数 | H1 | 首段词数 | 站内链接 |
|---|---|---|---|---:|---:|---:|---:|
| Oils Guide | `oils-guide` | 49 | 148 | 1,628 | 1 | 50 | 4 |
| Scrolls Guide | `scrolls-guide` | 51 | 149 | 1,641 | 1 | 55 | 4 |
| Attachments & Mods | `attachments-and-mods-guide` | 40 | 140 | 1,640 | 1 | 46 | 3 |
| Town Walkthrough | `town-walkthrough` | 49 | 144 | 1,456 | 1 | 48 | 3 |
| Castle Walkthrough | `castle-walkthrough` | 48 | 145 | 1,454 | 1 | 57 | 4 |
| St. Lucia Boss | `st-lucia-boss-guide` | 45 | 143 | 1,421 | 1 | 56 | 4 |
| Beginner Guide | `beginner-guide` | 48 | 147 | 1,571 | 1 | 46 | 4 |
| FAQ | `sulfur-faq` | 48 | 151 | 1,485 | 1 | 47 | 3 |
| **合计** | | | | **12,296** | | | |

- 全部页面 title 含 `SULFUR`，正文/描述用 `SULFUR game` 或游戏上下文限定，避免与化学/护肤搜索混淆。
- 全部页面 description 在 140–160 字符；title 在 40–60 字符；有且仅有 1 个 markdown H1；首段 40–60 词。
- `related` 全部为块状数组，指向已存在的 slug。
- 单页均 ≥1,200 词，站点总词数 ≥9,600。
- 静态 `/faq` 已填 6 条可核验问答：发售日、平台、价格、多人、无 codes、是否仍在 Early Access。

## 素材与事实口径

- 研究文件：
  - `keyword-results/sulfur-matrix.md`（词 → 页 → 意图 → 素材源 → 优先级，MECE 分组）
  - `keyword-results/sulfur-sources.md`（S1–S27，URL + 抓取日期 2026-11-02）
- 每页 ≥2 个独立来源且 ≥1 个官方来源（Steam 商店/appdetails、官方公告、官方 wiki `sulfur.wiki.gg`），`lint-guides.mjs` 已校验。
- 无 codes 页；FAQ 专门解释「为什么 SULFUR 没有 codes」。
- St. Lucia 的隐藏眼睛机制等非官方正文明确标 `[Community]`；取不到的数据未估算。

## 基础设施检查

| 项 | 结果 |
|---|---|
| pnpm 安装 | `pnpm install` exit 0；首次触发 `ERR_PNPM_IGNORED_BUILDS`，用 `pnpm approve-builds --all` 生成 `pnpm-workspace.yaml`（`allowBuilds: unrs-resolver: true`）后通过 |
| geist 自托管 | `app/layout.tsx` 使用 `geist/font/sans` + `geist/font/mono`，无 `next/font/google` |
| `vercel.json` | `installCommand: "pnpm install"` |
| GSC 验证文件 | `public/google12f8715471cef7b7.html` 存在 |
| 广告挂载 | `app/layout.tsx` 只挂一次 `PageAdBanner` + `ADSTERRA_ZONES.global`；未在页面手写 `AdsterraSlot` |
| `lib/adsterra-zones.ts` | **保持模板空值，未手改** |
| `lib/seo-config.ts` | GA4 / AdSense 均为空，未手改其他值 |
| Vercel 项目 | `vercel link --yes --project sulfurwiki` 创建并关联；项目 `prj_35kUXb7KRQTbBlTX0v1GATKgXLv4` |

## 命令与 exit code

| 命令 | exit | 结果 |
|---|---:|---|
| `cd sulfurwiki && pnpm install` | 0 | 依赖安装完成 |
| `node scripts/lint-guides.mjs sulfurwiki` | 0 | 8 篇全部通过 |
| `node scripts/seo-check.mjs --site sulfurwiki --report .agent/seo-fix-sulfurwiki.md` | 0 | ERROR 0 / WARN 1（静态页 canonical 已知缺口） |
| `node scripts/check-ad-slots.mjs sulfurwiki` | 1 | 两个 zone 无广告 ID（模板空值，预期） |
| `node scripts/check-site-residue.mjs sulfurwiki` | 0 | 无模板残留 |
| `cd sulfurwiki && pnpm build` | 0 | 21 个静态页面生成成功 |
| `./deploy-wiki-site.sh sulfurwiki` | 0 | 部署成功 |
| `node scripts/seo-check.mjs --site sulfurwiki --live --report .agent/seo-fix-sulfurwiki.md` | 0 | ERROR 0 / WARN 10 |
| `node scripts/check-ad-slots.mjs sulfurwiki --live` | 1 | 同上，无广告 ID |

## 部署与线上验证

- 生产地址：https://sulfurwiki.vercel.app/
- 本次部署：https://sulfurwiki-ctywg2bi5-zhaoq0103s-projects.vercel.app
- 线上 SEO ERROR 0；WARN 为静态页 canonical、静态页 title/description 长度（`/`、`/guides`、`/faq`、`/tier-list`），属 2026-10-29 决定暂不处理的项。

抽查结果（DNS 污染环境，使用 `dig @1.1.1.1` 取 IP + `curl --resolve`）：

| 页面 | HTTP | H1 | `id="container-"` |
|---|---:|---:|---:|
| `/` | 200 | 1 | 0 |
| `/guides/oils-guide` | 200 | 1 | 0 |
| `/guides/town-walkthrough` | 200 | 1 | 0 |
| `/faq` | 200 | 1 | 0 |

- `sitemap.xml`：16 条 URL，其中 `/guides/*` 8 条，≥ 攻略页数 8。
- 广告容器为 0 与 `check-ad-slots.mjs` 失败同因：Adsterra zone 尚未注入，不是挂载位置错误。

## 人工待办（按优先级）

1. **Adsterra 两个广告位**：在飞书「站点台账(人工)」填 `global`（Social Bar）与 `guide`（Native Banner）代码；20:00 `sync-ledger-manual.mjs` 会写入 `lib/adsterra-zones.ts` 并自动部署。不要手改 zone 文件。
2. **GA4**：人工建 property，把 dashboard 服务账号加为读取者，在飞书人工表填 measurement ID / property ID；回填脚本会写入并部署。
3. **GSC**：用 `public/google12f8715471cef7b7.html` 完成验证，提交 `https://sulfurwiki.vercel.app/sitemap.xml`。
4. **Dashboard 注册**：当前 `check-dashboard-registry.mjs` 报未进统计，需 GA4 两列回填后由脚本写入 `dashboard/lib/sites.ts`。
5. **飞书人工台账**：补 `上线日`、`GA4`、`GSC 状态`、广告位列，便于 D+30 观察闸。

## 遗留问题

- `check-ad-slots.mjs` 静态与线上均 exit 1，原因是 Adsterra zone 为空；在人工回填前无法通过，属流程预期，不是代码缺陷。
- 线上 SEO WARN：静态页无 canonical、首页 title 11 字符、`/guides` title 24 字符、`/faq` title 62 字符、`/guides` description 119 字符、`/tier-list` description 128 字符；按项目 2026-10-29 决定暂不处理。
- `pnpm-workspace.yaml` 为通过 pnpm 12 构建审批而新增（`allowBuilds: unrs-resolver`），随站点入库。
- 未执行 git commit / push；未修改 `keyword-results/CANDIDATE-POOL.md` 及其他站点目录。
