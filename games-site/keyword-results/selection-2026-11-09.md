# 候选分析报告 2026-11-09（Phase A：硬门槛 + 需求门禁）

> 任务：ANALYST-2026-11-09（候选分析员，岗位卡 `docs/agents/22`，Profile `docs/agents/23`）
> 材料版本：`keyword-results/CANDIDATE-POOL.md` #343–#367（含侦察员今日新增）+ `keyword-results/discovery-2026-11-09.md`
> 分析范围：**#343–#367 共 25 条**。#318–#342 已是 `需采集` 且有未来复采日期，不在本轮范围，未改动。
> 本轮**不做四维评分**：25 个候选均无**合格**词库报告（`#344 Draemony` 有报告但为发售前 0 有效词，不构成评分依据），按规则打分线之前止步。

---

## §0 摘要

| 项 | 数量 | 说明 |
|----|:---:|------|
| 本轮候选 | 25 | #343–#367 |
| 硬门槛放弃 | **0** | 25 个都有可分解的机制/成长/经营/战斗/撤离/卡组系统，无纯叙事、视觉小说、纯 PvP 或纯休闲无机制项 |
| 需求门禁淘汰 | **0** | 无合格词库报告，按门禁只能先采词，不能判「需求不足」 |
| 进入 `需采集` | **25** | 四维分保持 `—` |
| 可建 | **0** | 未评分，无候选进建站队列 |
| Steam 一手核验 | **25/25** | 商店页 + `appdetails` 全部取到（含昨日 `[待确认]` 的评测数与价格） |
| 6 条 SERP | **0** | 仅对进评分候选执行；本轮 0 个进评分，全部留 phase B |
| Trends 四项 | **0** | 同上，仅对进评分候选强制 |
| 不可判定项 | 好评率 9 个（有评测但 Steam 不给分）/ 价格 7 个 / 愿望单 25 个 | 见 §1 备注、§2 |

**一句话结论**：25 个候选里 **18 个当前可玩**（11 EA + 7 1.0）、**7 个仍未解锁**，系统侧全部可写；但**没有一条具备合格词库报告**，按需求门禁全部转 `需采集`，复采日期集中在 **2026-11-12 ～ 2026-11-17**。

---

## §1 硬门槛（25 个逐个判）

**核验方法**：本机 `store.steampowered.com` DNS 被投毒，按 Profile 用 `dig @1.1.1.1 +short` 取 IP + `curl --http1.1 --resolve` 直连。2026-11-09 实测可用 IP = `23.45.138.131`（`23.41.38.92` / `23.36.22.171` / `23.199.22.120` 间歇 000 超时）。每个候选取两份一手数据：

1. `https://store.steampowered.com/api/appdetails?appids=<id>&cc=us&l=english` → 官方名 / 发售日 / `coming_soon` / 价格 / 品类 / EA 标识
2. `https://store.steampowered.com/app/<id>/?cc=us&l=english` → 商店页评测摘要（All Reviews）/ 发售日

抓取日期：**2026-11-09**。25/25 均返回 HTTP 200；仅 `#344` 首轮超时，换 IP 重试后取到（三次内成功）。

**判定口径**（`docs/STRATEGY-选词与评分.md` §2.4 + `23-Profile` 硬门槛）：有足够的机制 / 物品 / 角色 / Boss / 系统可写，且有可核验来源 → 通过；纯叙事 / 纯休闲 / 纯 PvP / 视觉小说 → 放弃。评测数与价格只作**需求旁证**，不单独构成放弃理由（新游 D+1 评测少属常态）。

