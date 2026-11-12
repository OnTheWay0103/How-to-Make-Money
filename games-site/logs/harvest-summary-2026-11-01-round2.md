# 采词汇总 — 2026-11-01 第二轮（候选 #163–#183，21 个）

> 执行岗：关键词研究员（`docs/agents/13` / `14`）
> 规则：`docs/STRATEGY-挖词与词库.md`
> 采集器：`scripts/harvest-keywords.mjs`（官方写法锚定、`hl=en&gl=us`、裸词先行、每次现取 IP + `--resolve`）
> 结论只到「需求够不够线」，**未评分、未查 wiki 竞争、未建站、未改 CANDIDATE-POOL.md**。

## 总览

- **脚本执行 21/21 成功**，**请求失败 0**（主表 450 次请求；另加锚定探针/复核 64 次，合计 514 次）
- **≥20 有效词（脚本口径）10 个**；经锚定精度人工复核后**真正属于该游戏的 ≥20 词 9 个**（CRACK 掉出，见下）
- **<20 有效词 12 个**（其中 8 个是「名字太新/太泛，Google 根本还没建议」）
- 三个**贴线候选**（Underkeep 53→约 20、Safari-TV 59→约 21、Food Devils 24→约 22）**需分析员按有效词清单二次去污后再判**，本轮不替分析员判定

## 结果表

| # | 游戏 | slug | 请求 ok/fail | 原始建议 | 去重 | 有效词（脚本） | 锚定率 | 游戏归属复核 | 建议状态 | 报告 |
|---|---|---|---|---|---|---|---|---|---|---|
| 163 | Enshrouded | `enshrouded` | 22/0 | 313 | 313 | **312** | 99.7% | 全部 | **需评分** | `keyword-results/enshrouded.md` |
| 164 | SULFUR | `sulfur` | 21/0 | 274 | 271 | **268** | 98.9% | 约 150+（剔除 Minecraft/化工报价/护肤后） | **需评分** | `keyword-results/sulfur.md` |
| 165 | Warhammer 40,000: Boltgun 2 | `warhammer40kboltgun2` | 21/0 | 128 | 89 | **24** | 27.0% | 24（全为该作） | **需评分**（压线） | `keyword-results/warhammer40kboltgun2.md` |
| 166 | CRACK | `crack` | 22/0 | 109 | 109 | 82 | 75.2% | **约 9**（crack game / crack gameplay / crack steam game 等） | **需求不足**（锚定率虚高） | `keyword-results/crack.md` |
| 167 | Groundwork Simulator | `groundworksimulator` | 22/0 | 96 | 93 | 18 | 19.4% | 18 | **需求不足**（差 2） | `keyword-results/groundworksimulator.md` |
| 168 | Brick by Brick: Tidy Up the Small Town! | `brickbybricktidyup` | 22/0 | 127 | 84 | 13 | 15.5% | 13 | **需求不足** | `keyword-results/brickbybricktidyup.md` |
| 169 | Queen's Domain | `queensdomain` | 21/0 | 91 | 73 | **40** | 54.8% | 约 36（剔除 crossword 2 条 / beyond wonderland） | **需评分** | `keyword-results/queensdomain.md` |
| 170 | Death at Fleming Manor | `deathatflemingmanor` | 21/0 | 56 | 29 | 11 | 37.9% | 11 | **需求不足** | `keyword-results/deathatflemingmanor.md` |
| 171 | Message From Aliens | `messagefromaliens` | 21/0 | 36 | 18 | 13 | 72.2% | 约 12（`message from aliens hoax` 系非游戏） | **需求不足** | `keyword-results/messagefromaliens.md` |
| 172 | Underkeep | `underkeep` | 21/0 | 109 | 100 | **53** | 53.0% | **约 20**（FFXIV 副本 / WoW / Undertale AU 占一半） | **需评分（贴线，需去污复核）** | `keyword-results/underkeep.md` |
| 173 | CRYMELIGHT | `crymelight` | 21/0 | 113 | 108 | **21** | 19.4% | 21（全为该作） | **需评分**（压线） | `keyword-results/crymelight.md` |
| 174 | Dominus Gladiatus | `dominusgladiatus` | 22/0 | 130 | 57 | 19 | 33.3% | 19 | **需求不足**（差 1） | `keyword-results/dominusgladiatus.md` |
| 175 | Dungeons & Dynasties | `dungeonsdynasties` | 22/0 | 58 | 49 | 15 | 30.6% | 15 | **需求不足** | `keyword-results/dungeonsdynasties.md` |
| 176 | Traffic Architect | `trafficarchitect` | 22/0 | 51 | 34 | 7 | 20.6% | 7（`traffic architect tic` 残词另计 1） | **需求不足** | `keyword-results/trafficarchitect.md` |
| 177 | Hull Rupture | `hullrupture` | 21/0 | 89 | 65 | **23** | 35.4% | 23 | **需评分** | `keyword-results/hullrupture.md` |
| 178 | Safari-TV | `safaritv` | 22/0 | 140 | 119 | **59** | 49.6% | **约 21**（`safari tv channel/live/show` 是马拉雅拉姆电视台） | **需评分（贴线，需去污复核）** | `keyword-results/safaritv.md` |
| 179 | Elven Huntress: Sunveil | `elvenhuntress` | 21/0 | 96 | 17 | 5 | 29.4% | 5 | **需求不足** | `keyword-results/elvenhuntress.md` |
| 180 | Dungeonbound | `dungeonbound` | 21/0 | 86 | 75 | **0** | 0.0% | 0 | **需求不足** | `keyword-results/dungeonbound.md` |
| 181 | ZONE L.O.S.T. | `zonelost` | 22/0 | 17 | 15 | 1 | 6.7% | 1 | **需求不足** | `keyword-results/zonelost.md` |
| 182 | Food Devils | `fooddevils` | 21/0 | 72 | 41 | **24** | 58.5% | 约 22（`food devils lake / lake nd` 是北达科他湖名） | **需评分（贴线）** | `keyword-results/fooddevils.md` |
| 183 | SpellChain | `spellchain` | 21/0 | 98 | 54 | 13 | 24.1% | **约 4**（其余是卡牌「spell chain」机制词） | **需求不足**（锚定率虚高） | `keyword-results/spellchain.md` |

