# QA (quick) — sephiriawiki — 2027-01-02 04:00 轮

## 范围
- 本轮变更：新增 1 篇 `content/guides/controller-menu-opening-cannot-open-during-combat-guide.md`；新增 1 个原创 SVG `public/images/controller-menu-opening-cannot-open-during-combat-guide-flow.svg`；未改任何既有页
- 线上：https://sephiriawiki.vercel.app/guides/controller-menu-opening-cannot-open-during-combat-guide
- 构建报告：`logs/expand-sephiriawiki-2027-01-02.md`

## 结果
**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs sephiriawiki` → exit 0；新 md 0 CJK、无 TODO/FIXME/lorem |
| lint | ✅ | `node scripts/lint-guides.mjs sephiriawiki` → 0 ERROR / 14 WARN（均为既有 WARN，新页 0 WARN） |
| 虚构检测 | ✅ | 引文逐字核对于 2027-01-02 抓取的 Steam 讨论帖 `362141141430314991`（OP 25 Dec + 回复 26 Dec）与 Steam News API（1.0.26 gid 1840944183776721、1.1.4 gid 1849458702689615、1.1.5 gid 1851095567577006）+ 置顶 FAQ；「stick click 默认绑定哪个菜单」标 [Unconfirmed]；无编造 |
| 写作规格 | ✅ | title 55 字符；description 144 字符；md H1=1；首段 52 词；lint 词数 1,339；H2 结构完整 |
| 非文字元素 | ✅ | 原创 SVG（920×600，xmllint 通过，0 CJK）+ 4 行数据表；未用竞品截图 |
| 来源 | ✅ | 8 条 sources = Official 4 + Community 3 + Editorial 1；引文逐字命中 |
| 内部链接与 related | ✅ | related 块状数组 5 项全部命中既有 slug；站内链接 4 个 |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → exit 0，ERROR 0 / WARN 101（存量） |
| 线上验证 | ✅ | HTTP 200（69,906 bytes）；H1=1；1 广告容器；SVG 200 同字节；sitemap 66 条含新 slug；/guides 含新页 |
| 部署 | ✅ | deploy exit 0（04:09:42） |

## 诚实标注
- 玩家引文标 `[Community]`；未把社区诊断写成官方声明；未给自算数值。

## QA 结论
✅ **PASS** — 无 🔴 阻断、无 🟡 警告。
