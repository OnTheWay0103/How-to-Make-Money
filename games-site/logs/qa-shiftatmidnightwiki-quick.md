# QA (quick) — shiftatmidnightwiki — 2027-01-02 04:00 轮

## 范围
- 本轮变更：新增 1 篇 `content/guides/post-story-mode-vs-relaxed-endless-guide.md`；新增 1 个原创 SVG `public/images/post-story-mode-vs-relaxed-endless-guide-flow.svg`；未改任何既有页
- 线上：https://shiftatmidnightwiki.vercel.app/guides/post-story-mode-vs-relaxed-endless-guide
- 构建报告：`logs/expand-shiftatmidnightwiki-2027-01-02.md`

## 结果
**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0；新 md 0 CJK、无 TODO/FIXME/lorem |
| lint | ✅ | `node scripts/lint-guides.mjs shiftatmidnightwiki` → 0 ERROR / 25 WARN（均为既有 WARN，新页 0 WARN） |
| 虚构检测 | ✅ | 名词（POST-STORY MODE / RELAXED ENDLESS / HARDCORE ENDLESS / Rakes / Pulse Scanner / heartbeat detector / emotion reader / Storage Room）均出自 2027-01-02 抓取原文；官方未说的一律标 [Unconfirmed]；无 🔴 |
| 一致性 | ✅ | 与 update-1-2-relaxed-hardcore-endless-guide / after-night-13-guide / pulse-scanner-heartbeat-doppelganger-guide / forest-creatures-endless-guide 一致；无自噬（新页是完整模式对比，脉冲扫描页是单一 bug 报告） |
| 写作规格 | ✅ | title 53 字符；description 159 字符；md H1=1（线上 H1=1）；首段 51 词；lint 词数 1,477；H2 8 |
| 非文字元素 | ✅ | 原创 SVG（1200×760，xmllint 通过，0 CJK，getBBox 43 texts 全部在框内）+ 3 张数据表（8 行 / 5 行 / 8 行）；未用竞品截图 |
| 来源 | ✅ | 10 条 sources = Official 5 + Community 4 + Editorial 1；24/24 引文逐字命中抓取原件 |
| 内部链接与 related | ✅ | related 块状数组均存在；站内链接存在 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 80（均存量） |
| 线上验证 | ✅ | HTTP 200（78,606 bytes）；H1=1；H2=8；3 表；2 `container-`；title 正确；SVG 200 同字节（7,314 bytes）；sitemap 107 条含新 slug；/guides 含新页；未知路径 404 |
| 部署 | ✅ | deploy exit 0（04:18 与 04:22 引用修正后重部署）；alias 手工 inspect 确认 |

## 诚实标注
- 全部玩家引文标 `[Community]`；官方未写之处标 `[Unconfirmed]`；12-28 帖注明为单一报告、零回复。

## 备注（主 Agent 复核）
- 子 Agent 提示「选择前一日已判 covered 的线索」：复核认为新页聚焦「POST-STORY MODE vs RELAXED ENDLESS 是否同一回事 / 该留哪个存档」，与 pulse-scanner 页（扫描器缺失 bug）意图不同，保留新页。

## QA 结论
✅ **PASS** — 无 🔴 阻断、无 🟡 警告。
