# 旧站维护补页执行结果 2026-12-28

队列：`logs/maintenance/2026-12-28/queue.json`（91 条，12 站中 9 站有任务：godzillameleewiki 38, tapetotapewiki 14, ironnestwiki 9, fallentearwiki 9, sailwindwiki 7, boosterpackheroeswiki 5, neonabyss2wiki 4, relicfirstguardianwiki 3, vahrinscallwiki 2；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-11-29 → 2026-12-26；生成时间 2026-12-27T21:12:34Z）

**本轮结论：0 个页面改动，0 个写入。** 91 条里 **84 条**是 12-20～12-27 各轮已逐条判过的词（GSC 窗口滚动重复出现，沿用前轮判定）；**5 条**是 12-26 已写进站点、只是 GSC 窗口滞后仍在的；**2 条**为首次出现。这 2 条核对后一条已覆盖、一条无来源，都不写。没有凑数的写入。

## 已处理

无（processed 0 行，无 add-section / new-page）。本轮未改任何站点内容 → 未跑 build / deploy / seo-check；`logs/deploy-log.jsonl` 无新条目。

## 首次出现的 2 条（本轮逐条核对线上页面后判跳过）

| 站点 | query | 曝光 | 排名 | 队列动作 | 判定 |
|---|---|---:|---:|---|---|
| godzillameleewiki | godzilla damm two largest cities | 16 | 4.75 | new-page | **已覆盖（缩写变体）**：`stages-guide` 已有 H2「What Are the Two Largest Cities in Godzilla Melee Remastered?」+「Beyond the Boundary: What "Two Largest Cities" Means in the Rumor」+ 5 行判定表（Seattle Complete / San Francisco Complete，Tokyo+Osaka 为日本两大、Tokyo+San Francisco 为发行稿两城）。全站三级覆盖 none 只是关键词匹配没认出 `damm` 缩写，不是缺页；同题材的 9 个变体本轮全落 `stages-guide` / `gigan-megalon-1v1-rumor-guide` 的 body/heading 命中，不新开页。 |
| godzillameleewiki | can you beam clash in godzilla destroy all monsters melee remastered | 15 | 4.67 | new-page | **无来源（候选）**：`combat-mechanics-guide`「Shared Energy」只讲 beam trade / beam war 与共用 energy（「Do not beam-war a beam specialist」），`all-characters-guide` / `beginner-guide` / `faq-content` 同；全站无「beam clash」招式/机制条目，`keyword-results/godzillamelee-gsc-gaps.md` 对该词判「观察」；无官方/社区来源，不编。 |

## 跳过（91 条全部写进 `logs/maintenance/2026-12-28/skips.json`）

- **沿用前轮判定 84 条**（`source` 指 12-20～12-27 各轮 skips，`reason` 继续带更早轮出处）：含本轮最高分 godzillameleewiki「two largest cities」系 9 变体（score 213/190/126/106/87/54/39/33/29）、「tier list」系、tapetotapewiki「tips and tricks」「benchwarmer boost」「controls」、sailwindwiki「scurvy」「how to get gold」、ironnestwiki「scout plane vs star shell」等。
- **沿用前轮已处理 5 条**（12-26 已 add-section，GSC 窗口滞后仍出现）：
  - `sailwindwiki` `sailwind smoker` → `/guides/fishing-cooking-guide`（Fishing 页已有 H2「Sailwind Smoker: How It Works, Capacity and Fuel」）
  - `sailwindwiki` `sailwind pot` → `/guides/fishing-cooking-guide`（H2「Sailwind Cooking Pot: Soup, Storage and the Spoilage Rule」）
  - `sailwindwiki` `sailwind trade winds` → `/guides/money-trading-guide`（H2「Sailwind Trade Winds: Which Way the Wind Blows in Each Region」）
  - `tapetotapewiki` `tape to tape bench bonus` → `/guides/squads-guide`（H3「Tape to Tape Bench Bonus: What You Get for Sitting a Player Out」）
  - `tapetotapewiki` `tape to tape tips and tricks` → `/guides/beginner-guide`（H2「Tape to Tape Tips and Tricks」+ 10 行表）
- **本轮首次评估 2 条**：见上表（1 已覆盖 + 1 无来源候选）。

## 复核证据（只读）

- `logs/maintenance/2026-12-28/skips.json`：`total 91` / `processedRows 0` / `skipped 91`，kind 分布：沿用前轮判定 84、沿用前轮已处理（12-26）5、本轮首次评估：已覆盖（缩写变体）1、本轮首次评估：无来源（候选）1
- 线上页面 dump（`curl` 抓 `godzillameleewiki.vercel.app`，2026-12-28）：
  - `/guides/stages-guide` 文本含 H2「What Are the Two Largest Cities in Godzilla Melee Remastered?」（HTML 里 H2 计 4 次，含 JSON 序列化）+ Beyond the Boundary 判定表；结论与 12-16 补节一致
  - `/guides/gigan-megalon-1v1-rumor-guide` 只提一次「largest-cities Melee task wants 3-4 monster custom battles」（来源引文），无该题材专节——同题材已在 stages-guide 有专节，不重复写
  - `sailwindwiki.vercel.app/guides/fishing-cooking-guide` 线上 H2「Sailwind Smoker: How It Works, Capacity and Fuel」「Sailwind Cooking Pot: Soup, Storage and the Spoilage Rule」均在（各 4 次，含 Next RSC payload）
  - `sailwindwiki.vercel.app/guides/money-trading-guide` 线上 H2「Sailwind Trade Winds: Which Way the Wind Blows in Each Region」在（4 次）
- 内容核对（`grep` 站内 guides + keyword-results）：
  - `godzillameleewiki/content/guides/` 全 22 篇无 `beam clash` / `beam-clash`；`combat-mechanics-guide.md` L61 / L72 / L134 用 `beam-war` / `beam exchange` 表述
  - `keyword-results/godzillamelee-gsc-gaps.md` L17：`can you beam clash…` 判定「观察」（该词是「该新建页」表最后一条候选，0 条「该写」）
  - `tapetotapewiki/content/guides/squads-guide.md` L179 `### Tape to Tape Bench Bonus: What You Get for Sitting a Player Out`；`beginner-guide.md` L178 `## Tape to Tape Tips and Tricks` 10 行表
- `git log`：`e209e663`（2026-12-26 01:27）「2026-12-26 round — smoker/pot/trade winds (sailwind), bench bonus + tips (tape to tape), last relic 39/39 (booster pack heroes)」——5 条「前轮已处理」即此次提交
- 未改任何站点内容 → 未跑 lint / build / deploy / seo-check；`logs/deploy-log.jsonl` 无新条目

## 剩余队列

91 条队列：0 条处理；91 条全判跳过（84 沿用前轮判定 + 5 沿用前轮已处理 + 1 已覆盖（缩写变体） + 1 无来源候选）；**0 条未判定**。1 个候选（beam clash）等第二来源后再写；「damm two largest cities」的覆盖识别缺口属 `site-pages.mjs` 的缩写归一化问题（`godzilla damm` ≠ `godzilla destroy all monsters melee` 的 tokens），不是内容缺口，留待脚本侧处理。
