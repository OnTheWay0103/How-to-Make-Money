# 旧站维护补页执行结果 2026-12-31（03:12 轮）

队列：`logs/maintenance/2026-12-31/queue.json`（272 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-02 → 2026-12-29；generatedAt 2026-12-30T19:12:29Z）

> 今日 01:12 轮的判定已存档在 `logs/maintenance/2026-12-31/round-0112/skips-0112.json` + `write-result-0112.md`（116 条 / 另 12 站）；本文件是 03:12 版 272 条的判定。

**本轮结论：0 处理、272 跳过（本轮首次评估）。** 22 条 weak-page 全部是 12-28/29/30 轮已改过的页面（commit `e7481c98` / `571f3dd0` / `f1b0aaab` / `a2cd3e7f`），GSC 窗口只滚了 1 天，不重复改；250 条 add-section / new-page 逐条核目标页与 gsc-gaps 判定后无「≥2 独立来源的新缺口」，不编内容。

## 为什么没改（三类）

### 1. weak-page 22 条 —— 21 条沿用 12-28/29/30 已改，1 条缺节

`git log -1 -- <file>` 逐个核对：21 个页面最后一次改动都在 12-28（`e7481c98` / `571f3dd0`）、12-29（`f1b0aaab`）或 12-30（`a2cd3e7f`），`updated` 与 commit 一致，title/description 已对齐 query 且正文 H2/段落覆盖；同窗口重改只会推翻上一轮刚定的标题。

| 站点 | query | 目标页 | 已定 title（字符） | updated |
|---|---|---|---:|---|
| queensdomainwiki | queens domain endings | endings-and-achievements | All Endings (1-4): How to Get Each — Queen's Domain (53) | 12-28 |
| bigwalkwiki | can you play big walk with 2 players | multiplayer-coop-guide | Big Walk Multiplayer: Can You Play With 2 Players? (52) | 12-28 |
| monomoonwiki | monomoon ps5 | faq | MONOMOON on PS5, Switch & Console? Platforms FAQ (50) | 12-28 |
| laceysflashgameswiki | how long is laceys flash games | faq | How Long Is Lacey's Flash Games? Length & FAQ (47) | 12-28 |
| queensdomainwiki | queen's domain castle | siraatsu-castle-walkthrough | Queen's Domain Siraatsu Castle Walkthrough & Seal Breakers (60) | 12-28 |
| bigwalkwiki | how to play big walk | beginner-guide | How to Play Big Walk: Beginner Guide & First Walk (51) | 12-28 |
| sephiriawiki | sephiria artifacts | artifacts-guide | Sephiria Bond Artifacts Guide: All Items & How to Use Them (60) | 12-28 |
| queensdomainwiki | queens domain shop key | key-items-and-lenses | Queen's Domain Keys: Trident Keys, Shop Key & Lenses (54) | 12-28 |
| mystraliawiki | mages of mystralia 2 | echoes-of-mystralia-sequel-guide | Mages of Mystralia 2: Echoes of Mystralia Sequel Explained (60) | 12-29 |
| monomoonwiki | monomoon golden feathers translation | runes-translation-guide | MONOMOON Runes Translation: Golden Feathers & Alphabet (56) | 12-28 |
| sephiriawiki | sephiria coop | coop-guide | Sephiria Co-op & Multiplayer Guide: 4-Player Tips (51) | 12-28 |
| bigwalkwiki | how long is big walk | how-long-to-beat | Big Walk How Long to Beat: Game Length & Completion (53) | 12-28 |
| tearsofmetalwiki | tears of metal bosses | boss-guide | Tears of Metal Bosses: Gilles the Hog & All Boss Fights (57) | 12-28 |
| tearsofmetalwiki | tears of metal wiki | beginner-guide | Tears of Metal Wiki: Beginner Guide & First Expedition Tips (61) | 12-28 |
| stagetourwiki | stage tour max players | multiplayer-crossplay | STAGE TOUR Max Players: How Many Can Play? (Up to 4) (54) | 12-30 |
| sephiriawiki | sephiria release date | full-release-guide | Sephiria Release Date & 1.0 Launch: What's New (48) | 12-28 |
| lunariumwiki | lunarium | beginner-guide | Lunarium Beginner Guide — Getting Started in Lunarium (55) | 12-29 |
| sephiriawiki | （空） | game-length-guide | How Long to Beat Sephiria: Game Length & Completion Time (58) | 12-28 |
| lunariumwiki | lunarium | lune-guide | Lunarium Lune Guide — Starfarer Abilities & Support Tactics (61) | 12-29 |
| restorywiki | （空） | save-file-backup-guide | ReStory Save File Location, Backup & Fix (5 Save Slots) (57) | 12-28 |
| restorywiki | （空） | faq-content | ReStory FAQ: Price, Platforms, Game Length & Known Issues (59) | 12-28 |

