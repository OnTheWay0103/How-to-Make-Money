# 旧站维护补页执行结果 2026-12-27

队列：`logs/maintenance/2026-12-27/queue.json`（223 条，12 站：queensdomainwiki 128, bigwalkwiki 29, sephiriawiki 16, restorywiki 11, monomoonwiki 10, laceysflashgameswiki 7, tearsofmetalwiki 6, sovereigntowerwiki 6, carnivalhuntwiki 5, casualtiesunknownwiki 2, mistfallhunterwiki 2, boneholdwiki 1；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-11-28 → 2026-12-25）

**本轮结论：0 个页面改动。** 队列 223 条里 208 条与 12-26 round 2（`round-0312/skips-round2.json`）已判定的行逐字一致（181 沿用更早判定 + 25 12-26 核过已覆盖 + 2 候选 + 6 12-26 已处理但 GSC 窗口滞后再出现），**9 条为首次出现在队列**。这 9 条逐条核对当前线上页面正文后全部判跳过（已覆盖 / 错配 / 无来源），没有凑数的写入。

## 已处理

无（processed 0 行，无 add-section / new-page）。

## 首次出现的 9 条（本轮逐条核对当前页面后判跳过）

| 站点 | query | 曝光 | 落点页 | 判定 |
|---|---|---:|---|---|
| carnivalhuntwiki | list of carnival characters | — | beginner-guide | **错配/同名混淆**：关键词库 `keyword-results/carnivalhunt.md` 已把该词标「同名/系列混淆」（通用词，非 Carnival Hunt 游戏）；站内 `hunters-guide` 已覆盖真正角色名单（Magician / Sisters / Contortionist） |
| monomoonwiki | monomoon math temple | 18 | new-page | **无来源**：已查 gamesomg walkthrough、ninewiki、yekpeak、warpnav、monomoon.quest（sitemap 全部页面）、Steam 讨论区，无「math temple」称呼或机制；MONOMOON 的九个数谜在 Red Temple，`red-temple-puzzle-solutions` 已写全 |
| monomoonwiki | monomoon 9th painting | 15 | new-page | **已覆盖**：`golden-feathers-locations` H2「Feather 2: The Castle's Ninth Painting」（16,17；Tome 8–9；16,18 音符序列；13,18 荆棘；14,18→15,18 滚入；16,18 进画） |
| queensdomainwiki | strange etched skull queens domain | 16 | endings-and-achievements | **已覆盖**：该页 body 出现「Strange Silver Etched Skulls」9 次 + 别名表（Strange Voices / Skull Collector） |
| queensdomainwiki | queens domain where to turn in skulls | 15 | endings-and-achievements | **已覆盖**：「The Skull Door」H2 首句写明地点（Petrified Garden 下洞穴的 Strange Voices 门）+ 4 步路线；`silver-skulls-and-mementos` 另有「The Skull Collector: Where to Hand In Skulls」专节 |
| queensdomainwiki | strange skulls queens domain | 15 | endings-and-achievements | **已覆盖**：同上，「Strange Silver Etched Skulls」9 次；`silver-skulls-and-mementos` 是全 69 个颅骨专页（12 区表） |
| queensdomainwiki | queens domain ancient world skulls | 17 | silver-skulls-and-mementos | **已覆盖**：该页「Ancient World (15)」完整表（15 行位置 + 条件）+ 两处 85m/100m 高颅骨注记 |
| bigwalkwiki | big walk where to put extra gourds | 15 | hidden-secrets-guide | **已覆盖**：H2「Where to Put Extra Gourds: Gourd Holders and Sockets」+ 5 行去向表 |
| sephiriawiki | sephiria tier list | 15 | crossbow-build-guide | **已覆盖**：H2「Sephiria Build Tier List — the 1.0 Ladder by Role」+ 6 行 S/A/B 表（GSC 排名 29，已跌出点击区） |

## 仍然开着的 2 条候选（12-26 遗留，本轮复核仍不写）

