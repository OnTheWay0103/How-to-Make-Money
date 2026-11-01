# Selection — 2026-11-01（分析轮）

> 候选范围：#163–#183（共 21 个，全部由 2026-11-01 侦察轮入池、同日完成采词）
> 执行岗：候选分析员（`docs/agents/22` / `23`），分 PART A（#163/#164/#165/#169/#172）与 PART B（其余 16 个）并行
> 结论：**可建 2**（#164 SULFUR 19 分；#169 Queen's Domain 14 分贴线，主管复核 P=2.0，排队在 SULFUR 之后）；**放弃 19**
> 采词依据：`.agent/harvest-summary-2026-11-01-round2.md`；池内回填见 `CANDIDATE-POOL.md`

---

# 选词评分 — 2026-11-01（PART A：#163 / #164 / #165 / #169 / #172）

> 岗位：候选分析员（`docs/agents/22` / `23`）— PART A，只评 5 个候选；另 12 个「需求不足」候选由另一 Agent 处理，本轮不重评。
> 规则：`docs/STRATEGY-选词与评分.md` §2.2 需求 / §2.3 竞争 `P = T + 0.5t` / §2.4 内容扩展 / §2.5.1 Trends 四项 / **§2.6 硬否决（需求 ≤2 或 竞争 ≤1）+ 总分分流**、§3.2 六条固定查询、§3.3 域名实测、§六 成本
> 输入：`.agent/harvest-summary-2026-11-01-round2.md` + `keyword-results/{slug}.md`（163/164/165/169/172）
> 竞争数据：**30 条 SERP**（5 候选 × 6 条固定查询）+ **5 组域名实测**（每组 8 个候选域名，`dig @1.1.1.1` 取 IP + `curl --resolve` 直连，绕开本机 DNS 投毒）
> 一手复取：Steam `appdetails` 5/5（发售日 + `coming_soon` + 评测数，2026-11-01）
> **Trends 本轮已取到**（与 10-30/10-31 两份报告「HTTP 429 全未取」不同）：先 `curl -c` 落 NID cookie，再走 `trends/api/explore` + `widgetdata/multiline`，28 天 / US / 日粒度。取不到序列的候选仍按规则记「未见 + 原因」。
> 未做：未采词（词库已在）、未建站、未改站点文件、**未改 `CANDIDATE-POOL.md`**（回填块交主 Agent 合并）、未 commit/push

---

## 一、总分表

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 |
|:--:|---|:--:|:--:|:--:|:--:|:--:|---|
| 163 | Enshrouded | **5** | **0** | 5 | 4 | 14 | ❌ **放弃（竞争硬否决，P=5.0）** |
| 164 | SULFUR | **5** | **4** | 5 | 5 | **19** | ✅ **可建** |
| 165 | Warhammer 40,000: Boltgun 2 | **2** | 3 | 3 | 4 | 12 | ❌ **放弃（需求硬否决）** |
| 169 | Queen's Domain | **3** | 3 | 4 | 4 | **14** | ✅ **可建（贴线，P 敏感区间见 §3.4 风险）** |
| 172 | Underkeep | **2** | 4 | 4 | 4 | 14 | ❌ **放弃（需求硬否决，20–24 词桶）** |

**分流：可建 2（#164 19 分、#169 14 分）/ 放弃 3（#163 竞争 veto、#165 与 #172 需求 veto）。**
**注意**：#163 / #172 总分虽 ≥14，但**硬否决先于总分**（§2.6：内容与生命周期不能补偿需求/竞争），MUST NOT 用总分翻案。

## 二、硬否决逐条

| # | 游戏 | 需求侧事实 | 竞争侧事实 | 否决判定 |
|:--:|---|---|---|---|
| 163 | Enshrouded | 312 有效词；攻略型 **156/312 = 50.0%**；页型 Codes 11 / Tier 3 / Best 17 / Boss 25 / Build 35 / Weapons 2 / Guide 27 / Co-op 36 → 需求 5 | `T=4, t=2 → P=5.0`（`enshrouded.wiki.gg` 3,600+ 篇 + `enshroudedwiki.wiki` + `pindrop.gg` + `wikily.gg` 四家厚站） | **竞争 veto**（`竞争 0 ≤ 1`） |
| 164 | SULFUR | harvest 复核 ≈150 本作词（原表 268，扣 Minecraft/化工/护肤）；攻略型 ≈88/150 = **59%**；页型 Tier 16 / Best 13 / Boss 19 / Weapons 14 / Guide 14 / How-to 10 → 需求 5 | `T=1, t=0 → P=1.0`（仅 `sulfur.wiki.gg` 官方社区 wiki，≈960 页） | 不否决 |
| 165 | Boltgun 2 | **24 词 → 20–24 桶 = 2**；攻略型 3/24 = 12.5% <30% → 封顶 3（封顶不抬分） | `T=1, t=2 → P=2.0`（`boltgun2.wiki` 452 URL × 多语 + GameRant / IntoIndieGames 各 2–4 篇） | **需求 veto** |
| 169 | Queen's Domain | **41 本作词**（原表 40，剔除 crossword 2 / beyond wonderland，补回被误判为「系列混淆」的 5 条 `queens domain demo *`）；攻略型 13/41 = **31.7%**，落 §2.2「40–59 桶但攻略型 40% 未达」口径缺口 → **取 3**（保守读法） | `T=1, t=2 → P=2.0`（`queens-domain.wiki` ~20 页×2 语 厚；`queensdomain.wiki` 15 页 薄 + TechRaptor 4 篇 薄） | 不否决（见 §3.4 敏感区间） |
| 172 | Underkeep | **去污后 ≈20 词**（53 条里 FFXIV 副本 / WoW / Undertale AU 占一半）→ 20–24 桶 = **2** | `T=1, t=0 → P=1.0`（`underkeep.wiki` ~25 页 ×5 类，探测所得，SERP 零返回） | **需求 veto** |

### 需求分档口径（本轮统一执行）

1. 先按**去污后的本作有效词**落桶（≥60=5 / 40–59=4 / 25–39=3 / 20–24=2 / <20=淘汰）；
2. 攻略型占比：<50% 不给 5、<40% 不给 4、**<30% 封顶 3**（发售日陷阱）；
3. 落在 §2.2 未定义区间（如 40–59 词但攻略型 32%）时，按 2026-10-31 报告确立的「**严格读法取低一档**」执行，并写出宽松读法的分数，交主 Agent 复核。

---

## 三、进评分候选的依据链

### 3.1 #163 Enshrouded — 14 分，但**竞争硬否决 → 放弃**

**基本信息**

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 1203620 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=1203620)（2026-11-01 一手） |
| 发售 | **2026-10-15（1.0 正式版，D+17）** | appdetails 一手（`coming_soon=false`） |
| 评测 | **98,823 条，87% Very Positive**（近 30 天 5,054 / 81%） | appdetails 一手 + 侦察轮商店页 |
| 价格 | $39.99 | appdetails |
| 类型 | 开放世界生存建造 ARPG，1–16 人 co-op（Keen Games） | 商店页 |

**硬门槛**：武器/护甲/技能树（243 技能）/Boss/工匠 NPC/建造方块/生物群系/灵液井与雾根/多人协作全有 → **通过**（内容可写性极强）。

**需求 5** — `keyword-results/enshrouded.md`

| 闸门 | 结果 |
|---|---|
| ① 有效词 | 312 ≥ 20 ✅（≥60 桶） |
| ② 页型覆盖 | ✅ Codes 11 / Tier 3 / Best 17 / Boss 25 / Build 35 / Weapons 2 / Guide 27 / Co-op 36（≥3 类各 ≥5） |
| ③ 第三方信号 | ✅ 98,823 条 87%（一手）+ Trends「enshrouded wiki」高位（见生命周期） |

- 攻略型 **156/312 = 50.0%** ≥50% → 5 分成立；双源（Suggest + Steam + Trends）✅，不触发单源封顶。

**竞争 0** — `P = 5.0`（T=4, t=2）

| # | 查询（US） | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Enshrouded wiki` | mobalytics.gg〔非·大站单篇〕· **enshrouded.wiki.gg/wiki/Main_Page〔厚〕** · **enshrouded.wiki.gg/wiki/Main_Page/welcome〔厚·同站〕** · enshrouded.wiki.gg/fr〔同站〕· zh.wikipedia.org〔非〕· **guildorder.com/games/enshrouded/wiki〔薄·18 篇〕** · **pindrop.gg/enshrouded〔厚·22,879 markers + 243 skills〕** · zh.wikipedia.org(zh-hant)〔非〕· pindrop.gg/guides/building-blocks-all-pieces〔同站〕· **wikily.gg/zh-cn/enshrouded/status-effects〔厚·多语〕** | **3 厚 + 1 薄** |
| 2 | EN `Enshrouded guide` | mobalytics.gg〔非〕· **gamerant.com** 新手指南〔薄·per-game hub〕· gamerant.com/progression· gamerant.com/db/enshrouded/guides· playground.ru ×3〔非·俄语〕· 9game.cn〔非·中文〕· eurogamer.de〔非〕· gamerant.com/bard-vault〔同站〕 | 1 薄 |
| 3 | EN `Enshrouded codes` | **enshroudedwiki.wiki/guides/enshrouded-codes〔厚〕** · **enshroudedwiki.wiki/guides/redemption-codes〔厚·同站〕** · enshroudedwiki.wiki/tags/1-0〔同站〕· gamerhub.pl ×2〔非·波兰语〕· videogamer.com〔非〕· dotesports.com〔非〕· gamewatcher.com〔非〕· vgtimes.com ×2〔非·作弊工具页〕 | 1 厚（与 Q1 不同域） |
| 4 | ZH `Enshrouded 攻略 雾锁王国` | gl.ali213.net〔非·综合〕· wikily.gg/zh-tw〔厚·同站〕· 163.com ×3〔非·号文章〕· gamewith.ai/enshrouded/zh-hant〔非·EN 不计，见注〕· ntgame.com ×2〔非·单站专题〕· 163.com | 0（中文不计分） |
| 5 | ZH `Enshrouded wiki 雾锁王国 wiki` | zh.wikipedia ×2〔非〕· wikily.gg ×4〔厚·同站〕· enshrouded.com/zh-hant/faq〔官方站，非攻略〕· gamerch.com/enshrouded〔JA，不计〕· jpngamerswiki.com〔JA，不计〕· 163.com · pindrop.gg〔同站〕 | 0（中文/日文不计分） |
| 6 | JA `Enshrouded 攻略` | news.17173.com〔非〕· 9game.cn ×2〔非〕· mobalytics.gg〔非〕· gamerant.com〔薄〕· playground.ru ×3〔非〕· eurogamer.de〔非〕 | 0（日文零本作专站） |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 / 证据 | 计分 |
|---|:--:|---|---|
| `enshrouded.wiki.gg` | **200** | 官方社区 wiki，≈3,600–3,700 篇；有 fr/de 等本地化 | **厚 T=1** |
| `enshroudedwiki.wiki` | **200** | 44+ 内链；`/guides` 12 篇 + `/bosses` 6 篇 + `/items` + `/tools`；de/es/fr 三语；sitemap lastmod **2026-10-29** | **厚 T=1** |
| `pindrop.gg/enshrouded` | **200** | 交互地图 22,879 markers + 技能树 + builds + 武器/护甲/Boss 目录 | **厚 T=1** |
| `wikily.gg/enshrouded` | **200** | 多语（en/zh-cn/zh-tw）技能树模拟器 + 状态效果 + 交互地图 | **厚 T=1** |
| `guildorder.com/games/enshrouded/wiki` | **200** | 18 篇，单人/服务器向 | **薄 t=0.5** |
| `enshroudedwiki.com` | **200** | 跳 `enshrouded-wiki.netlify.app`，es/en 双语；sitemap 11,316 URL（含分页） | **薄 t=0.5**（分页噪音大，保守计薄） |
| `enshrouded.wiki` / `enshrouded.guide` / `enshrouded.game` | **NXDOMAIN** | — | 不计 |
| `enshrouded.com` | 307 | 官方站跳转，非攻略 | 不计 |

