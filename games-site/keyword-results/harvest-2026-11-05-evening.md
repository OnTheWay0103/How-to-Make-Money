# 采词轮报告 — 2026-11-05 晚轮（HARVEST-2026-11-05-evening）

> 执行：关键词研究员（`docs/agents/13` / `14`）
> 上游：侦察员 `keyword-results/discovery-2026-11-05-evening.md`（候选池 #258–#287，共 30 个）
> 下游：候选分析员（`22` / `23`）——本报告只交付词数口径，**不含评分、不含 SERP、不含 wiki 竞争检查**
> 采集工具：`node scripts/harvest-keywords.mjs --game "..." --slug ... --genre ... --write`（逐站报告 `keyword-results/{slug}.md`，机器数据 `keyword-results/.data/{slug}.json`）

## 0. 一句话结论

**30/30 全部完成采集，请求失败 0；但 30 个候选人工复核后有效词全部 < 20 → 全部判「需求不足」。**
脚本口径的「有效词」在本批严重失真：**#259 Bulwark（脚本 208）、#287 Continuum（208）、#266 Wretched（138）、#267 ZERO VISIBILITY（40）四个高分流全部是撞名**，逐条人工复核后属于本作的词分别为 **0 / 0 / 0 / 0**。

## 1. 采词口径（可复现）

| 项 | 取值 |
|---|---|
| locale | `hl=en&gl=us`（固定，无漂移） |
| 锚定批次 | 裸词 → 品牌+game → 16 个品类后缀 → 6 个探针（每站 21–22 次请求） |
| 品类种子 | rpg / survival / coop / sim / roguelite / default，按候选池类型逐个指定（见下表 slug 与报告头） |
| 请求失败 | **0**（30 站 × 21–22 次全部 HTTP 200） |
| 有效词判定 | 脚本口径：含品牌 token（连续出现或被连写成单 token）；**本报告额外给「人工复核」列**，因为本批撞名率高 |
| 攻略型占比 | Codes + Tier List + Best/Ranking + Boss/Characters + Build/Class + Weapons/Gear + How-to + Guide/Beginner，以及含 `wiki` 的词；分母为脚本有效词 |
| 汇总数据 | 原始 2420 条建议 / 脚本有效 674 条 / 人工复核有效 42 条 / 失败 0 |

### 锚定词处理（3 个需说明）

- **#269 Stamperor! The Jester's Decree** → 锚定词取品牌核心 `Stamperor`（官方全名含感叹号与长副标题，Suggest 对超长串基本不回词），全名写进报告头。
- **#270 緋修羅 HIJURA SCARLET GEAR** → 锚定词取英文段 `HIJURA SCARLET GEAR`；日文需求本轮**未测**（要测需另跑 `--locale ja --game 緋修羅`）。
- **#271 魔女牌Witch Card** → 锚定词取英文段 `Witch Card`；中文需求本轮**未测**。
- 其余 27 个均用 Steam 商店页官方写法原样（带空格）；#258 的撇号 `'` 保留在锚定词中。

## 2. 逐候选结果

