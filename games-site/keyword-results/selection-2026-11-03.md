# 选词分析报告 — 2026-11-03

> 岗位：候选分析员（`docs/agents/22` / `23`）兼关键词研究员（`docs/agents/13` / `14`）
> 规则：`docs/STRATEGY-选词与评分.md`（§2.2 需求 / §2.3 竞争 `P = T + 0.5t` / §2.4 内容扩展 / §2.5 生命周期 + §2.5.1 Trends 四项 / §2.6 先硬否决再总分 / §3.2 六条固定查询 / §3.3 域名实测 / §6 成本）
> 范围：`CANDIDATE-POOL.md` 中 `待分析` 的 **#197–#211（15 个）**，全部采词、全部 6 条 SERP、全部域名探测，无跳过
> 数据日期：2026-11-03（材料版本：21:00 轮）
> SERP 原始 URL 证据：`keyword-results/selection-2026-11-03-serp-urls.md`（#198–#211 逐查询前 10 域名 + URL；#197 由本岗 WebSearch 直接执行）

## 一、方法与数据源

| 数据 | 来源 | 取法 |
|---|---|---|
| 发售日 / 价格 / 标签 / `coming_soon` | Steam `appdetails`（一手） | 本机 DNS 污染 `store.steampowered.com`，`dig @1.1.1.1` 取真实 IP + `curl --resolve` 直连；15/15 取到 |
| 评测数 / 好评率 | Steam 商店页 `All Reviews`（English 口径，侦察轮一手） | #197 29,552 / 95%；#198 2,859 / 82%；其余未发售为 0 |
| 关键词 | `node scripts/harvest-keywords.mjs --game "<官方写法>" --slug <slug> --genre <genre> --write` | **15/15 成功，失败 0**；`hl=en&gl=us`、锚定词带空格、裸词优先；报告 `keyword-results/{slug}.md` |
| SERP | 6 条固定查询（EN wiki / EN guide / EN codes / ZH 攻略 / ZH wiki 中文 / JA 攻略 ゲーム） | #197 本岗 WebSearch；#198–#211 三个并行检索子 Agent，逐条返回前 10 域名 + URL |
| 域名探测 | `dig @1.1.1.1` + `curl --resolve` + `sitemap.xml` 数 `<loc>` + 标题/lastmod | 每候选 7 个域名（`{slug}.wiki` / `.wiki.gg` / `{slug}guide.com` / `{slug}wiki.com` / `.guide` / `.game` / `{slug}game.com`） |
| Trends | `trends.google.com/trends/api/explore`（US / 28 天） | **30/30 查询全部 HTTP 429**（见 §四） |
| 成本 | RPM $1–5 / 千次浏览（第三方基准，检索日期 2026-08，组合口径） | 回本 PV = 成本 ÷ (RPM/1000)；域名与托管当前均为 0 |

**关键事实：15 个候选里 2 个已发售（#197 D+75、#198 D+19），13 个未发售。** #202 / #207 / #208 / #211 的 Steam 页定档 2026-11-03，但抓取时仍 `coming_soon=true`，按未发售处理。愿望单数字全部不可判定（Steam 不公开，本轮无可信三方估算）。

## 二、结论总表

| # | 游戏 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 结论 |
|---|---|:--:|:--:|:--:|:--:|:--:|---|
| 197 | How to Fish | 5 | 0 | 5 | 4 | 14 | ❌ 硬否决（竞争 ≤1，P≥4.5，7 家专门站） |
| 198 | Scam With Your Friends | 3 | 3 | 3 | 4 | 13 | ❌ 放弃（总分 <14；低优先例外需需求 ≥4，不满足） |
| 199 | **Spirit Crossing** | **3** | **2** | **5** | **4** | **14** | ✅ **可建（压线，需差异化）** |
| 200 | **Airframe Ultra** | **3** | **4** | **4** | **4** | **15** | ✅ **可建** |
| 201 | **Main Sequence** | **3** | **4** | **5** | **4** | **16** | ✅ **可建（本批最高分）** |
| 202 | Astra Bestiary | — | — | — | — | — | ❌ 需求门禁（有效词 8） |
| 203 | Mortuus | 3 | 3 | 4 | 3 | 13 | ❌ 放弃（总分 <14；需求 3 <4） |
| 204 | DERELIKT | — | — | — | — | — | ❌ 需求门禁（有效词 15） |
| 205 | Echo Mates | — | — | — | — | — | ❌ 需求门禁（有效词 16） |
| 206 | Metro Anomaly | 3 | 5 | 1 | 4 | 13 | ❌ 放弃（总分 <14） |
| 207 | Backdraft | 0 | 5 | 3 | 4 | 12 | ❌ 需求门禁（118 条去污后 ≈10，撞名严重） |
| 208 | Undead Development 2 | — | — | — | — | — | ❌ 需求门禁（有效词 5） |
| 209 | Psycho-Sleuth | — | — | — | — | — | ❌ 需求门禁（有效词 14） |
| 210 | Carry On Together | — | — | — | — | — | ❌ 需求门禁（有效词 18） |
| 211 | Hivetide | — | — | — | — | — | ❌ 需求门禁（有效词 0） |

**可建 3 个：Main Sequence（16）/ Airframe Ultra（15）/ Spirit Crossing（14）。**
硬否决 1 个（#197 竞争）、需求门禁 8 个（#202/#204/#205/#207/#208/#209/#210/#211）、总分不足 3 个（#198/#203/#206）。

**排队建议（按发售窗口优先，不只看分数）**：

| 顺序 | 候选 | 分 | 发售 | 理由 |
|:--:|---|:--:|---|---|
| 1 | **Airframe Ultra** | 15 | 2026-11-05（D-2） | 窗口最近；只有一家 9/9 后停更的薄站，首发周是抢词唯一窗口 |
| 2 | **Main Sequence** | 16 | 2026-11-12 EA（D-9） | 分数最高、内容最厚；但品牌词撞天文学，全站标题必须带 `game` / `factory` 限定 |
| 3 | **Spirit Crossing** | 14 | 2026-11-16（D-13） | 压线；已 2 家厚站，必须走「中/日文 + 任务/合成」差异化，不做泛泛 beginner guide |

## 三、逐候选

### 3.1 #197 How to Fish — ❌ 竞争硬否决

**基本信息**：`appid 4001890`，已发售 2026-08-20（D+75）；$7.99；29,552 条 / 95% Overwhelmingly Positive（English 口径）；1–4 人在线 Co-op；Action / Casual / Indie / Simulation；Dazed Games。

