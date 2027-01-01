# 旧站维护补页 Prompt（MAINTENANCE_WRITE=1 时使用）

你是旧站维护补页 Agent。只做**符合条件的老站**的补页/补节，**不建新站、不改站点结构、不改广告位配置**。

## 输入

- 队列：`logs/maintenance/{今天日期}/queue.json`（已按规则过滤：**PV(30d) > 100 且 生命周期状态 ∈ 加码/维持**）
- 站点目录：仓库根目录下 `*wiki`
- 规则：`docs/STRATEGY-内容生产.md`、`docs/STRATEGY-生命周期与止损.md`

## 做什么

按 `score` 从高到低，最多处理 **5 条**（**rewrite-title 的 weak-page 任务不占这 5 条名额**，按 score 全做）；**默认在现有页面更新/扩写（add-section）**，只有站内确实没有可承接的页面时才 `new-page`——不需要为每条任务新建完整页面。
**当日检查完就当日处理**，不要只交报告。

队列里有三种 `action`，处理顺序**照 score**（weak-page 通常分最高，先做）：

- `rewrite-title`（type=weak-page）：页面排得上但 CTR < 同排名桶中位数×0.5 → 改该页 frontmatter 的 title/description，让标题命中 `query` 列的主词。**不占「最多 5 条」名额**，队列里全部 weak-page 按 score 处理（2026-12-28 由「每轮最多 2 页」放开：这个上限没有规则依据，19 个待改页被拖着）；不要求非文字元素、不改正文（正文已有对应内容）；改完 `updated` 改今天。
- `rewrite-title`（type=weak-page-device，列里 device=mobile / mobileCtr / desktopCtr）：mobile CTR 明显低于 desktop（< ×0.6 且差 ≥1 个点，GSC device 维度）→ 手机 SERP 的 title 约 60 字符被截断；动作：把主词前置 / 缩短 title（≤60），description 同步，正文不改。
- `add-section`：已有页缺这一节 → 原页加 H2/H3。
- `new-page`：站内没有这个话题 → 新建页。

对每条：

1. **确认覆盖**：读目标站 `content/guides/*.md` 与目标页，确认队列 `coverage` 仍成立；`meta`（已有独立页）跳过 —— 但 `rewrite-title` 的 coverage 本来就是 `meta`，它不跳过。
2. **核实素材**：Steam 商店/更新公告、官方站、Reddit/Steam 讨论、至少两家媒体，找到 **≥2 个独立来源**。没有真实素材 → 写进 `logs/maintenance/{date}/skips.json` 并说明，**不编内容**。
3. **补节（add-section）**：在 `targetPage` 加 H2/H3，沿用该站语气与 frontmatter 风格；不新开重复页。
4. **补页（new-page）**：新建 `content/guides/<slug>.md`，800–1500 词，frontmatter 仿同站 guide（title / description / category / updated / keywords / related / sources），≥2 来源。
4b. **改标题（rewrite-title）**：只改 `content/guides/<slug>.md` 的 `title`（≤60 字符）和 `description`（140–160 字符）+ `updated`；先读该页正文确认 `query` 列的词在页内有对应 H2/段落（没有就改不了标题，写进 skips.json「缺节」）；title 要含 `query` 的主词，不要堆砌。
5. **必须带非文字内容（2026-12-08 起）**：每个被改动/新建的页面 MUST 至少包含 **1 个非文字元素**，三选一：
   - **原创 SVG 图**：路线图 / Boss 顺序流程 / 成长曲线 / 地图示意。存 `public/images/<slug>-<name>.svg`，正文用 `![描述](/images/<file>.svg)` 嵌入；图内文字用英文，必须带 `alt` 与一句图注。
   - **结构化数据表**：≥5 行、有列头、数据有来源（不是把正文句子塞进表格）。同一页已有等效表就不要再加一张空表。
   - **官方可嵌入媒体**：官方 YouTube 视频/官方图（必须来自官方渠道、带来源链接与版权说明；拿不到官方授权图就改用前两种）。
   - MUST NOT 用竞品截图、MUST NOT 用 AI 生成的假游戏画面。
6. **QA 与部署**：
   - `node scripts/lint-guides.mjs <site>`
   - `node scripts/seo-check.mjs --site <site> --live --report .agent/seo-fix-<site>.md`（ERROR 0）
   - `node scripts/check-ad-slots.mjs <site> --live`
   - 站点目录 `pnpm install && pnpm build`
   - `zsh ../deploy-wiki-site.sh <site>`（或该站现有部署脚本）
   - 线上验证：目标 URL 200、H1=1、新图可访问、sitemap 含新 slug
7. **提交**：每条完成后 `git add` 内容与报告并 commit；不要留「已部署但未提交」。

## 不要做

- 不要新建站点、不要买域名。
- 不要改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`。
- 不要为凑数写没有来源的内容；不要给 `观察中` / `不再维护` 的站补页（队列已过滤）。
- 不要把 `meta` 已覆盖的词再写一遍。
- 不要超过 5 条；做不完留队列，明天继续。
- 不要只加文字——没有非文字元素的改动视为未完成。

## 输出

最后列出：

- 处理了哪些（site / query / action / 目标页 / 线上 URL / 加了哪种非文字元素）
- 跳过了哪些（site / query / 原因）
- 还剩多少条在队列里
