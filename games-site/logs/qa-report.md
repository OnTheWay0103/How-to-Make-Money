## QA Report — 2026-12-02

### 执行摘要
- 模式: quick
- 范围: 1 站（legendofdefenderswiki）| 8 篇 guide + 首页/FAQ/Tier List
- 结果: ✅ PASS（内容与基建） | ⚠️ 1 项人工缺口（Adsterra 广告位未注入）

### 内容审查

| 检查项 | 结果 | 说明 |
|---|---|---|
| 虚构检测 | ✅ | 所有英雄/炮台/大炮/队长/宝石名称均可追溯到官方公告或社区 roster；未编造数值、掉率、概率 |
| 排名诚实标注 | ✅ | 所有强度排名标 `[Editorial]`，页面写版本 1.1.4（2026-11-29）与 "subject to change" |
| 社区数据限定 | ✅ | Red Dragon ~106,000 HP、~100,000 金币、矿收入等均标为社区单次存档观察 |
| 内部一致性 | ✅ | 修正了「城堡 10 级解锁自动战斗」与「清 wave 10 解锁自动战斗」的冲突，全站统一为后者 |
| 模板残留 | ✅ | `check-site-residue.mjs` exit 0；无其他游戏名、无模板描述、无错误发行商 |
| 单机事实 | ✅ | 全站明确 Single-player，无 co-op/PvP/Workshop/codes 暗示 |

### 页面与字数

| 页面 | 词数 | title 字符 | description 字符 | H1 |
|---|---:|---:|---:|---:|
| guides/hero-tier-list | 1,952 | 48 | 155 | 1 |
| guides/best-teams | 1,496 | 42 | 155 | 1 |
| guides/best-builds | 1,724 | 53 | 154 | 1 |
| guides/beginner-guide | 1,529 | 43 | 157 | 1 |
| guides/all-heroes-list | 1,383 | 46 | 153 | 1 |
| guides/tavern-recruitment-guide | 1,261 | 48 | 160 | 1 |
| guides/demon-lord-tower-rift-bosses | 1,541 | 52 | 143 | 1 |
| guides/gear-blacksmith-guide | 1,539 | 45 | 160 | 1 |

全部 ≥1,200 词；title 40–60；description 140–160；渲染后 H1 均为 1（frontmatter 标题由 GuideLayout 渲染，正文 markdown 无 H1）。

### 基建检查

| 检查 | 命令 | 结果 |
|---|---|---|
| Build | `pnpm build` | ✅ exit 0，21 个静态页，8 篇 guide 全部 SSG |
| 本地 SEO | `seo-check.mjs --site legendofdefenderswiki` | ✅ ERROR 0 / WARN 1（canonical 静态页，已知缺口） |
| 线上 SEO | `seo-check.mjs --site ... --live --report logs/seo-fix-legendofdefenderswiki.md` | ✅ ERROR 0 / WARN 12（canonical + 静态页/部分页 title·description 长度，按 2026-10-29 决定暂不处理） |
| 模板残留 | `check-site-residue.mjs legendofdefenderswiki` | ✅ exit 0 |
| Dashboard 注册 | `check-dashboard-registry.mjs --site legendofdefenderswiki` | ✅ exit 0 |
| 广告位 | `check-ad-slots.mjs legendofdefenderswiki` | ❌ exit 1 — 两个 zone 无广告 ID（人工缺口，见下） |
| 线上可达 | `curl --resolve` 首页 + 8 篇 guide + /faq + /tier-list + /guides | ✅ 全部 HTTP 200，首页 title 正确，每页 H1=1 |
| Sitemap | `/sitemap.xml` | ✅ HTTP 200，16 条 URL（8 静态 + 8 guide） |
| Robots | `/robots.txt` | ✅ Allow: /，Sitemap 指向本站 |

### 部署

- 生产 URL: https://legendofdefenderswiki.vercel.app
- 最新部署: https://legendofdefenderswiki-a4oagu6c8-zhaoq0103s-projects.vercel.app
- 线上内容已复验：beginner-guide 含修正后的 "clear wave 10 for auto battle"；FAQ 已改为 demo/语言问题，全站无 codes 关键词。
- alias 已确认：`vercel inspect legendofdefenderswiki.vercel.app` 显示 Aliases 指向 `legendofdefenderswiki-a4oagu6c8-...`（脚本内的 project-name inspect 写法取不到，已手工复核）。
- Root Directory：API 返回 `rootDirectory: null`（CLI inspect 显示 "." 为无 Git 项目默认值）。

### 人工缺口（不阻断内容，但需本人/20:00 回填）

1. **Adsterra 两个广告位为空**：`lib/adsterra-zones.ts` 是模板空数组；需在飞书「站点台账(人工)2026-12」的 `广告位1-SocialBar-code` / `广告位2-NativeBanner-code` 填入，等 `sync-ledger-manual`（每日 20:00）回填并部署。`check-ad-slots.mjs` 在此之前必然 exit 1；MUST NOT 手改 zones 文件。
2. **GSC 属性**：`public/google12f8715471cef7b7.html` 已随模板部署；GSC 属性本身尚未创建/验证，需按 `gsc-auth.mjs --status` 对账后处理。
3. **GA4**：已由 `new-site.mjs` 自动创建（propertyId 566684795，measurementId G-4764ZWQG82），Dashboard 注册已通过，飞书人工表已回填两列。
4. **站点图标**：`public/icon.png` 仍是模板图，建议后续替换。

### 结论

内容层与结构层 PASS，可交主 Agent commit。广告位缺口按项目既定流程等待飞书回填，不影响本次上线。