**硬门槛**：49 种生物（38 普通 + 11 Boss/小 Boss）、5 岛、6 档鱼饵 + Boss 专属饵、28 成就、武器/烹饪/轮盘/皮肤变体 —— 可写性满足。

**需求 5**：有效词 **215**（原始 271 / 去重 267 / 噪声率 19.5% / 品牌锚定率 80.5%，`howtofish.md`）。去污后仍 ≈170 条属于本作：
- 剔除 ≈40 条泛钓鱼/别的游戏：`how to fish in minecraft / terraria / stardew valley / palworld / valheim / sea of stars / bdo`、`how to fish for beginners …`、`how to fish price in india / rm` 等；
- 本作专属词里攻略型（boss / wiki / guide / walkthrough / mods / multiplayer / solo / update / achievements / speedrun）≈120，占比 ≈70% ≥50%；
- ≥60 且攻略型 ≥50% → **5**。第二来源：Steam 29,552 条评测，不是单源，不触发单源封顶。
> 风险：`how to fish` 是通用短语，所有页面标题/正文必须带 `Dazed Games` 或 `game` 限定，否则意图会跑偏。

**竞争 0（P≥4.5）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `"How to Fish" Dazed Games wiki` | gamerant.com / game8.co ×2 / in.ign.com / dexerto.com / nerdschalk.com ×2 / indiebunny.com / destructoid.com ×2 | Game8 + Dexerto 均为**专门攻略 hub**；多家大站单篇 |
| 2 | `"How to Fish" Dazed Games guide` | gamerant.com / game8.co ×3 / destructoid.com / indiebunny.com / nerdschalk.com ×2 / miniplay.com / dexerto.com | 同上 |
| 3 | `"How to Fish" Dazed Games codes` | howtofishgame.app / howtofishwiki.cc ×2 / megagames.com / 3g.ali213.net / kosguides.com / destructoid.com / rutab.net / fearlessrevolution.com | **howtofishwiki.cc 有专门 codes 页（含 zh-TW）** |
| 4 | `How to Fish 游戏 攻略` | mobalytics.gg ×3 / destructoid.com ×3 / game8.co ×2 / gameshub.com / ludens.com.tw | Mobalytics 专门 guide base |
| 5 | `How to Fish wiki 中文 游戏` | howtofish-wiki.com ×2 / ludens.com.tw / m.18183.com / games.gg ×2 / howtofishwiki.cc ×3 / indiebunny.com | **中文专门站已有 2 家**（howtofish-wiki.com、howtofishwiki.cc） |
| 6 | `How to Fish 攻略 ゲーム` | mobalytics.gg ×2 / destructoid.com ×3 / vkplay.ru / game8.co ×3 / playground.ru | 日文侧只有大站单篇，无专门站 |

**域名探测（§3.3 强制）**：

| 域名 | HTTP | URL 数 | 分类/语言 | lastmod | 判定 |
|---|---:|---:|---|---|---|
| `howtofish.wiki` | 200 | **25** | guides / beginner / progression / multiplayer / controls 等 | 抓取时未给 | **厚（T）** |
| `howtofishgame.com` | 200 | **66** | bosses / weapons / walkthrough / achievements / bait / calculator 等 | 抓取时未给 | **厚（T）** |
| `howtofishwiki.com` | 200 | 15 | guide / island-progression / bosses / achievements / co-op / platforms | 抓取时未给 | 薄（t） |
| `howtofish.guide` | 200 | 1 | 单页 | 抓取时未给 | 薄（t） |
| `howtofishwiki.cc` | SERP 可见 | — | codes / tutorial / economy / bosses，含 zh-TW | 1.0.12 更新 | **厚（T）** |
| `howtofish-wiki.com` | SERP 可见 | — | 中文全流程 / 成就（2 类） | 抓取时未给 | 薄（t） |
| `howtofishgame.app` | SERP 可见 | — | codes 专题（1 类） | 抓取时未给 | 薄（t） |
| `howtofish.wiki.gg` | 403 | — | — | — | 未认领，不计 |
| `howtofish.game` | NXDOMAIN | — | — | — | 不计 |
| `howtofishguide.com` | 000（连接失败） | — | — | — | 不计 |

`T=3`（`howtofish.wiki` / `howtofishgame.com` / `howtofishwiki.cc`）、`t=4` → **P=5.0 ≥ 3 → 竞争 0 → 硬否决**。这是本批唯一一个「需求 5 + 内容 5」但被竞争直接淘汰的候选：发售 75 天，专门站已铺满英文/中文/代码页。

**内容 5**：49 生物 × 5 岛 × 6 鱼饵 + Boss 饵 + 28 成就 + 武器/经济/轮盘 + Drip 变体，≥30 页、≥5 类可核验（Game8 分类 + `howtofishgame.com` sitemap + Steam 商店页）。

**生命周期 4（Trends 四项同段）**：发售 75 天 = 8–16 周档 → 4。① 曲线形状 **未见**；② 28 天方向 **未见**；③ 对比基准词 `minecraft codes`（codes 查询）/ `palworld wiki`（wiki 查询）；④ 取不到原因 **429 限流**（本机 30/30 查询均 429）。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 5 / 竞争 0 / 内容 5 / 生命周期 4 = 14 → 硬否决（竞争 ≤1）→ 放弃。** 不看总分。复采条件：不设（7 家专门站已覆盖英文/中文/codes，结构性不利）。

---

### 3.2 #198 Scam With Your Friends — ❌ 总分不足

**基本信息**：`appid 4954910`，已发售 2026-10-15（D+19，EA）；$9.99；2,859 条 / 82% Very Positive（English 口径）；1–4 人在线 Co-op；JakeHub / Metater。

**硬门槛**：呼叫中心模拟；客户人格、任务类型、升级、老板检查、团队协作、故障/修复、平台信息 —— 可写，但机制深度有限。

**需求 3**：有效词 **64**（原始 139 / 去重 111 / 噪声率 42.3% / 品牌锚定率 57.7%，`scamwithyourfriends.md`）。
- 攻略型仅 ≈9/64 = **14% < 30%** → 发售日陷阱，**封顶 3**；
- 大量词是 `price / steam key / ps5 / xbox / demo / release date`（`code` 系列是 Steam key，不是兑换码，不能做 codes 页）；
- 单源 Suggest → 双源规则同样封顶 3。