| # | 游戏 | 可玩状态 | 评测（一手） | 价格 | 可分解系统（商店页一手） | 硬门槛 |
|:--:|------|------|------|------|------|:--:|
| 343 | Direlands: Extraction | EA 2026-11-06（`coming_soon=false`） | **0 条**（No user reviews） | $14.99 | 传送门跨域探索 / 刷宝 / 撤离 / 回家或失去全部 / 多人 PvP+Co-op | ✅ 通过 |
| 344 | Draemony | EA 2026-11-06 | **9 条**（Need more reviews，无好评率） | $14.99 | 8 职业 / 四幕战役 / Tiered Maps 终局 / 符文与 unique / 6 人联机 | ✅ 通过 |
| 345 | Cursed Profit | EA 2026-11-07 | **2 条**（无好评率） | $8.99 | 贪婪值 / 配额 / 诅咒升级 / 1–5 人合作逃脱 | ✅ 通过 |
| 346 | ROMUL | 已发售 2026-11-07 | **2 条**（无好评率） | $8.99 | AI 机器人指挥 / 失重空间站 / 拍照目标 / 撤离刷宝 | ✅ 通过 |
| 347 | Coin Operated Carnage | 已发售 2026-11-07 | **5 条**（无好评率） | $7.99 | 3 英雄小队 / 地块冒险 / 数百可解锁元素 / 战术战斗模式 | ✅ 通过（内容薄，见备注） |
| 348 | The City | EA 2026-11-05 | **9 条**（无好评率） | $19.99 | 服务定价 / 票务 / 城市运作 / 每日与每周更新 | ✅ 通过 |
| 349 | The Last Helm | EA 2026-11-06 | **0 条** | $8.49 | 采购 / 打造武器药水 / 雇工 / 远征 | ✅ 通过 |
| 350 | Please Handle Gently | EA 2026-11-06 | **3 条**（无好评率） | $10.39 | 人偶收集 / 战斗部署 / 自走棋对局 / 联机 PvP+Co-op | ✅ 通过 |
| 351 | Vossarium | 已发售 2026-11-08 | **0 条** | $5.85 | 相机换镜头改物理 / 潜行 / 实体交涉 / 设施逃脱 | ✅ 通过 |
| 352 | Rusty Flagon | EA 2026-11-05 | **0 条** | $5.59 | 建店 / 招待英雄 / 聚落扩张 / 森林怪物 | ✅ 通过 |
| 353 | Gods of the Grid | 已发售 2026-11-06（无 EA 标） | **0 条** | $5.59 | 符文匹配 / 法术 / 遗物 / 九界七半神 / 单命通关 | ✅ 通过（内容偏轻，见备注） |
| 354 | Graduate School Simulator | 已发售 2026-11-07 | **0 条** | $5.59 | 论文 / 竞赛 / 导师与同侪关系 / 48 周压力管理 | ✅ 通过（内容偏轻） |
| 355 | Last Chickenburg | **未解锁**（`coming_soon=true`，页显 2026-11-08，EA） | **0 条**（No user reviews） | `[待确认]`（无 price_overview） | 竞技场生存 / 鸡王养成 / 合作 / 谜题 | ✅ 通过（未解锁，非放弃） |
| 356 | TechStore Simulator | EA 2026-11-06 | **4 条**（无好评率） | $15.29 | 店铺设计 / 进货定价 / 收银 / 雇工 / 网单打包 | ✅ 通过 |
| 357 | CoffeeShop Simulator | EA 2026-11-05 | **1 条**（无好评率） | $11.69 | 磨豆压粉萃取打奶 / 出杯评分 / 点单清洁 / 装修 | ✅ 通过（内容偏轻） |
| 358 | 天启异境 | EA 2026-11-08 | **0 条** | $11.99 | 收服修士 / 组队 / 怪物战斗 / 装备掉落 / 建造装饰 | ✅ 通过 |
| 359 | Warlords | EA 2026-11-08 | **2 条**（无好评率） | $12.59 | 建造扩张 / 军队与龙 / 技能 / 联盟背叛 / 社交大厅小游戏 | ✅ 通过 |
| 360 | Retro TV Tycoon | 已发售 2026-11-06 | **0 条** | $9.59 | 版权采购 / 24h 排播 / 赞助合同 / 新闻室升级 / 天线网络 | ✅ 通过 |
| 361 | Decks of Valor | 已发售 2026-11-06 | **0 条** | $4.99 | 卡组 / 分支战役 / 16 人锦标赛 / King of the Mountain / 局域网 | ✅ 通过（内容偏轻） |
| 362 | Abracademia | **未解锁**（`coming_soon=true`，2026-11-09） | **0 条** | `[待确认]` | 选择 coven / 日常作息 / 学法术 / 交友 / 考试 | ✅ 通过（放置类，内容弱，见备注） |
| 363 | Vena: Hex Automation | **未解锁**（`coming_soon=true`，2026-11-09） | **0 条** | `[待确认]` | 六边格铺设 / 产能生物 / 商店掷骰 / 词条叠加 / 关卡编辑器 | ✅ 通过 |
| 364 | StateOS | **未解锁**（`coming_soon=true`，2026-11-09，EA） | **0 条** | `[待确认]` | 选举系统 / 政府部门 / 立法 / 新闻 / 自定义剧本与政党 | ✅ 通过 |
| 365 | Cardaire: Eternal Aces | **未解锁**（`coming_soon=true`，2026-11-09） | **0 条** | `[待确认]` | 开包 / 组卡 / 世界探索 / 卡牌战斗 / 联机 PvP | ✅ 通过（内容薄，见备注） |
| 366 | Pocket Legend | **未解锁**（`coming_soon=true`，2026-11-10） | **0 条** | `[待确认]` | 背包排布 / 武器攻击型态 / 卡牌组合 | ✅ 通过 |
| 367 | Veltarum | **未解锁**（`coming_soon=true`，页显 2026-11-08，已过期仍未解锁） | **0 条** | `[待确认]` | 跑墙 / 枪剑 / 子弹时间 / 巨型 Boss / 晶体升级 | ✅ 通过（内容偏轻） |

