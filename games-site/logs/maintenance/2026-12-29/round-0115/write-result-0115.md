# 旧站维护补页执行结果 2026-12-29

队列：`logs/maintenance/2026-12-29/queue.json`（128 条 / 12 站；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-11-30 → 2026-12-27；generatedAt 2026-12-28T17:12:29Z）

**本轮结论：改 18 个页面的 title/description（rewrite-title，weak-page 全做），0 个补节、0 个新页。** 128 条全部有判定：18 处理 + 110 跳过（全部本轮首次评估）。批站与 12-28 不同批次（无沿用）。

## 已处理（18，均为 weak-page / rewrite-title）

按 score 降序，title 命中 `query` 主词、description 140–160 字符、updated 2026-12-29；正文未改（4b 已先核对正文有对应内容）。

| # | 站点 | GSC query | 曝光 | 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---:|---:|---:|---|---|---|
| 1 | themoundwiki | how to play mound | 5,889 | 6.29 | `beginner-guide` | How to Play The Mound: Omen of Cthulhu — Beginner Guide (55) | https://themoundwiki.vercel.app/guides/beginner-guide |
| 2 | cpm2wiki | is cpm2 on ps5 | 3,041 | 8.43 | `cpm2-faq` | Is CPM 2 on PS5? Platforms, Release Date & Crossplay FAQ (56) | https://cpm2wiki.vercel.app/guides/cpm2-faq |
| 3 | gonefishingwiki | gone fishing game | 4,099 | 7.17 | `gone-fishing-beginner-guide` | GONE Fishing Game Beginner Guide: Week One Tips and Tricks (58) | https://gonefishingwiki.vercel.app/guides/gone-fishing-beginner-guide |
| 4 | moonlightpeakswiki | moonlight peaks sunscreen | 3,802 | 7.97 | `potions-guide` | Moonlight Peaks Potions Guide: Sunscreen, Love Potion & Dust (60) | https://moonlightpeakswiki.vercel.app/guides/potions-guide |
| 5 | themoundwiki | the mound omen of cthulhu local co op | 2,583 | 6.24 | `coop-strategy-guide` | The Mound Co-op Guide: Is There Local Co-op, Roles & Tips (57) | https://themoundwiki.vercel.app/guides/coop-strategy-guide |
| 6 | themoundwiki | how to shop mound | 2,137 | 6.28 | `money-guide` | How to Shop in The Mound: Coins, Tokens & Occult Shop Guide (59) | https://themoundwiki.vercel.app/guides/money-guide |
| 7 | mycopunkwiki | mycopunk ouroboros | 2,254 | 6.0 | `missions-guide` | Mycopunk Ouroboros Guide: Mode Rules, Blitz & Mission Types (59) | https://mycopunkwiki.vercel.app/guides/missions-guide |
| 8 | groundbranchwiki | is ground branch coming to console | 400 | 8.3 | `groundbranch-release-faq` | Is GROUND BRANCH Coming to Console? PS5, Xbox & Release FAQ (59) | https://groundbranchwiki.vercel.app/guides/groundbranch-release-faq |
| 9 | spiritvalewiki | spirit vale wiki | 441 | 16.96 | `crafting-guide` | SpiritVale Crafting Guide — Stations, Materials & Refinement (60) | https://spiritvalewiki.vercel.app/guides/crafting-guide |
| 10 | gotownwiki | go go town update | 521 | 7.46 | `one-point-zero-update-guide` | Go-Go Town! 1.0 Update Guide: What Changed in July 2026 (55) | https://gotownwiki.vercel.app/guides/one-point-zero-update-guide |
| 11 | themoundwiki | difficult mound | 442 | 7.07 | `nightmare-mode` | The Mound Difficulty Guide: Is There a Nightmare Mode? (54) | https://themoundwiki.vercel.app/guides/nightmare-mode |
| 12 | spiritvalewiki | spirit vale cards | 595 | 19.7 | `cards-guide` | SpiritVale Cards Guide: Rarities, Slots & Best Setups (53) | https://spiritvalewiki.vercel.app/guides/cards-guide |
| 13 | spiritvalewiki | wie mache ich das ? | 322 | 9.7 | `combat-controls-guide` | SpiritVale Combat Controls: Auto Attack, Stance & Dual Wield (60) | https://spiritvalewiki.vercel.app/guides/combat-controls-guide |
| 14 | spiritvalewiki | spiritvale packet loss | 233 | 5.93 | `connection-server-guide` | SpiritVale Packet Loss & Server Guide: Fix Lag, Disconnects (59) | https://spiritvalewiki.vercel.app/guides/connection-server-guide |
| 15 | gotownwiki | (blank) | 153 | 6.93 | `treasure-hunting-guide` | Go-Go Town! Treasure Hunting Guide: Locations & Finds (53) | https://gotownwiki.vercel.app/guides/treasure-hunting-guide |
| 16 | warhammersurvivorswiki | warhammer survivors demo | 105 | 6.81 | `warhammer-survivors-demo` | Warhammer Survivors Demo: Is It Available, What Is In It? (57) | https://warhammersurvivorswiki.vercel.app/guides/warhammer-survivors-demo |
| 17 | spiritvalewiki | spirit valley walkthrough | 101 | 15.59 | `dungeon-guide` | SpiritVale Dungeon Walkthrough: Bosses, Loot & Entrances (56) | https://spiritvalewiki.vercel.app/guides/dungeon-guide |
| 18 | spiritvalewiki | party exp | 109 | 7.61 | `party-exp-and-loot-sharing-guide` | SpiritVale Party EXP Guide: Each Take vs Even Share (51) | https://spiritvalewiki.vercel.app/guides/party-exp-and-loot-sharing-guide |

