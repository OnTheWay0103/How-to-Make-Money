# 建站日志 — Groundwork Simulator Wiki — 2026-12-08

> 任务: BUILD-2026-12-08-GROUNDWORK ｜ 角色: 建站协调员
> slug: `groundworksimulator` ｜ 目录: `groundworksimulatorwiki/` ｜ 域名: https://groundworksimulatorwiki.vercel.app/
> Steam appid: 5306540 ｜ 开发/发行: XYZ STUDIO ｜ 发售: 2026-10-22（Early Access，D+47）｜ $24.99 ｜ Windows + macOS ｜ 最多 4 人在线合作
> 生命周期: 长期候选（多人/合作、在营 EA 有路线图、模拟经营）→ 首批 8 页，D+30 扩到 15–20。

## 1. 材料（先决动作）

- `keyword-results/groundworksimulator-matrix.md` — 词→页→意图→素材源→优先级，MECE；P0 6 行 / P1 1 行 + 静态页填充。
- `keyword-results/groundworksimulator-sources.md` — 官方源 O1 Steam 商店页 / O2 官网 roadmap / O3 官方 patch notes（app 5306540），均 2026-12-08 抓取；竞品 C1/C2 只作差异化参考，不作事实源。
- 关键词报告：`keyword-results/groundworksimulator.md`（58 独立词 / 16 攻略型，闸门 1/3 已过）。SERP P=2（`logs/serp-verdicts.json`，两竞品专属站），差异化写实操细节。

## 2. 建站方式

```
node scripts/new-site.mjs --slug groundworksimulator --name "Groundwork Simulator" \
  --developer "XYZ STUDIO" --publisher "XYZ STUDIO" --release-date 2026-10-22 \
  --steam-id 5306540 --domain groundworksimulatorwiki.vercel.app \
  --description "<154 字符>" --no-codes
```

- GA4 自动建：propertyId 567909267 / measurementId G-815F21N072；dashboard 注册 + 飞书人工表两列已自动回填。
- `--no-codes`：买断制无兑换码。脚本提示 `lib/metadata.ts` 未匹配到 codes 文案（模板引号变了），已人工清掉 `Groundwork Simulator codes` 关键词并顺带修正无关的 `boss guide`；同步把 about / guides 页的 `bosses / tier lists` 语义残留改为 sim 语境。

## 3. 内容（8 篇，全部过机械校验）

| # | slug | title(字) | desc(字) | 正文词 | 首段词 | 页型 |
|--:|---|--:|--:|--:|--:|---|
| 1 | beginner-guide | 48 | 154 | 1446 | 59 | Beginner |
| 2 | gold-mining-guide | 50 | 159 | 1358 | 56 | Money |
| 3 | machines-guide | 55 | 153 | 1450 | 58 | Reference |
| 4 | drilling-and-prospecting-guide | 49 | 155 | 1267 | 57 | Mechanic |
| 5 | wash-plant-and-water-guide | 51 | 151 | 1245 | 60 | Mechanic |
| 6 | map-and-gold-locations-guide | 47 | 155 | 1206 | 58 | Map |
| 7 | multiplayer-coop-guide | 46 | 157 | 1210 | 56 | Multiplayer |
| 8 | controls-and-settings-guide | 52 | 156 | 1262 | 60 | Controls |

- 全部：H1=1、`related` 块状数组、`sources` 4 条（3 官方 + 1 编辑说明）。
- 静态页：`/` 首页 hero + QUICK_LINKS + 5 条 FAQ；`/faq` 13 条；`/tier-list` 改为「机器优先级」4 档（S/A/B/C）+ Sources。
- 事实纪律：机器功率/重量/售价、坐标、成就数、LAN/crossplay 等未公布项均 `[Unconfirmed]`；机器型号（WL-19 / 960 / AH-66 / motor grader / Water Pump Pro / quick couplers）取自官方 patch notes。官网路线图无「天气」，故不写天气。

## 4. 验证（exit code）

| 验证 | 命令 | 结果 |
|---|---|---|
| 依赖 | `pnpm install` | ✅ Done |
| 构建 | `pnpm build` | ✅ exit 0，8 篇 guide 全部 SSG，21 静态页 |
| lint | `node scripts/lint-guides.mjs groundworksimulatorwiki` | ✅ 0 ERROR / 0 WARN |
| 残留 | `node scripts/check-site-residue.mjs groundworksimulatorwiki` | ✅ 无残留 |
| SEO 本地 | `node scripts/seo-check.mjs --site groundworksimulatorwiki` | ✅ exit 0（ERROR 0） |
| SEO 线上 | `node scripts/seo-check.mjs --site groundworksimulatorwiki --live --report logs/seo-fix-groundworksimulatorwiki.md` | ✅ exit 0（ERROR 0；11 WARN 为既定不处理的长度/canonical） |
| 广告位 | `node scripts/check-ad-slots.mjs groundworksimulatorwiki --live` | 🟡 exit 1 — 仅「zone 无广告 ID」两项；渲染层接线正确。ID 由飞书人工表 → 20:00 sync 注入（MUST NOT 手改/编造） |
| Dashboard | `node scripts/check-dashboard-registry.mjs --site groundworksimulatorwiki` | ✅ exit 0 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-preload.cjs" ./deploy-wiki-site.sh groundworksimulatorwiki` | ✅ 部署成功，`logs/deploy-log.jsonl` status=ok，alias HTTP 200（`vercel inspect` 取别名间歇失败，已转内容级验证） |

> 说明：`vercel whoami` / `deploy` 遇本机 `fetch failed`（api.vercel.com 死 IP），用 `/tmp/vercel-dns-preload.cjs` 强制 dns.lookup 后成功 link + deploy。

## 5. 部署与线上验证

- 生产域名：https://groundworksimulatorwiki.vercel.app/
- 本次部署：https://groundworksimulatorwiki-c9o0p8dfo-zhaoq0103s-projects.vercel.app
- `dig @1.1.1.1 +short groundworksimulatorwiki.vercel.app` → 216.198.79.3
- `/` → 200，h1=1，title `Groundwork Simulator Wiki`
- `/guides/beginner-guide` → 200，h1=1，正文「The Core Loop in Plain English」命中
- `/guides/wash-plant-and-water-guide` → 200，h1=1，正文「Water Pump Pro」命中
- `/sitemap.xml` → 200，16 条 `<loc>`，8 篇 guide slug 全含；`/robots.txt` → 200，Allow: /

## 6. 人工后续

1. **广告位**：飞书「站点台账(人工)」填该站 Adsterra global + guide 两列 zone 代码 → 20:00 sync 注入并部署；填前 check-ad-slots 报无 ID 属正常。
2. **GSC**：站内已有 `public/google12f8715471cef7b7.html`；飞书标 `GSC=是` 后对账 + 自动提交 sitemap。
3. GA4 已完成（无需人工）。

## 7. 未处理/说明

- `public/icon.png` 仍为模板图标（未替换为专属图标）。
- canonical 与静态页 title/description 长度：按 2026-10-29 决定暂不处理。
- 未 `git commit` / `git push`（按任务 MUST NOT）。