`P = 4 + 0.5×2 = 5.0` → **≥3 → 竞争 0 → 硬放弃**（连宽松读法 `P≥3` 都远超线）。
**关键事实**：这是本轮唯一一个 SERP 直接返回多家厚站的候选——Enshrouded 是 2024-01 起 EA、2026-10-15 转 1.0 的老牌生存建造，**攻略生态早已成熟**（官方 wiki 3,600+ 篇 + 两个工具站 + 一个模板 `.wiki` 站），新站没有任何空位窗口。

**内容扩展 5**：武器/护甲/243 技能/技能树模拟/Boss（Fell Wispwyvern、Scavenger Matron 等）/工匠 NPC（铁匠 Oswald Anders、炼金 Balthazar、猎人 Athran、木匠 Cade、农夫 Emily、吟游诗人）/建造方块/生物群系（Springlands→Revelwood→Nomad Highlands→Kindlewastes→Albaneve Summits）/灵液井与雾根/雾区计时伤害/多人进度共享——≥5 类各 ≥5 条，来源见 wiki.gg + pindrop + GameRant 词条。

**生命周期 4**
- 发售 **2026-10-15（D+17）**，≤8 周档；
- **Trends 四项**（`{游戏} codes` + `{游戏} wiki`，US，28 天，日粒度）：
  - ① 曲线形状 **尖峰**（1.0 发售单峰：10-17 触顶 100，随后 76→68→56→46→40，10-24 反弹 64 后回落）
  - ② 28 天方向 **平**（近 14 天 37–64 横盘，最新 11-01 = 43，较峰值 −57%；窗口前段 10-01～10-16 无数据，无法算整窗涨跌）
  - ③ 对比基准词 `palworld wiki`（最新 23，近 7 天均值 16.7–23）→ Enshrouded wiki 约为基准的 **1.9 倍**
  - ④ 取不到的原因 **不适用（已取到）**；`Enshrouded codes` 几乎全 0（仅 10-20、10-24 各 5）——codes 词对本作无意义（官方明示无兑换码）
- 按「1.0 发售尖峰后回落并横盘」给 **4**（不判 5，因 28 天方向不是「涨」）。

**成本与回本**：域名 0 元（`*.vercel.app`）+ 托管 0 元（Vercel Hobby）；token 与人工 `[待确认]`（建站后回填台账，目标 ≤6 小时/站）；回本 PV = 总成本 ÷ (RPM/1000)，RPM **$1–5/千次**（第三方公开基准，2026-08 检索，非承诺），**组合口径**。

**结论**：需求 5 → 不否决；**竞争 0 ≤1 → 竞争硬否决** → **放弃**（总分 14 不适用）。
**放弃理由一句话**：官方 wiki 3,600+ 篇 + 两个工具站 + 两家 `.wiki` 站已把 codes/tier/build/boss 词占满，`P=5.0` 是硬放弃线的 1.7 倍。

---

### 3.2 #164 SULFUR — 19 分（可建）

**基本信息**

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 2124120 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=2124120)（2026-11-01 一手） |
| 发售 | **2026-10-28（1.0，D+4）** | appdetails 一手（`coming_soon=false`） |
| 评测 | **10,691 条，90% Very Positive**（EN 6,586 / 近 30 天 925 / 82%） | appdetails + 侦察轮 |
| 价格 | $29.99 | appdetails |
| 类型 | 现代复古风动作冒险 / Roguelite 射击，单机（Perfect Random） | 商店页 |

**硬门槛**：枪械改装（配件 / 油 / 卷轴三线）、烹饪配方、Boss（Saint Lucia 等）、区域（Caves / Town / Sewers / Hedge Maze / Castle / Forest / Desert）、状态效果（Oily 等）、教会商人 NPC（Ralphie / Telia / Arthur / Fex Shuen）、附魔、无尽模式 → **通过**。

**需求 5** — `keyword-results/sulfur.md`（+ harvest 撞名复核）

| 闸门 | 结果 |
|---|---|
| ① 有效词 | 原表 268；扣 Minecraft Sulfur 更新、化工报价（`sulfur price per ton`）、护肤/肠胃（`sulfur soap` / `sulfur burps`）后 **≈150 本作词** → 仍 ≥60 桶 ✅ |
| ② 页型覆盖 | ✅ Tier 16 / Best 13 / Boss 19 / Weapons 14 / Guide 14 / How-to 10 |
| ③ 第三方信号 | ✅ 10,691 条 90%（一手）+ **Trends「SULFUR wiki」连续 14 天上升** |

- 攻略型 **≈88/150 = 59%** ≥50% → 5 分成立；
- 双源 ✅（Suggest + Steam + Trends）；攻略型 ≥30%，不触发发售日陷阱；
- **注**：`sulfur` 是通用词（化学/护肤/Minecraft/Palworld），报告 268 条里约 44% 不是本作 → **建站写作时所有词 MUST 带 `game` 或 `sulfur game` 限定**，否则会写出化学内容。

**竞争 4** — `P = 1.0`（T=1, t=0）

| # | 查询（US） | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `SULFUR game wiki` | **sulfur.wiki.gg/wiki/SULFUR_Wiki/zh〔厚〕** · **sulfur.wiki.gg/wiki/Oily〔厚·同站〕** · sulfur.wiki.gg/Setting_and_World_Lore〔同站〕· indietechgames.neoscorp.jp ×2〔非·发行方页〕· techraptor.net/games/sulfur〔非·数据库〕· gamewith.jp/gamedb〔非·日文 DB〕· 18183.com〔非·中文〕· finalboss.io〔非·单篇〕· wiki.biligame.com/sulfur〔ZH 不计分〕 | **1 厚** |
| 2 | EN `SULFUR game guide` | sulfur.wiki.gg ×3〔厚·同站〕· techraptor〔非〕· 18183.com〔非〕· w.atwiki.jp/sulfurgame〔JA 不计〕· **finalboss.io/sulfur-how-to-survive-every-dungeon〔非·大站单篇〕** · **9to5gaming.com/sulfur-weapon-customization〔非·单篇〕** · nexusmods.com〔非〕 | 0 |
| 3 | EN `SULFUR codes` | itch.io 社区帖〔非〕· finalboss.io〔非〕· imfdb.org ×2〔非〕· fz.se〔非·瑞典语〕· pttweb.tw〔非·中文论坛〕· steamcommunity〔非〕· sohu〔非〕· reload-magazine〔非〕→ **无兑换码生态**（与报告「Codes 类 0 词」一致） | 0 |
| 4 | ZH `火湖 SULFUR 攻略` | 18183.com〔非·单站〕· bilibili ×3〔非·视频〕· 233leyuan〔非·下载站〕· wiki.biligame.com/sulfur/攻略/走进火湖〔ZH 不计分〕· white-night.club〔非·个人博客〕· sulfur.wiki.gg/zh〔厚·同站〕 | 0（中文不计分） |
| 5 | ZH `火湖 SULFUR wiki 灰机 bilibili` | bilibili 镜像 ×4〔非〕· sulfur.wiki.gg/zh〔厚·同站〕· gamesstarfield〔非〕· 18183〔非〕· sohu〔非〕· indie.live-expo〔非〕· youyinli〔非〕 | 0（中文不计分） |
| 6 | JA `サルファー SULFUR 攻略 wiki` | **w.atwiki.jp/sulfurgame** ×2〔JA 不计分·但内容厚：武器ビルド考察 + アイテム/食料〕· yoshitomiunity.com ×2〔非〕· finalboss.io〔非〕· 18183〔非〕· tyannnudalku ×2〔非〕· shiromino.com〔非〕 | 0（日文不计分） |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 / 证据 | 计分 |
|---|:--:|---|---|
| `sulfur.wiki.gg` | **200**（首测 429 限流，复测取到内容） | **官方社区 wiki，≈960 页**；页型含 items / status effects / characters / lore / locations；多语（`/zh`） | **厚 T=1** |
| `sulfur.wiki` / `sulfur.guide` / `sulfurwiki.com` / `sulfur.game` / `sulfurguide.com` | **NXDOMAIN** | — | 不计 |
| `sulfur.com` / `sulfur.gg` | 200 | 化学/环境相关，非游戏 | 不计 |

`P = 1.0` → 区间 (0,1] 与 (1,2] 的边界；按 2026-10-31 报告先例（#141 `P=1.5`→3、#159 `P=1.0`→4）取 **竞争 4**（1 家厚站，需差异化）。

**风险（必须写进建站指令）**
1. `sulfur.wiki.gg` 是**官方 wiki**（wiki.gg 平台），≈960 页、含中文首页——它缺的是 codes / 强度榜（本作无兑换码）、中文长尾（biligame 有但停在 EA 期）与 1.0 后的新内容；
2. 中文/日文侧已成熟（biligame wiki + atwiki + 5 个日文博客）→ **不给内容扩展 +1**（多语言机会已吃掉）；
3. 通用词污染：`sulfur` 无机化学词量级远大于游戏词，站名 MUST 为 `sulfurwiki`，title MUST 带 `SULFUR game`。