**竞争 3（P=2.0）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Scam With Your Friends wiki` | newgame.co.jp / vgtimes.com / yourtier.com / dq7reimagined.com / glintgames.com / scamwithfriends.com / scamwithyourfriends.net / gamingroute.com | vgtimes 多篇指南；两家 `scamwith*` 专门站 |
| 2 | `Scam With Your Friends guide` | vgtimes.com ×3 / playground.ru / newgame.co.jp / yourtier.com / opengame.app / gamingroute.com / dq7reimagined.com / gamerblurb.com | vgtimes 5 篇以上指南 |
| 3 | `Scam With Your Friends codes` | scamwithyourfriends.net / plitch.com / dq7reimagined.com / xmodhub.com / roburo.jp / newgame.co.jp | 无真正 codes（游戏无兑换码） |
| 4 | `Scam With Your Friends 攻略` | vgtimes.com / yourtier.com / gamingroute.com / newgame.co.jp / dq7reimagined.com / gamerblurb.com / glintgames.com | 英文内容被中文查询召回 |
| 5 | `Scam With Your Friends wiki 中文` | zh.vgtimes.com / 52steamgame.com / cr173.com / tasarot.com / denderagames.com / 4gamers.com.tw / kotoo.com / steamsonar.gg | 无中文专门站 |
| 6 | `Scam With Your Friends 攻略 ゲーム` | vgtimes.com / fr.vgtimes.com / yourtier.com / newgame.co.jp / dq7reimagined.com / gamingroute.com / glintgames.com | 无日文专门站 |

**域名探测**：

| 域名 | HTTP | URL 数 | 分类 | 判定 |
|---|---:|---:|---|---|
| `scamwithyourfriendsguide.com` | 200 | **24** | co-op / guides / fixes | **厚（T=1）** |
| `scamwithyourfriendsgame.com` | 200 | 5 | 在线试玩导流 | 薄（t） |
| `scamwithyourfriends.wiki` | 200 | 1 | 单页 wiki | 薄（t） |
| `scamwithyourfriends.wiki.gg` | 403 | — | — | 未认领 |
| 其余 4 个候选域名 | NXDOMAIN | — | — | 不计 |

`T=1`、`t=2` → **P = 2.0 → 竞争 3**（1 家厚站 + 2 家薄站）。

**内容 3**：客户人格 / 任务类型 / 升级树 / 老板检查 / 多人协作 / 故障修复 / 平台与配置 → 12–19 页、≥3 类；深度不足以撑 20+ 页。

**生命周期 4（Trends 四项同段）**：D+19 ≤8 周，但无 Trends → 不能给 5。① **未见**；② **未见**；③ `palworld wiki`（wiki）/ `minecraft codes`（codes）；④ **429 限流**。

**成本**：同上；回本 PV = 成本 ÷ (RPM/1000)，金额待成本入账。

**结论：需求 3 / 竞争 3 / 内容 3 / 生命周期 4 = 13 → 无硬否决 → 总分 <14 → 放弃。** 低优先例外要求 `需求≥4 且 竞争≥3`，本作需求 3，不满足。

---

### 3.3 #199 Spirit Crossing — ✅ 可建（压线，需差异化）

**基本信息**：`appid 2321960`，未发售，定档 2026-11-16（D-13）；Popular Upcoming 第 80 位；Spry Fox（《Cozy Grove》团队）；萌系云海生活模拟 MMO；价格 `[待确认]`。搜索词中出现 `spirit crossing netflix` 系列，但 Netflix 发行关系未在 Steam 页核实。

**硬门槛**：任务 / 合成 / 精灵 / 角色定制 / 家园 / 钓鱼 / 货币 / 收藏 / 社交 —— 可写性满足。

**需求 3（保守；宽松为 4）**：有效词 **76**（原始 177 / 去重 122 / 噪声率 37.7% / 品牌锚定率 62.3%，`spiritcrossing.md`）。
- 剔除 ≈14 条同名小说污染（`book / novel / goodreads / amazon / ebook / summary / synopsis / series / publication date / large print`，William Kent Krueger 的 *Spirit Crossing*）→ **≈62 条本作词**；
- 攻略型 ≈23/62 = **37%**，落在文档明确标注的「有效词 ≥60 且攻略型 30–50%」缺口：
  - **取 3 = 总分 14（可建）**；
  - **取 4 = 总分 15（可建）**。
  两种读法结论一致，本表取保守值 3，主 Agent 可按 15 分排序。
- 单源 Suggest → 双源规则封顶 3；`netflix` 相关搜索是第二需求信号，但发行关系与量级均未核实，未据此加分。

**竞争 2（2 家厚站）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Spirit Crossing wiki` | support.spryfox.com / gematsu.com / gamepro.de / indiebunny.com / store.steampowered.com / vandal.elespanol.com / store.epicgames.com | 官方 support + 大站单篇；**SERP 未召回专门站** |
| 2 | `Spirit Crossing guide` | support.spryfox.com / taptap.io / steamcommunity.com / bluestacks.com / pocketgamer.com / xiaohongshu.com / bignox.com / goodiesgame.com | 模拟器站 + 社区帖 |
| 3 | `Spirit Crossing codes` | support.spryfox.com / xiaohongshu.com / steamcommunity.com / chaptercheats.com / 163.com / indiebunny.com / opencritic.com | 无专门 codes 站 |
| 4 | `Spirit Crossing 攻略` | support.spryfox.com / pocketgamer.com / taptap.io / steamcommunity.com / massivelyop.com / xiaohongshu.com / mmorpg.com | 无中文专门站 |
| 5 | `Spirit Crossing wiki 中文` | indiebunny.com / ec.nintendo.com / bilibili.com / playnews.gg / upcominggames.org / ingame.de | 无中文 wiki |
| 6 | `Spirit Crossing 攻略 ゲーム` | support.spryfox.com / pocketgamer.com / taptap.io / steamcommunity.com / bluestacks.com / store.steampowered.com / aggrochat.com | 无日文专门站 |

**域名探测（§3.3 推翻 SERP）**：

| 域名 | HTTP | URL 数 | 分类/语言 | 判定 |
|---|---:|---:|---|---|
| `spiritcrossing.wiki` | 200 | **37** | guides / quests / crafting | **厚（T）** |
| `spiritcrossingguide.com` | 200 | **7,296** | release / price / demo + 多语长尾 | **厚（T）** |
| `spiritcrossing.wiki.gg` | 403 | — | — | 未认领 |
| 其余 5 个候选域名 | NXDOMAIN | — | — | 不计 |

`T=2`、`t=0` → **P=2.0 → 竞争 2**（2 家厚站，难，但未到 `P>2.5` 的硬否决线）。边界说明：P=2.0 同时触及 `(1,2]` 与 `(2,2.5]` 两行；本报告按「2 家厚站」判 2（更保守），若按 `(1,2]` 判 3 则总分 15，结论仍为可建。