**缺节 1 条（4b）：** `sephiriawiki / sephiria true damage` → `patch-1-0-31-build-changes-guide`（`updated: 2026-09-12`，自 10-24 未改）。query 的正式 H2 在 `stats-explained-guide`「True Damage — flat damage that skips the armor check」；本页只在 Midday Whetstone 行里出现 True Damage 一个词，不能据此改标题（2026-12-30 01:12 轮同判）。

### 2. gsc-gap add-section 173 条 —— 目标页已有对应内容（少数真缺口无第二来源）

系统核对：对每条 `targetPage` 做 query 词元 grep，只有 4 条词元在目标页正文完全缺失（见下「真缺口但无源」）；其余 169 条在目标页的 H2/H3 或正文里都有对应内容。高频例子：

- queensdomainwiki 128 条（本批最多）：`top of tower of knowledge` → tower-of-knowledge-walkthrough H2「top of the tower of knowledge」；`money farm` / `ancient coin farm` / `farm coins` → shop-and-ancient-coins H2「queen's domain money farm」；`strange silver etched skull` → silver-skulls-and-mementos 整页；`first boss` → all-bosses H2「shrine guardian」；`skeleton boss` / `final boss` → all-bosses「final boss and skeleton bosses」；`true ending` / `ending 2 requirements` / `skull door` / `platinum` → endings-and-achievements 对应 H2；`where to go after whale boss` → all-bosses H2 同名；`recommended level` → all-bosses H2「recommended level by area」；`temple of knowledge` / `tower of wisdom` → tower-of-knowledge-walkthrough H2 末尾；`resting` → beginner-guide 第 93/115/181 行；`last chest` → map-and-treasure-rooms 第 202 行；`first chest` / `shipwreck chests` → 第 233 行；`all heads` → silver-skulls-and-mementos H2「"All heads" and other search terms」；`emergency shutdown` → ancient-world-walkthrough H2「initiate emergency shutdown」。
- bigwalkwiki 21 条：`push to talk button` → controls-guide H2「What Is the Push-to-Talk Button in Big Walk?」；`can you play big walk with 2 people` 系列 → beginner-guide H2「Can You Beat Big Walk With 2 People?」+ multiplayer-coop-guide「For 2 players」；`max players` / `how many people` →「Player Count: 2-12 Players」；`couch coop` → multiplayer-coop-guide FAQ；`gourd holder` / `lost gourd` → hidden-secrets-guide 对应 H2；`holster` → inventory-carrying-guide H2「waist bag / hip bag / holster / satchel」；`controller or keyboard` → controls-guide H2。
- monomoonwiki 13 条：`who made monomoon` → faq H2 同名；`first golden feather` → golden-feathers-locations「Feather 1: Elevator Top」；`golden items` → map-coordinates-guide「Relics」「Golden Feathers」；其余为单格坐标 / 无来源词（`benches`、`abilities`、`28 12`、`swamp elevator` 等）。
- sephiriawiki 9 条：`planet build` → combo-system-guide H2「Planet builds」；`hard mode rewards` → hard-mode-guide H2 同名；`highest dps build` → crossbow-build-guide H2「Highest DPS Builds」；`tier list` → crossbow-build-guide「Sephiria Build Tier List」；`guardian build` → chapter-guide H2；`resonance stone` → artifact-evolution-guide。
- tearsofmetalwiki `arena`（40 曝光 @5.1）→ 未在 healing-guide 找到 arena 内容；站内亦无 arena 解锁来源 → 无源不写。
- restorywiki `what happens after midnight`（17 曝光）→ 站内无 midnight 事件描述 → 无源不写。
- laceysflashgameswiki `lacey love meter answer` / `masies magic potions` → codes-and-arg-secrets / all-minigames-list（第 47 行 Maisie's Magic Potions）已覆盖；`masies` 只是拼写变体。