**内容扩展 5**（≥30 页，≥5 类各 ≥5 条）
- 武器类型 8+（手枪 / 冲锋枪 / 霰弹枪 / 步枪 / 狙击 / 弩 / 投掷 / 近战）× 油（Oils）+ 卷轴（Scrolls）+ 配件三层改装；
- Boss ≥6（Saint Lucia、Calamity、各区域 Boss）；区域 7（Caves / Town / Sewers / Hedge Maze / Castle / Desert / Forest）；
- 配方/食物 ≥10（wiki 有 recipes / food 分类）；状态效果 ≥8（Oily、Burning 等）；NPC/商人 ≥6（Ralphie / Telia / Arthur / Fex Shuen / Gravedigger / Rat Queen）；
- 来源：`sulfur.wiki.gg`（≈960 页）+ 官方 Steam 页 + finalboss.io 全流程 + 18183 中文图文 → 可核验。

**生命周期 5**
- 发售 **2026-10-28（D+4）**，≤8 周档；
- **Trends 四项**（US，28 天，日粒度）：
  - ① 曲线形状 **稳**（10-17 起 13→12→7→14→0→10→9→12→7→11→13→23→20→29→34，连续爬升，无尖峰回落）
  - ② 28 天方向 **涨**（近 7 天均值 19.6，最新 11-01 = 34，是窗口内最高点）
  - ③ 对比基准词 `palworld wiki`（最新 23，近 7 天均值 16.6–16.7）→ SULFUR wiki 已**高于**新游 wiki 上界基准
  - ④ 取不到的原因 **不适用（已取到）**；`SULFUR codes` 全 0（本作无兑换码，与词库 Codes 类 0 词一致）
- 10,691 条 90%（D+4 高基线）+ Trends 逆势上行 → **5**。

**成本与回本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方 2026-08，组合口径）。

**结论**：硬否决未命中（需求 5 / 竞争 4）→ **总分 19 ≥14 → 可建**。
**若建，页型分布（MECE，首批 6–8 页）**：武器改装（油/卷轴/配件）3 页 → 区域流程 2 页（Town+ Castle）→ Boss 1 页（Saint Lucia）→ 新手/FAQ 2 页；**不做 codes 页**（本作无兑换码，写了就是编造），改做「为什么 SULFUR 没有兑换码」的 FAQ 澄清页（有官方 Steam 页与 wiki 依据）。

---

### 3.3 #165 Warhammer 40,000: Boltgun 2 — 12 分（**需求硬否决 → 放弃**）

**基本信息**：Steam 3115160；发售 **2026-10-14（D+18）**；**977 条 95% Overwhelmingly Positive**；$24.99；单机复古 FPS（Auroch Digital / Big Fan Games）——全部一手 `appdetails`（2026-11-01）。

**硬门槛**：两个可玩角色（Malum Caedo / Nyra Veyrath）、33 个任务（每角色 23 个）、武器 ≥8、敌人/四神阵营、秘密与纯洁印章收集、机魂升级、4 档难度 → **通过**（内容可写）。

**需求 2**（`keyword-results/warhammer40kboltgun2.md`）
- 有效词 **24**（落 **20–24 桶 = 2**，刚过判定线）；
- 攻略型 = `walkthrough` 1 + `co op` 2 = **3/24 = 12.5% <30%** → 发售日陷阱封顶 3，但**封顶不抬分**，桶值仍 2；
- 22 条被归入 Weapons/Gear 的词实际是版本/平台/价格/评测词（release date、price、steam key、metacritic、switch 2、ps5…），按 §2.2「非攻略型 = Info/发售平台 + Other」应重分 → 攻略型占比更低；
- 锚定率 27.0%（<30%）→ 按 §四本应「放弃或换官方写法重采」，harvest 已用别名重采过，结论一致。

**竞争 3** — `P = 2.0`（T=1, t=2）

| # | 查询（US） | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Warhammer 40,000 Boltgun 2 wiki` | tech.yahoo.com〔非〕· en.wikipedia.org ×2〔非〕· dualshockers.com/tag〔非·tag 页〕· gameshub.com〔非〕· digitalfoundry.net〔非·数据库〕· gry-online.pl〔非〕· blog.de.playstation.com〔非·厂商博客〕· bigfangames.com〔官方发行，非攻略〕· gematsu.com〔非〕→ **无专属 wiki** | 0 |
| 2 | EN `Boltgun 2 guide walkthrough secrets` | **gamerant.com/boltgun-2-the-arkifane-emerges…〔薄·per-game hub〕** · gamerant.com/there-is-only-war…〔同站〕· gamer.org〔非·单篇〕· **intoindiegames.com** ×4（corrupt-core / ark-of-omen / fleet-rendezvous / …）〔薄·per-game walkthrough〕· wh40knews.com ×3〔中文，不计〕· tomshw.it〔非〕 | **2 薄** |
| 3 | EN `Boltgun 2 codes cheats` | cheatevolution.com〔非·作弊工具〕· **apocanow.es/fr/it/nl** ×5〔非·作弊页，意图错位〕· fearlessrevolution〔非·论坛〕· moggydaytrainer ×2〔非·trainer〕→ **无兑换码生态** | 0 |
| 4 | ZH `战锤40K 爆矢枪2 攻略` | 17173 ×2〔非〕· bilibili〔非·视频〕· 360game〔非〕· wh40knews〔非〕· steamxo〔非〕· crsky ×3〔非〕 | 0（中文不计分） |
| 5 | ZH `爆矢枪2 wiki 攻略 全收集` | 360game ×2〔非〕· 17173 ×3〔非〕· wh40knews〔非〕· 18183 ×2〔非〕→ **无中文 wiki** | 0（中文不计分） |
| 6 | JA `ボルトガン2 攻略` | noobfeed〔非·单篇〕· kosgames ×2〔非·韩/法〕· starburstmagazine〔非·评测〕· hardwareluxx.ru〔非〕· yahoo〔非〕· mkaugaming〔非〕· futwithapero〔非〕· ladecimaarte〔非〕· theaureview〔非〕→ **日文零攻略站** | 0（日文不计分） |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 / 证据 | 计分 |
|---|:--:|---|---|
| `boltgun2.wiki` | **200**（首次 `--resolve` 000，换 IP 复测 200） | sitemap **452 URL**，lastmod **2026-10-15**；多语（en/de/fr/…）；路径含 `/guide/*` | **厚 T=1** |
| `boltgun2.wiki.gg` | **401**（wiki.gg 未认领） | — | 不计 |
| `boltgun2.wiki` 之外的 `boltgun2.guide` / `boltgun2wiki.com` / `boltgun2.game` / `boltgun2.com` / `warhammerboltgun2.wiki` / `boltgun2guide.com` | **NXDOMAIN** | — | 不计 |

`P = 1 + 0.5×2 = 2.0` → 区间 (1,2] → 竞争 3（不影响结论，需求已否决）。

**内容扩展 3**：33 任务 × 秘密/纯洁印章、8+ 武器、2 角色技能、机魂升级、四神敌人——可写 12–19 页（每关收集品页是主力，但按页型 MECE 只能合并成几条主线）。
**生命周期 4**：D+18 ≤8 周，977 条 95%；Trends 四项 → ① **未见** ② **未见** ③ `palworld wiki` ④ **Not enough data（`Warhammer 40k Boltgun 2 wiki` 28 天全 0；`… codes` 仅 10-02 单点 100，其余全 0）**。

**成本与回本**：同上口径（0 / 0 / `[待确认]` / `[待确认]`；RPM $1–5，第三方 2026-08，组合口径）。

**结论**：**需求 2 ≤2 → 需求硬否决 → 放弃**（即使总分 12 也不适用）。
**放弃理由一句话**：24 词刚过判定线、攻略型仅 12.5%，且其中一半是「发售日/价格/平台」词；同时 `boltgun2.wiki` 已在发售次日铺到 452 URL，后面还有 GameRant + IntoIndieGames 的逐关收集品指南。

---

### 3.4 #169 Queen's Domain — 14 分（可建，**P 敏感区间，建议主 Agent 复核**）

**基本信息**

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 1799840 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=1799840)（2026-11-01 一手） |
| 发售 | **2026-10-30（D+2）** | appdetails 一手（`coming_soon=false`） |
| 评测 | **766 条，94% Very Positive**（侦察轮记 481，D+2 内已涨 285 条） | appdetails 一手 |
| 价格 | $16.99（原价 $19.99，-15%） | 商店页 |
| 类型 | 复古奇幻第一人称动作 RPG / 硬核战斗（Freshly Baked Games / Future Friends） | 商店页 |

**硬门槛**：**50+ 近战武器 + 20+ 投掷武器 + 100+ 敌人/Boss + 9 类状态效果 + 武器进化 + 8 区域 + 谜题系统 + 属性/等级/力量槽** → **通过**（来源：Xbox Wire 官方、TechRaptor、Destructoid 武器表、tposegaming Boss/谜题表）。

**需求 3** — `keyword-results/queensdomain.md` + 人工去污

| 闸门 | 结果 |
|---|---|
| ① 有效词 | 原表 40；剔 `crossword` / `crossword clue` / `beyond wonderland`（非本作）→ 37；**补回被脚本误判为「同名/系列混淆」的 5 条本作词**（`queens domain demo guide` / `demo all achievements` / `demo bestiary` / `demo length` / `demo achievement guide`——它们是本作无撇号变体）→ **41** |
| ② 页型覆盖 | ⚠️ 勉强：Weapons 2 / Guide 3 / How-to 8（谜题类）；**Codes 0 / Tier 0 / Boss 0 / Build 0 / Co-op 0** |
| ③ 第三方信号 | ✅ 766 条 94%（一手）；Trends 无序列 |

- 攻略型 **13/41 = 31.7%**；桶位 40–59 = 4 分档，但 4 分附加条件「攻略型 ≥40%」未达 → 落 §2.2 未定义区间；
- **取 3**（严格读法，与 2026-10-31 报告口径一致）；宽松读法（把 8 条谜题/how-to 全计入 + 视作 4 分档）→ **需求 4，总分 15**，结论都是可建，不影响分流；
- 61% 的搜索是 `release date` / `demo` / `ps5` / `steam` / `review` → 典型**发售日词为主**，与「攻略型 32%」自洽。

**竞争 3** — `P = 2.0`（T=1, t=2）