「游戏归属复核」= 我按有效词清单人工剔除非本作实体后的估计值，**不是脚本字段**；贴线的三个（172/178/182）请分析员按清单复核后再决定要不要用这 20 个头。

## 执行命令（逐条，按此顺序串行）

```bash
cd /Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site

node scripts/harvest-keywords.mjs --game "Enshrouded" --slug enshrouded --genre survival --write
node scripts/harvest-keywords.mjs --game "SULFUR" --slug sulfur --genre roguelite --write
node scripts/harvest-keywords.mjs --game "Warhammer 40,000: Boltgun 2" --slug warhammer40kboltgun2 --alias "Warhammer 40k Boltgun 2" --alias "Boltgun 2" --write
node scripts/harvest-keywords.mjs --game "CRACK" --slug crack --genre coop --write
node scripts/harvest-keywords.mjs --game "Groundwork Simulator" --slug groundworksimulator --genre sim --write
node scripts/harvest-keywords.mjs --game "Brick by Brick: Tidy Up the Small Town!" --slug brickbybricktidyup --genre sim --alias "Brick by Brick Tidy Up" --write
node scripts/harvest-keywords.mjs --game "Queen's Domain" --slug queensdomain --genre rpg --write
node scripts/harvest-keywords.mjs --game "Death at Fleming Manor" --slug deathatflemingmanor --write
node scripts/harvest-keywords.mjs --game "Message From Aliens" --slug messagefromaliens --write
node scripts/harvest-keywords.mjs --game "Underkeep" --slug underkeep --genre rpg --write
node scripts/harvest-keywords.mjs --game "CRYMELIGHT" --slug crymelight --genre roguelite --write
node scripts/harvest-keywords.mjs --game "Dominus Gladiatus" --slug dominusgladiatus --genre sim --write
node scripts/harvest-keywords.mjs --game "Dungeons & Dynasties" --slug dungeonsdynasties --alias "Dungeons and Dynasties" --genre sim --write
node scripts/harvest-keywords.mjs --game "Traffic Architect" --slug trafficarchitect --genre sim --write
node scripts/harvest-keywords.mjs --game "Hull Rupture" --slug hullrupture --write
node scripts/harvest-keywords.mjs --game "Safari-TV" --slug safaritv --genre coop --write
node scripts/harvest-keywords.mjs --game "Elven Huntress: Sunveil" --slug elvenhuntress --alias "Elven Huntress" --genre rpg --write
node scripts/harvest-keywords.mjs --game "Dungeonbound" --slug dungeonbound --genre rpg --write
node scripts/harvest-keywords.mjs --game "ZONE L.O.S.T." --slug zonelost --alias "ZONE LOST" --genre coop --write
node scripts/harvest-keywords.mjs --game "Food Devils" --slug fooddevils --genre rpg --write
node scripts/harvest-keywords.mjs --game "SpellChain" --slug spellchain --alias "Spell Chain" --genre rpg --write
```

（未加 `--genre` 的 5 个用 default 种子集：165/170/171/177/180 品类不在 rpg·survival·coop·sim·roguelite 五类里，不做强行归类。）

### slug 决策（全部为新建，无同名报告被覆盖）

