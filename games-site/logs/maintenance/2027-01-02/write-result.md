# 旧站维护补页执行结果 2027-01-02（05:13 轮）

队列：`logs/maintenance/2027-01-02/queue.json`（173 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-04 → 2026-12-31；generatedAt 2027-01-01T21:13:08Z）

> 更早两轮存档：01:13 轮 125 条 → `round-0113/`，03:13 轮 280 条 → `round-0313/`。本文件是 **05:13 版 173 条的判定**（批站 = cpm2 / spiritvale / themound / gotoown / gonefishing / moonlightpeaks / zedzone / groundbranch / bonehold / dinoblade / phantomtower / shiftatmidnight）。

**本轮结论：改 3 个页面的 title/description（rewrite-title；其中 2 条 weak-page-device、1 条 weak-page），0 个补节、0 个新页；170 条跳过。** 173 条全部有判定：3 处理 + 170 跳过（118 条 add-section 已覆盖 + 1 条他页覆盖 + 1 条缺节 + 1 条作弊类 + 24 条 new-page 噪声/无目标 + 24 条 weak-page 沿用先前轮已改）。

## 已处理（3 条，均为 rewrite-title：weak-page 1 条 + weak-page-device 2 条）

这 3 个页面的 `updated` 都是 2026-09-17（12-28~12-31 三轮维护轮都没改过），且正文 H2 已覆盖 query 主词，是本批里唯一「真待改」的 weak-page（1 条 weak-page + 2 条 weak-page-device）。其余 25 条 weak-page 中：24 条在 12-24~2027-01-01 已改过（GSC 窗口内改写后数据 ≤8 天，CTR 仍是旧标题数据）；1 条（spiritvale jitter → updates-patch-notes）缺节。

| # | 站点 | 本轮 GSC query | 曝光 / 点击 / CTR / 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---|---|---|---|---|
| 1 | themoundwiki | what is sneaky mound | 762 / 3 / 0.39% / 6.64 | `stealth-guide` | What Is Sneaky Mound? Stealth & Noise Guide for The Mound (57) | https://themoundwiki.vercel.app/guides/stealth-guide |
| 2 | themoundwiki | （device=mobile）solo-guide | mobile 318 / CTR 0.31% vs desktop 90 / 2.22% | `solo-guide` | The Mound Solo Guide: Playing Alone with One Unreliable Bot (59) | https://themoundwiki.vercel.app/guides/solo-guide |
| 3 | themoundwiki | （device=mobile）maps-locations-guide | mobile 204 / CTR 0.49% vs desktop 81 / 4.94% | `maps-locations-guide` | The Mound Maps Guide: Locations & Navigation Explained (54) | https://themoundwiki.vercel.app/guides/maps-locations-guide |

说明：

- **themoundwiki `stealth-guide`**（weak-page）：原标题 79 字符（>60）且不含 query 词 sneaky；新 title 以 `What Is Sneaky Mound?` 前置（57 字符）；description 273 → 151 字符（合规）；正文 H2「How noise works」「Silent kills — what the backstab actually does」「The stealth route」已覆盖 stealth 内容（sneaky 仅出现在 query/title 层，正文用 stealth/sneak 表述）→ 正文未改；keywords 前置 `what is sneaky mound` / `sneaky mound`；`updated` 2026-09-17 → 2027-01-02。
- **themoundwiki `solo-guide`**（weak-page-device，mobile CTR 0.31% vs desktop 2.22%，比值 0.14 < 0.6 且差 1.91pt）：原标题 62 字符、description 314 字符（远超 160）；新 title 59 字符（主词 solo 前置 + 游戏名）；description 314 → 156 字符；正文 H2「The bot companion — what is actually documented」「Solo is a different game」已覆盖 → 正文未改；keywords 前置 `the mound solo guide` / `the mound solo tips`；`updated` 2026-09-17 → 2027-01-02。
- **themoundwiki `maps-locations-guide`**（weak-page-device，mobile CTR 0.49% vs desktop 4.94%，比值 0.10 < 0.6 且差 4.45pt）：原标题 59 字符但以 `The Mound Maps & Navigation` 开头、mobile 截断位置不含主词 maps；新 title 54 字符 `The Mound Maps Guide: Locations & Navigation Explained`；description 338 → 152 字符；正文 H2「What the game actually calls its places」「The navigation tools that are real」「Route planning rules that survive the rewrite」已覆盖 → 正文未改；`updated` 2026-09-17 → 2027-01-02。
- 三页均按 4b：只改 frontmatter 的 title / description / updated（+ keywords 排序），**正文未改**；rewrite-title 不要求新增非文字元素（三页原本都有 ≥5 行数据表：stealth-guide 8 张、maps-locations-guide 5 张、solo-guide 6 张）。
- 站内 title 重复检查：themoundwiki 45 篇 guide 无重复（grep 后无重复标题）。