| # | 查询（US） | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Queen's Domain game wiki` | **techraptor.net/gaming/guides/queens-domain-guide-beginner-tips…〔薄〕** · techraptor…/isle-of-neasied-walkthrough〔同站〕· techraptor…/weapons-guide-locations-and-evolutions〔同站〕· destructoid.com/all-weapons…〔非〕· destructoid.com/all-status-effects…〔非〕· 80.lv〔非·新闻〕· **tposegaming.com/queens-domain-bosses-guide〔薄〕** · digitalfoundry.net〔非·数据库〕· 17173.com〔非〕· hopzone.eu〔非·转载〕→ **无 Fandom/专属 wiki** | **2 薄** |
| 2 | EN `Queen's Domain guide walkthrough` | techraptor ×4〔薄·同站〕· news.xbox.com〔非·官方 tips〕· 17173〔非〕· 9game〔非〕· **outputlag.com/guides/queens-domain-progression-route…〔薄〕** · destructoid〔非〕· windowsforum.com〔非〕· resetera.com〔非·论坛〕 | 1 薄（去重后仍 3 家） |
| 3 | EN `Queen's Domain codes` | **tposegaming.com/queens-domain-puzzle〔薄〕** · coop.fhyx.hk〔非·商城〕· bbs.3dmgame〔非〕· 52steamgame〔非·下载〕· fearlessrevolution〔非·作弊论坛〕· outputlag〔薄〕· cheats.co〔非·占位页〕· color-name-generator〔非·颜色名，意图错位〕· techraptor〔薄〕· u4get〔非〕→ **本作无兑换码**（词库 Codes 0 词一致） | 0 新增 |
| 4 | ZH `女王魔域 Queen's Domain 攻略` | techraptor ×3〔薄〕· 17173〔非·官方指南译文〕· 9game〔非〕· destructoid〔非〕· bilibili〔非·视频〕· outputlag〔薄〕· tposegaming ×2〔薄〕 | 0（中文不计分） |
| 5 | ZH `Queen's Domain 女王领地 wiki 攻略` | techraptor ×2〔薄〕· destructoid〔非〕· outputlag〔薄〕· 17173〔非〕· 9game〔非〕· tposegaming ×2〔薄〕· hopzone〔非〕→ **无中文 wiki** | 0（中文不计分） |
| 6 | JA `クイーンズドメイン 攻略` | 17173〔非〕· news.xbox〔非〕· 9game〔非〕· techraptor ×3〔薄〕· bilibili〔非〕· destructoid〔非〕· tposegaming〔薄〕· windowsforum〔非〕→ **日文零本作攻略**（多语言机会成立） | 0（日文不计分） |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 / 证据 | 计分 |
|---|:--:|---|---|
| `queens-domain.wiki` | **200** | 内链 27 → **≈20 内容页**，5 类（achievements 3 / bestiary 3 / guide 6 / release 4 / weapons 4）+ `/ja/` 日语版；**挂 Adsterra social bar（bauval.org）**——与本站同一套变现 | **厚 T=1**（≥20 页 + ≥3 类） |
| `queensdomain.wiki` | **200** | sitemap **15 URL**，lastmod **2026-11-01**；全部是 demo 向（demo-opening-route / demo-early-weapons / demo-shrine-key…）→ 只覆盖 1 类 | **薄 t=0.5** |
| `queensdomain.wiki.gg` | **401**（wiki.gg 未认领） | — | 不计 |
| `queensdomain.guide` / `queensdomainwiki.com` / `queensdomain.game` / `queensdomainguide.com` | **NXDOMAIN** | — | 不计 |
| `queensdomain.com` | 000（连接失败） | 无法确认内容 | 不计 |

`P = 1 + 0.5×2 = 2.0` → 区间 (1,2] → **竞争 3**。

**P 敏感区间（MUST 由主 Agent 复核）**
- 若把 `tposegaming.com`（2 篇：Boss + 谜题）与 `outputlag.com`（2 篇）也各计 0.5 → `T=1, t=4 → P=3.0` → **竞争 0 → 硬放弃**；
- 本轮不计它们的理由（沿用 2026-10-31 #141 先例「kosguides 3 篇 = 薄」的反面）：**<3 篇、且不成 hub**，按 §3.1「大站单篇」条按非专门处理；
- **P 落在 2.0–3.0 区间**，直接影响「可建 / 放弃」分流 → 按 `23-Profile` 异常处理「P 2.5–3 → 标需主管决策」的精神，标 **需主管决策**。

**内容扩展 4**（20–29 页）
- 武器 ≥50 近战 + 20 投掷（Destructoid 有全表）→ 武器页可拆 4–6 页（按区域/进化链）；
- Boss ≥10（Shrine Guardian、Dagoom the Sea King、Necronomicon、Daggum、3 名 Royal Guard…）→ 3–4 页；
- 谜题 ≥8（匕首开关、3 石像鬼、三叉戟钥匙、编号石像 3&7、旋转楼梯/Archives 钥匙、4 块三角石板…）→ 3–4 页；
- 区域 ≥8（Isle of Neasied、Crypt、Obmuer/Obelbiar Temple、Tower of Knowledge、Mausoleum…）→ 3–4 页；
- 状态效果 9、属性/力量槽系统、商店与 NPC（Umbada）、成就 → 4–5 页；
- **对手实证**：`queens-domain.wiki` 已用 ~20 页覆盖同一批页型 → 可写性有第三方证据；
- **多语言 +1 条件**：日文零本作攻略 → §2.4「中文/日文明显空缺 → 内容扩展 +1」。本轮**未加**，因中文侧已有 17173/9game 官方向指南 + bilibili 实况，属「部分空缺」而非明显空缺；主 Agent 若要给 +1（内容 5 → 总分 15）请在报告中留档。

**生命周期 4**
- 发售 **2026-10-30（D+2）**，≤8 周档；
- **Trends 四项**（US，28 天，日粒度）：
  - ① 曲线形状 **未见**
  - ② 28 天方向 **未见**
  - ③ 对比基准词 `palworld wiki`（同期最新 22–23，证明取数通道正常）
  - ④ 取不到的原因 **`Not enough data`**（`Queen's Domain codes` 与 `Queen's Domain wiki` 28 天全 0，词太新未达 Trends 报告阈值）
- 按 2026-10-30「取不到不封顶」可给 5，但 §2.5 的 5 分要求「Trends 上升或高位平稳」**无法验证** → 保守给 **4**（D+2 高基线：766 条 94%，D+2 内新增 285 条）。

**成本与回本**：域名 0 / 托管 0 / token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；RPM $1–5/千次（第三方 2026-08，组合口径）。

**结论**：硬否决未命中（需求 3 > 2；竞争 3 > 1）→ **总分 14 ≥14 → 可建**。
**若建，页型分布（MECE，首批 6–8 页）**：新手/力量槽战斗 1 → 武器进化 & 获取 2 → 谜题全解 2 → Boss 2（Shrine Guardian / Dagoom）→ 区域流程 1；**不做 codes 页**（无兑换码），改 FAQ 澄清。
**写作红线**：本作 D+2、hotfix 频繁（1.01.02 已修一处 Boss 触发），**所有数值与触发条件 MUST 标采集日 + 引 TechRaptor/Destructoid/Xbox Wire 一手**，不得照抄攻略站的推测段。

---

### 3.5 #172 Underkeep — 14 分（**需求硬否决 → 放弃**）

**基本信息**：Steam 2411200（`coming_soon=true`，**2026-11-05** 发售，D−4）；无评测；单机第一人称网格回合制地牢爬行（Rake in Grass，捷克）——`appdetails` 一手（2026-11-01）。

**需求复核（任务要求：先按有效词清单去污）**

| 类别 | 原表 | 本作实词 | 剔除项 |
|---|:--:|:--:|---|
| Tier List | 2 | 0 | `underkeep delve tier 8` / `underkeep tier 8` = **FFXIV 深层迷宫** |
| Boss/Characters | 6 | 2–4 | `ffxiv underkeep bosses` / `underkeep boss wow` / `underkeep delve boss` 均非本作 |
| Weapons/Gear | 2 | 0 | `underkeep armor ffxiv` / `underkeep gear ffxiv` |
| Guide/Beginner | 1 | 1 | — |
| Info/发售平台 | 13 | **13** | 全部本作（game ps5 / release date / steam / switch…） |
| Other | 29 | 6–10 | `underkeep chara/sans/undyne/frisk/undertale au`（Undertale 同人）、`underkeep ffxiv`、`underkeep map wow`、`underkeep dq6`、`underkeep meaning/definition`（词典意图） |
| **合计** | 53 | **20–24（贴线）** | 一半以上不是本作 |

- **判定：20–24 词 → 20–24 桶 = 需求 2**（若从严取 20 以下则直接淘汰，结论同为放弃）；
- 攻略型：Guide 1 + Boss 2–4 + 其余全为 Info/Other → **≤5/20 = ≤25% <30%** → 发售日陷阱封顶 3（不抬分）；
- **品牌撞名（加重项）**：同名三个实体 —— ① 本作（Rake in Grass，未发售）；② **Steam 5084990《Underkeep》**（LSH 工作室，已上线、有 Notoriety 更新、塔防向）；③ **FFXIV 7.2 副本 The Underkeep**（中/日文搜索被它完全占据，见 Q4/Q5）。→ 按 §四品牌污染规则，锚定率 53% 已是「可疑」档，去污后本作占比约 38%，属「污染」。

**竞争 4** — `P = 1.0`（T=1, t=0）