要点 / 修正：
- **coop-strategy-guide 的标题改成 "Is There Local Co-op"**：队列 query 是 `the mound omen of cthulhu local co op`，但正文（line 26）明确写 **no couch or local co-op** —— 标题不能写成"有本地合作"，故改成问句命中主词、正文仍是答案（No）。
- **potions-guide**：正文有 2 处 Sunscreen Potion 配方/售价行；同 query 的 advanced-guide 有完整的 Sunscreen Potion 小节（H2）。weak-page 词落在这个 GSC 落地页（potions-guide），故改它；advanced-guide 被队列单列为 add-section（score 29，已判覆盖，见 skips）。
- **18 页正文未改、未新加非文字元素**——Prompt 4b / `docs/维护任务说明.md` 写明 rewrite-title 不要求非文字元素（12-28 同口径）。
- 所有 title ≤60、description 140–160、无 title/description 重复；`updated` 全部 2026-12-29。
- 原有超长 title/description 的页（如 spiritvale cards/combat-controls/connection-server 原 63–80 字符）顺带修正到 ≤60 / 140–160。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs <site>`：9 站全部 **0 ERROR**（WARN 均为改前已有，与 title/description 无关）。
- `node scripts/seo-check.mjs --site <site>`（本地）：9 站 ERROR 0。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：9 站 **ERROR 0**（themound 91 / cpm2 9 / gonefishing 17 / moonlightpeaks 55 / mycopunk 11 / groundbranch 14 / spiritvale 118 / gotown 53 / warhammersurvivors 11 WARN；全部为口径项（canonical、字数、链接数等），与本次无关）。改前已有 P-TITLE-LEN/P-DESC-LEN 的页（coop-strategy-guide、money-guide）已消除。
- `node scripts/check-ad-slots.mjs <site> --live`：9 站通过。
- `pnpm build`：9 站 exit 0；`.next` 产物里 `<title>` 已是新标题。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`，9 站 ok（deploy-log.jsonl：01:16 → 01:23）。`vercel inspect` 本机取不到别名（已知），故每站都用 dig@1.1.1.1 + `curl --resolve` 线上复验。
- 线上验证：18 个 URL 全部 HTTP 200、H1=1、`<title>` 与新值一致、sitemap.xml 含该 slug（18/18 全验）。
- 提交：见下方 commit。

## 跳过（110 条，全部本轮首次评估）

写入 `logs/maintenance/2026-12-29/skips.json`。要点：
- **GSC 有曝光的 32 条（add-section 30 / new-page 2）**：逐条核正文后全部判「已覆盖」或「无源」——
  - cpm2wiki `how to get coins in car parking multiplayer 2` → cpm2-beginner-guide H2「The money loop you should start on day one」（15,200 coins 三项来源）；同理 `how to make money in cpm2` / `cpm2 drag race rewards` → cpm2-coins-money-guide 有 H2「The short answer」+ drag 13 行分级表。
  - warhammersurvivorswiki `warhammer survivors tier list` → weapon-evolutions H2「Warhammer Survivors Weapon Tier List (Community)」+ characters 页有角色 tier list H2。
  - gotownwiki `gogo town` → 游戏名泛词，首页即覆盖（队列 target crafting-production-guide 是 coverage 启发式误判）。
  - moonlightpeakswiki `can you date multiple people in moonlight peaks` → romance-guide H2「Can You Date Multiple People at Once?」；`moonlight peaks sunscreen` → advanced-guide H2「Sunscreen Potion: What It Does and What It Costs」（4 行事实表）。
  - moonlightpeakswiki `moonlight peaks glückspulver`（德语 = Lucky Dust）→ potions-guide H2「Moonlight Peaks Lucky Dust — How to Get Luck Dust」+ 来源表。
  - cpm2wiki `cpm2 coin injection` → 作弊/trainer 类，cpm2-coins-money-guide「What does not pay」已写 modded APKs/trainers 有风险；无 ≥2 独立来源可新写。
  - 其余 GSC 有量的（spiritvale fps drop/boost、zed zone dedicated server、mycopunk boundary incursion / sector id token、moonlight alter ego elixir / heart events / diamond / most profitable items / samael gifts、groundbranch map size/console commands/map editor、warhammer followers/walkthrough 等）均核过正文已覆盖（见 skips.json 逐条 reason）。
- **无曝光下拉词 78 条**：大量撞名噪声（棒球投手丘 `how far is the mound from home plate`、Minecraft Elder Guardian、git 分支、时区/邮编、塔防 tier list、刀钢 CPM 20CV vs MagnaCut、Terraria Zenith、真实钓鱼导游服务、Mount & Blade）、glitch/gg/拼写变体、以及 cpm2 金币查询的 20+ 同义变体（正文已覆盖核心）。

## 剩余队列

128 条：18 处理（rewrite-title）+ 110 跳过；**0 条未判定**。
下轮优先：新一批 12 站的 weak-page（若仍在弱页判定）与 GSC 有新曝光的 gap。