| 候选 | 官方名 | 取用 slug | 原因 |
|---|---|---|---|
| 165 | Warhammer 40,000: Boltgun 2 | `warhammer40kboltgun2` | 自动推导会是 `warhammer40000boltgun2`，取玩家通行写法 `40k`；加别名 `Warhammer 40k Boltgun 2` / `Boltgun 2` |
| 168 | Brick by Brick: Tidy Up the Small Town! | `brickbybricktidyup` | 全名过长；**不能**用 `brickbybrick`（跨游戏通用词组，必撞），故保留副标题缩写 |
| 179 | Elven Huntress: Sunveil | `elvenhuntress` | 副标题 `Sunveil` 无任何建议命中；别名 `Elven Huntress` |
| 180 | Dungeonbound | `dungeonbound` | 官方单词写法 |
| 183 | SpellChain | `spellchain` | 官方单词写法；别名 `Spell Chain` 用于判定连写变体 |

## 撞名警告（请分析员读这一节再打分）

1. **CRACK（#166）— 锚定率 75.2% 是假的。** `crack` 是极高频通用词，脚本按 token 相等判定，把 `crack chicken`、`crack price oil`、`crack cream price`、`bossmanjack crack`、`wikihow crack neck`、`trivia crack` 全算成「有效」。真正指向本作（Rafoli 第一人称荒诞解谜）的只有约 9 条：`crack game` 系（achievements / door code / endings / hidden achievements / meaning / secrets / steam）+ `gameplay` + `crack steam game`。**按 9 判需求不足**；若要救，只能加更窄的锚定词（如 `CRACK Rafoli`），但规则要求官方写法，建议直接判需求门禁淘汰。
2. **SpellChain（#183）— 13 条里约 4 条是本作**（`spellchain` / `demo` / `game` / `steam`），其余 `spellchain monster train` `spellchain mtg` `spellchain shadowverse` 是卡牌游戏的通用「法术链」机制词，不是本作需求。
3. **Underkeep（#172）— 53 条里约一半不是本作**：`ffxiv underkeep` / `underkeep delve` / `underkeep chest(s)` 是 FFXIV 副本，`underkeep map wow` 是 WoW，`underkeep chara/sans/undyne/frisk/undertale au` 是 Undertale 同人。本作（Rake in Grass 回合制地牢）约 20 条，**压线**。
4. **Safari-TV（#178）— 59 条里约 21 条是本作**：`safari tv channel / live / sancharam / schedule / show` 是马拉雅拉姆语电视台，`best safari tv shows of all time` 是自然纪录片，`big buck safari tv game` 是另一款街机。本作词集中在 `safari tv game*` 与 `safari-tv *`。
5. **SULFUR（#164）— 268 条里约 150+ 是本作**，但混入 Minecraft 的 Sulfur 更新（`sulfur cube ...`、`sulfur update minecraft ...`）、化工报价（`sulfur price per ton`）、护肤/肠胃（`sulfur soap`、`sulfur burps`）。仍是本批需求最扎实的一个。
6. **Food Devils（#182）— 24 条里 22 条是本作**，2 条是北达科他 Devils Lake。
7. **Dungeonbound（#180）— 0 条是本作。** 建议词全被 `Dungeonborne`（在运营的搜刮游戏）与 `Dungeon Bound`（LitRPG 小说 1–7 部、audiobook、characters wiki）吃掉。我做了一次锚定探针（`--game "Dungeon Bound"`，dry run，未写盘）：21 条「有效」里 18 条是小说系列，只有 `dungeon bound steam/download/review` 可能指游戏。**结论不变：需求不足**，且是长期撞名（小说已成系列），不建议复采。
8. **ZONE L.O.S.T.（#181）— 带点的官方名在 Suggest 里几乎搜不出东西**（22 次请求只有 17 条原始建议）。另做 dry 探针 `--game "ZONE LOST"`：65 条去重里只有 3 条可能指游戏。两种写法都远低于 20，**需求不足**，不建议复采。

## 异常与备注

- **请求失败 0**，无重试，无「失败当 0 词」的情况。
- **Underkeep 那次 `dig` 没取到 IP**（日志无 `--resolve` 段），直连仍 0 失败；该次结果可用，但下次如再失败按 Profile 重跑。
- **Dungeonbound 共跑了 3 次**：① 官方名正式采集（0 有效）→ ② 空格写法探针（21 有效，实为小说，dry 未写盘）→ ③ 删掉被探针污染的 `.data/dungeonbound.json` 后重跑官方名正式采集，报告与 `.data` 只保留官方名结果。②的 21 条**没有留在任何交付物里**，仅本文件记录。
- **未写 `CANDIDATE-POOL.md`**（按要求交主 Agent 改）；未评分；未跑竞争检查；未建站；未 commit。
- 报告文件名与 slug 一致（站点目录 = `{slug}wiki`），21 个全是新建文件，没有覆盖任何既有游戏报告。
- 复采建议：`需求不足` 的 12 个里，170/171/172/174/175/178/179/181/182/183 多数为**未发售（11-03 ~ 11-15）**，Google 建议随发售日临近才起来；若分析员想留观察位，建议窗口是**发售日 +7 天**再采一次，其余（166 CRACK、180 Dungeonbound）属结构性撞名，不建议复采。