| # | 查询（US） | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Underkeep Rake in Grass wiki` | cs.wikipedia.org〔非〕· kotaku.com/games/underkeep〔非·数据库〕· imagotribe.eu〔非·博客〕· steamdb.info ×3〔非·数据库〕· ludenslog.com〔非〕· gamestar.de〔非〕· imago.cz〔非〕· cs.wikipedia history〔非〕→ **SERP 零专属攻略站** | 0 |
| 2 | EN `Underkeep game guide turn-based` | giantbomb.com〔非·试玩综述〕· thinkmay.net〔非〕· store.steampowered ×2〔非〕· gog.com〔非〕· pttgamer.com〔非·中文论坛〕· sbox.grimtech.co.uk〔非·同名 s&box 游戏〕· api.gog.com〔非〕· pttweb.tw〔非〕 | 0 |
| 3 | EN `Underkeep codes` | lantra.co.uk〔非·英国学徒标准 PDF，意图错位〕· writer13.neocities〔非〕· digilib.unismuhpalu〔非〕· idntimes.com〔非〕· steamcommunity 5084990 ×3〔**另一个 Underkeep**〕· dekudeals〔非〕· sorcerers.net〔非·论坛〕→ 无兑换码 | 0 |
| 4 | ZH `Underkeep 攻略 地牢 RPG` | store.steampowered 5084990〔非·**同名他作**〕· steamcommunity 5084990 ×3〔非〕· giantbomb〔非〕· ffxiv.consolegameswiki〔非·**FFXIV 副本**〕· gaugedb〔非〕· gog〔非〕· pttgamer〔非〕→ **中文零本作内容** | 0（中文不计分） |
| 5 | ZH `Underkeep wiki` | 同上（FFXIV 副本主导） | 0 |
| 6 | JA `Underkeep アンダーキープ 攻略` | ff14jikomanblog〔非·FFXIV〕· ffxiv.gamerescape〔非·FFXIV〕· nowff14.blogspot〔非·FFXIV〕· lodestone〔非〕· ffxiv.consolegameswiki ×3〔非·FFXIV〕· 55gamer〔非·FFXIV〕· jovixie〔非·FFXIV〕→ **日文完全被 FFXIV 占据** | 0（日文不计分） |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 / 证据 | 计分 |
|---|:--:|---|---|
| `underkeep.wiki` | **200** | 内链 33 → **≈25 内容页**，5 类（combat 4 / exploration 5 / guides 2 / party 5 / game-info 4）+ `/cs/` 捷克语版；sitemap 404 但导航完整 | **厚 T=1** |
| `underkeep.wiki.gg` | **401**（未认领） | — | 不计 |
| `underkeep.guide` / `underkeepwiki.com` / `underkeep.game` / `under-keep.wiki` / `underkeepguide.com` | **NXDOMAIN** | — | 不计 |
| `underkeep.com` | 000 | 无法确认 | 不计 |

`P = 1.0` → 按先例 → **竞争 4**（SERP `P=0`，探测 `P=1.0`；两个值都写在此，见 §3.3 规则）。

`**SERP P = 0` / 探测 `P = 1.0`** —— 未发售游戏在 SERP 上必然「看不到人」，正是 §3.3 补测要解决的场景；`underkeep.wiki` 在**发售前 4 天**已铺 25 页 ×5 类，说明空位窗口已关闭。

**内容扩展 4**：6 种族 × 4 职业（+2 计划中）、技能 active/passive/aura、4 人前后排站位、隐藏墙/按钮、自动地图标记、事件选择（class/race 判定）、可选 Boss、谜题 → 可写 20–29 页；来源：Steam 商店页 + 试玩评测（Giant Bomb / PTT 心得）+ `underkeep.wiki` 25 页实证。
**生命周期 4**：**2026-11-05 未发售**（D−4），按「未发售但有 demo」给 4；Trends 四项 → ① **未见** ② **未见** ③ `palworld wiki` ④ **`Not enough data`**（两个词 28 天全 0）。

**成本与回本**：同 §3.2 口径（0 / 0 / `[待确认]` / `[待确认]`；RPM $1–5，第三方 2026-08，组合口径）。

**结论**：**需求 2 ≤2 → 需求硬否决 → 放弃**（总分 14 不适用）。
**放弃理由一句话**：去污后仅 20–24 个本作词（占原表不到一半），攻略型 ≤25%；且「Underkeep」同时被一个已上线的同名塔防游戏和 FFXIV 副本占用，中/日文搜索 100% 被 FFXIV 吃掉，品牌不成立。
**复采条件**：发售 +7 天后（2026-11-12）若本作词 ≥30 且攻略型 ≥30%，可重开；否则不再复采。

---

## 四、方法与不可判定项（供主 Agent 复核）

1. **SERP 来源**：6 条固定查询用 WebSearch（US-only 检索引擎，返回排名链接列表，近似前 10）。**不是**原始 Google SERP HTML，域名顺序可能与 google.com 有出入 → 归类（厚/薄/非专门）以站点实际规模为准，已在域名实测里二次确认。
2. **DNS**：本机投毒，全部走 `dig @1.1.1.1` 取 IP + `curl --resolve` 直连。本轮实测到 2 次「裸超时/000 但实际存在」：`boltgun2.wiki`（换 IP 后 200）、`sulfur.wiki.gg`（首测 429，复测有内容）——**裸超时 MUST NOT 当成「没有竞争」**。
3. **Trends 方法（本轮新打通，建议写进 `23-Profile`）**：
   - `curl -c` 先请求 `trends.google.com/trends/explore?geo=US` 落 `NID` cookie；
   - 再 `GET /trends/api/explore?...req={comparisonItem:[{keyword,geo:US,time:"today 1-m"}]}` 取 `TIMESERIES` widget 的 `token`；
   - 再 `GET /trends/api/widgetdata/multiline?...&token=…` 取 `default.timelineData`；
   - 返回 `)]}'` 前缀需先剥离。**没有 cookie 时裸请求仍是 429**，这就是 10-30/10-31 两份报告「全未取」的原因。
   - **数据缺口**：本轮所有查询在 2026-10-01～10-16 一律返回 0（含基准词 `palworld wiki`），属 Trends 该窗口的数据缺失，**不是真的零搜索**；判涨跌只用 10-17 之后的连续段。
4. **未做**：未采词、未建站、未改 `CANDIDATE-POOL.md`（回填块见 `.agent/pool-backfill-2026-11-01-partA.md`）、未 commit。
5. **规则落点（本轮发现，建议主 Agent 决定是否写进 `22/23`）**：
   - §2.2 的分桶在「40–59 词但攻略型 32%」这类组合上没有定义（本轮 #169 命中），已按「严格读法取低一档 + 写出宽松读法分数」处理；
   - §3.2 六条查询在「同名他作占满 SERP」时（本轮 #172）会返回大量意图错位结果，规则未说明这种情形是否要额外扣分——本轮按「本作词去污后计需求、错位结果不计竞争」处理。


---

# 选词评分 — 2026-11-01（PART B：#173 / #177 / #178 / #182 评分 + 12 个需求门禁候选判定）

> 岗位：候选分析员（`docs/agents/22` / `23`）
> 规则：`docs/STRATEGY-选词与评分.md` §2（四维 0–5、§2.5.1 Trends 四项、§2.6 硬否决 + 总分分流）、§3.2 六条固定查询、§3.3 域名实测、§六 成本
> 输入：`.agent/harvest-summary-2026-11-01-round2.md`（#163–#183，21 候选）+ 各 `keyword-results/{slug}.md` 词库
> 范围：本文件只覆盖 **PART B**（#173 CRYMELIGHT / #177 Hull Rupture / #178 Safari-TV / #182 Food Devils 评分 +
> #166 #167 #168 #170 #171 #174 #175 #176 #179 #180 #181 #183 需求门禁判定）。#163/#164/#165/#169/#172 由 PART A 处理，本文件不评分。
> 竞争数据：本轮 **24 条 SERP**（4 候选 × 6 条固定查询，WebSearch，hl=en）+ **24 个域名探测**（`dig @1.1.1.1` 取 IP + `curl --resolve` 直连，绕开本机 DNS 投毒）+ 2 个站点的 sitemap / MediaWiki API 实测
> 一手复取：Steam `appdetails` 4/4（`curl --resolve store.steampowered.com:443:23.77.15.30`，2026-11-01）
> 未做：未采词（词库已在）、未改 `CANDIDATE-POOL.md`（交主 Agent 合并）、未建站、未改站点文件、未 commit/push
> **不可判定项**：Google Trends 4/4 未取到（`trends.google.com/trends/api/explore` 返回 **HTTP 429**，缺会话 cookie，读不到 `timelineData`）——按 §2.5.1 记「未见 + 原因」，不编造曲线

## 一、总分表

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 |
|:--:|---|:--:|:--:|:--:|:--:|:--:|---|
| 173 | CRYMELIGHT | **2** | 5 | 4 | 4 | **15** | ❌ 放弃（需求 ≤2 硬否决） |
| 177 | Hull Rupture | **2** | 4 | 4 | 4 | **14** | ❌ 放弃（需求 ≤2 硬否决） |
| 178 | Safari-TV | **—（门禁）** | (5) | (3) | (5) | **—** | ❌ 放弃（去污后 17 条 < 20） |
| 182 | Food Devils | **2** | 4 | 4 | 4 | **14** | ❌ 放弃（需求 ≤2 硬否决） |

**分流：可建 0 / 放弃 4。**

**这一轮的核心事实**：四个候选的竞争侧全部是空位（SERP 专门站 0，域名探测只碰到 2 家），内容与生命周期也不差；
**卡死它们的是同一个机制——有效词落在 20–24 桶 = 需求 2 = §2.6 硬否决**，而 20–24 桶没有「宽松读法」
（§2.6 表格原文「需求 ≤2 | 有效词 20–24（刚过判定线）」）。这与 2026-10-31 轮 #149 Airport Contraband（23 词）的处理完全一致。
换言之：**这批候选不是「抢不到」，是「搜索需求还没长出来」**——四款都未发售（11-03～11-09），Google Suggest 还没有攻略型长尾。

## 二、硬否决逐条（MUST 先过这一步）

| # | 游戏 | 需求侧事实（`{slug}.md`） | 竞争侧事实（域名实测优先） | 否决判定 |
|:--:|---|---|---|---|
| 173 | CRYMELIGHT | 有效词 **21** → 20–24 桶 = **2**；攻略型 **0/21 = 0%**（Info/发售平台 14 + Other 7）→ 封顶 3 亦不改变桶值 | `P=0`（SERP 六条 EN 零专门站；5 个候选域名全空/未认领） | **需求 veto** |
| 177 | Hull Rupture | 有效词 **23** → 20–24 桶 = **2**；攻略型 **1/23 = 4.3%**（仅 `hull rupture guide`）→ 封顶 3 亦不改变桶值 | `P=1.0`（`hullrupture.wiki` 21 URL / 4 类 / 10-30 更新 = 1 厚） | **需求 veto** |
| 178 | Safari-TV | 脚本 59 条，去污后 **严格 17 条**（`game*` / `safari-tv *` 系）／宽松 21 条（含 4 条 TV 频道歧义词）→ **<20 门禁淘汰**；即便按 21 条也落 20–24 桶 = 2 | `P=0`（SERP 六条零专门站，中/日文全错位；5 个候选域名全空，`safaritv.com` 是企业站 1 URL 不计） | **需求门禁** |
| 182 | Food Devils | 有效词 24 → 去污 2 条 Devils Lake ND = **22** → 20–24 桶 = **2**；攻略型 **1/22 = 4.5%**（仅 `food devils characters`） | `P=1.5`（`fooddevils.wiki` 80 URL×5 语言 = 厚；`fooddevils.wiki.gg` 官方 wiki 41 篇但最后编辑 2026-08-10 = 薄） | **需求 veto** |