- `queensdomainwiki` `queens domain crystal skulls`（score 29，曝光 24）：Demonic Crystal Skull 是 Record of Sin 的 18 金币 Treasure，目前只有 `queensdomaindatabase.com` 单源（WikiTactics / GameHandbooks / queens-domain.wiki 都查无）；不够 ≥2 独立来源，不写。
- `monomoonwiki` `monomoon benches`（score 21，曝光 17）：只有 gamesomg walkthrough 的 opening bench 一处；monomoon.quest（map / walkthrough / guides / elevator）无 bench 条目；站内 `beginner-guide` 3 处都只是开场 bench。缺第二来源，不写。

## 跳过（223 条全部写进 `logs/maintenance/2026-12-27/skips.json`）

- **沿用前轮判定 181 条**（`source` 指向 `2026-12-26/round-0312/skips-round2.json`，其 `reason` 继续带更早轮的出处；含 Queens Domain 的 Top of the Tower / all-bosses / sephiria planet build / big walk 2 people 等最高分旧词）
- **沿用前轮判定（12-26 首次评估：已覆盖）25 条**：12-26 round 2 首次评估后判「已覆盖」
- **沿用前轮已处理 6 条**：skull door（2 行）、red chest（2 行）、pigeon fossil、skull charm — 12-26 round 2 已 add-section，GSC 窗口滞后仍出现
- **本轮首次评估 9 条**：上表
- **候选 2 条**：见上

## 复核证据（只读）

- `logs/maintenance/2026-12-27/skips.json`：`total 223` / `processedRows 0` / `skipped 223`，kind 分布：沿用前轮判定 181、沿用前轮判定（12-26 首次评估：已覆盖）25、本轮首次评估 9、沿用前轮已处理 6、候选 2
- 页面核对（正文/标题 grep）：
  - `queensdomainwiki/content/guides/endings-and-achievements.md`：`Strange Silver Etched Skulls` ×9、`Skull Collector` ×2、`Strange Voices` ×2；H2 `The Skull Door: What It Is and Where to Find It` 首句给出 Petrified Garden 洞穴
  - `queensdomainwiki/content/guides/silver-skulls-and-mementos.md`：`### Ancient World (15)` 表 15 行；`## The Skull Collector: Where to Hand In Skulls` 4 步 + 路线图
  - `bigwalkwiki/content/guides/hidden-secrets-guide.md`：`## Where to Put Extra Gourds: Gourd Holders and Sockets` + 5 行表
  - `sephiriawiki/content/guides/crossbow-build-guide.md`：`## Sephiria Build Tier List — the 1.0 Ladder by Role` + 6 行表
  - `monomoonwiki/content/guides/golden-feathers-locations.md`：`## Feather 2: The Castle's Ninth Painting` 全 5 步
  - `carnivalhuntwiki/content/guides/hunters-guide.md`：三猎人名单 + 表
  - `queensdomainwiki/content/guides/tower-of-knowledge-walkthrough.md`：`## Top of the Tower of Knowledge` / `## Stuck in the Tower of Knowledge?`（抽验最高分沿用项）
  - `sephiriawiki/content/guides/combo-system-guide.md`：`## Planet builds: the #Planet combo and the planet damage layer`（抽验）
- 外部来源复核（本轮抓取）：
  - `https://gamesomg.com/monomoon-walkthrough/` → 200，无「math temple」；只有 Red Temple（room 16,08）与 canvases/paintings 段
  - `https://monomoon.quest/sitemap.xml` → 200，无 benches 页
  - `https://queensdomaindatabase.com/items/demonic-crystal-skull/` → 200，单源确认（"Lying in the world near Pinnacle Anteroom, Record of Sin (Middle climb)"）
  - `https://queensdomain.wikitactics.com/items/demonic-crystal-skull` → 404；`https://queens-domain.wiki/` 检索无 crystal skull
- 未改任何站点内容 → 未跑 build / deploy / seo-check；`logs/deploy-log.jsonl` 无新条目

## 剩余队列

223 条队列：0 条处理；223 条全判跳过（181 沿用前轮判定 + 25 沿用前轮判定（12-26 首次评估） + 6 沿用前轮已处理 + 9 本轮首次评估 + 2 候选）；**0 条未判定**。2 个候选（crystal skulls / benches）等第二来源后再写。