**真缺口但无第二来源（不写）：**
- queensdomainwiki `black chests`（16 曝光 @6.8）：map-and-treasure-rooms / all-bosses 全文无 black chest → GSC 单源。
- queensdomainwiki `mimic weakness`（17 曝光 @10.4）：只提到 3 mimics 计入 Emptied Coffers，无 weakness 内容 → GSC 单源。
- queensdomainwiki `character creation`（18 曝光）→ 站内无该系统的来源；`areas ranked`（15 曝光）→ 无排名内容。
- monomoonwiki `benches`（19 曝光）→ 只在 beginner-guide 提到开局长椅，无独立机制来源。

### 3. gsc-gap new-page 9 条 + autocomplete 68 条 —— 撞名 / 已覆盖 / 无源

- 撞名噪声（autocomplete 为主）：restorywiki 的 `days gone` / `pilotwings resort` / `restore from icloud` / 5 条医疗恢复词 / `restore streak` / `reshare stories` / `restore your island` / `broken render`；stagetourwiki 的 fortnite concert / hamilton stage show / lefty 写作；laceysflashgameswiki 的 `lacey chabert net worth`；mistfallhunterwiki 的 `bellring games studio location`；carnivalhuntwiki 的 `how many hunt a killer games` / `play hunt a killer more than once`；bigwalkwiki 的 `big walk wikipedia`、monomoonwiki 的 `monomoon wikipedia`；lunariumwiki 的 `lunarium moon sign calculator`；sephiriawiki 的 `sephiria build planete`（build-a-planet 类游戏）。
- 已覆盖（game 查询其实已有页）：`queens domain diempo mausoleum`（拼写变体 → deimpo-mausoleum-walkthrough）、`queens domain silberne schädel`（德语 = silver skulls → silver-skulls-and-mementos）、`monomoon math temple`（→ red-temple-puzzle-solutions）、`monomoon 9th painting`（→ golden-feathers-locations「Feather 2」）、stagetour 的 3 条 guitar turn on/off 下拉（→ controllers-compatibility 已有 H3）等。
- 无源：`carnival hunt clan tier`、`tears of metal arena unlock`、`restory midnight`、`lunarium interactive map`（已覆盖）。

## QA / 部署 / 线上验证

本轮无改动：未改任何 guide、未新建页，因此未跑 lint / seo-check / ad-slots / build / deploy（无改动时按既往轮次口径不部署）。

## 跳过清单

272 条全部写入 `logs/maintenance/2026-12-31/round-0312/skips-0312.json`（每条带 type / coverage / reason）。
- 沿用 12-28/29/30 已改：21 条
- 缺节（4b）：1 条
- 本轮首次评估：跳过：250 条

## 剩余队列

272 条：0 处理 + 272 跳过；**0 条未判定**。下一轮窗口滚到 12-30 后，优先看 `gsc-gap` 且 `coverage: none` 的新词，以及 GSC 新出的 weak-page。