**内容 5**：任务线 / 合成配方 / 精灵图鉴 / 角色定制 / 家园 / 钓鱼 / 货币 / 收藏 / 多人社交 → ≥30 页、≥5 类（`spiritcrossing.wiki` 37 页分类 + Steam/Spry Fox 官方页）。

**生命周期 4（Trends 四项同段）**：未发售 D-13、Popular Upcoming 第 80；愿望单数字不可判定 → 不满足 5 的「wishlist 强」硬证据。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：同上；回本 PV = 成本 ÷ (RPM/1000)。

**结论：需求 3 / 竞争 2 / 内容 5 / 生命周期 4 = 14 → 无硬否决 → ≥14 → 可建。**
**必须先定差异化**：不做泛 beginner guide（2 家厚站已覆盖），首批页型走「中/日文 + 任务/合成/精灵收集」；上线后按 D+30 新站事后闸观察，PV30 <50 不扩词。

---

### 3.4 #200 Airframe Ultra — ✅ 可建

**基本信息**：`appid 2522120`，未发售，定档 2026-11-05（D-2）；Popular Upcoming 第 64 位；Videocult（《Rain World》）开发 / Akupara 发行；未来都市死亡竞速 / 动作；价格 `[待确认]`。

**硬门槛**：机体 / 武器 / 赛道 / 移动 / 战斗 / demo 多人 / 地图 —— 可写性满足。

**需求 3**：有效词 **28**（原始 93 / 去重 37 / 噪声率 24.3% / 品牌锚定率 75.7%，`airframeultra.md`）。
- 攻略型 ≈5/28 = **18% < 30%** → 封顶 3；
- 25–39 档本应 3 → **3**；单源 Suggest 不再额外降分。

**竞争 4（P=0.5）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Airframe Ultra wiki` | gry-online.pl / gematsu.com / akuparagames.com / in.ign.com / **airframeultra.wiki** / giantbomb.com / grouvee.com / boardgamegeek.com | 专门站排第 5；boardgamegeek 是同名桌游 |
| 2 | `Airframe Ultra guide` | **airframeultra.wiki** / portforward.com / hu.manuals.plus / hiijo.com / us.jins.com / memuplay.com / gry-online.pl | 专门站排第 1 |
| 3 | `Airframe Ultra codes` | keysforgames.ca / gameliner.nl / freegames.codes / cerasius.com / **airframeultra.wiki** / shuri.gg / finalboss.io / gamesplanet.com | 无真正 codes |
| 4 | `Airframe Ultra 攻略` | **airframeultra.wiki** / forums.insertcredit.com / portforward.com / jank.cool / cerasius.com / store.steampowered.com | 专门站排第 1 |
| 5 | `Airframe Ultra wiki 中文` | store.steampowered.com / playtestgames.net / steamdata.ai / grayravens.com / cerasius.com / farthestfrontier.wiki | 无中文专门站 |
| 6 | `Airframe Ultra 攻略 ゲーム` | **airframeultra.wiki** / flockbay.com / gamegrin.com / forums.insertcredit.com / akuparagames.com / gry-online.pl | 专门站排第 1 |

**域名探测**：

| 域名 | HTTP | URL 数 | 分类 | lastmod | 判定 |
|---|---:|---:|---|---|---|
| `airframeultra.wiki` | 200 | 35 | builds / tracks / demo / weapons | **2026-09-09** | **薄（t=1）**：55 天未更新 >8 周 |
| `airframeultra.wiki.gg` | 403 | — | — | — | 未认领 |
| 其余 5 个候选域名 | NXDOMAIN | — | — | — | 不计 |

`T=0`、`t=1` → **P=0.5 → 竞争 4**。窗口：唯一竞品 9 月后停更，11-05 首发周是抢词窗口。

**内容 4**：机体/构筑、赛道、武器、移动技巧、地图、demo 多人、战斗 → 20–29 页、≥4 类（`airframeultra.wiki` 35 页结构 + Steam 商店页）。

**生命周期 4（Trends 四项同段）**：未发售 D-2、Popular Upcoming 第 64、demo/open beta 已上线 → 4（无 wishlist 数字，不给 5）。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：同上；回本 PV = 成本 ÷ (RPM/1000)。

**结论：需求 3 / 竞争 4 / 内容 4 / 生命周期 4 = 15 → 无硬否决 → ≥14 → 可建。** 建议排建站第 1（发售最近）。

---

### 3.5 #201 Main Sequence — ✅ 可建（本批最高分）

**基本信息**：`appid 2487190`，未发售，定档 2026-11-12（EA，D-9）；Popular Upcoming 第 65 位；Tumbling Dumpling Studio / Mythwright 发行；第一人称太空工厂建造 / 自动化；价格 `[待确认]`。

**硬门槛**：配方 / 机器 / 研究树 / 产线规划 / 物流 / 电力 / 地图 —— 可写性满足。

**需求 3**：有效词 **67**（原始 121 / 去重 102 / 噪声率 34.3% / 品牌锚定率 65.7%，`mainsequence.md`）。
- 剔除 ≈27 条天文学/乐队/金融污染（`main sequence star / definition / life cycle / band / funds / ventures / media` 等）→ **≈40 条本作词**；
- 攻略型 ≈6/40 = **15% < 30%** → 封顶 3；
- 40–59 档本应 4，封顶后 **3**。
> 品牌风险：`Main Sequence` 是天文学通用术语，SERP 的 wiki/guide/codes 三条英文查询**全部被天文学结果占满**。所有页面必须用 `Main Sequence game` / `Main Sequence factory` 限定，站点名建议带 `game`。

**竞争 4（P=1.0）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Main Sequence wiki` | wikidata.org / lists.wikimedia.org / ontoportal-astro.eu / astronomy.ohio-state.edu / yago-knowledge.org / graphsearch.epfl.ch / gamerant.com / ja.wikipedia.org | **全部天文学**，仅 gamerant 一条游戏 |
| 2 | `Main Sequence guide` | pypi.org / ilearn.laccd.edu / astronomy.ohio-state.edu / cloud.tsinghua.edu.cn / skyatnightmagazine.com / … | 全部天文学/课程 |
| 3 | `Main Sequence codes` | users.itk.ppke.hu / hugo.lv / cs.utexas.edu / csep10.phys.utk.edu / aanda.org / ned.ipac.caltech.edu / … | 全部天文/学术 |
| 4 | `Main Sequence 攻略` | ku.gamersky.com / grayravens.com / store.epicgames.com / zh-hans.martincid.com / zh-hant.martincid.com / gamerant.com / steamlease.cn | 中文侧有游戏结果，无专门站 |
| 5 | `Main Sequence wiki 中文` | zh.wikipedia.org / zh.m.wikipedia.org / wikiwand.com / astro4edu.org / citizenwiki.cn / wikidata.org | 全部天文学 |
| 6 | `Main Sequence 攻略 ゲーム` | ku.gamersky.com / store.steampowered.com / grayravens.com / store.epicgames.com / gamehypes.com / zh-hans.martincid.com / gamerant.com | 无日文专门站 |