### §1 备注（不构成放弃，phase B 评分时重点核）

1. **好评率全部不可判定**：9 个有评测的候选（344/345/346/347/348/350/356/357/359）商店页均显示 `Need more user reviews to generate a score`，Steam 不给出好评率。**MUST NOT** 用「9 条」「5 条」反推百分比。其余 16 个为 `No user reviews`。
2. **7 个未解锁**：#355、#362–#367。其中 **#367 Veltarum 页显发售日 2026-11-08 已过，`coming_soon` 仍为 true**，属延迟解锁或未推送，需 D+7 复采时顺便复核是否解锁；不得据「发售日已过」推定已发售。
3. **内容偏轻、可能卡「预估可建页数 ≥10」的候选**：#347（数百可解锁元素但具名实体少）、#353（三消）、#354（题材单一）、#357（咖啡流程）、#361（纯卡牌对战为主）、#362（放置生活模拟）、#365（卡牌 RPG）、#367（复古 FPS）。这些**过得了硬门槛**（有机制可写），但 phase B 打分时若可归因数够 20 而可建页数 <10，按双门槛仍需淘汰 —— 与 `#319 Cheater's Table` / `#322 Noa` 同类风险。
4. **#344 Draemony 与池内 #57 为同一作**（appid `5452650`，Xinoqs Studios，EA）。侦察员本轮按 appid 去重未命中（#57 行未记 appid），形成重复入池。**本轮不改 #57**，仅在本行标注；采词后建议主 Agent 合并两行、保留一条决策轨迹。

---

## §2 需求门禁（25/25 无一具备合格词库报告）

**规则**（`docs/STRATEGY-选词与评分.md` §2.2 / `23-Profile`「需求评分规则」）：需求分只能读 `keyword-results/{slug}.md` 的四个数；可归因数 ≥20 且 预估可建页数 ≥10 才进评分。**没有报告 → MUST NOT 打分 → `需采集`**。