| # | 游戏 | slug | 原始 | 有效(脚本) | 锚定率 | 攻略型占比 | 人工复核有效 | 判定 | 报告 |
|---|---|---|---:|---:|---:|---:|---:|---|---|
| 258 | Worldkampf '72 | `worldkampf72` | 100 | 0 | 0.0% | — | **1** | 需求不足 | `keyword-results/worldkampf72.md` |
| 259 | Bulwark | `bulwark` | 223 | 208 | 98.1% | 32.7% | **0** | 需求不足 | `keyword-results/bulwark.md` |
| 260 | ASTERIS | `asteris` | 94 | 2 | 2.1% | 0.0% | **0** | 需求不足 | `keyword-results/asteris.md` |
| 261 | Grim Guild | `grimguild` | 18 | 1 | 5.6% | 0.0% | **1** | 需求不足 | `keyword-results/grimguild.md` |
| 262 | Novalex Project Zero | `novalexprojectzero` | 103 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/novalexprojectzero.md` |
| 263 | Retail Nation: My Supermarket | `retailnation` | 22 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/retailnation.md` |
| 264 | Holdopolis | `holdopolis` | 101 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/holdopolis.md` |
| 265 | Soulstack | `soulstack` | 96 | 3 | 4.0% | 0.0% | **1** | 需求不足 | `keyword-results/soulstack.md` |
| 266 | Wretched | `wretched` | 164 | 138 | 86.3% | 19.6% | **0** | 需求不足 | `keyword-results/wretched.md` |
| 267 | ZERO VISIBILITY | `zerovisibility` | 82 | 40 | 97.6% | 2.5% | **0** | 需求不足 | `keyword-results/zerovisibility.md` |
| 268 | Endless Loot | `endlessloot` | 50 | 4 | 10.3% | 100.0% | **1** | 需求不足 | `keyword-results/endlessloot.md` |
| 269 | Stamperor | `stamperor` | 169 | 1 | 0.7% | 0.0% | **1** | 需求不足 | `keyword-results/stamperor.md` |
| 270 | HIJURA SCARLET GEAR | `hijurascarletgear` | 72 | 1 | 2.2% | 100.0% | **1** | 需求不足 | `keyword-results/hijurascarletgear.md` |
| 271 | Witch Card | `witchcard` | 61 | 21 | 42.0% | 23.8% | **1** | 需求不足 | `keyword-results/witchcard.md` |
| 272 | Land Of Mazzate | `landofmazzate` | 90 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/landofmazzate.md` |
| 273 | Civitas: World Simulator | `civitasworldsimulator` | 64 | 10 | 22.7% | 0.0% | **10** | 需求不足 | `keyword-results/civitasworldsimulator.md` |
| 274 | SEEDS - Echoes Beneath the Sands | `seeds` | 69 | 1 | 4.2% | 0.0% | **1** | 需求不足 | `keyword-results/seeds.md` |
| 275 | Raid Lead - Echoes of Gaia | `raidlead` | 74 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/raidlead.md` |
| 276 | Barbarians: The Free Tribes | `barbarianstheetribes` | 8 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/barbarianstheetribes.md` |
| 277 | CrossVeil | `crossveil` | 159 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/crossveil.md` |
| 278 | Caesar: The Gallic Campaign | `caesargalliccampaign` | 38 | 0 | 0.0% | — | **0** | 需求不足 | `keyword-results/caesargalliccampaign.md` |
| 279 | Potion-making: Path of the Alchemist | `potionmaking` | 12 | 1 | 9.1% | 0.0% | **1** | 需求不足 | `keyword-results/potionmaking.md` |
| 280 | Salt and Soil: A Frontier Family Sim | `saltandsoil` | 27 | 1 | 4.8% | 0.0% | **1** | 需求不足 | `keyword-results/saltandsoil.md` |
| 281 | Fleets of Valor | `fleetsofvalor` | 37 | 3 | 9.7% | 0.0% | **3** | 需求不足 | `keyword-results/fleetsofvalor.md` |
| 282 | Pre-Warp Age | `prewarpage` | 69 | 1 | 2.0% | 0.0% | **1** | 需求不足 | `keyword-results/prewarpage.md` |
| 283 | Cinema Manager Simulator | `cinemamanagersimulator` | 37 | 8 | 27.6% | 0.0% | **8** | 需求不足 | `keyword-results/cinemamanagersimulator.md` |
| 284 | Ashen Legacy | `ashenlegacy` | 35 | 15 | 55.6% | 13.3% | **3** | 需求不足 | `keyword-results/ashenlegacy.md` |
| 285 | Chivalware | `chivalware` | 98 | 6 | 6.3% | 0.0% | **6** | 需求不足 | `keyword-results/chivalware.md` |
| 286 | Maria IV: A Cozy Botanical Sim | `mariaiv` | 29 | 1 | 5.0% | 0.0% | **1** | 需求不足 | `keyword-results/mariaiv.md` |
| 287 | Continuum | `continuum` | 219 | 208 | 97.2% | 28.4% | **0** | 需求不足 | `keyword-results/continuum.md` |

> 「人工复核有效」= 人工逐条看过有效词表后，判定确实指向**本作**的条数。差值即为撞名/他作/他领域。
> **30 个候选的人工复核有效词均 < 20 → 全部「需求不足」，按规则不进建站评分。**

## 3. 撞名警示（这些脚本数字 MUST NOT 直接引用）

| # | slug | 脚本有效 | 人工 | 撞的是什么 | 证据 |
|---|---|---:|---:|---|---|
| 259 | bulwark | 208 | 0 | 2024《Bulwark: Falconeer Chronicles》同名旧作（占比最大）+ Space Marine 2 的 Bulwark 职业 + 火焰纹章英雄 + RuneScape Blackrock Bulwark + Bulwark VPN/播客推广码 | `bulwark falconeer chronicles steam key` / `best bulwark class space marine 2` / `bulwark skills feh` / `blackrock bulwark price`；检索 `tower defense`/`co op`/`the feature creep` **0 命中** |
| 287 | continuum | 208 | 0 | 通用词：BlazBlue Continuum Shift / 星际迷航 Q continuum / 星门 Continuum / 教育学 skills continuum / 医保 continuum care program / FFXIV fractal continuum | `continuum shift tier list` / `q continuum characters` / `math skills continuum` / `continuum medicare guide program`；`generation ship`/`roguelite` **0 命中** |
| 266 | wretched | 138 | 0 | Emily McIntire 小说《Wretched》/ 电影《The Wretched》/ Elden Ring / ESO / Warcraft / 《Wretched of the Earth》 | `wretched characters emily mcintire` / `the wretched 2 release date` / `wretched build elden ring` / `peace's wretched price eso` |
| 267 | zerovisibility | 40 | 0 | 航空气象短语 + Rise Against 歌曲 + 网络梗 + 冰淇淋 + 路牌 | `zero visibility meaning aviation` / `zero visibility rise against lyrics` / `zero visibility meme` / `zero visibility ice cream`；`zombie`/`abejo` **0 命中** |
| 271 | witchcard | 21 | 1 | MTG 卡牌 / Clash Royale / 儿童卡牌 / 桌游 | `witch card mtg` / `witch card clash royale` / `diabellstar the black witch card tips`；锚定率仅 42% |
| 284 | ashenlegacy | 15 | 3 | 同名 VR/手游（`ashen legacy quest`/`android`/`ios`/`itch io`）+ 乐队 + Ashen(2018) | 15 条中仅 `ashen legacy` / `game` / `steam` 3 条指本作 |
| 260 | asteris | 2 | 0 | 唯一 2 条是**酒店价目**（`asteris hotel prices`）；其余撞 Asterigos: Curse of the Stars | 见报告 |
| 277 | crossveil | 0 | 0 | 155 条去重全是美国田纳西州 **Crossville** 地方词（`boxing classes crossville tn` 等） | 无一条是游戏 |
| 272 | landofmazzate | 0 | 0 | Roblox《Land of Lizards》系列 + Land of Empires | 见报告 |
| 278 | caesargalliccampaign | 0 | 0 | 《高卢战记》史书/译本/书评 | `caesar gallic wars best translation` |