**域名探测**：

| 域名 | HTTP | URL 数 | 分类 | lastmod | 判定 |
|---|---:|---:|---|---|---|
| `mainsequencewiki.com` | 200 | **300** | production planner / recipes / research tree | 抓取时未给 | **厚（T=1）**（若按无 lastmod 判薄，`T=0,t=1` → P=0.5，仍是竞争 4） |
| `mainsequencegame.com` | 200 | — | 官方/发行页，无 sitemap | — | 非攻略站，不计 |
| `mainsequence.wiki` | 000（复验不稳定） | — | — | — | 不计 |
| `mainsequence.wiki.gg` | 403 | — | — | — | 未认领 |
| 其余 3 个候选域名 | NXDOMAIN | — | — | — | 不计 |

`T=1`、`t=0` → **P=1.0 → 竞争 4**。

**内容 5**：配方 / 物品 / 机器 / 研究树 / 产线规划 / 物流 / 电力 / 地图 → ≥30 页、≥5 类（`mainsequencewiki.com` 300 页结构 + Steam 商店页）。

**生命周期 4（Trends 四项同段）**：未发售 D-9、EA、Popular Upcoming 第 65 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：同上；回本 PV = 成本 ÷ (RPM/1000)。

**结论：需求 3 / 竞争 4 / 内容 5 / 生命周期 4 = 16 → 无硬否决 → ≥14 → 可建。** 本批最高分；建站时 MUST 用 `main sequence game` 限定词做标题与 slug 语义，避免天文学意图。

---

### 3.6 #202 Astra Bestiary — ❌ 需求门禁

**基本信息**：`appid 3529090`，定档 2026-11-03（抓取时 `coming_soon=true`）；Popular Upcoming 第 93 位；2D 抓宠养成 RPG / 蛋→Champion 进化；Bicho Feo。

**需求**：有效词 **8 < 20 → 需求门禁，直接淘汰**（原始 39 / 去重 30 / 噪声率 73.3% / 品牌锚定率 26.7%，`astrabestiary.md`）。

**竞争 5（仅记录）**：6 条查询前排为 store.steampowered.com / steamcommunity.com / wikiwiki.jp / namu.wiki / games.gg / kotaku.com / grindveil.com 等综合站与商店页；无专门攻略站。域名探测 7/7 NXDOMAIN 或 `.wiki.gg` 403 → `P=0 → 5`。

**内容 3**：Beast 图鉴 / 进化链 / 队伍 / 战斗 / 道具 / 世界 → 12–19 页、≥3 类（Steam 页；无专门站可核验）。

**生命周期 4（Trends 四项同段）**：11-03 当日、Popular Upcoming 第 93 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 8 <20 → 放弃。** 复采条件：发售 D+7 = **2026-11-10**；届时有效词 ≥20 再重开，竞争仍按 P=0 起步。

---

### 3.7 #203 Mortuus — ❌ 总分不足

**基本信息**：`appid 3680170`，未发售，定档 2027-01-11（D-69）；Popular Upcoming 第 68 位；1–4 人回合制 Co-op 僵尸 FPS；Hamuno；价格 `[待确认]`。

**需求 3（边界，±2 词会掉到 2）**：有效词 **47**（原始 137 / 去重 129 / 噪声率 63.6% / 品牌锚定率 36.4%，`mortuus.md`）。
- 剔除 ≈21 条拉丁语/乐队/Fortnite 皮肤/宠物模拟污染（`mortuus latin / meaning / conjugation / est / wiktionary / songs / marduk / pet sim x / x fortnite / x pickaxe / sense life` 等）→ **≈26 条本作词**；
- 攻略型 ≈5/26 = **19% < 30%** → 封顶 3；
- 25–39 档 → **3**。若去污后只剩 24 条，则需求 2 → 硬否决；两种读法结论都是放弃。