逐条核对 `keyword-results/` 目录（2026-11-09）：

| 状态 | 候选 | 说明 |
|------|------|------|
| 无任何词库报告 | **#343、#345–#367（24 个）** | 目录下无对应 `{slug}.md`，`keyword-results/.data/` 亦无采集数据 |
| 有报告但不合格 | **#344 Draemony** | `keyword-results/Draemony.md`（采集 2026-10-25）：28 次请求、136 条原始建议，**含 `draemony` 的 0 条，有效词 0，噪声率 100%**；且报告写「EA 2026-11-20」，与实际 EA 上线 2026-11-06 不符（发售日已变，报告前提失效） |

**#344 判法**：该报告是**发售前**采集，0 词属 Suggest 收录滞后的典型假阴性，不能据此判「需求不足」；但它同样不能支撑四维评分。按复采规则改用**实际 EA 上线日 2026-11-06 + 7 天 = 2026-11-13** 重采后再评，结论与 #57 合并看。

**结论**：25/25 → `需采集`。本轮**不采词**（今日 `check-stale-actions.mjs --due` 为空，采集轮整段跳过，采集不是分析员的活）。

---

## §3 竞争检查 / Trends（本轮不适用）

- **6 条固定 SERP**：按任务口径，只有**进四维评分**的候选才跑。本轮 0 个进评分 → **0 条 SERP**，全部留 phase B。`selection-2026-11-09-serp-urls.md` **不生成**（没有原始 URL 可记）。
- **域名实测**：同上，留 phase B。侦察员已在 `discovery-2026-11-09.md` 记「未查 wiki 竞争」，本轮不补。
- **Trends 四项**：`23-Profile` 只要求「每个**进评分**的候选」必记。本轮 0 个进评分 → **未取**（属 ④「未取」，不是 `Not enough data`）。**MUST NOT** 把「未取」写成任何曲线形状。
- **下一步（phase B）**：采词后先看可归因数 / 预估可建页数是否过双门槛；过门的候选再跑 6 条 SERP + `{slug}.wiki/.wiki.gg/guide.com/wiki.com/.guide/game.com` 域名探测 + Trends，按 `P = T + 0.5t` 判竞争。

---

## §4 机器可读采集清单（25 条）

格式：`# | slug | 官方写法 | genre | 复采日期 | 优先级 | 依据`。
复采日期规则（本任务口径）：**发售/EA 上线日 + 7 天**（Suggest 收录滞后）；未解锁按页显发售日 + 7 天。

