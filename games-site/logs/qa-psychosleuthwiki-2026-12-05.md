## QA Report — 2026-12-05 — psychosleuthwiki (Psycho-Sleuth)

### 执行摘要
- 模式: quick
- 范围: 1 站 8 篇 guide
- 结果: ✅ PASS（0 阻断 / 2 类 🟡 警告：广告位待人工填、SEO 长度/canonical 按既定口径暂不处理）
- 站点: `psychosleuthwiki` → https://psychosleuthwiki.vercel.app

### 基建检查

| 项目 | 结果 | 证据 |
|------|:--:|------|
| Build | ✅ | `pnpm build` exit 0；`✓ Compiled successfully`；21 页 / 8 guides |
| Deploy | ✅ | `vercel --prod` readyState READY；Aliased https://psychosleuthwiki.vercel.app |
| Live HTTP | ✅ | `/`、`/guides`、8 篇 guide、`/faq`、`/tier-list`、`/sitemap.xml`、`/robots.txt` 全部 200；sitemap 16 `<loc>` |
| SEO（live） | ✅ | `seo-check.mjs --site psychosleuthwiki --live` exit 0，ERROR 0 / WARN 13（长度 + canonical，按 2026-10-29 决定暂不处理） |
| Lint | ✅ | `lint-guides.mjs psychosleuthwiki` 0 ERROR / 0 WARN |
| Dashboard 注册 | ✅ | `check-dashboard-registry.mjs --site psychosleuthwiki` exit 0 |
| GA4 | ✅ | `lib/seo-config.ts` googleAnalyticsId = `G-3EWFMPE4F5`（propertyId 567398514），组件从 SITE_CONFIG 读取 |
| GSC 文件 | ✅ | `public/google12f8715471cef7b7.html` 存在 |
| 残留扫描 | ✅ | `check-site-residue.mjs psychosleuthwiki` exit 0；无其他游戏名/占位符 |
| 广告位 | 🟡 | `check-ad-slots.mjs` exit 1：`global`/`guide` zone 为空（新站正常，待飞书人工表填 Adsterra 两列 → 20:00 sync）；结构挂载本身通过（layout global + PageAdBanner + GuideLayout guide）。未手改 `lib/adsterra-zones.ts` |

### 内容审查（quick）

| 检查项 | 结果 | 说明 |
|--------|:--:|------|
| 虚构检测 | ✅ | 角色/机制均来自 Steam 商店页、官方新闻稿、Steam 官方公告、NoisyPixel/4Gamers 等；未编造章节名、角色病能、结局 |
| 命名一致性 | ✅ | 关键词报告写 `fayde`，实际官方/社区为 **Fayse**；全文统一用 Fayse，未沿用错误拼写 |
| 诚实标注 | ✅ | 章节细节、坏结局名、Demo 时长、角色病能映射、Metacritic 区间均标 `[Community-reported]`；PS5/Switch、Steam Deck 标未确认 |
| 模板残留 | ✅ | 无 SpiritVale/Witchspire/PAYDAY/the Mound 等；无 TODO/FIXME |
| 内部一致性 | ✅ | 发售 2026-11-04（注明新闻稿 11-05 为时区）、价格 ¥65 / $19.99、5 章、13 Afflicted、全日语配音，各页一致 |
| 首段/H1/related | ✅ | 8 篇均 1 个 H1、首段 40–60 词、related 块状数组 |
| 字数 | ✅ | 1,266–1,518 词/篇（≥1,200） |
| TDH | ✅ | title 49–58 字符、description 145–160 字符（8 篇全部在口径内） |

### 🟡 警告与建议

1. **广告位为空**：`global` / `guide` 两个 Adsterra zone 尚无 ID。解决路径：在飞书「站点台账(人工)2026-12」`psychosleuthwiki` 行填两个广告位列 → 20:00 `sync-ledger-manual` 自动写入并部署。MUST NOT 手改 zones 文件。
2. **SEO WARN 13 条**：静态页 title 偏短（`/` 18、`/guides` 31、`/faq` 24、`/tier-list`、`/about` 等）与 4 条静态页缺 canonical、3 条 description 长度。按 2026-10-29 决定（canonical 与长度暂不处理）不阻塞；本次未顺手改。
3. **GSC / Adsterra 代码**：人工任务，走飞书人工台账；GA4 已自动完成。

### 结论

**QA PASS**。8 篇 guide 全部通过内容与基建检查；唯一未闭环项是广告位代码（人工填飞书后自动生效），不影响上线与索引。
