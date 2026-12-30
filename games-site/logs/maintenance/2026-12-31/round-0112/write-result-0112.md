# 旧站维护补页执行结果 2026-12-31（01:12 轮）

队列：`logs/maintenance/2026-12-31/queue.json`（116 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-02 → 2026-12-29；generatedAt 2026-12-30T17:12:34Z）

**本轮结论：0 处理、116 跳过。** 14 条 weak-page 全部沿用 2026-12-29 05:12 轮已完成的 rewrite-title（commit `f1b0aaab`，文件自该 commit 未改）；49 条 gsc-gap 与 53 条 autocomplete 逐条核对后无「≥2 独立来源的新缺口」，不编内容。

## 为什么不改（三类）

### 1. weak-page 14 条 —— 昨天 05:12 轮已改，GSC 窗口滞后致复现

用 `git log f1b0aaab..HEAD -- <file>` 逐个核对：14 个目标页在 `f1b0aaab`（2026-12-29 05:12）之后**一次都没被改过**（0 commits），且当前 title/description 与 `f1b0aaab` 时逐字相同。GSC 窗口只滚了 1 天（12-02→12-29 对比前一天 12-01→12-28），所以同一批页又进了队列。按 4b（「先读正文确认 query 在页内有对应」）复核，14 条的 query 在对应页正文都有 H2/段落，**不用也不该再改一遍**（再改只会把昨天定好的 title 推翻）。

| # | 站点 | query | 目标页 | 昨天已定 title（字符） | 正文覆盖 |
|---:|---|---|---|---|---|
| 1 | godzillameleewiki | what are the two largest cities … remastered | stages-guide | Two Largest Cities in Godzilla Melee Remastered & All Maps (58) | H2 + H3 Beyond the Boundary |
| 2 | tapetotapewiki | tape to tape tips | beginner-guide | Tape to Tape Tips Guide — Controls & One-Timer Scoring (54) | H2 Tips and Tricks + How to score |
| 3 | godzillameleewiki | … remastered tournament mode | faq-content | Godzilla Melee Remastered Tournament Mode & Release FAQ (55) | FAQ Modes and Multiplayer |
| 4 | boosterpackheroeswiki | booster pack heroes how to get all relics | how-to-get-all-relics | How to Get All Relics in Booster Pack Heroes (All 40 Relics) (60) | 整页 |
| 5 | boosterpackheroeswiki | booster pack heroes ps5 | faq-guide | Is Booster Pack Heroes on PS5? Platforms, Price & Length FAQ (60) | FAQ PS5 条 |
| 6 | godzillameleewiki | is … cross platform | online-multiplayer-guide | Is Godzilla Melee Remastered Cross Platform? Crossplay FAQ (58) | H2 Is Godzilla Melee Remastered Crossplay? |
| 7 | psychosleuthwiki | psycho sleuth console | platforms-and-release | Is Psycho-Sleuth on PS5? Release, Price, Platforms & Demo (57) | H2 Is There a PS5, Switch or Xbox Version? + 首段「no official date for a console port」 |
| 8 | fallentearwiki | fallen tear … how long to beat | game-length-guide | Fallen Tear: The Ascension How Long to Beat — Length Guide (58) | 长度数据节 |
| 9 | expeditionssamuraiwiki | expeditions samurai classes | mistakes-to-avoid-guide | Expeditions: Samurai Classes & Mistakes to Avoid Guide (54) | 四职业节 |
| 10 | expeditionssamuraiwiki | what is cooperative samurai | coop-multiplayer-guide | What Is Cooperative Samurai? Expeditions Co-op Guide (52) | 2 人在线战役节 |
| 11 | relicfirstguardianwiki | the relic: first guardian + dlc | editions-preorder-guide | The Relic: First Guardian DLC & Editions Guide (46) | editions/DLC 表 |
| 12 | relicfirstguardianwiki | how to start relic guardian | combat-guide | How to Start The Relic: First Guardian — Parry & Combat (55) | combat 新手清单 |
| 13 | expeditionssamuraiwiki | how to sneak expedition | stealth-guide | How to Sneak in Expeditions: Samurai — Ambush & Stealth (55) | 整页 stealth |
| 14 | expeditionssamuraiwiki | how to expedite samurai | tips-and-tricks | How to Expedite Samurai Runs in Expeditions: Samurai — Tips (59) | advanced tips |