| # | slug | 官方写法 | genre | 复采 | 优先级 |
|:--:|------|------|------|:--:|:--:|
| 343 | direlandsextraction | Direlands: Extraction | Action/RPG/EA | 2026-11-13 | 中（EA 首日 0 评测；撤离刷宝系统足） |
| 344 | draemony | Draemony | Action/RPG/EA | 2026-11-13 | **高**（9 条评测，本批最高之一；8 职业/终局地图；旧报告 0 词属发售前假阴性） |
| 345 | cursedprofit | Cursed Profit | Action/Strategy/EA | 2026-11-14 | 中（2 条评测；合作恐怖撤离） |
| 346 | romul | ROMUL | Action/Simulation | 2026-11-14 | 中（2 条评测；AI 机器人指挥 + 失重空间站） |
| 347 | coinoperatedcarnage | Coin Operated Carnage | RPG/Strategy | 2026-11-14 | **高**（5 条评测，本批第三；内容量待核） |
| 348 | thecity | The City | Simulation/EA | 2026-11-12 | **高**（9 条评测；EA 日更；撞名严重须人工复核） |
| 349 | thelasthelm | The Last Helm | Simulation/EA | 2026-11-13 | 低（0 评测；奇幻店铺经营） |
| 350 | pleasehandlegently | Please Handle Gently | Casual/Strategy/EA | 2026-11-13 | 中（3 条评测；自走棋卡牌） |
| 351 | vossarium | Vossarium | Adventure/RPG | 2026-11-15 | 低（0 评测；恐怖解谜，内容偏轻） |
| 352 | rustyflagon | Rusty Flagon | Simulation/EA | 2026-11-12 | 低（0 评测；旅店经营） |
| 353 | godsofthegrid | Gods of the Grid | Indie/RPG/Strategy | 2026-11-13 | 低（0 评测；三消，内容偏轻） |
| 354 | graduateschoolsimulator | Graduate School Simulator: Countdown to Graduation | Simulation | 2026-11-14 | 低（0 评测；题材小众） |
| 355 | lastchickenburg | Last Chickenburg | Action/RPG/EA | 2026-11-15 | 低（未解锁；解锁后再采） |
| 356 | techstoresimulator | TechStore Simulator | Simulation/EA | 2026-11-13 | 中（4 条评测；零售模拟） |
| 357 | coffeeshopsimulator | CoffeeShop Simulator | Simulation/EA | 2026-11-12 | 低（1 条评测；咖啡流程，内容偏轻） |
| 358 | tianqiyijing | 天启异境 | Action/RPG/EA | 2026-11-15 | 中（0 评测但系统最全之一；国产英文需求待核） |
| 359 | warlords | Warlords | Strategy/EA | 2026-11-15 | 中（2 条评测；撞名严重） |
| 360 | retrotvtycoon | Retro TV Tycoon | Simulation | 2026-11-13 | 低（0 评测；电视台经营） |
| 361 | decksofvalor | Decks of Valor: Fantasy Card Battles | Indie/Strategy | 2026-11-13 | 低（0 评测；卡牌对战为主） |
| 362 | abracademia | Abracademia | Casual/Simulation | 2026-11-16 | 低（未解锁；放置类，内容弱） |
| 363 | vena | Vena: Hex Automation Roguelike | Strategy/Simulation | 2026-11-16 | 低（未解锁） |
| 364 | stateos | StateOS: The Political Sandbox | Simulation/Strategy/EA | 2026-11-16 | 低（未解锁；政治沙盒） |
| 365 | cardaire | Cardaire: Eternal Aces | RPG | 2026-11-16 | 低（未解锁；卡牌 RPG，内容薄） |
| 366 | pocketlegend | Pocket Legend : Inventory Roguelike Deckbuilder | Indie/Strategy | 2026-11-17 | 低（未解锁） |
| 367 | veltarum | Veltarum | Action | 2026-11-15 | 低（未解锁，页显 11-08 已过仍未开；内容偏轻） |

**复采日期分布**：`2026-11-12` × 3（#348/352/357）；`2026-11-13` × 9（#343/344/349/350/353/356/360/361）；`2026-11-14` × 4（#345/346/347/354）；`2026-11-15` × 5（#351/355/358/359/367）；`2026-11-16` × 4（#362/363/364/365）；`2026-11-17` × 1（#366）。合计 25。

---

## §5 未做 / 交接

### 本轮未做（按任务边界）

| 未做项 | 原因 | 交给谁 |
|------|------|------|
| 四维评分 | 25 个候选均无合格词库报告 | 候选分析员 phase B（采词后） |
| 6 条 SERP / 域名实测 | 只有进评分候选才跑；本轮 0 个进评分 | candidate analyst phase B |
| Trends 四项 | 同上（记「未取」，非不可判定） | phase B |
| 关键词采集 | 分析员不采词 | 关键词研究员（按 §4 名单与日期） |
| 成本/回本模型 | 依赖评分结果 | phase B |
| commit / push | 任务明确 MUST NOT | 主 Agent |

### 交接