**竞争 3（P=1.5）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Mortuus wiki` | en.wikipedia.org / dev.metal-archives.com / aminoapps.com / last.fm / akuma.de / metal-archives.com / ipfs.io | 拉丁语/乐队，无游戏 |
| 2 | `Mortuus guide` | 18183.com / store.steampowered.com / ali213.net / wiki.gtnewhorizons.com / ourplay.net / hlgamingofficial.com / gravitywiki.net / steamcommunity.com | 中文站单篇 + 综合 wiki |
| 3 | `Mortuus codes` | host.credim.u-bordeaux.fr / sante.gouv.fr / rvuedge.com / epidclic.esante-centre.fr / dicom.nema.org / icd.who.int / bfarm.de | 医学 ICD 编码，全污染 |
| 4 | `Mortuus 攻略` | evadesio.fandom.com / mcmod.cn / bilibili.com / store.steampowered.com / ali213.net / 18183.com | 无专门站 |
| 5 | `Mortuus wiki 中文` | 0day.ali213.net / aminoapps.com / app.kanka.io / en.wikipedia.org / warcraft.wiki.gg / wikiwand.com | 无中文 wiki |
| 6 | `Mortuus 攻略 ゲーム` | forsaken-fanon-rblx.fandom.com / store.steampowered.com / 18183.com / bilibili.com / hlgamingofficial.com / comecomepig.wixsite.com / playtestgames.net | 无日文专门站 |

**域名探测**：

| 域名 | HTTP | URL 数 | 分类 | lastmod | 判定 |
|---|---:|---:|---|---|---|
| `mortuus.wiki` | 200 | **180** | 多类（僵尸 FPS 攻略） | **2026-10-20** | **厚（T=1）**：14 天内更新 |
| `mortuusgame.com` | 200 | 19 | easter egg / perks / co-op / release | 抓取时未给 | 薄（t=1） |
| `mortuus.wiki.gg` | 403 | — | — | — | 未认领 |
| 其余 4 个候选域名 | NXDOMAIN | — | — | — | 不计 |

`T=1`、`t=1` → **P=1.5 → 竞争 3**。

**内容 4**：武器 / Perk / 敌人 / 门与地图 / 神秘箱 / Easter egg / Co-op / 进度 → 20–29 页、≥4 类（`mortuus.wiki` 180 页 + `mortuusgame.com` 19 页分类）。

**生命周期 3（Trends 四项同段）**：距发售 69 天 >8 周，不属「定档 ≤8 周」；Popular Upcoming 第 68 但不满足档位定义 → 3。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 3 / 竞争 3 / 内容 4 / 生命周期 3 = 13 → 无硬否决 → 总分 <14 → 放弃。** 无低优先例外（需求 3 <4）。复采条件：2026-11-12 后（发售前 60 天）再看愿望单与词量。

---

### 3.8 #204 DERELIKT — ❌ 需求门禁

**基本信息**：`appid 3810510`，定档 2026-11-13；Popular Upcoming 第 73 位；PS1 复古叙事 FPS 恐怖；Visuwyg / Hyperstrange。

**需求**：有效词 **15 < 20 → 需求门禁**（原始 204 / 去重 193 / 噪声率 92.2% / 品牌锚定率 7.8%，`derelikt.md`）。几乎全部是 `derelict` 通用词与别的 `derelict.wiki`。

**竞争 4（仅记录）**：SERP 前排 pcgamingwiki / gematsu / terminals.io / ign / steampowered / trueachievements / namu.wiki 等综合站，唯一 `derelict.wiki` 是另一款游戏；本作 `derelikt.wiki` 探测 200 但 sitemap 仅 **1** 条 → 薄（t=1），`P=0.5 → 4`。其余 6 域名 NXDOMAIN/403。

**内容 1**：线性叙事短流程 FPS 恐怖；walkthrough / 结局 / 武器 / 隐藏要素 → 3–5 页（Steam 页可核验）。

**生命周期 4（Trends 四项同段）**：D-10、Popular Upcoming 第 73 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 15 <20 → 放弃。** 复采条件：发售 D+7 = **2026-11-20**。

---

### 3.9 #205 Echo Mates — ❌ 需求门禁

**基本信息**：`appid 5113760`，定档 2026-11-04（EA）；Popular Upcoming 第 72 位；声呐照明 Co-op 恐怖（全黑环境靠发声定位）；Vasilii Privalov。

**需求**：有效词 **16 < 20 → 需求门禁**（原始 96 / 去重 83 / 噪声率 80.7% / 品牌锚定率 19.3%，`echomates.md`）。

**竞争 5（仅记录）**：SERP 前排 mmo13.ru / dekudeals / shuri.gg / steampowered / itch.io / steamcommunity / gamebrain.co，无专门站；7 域名探测全部 NXDOMAIN/403 → `P=0 → 5`。

**内容 2**：声呐机制 / 怪物 / 关卡 / 道具 / Co-op → 6–11 页（Steam 页；无专门站可核验）。

**生命周期 4（Trends 四项同段）**：D-1、EA、Popular Upcoming 第 72 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 16 <20 → 放弃。** 复采条件：发售 D+7 = **2026-11-11**。

---

### 3.10 #206 Metro Anomaly — ❌ 总分不足

**基本信息**：`appid 4612650`，定档 2026-11-06；Popular Upcoming 第 66 位；办公室异常观测 / 找出伪装成人类的「它」；KEXO。

**需求 3**：有效词 **32**（原始 83 / 去重 58 / 噪声率 44.8% / 品牌锚定率 55.2%，`metroanomaly.md`）。
- 其中 `for android / game mobile / play online` 等 5–6 条是否属于本作**存疑**（可能与同名 Roblox/手游混淆）；去污后 ≈26，仍在 25–39 档 → **3**；
- 攻略型仅 ≈3/32 = **11% < 30%** → 封顶 3；绝大多数是 price / steam / release date / system requirements。

**竞争 5（P=0）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Metro Anomaly wiki` | mmo13.ru / metrovideogame.fandom.com / srec.ai / namu.moe / gaugedb.com / gamepressure.com / granny-games.com / xiaohongshu.com | **Metro 2033 系列 Fandom**，不是本作专门站 |
| 2 | `Metro Anomaly guide` | gamepressure.com / granny-games.com / granny1.io / al-gest.com / gamefaqs / gamepix.com / glazegames.com / anomaly-zone.net | 综合站 + 同名游戏混淆 |
| 3 | `Metro Anomaly codes` | anomaly-zone.ru / gamefaqs / wiley.com / mmo13.ru / sgames.org / glazegames.com / train45.wiki | 全部 Metro 2033 mod / 学术 |
| 4 | `Metro Anomaly 攻略` | al-gest.com / granny-games.com / plix.gg / granny1.io / gamepressure.com / anomaly-zone.net | 无专门站 |
| 5 | `Metro Anomaly wiki 中文` | az-wiki.cn / rpc-wiki-cn.wikidot.com / wiki.biligame.com / ku.gamersky.com / paratranz.cn | **SCP/后室类综合 wiki**，非本作 |
| 6 | `Metro Anomaly 攻略 ゲーム` | glazegames.com / plix.gg / al-gest.com / granny-games.com / granny1.io / gamepressure.com | 无专门站 |

**域名探测**：`metroanomaly.wiki` / `metroanomalyguide.com` / `metroanomalywiki.com` / `.guide` / `.game` / `metroanomalygame.com` 全部 NXDOMAIN；`.wiki.gg` 403 → `P=0 → 竞争 5`。
> 注意：`metrovideogame.fandom.com` 和 `anomaly-zone.*` 是《Metro 2033》系列/mod 站，不是本作专门站，不计。SERP 的品牌混淆会长期存在。

**内容 1**：异常清单 / 结局 / 流程 / 成就 / 配置 → 3–5 页（Steam 页；无专门站可核验）。

**生命周期 4（Trends 四项同段）**：D-3、Popular Upcoming 第 66 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 3 / 竞争 5 / 内容 1 / 生命周期 4 = 13 → 无硬否决 → 总分 <14 → 放弃。** 即使需求按 4 计也只有 14 分，但内容仅 3–5 页，上线后大概率停在 5 页，不建议。

---

### 3.11 #207 Backdraft — ❌ 需求门禁（品牌撞名）

**基本信息**：`appid 2218060`，定档 2026-11-03（抓取时 `coming_soon=true`）；Popular Upcoming 第 67 位；卡组构筑对撞 Roguelike / 英雄 vs 英雄争夺棋盘控制；Legacy Labs。

**需求 0**：有效词 **118**（原始 148 / 去重 132 / 噪声率 10.6% / 品牌锚定率 89.4%，`backdraft.md`），但**品牌锚定率高是假象**：
- 1991 年电影 *Backdraft*（cast / movie / streaming / steelbook / summary / sequel / remake / box office）；
- Shelby Cobra 复刻车（backdraft racing / cobra price / roadster / rt4）；
- 消防术语（backdraft damper / fire example / signs of backdraft）；
- 餐厅/BBQ/桌游/软件/耳机（backdraft bar / bbq / card game / module / suppressor）。
去掉后真正属于本作的仅 ≈10 条（`backdraft game release date / game steam / game review / gameplay / video game / steam game / game reddit` 等）→ **<20 → 需求 0，门禁淘汰**。

