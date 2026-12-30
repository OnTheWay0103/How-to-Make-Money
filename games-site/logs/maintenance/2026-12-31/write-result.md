# 旧站维护补页执行结果 2026-12-31（05:12 轮）

队列：`logs/maintenance/2026-12-31/queue.json`（119 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-02 → 2026-12-29；generatedAt 2026-12-30T21:12:31Z）

> 今日 01:12 轮（116 条 / 另 12 站）与 03:12 轮（272 条 / 22 站）判定存档在 `round-0112/`、`round-0312/`。本文件是 05:12 版 119 条的判定。

**本轮结论：改 3 个页面的 title/description（rewrite-title），0 个补节、0 个新页。** 119 条全部有判定：3 处理 + 116 跳过（18 沿用 12-29/30 已改 + 98 沿用 03:12 轮「已覆盖/噪声/无源」判定）。

## 已处理（3，均为 weak-page / rewrite-title，commit `f67c0287`）

| # | 站点 | 本轮 GSC query | 曝光 / 点击 / CTR / 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---|---|---|---|---|
| 1 | cpm2wiki | is cpm2 on ps5 | 3181 / 3 / 0.09% / 8.40 | `cpm2-faq` | Is CPM 2 on PS5, Xbox or Switch? Console Status & FAQ (55) | https://cpm2wiki.vercel.app/guides/cpm2-faq |
| 2 | spiritvalewiki | spiritvale bosses | 232 / 0 / 0% / 18.9 | `dark-fortress-guide` | SpiritVale Bosses Guide: Dark Fortress Echo Bosses & Drops (57) | https://spiritvalewiki.vercel.app/guides/dark-fortress-guide |
| 3 | gotownwiki | go go town cross play | 589 / 3 / 0.51% / 6.95 | `faq-guide` | Go-Go Town Crossplay and FAQ: Platforms, Co-op & Saves (53) | https://gotownwiki.vercel.app/guides/faq-guide |

- **cpm2-faq**（12-29 改过，原标题「Is CPM 2 on PS5? Platforms, Release Date & Crossplay FAQ」）：这一版 title 里没有 query 原词 `is cpm2 on ps5`，desc 也超长。新 title 以 query 开头并补全 Xbox / Switch；desc 156 字符。正文 H2「What platforms is CPM 2 on?」（PS5 / Xbox / Switch 三行 Not announced）、H2「Does CPM 2 have crossplay?」「… cross-save?」已在，正文未改。
- **dark-fortress-guide**（自 09-17 未改，本轮首次处理）：原标题 85 字符、不含 `bosses`，query 排 18.9 零点击。新 title 以 `SpiritVale Bosses Guide` 命中 query 主词；desc 157 字符。正文整页即 Dark Fortress 的 8 个 Echo 怪 + 7 个 155 级 Echo Master boss 表与掉落，正文未改。**口径备注**：GSC 里这个 query 的落地页就是本页（队列 data-driven），但正文讲的是 Dark Fortress 一组 boss、不是全游戏 boss 总览——若下个窗口仍零点击，应把 query 引导到总览页（endgame-guide / raid-boss-guide）而不是继续在这页加词。
- **faq-guide**（自 11-26 未改，本轮首次处理）：原标题「Go-Go Town! FAQ — Common Questions, Answered」不含 crossplay。新 title `Go-Go Town Crossplay and FAQ` 命中 query；desc 152 字符。正文 H2「Does Go-Go Town Support Crossplay?」+ 平台表 + FAQ 条目已在（与 `coop-multiplayer-guide` 一致：PC↔主机不支持跨平台联机），正文未改。
- 三页均 **rewrite-title 不要求新增非文字元素**（按 4b；12-28~30 同口径）；三页原本就有数据表（平台表 / 掉落表 / FAQ 表）。
- `updated` 均改为 2026-12-31；无站内 title 重复（比对过三站全部 guide 标题）。

## 跳过（116 条）

