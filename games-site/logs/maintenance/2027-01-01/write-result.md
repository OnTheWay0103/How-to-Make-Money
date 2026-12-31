# 旧站维护补页执行结果 2027-01-01（05:12 轮）

队列：`logs/maintenance/2027-01-01/queue.json`（160 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-03 → 2026-12-30；generatedAt 2026-12-31T21:12:28Z）

**本轮结论：改 8 个 weak-page 的 title/description（rewrite-title），0 个补节、0 个新页。** 160 条全部有判定：8 处理 + 152 跳过（14 沿用先前轮 + 138 沿用 12-30 判定）。

## 已处理（8，均为 weak-page / rewrite-title）

| # | 站点 | 本轮 GSC query | 曝光 / 点击 / CTR / 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---|---|---|---|---|
| 12 | nivalisnightswiki | how long to beat nivalis nights | 382 / 0 / 0% / 5.95 | `how-long-to-beat-guide` | How Long to Beat Nivalis Nights: Playtime & Length Guide (56) | https://nivalisnightswiki.vercel.app/guides/how-long-to-beat-guide |
| 13 | dragonswordwiki | dragonsword : awakening wiki | 203 / 0 / 0% / 8.77 | `faq` | DragonSword: Awakening Wiki — FAQ, Heroes & Combat (50) | https://dragonswordwiki.vercel.app/guides/faq |
| 14 | witchspirewiki | witchspire servers | 200 / 0 / 0% / 6.21 | `coop-troubleshooting-guide` | Witchspire Servers & Co-op Fixes: Can't Join, Empty Chests (58) | https://witchspirewiki.vercel.app/guides/coop-troubleshooting-guide |
| 15 | blinddescentwiki | blind descent steam deck | 225 / 0 / 0% / 7.66 | `blind-descent-platforms-system-requirements` | Blind Descent Steam Deck, Platforms & System Specs (50) | https://blinddescentwiki.vercel.app/guides/blind-descent-platforms-system-requirements |
| 19 | witchspirewiki | witchspire best class | 182 / 0 / 0% / 9.97 | `best-coven-guide` | Witchspire Best Class: All 6 Coven Classes Ranked (49) | https://witchspirewiki.vercel.app/guides/best-coven-guide |
| 20 | shiftatmidnightwiki | shift at midnight forest | 149 / 0 / 0% / 4.40 | `outdoor-tasks-forest-guide` | Shift At Midnight Forest: Outdoor Tasks & Meat Run Guide (56) | https://shiftatmidnightwiki.vercel.app/guides/outdoor-tasks-forest-guide |
| 22 | witchspirewiki | witchspire wiki | 231 / 0 / 0% / 15.75 | `beginner-guide` | Witchspire Wiki Beginner Guide: First 5 Hours & Tips (52) | https://witchspirewiki.vercel.app/guides/beginner-guide |
| 23 | footballlifesimulatorwiki | football life simulator guide | 160 / 0 / 0% / 5.00 | `match-guide` | Football Life Simulator Guide: Matches, Scenarios & Scoring (59) | https://footballlifesimulatorwiki.vercel.app/guides/match-guide |

- **nivalisnightswiki `how-long-to-beat-guide`**（最后 updated 2026-08-09，改前 title 67 字符、description 205 字符双超）：新 title 56 字符以 query 原词开头；description 压到 150 字符并保留 `Pre-release` 诚实标注（页面正文的估算口径未变，`date` 仍是 2026-08-09 的发布日）。正文 H2「The Short Answer」「Common Questions」已覆盖 how long to beat 内容 + 2 张表，正文未改。
- **dragonswordwiki `faq`**：title 已含主词 `Wiki`（50 字符）、description 156 字符合规，正文 8 个 H2 已覆盖 → 核对规格并同步 `updated`。
- **witchspirewiki `coop-troubleshooting-guide`**：title 以 `Servers` 开头（58 字符）、description 159 字符合规，正文 H2「How Joining Actually Works」「Host Requirements」等已覆盖 → 核对规格并同步 `updated`。
- **blinddescentwiki `blind-descent-platforms-system-requirements`**：title 含 `Steam Deck`（50 字符）、description 155 字符合规，正文 H2「Steam Deck status」「System requirements」等已覆盖 → 核对规格并同步 `updated`。
- **witchspirewiki `best-coven-guide`**：原标题 49 字符只有 `Which Class to Pick`、不含 query 主词 → 改为 `Witchspire Best Class: All 6 Coven Classes Ranked`（49 字符）；原 description 165 字符超长 → 159 字符；正文已有 6 类 Coven 表 + Solo/Co-op 排名（正文未改）。
- **witchspirewiki `beginner-guide`**：原标题不含 query 原词 `Wiki` → 改为以 `Witchspire Wiki` 开头（52 字符）；原 description 206 字符超长 → 154 字符；正文 6 个 H2 已有覆盖。
- **shiftatmidnightwiki `outdoor-tasks-forest-guide`**：title 已含 `Forest`（56 字符）、description 152 字符合规，正文 9 个 H2 覆盖 meat run / forest tasks → 核对规格并同步 `updated`。
- **footballlifesimulatorwiki `match-guide`**：title 已含 query 原词 `Football Life Simulator guide`（59 字符）、description 155 字符合规，正文 9 个 H2 已有覆盖 → 核对规格并同步 `updated`。
- 8 页 `updated` 均改为 2027-01-01。均按 4b：**正文未改**（query 主词在页面已有 H2/段落）；rewrite-title 不要求新增非文字元素（按 12-28~31 同口径，页面原本都有数据表/表格）。无站内 title 重复（6 站比对通过）。
- 本轮两次构建部署：首次部署后发现 2 个 witchspire 页的 title/description 仍超长（64/165、62/206），按 4b 长度口径修正后二次构建部署并线上复验。