**竞争 5（仅记录）**：

| # | 查询 | 前排结果（域名） | 归类 |
|---|---|---|---|
| 1 | `Backdraft wiki` | fandom.com / wikidata.org / zh.wikipedia.org / bdframework.org / allthetropes.org / wiki.guildwars2.com / wikiwand.com | 电影/通用词，无游戏站 |
| 2 | `Backdraft guide` | standards.ie / dinmedia.de / normadoc.fr / intertekinform.com / bsbedge.com / astm.org | 消防/工程标准 |
| 3 | `Backdraft codes` | jaspector.com / riss.kr / sciencedirect.com / wanfangdata.com.cn / store.astm.org / codes-guides.nrc.ca | 标准/学术 |
| 4 | `Backdraft 攻略` | steamcommunity.com / dark.namu.moe / jpngamerswiki.com / dragon-quest.org / wiki.halo.fr / store.epicgames.com | 无专门站 |
| 5 | `Backdraft wiki 中文` | zh.wikipedia.org / anibase.net / bdframework.org / m.1905.com / daddyjim.ai / commoncrawl.org | 电影，无游戏 |
| 6 | `Backdraft 攻略 ゲーム` | store.epicgames.com / mergeek.cn / dragon-quest.org / store.steampowered.com / digitalfoundry.net | 无专门站 |

**域名探测**：`backdraftgame.com` 探测 200 但 302 占位、sitemap 0 条 → 不计；其余 6 域名 NXDOMAIN/403 → `P=0 → 竞争 5`。

**内容 3**：英雄 / 卡组 / 领域 / 连招 / 挑战模式 → 12–19 页、≥3 类（Steam 页）。

**生命周期 4（Trends 四项同段）**：11-03 当日、Popular Upcoming 第 67 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 0（去污后 ≈10 <20）→ 放弃。** 品牌词与电影/消防/复刻车深度撞名，SEO 无法在标题层区分，不建议复采。

---

### 3.12 #208 Undead Development 2 — ❌ 需求门禁

**基本信息**：`appid 1587920`，定档 2026-11-03（EA，抓取时 `coming_soon=true`）；Popular Upcoming 第 89 位；物理钉板木工建造僵尸生存；Masterstrike / LadrikDev。

**需求**：有效词 **5 < 20 → 需求门禁**（原始 18 / 去重 14 / 噪声率 64.3% / 品牌锚定率 35.7%，`undeaddevelopment2.md`）。

**竞争 5（仅记录）**：SERP 前排 kotaku / gamersky / shuri.gg / steampowered / gcores / mixed-news / playtestgames，无专门站；7 域名探测全部 NXDOMAIN/403 → `P=0 → 5`。

**内容 3**：武器 / 钉板与路障 / 波次 / Co-op / VR / 物理建造 → 12–19 页、≥3 类（Steam 页）。

**生命周期 4（Trends 四项同段）**：11-03 当日、Popular Upcoming 第 89、EA → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 5 <20 → 放弃。** 复采条件：发售 D+7 = **2026-11-10**。

---

### 3.13 #209 Psycho-Sleuth — ❌ 需求门禁

**基本信息**：`appid 3432860`，定档 2026-11-05；Popular Upcoming 第 75 位；认知障碍推理冒险 / 13 名患者各自扭曲凶案规则；PHOSEPO / Thermite Games + Smilegate。

**需求**：有效词 **14 < 20 → 需求门禁**（原始 132 / 去重 107 / 噪声率 86.9% / 品牌锚定率 13.1%，`psychosleuth.md`）。`psycho` / `sleuth` 两个通用词把结果带到电影与别的游戏。

**竞争 5（仅记录）**：SERP 前排 vndb.org / indiedb / lutris / gematsu / games.ch / steampowered / trueachievements / 3dmgame / ali213，无专门站；7 域名探测全部 NXDOMAIN/403 → `P=0 → 5`。

**内容 3**：13 名患者（各 1 页）+ 诊断规则 + 结局 + 机制 → 17–19 页、≥3 类（Steam 页的 13 患者设定可核验）。

**生命周期 4（Trends 四项同段）**：D-2、Popular Upcoming 第 75 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 14 <20 → 放弃。** 复采条件：发售 D+7 = **2026-11-12**；13 名患者是天然长尾，若届时词量 ≥20 可重开。

---

### 3.14 #210 Carry On Together — ❌ 需求门禁

**基本信息**：`appid 4776500`，定档 2026-11-06；**Popular Upcoming 第 14 位（本轮最高）**；1–4 人物理搬家 Co-op / 小搬家公司经营；Butiq Games / Red Axe Games。

**需求**：有效词 **18 < 20 → 需求门禁**（原始 67 / 去重 52 / 噪声率 65.4% / 品牌锚定率 34.6%，`carryontogether.md`）。差 2 条过线，是本批最接近门禁的未发售候选。SERP 的 Q1/Q5 返回不足 10 条（8 条 / 2 条），也说明长尾薄。

**竞争 5（仅记录）**：SERP 前排 jestr.gg / steampowered / gamehubber / hlgamingofficial / steamcommunity / itch.io / dvg.cn / 3dmgame / gamersky，无专门站；7 域名探测全部 NXDOMAIN/403 → `P=0 → 5`。

**内容 2**：关卡 / 家具 / 卡车 / 物理 / Co-op → 6–11 页（Steam 页；无专门站可核验）。

**生命周期 4（Trends 四项同段）**：D-3、Popular Upcoming 第 14 → 4。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 18 <20 → 放弃。** 复采条件：发售 D+7 = **2026-11-13**；排名第 14 说明热度真实，若 D+7 词量 ≥20 应优先重开。

---

### 3.15 #211 Hivetide — ❌ 需求门禁

**基本信息**：`appid 5336550`，定档 2026-11-03；$7.99（原价 $9.99，-20%）；**无 Popular Upcoming 排名 → 热度不可判定**；异星矿场前哨塔防 / 虫潮；TessaroApps。

**需求**：有效词 **0 < 20 → 需求门禁**（原始 142 / 去重 138 / 噪声率 100.0% / 品牌锚定率 0.0%，`hivetide.md`）。所有建议都是 `hive` / `tide` / `hivetech` 等无关词，没有一条锚定本作。

