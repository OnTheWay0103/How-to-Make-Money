# 扩充记录 — shiftatmidnightwiki — 2026-11-11

- **名单来源**：`node scripts/expansion-targets.mjs --json` 的 `eligible[]`（唯一事实源）
- **验证**：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0，PV30=1247，状态=加码
- **本轮产出**：`content/guides/new-customers-guide.md` — "Shift At Midnight New Customers: 45 Added NPCs & Tells"（1,500 词）

## 选题依据（真实玩家反馈）

1. **GSC 缺口词表**（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-10-06 → 2026-11-02）：31 条「该新建的页」候选里，绝大多数是**更新后新增顾客的名字**，站内三级结构全未覆盖：
   - `shift at midnight private investigator` 42 曝光 / 0 点击
   - `trey banks shift at midnight` 38 / 0、`shift at midnight trey banks` 19 / 1
   - `shift at midnight antler guy` 34 / 1
   - `frank park shift at midnight` 22 / 1、`shift at midnight frank park` 19 / 0
   - `shift at midnight dia nuur` 13 / 0、`oswald snoot` 12 / 0、`jin seo` 11 / 0、`mateo` 10 / 1
   - 合计约 380 曝光、0–1 点击 → 有人搜、我们一页都没有
2. **站内覆盖核对**：`grep -ril` 检查 Trey Banks / Frank Park / Dia Nuur / Jin Seo / Oswald Snoot / Mateo / Crystal Compton 等 12 个名字，46 篇 guide **全站 0 命中** —— 这不是「已有小节」，是真空。
3. **官方事实**：Steam News API（app 3722330）两条公告逐字确认「15 new customers」（2026-08-20）与「30 NEW CUSTOMERS」（2026-09-01），均写入 STORY MODE 与 ENDLESS MODE。旧 doppelganger 清单只覆盖首发 12 夜。

## 素材与双源

- **官方（2 条）**：Steam 公告 2026-08-20、2026-09-01（逐字读取，见 frontmatter `sources`）
- **社区（2 条）**：shiftatmidnight.wiki 顾客名册（2026-11-11 取）、FuxoLogy 顾客/替身对照表（2026-09-01 更新，2026-11-11 取）
- **口径**：两个名册都出现的 13 个名字写成「可核对」；只有一个来源的 5 个名字标注单源；两个来源冲突的（Oswald Snoot 疤痕）明确写「未定论」，不替读者选边；9-01 批次的 30 人社区尚未逐一点名，页面直说「不要相信声称能列全 30 人的清单，包括本文」

## 检查证据链

| 检查 | 命令 | 结果 |
|---|---|---|
| 构建 | `pnpm build`（shiftatmidnightwiki） | ✅ 59/59 静态页，含 `/guides/new-customers-guide` |
| SEO | `node scripts/seo-check.mjs --site shiftatmidnightwiki --report ...` | ✅ ERROR 0 / WARN 77 |
| SEO（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live` | ✅ ERROR 0 / WARN 87 |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0 |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ 1/1 |
| 部署 | `./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ HTTP 200 |
| 线上页面 | `/guides/new-customers-guide` | ✅ 200 / 65,868 bytes |
| sitemap | `/sitemap.xml` | ✅ 200，含新页 |

## 备注

- 首次部署返回 `Not authorized`，重试一次即成功（与 deploy 脚本 2026-08-27 记录的 CLI 会话刷新问题一致，未使用 `--token`）。
- `vercel inspect` 三次未取到生产别名：部署 HTTP 200 且新页线上可访问，按脚本提示「不要把握不到的当已验证」，别名归属记「未知」。
