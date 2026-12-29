# 旧站维护补页执行结果 2026-12-30（03:12 轮，queue 03:11 生成）

队列：`logs/maintenance/2026-12-30/queue.json`（123 条 / 12 站；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-12-01 → 2026-12-28；generatedAt 2026-12-29T19:12:24Z）

> 今日 01:12 轮（261 条 / 另 12 站：stagetourwiki、neonabyss2wiki …）的判定已存档在 `round-0112/skips-0112.json` + `round-0112/write-result-0112.md`；本文件是 **03:11 版 123 条的判定**（批站不同，无沿用）。

**本轮结论：改 2 个页面的 title/description（rewrite-title），0 个补节、0 个新页。** 123 条全部有判定：2 处理 + 121 跳过（全部本轮首次评估）。

## 已处理（2，均为 weak-page / rewrite-title）

| # | 站点 | GSC query | 曝光 | 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---|---:|---:|---|---|---|
| 1 | moonlightpeakswiki | moonlight peaks sunscreen → (本页 query: gazpacho moonlight peaks) | 175 | 6.47 | `cooking-recipes-guide` | Moonlight Peaks Gazpacho Soup Recipe & Cooking Guide (52) | https://moonlightpeakswiki.vercel.app/guides/cooking-recipes-guide |
| 2 | groundbranchwiki | ground branch multiplayer | 1,011 | 6.23 | `groundbranch-multiplayer-coop` | GROUND BRANCH Multiplayer Guide: Co-op, Players & Modes (55) | https://groundbranchwiki.vercel.app/guides/groundbranch-multiplayer-coop |

说明：
- **gazpacho moonlight peaks**（175 曝光 @ 6.47）→ title 改为 "Moonlight Peaks Gazpacho Soup Recipe & Cooking Guide"，description 改为 146 字符（命中 gazpacho + `2x Blood Tomato, 1x Onion` 配方 + 40 Coins + Starter Cookbook）。正文未改（4b 已核：line 68 表有 Gazpacho Soup 行「40 | 2x Blood Tomato, 1x Onion | Starter — best early dish」，line 93 Cookbook Priority 也提到它）。原 title 79 字符 / description 213 字符超长，本次一并回到 ≤60 / 140–160。
- **ground branch multiplayer**（1,011 曝光 @ 6.23）→ title 改为 "GROUND BRANCH Multiplayer Guide: Co-op, Players & Modes"，description 改为 149 字符（命中 multiplayer + co-op Operations + how many players + solo/VOIP/mods）。正文未改（4b 已核：整页讲 multiplayer/co-op，H2「How many players can join」「Playing solo, offline or online」）。`updated` 2026-11-12 → 2026-12-30。
- 两页 `updated` 均改为 2026-12-30。

## 跳过（121 条，全部本轮首次评估）

写入 `logs/maintenance/2026-12-30/skips.json`（逐条 reason 有证据）。要点：

- **16 条 weak-page 已在 2026-12-29 01:15 轮改过 title**（commit `4425c1d9`，`updated: 2026-12-29`）：themoundwiki ×4（beginner-guide / coop-strategy-guide / money-guide / nightmare-mode）、spiritvalewiki ×5（crafting-guide / combat-controls-guide / connection-server-guide / dungeon-guide / party-exp-and-loot-sharing-guide）、cpm2wiki cpm2-faq、gotownwiki ×2（one-point-zero-update-guide / treasure-hunting-guide）、moonlightpeakswiki potions-guide、gonefishingwiki gone-fishing-beginner-guide、groundbranchwiki groundbranch-release-faq、warhammersurvivorswiki warhammer-survivors-demo。本批 GSC 窗口仍为 12-01→12-28 未滚动 → 同窗口重改无新信息，不重复改。
- **add-section 83 条**：逐条核目标页正文，全部已覆盖（大多有对应 H2/H3）或噪声：
  - cpm2wiki 金币系列（how to get coins / make money / drag race rewards / gold coins ×2 / more coins / fast / collect / 2026 / money / gold / free money / car parking 2 coins / money method / make money in cpm 2）→ cpm2-beginner-guide H2「The money loop you should start on day one」+ cpm2-coins-money-guide H2「The short answer」「The one-time money: drag racing, class by class」（6 行分级表）+「What does not pay」；`how to make glitch car` → cars-buy-sell-guide「Duplicating cars」；`how to get gg` → 下拉噪声（无 gg 系统）。
  - warhammersurvivorswiki tier list 系列 12 条 → weapon-evolutions H2「Warhammer Survivors Weapon Tier List (Community)」「...After Free Update 1」、characters 页 hero tier list、unlock-guide H2「Warhammer Survivors Enhancements Tier List」；imperial shipyard → stages-guide H2；5 followers → followers-squad；walkthrough → stages-guide H2；solo → characters 页。
  - zedzonewiki（boil water / map size / full map / interactive map / map / best counters / dedicated server / best traits / tips）→ zed-zone-survival-guide、zed-zone-base-building H2「ZED ZONE Map Size, Full Map and Interactive Map」、zed-zone-best-build、zed-zone-multiplayer、zed-zone-beginner-guide H2「ZED ZONE Tips and Tricks」；`ez pass zone map` / `z time zone map` / `z zone map` → 撞名（E-ZPass、时区）。
  - groundbranchwiki（vs operator ×4 / maps list / map editor / map size / console ×2）→ ground-branch-vs-operator 整页、groundbranch-maps 专页、groundbranch-mods H2「Ground Branch Map Editor vs Mission Editor」、groundbranch-settings-controls console 段、groundbranch-release-faq；`head branch vs base branch`、`branch vs company` → 撞名（git / 组织词）。
  - moonlightpeakswiki（dating multiple / most profitable items / alter ego elixir / heart events / vampire spouse / best food to sell / diamond / fish and bug）→ 各页对应 H2/H3（romance-guide H2「Can You Date Multiple People at Once?」、potions-guide H3「Alter Ego Elixir」、advanced-guide H2「Heart Events」「Where to Get Diamonds」、cooking-recipes-guide「Best Money Recipes」等）；`dracula crest` → 19 分低分、无 ≥2 源；`fish and bug` → 低分无曝光、站内无 bug 系统源。
  - gotownwiki（gogo town / map / map size / farm layout / best layout / map ideas）→ best-layout-guide 整页 + photo-mode-guide H3「A high shot as your town map」+ crafting-production-guide「### Farming」；`gogo town` 为游戏名泛词（首页覆盖）。
  - spiritvalewiki（fps drop ×2 / leveling scout / acolyte）→ connection-server-guide H2「FPS Drops, Packet Loss and "FPS Boost"」、class-leveling-guide H3「Scout → Gunslinger」「Acolyte → Priest」。
  - gonefishingwiki（best starting perks / guide service / ending）→ best-perks「Available from the first run」、lake-entity-boss H2「What Is the GONE Fishing Ending?」；`guide service` 为现实钓鱼导游噪声。
  - dinobladewiki `dinoblade characters` → beginner-guide H2「Dinoblade Characters — Who You Play」；phantomtowerwiki `phantom skin tier list` → 撞名（Phantom Tower 无 skin 系统）；themoundwiki `can you play mount and blade solo` → 撞名；mycopunkwiki（best character 2026 / boundary incursion / sector id token）→ 三页对应段落。