## 跳过（170 条）

全部写入 `logs/maintenance/2027-01-02/skips.json`（每条带 type / coverage / action / reason / kind）。

- **118 条 add-section 已覆盖**：逐条比对目标页正文与 query 关键词 —— 关键词全在正文；缺词为同义/词形/拼写（1000、parking、people、vale、gogo、method、norberts、glückspulver 等）已逐条核实。
- **1 条已覆盖（他页）**：`how many people can play shift at midnight` → net-database-wrong-info-guide 讲 doppelganger 数据库错误、无对应，人数正解在 multiplayer-faq-guide（队列分配错页，未改该页）。
- **1 条缺节（4b）**：`spiritvalewiki / spiritvale jitter` → `updates-patch-notes`：query 主词 jitter 只在该页 sources/known-issues 表格一行出现（「Server lag/jitter at peak hours」），无对应 H2/段落（正文主讲解在 connection-server-guide）→ 不改标题。
- **1 条作弊类/无来源**：`cpm2wiki / cpm2 coin injection` → `new-page`：trainer / modded APK 偷币类无官方或可靠来源；mods 指南已明确「不助作弊」；队列报告标「观察」不「该写」→ 不建页。
- **24 条 new-page 无目标/噪声**：队列 targetPage 为空（`cpm 20cv vs magnacut` / `cpm 20cv vs s35vn` 刀具型号；`how far is the mound from home plate` / `pitcher ... mound` 棒球；`gone fishing guide service richland chambers` / `texoma` 钓鱼地；`line tower wars best maze` / `naruto blazing phantom castle` 他游戏；`zone by zip code` / `z time zone map` 时间区；`ground branch vs operator vs ready or not` / `operators vs functions` / `operator vs operative`；`how to get lamborghini`、`how to make glitch car 2025`、`how to get 10000 coins`、`how to prevent fps drop` 等）→ 不建页。
- **24 条沿用先前轮已改**：`updated` 在 2026-12-24 ~ 2027-01-01 之间（12-28~12-31 维护轮已改 title/description 并部署），当前 GSC 窗口 12-04→12-31 内改写后数据 ≤8 天、CTR 仍是旧标题数据 → 本轮不重复改。名单：themound beginner-guide / coop-strategy-guide / money-guide / nightmare-mode、gonefishing gone-fishing-beginner-guide、cpm2 cpm2-faq、moonlightpeakswiki potions-guide / advanced-guide / cooking-recipes-guide、shiftatmidnight faq-content / multiplayer-faq-guide / customer-stuck-duplicate-guide / outdoor-tasks-forest-guide、gotown faq-guide / treasure-hunting-guide、groundbranch groundbranch-release-faq、spiritvale combat-controls-guide / crafting-guide / dark-fortress-guide / connection-server-guide / dungeon-guide / party-exp-and-loot-sharing-guide、zedzone zed-zone-multiplayer（沿用 12-31 03:12 判定：dedicated server 无官方来源，正文只有 [Unconfirmed] 一句）等。
- **按 score 排序的「最多 5 条」名额**：本轮 rewrite-title 3 条（weak-page 不占 5 条上限）；add-section 无「真缺口 + ≥2 独立来源」的新条目，未凑数。

## QA / 部署 / 线上验证（themoundwiki）

- `node scripts/lint-guides.mjs themoundwiki`：0 ERROR / 8 WARN；`--changed`：0 ERROR / 6 WARN（均既有口径项：无 sources / length 超区间）
- `node scripts/seo-check.mjs --site themoundwiki --live --report logs/seo-fix-themoundwiki.md`：ERROR 0 / WARN 87（既有 WARN）
- `node scripts/check-ad-slots.mjs themoundwiki --live`：✅ 通过 1/1
- `pnpm install && pnpm build`（themoundwiki）：exit 0；构建产物 `.next/server/app/guides/{stealth-guide,solo-guide,maps-locations-guide}.html` 的 `<title>` / `<meta description>` 已核对为新值、H1=1
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh themoundwiki`：exit 0（首次 Not authorized → whoami 刷新后重试成功；`vercel inspect` 取不到生产别名，以线上内容为准）；`logs/deploy-log.jsonl` 已写入
- 线上验证（dig @1.1.1.1 + `curl --resolve`）：三个 URL HTTP 200、H1=1、`<title>` = 新值 + ` · The Mound Wiki`、description = 新值；sitemap.xml HTTP 200 且含三个 slug

## 剩余队列

173 条：3 处理 + 170 跳过；**0 条未判定**。
下轮优先：等 GSC 窗口滚到 12-30 之后，看这 3 页与 12-24~12-31 改过的 24 页 CTR 是否回升；`spiritvale jitter` → updates-patch-notes 仍缺节，可考虑把 stats 页内链加到 related。
