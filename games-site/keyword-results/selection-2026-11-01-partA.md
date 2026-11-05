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

> ⚠️ **2026-11-06 复验：已放弃，本节结论作废，保留作历史记录。**
> 重跑固定 6 条查询后 `P = 4.5`（`queens-domain.wiki` 实测 54 URL / 21 个英文内容页 × 5 类 / lastmod 11-05 → 厚 T=1；`tposegaming.com` 扩到 10 篇 + 专属 hub → 厚 T=1；薄站 5 个 → `2 + 2.5`）。
> 即便完全不认 tposegaming，`P = 1 + 2.5 = 3.5` 仍 ≥ 3.0，**按 `P ≥ 3` 硬否决**，结论对口径不敏感。
> 本节原「P 敏感区间 2.0–3.0」在 6 天内被竞争者填满并越过 —— 注意这是**窗口期判断失效**，不是当时算错。
> 另修正本节一处事实错误：本作**有** Witch's Grimoire 铭文输入码（BIOGENESIS / SHIBARI / ZERK 等，Destructoid 有 codes 专文），
> 原文「无兑换码 / 不做 codes 页」不成立；若将来重开 MUST NOT 加 `--no-codes`。
> 池内 #169 结论已同步改为「放弃」。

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
**若建，页型分布（MECE，首批 6–8 页）**：新手/力量槽战斗 1 → 武器进化 & 获取 2 → 谜题全解 2 → Boss 2（Shrine Guardian / Dagoom）→ 区域流程 1；~~**不做 codes 页**（无兑换码）~~ **← 2026-11-06 更正：本作有 Witch's Grimoire 铭文输入码，应做 codes 页；此处「无兑换码」为事实错误**，改 FAQ 澄清。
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
