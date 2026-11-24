# QA Report — shiftatmidnightwiki — 2026-11-25

## 执行摘要
- 模式: quick
- 范围: 1 站 / 1 篇新增 guide (`music-box-location-guide.md`)
- 结果: ✅ PASS — 🔴 0 / 🟡 1 / 🟢 0

## 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| 1 | 🟡 | shiftatmidnightwiki | marionette-guide.md | 一致性 | 旧页把「rewind 会把 Entity 引过来」写成确定事实且无来源；新页把它标为 [Unconfirmed]。两页对同一机制的证据分级不一致 | 下次 deep 轮次给旧页补来源或改成 [Unconfirmed]；本轮不动旧页 |

## 内容审查

### 虚构检测
- 游戏特有名词核对：Jack-in-the-box（官方 changelog 原文 "Made Jack in the box louder."）、Marionette（Steam 讨论区主题帖与 Steam 评测原文）、Entity（官方商店页）、Shift 9（社区帖）。均能找到官方或独立社区出处。
- 无编造的武器名、Boss 名、价格、版本号。未声称存在固定 spawn 坐标、未声称 audio 有方向性、未声称 box 每夜必出 —— 三项均明确标 [Unconfirmed]。
- 三条来源分级齐全：Official 3 条、Community 6 条、Editorial 1 条（自述为综合建议）。

### 模板残留
- 其他游戏名残留：none
- The Mound / SpiritVale / NACON 模板短语：none
- 中英混用与机翻痕迹：无（正文全英文，符合本站体例）

### 诚实标注
- 含 [Unconfirmed] 标注 3 处（固定 spawn、audio 方向性、box 必出）。
- 「Shift 9」明确标注为社区观察，不是官方文档。
- [Editorial] 段落在正文开头明确声明为推荐而非开发者说法。

### 内部一致性
- 与 `marionette-guide.md` 对齐：Shift 9 起点、melody 三次、rewind 阻止 spawn、Marionette 加入 hunt —— 全部一致。
- 唯一分歧见上表 #1（rewind 仇恨，证据分级不同）。

## 基建检查

| 站点 | Build | Lint | SEO 本地 | Ad slots | Deploy | Live 页面 | SEO live | Sitemap |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ exit 0 | ✅ 0 ERROR | ✅ exit 0 | ✅ exit 0 | ✅ 新部署 READY（alias CLI 未确认） | ✅ HTTP 200 / H1=1 / index,follow / 2 ad containers | ✅ exit 0（0 ERROR / 87 WARN） | ✅ 含新 URL |

## 残留 WARN（🟡，不阻断）
- `lint-guides`: 24 WARN，其中新增页 1 条为长度 WARN（正文约 1,900 词，超过 800–1600 建议区间）；其余 23 条为存量页缺 markdown H1 的格式 WARN。
- `seo-check --live`: 87 WARN。按 2026-10-29 决定，canonical 与 title/description 长度两类暂不处理；其余为存量页字数/首段长度/内链数。
- 部署脚本输出 `vercel inspect` 取不到生产别名。已直接抓取 `https://shiftatmidnightwiki.vercel.app/guides/music-box-location-guide` 验证为 HTTP 200 且内容为本次新页，URL 生效。

## 人工事项
- `logs/qa-issues-2026-11-25.json` 未写入（本轮写入范围限制在 guides 与指定日志）；如需飞书「QA 问题跟踪」同步，由主 Agent 用 `feishu-report.mjs` 补写。
- 旧页 `marionette-guide.md` 的 rewind 仇恨断言待下次 deep 轮次统一。

QA 结果: ✅ PASS (1/1) | ⚠️ WARN (1) | 🔴 FAIL (0)
