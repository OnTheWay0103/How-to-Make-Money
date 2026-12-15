# QA Report — EXPAND-2026-12-15-shiftatmidnightwiki (quick)

## 执行摘要

- 模式: quick（仅审查本轮新增 1 篇）
- 范围: `shiftatmidnightwiki/content/guides/frame-drops-slow-items-fps-guide.md`
- 结果: ✅ PASS（无阻断、无警告）

## Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|------|--------|----------|------|
| shiftatmidnightwiki | 78（本轮新增 1） | 0（`check-site-residue.mjs` exit 0；无 Hugo shortcode、无他站游戏名/域名；无中文/中文标记） | ✅ Clean |

## Content Quality Sampling

| 站点 | 新增数 | 编造情况 | 备注 |
|------|--------|----------|------|
| shiftatmidnightwiki | 1 | ✅ 未发现编造 | 具名事实均可回溯到本轮抓取的 Steam 官方源或 Steam 讨论帖原文；无精确数值编造 |

### 事实与标注核对

- 官方事实（Steam 商店页与 Steam News API 本轮 2026-12-15 实抓）：开发者 Bun Muen、发行商 Kwalee、发售日 22 Jul 2026、最低/推荐配置、评论汇总 95% of 6,463（近 30 天 96% of 2,967）、最新玩法 changelog 2026-09-01 仅写 "Lots of various bug fixes and crash fixes"——与页面表述一致，均标 `[Official]`。
- 社区事实（Steam 讨论帖 5 条 + VaporLens 聚合 1 条）：逐条对照抓取原文（"Are items supposed to slow down…"、"Huge frame drops… hovering…"、"80% GPU USAGE ON A 4090?!"、"Game Suddenly Unplayable?" 的原文与日期）；VaporLens 明确标为弱佐证（无逐条引文/日期）。均标 `[Community]`。
- 玩家报告互相冲突处（V-Sync 是否有效、240→30 是否有效）如实并列，未简化为单一结论；"outline shader 是原因"标为玩家推测，页面 FAQ 与正文标 `[Unconfirmed]`/社区理论。
- 现有 `pc-performance-guide.md` 的设置建议（V-Sync off、cap 略低于刷新率）与新页玩家报告（60 FPS cap）冲突处已在正文显式说明，避免站内矛盾。
- 无中文标记泄漏（CJK 扫描 0 命中）；无虚构 Boss/武器/评分；未写 Patch 版本声明。

### 写作规格

| 项 | 结果 |
|----|------|
| title 长度 | 56 字符（40–60 ✅） |
| description 长度 | 149 字符（140–160 ✅） |
| 正文 H1 | 1 个（`# Shift At Midnight Frame Drops & Slow Items: High FPS Fix`，ReactMarkdown 丢弃首行 H1 由模板渲染唯一 H1） |
| 首段 | 58 词（40–60 ✅） |
| 字数 | 散文/标记 1,477 split words（字母数字词 1,436），在 800–1,500 口径内 |
| 非文字元素 | 1 张 6 行数据表（症状 / 报告处 / 疑似触发 / 有效办法）✅ |
| frontmatter | title, description, category, version, updated, date（2026-12-15）, keywords, related, sources 齐全 ✅ |
| related | 块状数组，5 个 slug 均存在 ✅ |
| 站内链接 | 4 个内链（pc-performance-guide / final-chase-too-hard-guide / coop-items-disappearing-guide / bug-fixes-stuck-items-softlocks），锚文本描述性 ✅ |
| sources | 8 条 = Official 2 + Community 5 + Editorial 1（≥2 独立来源且 ≥1 官方 ✅） |

## 基建检查

| 站点 | Lint | Residue | Ad Slots（本地/线上） | SEO 本地 | SEO 线上 | Build/Deploy |
|------|:----:|:-------:|:---------------------:|:--------:|:--------:|:------------:|
| shiftatmidnightwiki | ✅ exit 0 | ✅ exit 0 | ✅ exit 0 / ✅ exit 0 | ✅ exit 0（ERROR 0 / WARN 73） | ✅ exit 0（ERROR 0 / WARN 83） | ✅ HTTP 200 |

- 线上复验（`dig @1.1.1.1` → `64.29.17.67`，`curl --resolve`）：新页 `HTTP 200`，`<title>` 为 `Shift At Midnight Frame Drops &amp; Slow Items: High FPS Fix · Shift At Midnight Wiki`，线上 H1 计数 1，正文标记命中 4/4（首段、60 FPS 小节、outline shader、Bottom Line）；`/sitemap.xml` 86 条 URL 且含 `frame-drops-slow-items-fps-guide`。
- `seo-check --live` WARN 均为此前存量项（长度/字数/canonical 已知缺口），按规则不处理、不阻断。

## 结论

✅ PASS — 无 🔴/🟡 项。