### 需求分档口径（本轮统一执行，便于复核）

1. 先按去污后的有效词落桶（≥60=5 / 40–59=4 / 25–39=3 / **20–24=2**）；
2. 攻略型占比 <30% → 封顶 3（发售日陷阱）；单一来源（仅 Suggest）→ 再封顶 3；
3. **封顶只是上限，不抬高桶值**：桶值 2 的候选即便封顶 3，仍取 2 → 命中 §2.6「需求 ≤2 硬否决」，内容/生命周期不可补偿。

## 三、PART B1 — 四个候选逐条

### 3.1 #173 CRYMELIGHT — 15 分（放弃：需求 ≤2 硬否决）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 3891160 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=3891160) |
| 开发 / 发行 | FURYU（Winning Entertainment Group 开发）／亚洲区 Clouded Leopard Entertainment | appdetails + 官方站 |
| 发售 | **2026-11-04**（Steam）／11-05（日区、中文版），`coming_soon=true` | appdetails 一手 |
| 价格 | `[待确认]`（appdetails 未返回 `price_overview`；候选池旧记录「页标 Free」与 `is_free=false` 冲突，**以 appdetails 为准：非免费、未定价**） | appdetails 一手 |
| 类型 | Roguelike 动作（死后世界少女赎罪；扑克牌型技能构筑） | 商店页 |
| 热度 | Popular Upcoming **#29**（侦察轮一手） | 候选池 #173 行 |

**硬门槛**：6 名具名角色（Alice / Mary / Cheshire / Mad Hatter / March Hare / White Rabbit）、扑克技能卡与牌型、
忏悔系统与素材、武器/饰品永久强化、茶会 hub、Boss（Queen）、区域、成就（Exophase 有全成就表）→ **可写，通过**。

**需求 2** — `keyword-results/crymelight.md`
- 有效词 **21**（锚定率 19.4%，108 条去重里 87 条是 `crystal light` / `crimelight` / `crymachina` 近音回退）；
- 攻略型 **0/21 = 0%**（Codes 0 / Tier 0 / Best 0 / Boss 0 / Build 0 / How-to 0 / Guide 0 / Co-op 0）→ 封顶 3；
- 页型只有 1 类能落地（FAQ 平台/试玩/版本），**发售日陷阱形态**：14 条 Info/发售平台 + 7 条 Other；
- 单一来源（仅 Suggest）→ 再封顶 3。→ **取 2（20–24 桶）**。

**竞争 5** — `P = 0`

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `CRYMELIGHT wiki` | cl.trails-game.com（官方）· baike.baidu.com（百科）· nintendolife（DB）· gematsu（DB/新闻）· digitalfoundry（DB）· pushsquare（DB）· cs.furyu.jp（官方）· ja.namu.wiki（通用 wiki，非专门）· kotaku（DB） | **0** |
| 2 | EN `CRYMELIGHT guide` | baike · gamescom.global（活动页）· player.gg（聚合）· gematsu · dekudeals（比价）· lobbies.app（聚合）· nichegamer（预览）· waytoomany.games（预览）· noisypixel（新闻）· store.steampowered | 0 |
| 3 | EN `CRYMELIGHT codes` | SEAGM×3（CDK 商城）· plati.market · 10wan.fhyx（商城）· keysforgames×2（CDK）· falasstore · 4gamer（新闻）→ **全是充值码/激活码，意图错位** | 0 |
| 4 | ZH `CRYMELIGHT 攻略` | kamigame.jp（单篇试玩报告）· keylol（论坛）· gamerguru（单篇）· **al-gest.com/crymelight（日文专属攻略页）** · sounova（预览）· nintendo.com（官方）· infoseek（新闻）· 163（新闻） | 0（EN）；**JA 1 家** |
| 5 | ZH `CRYMELIGHT wiki 恸哭幽光` | baike · PS Store · cloudedleopardent（官方）· bilibili（视频）· 17173 / 163 / esportstw（新闻）→ **中文零 wiki** | 0 |
| 6 | JA `クライムライト 攻略` | **al-gest.com/crymelight** · kamigame（单篇）· exophase（成就站）· infoseek×2 · game-news.tokyo · gamespark · nintendo store · pixmofu · namu.wiki | 0（EN）；**JA 1 家** |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `crymelight.wiki` | NXDOMAIN | — | 不计 |
| `crymelight.wiki.gg` | **401** | 未认领（wiki.gg 空白态固定 5946 字节） | 不计（记录） |
| `crymelight.guide` / `crymelightwiki.com` / `crymelight.game` | NXDOMAIN | — | 不计 |
| `crymelight.com` | 302 → `domains.atom.com` | 域名停放 | 不计 |

`P = 0` → **竞争 5**。⚠️ 日文 `al-gest.com/crymelight` 是本作**唯一**一家专门攻略页（按 §2.3 中文/日文站不计入英文 P，
但记录：日文侧已有第 1 家，且 kamigame 已发试玩报告 → 日文不是空位，**内容扩展不加多语言分**）。

**内容扩展 4**（20–29 页，≥4 类）：6 具名角色 / 扑克技能卡与牌型 / 武器 / 饰品 / 忏悔素材 / Boss（Queen）/ 区域 / 成就 / 茶会 hub / 版本与平台。
来源：官方站（`cl.trails-game.com`）、gematsu、kamigame 试玩报告、Exophase 全成就表、namu.wiki。未发售 → 逐条数值不可核，按 4 不给 5。

**生命周期 4**：未发售、定档 **2026-11-04**（≤8 周）；愿望单数字无一手来源 `[待确认]`，只有 Popular Upcoming #29 → 未达「wishlist 强」的一手证据，按 4。
**Trends 四项记录**（查询词 `CRYMELIGHT codes` / `CRYMELIGHT wiki`，地区 US，窗口 28 天）：
① 曲线形状 `未见` ② 28 天方向 `未见` ③ 对比基准词 `palworld wiki` ④ 取不到原因 `未取（HTTP 429，缺会话 cookie，读不到 timelineData）`。

**成本与回本**：域名 0 元（`*.vercel.app`）+ 托管 0 元（Vercel Hobby）；token 与人工 `[待确认]`（建站后回填台账）；
回本 PV = 成本 ÷ (RPM/1000)，RPM **$1–5/千次**（第三方基准，2026-08，非承诺）；口径是**组合回本**，单站 PV 不构成回本结论。

**结论**：否决判定 **需求 2 ≤2 → 硬否决** → 总分分流不适用（15 分不翻案）→ **放弃**。
**复评触发**：发售 D+7（**2026-11-11**）用 `CRYMELIGHT tier list` / `CRYMELIGHT best build` / `CRYMELIGHT boss` 复采；
有效词 ≥25 且攻略型 ≥30% 才重新进评分。**在此之前不得因「P=0 空位」翻案**——这正是 19–22 分零流量站的结构。

---

### 3.2 #177 Hull Rupture — 14 分（放弃：需求 ≤2 硬否决）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 4358660（Demo 4809240） | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=4358660) |
| 开发 / 发行 | Konfa Games（Despot's Game / Despotism 3K）／ tinyBuild | appdetails + 媒体 |
| 发售 | **2026-11-04**，`coming_soon=true` | appdetails 一手 |
| 价格 | `[待确认]`（未定价） | appdetails 一手 |
| 类型 | 基地管理 + 塔防 + Roguelite（飞船 / 人类作为资源 / 20 波外星进攻） | 商店页 |
| 热度 | Popular Upcoming **#48**；Demo ~220 条 Very Positive（**搜索摘要口径，未一手复验 → `[待确认]`**） | 候选池 + SERP |

**硬门槛**：15 种建造方块、炮塔/陷阱/路障/杀伤区、3 舰船 × 6 模式 × 4 修饰、~15 类星系、20 波 + 终局 Boss、
模块/神器/随机事件、4 篇官方 Devlog 作为一手来源 → **可写，通过**。

**需求 2** — `keyword-results/hullrupture.md`
- 有效词 **23**（锚定率 35.4%；65 条去重里 41 条是 `hullbreaker`（LoL 装备 / WoWs 舰船）、船体工程术语）；
- 攻略型 **1/23 = 4.3%**（仅 `hull rupture guide`）→ 封顶 3；
- Info/发售平台 12 + Other 10；单一来源 → 再封顶 3。→ **取 2（20–24 桶）**。