**可直接引用的（撞名少、数字干净）**：#273 Civitas（10，全部品牌限定词）、#285 Chivalware（6，造词无撞名）、#283 Cinema Manager Simulator（8，全带品牌但难排除同名旧作）、#281 Fleets of Valor（3）、#274/#279/#280/#282/#286（各 1，均为官方全名精确命中）。即便如此，8/6/3/1 都远低于 20 的门禁。

## 4. 本轮采集记录

| 项 | 结果 |
|---|---|
| 完成数 | **30/30**（无失败、无「不可判定」条目） |
| 请求失败 | 0（每站 21–22 次 Suggest 查询，全部 HTTP 200） |
| 并发 | 3 路（脚本默认 1500ms 间隔），未触发 429 |
| DNS | 每站现取 `suggestqueries.google.com` 真实 IP + `--resolve`，未出现 dig 失败 |
| 单站耗时 | 60–110 秒（3 路并发下） |
| 复采触发 | 本批 22 个为 2026-11-04/05 上线、8 个尚未解锁；Suggest 收录普遍滞后，建议**发售/解锁满 7 天**用同一锚定词复采一次再定需求 |

## 5. 交接

- 交接物 1：本报告 + 30 份 `keyword-results/{slug}.md`（每份含「研究员复核」段：原始/有效/锚定率/攻略型占比/人工复核条数/撞名说明/复采建议）
- 交接物 2：`keyword-results/.data/{slug}.json`（机器可读，含每条词的来源与页型）
- 给候选分析员：**本批 30 个候选的「需求」维度都只能按「有效词 < 20」处理**；若仍要评分，请在 `selection-2026-11-05.md` 注明「采词轮判需求不足，等待 D+7 复采」。撞名表格里的 10 个候选，脚本数字**不得**作为需求分依据。
- 本轮**未**评分、**未**跑 6 条 SERP、**未**查 wiki 竞争、**未**改动 CANDIDATE-POOL.md、**未**碰站点目录、**未** commit / push。
