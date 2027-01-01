# 旧站维护补页执行结果 2027-01-02（01:13 轮）

队列：`logs/maintenance/2027-01-02/queue.json`（125 条 / 12 站；PV(30d) > 100 且 生命周期状态 ∈ 加码/维持；GSC 窗口 2026-12-04 → 2026-12-31；generatedAt 2027-01-01T17:13:06Z）

**本轮结论：改 4 个页面的 title/description（rewrite-title），0 个补节、0 个新页。** 125 条全部有判定：4 处理 + 121 跳过（14 条 weak-page 沿用 12-29 已改写 + 107 条 add-section/new-page 沿用先前轮判定/本轮首次评估）。

## 已处理（4，均为 weak-page / rewrite-title）

这 4 个页面的 `updated` 是 2026-08-31 / 2026-08-11 / 2026-11-27 / 2026-12-22 —— 本轮 GSC 窗口内从未被 12-29 轮改过 title，是本批里唯一「真待改」的 weak-page。其余 14 条 weak-page 已在 12-29 05:12 轮改过 title（`updated: 2026-12-29`），GSC 窗口只滚了 1 天（12-03→12-30 对比前日 12-04→12-31），CTR 仍是旧窗口数据，不重复改。

| # | 站点 | 本轮 GSC query | 曝光 / 点击 / CTR / 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---|---|---|---|---|
| 1 | godzillameleewiki | godzilla destroy all monsters melee remastered patch notes | 167 / 1 / 0.6% / 7.53 | `december-21-update-patch-notes` | Godzilla Melee Remastered Patch Notes — December 21 Update (58) | https://godzillameleewiki.vercel.app/guides/december-21-update-patch-notes |
| 2 | fallentearwiki | fallen tear the ascension guide | 223 / 4 / 1.79% / 6.24 | `progression-ascension-guide` | Fallen Tear: The Ascension Guide — Progression & Ascension (58) | https://fallentearwiki.vercel.app/guides/progression-ascension-guide |
| 3 | grainrotwiki | grain rot basement upgrade | 174 / 1 / 0.57% / 9.92 | `outpost-upgrade-guide` | Grain Rot Outpost Upgrade Guide: Rooms, Floors & Basement (57) | https://grainrotwiki.vercel.app/guides/outpost-upgrade-guide |
| 4 | expeditionssamuraiwiki | how to expand samurai | 134 / 2 / 1.49% / 5.6 | `progression-skills-guide` | How to Expand Samurai — Expeditions: Samurai Progression (56) | https://expeditionssamuraiwiki.vercel.app/guides/progression-skills-guide |

说明：

- **godzillameleewiki `december-21-update-patch-notes`**（12-22 最后改）：原标题 56 字符 `Godzilla Melee Remastered December 21 Update Patch Notes` 不含 query 主词顺序（patch notes），新 title 以 `Patch Notes` 前置并保留 `December 21 Update`（58 字符）；description 150 字符未改、合规；正文 H2「What Is in the December 21 Update?」「Did the Update Fix Freeze Tanks and the Military?」「Are Rage Attacks Really Unblockable Now?」等 9 节已覆盖 patch notes + 1 张表 → 正文未改（4b）。`updated` → 2027-01-02。
- **fallentearwiki `progression-ascension-guide`**（08-31 最后改）：原标题 67 字符（超 60）且 `Guide` 被破折号后置；新 title 以 `Fallen Tear: The Ascension` 开头并含 Guide / Progression / Ascension（58 字符）；description 172 → 153 字符（合规）；正文 9 个 H2 已覆盖 Ascensions / Hunter Skills / Mastery Skills / Tier I-IV。`updated` → 2027-01-02。
- **grainrotwiki `outpost-upgrade-guide`**（08-11 最后改）：原标题 66 字符（超 60）且不含游戏名 Grain Rot 与 query 主词 basement；新 title 以 `Grain Rot Outpost Upgrade Guide` 前置并命中 basement（57 字符）；description 224 → 149 字符（合规）；正文 H2「What the Outpost Actually Is (Confirmed)」「The Confirmed Upgrade Categories」「Honest Upgrade Priorities」已覆盖 Outpost 升级，basement 房间由 outpost-decoration-stats-guide 覆盖（房间等级/装饰系统，link 已在页内）→ 正文未改。`updated` → 2027-01-02。
- **expeditionssamuraiwiki `progression-skills-guide`**（11-27 最后改）：原标题 52 字符不含 query 主词 expand；新 title 以 `How to Expand Samurai` 开头并保留游戏名（56 字符）；description 142 → 148 字符（合规）并以 How to expand 起首；正文 8 个 H2（How Leveling Works / Skill Points: The Allocation Priorities / Weapon Skills: Mastery Through Use 等）已覆盖 progression 与技能扩展 → 正文未改。`updated` → 2027-01-02。
- 四页均按 4b：只改 frontmatter 的 title / description / updated，**正文未改**；query 主词在正文已有 H2/段落（已先读正文确认）。rewrite-title 不要求新增非文字元素（2026-12-28~31 同口径，四页原本都有数据表/表格：godzilla 23 行、fallentear 6 行、expeditions 12 行；grainrot 该页原无表但 rewrite-title 不要求）。
- 站内 title 重复检查：4 站全部 guide 无重复（godzilla 29 篇、fallentear 18、grainrot 38、expeditions 34）。
- 四页 `updated` 均改为 2027-01-02。