**竞争 4** — `P = 1.0`（SERP P = 0，探测 P = 1.0）

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Hull Rupture wiki` | gematsu（DB）· gamewith.jp/gamedb（日文 DB）· store.steampowered/news（官方）· tuxdb（聚合）· kotaku（DB）· ign（DB）· mmo13.ru（俄聚合）· indie-games.eu · ppe.pl · whatalaunch | **0** |
| 2 | EN `Hull Rupture guide` | store.steampowered/news（官方 Devlog）· eagle.org PDF（船体工程，**错位**）· player.gg（聚合）· steamcommunity×2（官方 Devlog 转载）· gamingcypher（单篇预览）· gamebuff.cn（**AI 生成/作弊填充页，不计**）· bungie.net（错位）· store.steampowered（Demo 页）· playground.ru（新闻） | 0 |
| 3 | EN `Hull Rupture codes` | shipstructure.org / dtic.mil PDF×3（**HULL 水动力程序，错位**）· fearlessrevolution（Cheat Engine 请求，论坛）· dekudeals · shuri.gg · player.gg · playority · indie-games.eu → **无 codes 生态** | 0 |
| 4 | ZH `Hull Rupture 攻略` | store.steampowered/news×2（官方，繁中）· steamcommunity×2（官方 Devlog）· gamingcypher · gamebuff.cn/ja（垃圾页）· tuxdb · gamebuff.cn/ar · Demo 页 | 0 |
| 5 | ZH `Hull Rupture 攻略 wiki` | store.steampowered/news · steamcommunity/games/4358660（**官方 Devlog #4 中文版**）· steamcommunity×2 · tuxdb · gamebuff.cn · gamingcypher · gamerdam · player.gg · mmo13.ru | 0 |
| 6 | JA `ハルラプチャー 攻略` | kamigame.jp · gamewith.jp · gbf-wiki.com · gameranbu.jp · nicozon ×2 · 個人ブログ ×2 → **全部是《碧蓝幻想》「ダーク・ラプチャー」高难本，意图错位不计** | 0 |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `hullrupture.wiki` | **200** | sitemap **21 loc**：hub 3（shipbuilding/economy/defense）+ entity 5（module-slots/hull-blocks/bioreactor/info-mode/gun-turret）+ guide 6（getting-started/hull-construction/move-turrets/fix-production/get-module-kits/returning-demo）+ reference 3（ship-layout/demo-changes/post-battle-shop）；lastmod **2026-10-30** | **厚 T=1**（URL ≥20、≥3 类、4 周内更新） |
| `hullrupture.wiki.gg` | **401** | 未认领 | 不计（记录） |
| `hullrupture.guide` / `hullrupturewiki.com` / `hullrupture.game` | NXDOMAIN | — | 不计 |
| `hullrupture.com` | 000（连接失败，`[不可读]`） | — | 不计（记录） |

`P = 1.0`（(0,1] → 4 分）。**SERP P = 0，探测 P = 1.0**——第 5 次出现「SERP 完全不返回该站、域名实测才看到」的结构。

**内容扩展 4**（20–29 页，≥4 类）：建造方块 15 / 炮塔·陷阱·路障 / 舰船 3 / 模式 6 / 修饰 4 / 星系类型 ~15 / 20 波与 Boss / 模块与神器 / 经济与能源 / 难度解锁。
来源：Steam Devlog #1–#4、Demo 页、Gaming Cypher 预览。舰船 3、修饰 4 <5 → 不到 5 分线。

**生命周期 4**：未发售、定档 **2026-11-04**（≤8 周）；Demo 有量（三方口径）但无愿望单一手数字 → 按 4。
**Trends 四项记录**（`Hull Rupture codes` / `Hull Rupture wiki`，US，28 天）：
① `未见` ② `未见` ③ 基准词 `palworld wiki` ④ `未取（HTTP 429，缺 cookie）`。

**成本与回本**：同 §3.1 口径（0 / 0 / `[待确认]` / `[待确认]`；RPM $1–5，第三方 2026-08，组合回本）。

**结论**：**需求 2 ≤2 → 硬否决 → 放弃**（14 分不翻案）。
**复评触发**：发售 D+7（**2026-11-11**）用 `Hull Rupture turret` / `Hull Rupture modules` / `Hull Rupture wave` 复采；≥25 词且攻略型 ≥30% 再进评分。

---

### 3.3 #178 Safari-TV — 门禁淘汰（放弃）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 5118500 | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=5118500) |
| 开发 / 发行 | Mercy Games、stre1itzia ／ Blue Ocean Games | appdetails + 商店页 |
| 发售 | **2026-11-09 EA**（`coming_soon=true`），免费 Playtest 在跑 | appdetails 一手 |
| 价格 | `[待确认]`（未定价） | appdetails 一手 |
| 类型 | 1–4 人 Co-op 野生动物园经营 + 拍摄（物理卡车 / 走私 / Vlog 频道） | 商店页 |
| 热度 | **愿望单 10 万**（官方 Steam 公告标题 *100,000 WISHLISTS!!!*）；Popular Upcoming #50 | Steam 官方公告 + 候选池 |

**硬门槛**：卡车装配（物理件）、路线选择（安全 / 高危高收益）、走私品、Vlog 频道（播放量/订阅）、动物、游客需求、
车辆维修、基地升级 → **通过（边界）**：系统齐但**具名实体少**（无 wiki、无角色/物品表），逐页可核验性弱于同批其他候选。

**需求：门禁淘汰** — `keyword-results/safaritv.md`
- 脚本 59 条「有效词」，实际是**三股撞名混在一起**：马拉雅拉姆语电视台（`safari tv channel / schedule / show / sancharam / live`）、
  自然纪录片（`best safari tv shows of all time`）、Apple Safari 浏览器上 TV（`does safari work on apple tv` 等，已被脚本列入噪声）；
- 逐条复核本作词：`safari tv game*` 8 条 + `safari-tv *` 4 条 + `safari tv characters` / `is safari tv crossplay` / `safari tv game trailer` /
  `safari tv video game` / `safari tv steamdb` ≈ **严格 17 条**；把 4 条歧义（`safari tv price steam` / `safari tv ps5 game` /
  `safari tv wiki` / `safari tv guide`）都算上 = **21 条**；
- 攻略型：`is safari tv crossplay`（Co-op）+ `safari tv characters`（Boss-Characters）= **2 条，占比 9.5–11.8% <30%**；
- **判定**：严格读 17 <20 → **门禁淘汰**；宽松读 21 → 落 20–24 桶 = **需求 2 → 硬否决**。两种读法结论一致：**放弃**。

**竞争 5** — `P = 0`

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Safari-TV game wiki` | gamedata.wtf（数据站）· srec.ai（聚合）· store.steampowered/news（官方）· shuri.gg · download.com.vn（越南下载站）· apkpure（**另一款 4x4 Safari TV**，错位）· gamebrain（推荐聚合） | **0** |
| 2 | EN `Safari-TV game guide` | store.steampowered/news×2（官方 Playtest）· download.com.vn · itch.io（别作）· autom3u（IPTV 直播源）· apps.apple（别作）· trueachievements（别作）· safari-puzzle gitbook（别作）· strategywiki **1977 Gremlin 街机《Safari》**（错位）· manualzz（街机维修手册） | 0（大面积意图错位） |
| 3 | EN `Safari-TV game codes` | itch.io · srec.ai · gamedata.wtf · gbatemp（**宝可梦**金手指）· apkpure · steamcommunity（官方公告）· jeuxvideo×3（**宝可梦 Friend Safari** 好友码） | 0 |
| 4 | ZH `Safari-TV 游戏 攻略` | store.steampowered/news×2 · oppo 论坛（别作）· tieba（dohnadohna，别作）· download.com.vn · steamdata.ai · tieba · douyin · taptap（**Safari 2 TV**，别作）· 小红书（别作）→ **中文零覆盖** | 0 |
| 5 | ZH `Safari-TV 攻略 wiki` | php.cn（Safari 投屏教程）· douyin×3 · v2ex · screencommand · ima.qq → **全错位，中文零 wiki** | 0 |
| 6 | JA `サファリTV ゲーム 攻略` | logygames（Safari-Dual 桌游）· wikiwiki×3（别作）· wazap / pokemon.daihouko（**宝可梦サファリ**）· gamerch · g-takumi · nicozon → 日文零本作攻略 | 0 |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `safaritv.wiki` | NXDOMAIN | — | 不计 |
| `safaritv.wiki.gg` | **401** | 未认领 | 不计（记录） |
| `safaritv.guide` / `safaritvwiki.com` / `safaritv.game` | NXDOMAIN | — | 不计 |
| `safaritv.com` | **200** | sitemap **1 loc**（「An eCorp Venture」企业页） | 不计（非攻略站） |

`P = 0` → **竞争 5**。另记：游戏品牌 `Safari-TV` 与**马拉雅拉姆语电视台 `Safari TV` 完全同名**，
英文 SERP 被电视台/纪录片/街机完全占据 → 将来即便建站也要靠 `Safari-TV game` 长锚定，属结构性品牌污染。

**（参考分，不进总分）内容扩展 3**：卡车部件 / 路线与地图 / 走私品 / Vlog 与经济 / 动物 / 游客需求 / 升级 / FAQ ≈ 12–16 页，但具名实体少、来源仅商店页与 Playtest 公告。
**（参考分）生命周期 5**：未发售、定档 11-09（≤8 周）+ **官方公告愿望单 10 万**（一手）=「wishlist 强」。
**Trends 四项记录**（`Safari-TV codes` / `Safari-TV wiki`，US，28 天）：① `未见` ② `未见` ③ 基准词 `palworld wiki` ④ `未取（HTTP 429，缺 cookie）`。

**结论**：**需求门禁（严格 17 条；宽松 21 条也只能得需求 2）→ 放弃**。参考总分（若强行按 21 词记 2 分）= 2+5+3+5 = 15，
但按 §2.6 需求 ≤2 硬否决，同样不得翻案。
**复评触发**：EA 后 D+7（**2026-11-16**）用 `Safari-TV game truck` / `Safari-TV smuggling` / `Safari-TV vlog` 复采；
有效词 ≥25 且攻略型 ≥30% 再进评分。

---

### 3.4 #182 Food Devils — 14 分（放弃：需求 ≤2 硬否决）

**基本信息**（Steam `appdetails` 一手，2026-11-01）