- **new-page 22 条**：
  - **撞名噪声 12 条**：phantomtower 的 line tower wars best maze / naruto blazing phantom castle tier list ×2；themound 的 how far is the mound from home plate ×2 / can the pitcher be on the mound without the ball；gonefishing 的 guide service richland chambers / texoma；zedzone 的 is the zenith the best weapon in terraria / zone by zip code；groundbranch 的 operators vs functions / operator vs operative。
  - **已覆盖 4 条**（实为正文已有，非新页）：moonlight peaks glückspulver（德语 = Lucky Dust → potions-guide H2「Moonlight Peaks Lucky Dust — How to Get Luck Dust」）；spiritvale how to prevent fps drop（connection-server-guide H2）；cpm2 how to get 1000 coins / 10000 coins（coins-money-guide 一表）；gonefishing how to summon boss（lake-entity-boss）。
  - **无 ≥2 独立来源 4 条**：cpm2 coin injection（trainer/modded APK 类，mods guide 已表态不助作弊）；how to get lamborghini（站内无 Lamborghini、community 车单只到 LaFerrari）；groundbranch vs operator vs ready or not ×2（仅下拉无曝光，三方对比无源）。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs moonlightpeakswiki`：0 ERROR / 1 WARN（cooking-recipes-guide 正文 1724 字，改前已有）；`lint-guides.mjs groundbranchwiki`：0 ERROR / 1 WARN（1947 字，改前已有）。
- `node scripts/seo-check.mjs --site <site>`（本地）：两站 ERROR 0。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：两站 **ERROR 0**（moonlight 53 WARN / groundbranch 14 WARN，均为既有口径项；部署后再跑一次仍 ERROR 0）。
- `node scripts/check-ad-slots.mjs <site> --live`：两站通过（1/1）。
- `pnpm install && pnpm build`：两站 exit 0；构建产物 `<title>` 已是新标题（核对通过）。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`，两站 `✅ 部署完成 … (HTTP 200)`。`vercel inspect` 别名取不到（已知限制）→ 用 dig@1.1.1.1 + curl --resolve 线上复验。
- 线上验证（dig @1.1.1.1 + `curl --resolve`）：
  - moonlightpeakswiki `/guides/cooking-recipes-guide` HTTP 200、`<title>Moonlight Peaks Gazpacho Soup Recipe & Cooking Guide · Moonlight Peaks Wiki`、meta description 新值、H1=1、sitemap.xml 含 `cooking-recipes-guide`
  - groundbranchwiki `/guides/groundbranch-multiplayer-coop` HTTP 200、`<title>GROUND BRANCH Multiplayer Guide: Co-op, Players & Modes · GROUND BRANCH Wiki`、meta description 新值、H1=1、sitemap.xml 含 `groundbranch-multiplayer-coop`
- 提交：见 `git log`（本轮 commit）。

## 剩余队列

123 条：2 处理（rewrite-title）+ 121 跳过；**0 条未判定**。
下轮优先：队列重启后新一批 12 站的 weak-page（若仍在弱页判定）与 GSC 有新曝光的 gap。01:12 轮结果在 `round-0112/`。