## 跳过（121 条）

全部写入 `logs/maintenance/2027-01-02/skips.json`（每条带 type / coverage / action / reason / kind）。

- **14 条 weak-page 沿用 12-29 已改**：`updated: 2026-12-29`，commit `f1b0aaab` 已改 title/description（godzilla stages-guide / faq-content / online-multiplayer-guide、tapestotape beginner-guide、boosterpackheroes how-to-get-all-relics / faq-guide、sailwind mods-coop-guide、psychosleuth platforms-and-release、fallentear game-length-guide、expeditions coop-multiplayer-guide / mistakes-to-avoid-guide / stealth-guide / tips-and-tricks、relicfirstguardian combat-guide）。GSC 窗口只滚 1 天，CTR 仍是旧窗口数据 → 不重复改。其中 godzilla `online-multiplayer-guide` 同时被 gsc-gap「is godzilla … cross platform」指向（已覆盖 add-section 行也写入 skips）。
- **107 条 add-section / new-page 跳过**：
  - 77 条沿用先前轮（12-08~12-29）判定：目标页已有 H2/段落（已覆盖）、撞名噪声、或不足 ≥2 独立来源 → 见 skips.json 逐条 reason；
  - 30 条本轮首次评估：全部核过正文/来源后跳过 —— 覆盖类（tape poke check / how to score / tricks / what does size do、booster how many chapters / more relics / pyramid、godzilla adventure challenge / all characters / tier list / gallery coins / alien investigations / cross platform、ironnest recon flight、sailwind baghlah 等）或错配类（skillsandraidswiki 的 survival 类查询全是 Subnautica/FNV/BG3/Fallout 76/Rocket League/Medieval Dynasty/Palworld；grainrot 的 wood rotting / grain putting；relic 的 relic watch）。
- **按 score 排序的「最多 5 条」名额**：本轮 rewrite-title 4 条（weak-page 不占 5 条上限）；add-section 无「真缺口 + ≥2 独立来源」新条目（最高分的 godzilla stages-guide tier list 已由 tier-list-guide 覆盖，tapetotape beginner-guide tips and tricks 已由该页 H2 覆盖），未凑数。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs <site>`：4 站 ERROR 0（godzilla 15 WARN、fallentear 0、grainrot 1 WARN、expeditions 8 WARN，均为既有口径项）；`--changed` 亦 0 ERROR。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 ERROR 0（godzilla WARN 9 / fallentear 74 / grainrot 106 / expeditions 97，均为既有 WARN）。
- `node scripts/check-ad-slots.mjs <site> --live`：4 站通过。
- `pnpm build`：4 站 exit 0；构建产物 4 个 slug 的 `<title>` / `<meta description>` 已核对为新值。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`：4 站 exit 0（`vercel inspect` 3 次仍取不到生产别名，按脚本提示以线上内容为准）。
- 线上验证（dig @1.1.1.1 + `curl --resolve`）：4 个 URL 全部 HTTP 200、H1=1、`<title>` 为新标题、sitemap 含新 slug。
  - godzillameleewiki `/guides/december-21-update-patch-notes`：`Godzilla Melee Remastered Patch Notes — December 21 Update · Godzilla: Destroy All Monsters Melee Remastered Wiki`
  - fallentearwiki `/guides/progression-ascension-guide`：`Fallen Tear: The Ascension Guide — Progression & Ascension · Fallen Tear: The Ascension Wiki`
  - grainrotwiki `/guides/outpost-upgrade-guide`：`Grain Rot Outpost Upgrade Guide: Rooms, Floors & Basement · Grain Rot Wiki`
  - expeditionssamuraiwiki `/guides/progression-skills-guide`：`How to Expand Samurai — Expeditions: Samurai Progression · Expeditions: Samurai Wiki`

## 剩余队列

125 条：4 处理 + 121 跳过（14 沿用 12-29 已改 + 107 沿用先前轮/本轮首次判定）；**0 条未判定**。
下轮优先：等 GSC 窗口滚到 2026-12-31 之后（次日窗口），看 12-29 已改的 18 页与本轮 4 页 CTR 是否回升；all 14 条 weak-page 若仍判弱页，再考虑改 description 前 60 字或内链引导。
