# 旧站维护补页执行结果 2027-01-02（03:13 轮）

队列：`logs/maintenance/2027-01-02/queue.json`（280 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-04 → 2026-12-31；generatedAt 2027-01-01T19:13:02Z）

> 今日 01:13 轮（125 条 / 另 12 站：godzilla/fallentear/grainrot/expeditionssamurai 等）存档在 `round-0113/`；本文件是 **03:13 版 280 条的判定**（批站 = sephiria / queensdomain / monomoon / tearsofmetal / restory / laceysflashgames / mistfallhunter / bigwalk / stagetour / carnivalhunt / mystralia / lunarium）。

**本轮结论：改 1 个页面的 title/description（rewrite-title），0 个补节、0 个新页；279 条跳过。** 280 条全部有判定：1 处理 + 279 跳过（17 条 weak-page 沿用 12-28~12-30 已改 + 1 条 weak-page 缺节 + 226 条 add-section 已覆盖 + 1 条无来源 + 1 条撞名 + 33 条 new-page 无目标/噪声）。

## 已处理（1 条，weak-page / rewrite-title）

| # | 站点 | GSC query | 曝光 / 点击 / CTR / 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---|---|---|---|---|
| 1 | sephiriawiki | sephiria demo vs full game | 601 / 2 / 0.33% / 8.48 | `faq-content` | Sephiria Demo vs Full Game: What You Get & Differences (54) | https://sephiriawiki.vercel.app/guides/faq-content |

说明：

- **sephiriawiki `faq-content`**（`updated: 2026-08-21`，本批里唯一既没在 12-28~12-30 改过、也没缺节的 weak-page）：
  - 原标题 63 字符（超 60 口径）且不含 query 主词 demo：`Frequently Asked Questions — 15 Common Questions About Sephiria`
  - 新 title：`Sephiria Demo vs Full Game: What You Get & Differences`（54 字符，query 主词 demo / full game 前置）
  - description 173 → 157 字符（合规），起首 `Sephiria demo vs full game:`，内容取自正文 H2「14. Is there a demo?」（免费 Steam demo = 首章 The Rooted Depths、进度不继承；完整版 6 章）
  - keywords 补 `sephiria demo vs full game` / `sephiria demo` / `sephiria full game`
  - 正文未改（4b 已核实：H2「14. Is there a demo?」+ 段落已覆盖 query）
  - `updated` 2026-08-21 → 2027-01-02；站内 title 无重复（57 篇 guide 唯一标题）

## 跳过（279 条）

全部写入 `logs/maintenance/2027-01-02/skips.json`（每条带 type / coverage / action / reason / kind）。

- **17 条 weak-page 沿用 12-28~12-30 已改**（updated ≥ 2026-12-28，commit 571f3dd0 / f1b0aaab / a2cd3e7f）：queensdomain endings-and-achievements / key-items-and-lenses / siraatsu-castle-walkthrough、bigwalk multiplayer-coop-guide / beginner-guide / how-long-to-beat、monomoon faq、laceysflashgames faq、sephiria inscriptions-guide / game-length-guide、tearsofmetal boss-guide、mystralia echoes-of-mystralia-sequel-guide、lunarium beginner-guide / lune-guide、restory save-file-backup-guide / faq-content、stagetour multiplayer-crossplay。当前窗口 12-04→12-31 里改写后只有 1–3 天数据（≤11%），CTR 仍是旧标题数据 → 等下一窗口再判是否重改。
- **1 条 weak-page 缺节（4b）**：`sephiriawiki / sephiria true damage` → `patch-1-0-31-build-changes-guide`。正文只在 Midday Whetstone 表格行（line 56）出现 `True Damage +1/1/2/2/2`，无 True Damage 的 H2/段落；专用讲解在 `stats-explained-guide`（H2「True Damage — flat damage that skips the armor check」）。改这页 title 会与正文不符 → 不改（2026-12-30 01:12 轮同因跳过）。
- **226 条 add-section 已覆盖**：逐条比对目标页正文与 query 关键词 —— 213 条关键词全在正文；11 条缺词为同义/拼写/词形/他页覆盖（masies→Maisie's、unoks→Unok's Remains、benches→bench、chests→chest、skeletons→skeleton boss、resting→beginner-guide Crystal Monuments 节等，逐条已核实）；2 条沿用 12-17 复核（sephiria planet build weapon / best weapon for planet build → combo-system-guide 的「Planet builds」H2）。最高分的几个（queens domain top of tower of knowledge 192、money farm 155、strange silver etched skull 147、sephiria planet build 83、big walk push to talk button 71 等）都已实测正文有对应 H2/段落。
- **1 条无来源（autocomplete，无曝光）**：`tears of metal how to unlock arena` → healing-guide（队列分配）；站内没有 arena 解锁章节，全站 grep 无 unlock arena，无 ≥2 独立来源 → 不补节。
- **1 条撞名噪声**：`how many hunt a killer games are there` → hunters-guide 指另一款游戏 Hunt A Killer；hunters-guide 已有本游戏「How Many Killers Are There in Carnival Hunt?」正确回答。
- **33 条 new-page 无目标/噪声**：队列 targetPage 为空（`big walk wikipedia` / `monomoon wikipedia` 名称词；`how long to beat days gone` / `how long is recovery from…` 等非本游戏通用词；`lacey chabert net worth` 人名；`fortnite concerts` / `hamilton stage show` 等撞名）→ 不建页。
- **按 score 排序的「最多 5 条」名额**：本轮无「真缺口 + ≥2 独立来源」的 add-section / new-page 新条目，未凑数。

## 工具

- 本轮新增 `skips.json` 生成方式：逐条读目标页正文做关键词覆盖核对（stopword 过滤后 miss 列表），miss 为品牌词/同义时归「已覆盖（同义）」；weak-page 读 frontmatter `updated` 判沿用；未识别的写「缺节」并给证据行号。

## QA / 部署 / 线上验证（sephiriawiki）

- `node scripts/lint-guides.mjs sephiriawiki`：0 ERROR / 14 WARN（均为既有口径项，非本轮引入）
- `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md`：ERROR 0 / WARN 101（既有 WARN）
- `node scripts/check-ad-slots.mjs sephiriawiki --live`：✅ 通过
- `pnpm build`（sephiriawiki）：exit 0；构建产物 `.next/server/app/guides/faq-content.html` 的 `<title>` / `<meta description>` 已核对为新值、H1=1
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki`：部署完成（`vercel inspect` 3 次取不到生产别名，按脚本提示以线上内容为准）；`logs/deploy-log.jsonl` 已写入
- 线上验证（dig @1.1.1.1 + `curl --resolve`）：`/guides/faq-content` HTTP 200、H1=1、`<title>` = `Sephiria Demo vs Full Game: What You Get & Differences · Sephiria Wiki`、sitemap 含 `faq-content`

## 剩余队列

280 条：1 处理 + 279 跳过；**0 条未判定**。
下轮优先：等 GSC 窗口滚到 2027-01-01 之后，复核 12-28~12-30 改过的 17 页 CTR 是否回升；若仍判弱页，可考虑改 description 前 60 字或内链引导；`sephiria true damage` 若仍判弱页，可评估把 stats-explained-guide 加进 `related`（不改 patch 页标题）。
