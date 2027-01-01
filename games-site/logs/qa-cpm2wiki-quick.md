# QA (quick) — cpm2wiki — 2027-01-02 04:00 轮

## 范围
- 本轮变更：新增 1 篇 `content/guides/cpm2-money-cars-disappeared-save-fix-guide.md`；新增 1 个原创 SVG `public/images/cpm2-money-cars-disappeared-save-fix-guide-flow.svg`；未改任何既有页
- 线上：https://cpm2wiki.vercel.app/guides/cpm2-money-cars-disappeared-save-fix-guide
- 构建报告：`logs/expand-cpm2wiki-2027-01-02.md`

## 结果
**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs cpm2wiki` → exit 0；新 md 0 CJK、无 TODO/FIXME/lorem |
| lint | ✅ | `node scripts/lint-guides.mjs cpm2wiki` → 全部通过 |
| 虚构检测 | ✅ | 引文逐字核对于 2027-01-02 抓取的 10 个 Steam 讨论帖 + 差评列表 + Steam News API 10 条公告（gid 1846651706677592 / 1852363463747610 / 1851729137132429 / 1848664643360462 / 1846651706682070）+ appdetails；所有数字（25k、3.5M、13/28、50M、~2,000,000、6M、600000/600000、150k）均为玩家原话；无编造 |
| 一致性 | ✅ | 无官方公告解释清零，正文写明「No official announcement explains a wipe and no confirmed restore exists」；与既有跨存档段分工 |
| 写作规格 | ✅ | title 58 字符；description 154 字符（140–160）；md H1=1；首段 56 词；lint 词数 1,352 |
| 非文字元素 | ✅ | 原创 SVG（1000×640，xmllint 通过，0 CJK）+ 6 数据行症状表；未用竞品截图 |
| 来源 | ✅ | 20 条 sources = Official 6 + Community 13 + Editorial 1 |
| 内部链接与 related | ✅ | related 块状数组 5 项全部命中既有 slug；站内链接 3 个 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs cpm2wiki --live` → exit 0 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site cpm2wiki --live --report logs/seo-fix-cpm2wiki.md` → exit 0，ERROR 0 / WARN 9（存量） |
| 线上验证 | ✅ | HTTP 200（85,511 bytes）；H1=1；1 广告容器；SVG 200 同字节；sitemap 19 条含新 slug；/guides 含新页 |
| 部署 | ✅ | deploy exit 0 ×2（04:10 首部署、04:13 补 [Unconfirmed] 标记后重部署） |

## 诚实标注
- 所有数字为玩家原话；仅列表可见的 Community source 已在 source text 声明只见标题、未读全文、不引用内容；官方未承认清零，正文如实写明。

## QA 结论
✅ **PASS** — 无 🔴 阻断、无 🟡 警告。