- **给主 Agent**：§4 即采词入口。最早到期 **2026-11-12**（#348 The City / #352 Rusty Flagon / #357 CoffeeShop Simulator）；#344 Draemony 与 #57 重复，采词后建议合并两行。
- **给关键词研究员**：按 §4 slug 采集，产出 `keyword-results/{slug}.md`。三个必须先核的点：
  1. **撞名**：`The City`、`Warlords`、`Vena`、`Draemony`（近音 dragon/doraemon/dreamms），锚定率 <30% 时先查别名，MUST NOT 直接判需求低；
  2. **内容薄候选**（#347/353/354/357/361/362/365/367）优先核「预估可建页数 ≥10」；
  3. **#344 已有旧报告**，重采时直接覆盖/更新 `keyword-results/Draemony.md`，保留旧 0 词记录作对照。
- **给候选分析员（phase B）**：采词后先过双门槛，再对过门候选跑 6 条 SERP + 域名探测 + Trends；`#367 Veltarum` 复采时顺带确认是否已解锁。

---

## §6 结论表（25 条）

| # | 游戏 | 结论 | 复采 | 证据（抓取 2026-11-09） |
|:--:|------|------|:--:|------|
| 343 | Direlands: Extraction | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | [Steam 4726670](https://store.steampowered.com/app/4726670/)：EA 11-06，0 条评测，$14.99；appdetails+商店页均 200 |
| 344 | Draemony | ⏳ 需采集（硬门槛通过；旧报告为发售前 0 词，不合格；与 #57 重复） | 2026-11-13 | [Steam 5452650](https://store.steampowered.com/app/5452650/)：EA 11-06，9 条评测（无好评率），$14.99；`keyword-results/Draemony.md`（2026-10-25，0 有效词） |
| 345 | Cursed Profit | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-14 | [Steam 2948120](https://store.steampowered.com/app/2948120/)：EA 11-07，2 条评测，$8.99 |
| 346 | ROMUL | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-14 | [Steam 4755250](https://store.steampowered.com/app/4755250/)：已发售 11-07，2 条评测，$8.99 |
| 347 | Coin Operated Carnage | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-14 | [Steam 1864710](https://store.steampowered.com/app/1864710/)：已发售 11-07，5 条评测，$7.99 |
| 348 | The City | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分；撞名重） | 2026-11-12 | [Steam 5388400](https://store.steampowered.com/app/5388400/)：EA 11-05，9 条评测，$19.99 |
| 349 | The Last Helm | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | [Steam 5179680](https://store.steampowered.com/app/5179680/)：EA 11-06，0 条评测，$8.49 |
| 350 | Please Handle Gently | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | [Steam 2210880](https://store.steampowered.com/app/2210880/)：EA 11-06，3 条评测，$10.39 |
| 351 | Vossarium | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-15 | [Steam 4684790](https://store.steampowered.com/app/4684790/)：已发售 11-08，0 条评测，$5.85 |
| 352 | Rusty Flagon | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-12 | [Steam 4660840](https://store.steampowered.com/app/4660840/)：EA 11-05，0 条评测，$5.59 |
| 353 | Gods of the Grid | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分；内容偏轻） | 2026-11-13 | [Steam 4911350](https://store.steampowered.com/app/4911350/)：已发售 11-06（无 EA 标），0 条评测，$5.59 |
| 354 | Graduate School Simulator | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-14 | [Steam 5201710](https://store.steampowered.com/app/5201710/)：已发售 11-07，0 条评测，$5.59 |
| 355 | Last Chickenburg | ⏳ 需采集（硬门槛通过；未解锁；无词库报告） | 2026-11-15 | [Steam 724930](https://store.steampowered.com/app/724930/)：`coming_soon=true`，页显 11-08（EA），价格/评测不可判定 |
| 356 | TechStore Simulator | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | [Steam 5467860](https://store.steampowered.com/app/5467860/)：EA 11-06，4 条评测，$15.29 |
| 357 | CoffeeShop Simulator | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-12 | [Steam 3162390](https://store.steampowered.com/app/3162390/)：EA 11-05，1 条评测，$11.69 |
| 358 | 天启异境 | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-15 | [Steam 3051060](https://store.steampowered.com/app/3051060/)：EA 11-08，0 条评测，$11.99 |
| 359 | Warlords | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分；撞名重） | 2026-11-15 | [Steam 5209760](https://store.steampowered.com/app/5209760/)：EA 11-08，2 条评测，$12.59 |
| 360 | Retro TV Tycoon | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | [Steam 5114030](https://store.steampowered.com/app/5114030/)：已发售 11-06，0 条评测，$9.59 |
| 361 | Decks of Valor | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | [Steam 5467310](https://store.steampowered.com/app/5467310/)：已发售 11-06，0 条评测，$4.99 |
| 362 | Abracademia | ⏳ 需采集（硬门槛通过；未解锁；无词库报告） | 2026-11-16 | [Steam 4145780](https://store.steampowered.com/app/4145780/)：`coming_soon=true`，页显 11-09，价格/评测不可判定 |
| 363 | Vena: Hex Automation | ⏳ 需采集（硬门槛通过；未解锁；无词库报告） | 2026-11-16 | [Steam 4165740](https://store.steampowered.com/app/4165740/)：`coming_soon=true`，页显 11-09，价格/评测不可判定 |
| 364 | StateOS | ⏳ 需采集（硬门槛通过；未解锁；无词库报告） | 2026-11-16 | [Steam 4114080](https://store.steampowered.com/app/4114080/)：`coming_soon=true`，页显 11-09（EA），价格/评测不可判定 |
| 365 | Cardaire: Eternal Aces | ⏳ 需采集（硬门槛通过；未解锁；无词库报告；内容薄） | 2026-11-16 | [Steam 4077320](https://store.steampowered.com/app/4077320/)：`coming_soon=true`，页显 11-09，价格/评测不可判定 |
| 366 | Pocket Legend | ⏳ 需采集（硬门槛通过；未解锁；无词库报告） | 2026-11-17 | [Steam 3129790](https://store.steampowered.com/app/3129790/)：`coming_soon=true`，页显 11-10，价格/评测不可判定 |
| 367 | Veltarum | ⏳ 需采集（硬门槛通过；未解锁且页显 11-08 已过；无词库报告） | 2026-11-15 | [Steam 5463460](https://store.steampowered.com/app/5463460/)：`coming_soon=true`，页显 11-08，价格/评测不可判定 |

---

## §7 规则闭环建议

1. **侦察员 appid 去重漏了「池内旧行无 appid」的情况**：#344 Draemony 与 #57 同 appid `5452650`，但 #57 行证据列没有 appid，仅按名称去重未命中。建议 `12-Profile-游戏侦察员` 补一条：去重 MUST 同时按 **appid** 与**规范化游戏名**双查；池内旧行缺 appid 时按名称命中后补记 appid，MUST NOT 只靠 appid。
2. **`coming_soon=true` 但页显发售日已过，需要单独状态**：#367 Veltarum 页显 2026-11-08 已过、`coming_soon` 仍为 true。建议在 Profile 的「阶段标注」里加一条：`coming_soon=true` 且页显发售日 ≤ 今天 → 记 `未解锁（延迟）`，复采时 MUST 复核解锁状态；**MUST NOT** 按页显日期推定已发售。
3. **「Need more user reviews to generate a score」≠ 差评**：本批 9 个候选有 1–9 条评测但 Steam 不给好评率。建议在 Profile 里写明该文案的机器读法（好评率 = 不可判定），避免下游把「没有百分比」当成 0% 或差评。
4. **发售前词库报告的应用期限**：`keyword-results/Draemony.md` 写「EA 2026-11-20」，实际 EA 改到 11-06，报告里的复采日期与前提全部失效。建议词库报告头 MUST 记 appid + 采集时商店页发售日，并在候选池行同步 appid，发售日变更时能自动发现报告过期。