### 2. gsc-gap 49 条 —— 目标页已有对应内容；少数是真缺口但无第二来源

逐条读了 queue 指的目标页（或同站对应页）。绝大多数 query 的 H2/段落早就在页里（例：godzilla `tier list` → `tier-list-guide` 整页 + 12 只 S/A/B/C 表 + 「Quick Answer」；`two largest cities` → `stages-guide` H2 + H3；`win melee matches in the two largest cities to investigate` → 同 H3 原句 + 5+5 场 setup；`rage` → `beginner-guide` H2；`scout plane vs star shell` → `reconnaissance-guide` H2「Scout Plane vs Star Shell: Why Pay More for the Plane?」；`benchwarmer benchmark` → `squads-guide` H2；`smoker`/`pot`/`scurvy` → `fishing-cooking-guide` 对应节）。

和「已覆盖」有出入、但本轮判定**不能写**的 3 条：

- `godzillameleewiki｜can you beam clash … remastered`（new-page，22 曝光）—— 站内多页讲 beam exchange / beam war（`combat-mechanics-guide` 61/72/134、`all-characters-guide` 49/89/107/161、`beginner-guide` 184/190、`controls-guide` 70/104），但**没有任何官方或第二来源**讲「beam clash」这个机制；要写就得编，不写。
- `boosterpackheroeswiki｜booster pack heroes pyramid (monster)`（21+15 曝光）—— `boss-walkthrough-guide` H3「The "pyramid enemy"」已明确写「没有权威来源，类结果属于别的游戏，标 [Unconfirmed]」；无新来源。
- `tapetotapewiki｜tape to tape how to poke check / poke check`（21+19 曝光）—— `beginner-guide`「Tape to Tape Controls」H2 内 bullet 已讲（位置型默认 / Modern squad 手动），`squads-guide` Modern 行有说明，`tapetotape.wiki/how-to-poke-check` 是唯一来源且无第二独立来源；不另开节。

### 3. autocomplete 53 条 —— 全部撞名噪声或已覆盖

- **撞名噪声 27 条**：`skillsandraidswiki` 的 survival 词（Subnautica / FNV / Fallout 76 / Rocket League / Palworld / Medieval Dynasty 等）、`grainrotwiki` 的 "how to fix wood that is rotting" / "how does grain affect putting"（搜的是谷物 / wood rotting，不是游戏）、`relicfirstguardianwiki` 的 "relic watch"（其他游戏）、`tapetotapewiki` 的 "cassette tape tier list"、`boosterpackheroeswiki` 的 pokemon 词（昨天已判）等。这些词不含任何可以写进本站的内容，**不建页**。
- **已覆盖 26 条**：`sailwind ships list` / `map oasis`、`godzilla … tier list maker` / `character tier list` / `roster tier list`、`ironnest medals explained` / `triangulate`、`fallentear ending explained` / map 各区域、`relic full walkthrough` 等，对应页已有。
- **撞名噪声且含真缺口的 0 条**（逐条核对）。

## 跳过清单

全部 116 条写入 `logs/maintenance/2026-12-31/skips.json`（每条 reason 有证据：文件名 + 行号 / commit / 来源）。其中：
- `沿用 2026-12-29 已改（本轮复核未重复改）`：14 条（weak-page）
- `本轮首次评估：跳过`：102 条（49 gsc-gap + 53 autocomplete）

## 本轮未做（明确说明）

- 未改任何 guide、未新建页、未部署、未跑 lint/seo-check/ad-slots/build —— 因为没有改动，不需要。
- 未把 12-29 已改的 14 页再改一遍（重复改会推翻昨天的 title）。
- 未为「无第二来源」的 3 条编内容。

## 给下一轮的提示

- GSC 窗口每天只滚 1 天，weak-page 会「今天又出现」——判断前先 `git log -1 -- <file>` 看它是不是昨天/前天刚改；本队列的 weak-page 字段在 queue.json 里是 `type: weak-page`，分数高不代表需要再改。
- 今天 116 条里**没有** ≥2 独立来源的真新缺口；下一轮窗口滚到 12-30 后，优先看 `type: gsc-gap` 且 `coverage: none` 的新词。