| 项 | 值 | 来源 |
|---|---|---|
| Steam app | 2861730（Demo 4690190） | [`appdetails`](https://store.steampowered.com/api/appdetails?appids=2861730) |
| 开发 / 发行 | Studio Daimon（意大利，Path of the Midnight Sun 团队） | appdetails + 媒体 |
| 发售 | **2026-11-03**（`coming_soon=true`；部分媒体写 11-05 / 11-06 → **以 Steam 为准，11-03**） | appdetails 一手 |
| 价格 | `[待确认]`（未定价；媒体口径 ~$19.99） | appdetails 一手 |
| 类型 | 战术 RPG × Roguelite × 餐厅经营 × 恋爱（1 Devil + 最多 4 人类） | 商店页 |
| 热度 | Popular Upcoming **#60**；Demo 3–4 小时序章、Very Positive（**三方口径 `[待确认]`**） | 候选池 + SERP |

**硬门槛**：5 Food Devils（Poison / Vegan / Hunter / Fisher / Dessert）、4 人类职业（Warrior / Shielder / Mage / Healer）、
200+ 技能与酸甜咸「风味三角」、4 生物群系、9 个具名敌人（Basiliskew / Chawkoal / Cura / Daimons / Emberabbit / Raknabulb /
Scaramagus / Syndeer / Tomoilo / Tortlumber）、Devil Contracts、Calories & Hunger、Master Rule、餐厅与家具、恋爱线、成就
→ **可写，通过**（官方 wiki 41 篇也证明内容面成立）。

**需求 2** — `keyword-results/fooddevils.md`
- 脚本 24 条，去污 2 条（`food devils lake` / `food devils lake nd` = 北达科他 Devils Lake）→ **22 条**，落 20–24 桶 = **2**；
- 攻略型 **1/22 = 4.5%**（仅 `food devils characters`）→ 封顶 3；
- Info/发售平台 6 + Other 15；单一来源 → 再封顶 3。→ **取 2**。

**竞争 4** — `P = 1.5`（SERP P = 0，探测 P = 1.5）

| # | 查询 | 前 10 结果（域名 / 归类） | 专门站 |
|:--:|---|---|---|
| 1 | EN `Food Devils game wiki` | monstervine（新闻）· indiegametw（DB）· steamdb×2 · razer deals · es.kotaku（新闻）· polygon（访谈）· store.steampowered×3 | **0** |
| 2 | EN `Food Devils game guide` | nichegamer（预览）· retrocade（内容站单篇）· indiegametw · store.steampowered（Demo 页）×2 · thebigbois（预览）· razer · pixmofu（新闻） | 0 |
| 3 | EN `Food Devils game codes` | steamdb · tuxdb · playnomore · gamemad（新闻）· gamedata.wtf · appagg · store.steampowered → **无 codes 生态** | 0 |
| 4 | ZH `Food Devils 游戏 攻略` | nichegamer · **ali213 下载页（含机制说明，单篇）** · retrocade · store.steampowered（Demo）· store.steampowered/news（官方 changelog）· thebigbois · pixmofu · rogueliker（访谈）· wukeer（转载） | 0 |
| 5 | ZH `Food Devils 攻略 wiki` | caimogu（社区帖）· store.steampowered · steamcommunity（官方新闻）· gao7（新闻）· yahoo tech · auone（新闻）· foro3d×2 · upcominggames → **中文零 wiki** | 0 |
| 6 | JA `フードデビルズ 攻略` | news.yahoo.co.jp（ファミ通转）· monstervine · yahoo 检索页 · wikiwiki / atwiki / gamerch / steamcommunity（**全部别作**）→ 日文零本作攻略 | 0 |

**域名实测（§3.3，2026-11-01）**

| 域名 | HTTP | 规模 | 计分 |
|---|:--:|---|---|
| `fooddevils.wiki` | **200** | sitemap **80 loc = 16 页 × 5 语言**（en / de / es / ja / pt-br）；getting started 3、devils & contracts 2、recipes、demo & saves、release & platforms、topics 2 → ≥3 类 | **厚 T=1**（多语言模板站，与 10-29～10-31 连抓的 `.wiki` 站同一结构） |
| `fooddevils.wiki.gg` | **200** | MediaWiki **41 篇正文 / 683 页**（Adventurers / Biomes / Contracts / Devils / Enemies / Recipes / Skills / Status Effects / Flavor Triangle …）；最近编辑 **2026-08-10** | **薄 t=1**（>8 周未更新） |
| `fooddevils.guide` / `fooddevilswiki.com` / `fooddevils.game` | NXDOMAIN | — | 不计 |
| `fooddevils.com` | 000（连接失败，`[不可读]`） | — | 不计（记录） |

`P = 1 + 0.5 = 1.5` → (1,2] → **竞争 4**。**敏感性**：若把官方 wiki 判厚（41 篇、结构完整，但 12 周未更新）→ `P=2.0` → 竞争 3，
总分 13 —— 仍被需求否决，结论不变。**SERP P = 0 vs 探测 P = 1.5**，同 §3.2。

**内容扩展 4**（20–29 页，≥4 类）：5 Devils / 4 职业 / 4 群系 / 10 具名敌人 / 200+ 技能与风味三角 / 配方 / Contracts 与 Codex Clauses / Master Rule / Calories-Hunger / 餐厅与家具 / 恋爱线 / 成就。
来源：Steam 商店页 + Demo changelog、官方 wiki（41 篇）、Polygon 访谈、nichegamer 预览。

**生命周期 4**：未发售、定档 **2026-11-03**（≤8 周）；Demo 3–4h 有口碑但愿望单无一手数字 → 按 4。
**Trends 四项记录**（`Food Devils codes` / `Food Devils wiki`，US，28 天）：
① `未见` ② `未见` ③ 基准词 `palworld wiki` ④ `未取（HTTP 429，缺 cookie）`。

**成本与回本**：同 §3.1 口径（0 / 0 / `[待确认]` / `[待确认]`；RPM $1–5，第三方 2026-08，组合回本）。

**结论**：**需求 2 ≤2 → 硬否决 → 放弃**（14 分不翻案；官方 wiki 若判厚 → 13 分，同样放弃）。
**复评触发**：EA 后 D+7（**2026-11-10**）用 `Food Devils best build` / `Food Devils contracts` / `Food Devils recipes` / `Food Devils tier list` 复采；
有效词 ≥25 且攻略型 ≥30% 再进评分。

---

## 四、PART B2 — 12 个需求门禁候选（逐个一句）

| # | 游戏 | 复核后有效词 | 结论与复采条件 |
|:--:|---|---|---|
| 166 | CRACK | **约 9**（脚本 82，锚定率 75.2% 是假阳性） | `放弃`。`crack` 是高频通用词，82 条里绝大多数是 `crack chicken` / `crack price oil` / `crack cream` / `trivia crack` / `wikihow crack neck`，真本作只有 `crack game*` 系 9 条。**结构性撞名，不复采**。 |
| 167 | Groundwork Simulator | **18**（差 2） | `放弃`。10-22 EA 已发售，D+7 已过；可择日复采一次，锚定 `Groundwork Simulator gold` / `… mining`，≥20 再进评分。 |
| 168 | Brick by Brick | **13** | `放弃`。10-15 已发售，D+7 已过；副标题长且「brick by brick」是通用词组，复采价值低。 |
| 170 | Death at Fleming Manor | **11** | `放弃`。未发售（11-03）→ **release+7d = 2026-11-10 复采**。 |
| 171 | Message From Aliens | **约 12** | `放弃`。今日（11-01）发售；`message from aliens hoax` 系非游戏词分流 → **release+7d = 2026-11-08 复采**。 |
| 174 | Dominus Gladiatus | **19**（差 1） | `放弃`。未发售（11-05）→ **release+7d = 2026-11-12 复采**（最接近线，优先复采）。 |
| 175 | Dungeons & Dynasties | **15** | `放弃`。11-03 EA → **release+7d = 2026-11-10 复采**。 |
| 176 | Traffic Architect | **7** | `放弃`。11-03 发售 → D+7 = 2026-11-10 可复采，但交通细分品类盘小、「traffic architect」是通用短语，预期收益低。 |
| 179 | Elven Huntress: Sunveil | **5** | `放弃`。11-06 发售 → D+7 = 2026-11-13 可复采；副标题 `Sunveil` 零建议、主名撞「elven」通用词，复采价值低。 |
| 180 | Dungeonbound | **0** | `放弃`。**结构性撞名**：`Dungeonborne`（在运营搜刮游戏）+ `Dungeon Bound`（LitRPG 小说 1–7 部 / audiobook / characters wiki）。**不复采**。 |
| 181 | ZONE L.O.S.T. | **1**（`ZONE LOST` 探针 65 条去重仅 3 条可能指本作） | `放弃`。两种写法（带点 / 空格）都已试过，均远低于 20。**不复采**。 |
| 183 | SpellChain | **约 4** | `放弃`。13 条里只有 `spellchain` / `demo` / `game` / `steam` 4 条是本作，其余是 MTG / Monster Train / Shadowverse 的「spell chain」机制词。**结构性撞名，不复采**。 |

> 汇总：12 个全部 `放弃`；其中 **8 个留「发售后 D+7 复采」窗口**（167 / 168 已发售且 D+7 已过、可择日补采；170→11-10、171→11-08、174→11-12、175→11-10、176→11-10、179→11-13），
> **4 个不再复采**（166 / 180 / 181 / 183 结构性撞名）。复采门槛统一：有效词 ≥20（争取 ≥25）且攻略型 ≥30% 才重新进评分。

## 五、方法层结论与边界

1. **本轮 4 个「过了 20 词门」的候选全灭，且不是竞争的锅**：竞争 5 / 4 / 5 / 4（P = 0 / 1.0 / 0 / 1.5），内容 4 / 4 / 3 / 4，生命周期 4 / 4 / 5 / 4 ——
   四维里只有「需求」是 2。**20–24 词 = 需求 2 = 硬否决**是 §2.6（2026-10-28）写死的口径，20–24 桶**没有宽松读法**，
   与 10-31 轮 #149（23 词）处理一致。这是「新游发售前一周，攻略型长尾尚未形成」的典型形态，不是执行偏差。
2. **域名实测依旧是唯一可靠手段**：24 条 SERP 里，`hullrupture.wiki`（21 URL / 4 类 / 10-30 更新）与 `fooddevils.wiki`（80 URL × 5 语言）
   **一条都没进前 10**。若只看 SERP，两个候选都会拿到 P=0（竞争 5），实际是 4。这是 10-28 起连续第 5 次复现同一结构
   （`/hub|/guide|/entity|/reference` + 多语言 + 发售前 1–4 天铺满）。
3. **官方 wiki 的厚薄要用「最后编辑时间」判**：`fooddevils.wiki.gg` 有 41 篇正文、结构完整（Recipes/Contracts/Devils/Enemies/Skills/Flavor Triangle），
   但 MediaWiki `recentchanges` 显示最后编辑 **2026-08-10**（12 周前）→ 按 §2.3「>8 周未更新 = 薄」计。若不看时间只看篇数，会误判成 2 家厚站（P=2.0）。
4. **Wiki.gg 的 401 是「未认领」而不是「有站」**：`crymelight.wiki.gg` / `hullrupture.wiki.gg` / `safaritv.wiki.gg` 三个全部返回 401 + 5946 字节空白态，
   与 10-30 记录的 `undermire.wiki.gg` 401 同形 → 不计分。
5. **Safari-TV 是「去污判死」的样本**：脚本 59 条有效词，去污后严格 17 条，**马拉雅拉姆语电视台 + 自然纪录片 + Apple Safari** 三股撞名占了 42 条。
   这类「品牌 = 现成媒体名」的候选，脚本锚定率 49.6% 完全不可信，必须人工逐条看实体。同理 #166 CRACK、#183 SpellChain、#180 Dungeonbound。
6. **Trends 4/4 不可判定**：`trends.google.com/trends/api/explore` 返回 HTTP 429（缺 cookie），四项字段按「未见 + 原因」记录，未编造曲线。
   四款都未发售（11-03～11-09），Trends 在此阶段本就不该有 `{game} codes` / `{game} wiki` 的序列。
7. **成本口径不变**：域名/托管 0 元（`*.vercel.app` + Vercel Hobby），token 与人工建站后回填台账；回本按组合口径、RPM $1–5/千次
   （第三方基准，2026-08，非承诺），单站 PV 不构成回本结论。
8. **给主 Agent 的边界提示（不是边界分，是批量风险）**：本轮 4 个全灭 + PART A 的 5 个，若 PART A 也没有 ≥25 词的候选，
   当日建站量会是 0。这不是漏跑，是这一批候选（Popular Upcoming 榜 29–60 名、发售前 2–8 天）**需求侧整体没起来**。
   建议把复采窗口集中到 **11-08～11-13**（5 个候选的 release+7d 落在这一周），届时一批重跑比现在逐个补分更省。