**竞争 5（仅记录）**：SERP 前排 steampowered / srec.ai / gamedb.ai / gamechosun / steamlease.cn / upcominggames / gamedata.wtf / fhyx.hk / combocaster，无专门站；7 域名探测全部 NXDOMAIN/403 → `P=0 → 5`。

**内容 3**：塔 / 敌人 / 关卡 / 资源 / 升级 → 12–19 页、≥3 类（Steam 页）。

**生命周期 3（Trends 四项同段）**：11-03 当日，但无 Popular Upcoming 排名、愿望单不可判定 → 3。① **未见**；② **未见**；③ `palworld wiki`；④ **429 限流**。

**成本**：域名 0 / 托管 0（Vercel Hobby）/ token `[待确认]` / 人工 `[待确认]`（目标 ≤6h）；回本 PV = 成本 ÷ (RPM/1000)，RPM $1–5/千次（第三方，2026-08，组合口径）。

**结论：需求 0 → 放弃。** 复采条件：发售 D+7 = **2026-11-10**；若词库仍为 0，不再复采。

---

## 四、Trends 四项汇总（MUST NOT 编造）

本机 `trends.google.com/trends/api/explore` 对 **30/30 查询（15 候选 × 2 查询）全部返回 HTTP 429**。逐候选的四项均已在各自评分段落同段记录，统一口径如下：

| 字段 | 取值 | 说明 |
|---|---|---|
| ① 曲线形状 | **未见** | 429，无任何曲线数据 |
| ② 28 天方向 | **未见** | 429 |
| ③ 对比基准词 | `minecraft codes`（codes 查询）/ `palworld wiki`（wiki 查询） | 仅取 §2.5.1 表内词 |
| ④ 取不到原因 | **429 限流** | 2026-11-03 复验 30/30 均 429；非 `Not enough data`、非词太新 |

按 §2.5.1「取不到暂不封顶」，生命周期按发售日/更新日正常给分，但**本批没有任何候选拿到 5 分**：已发售 ≤8 周的 #198 因无 Trends 只给 4；未发售候选因愿望单数字不可判定，一律 4（#203/#211 为 3）。

## 五、不可判定与口径说明（集中记录）

| 项目 | 影响候选 | 状态 | 处理 |
|---|---|---|---|
| Trends 曲线 / 28 天方向 | 全部 15 个 | **不可判定**（30/30 429） | 按「未见 + 429 限流」记录，不编造、不封顶 |
| 愿望单数字 / wishlist 强度 | 13 个未发售 | **不可判定**（Steam 不公开，无可信三方估算） | 生命周期最高 4，不给 5 |
| 全语言评测总数 | #197 / #198 | **不可判定**（`appreviews` 302） | 用商店页 English Reviews 口径，已注明 |
| #197 `howtofish.game` 可达性 | #197 | **NXDOMAIN**（`howtofishguide.com` 000） | 不计；可核验 T=3、t=4 → P=5.0，结论不变 |
| #203 去污后词数 | #203 | 26 条，边界（24 条则需求 2 硬否决） | 两种读法结论均为放弃 |
| #206 移动端/在线版词归属 | #206 | 32 条中 5–6 条存疑（去污后 ≈26） | 需求 3；即使全计 32 也是 3 |
| #207 去污后词数 | #207 | 118 条中游戏相关 ≈10 | 需求 0；品牌无法在标题层区分 |
| #199 60+ 词 30–50% 攻略型 | #199 | 文档标注的规则缺口 | 取 3 = 14，取 4 = 15，均 ≥14；本表取 3 |
| #201 品牌词天文学撞名 | #201 | SERP 英文三条查询全被天文学占满 | 竞争仍 4（只有 1 家游戏专门站），但建站必须加 `game` 限定 |
| Spirit Crossing 平台/区域/价格 | #199 | 价格 `[待确认]`；Netflix 发行关系与可用性未核 | 建站前由建站协调员复核 |
| 域名探测的分类数 | 全部 | 多数站点首页不暴露分类链接，只能按 sitemap URL 结构判厚薄 | 已按 URL 数 + 标题 + lastmod 综合判定，证据见各表 |

## 六、交接物与下一步

| 交接 | 内容 | 文件 |
|---|---|---|
| 候选分析员 → 主 Agent | 本报告 + 池内 15 行回填 | `keyword-results/selection-2026-11-03.md`、`CANDIDATE-POOL.md` |
| SERP 原始 URL | 15 候选 × 6 查询的前 10 域名 + URL | `keyword-results/selection-2026-11-03-serp-urls.md` |
| 关键词报告 | 15 份采词报告（15/15 成功、失败 0） | `keyword-results/{slug}.md` |
| 主 Agent → 关键词研究员 | 可建 3 站建站前 `-matrix.md` / `-sources.md` | 按 `docs/STRATEGY-内容生产.md` |
| 主 Agent → 建站协调员 | 排队：Airframe Ultra → Main Sequence → Spirit Crossing | 本报告 §二 |

**复采清单（发售 D+7 重开，不提前）**：

| 候选 | 发售日 | 复采日 | 备注 |
|---|---|---|---|
| #202 Astra Bestiary | 2026-11-03 | 2026-11-10 | 8 词，需 ≥20 |
| #204 DERELIKT | 2026-11-13 | 2026-11-20 | 15 词，需 ≥20 |
| #205 Echo Mates | 2026-11-04 | 2026-11-11 | 16 词，需 ≥20 |
| #208 Undead Development 2 | 2026-11-03 | 2026-11-10 | 5 词，需 ≥20 |
| #209 Psycho-Sleuth | 2026-11-05 | 2026-11-12 | 14 词，13 患者长尾 |
| #210 Carry On Together | 2026-11-06 | 2026-11-13 | 18 词，差 2 条；排名第 14，优先 |
| #211 Hivetide | 2026-11-03 | 2026-11-10 | 0 词；仍 0 则不再复采 |

**可建三站的首批页型建议（MECE，禁 `gameplay` / `general` 大空类）**：

| 站 | P0 页型 | 说明 |
|---|---|---|
| Airframe Ultra | Build / Loadout、Tracks & Maps、Demo Multiplayer、Beginner Controls、Weapons & Combat、FAQ | 抢首发周；对标 `airframeultra.wiki` 的 35 页结构但补它没有的 demo 多人页 |
| Main Sequence | Production Planner（计算器）、Research Tree、Recipes & Items、Power & Logistics、Beginner Factory Layout、FAQ | 用 `main sequence game` 限定；对标 300 页站但先做工具页 |
| Spirit Crossing | Beacon Sparks & Currency、Waystation Guide、Crafting & Collections、Spirits & Mounts、Character Customization、FAQ（zh/ja） | 差异化走中/日文 + 任务/合成，不做泛 beginner guide |