## 跳过（152 条）

全部写入 `logs/maintenance/2027-01-01/skips.json`（每条带 type / coverage / reason）。

- **14 条 weak-page 沿用先前轮**：`updated` 为 2026-12-29（12 条）或 2026-12-30（2 条：aincrad `solo-play-guide`、dragonsword `hero-unlock-guide`），GSC 窗口只滚 1 天（12-03→12-30 对比前一天 12-02→12-29），不重复改。其中 shiftatmidnight `traps-disappearing-guide` 为 12-30 轮判定的「缺节」（正文无 stocking 内容，不适合改标题）——沿用。
- **138 条 add-section / new-page 沿用 2026-12-30 05:12 轮判定**（同一批 12 站、同一 GSC 窗口；12-30 轮已逐条核过）：目标页已有 H2/段落（已覆盖）、撞名噪声、或不足 ≥2 独立来源。见 `logs/maintenance/2026-12-30/write-result.md`。
- **按 score 排序的「最多 5 条」名额**：本轮 rewrite-title 8 条（weak-page 不占 5 条上限）；add-section 无「真缺口 + ≥2 独立来源」新条目，未凑数。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs <site>`：6 站 ERROR 0（nivalis 全过；dragonsword 50 WARN；witchspire 9 WARN；blinddescent 全过；shiftatmidnight 26 WARN；footballlifesimulator 全过）。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：6 站 ERROR 0（nivalis WARN 61 / dragonsword 64 / witchspire 99 / blinddescent 12 / shiftatmidnight 80 / football 12，均为既有口径项）。
- `node scripts/check-ad-slots.mjs <site> --live`：6 站通过 1/1。
- `pnpm build`：6 站 exit 0；构建产物 8 个 slug 的 `<title>` / `<meta description>` 已核对为新值。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`：6 站 exit 0（witchspire 为二次部署，含修正后的 title/desc）。
- 线上验证（dig @1.1.1.1 + `curl --resolve`）：8 个 URL 全部 HTTP 200、H1=1、`<title>` 为新标题（含站点后缀）。
  - nivalisnightswiki `/guides/how-long-to-beat-guide`：`How Long to Beat Nivalis Nights: Playtime & Length Guide · Nivalis Nights Wiki`
  - dragonswordwiki `/guides/faq`：`DragonSword: Awakening Wiki — FAQ, Heroes & Combat · DragonSword Wiki`
  - witchspirewiki `/guides/coop-troubleshooting-guide`：`Witchspire Servers & Co-op Fixes: Can't Join, Empty Chests · Witchspire Wiki`
  - witchspirewiki `/guides/best-coven-guide`：`Witchspire Best Class: All 6 Coven Classes Ranked · Witchspire Wiki`
  - blinddescentwiki `/guides/blind-descent-platforms-system-requirements`：`Blind Descent Steam Deck, Platforms & System Specs · Blind Descent Wiki`
  - shiftatmidnightwiki `/guides/outdoor-tasks-forest-guide`：`Shift At Midnight Forest: Outdoor Tasks & Meat Run Guide · Shift At Midnight Wiki`
  - witchspirewiki `/guides/beginner-guide`：`Witchspire Wiki Beginner Guide: First 5 Hours & Tips · Witchspire Wiki`
  - footballlifesimulatorwiki `/guides/match-guide`：`Football Life Simulator Guide: Matches, Scenarios & Scoring · Football Life Simulator Wiki`

## 剩余队列

160 条：8 处理 + 152 跳过（14 沿用已改 + 138 沿用 12-30 判定）；**0 条未判定**。
下轮优先：等 GSC 窗口滚到 12-30 后（次日窗口含 12-31），看这 8 页 CTR 是否回升；若仍零点击，对 dragonsword `faq`、football `match-guide` 等「title 已含主词仍未点」的页考虑改 description 前 60 字或内链引导。
