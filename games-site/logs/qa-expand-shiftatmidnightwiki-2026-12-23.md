# QA (quick) — shiftatmidnightwiki — 2026-12-23

## 范围

- 本轮变更：新增 1 篇 `content/guides/hat-hunter-achievement-guide.md`；新增 1 个原创 SVG `public/images/hat-hunter-achievement-guide-flow.svg`；3 篇既有页 `related:` 块状数组各追加 1 行（无正文改动）：`spin-wheel-guide.md`、`character-customization-guide.md`、`achievements-guide.md`
- 线上：https://shiftatmidnightwiki.vercel.app/guides/hat-hunter-achievement-guide

## 结果

**QA: ✅ PASS（1/1）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs shiftatmidnightwiki` → `✓ shiftatmidnightwiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无 Hugo shortcode `{{<`；无他站游戏名/域名残留；仅 3 篇既有页各 +1 行 related（diff 已核） |
| 虚构检测（具名实体/数值） | ✅ | 具名实体只有官方与来源逐字支持的 `Hat Hunter`、`ACH_HAT_HUNTER`、29 个 hat 名（ShiftAtMidnightDB 2026-12-23 实测页面逐字列出）、`Spin Wheel`（官方公告原文）、`$10.00`（TheGamesEdge 原文）、`5 tokens`（Checkpoint / TheGamesEdge / TposeGaming 一致）；未编造开发者引述、价格、掉落率或修复承诺；"15+ hats / locker codes 0451" 只作冲突记录并标 `[Community] [Unconfirmed]` |
| 引文核对 | ✅ | 正文引文对 2026-12-23 抓取的原始文件归一化/去标签后逐条命中：News API JSON（`New Hat Hunter achievement`；demo 公告去 BBCode 后 `Uniform Customization: Hats have been added to the dress code.` 与 `"Spin Wheel": A game of chance has been installed in the break room.`）、Steam 成就统计页（`Collect all hats with the wheel spin`）、Checkpoint Guides（`the wheel sits in the break room from Shift 2, a spin costs 5 tokens and two of its six slices are hats. It never hands you one you already own`）、TheGamesEdge（`any spin that lands on a hat refunds all five tokens instead of wasting them`）、4 条 Steam 讨论帖（Finest Dawn / Baezdiazm / egg (real) / EZRI）、Disguise mod 页（`the game's own hat locker`）、Xmodhub（`15+`、`0451`）；TposeGaming 引文经 WebFetch 读取确认（curl 403 但页面可读） |
| 官方数据范围限定 | ✅ | `0.1%` 明确写「read on 23 December 2026」（Steam GetGlobalAchievementPercentagesForApp 实测 11 条：ACH_HAT_HUNTER 0.1%，原十条 11.1%–96.5%）；Steam 成就 schema 实测 `hidden: false`、api_name `ACH_HAT_HUNTER`、共 11 条；未声称 Xbox 成就列表已核（标 `[Unconfirmed]`） |
| 内部一致性 | ✅ | 与 `update-1-2-relaxed-hardcore-endless-guide`（1.2 概览，12-16 写「Pulse Scanner 等未确认」）不冲突；与 `spin-wheel-guide`（5 tokens/spin、约数、token 也可用于治疗）一致，并显式分工：新页只写 Hat Hunter 成就、全帽收集、多人帽子报告与预算估算，轮盘经济链回 spin-wheel-guide；与 `character-customization-guide`（locker/hat locker）一致；注明 `achievements-guide`（2026-11-09）仅覆盖原十条、Hat Hunter 是 1.2 新增第 11 条 |
| 来源 | ✅ | 16 条 frontmatter `sources` = Official 4 + Community 11 + Editorial 1；每条带 URL + 日期 + 核实文本；含官方 1.2 公告、Steam News API 39 条扫描、Steam 成就 API、Steam 成就统计页；社区面含 Checkpoint Guides（12-22 更新）、TheGamesEdge、TposeGaming、4 条 Steam 讨论帖、ShiftAtMidnightDB、Disguise mod、Xmodhub（冲突记录） |
| 写作规格 | ✅ | title 50 字符（40–60）；description 159 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 52 词（40–60）；lint 口径 1,324 词（800–1,500 内，0 length WARN）；split 1,539 词；H2 10 / H3 6，无跳级 |
| 非文字元素 | ✅ | 原创 SVG 决策/流程图 `public/images/hat-hunter-achievement-guide-flow.svg`（900×660，英文标注，含 `<title>`/`<desc>`，0 CJK，XML 可解析，线上 200 `image/svg+xml` 8,379 bytes，正文嵌入 + Figure 1 图注）；4 张表（Official record 8 行 / Spin result 3 行 / Dated reports 4 行 / Token budget 4 行），均带列头与来源标记；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；结构围绕 Hat Hunter 独立意图 |
| 内部链接与 related | ✅ | related 7 个（`spin-wheel-guide` / `character-customization-guide` / `achievements-guide` / `achievements-not-unlocking-guide` / `update-1-2-relaxed-hardcore-endless-guide` / `money-guide` / `patch-notes-history`）均存在，块状数组；正文站内链接 5 个（`achievements-guide`、`spin-wheel-guide`、`character-customization-guide`、`achievements-not-unlocking-guide`、`money-guide`）均存在；3 篇既有页回填 `hat-hunter-achievement-guide`，线上各页 200、H1=1、含回填链接 |
| 构建 | ✅ | `pnpm build` exit 0，`✓ Generating static pages (99/99)`，`/guides/hat-hunter-achievement-guide` 已生成；构建产物 H1=1、H2=10、tables=4、tr=23、SVG 引用 2、ad container 1 |
| 部署 | ✅ | `deploy-wiki-site.sh` exit 0（两次：初版 04:10:52、补 Disguise 来源与引号校准后 04:12:32；最终部署 `shiftatmidnightwiki-exeq0lstx-zhaoq0103s-projects.vercel.app`）；`vercel inspect` 3 次仍显示「未知」，按内容级验证确认生产域为新页；`logs/deploy-log.jsonl` 追加 2 行 `status:"ok"` |
| 线上验证 | ✅ | `dig @1.1.1.1` → 64.29.17.67；`/guides/hat-hunter-achievement-guide` HTTP 200（82,427 bytes）；title = `Shift At Midnight Hat Hunter: How to Get Every Hat · Shift At Midnight Wiki`；description 159 字符命中；H1=1；H2=10；tables=4；tr=23；`hat-hunter-achievement-guide-flow.svg` ×2；`Figure 1` ×2；正文含 0.1% 与精确引文；广告容器 1（攻略页恰好 1）；`/images/...svg` HTTP 200 `image/svg+xml` 8,379 bytes；sitemap 94 条含新 slug；`/guides` 列出新页（5 处）；首页 200 |
| SEO 检查（本地） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki` → exit 0，ERROR 0 / WARN 71（均存量；新页无 WARN） |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 81（均存量；报告内无 `hat-hunter` 条目）；无结构层 ERROR，无需修框架层 |
| 广告位（线上） | ✅ | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0，`共 1 站，通过 1，失败 0` |

## 诚实标注

- 官方帽数未公布 → 正文明确 `[Unconfirmed]`；29 个帽名来自 ShiftAtMidnightDB（非官方 fan DB）并标 `[Community]`。
- 5 tokens/spin、2/6 扇区为帽子、从 Shift 2 可用、不重复给帽、`$10.00`、完成后退 token 均为社区源并标 `[Community]`；"Shift 2" 明确写成单篇指南说法、非开发者声明，与既有 `spin-wheel-guide` 的「解锁班次未记录」并记为 `[Unconfirmed]`。
- 16 Dec 2026 玩家帖写 "coins you spent"，与其他来源的 "tokens" 措辞差异已写明。
- 3 Aug 2026 多人全帽不可见仅 1 条报告、0 回复、无开发者回应 → `[Community] [Unconfirmed]`，未写成已确认 bug 或修复。
- 回溯解锁、Xbox 成就列表、Hat Hunter 未弹出的原因均未确认 → `[Unconfirmed]`，未编造修复步骤。
- Token budget 算术为 `[Editorial]` 估算，已标注不是官方赔率。

## 已知限制（不阻断）

- 本机 Reddit 仍不可达；Steam 讨论/评测用 `steamcommunity.com` 页面 + News API + appdetails 抓取。
- `achievements-guide.md`（updated 2026-11-09）正文仍写 "exactly ten achievements"、`character-customization-guide.md`（2026-11-28）仍写帽数/解锁方式「未发布」——两者早于 Update 1.2；本轮按任务最小改动原则只回填 `related:`，未改其正文。建议主 Agent 排一次事实校准（见扩充记录 §7）。
- `logs/seo-fix-shiftatmidnightwiki.md` 由检查脚本 `--report` 覆盖生成（头部日期沿用脚本输出 2026-12-22、ERROR 0 / WARN 81）。
- `lint-guides --changed` 的 1 条 WARN 为存量 `all-doppelgangers-list.md` h1 告警，本轮未触碰。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