全部写入 `logs/maintenance/2026-12-31/round-0512/skips-0512.json`（每条带 type / coverage / reason）。

- **18 条 weak-page 已在 12-29/30 改过 → 不重改**（updated 2026-12-29/30，commit 4425c1d9 / a2cd3e7f / 966fff8e）：themound ×4、spiritvale ×5、gotown ×2（one-point-zero-update-guide / treasure-hunting-guide）、moonlight ×2（potions-guide / cooking-recipes-guide）、neonabyss2 ×1（neon-abyss-2-1-0-update）、gonefishing ×1、groundbranch ×3（groundbranch-multiplayer-coop / groundbranch-release-faq / groundbranch-game-modes）。GSC 窗口只滚 1 天（12-02→12-29 对比前一天 12-01→12-28），CTR 仍是旧窗口数据；等下一窗口若仍判弱页再看。
- **98 条 add-section / new-page 沿用 03:12 轮判定**（同一批 12 站、同一窗口，03:12 轮已逐条核过）：add-section 多为目标页已有 H2/段落（如 cpm2 金币系列 → coins-money-guide / beginner-guide；zedzone map/traits/tips → base-building / best-build / beginner-guide H2；moonlight 多角色约会 / 心事件 / Alter Ego → romance-guide / advanced-guide / potions-guide；groundbranch console → settings-controls 命令表）；new-page 为撞名噪声（the mound 棒球 / mount and blade、zed zone zip code、ground branch vs operator）或单源（cpm2 coin injection）。本轮抽查确认目标页 heading 仍在。
- **按 score 排序的「最多 5 条」名额**：本轮 rewrite-title 已处理 3 条（weak-page 不占 5 条上限），add-section 没有找到「真缺口 + ≥2 独立来源」的新条目，未凑数。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs`：cpm2 0 ERROR / 0 WARN；spiritvale 0 ERROR / 18 WARN（既有：无 H1、缺 Official 源）；gotown 0 ERROR / 4 WARN（既有：缺 Official 源）。
- `node scripts/seo-check.mjs --site <site>`：三站 ERROR 0（期间 cpm2-faq desc 169→156 后复查通过）。
- `pnpm install && pnpm build`：三站 exit 0；`.next/server/app/guides/<slug>.html` 的 `<title>` / meta description 已为新值（3/3）。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`：三站 exit 0（cpm2 首次 Not authorized → 脚本 whoami 刷新后重试成功；gotown rootDirectory PATCH 忽略，本应已空）。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：三站 ERROR 0（cpm2 WARN 9 / spiritvale 117 / gotown 54，均为既有口径项）。
- `node scripts/check-ad-slots.mjs <site> --live`：三站通过 1/1。
- 线上验证（dig @1.1.1.1 + `curl --resolve`）：
  - cpm2wiki `/guides/cpm2-faq` HTTP 200、H1=1、`<title>Is CPM 2 on PS5, Xbox or Switch? Console Status & FAQ · CPM 2 Wiki`、sitemap 含 slug
  - spiritvalewiki `/guides/dark-fortress-guide` HTTP 200、H1=1、`<title>SpiritVale Bosses Guide: Dark Fortress Echo Bosses & Drops · SpiritVale Wiki`、sitemap 含 slug
  - gotownwiki `/guides/faq-guide` HTTP 200、H1=1、`<title>Go-Go Town Crossplay and FAQ: Platforms, Co-op & Saves · Go-Go Town! Wiki`、sitemap 含 slug

## 剩余队列

119 条：3 处理（rewrite-title）+ 116 跳过（18 沿用已改 + 98 沿用 03:12 判定）；**0 条未判定**。
下轮优先：等 GSC 窗口滚到 12-30 后，看这 3 页与 12-29/30 改过的 18 页 CTR 是否回升；`dark-fortress-guide` 若仍零点击，考虑把 `spiritvale bosses` 引导到 boss 总览页。
