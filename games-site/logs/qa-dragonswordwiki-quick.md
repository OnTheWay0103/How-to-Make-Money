# QA (quick) — dragonswordwiki — 2027-01-02 04:00 轮

## 范围
- 本轮变更：新增 1 篇 `content/guides/stat-priority-guide.md`；新增 1 个原创 SVG `public/images/dragonsword-stat-priority-1-1.svg`；未改任何既有页
- 线上：https://dragonswordwiki.vercel.app/guides/stat-priority-guide
- 构建报告：`logs/expand-dragonswordwiki-2027-01-02.md`

## 结果
**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs dragonswordwiki` → exit 0；新 md 0 CJK、无 TODO/FIXME/lorem |
| lint | ✅ | `node scripts/lint-guides.mjs dragonswordwiki` → 0 ERROR / 50 WARN（均为既有 WARN，新页 0 WARN） |
| 虚构检测 | ✅ | 33 条引文逐条在 2027-01-02 抓取原件中命中（`news.json` 全量 106 条 Steam 公告、30+ 帖 HTML、`ama.txt`、fan wiki 页）；官方原句逐字命中 1.1.0 补丁；无编造数值或日期；3 处转述已改回逐字 |
| 一致性 | ✅ | 写明 `kalsion-guide.md` 的旧优先级为 pre-1.1.0 口径；`karma-guide` 只有旧 crit 小注；不冲突 |
| 写作规格 | ✅ | title 59 字符；description 151 字符；md H1=1；首段 53 词；lint 词数 1,497 |
| 非文字元素 | ✅ | 原创 SVG（1200×820，xmllint 通过，0 CJK，无溢出）+ 6 数据行属性表；未用竞品截图 |
| 来源 | ✅ | 15 条 sources = Official 5 + Community 9 + Editorial 1 |
| 内部链接与 related | ✅ | related 块状数组 6 项全部存在；站内链接 3 个 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs dragonswordwiki --live` → exit 0 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site dragonswordwiki --live --report logs/seo-fix-dragonswordwiki.md` → exit 0，ERROR 0 / WARN 64（存量） |
| 线上验证 | ✅ | HTTP 200（80,698 bytes）；H1=1；1 广告容器；SVG 200 同字节；sitemap 34 条含新 slug；/guides 含新页 |
| 部署 | ✅ | deploy exit 0 ×2（04:11、04:14 引文修正后重部署） |

## 诚实标注
- 属性优先级的社区结论标 community-reported；Defense Ignore 两派并列；官方未公布新优先级写进专节。

## QA 结论
✅ **PASS** — 无 🔴 阻断、无 🟡 警告。
