# 建站记录 — meltdowncrewwiki — 2027-01-01 04:00 轮

- 任务编号：`build-meltdowncrewwiki-2027-01-01-0400`
- 游戏：**Meltdown Crew**（Steam appid 4824220，Duhndal，2026-12-10 发售，$7.99，Action / Simulation / Strategy，Windows，13 语言，Very Positive 85% of 584，D+21）
- 站点目录：`meltdowncrewwiki/` — https://meltdowncrewwiki.vercel.app
- 闸门（已达，未重判）：闸 1 独立词 77 / 攻略型 36；闸 2 `P_eff = 1.5 < 3`；闸 3 词表干净；生命周期 长期候选
- 生成：`node scripts/new-site.mjs --slug meltdowncrew --name "Meltdown Crew" --developer Duhndal --publisher Duhndal --release-date 2026-12-10 --steam-id 4824220 --domain meltdowncrewwiki.vercel.app --dir meltdowncrewwiki --no-codes --description "…"`
  - 首次生成时 GA4 自动建好：**G-0QD767LDHW**（propertyId 572131075），并注册 `dashboard/lib/sites.ts`、回填飞书「站点台账(人工)2027-01」GA4 两列
  - `--no-codes` 模板 pattern 未命中 `lib/metadata.ts`（模板变了）→ 手工清 `Meltdown Crew codes`、改 `walkthrough`→`how to play`、`boss guide`→`door code`；`about`/`guides` 的 codes/boss 措辞同步改为本站措辞

## 页面清单（8 篇 P0 guide + 2 路由页）

| slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | 内链 | 表（最大行） |
|---|---|---:|---:|---:|---:|---:|---:|
| meltdown-crew-beginner-guide | beginner | 1,458 | 60 | 153 | 51 | 7 | 2 (8) |
| meltdown-crew-cooling-and-turbine | boss-or-mechanic | 1,424 | 58 | 150 | 52 | 3 | 2 (6) |
| meltdown-crew-fuel-rods | boss-or-mechanic | 1,289 | 60 | 155 | 53 | 2 | 2 (6) |
| meltdown-crew-upgrades | boss-or-mechanic | 1,364 | 55 | 149 | 50 | 3 | 4 (12) |
| meltdown-crew-coop-and-multiplayer | faq | 1,214 | 52 | 155 | 46 | 3 | 3 (6) |
| meltdown-crew-release-date-price-and-platforms | faq | 1,301 | 57 | 160 | 51 | 3 | 5 (10) |
| meltdown-crew-door-codes | boss-or-mechanic（in-game puzzle，不印答案） | 1,481 | 48 | 154 | 45 | 4 | 2 (6) |
| meltdown-crew-patch-notes-and-roadmap | boss-or-mechanic | 1,245 | 52 | 154 | 56 | 4 | 4 (8) |

- 合计 **10,776 词**（lint 口径）；单篇 ≥1,200；title 48–60 / description 149–160 / 首段 45–56 词
- 每篇 2–4 张数据表（每篇含 ≥5 行表）→ 非文字元素达标；未用 SVG、未用竞品截图
- 路由页：`/faq` 12 条（FAQPage schema）、`/tier-list` 4 层编辑优先级（S/A/B/C）+ 7 条 SOURCES + Update Log；首页 FAQ_ITEMS 6 条
- 矩阵：`keyword-results/meltdowncrew-matrix.md`（P0 8 行）；素材：`keyword-results/meltdowncrew-sources.md`（O1–O5 官方 / C1–C4 社区，抓取 2027-01-01）

## 检查 exit

| 检查 | exit |
|---|---|
| `node scripts/lint-guides.mjs meltdowncrewwiki` | 0（8 篇，0E/0W） |
| `node scripts/check-site-residue.mjs meltdowncrewwiki` | 0 |
| `node scripts/seo-check.mjs --site meltdowncrewwiki`（本地） | 0（ERROR 0 / WARN 1 S-CANONICAL-STATIC） |
| `node scripts/keyword-coverage.mjs --slug meltdowncrew --check` | 0（P0 8/8 = 100%） |
| `cd meltdowncrewwiki && pnpm install && pnpm build` | 0（✓ Compiled successfully，21/21 静态页） |
| `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs ./deploy-wiki-site.sh meltdowncrewwiki` | 0（deploy-log status ok，04:44） |
| `node scripts/seo-check.mjs --site meltdowncrewwiki --live --report logs/seo-fix-meltdowncrewwiki.md` | 0（ERROR 0 / WARN 11：L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1） |
| `node scripts/check-ad-slots.mjs meltdowncrewwiki [--live]` | **1 ⚠️ 预期**：zone global/SocialBar 与 guide/NativeBanner 无广告 ID（人工填飞书台账） |
| `node scripts/check-dashboard-registry.mjs --site meltdowncrewwiki` | 0 |
| QA quick | `logs/qa-meltdowncrewwiki-quick.md` — PASS with warnings，0 🔴 阻断 |

## 部署验证（线上）

- `vercel link --yes --project meltdowncrewwiki` → 建出 `.vercel/project.json`（prj_3rHwUngZhWQnMcpaH9iKrQtROSxt）
- `vercel inspect meltdowncrewwiki.vercel.app` → status ● Ready，Aliases 指向 `meltdowncrewwiki-7h134jred-zhaoq0103s-projects.vercel.app`（本次部署）
- curl（`--resolve meltdowncrewwiki.vercel.app:443:64.29.17.67`）：`/`、`/guides`、`/faq`、`/tier-list`、`/about`、`/contact`、`/privacy`、`/terms`、8 篇 guide、`/sitemap.xml`、`/robots.txt`、`/icon.png`、`/google12f8715471cef7b7.html` 全 200；未知路径 404
- 首页 H1=1；攻略页 H1=1 且 canonical 指向自身；sitemap 16 loc；GA4 `G-0QD767LDHW` 在位；`ca-pub` 0 命中；广告容器 0（zones 为空，人工待办）
- 内容级命中：beginner "shift's ordeals don't begin" ×2；patch notes "Freeplay Mode" ×6；release "$7.99" ×9；door codes "secret door" ×15

## 待人工

1. 飞书「站点台账(人工)2027-01」填 `meltdowncrewwiki` 两个广告位代码（global + guide）→ 20:00 sync-ledger-manual 回填并部署
2. GSC 建属性并验证（zhaoq8278@gmail.com，profile 7），验证文件已在线 200
3. 重新部署 dashboard 使新站注册线上生效
4. `public/icon.png` 仍是模板图标
5. P1 候选（demo-guide / achievements / fixes-and-bugs）D+30 前按数据补
6. 未做 git commit / push（主 Agent 统一提交）
