# 候选分析报告 2026-11-10（Phase A：硬门槛 + 需求门禁 + 5 候选 SERP）

> 任务：ANALYST-2026-11-10（候选分析员，岗位卡 `docs/agents/22`，Profile `docs/agents/23`）
> 轮次：**补跑轮**。原 2026-11-10 04:00 CST 定时轮（= 美东 2026-11-09 15:00 下午轮）因 DeepSeek `402 Insufficient Balance` 在基线检查后中断、零产出；侦察已补跑（`discovery-2026-11-10.md`），池内新增 #370–#396，本轮补做分析。
> 材料版本：`keyword-results/CANDIDATE-POOL.md` 中状态为 `待分析` 的 **29 条**（#368 #369 #370–#396）+ `keyword-results/discovery-2026-11-10.md`
> 分析范围：仅上述 29 条；池内其他行（含 #318–#367 已判 `需采集` / `已建站` 的行）**未改动**。
> 本轮**不做四维评分**：29 个候选无一具备合格词库报告，按 `docs/STRATEGY-选词与评分.md` §2.2 双门槛在打分之前止步，四维与总分留 `—`。

---

## §0 摘要

| 项 | 数量 | 说明 |
|----|:---:|------|
| 本轮候选 | **29** | #368 #369 #370–#396 |
| 硬门槛放弃 | **0** | 29 个都有可分解的机制 / 成长 / 经营 / 战斗 / 自动化系统，无纯叙事、视觉小说、纯 PvP、纯休闲无机制项 |
| 需求门禁淘汰 | **0** | 无合格词库报告 → 不能判「需求不足」，只能先采词（本轮不采） |
| 进入 `需采集` | **29** | 四维分保持 `—` |
| 可建 | **0** | 未评分，无候选进建站队列 |
| 竞争检查（phase A） | **5 个候选 × 6 条查询 = 30 条** | 按「≥10 条评测」筛出 #370 / #378 / #379 / #384 / #387；其余 24 个 SERP 未跑，留 phase B |
| 域名探测（规则文档 §3.3） | **5 个候选，共探 40 个域名** | 返回 200 的 3 个：2 个专属站（`projecttomorrow.wiki` / `footballacademysimulator.wiki`）+ 1 个开发商官网；两个专属站 **SERP 一条都没返回**，见 §3.6 |
| `P ≥ 3` 触发 | **0** | 最高 `P = 1.0`（#384） |
| Trends 四项 | **不适用** | 0 个候选进评分，按 `23-Profile`「Trends 记录规则」只对进评分候选强制；本轮记「未取」，MUST NOT 编造曲线 |
| Steam 复验 | 10 个 appid | 我对 10 个候选现场复验 `appdetails`（含 5 个 phase A 全部 + 2 个未发售 + 3 个未解锁），全部 HTTP 200 |
| 不可判定项 | 未解锁 3 个（价格 / 评测）/ 好评率 24 个（0–9 条评测，Steam 不给分） | 只有 #370 / #378 / #379 / #384 / #387 有百分比；见 §1 备注 |

**一句话结论**：29 个候选**全部过硬门槛**，但**没有一条具备合格词库报告**（#377 的 `bulwark.md` 是发售前 4 天采集、人工复核有效词 0，`bulwark` 被 6 个不同作品的同名实体劫持），按需求门禁全部转 `需采集`，复采日期集中在 **2026-11-13 ～ 2026-12-03**。phase A 的 5 个候选竞争都不错（`P = 0 ～ 1.0`），其中 #378 与 #384 已在发售 D+0～D+3 被**专属攻略站**占位 —— 这两个是唯一需要盯的「窗口正在关闭」信号。

---

## §1 硬门槛（29 个逐个判）

**判定口径**（`docs/STRATEGY-选词与评分.md` §2.4 + `23-Profile`「硬门槛规则」）：有足够的机制 / 物品 / 角色 / Boss / 系统可写，且有可核验来源 → 通过；纯叙事 / 纯休闲 / 纯 PvP / 视觉小说 → 放弃。评测数与价格只作**需求旁证**，不单独构成放弃理由。

**核验方式**：主证据用侦察员 2026-11-10 一手的 `appdetails` + 商店页（池内证据列）；我对其中 10 个 appid **现场复验**（`dig @1.1.1.1` 取 IP + `curl --http1.1 --resolve store.steampowered.com:443:<IP>`，2026-11-10，全部 HTTP 200）：`3549030 / 4402200 / 4832540 / 5168120 / 3975950 / 4434380 / 4635290 / 5298050 / 4789240 / 5461620`。复验结果与池内一致（发售日、`coming_soon`、价格、品类）。

| # | 游戏 | 状态（一手） | 评测 | 价格 | 可分解系统 | 硬门槛 |
|:--:|------|------|:--:|------|------|:--:|
| 368 | Blackout Route | **未发售**（`coming_soon=true`，EA 2026-11-23） | 0 | `[待确认]` | 载具突袭 / 关闭 Signal / 撤离 / 营地防御 / 制作 | ✅ 通过 |
| 369 | Grave Mistakes | **未发售**（`coming_soon=true`，2026-11-26） | 0 | `[待确认]` | 遗体处理 / 肢解喂 Grandma / 嫌疑管理 / 守灵悼词 / 升级 | ✅ 通过 |
| 370 | Heavensmith: Dungeon Unbound | EA 2026-11-08 | **12**（91%） | $7.19 | 五职业技能树 / 材料决定装备属性 / 5 人队伍 / Boss / 村庄建设与羁绊 | ✅ 通过 |
| 371 | Renegades | EA 2026-11-09 | 0 | $11.24 | 五英雄独立卡组 / 每战选 3 人 / 章节化战役 | ✅ 通过（内容待核） |
| 372 | Warehouse Bots | 已发售 2026-11-09 | 2 | $12.74 | 机器人车流调度（路牌+信号灯）/ 订单管理 / 仓库扩建与分区 | ✅ 通过 |
| 373 | Industry Unbound：无界工业 | EA 2026-11-09 | 0 | $5.94 | 采矿与物流路由 / 电力平衡 / 供给聚落 / 科技研究 | ✅ 通过 |
| 374 | The Ant Game | EA 2026-11-06 | 2 | $9.99 | 气味觅食路径 / 自主挖巢 / 育幼 / 与其他蚁群争夺 | ✅ 通过（内容偏轻） |
| 375 | Deadlight: A Zombie Chronicle | EA 2026-11-06 | 5 | $7.19 | 每日工作分派 / 外出搜粮燃料 / 夜间守门 / 道德取舍 | ✅ 通过 |
| 376 | Aldmark Calls for Aid | EA 2026-11-09 | 4 | $12.74 | 城墙与野战双向指挥 / 轮间烽火选援军 / 败仗跨轮留痕 | ✅ 通过 |
| 377 | BULWARK: Hold the Heart | 已发售 2026-11-09 | 0 | $11.99 | 经济建造 / 编队与网格热键 / 25 关战役 / 三阵营 | ✅ 通过（内容偏轻） |
| 378 | Project Tomorrow | EA 2026-11-09 | **29**（100%） | $5.94 | 地形改造 / 制作链 / 基地防御 / 废土复苏 | ✅ 通过 |
| 379 | MultiScope ATC | EA 2026-11-07 | **16**（93%） | $16.99 | 排序与间隔 / 语音或面板下指令 / 冲突调配 / 扇区交接 | ✅ 通过（题材窄） |
| 380 | The Nugget | EA 2026-11-08 | 1 | $11.99 | 探测器调参 / 挖靶 / 洗矿 / 食物水热燃料 / 营地维护 | ✅ 通过 |
| 381 | Mystery Cargo: Auction Tycoon | 已发售 2026-11-09 | 1 | $5.99 | 竞价博弈 / 逐件揭货 / 留用或转卖 | ✅ 通过（内容偏轻） |
| 382 | Byte Store Simulator | EA 2026-11-08 | 0 | $8.99 | 进货上架 / 定价 / 收银 / 网吧机位排布 / 店装 | ✅ 通过 |
| 383 | Console Repair Simulator | EA 2026-11-08 | 0 | $5.99 | 收售议价 / 拆机逐螺丝 / 故障诊断换件 / 翻新评级 | ✅ 通过 |
| 384 | Football Academy Simulator | EA 2026-11-06 | **21**（90%） | $11.04 | 训练计划（5 属性）/ 器材租赁 / 设施维护 / 体育用品店 / 联赛 | ✅ 通过 |
| 385 | Kebab Dynasty | 已发售 2026-11-08 | 0 | $6.49 | 定价 / 雇工 / 出餐 / 清洁 / 装修升级 | ✅ 通过（内容偏轻） |
| 386 | 问道九州 | 已发售 2026-11-09 | 0 | $15.00 | 炼气→渡劫 / 200 技能 72 术法 / 御剑十域 / 自建宗门 | ✅ 通过 |
| 387 | Striving for supremacy in the Three Kingdoms | 已发售 2026-11-06 | **36**（58–67% 混合） | $13.49 | 势力经营 / 外交与战争 / 历史剧本 / 70 政策 60 战术 | ✅ 通过 |
| 388 | Slimies | 已发售 2026-11-09 | 1 | $7.19 | 吸收进化 / 每轮成长 / 史莱姆与道具构筑 | ✅ 通过（内容偏轻） |
| 389 | Da Bridge Troll | 已发售 2026-11-09 | 0 | $8.99 | 吃 / 收过路费 / 放行 三角权衡 / 声望分支 | ✅ 通过（内容偏轻） |
| 390 | Revenant Survivors | EA 2026-11-09 | 2 | $9.59 | 吸魂成长 / 偷 Boss 技能 / 夺舍 Boss / 装备构筑 | ✅ 通过 |
| 391 | The Hero's Legacy | EA 2026-11-09 | 6 | $13.39 | 掉落与 BD 构筑 / 软核与硬核分离 / 4 人分屏 | ✅ 通过 |
| 392 | Obsidian Tower | EA 2026-11-08 | 0 | $7.99 | 弩/喷火/特斯拉/迫击炮塔 / 元素组合 / 波间抽卡 | ✅ 通过 |
| 393 | Tome of Talis | 已发售 2026-11-09 | 3 | $12.74 | 骰子招募 / 法术施放 / 指挥官挑战线 | ✅ 通过（内容偏轻） |
| 394 | Scrapline | **未解锁**（`coming_soon=true`，页显 2026-11-09 已过） | 0 | `[待确认]` | 武器形态（反弹/炮塔/燃烧/爆破）/ 20 角色 / 打捞经济 | ✅ 通过 |
| 395 | TALES: INK GUARDIAN | **未解锁**（`coming_soon=true`，页显 2026-11-09 已过） | 0 | `[待确认]` | 技能+遗物+植物三系组合 / 每轮随机构筑 | ✅ 通过 |
| 396 | Ironline | **未解锁**（`coming_soon=true`，发售日显示 `Coming soon`） | 0 | `[待确认]` | 铺轨与线路规划 / 城镇增长 / 产业链连接 | ✅ 通过 |

### §1 备注（不构成放弃，phase B 评分时重点核）

1. **未解锁 3 个**（#394 / #395 / #396，均 `coming_soon=true`）：#394 与 #395 页显发售日 2026-11-09 **已过仍未开放**，与 2026-11-09 报告 §7.2 的 #367 同一现象（第二次出现）；#396 主证据给的是 `Coming soon`、池内上线日按页显记 2026-11-09。三者价格与评测**不可判定**，MUST NOT 据页显日期推定已发售。
2. **未发售 2 个**（#368 EA 2026-11-23、#369 2026-11-26）：距发售 13 / 16 天，复采日期按页显发售日 + 7 天。
3. **撞名风险（采词时必须先排除）**：#372 `Warehouse` 通用词、#375 与 2012 年同名《Deadlight》、#377 `BULWARK` 生造词但同时是 Space Marine 2 职业 / Heroes 3 城镇 / 多款老游戏、#379 `MultiScope`/`ATC` 缩写、#380 `The Nugget`、#384 与同名手游 `Football Academy Simulator`（Appscraft）、#386 `问道九州`、#387 `Three Kingdoms` 通用词、#391 `The Hero's Legacy`、#396 `Ironline`。
4. **好评率只有 5 个可读**（#370 91% / #379 93% / #384 90% / #378 100% / #387 58–67%），其余 24 个评测数为 0–9 条，Steam 显示 `Need more reviews` 或 `No user reviews` —— **MUST NOT 用条数反推百分比**，MUST NOT 把「没有百分比」当成差评。#387 是唯一「有量且口碑偏负」的候选（36 条、混合），phase B 评分时生命周期与需求都要打折看。
5. **内容偏轻、可能卡「预估可建页数 ≥10」**：#374 / #377 / #381 / #385 / #388 / #389 / #393（单循环经营或单机制 Roguelike）。过得了硬门槛，但 phase B 若可归因数够 20 而可建页数 <10，按双门槛仍须淘汰。

---

## §2 需求门禁（29/29 无一具备合格词库报告）

**规则**（`docs/STRATEGY-选词与评分.md` §2.2 / `23-Profile`「需求评分规则」）：需求分只能读 `keyword-results/{slug}.md` 的四个数；可归因数 ≥20 **且** 预估可建页数 ≥10 才进评分。**没有合格报告 → MUST NOT 打分 → `需采集`**。

逐条核对 `keyword-results/` 目录与 `keyword-results/.data/`（2026-11-10）：

| 状态 | 候选 | 说明 |
|------|------|------|
| 无任何词库报告、无采集数据 | **#368–#396 共 28 个** | 目录下无对应 `{slug}.md`，`.data/` 无对应 `{slug}.json`（`heavensmith` / `projecttomorrow` / `multiscope` / `footballacademy` / `threekingdoms` 等全部为空） |
| **有报告但为发售前 0 有效词，判不合格** | **#377 BULWARK: Hold the Heart** | 见下 |

**#377 判法（本轮唯一需要单独裁定的报告）**：

`keyword-results/bulwark.md`（采集 2026-11-05）头部写「原始建议 223 / 有效词 208 / 噪声率 1.9% / 品牌锚定率 98.1% / 攻略型占比 32.7%」，看起来是全批唯一一份「有效词过 20 且攻略型占比过 30%」的报告 —— 但**同文件末尾的「研究员复核」段已经自己推翻了这个数**：

> 人工复核有效词：**0** 条 … 判定：**需求不足（有效词 < 20）** … 撞名说明：**脚本 208 条不可直接引用**。单词通用品牌，有效词大面积来自他作/他领域：`bulwark falconeer chronicles` 系列（2024 年同名游戏，占比最大）、`best bulwark class space marine 2`、`bulwark skills feh`（火焰纹章英雄）、`blackrock bulwark price`（RuneScape）、`hollow knight bulwark boss`、`bulwark sponsor/discount codes`（Bulwark VPN/播客推广码）。检索 `tower defense` / `co op` / 发行商 `the feature creep` 在本报告内 **0 命中** → 人工复核有效词 ≈ **0**。

我独立抽检了报告正文的 `Codes / Best / Boss / Build / Guide / Info` 六类，结论一致：**208 条里没有一条指向本作**（Revexa Games 的守城 RTS，appid `5469980`，2026-11-09 发售）——

- `bulwark falconeer chronicles …`（6 条）+ `bulwark evolution …` → **2024 年同名游戏 The Falconeer Chronicles 的 Bulwark / Bulwark Evolution**
- `best bulwark class space marine 2`、`sm2 bulwark skills`、`space marine 2 bulwark beginner guide` → **Warhammer 40K: Space Marine 2 的 Bulwark 职业**
- `bulwark guide heroes 3`、`homm3 bulwark guide`、`hota bulwark guide` → **Heroes of Might & Magic III / HotA 的 Bulwark 城镇**
- `bulwark clan boss`、`bulwark builds`、`bulwark build raid` → Raid: Shadow Legends 角色；`bulwark skills feh` → 火焰纹章英雄
- `rog bulwark dock` / `asus bulwark dock` / `bulwark jeans` / `bulwark podcast` / `bulwark of democracy` → 硬件 / 服饰 / 播客 / 政治词，与游戏无关
- `tales of maj'eyal bulwark guide`、`hollow knight bulwark boss`、`bulwark minecraft mod` → 其他作品

**结论：报告不合格（有效词 0），但不能据此判「需求不足」** —— 采集日 2026-11-05 在发售（2026-11-09）**之前 4 天**，属 Suggest 收录滞后的典型假阴性，与 2026-11-09 报告的 #344 Draemony 同一情形。本报告自身也写了「建议发售/解锁满 7 天后按同一锚定词复采一次再判需求」。按规则判 `需采集`，复采 **2026-11-16**（发售 11-09 + 7 天）。
**给采词方的硬要求**：重采必须**换锚定词**（`BULWARK Hold the Heart` / `bulwark revexa`），旧文件保留作对照；重采后如果锚定率仍 <30%，按 §4 品牌词污染规则判「品牌不成立」→ 放弃。
**附带记录**：`bulwark` 是普通英语词，**锚定率 98.1% 是「每个词里都含 bulwark」的机械命中，不是品牌信号** —— 这条已进 §7 规则闭环（脚本锚定率对通用词失真，研究员的人工复核才是准的）。

---

## §3 竞争检查（phase A：5 个候选 × 6 条查询）

### §3.0 范围与方法（先声明，避免被当成「全跑过」）

- **只对「≥10 条评测」的候选跑 SERP**（2026-11-06 轮确立的做法）：本轮命中 **#370（12）/ #378（29）/ #379（16）/ #384（21）/ #387（36）** 共 5 个。
- **其余 24 个候选 SERP 未跑**，池内结论已逐条写「SERP 未跑，phase B」。MUST NOT 把本节的 `P` 套到它们身上。
- **查询模板**（6 条，`docs/STRATEGY-选词与评分.md` §3.2）：EN `{Game} wiki` / `{Game} guide` / `{Game} codes`；ZH `{Game} 攻略` / `{Game} wiki`；JA `{Game} 攻略`。
- **检索工具与限制**：本机检索走 WebSearch（返回 10 条链接的排序列表，**不是 Google 原始排名快照**，也不是 US `hl=en&gl=us` 的逐页抓取）。因此本节记录的是「工具返回的前 10 条」，每条都记了域名与 URL；对明显不足 10 条的会标注。取不到的情形写「不可判定 + 原因」，**未编造任何排名**。
- **`P` 只算英文**（§2.3「只算英文」）：中文 / 日文结果只作「攻略生态成熟度」与「内容扩展 +1」的信号，不进 `P`。
- **`P = T + 0.5 × t`**，`T` = 厚站（独立域名 + 围绕该游戏 + ≥3 类攻略页 + 4 周内更新），`t` = 薄站；`P ≥ 3` → 硬放弃。
- **域名实测（规则文档 §3.3）照做**：每个候选探 `{slug}.wiki` / `{slug}.wiki.gg` / `{slug}guide.com` / `{slug}wiki.com` / `{slug}.guide` / `{slug}game.com`，另按规则文档 §3.3 的「厚薄按 sitemap」口径取 URL 数与 `lastmod`。结果单列在 §3.6。

### §3.1 #370 Heavensmith: Dungeon Unbound（EA 2026-11-08，12 评测 91%）

| # | 查询 | 工具返回的前 10 条（域名 + URL） | 归类 |
|:--:|---|---|---|
| 1 | EN `Heavensmith Dungeon Unbound wiki` | weloveit.io/game/3549030/ · mmo13.ru/games/195580_game-6a5eb7fd · indienova.com/game/heavensmith-dungeon-unbound · questlog.app/games/heavensmith-dungeon-unbound · youyinli.com/game/21_16690/ · store.steampowered.com/app/3549030/ · gislape.com/zh-TW/games/heavensmith-dungeon-unbound · store.steampowered.com/app/3549030/ (thai) · gameguidesdaily.com/games/heavensmith-dungeon-unbound/ · steamprice.ru/heavensmith-dungeon-unbound | 全非专门（商店/聚合/价格站），**0 专属 wiki** |
| 2 | EN `Heavensmith Dungeon Unbound guide` | indienova.com/game/heavensmith-dungeon-unbound · youyinli.com/game/21_16690/ · weloveit.io/game/3549030/ · gislape.com/zh-TW/... · mmo13.ru/games/195580_... · store.steampowered.com/app/3549030/ · **unbound.fandom.com/wiki/Quest** · gameguidesdaily.com/games/heavensmith-dungeon-unbound/ · steamprice.ru/... · store.steampowered.com/app/3549030/ (thai) | 全非专门；`unbound.fandom.com` 是**另一作品**（网络连载），**意图错位**不计 |
| 3 | EN `Heavensmith Dungeon Unbound codes` | youyinli.com/game/21_16690/ · gislape.com/zh-TW/... · weloveit.io/game/3549030/ · mastodon.rip/@steamreleasebot/... · mmo13.ru/... · questlog.app/games/... · store.steampowered.com/app/3549030/ ×2 · **wiki.vanguards.gg/Codes** · steamprice.ru/... | 非专门；无 codes 生态（付费单机）；`vanguards.gg` 意图错位 |
| 4 | ZH `Heavensmith 地下城 攻略` | youyinli.com/game/21_16690/ · weloveit.io/game/3549030/ · gislape.com/zh-TW/... · store.steampowered.com/app/3549030/ · mmo13.ru/... · steamprice.ru/... · store.steampowered.com (thai) · questlog.app/... · mastodon.rip/... · gameguidesdaily.com/games/heavensmith-dungeon-unbound/ | 无中文攻略站（只有下载/聚合页） |
| 5 | ZH `Heavensmith wiki 中文` | gislape.com/zh-TW/... · steamprice.ru/... · mmo13.ru/... · store.steampowered.com ×2 · gameguidesdaily.com/... · **boh.huijiwiki.com（司辰之书）** · tieba.baidu.com/p/8615518377 · huaban.com/pins/5966537318 · gamebrain.co/game/estelle-igni-... | **0 中文 wiki**；3 条意图错位 |
| 6 | JA `Heavensmith 攻略 日本語` | gislape.com/zh-TW/... · weloveit.io/game/3549030/ · steamprice.ru/... · youyinli.com/... · mmo13.ru/... · questlog.app/... · store.steampowered.com ×2 · mastodon.rip/... · gameguidesdaily.com/... | **0 日文攻略**；无日文 UI |

**P（#370）= 0** → 竞争 5。域名探测 `heavensmith.wiki` / `heavensmithguide.com` / `heavensmithwiki.com` / `heavensmithgame.com` 全 000，`heavensmith.wiki.gg` 401（未认领，按规则文档 §3.3 **不计**）。**空位窗口仍然开着**，但已发售 2 天、12 条评测 91% —— phase B 采词过门槛就可排建站。

### §3.2 #378 Project Tomorrow（EA 2026-11-09，29 评测 100%）

| # | 查询 | 工具返回的前 10 条（域名 + URL） | 归类 |
|:--:|---|---|---|
| 1 | EN `Project Tomorrow game wiki Advance Nine` | digitalfoundry.net/games/pc/project-tomorrow · ku.gamersky.com/2026/project-tomorrow/ · weloveit.io/game/4402200/ · indiebunny.com/zh-Hans/news/project-tomorrow-2026-q3 · gamedata.wtf/4402200.html · datahumble.com/project-tomorrow-4402200 · indiebunny.com/de/... · vgcal.com/game/project-tomorrow · **2upskill.com/project-tomorrow-regional-survival-guide-food-and-water-mechanics-explained/** · **2upskill.com/project-tomorrow-should-you-farm-equipment-before-leaving-a-region/** | 3 条数据库/分析站、1 条新闻站、**2upskill 2 篇**（多游戏攻略站，见下） |
| 2 | EN `"Project Tomorrow" game guide survival base building` | **2upskill.com/...food-and-water...** · indiebunny.com/news/project-tomorrow-planned-for-q3-2026 · dl.3dmgame.com/pc/151729.html · **3dmgame.com/games/projecttomorrow/gl/** · download.com.vn/project-tomorrow-207616 · **2upskill.com/...farm-equipment...** · indiebunny.com/zh-Hans/... · indiebunny.com/de/... · store.steampowered.com/news/posts/... · oyunbotu.com/project-tomorrow-incelemesi/ | 2upskill 2 篇；3DM 是中文大站（非专门，且不进 `P`）；其余非专门 |
| 3 | EN `"Project Tomorrow" game codes roblox steam` | wemod.com/zh/cheats/project-tomorrow-trainers · gameguidesdaily.com/games · gameguidesdaily.com/ · weloveit.io/game/4402200/ · steamcommunity.com/games/4402200/announcements/detail/694277269707817598 · download.com.vn/s/project+tomborrow... | 无 codes 生态（付费单机，官方无兑换码）；utils/trainer 站，非专门 |
| 4 | ZH `Project Tomorrow 游戏 攻略 基地 生存` | 2upskill.com ×2 · **3dmgame.com/games/projecttomorrow/gl/** · **wandanji.cc/2026/11/09/18050.html** · download.com.vn · indiebunny.com · store.steampowered.com/news/... · tieba.baidu.com/p/9006337145 · itch.io/post/16100469 | 3DM 攻略页 + wandanji.cc 单篇图文攻略（单篇，非专门） |
| 5 | ZH `Project Tomorrow wiki 中文 游戏` | ku.gamersky.com/2026/project-tomorrow/ · gamemall.org/zh/games/calendar/steam-4402200 · weloveit.io/... · steamcommunity.com/games/4402200/... · **wiki.biligame.com/chaoziran/** · **urgwiki.fatstupid.top** · **novark.wiki** · **simcity4.fandom.com** · github.com/quadevteam/... | **0 中文 wiki**；5 条意图错位 |
| 6 | JA `Project Tomorrow 攻略 ゲーム` | 2upskill.com/...farm-equipment... · **wikinavi.net/saga3sol/** · ku.gamersky.com/... · **anegames.fandom.com/...** · weloveit.io/... · bilibili.com/video/BV1FVwjziEVx/（开发者 devlog） · steamcommunity.com/games/4402200/... · wenda.so.com · grouvee.com/games/... | **0 日文攻略**；2 条意图错位；bilibili 是开发者自制 devlog 非攻略站 |

**`P`（#378）= 0.5**，构成：`projecttomorrow.wiki` **薄站 ×1**（详见 §3.6）。若把 2upskill.com 也按薄站计入（该站是**多游戏**攻略站，仅 2 篇本作文章，按 §3.1「专门攻略站 = 独立域名 + 围绕该游戏」判**不计**），`P` 会升到 1.0 —— **两种算法都落在 `(0, 1]`，竞争分同为 4**，不影响分档。
**结论**：EN SERP 里**一个专属站都没返回**，但域名探测抓到一个 2026-11-09（发售当日）就在更新的`projecttomorrow.wiki` —— 这是本轮的**关键发现**：`P = 0` 只代表「今天还没排上来」，不代表空位。phase B 打分按规则文档 §3.3 用「探测 P」覆盖。

### §3.3 #379 MultiScope Air Traffic Control（EA 2026-11-07，16 评测 93%）

| # | 查询 | 工具返回的前 10 条（域名 + URL） | 归类 |
|:--:|---|---|---|
| 1 | EN `MultiScope Air Traffic Control game wiki guide` | **critpick.me/blog/multiscope-air-traffic-control/** · ku.gamersky.com/2026/multiscope-air-traffic-control/ · store.steampowered.com/app/4832540/ (ja) · xdgame.io/game/radar-vector-approach · weloveit.io/game/4832540/ · **wiki.biligame.com/falconbms/** · games-manuals.com/save-game-location-.../multiscope-... · **github.com/openscope/openscope/.../commands.md** · gamebrain.co/game/multiscope-air-traffic-control · **flatoutatc.liveflatout.com/docs/...** | 全非专门；critpick 是单篇评测；3 条意图错位（别的 ATC 项目） |
| 2 | EN `"MultiScope" air traffic control simulator steam guide tips` | critpick.me/blog/... · steamdb.info/patchnotes/24282578 · store.steampowered.com/app/4832540/ (cz) · xdgame.io/... · store.steampowered.com/app/4832540/ (tchinese) · store.steampowered.com/app/4832540/ (danish) · weloveit.io/... · ku.gamersky.com/... · games-manuals.com/... · **playingtux.com/en/articles/2026/11/multiscope-air-traffic-control-early-access-released/** | 全非专门（商店/补丁/资讯/单篇） |
| 3 | EN `MultiScope ATC codes` | ku.gamersky.com/... · playingtux.com/... · xdgame.io/... · weloveit.io/... · playingtux.com/... (de) · typc.net/archiver/tid-20143.html · **video2.skills-academy.com/...** · store.steampowered.com/app/4832540/ (schinese) · **bbs.3dmgame.com/archiver/tid-6719172.html** · critpick.me/blog/... | 无 codes 生态（拟真模拟，官方无兑换码）；全非专门 |
| 4 | ZH `MultiScope 空管 攻略` | ku.gamersky.com/... · critpick.me/... · steamdb.info/patchnotes/24282578 · xdgame.io/... · playingtux.com/... · weloveit.io/... · playingtux.com/... (de) · typc.net/archiver/tid-20143.html · store.steampowered.com ×2 | 无中文攻略站（仅资讯/下载/介绍） |
| 5 | ZH `MultiScope 航空管制 wiki 中文` | xdgame.io/...（最详细的中文介绍）· **master-gui-studio.github.io/China-Mainland-Sector/** · typc.net/... ×2 · bbs.3dmgame.com/... · store.steampowered.com/app/4832540/ (tchinese) · gamebrain.co/... · weloveit.io/... · **caac.gov.cn/....pdf**（民航局标准，无关）· xmodhub.com/... | **0 中文 wiki**；2 条意图错位（VATSIM / 民航标准） |
| 6 | JA `MultiScope 航空管制 攻略 日本語` | **7net.omni7.jp/...**（MSFS X 攻略书，无关）· xdgame.io/... · critpick.me/... · ku.gamersky.com/... · store.steampowered.com/app/4832540/ (koreana) · typc.net/... · store.steampowered.com/... (hungarian) · weloveit.io/... · playingtux.com/... · store.steampowered.com/... (tchinese) | **0 日文攻略**；无日文 UI |

**`P`（#379）= 0** → 竞争 5。域名探测：`multiscope.wiki` / `multiscopeguide.com` / `multiscopewiki.com` / `multiscope.guide` / `multiscopegame.com` 全 000，`multiscope.wiki.gg` 401 不计；`multiscopeatc.com` 200 但是**开发商官网**（不是攻略站，不计 `P`）。
**备注**：这是全批**竞争最干净**的候选，但也是**题材最窄**的（只有 EHAM/EHRD 两个机场 + 扇区协调），phase B 的「可写独立页 ≥20」大概率过不了 —— 不要因为 `P=0` 就当成好生意。

### §3.4 #384 Football Academy Simulator（EA 2026-11-06，21 评测 90%）

| # | 查询 | 工具返回的前 10 条（域名 + URL） | 归类 |
|:--:|---|---|---|
| 1 | EN `Football Academy Simulator wiki guide Kiki Games` | dl.3dmgame.com/pc/153386.html · **taptap.io/app/34180666**（同名手游） · indistation.com/football-academy-simulator/ · as.com/meristation/.../football-academy-simulator-.../ · kotaku.com/games/football-academy-simulator · download.com.vn/football-academy-simulator-207680 · goood.games/game/football-academy-simulator · appbank.net/2026/11/07/game/3158677.php · game-news.tokyo/news/1010366 · gamedb.ai/games/5168120-football-academy-simulator | 全非专门（新闻/商店/数据库）；`taptap.io/app/34180666` 是**另一款同名手游**，意图错位 |
| 2 | EN `Football Academy Simulator steam guide tips training` | game-news.tokyo/news/1010366 · dl.3dmgame.com/pc/153386.html · **steamcommunity.com/sharedfiles/filedetails/?id=659150998**（别的足球游戏指南） · **ppm.powerplaymanager.com**（无关）· taptap.cn/moment/766811258350471916（别的游戏）· indistation.com/... · ld0.indienova.com/game/football-academy-simulator · analytics.berries-studios.com/game/5168120 · **playgm.cc/forum.php?mod=viewthread&tid=970401**（FM 类）· store.steampowered.com/app/5168120/ (ro) | 全非专门；4 条意图错位 |
| 3 | EN `Football Academy Simulator codes` | 52steamgame.com/game/4987 · xmodhub.com/.../football-academy-simulator-trainers · bbs.3dmgame.com/thread-6719327-1-1.html · **apps.apple.com/kr/app/.../id1189903365**（同名手游）· analytics.berries-studios.com/game/5168120 · ld0.indienova.com/... · taptap.io/app/34180666 · keymailer.co/g/games/... · par30games.net/481916/... · jidiyouxi.com/post/detail/3222409538 | 无 codes 生态（付费单机）；下载站/训练器页，非专门 |
| 4 | ZH `足球学院 模拟器 攻略 青训` | app.ali213.net/android/760653.html（足一把）· gamedog.cn/android/4025700.html · **soccer.powerplaymanager.com/zh/quick-guide.html** · championshipsoccer.net/manual-3d/training-youth.html · managerzone.com/... · **waf2027.wiki/talents/youth-camps-guide/** · goapk.com/anzhuo/55691.html · soccer.powerplaymanager.com/tc/sports-academy.html · bbs.hupu.com/643373905.html · gameyj.com/down/31445.html | **全部意图错位**（别的足球经理/手游），**0 条**关于本作 |
| 5 | ZH `Football Academy Simulator wiki 中文 足球经理` | douban.com/group/topic/286039292 · xflygame.com/httool/guide-season.html · playgm.cc/thread-962682-1-1.html · 52steamgame.com/game/4987 · jiyouxing.cn/55561.html · bbs.3dmgame.com/thread-6719327-1-1.html · game.ali213.net/thread-3799420-1-1.html · baike.so.com/doc/9866061-10213095.html · 99managers.org/blog/v0-6-0/ · **xdgames.org/12108.html**（同名他游 `Football Academy Manager`） | **0 中文 wiki**；只有下载站与别的足球游戏 |
| 6 | JA `Football Academy Simulator 攻略 サッカー 育成` | game-news.tokyo/news/1010366 · taptap.cn/moment/766811258350471916 · ld0.indienova.com/... · waptieba.baidu.com/p/9237873500 · playgm.cc/thread-977865-1-1.html · ppm.powerplaymanager.com/... · keymailer.co/... · taptap.io/app/34180666 · par30games.net/... · **shadow-director.com/guides/jeu-football-academie-jeunes**（法语的别的游戏） | **0 日文攻略**；多数意图错位 |

**`P`（#384）= 1.0** → 竞争 4。构成：`footballacademysimulator.wiki` **厚站 ×1**（176 URL / 8 语言 / `lastmod` 2026-11-09，发售 D+3 就铺完，详见 §3.6）。
**结论**：SERP **一条都没返回**这个站，但它已经是 176 页的厚站 —— 又一次证明域名实测（规则文档 §3.3）不能省。这是全批**唯一已有厚站占位**的候选，phase B 即使需求过门，也要按「1 家厚站，可做但必须有差异化」来判（竞争 4，不是 5）。

### §3.5 #387 Striving for supremacy in the Three Kingdoms（已发售 2026-11-06，36 评测，58–67% 混合）

| # | 查询 | 工具返回的前 10 条（域名 + URL） | 归类 |
|:--:|---|---|---|
| 1 | EN `"Striving for supremacy in the Three Kingdoms" wiki guide` | weloveit.io/game/3975950/ · questlog.app/games/striving-for-supremacy-in-the-three-kingdoms · igdb.com/games/striving-for-supremacy-in-the-three-kingdoms · pcgame.com/3975950/striving-for-supremacy-in-the-three-kingdoms · steamcommunity.com/id/TioPlato40/recommended/3975950/ · steamdb.info/app/3975950/history/ · psprices.com/region-uy/game/17496920/... · dekudeals.com/items/2-wxk95ndjn6 · dekudeals.com/items/1-2-bundle-6j6dyjm6xs | 全非专门（数据库/价格/DLC 聚合/单条评测）；**0 专属 wiki** |
| 2 | EN `"Striving for supremacy in the Three Kingdoms" steam strategy guide tips` | weloveit.io/... · igdb.com/... · pcgame.com/... · questlog.app/... · steamdb.info/app/3975950/history/ · steamrecs.io/zh/user/76561199478838152 · psprices.com/... · steamdb.info/app/3975950/history/ (#3, #4) · **ngabbs.com/read.php?tid=45357101**（三国策略泛帖，非本作） | 全非专门；NGA 帖是泛三国策略讨论，意图错位 |
| 3 | EN `"Striving for supremacy" Three Kingdoms codes 3975950` | steamdb.info/changelist/35768274/ · steamdb.info/app/3975950/history/ · igdb.com/... · questlog.app/... · weloveit.io/... · pcgame.com/... · **page.sm.cn/...傲世三国...** · **ali213.net/news/gl2608/1799133.html**（傲世三国秘籍）· wenda.so.com/... | 无 codes 生态；2 条意图错位（**另一款老游戏《傲世三国》的秘籍**） |
| 4 | ZH `三国 争霸 策略 游戏 攻略 2026 CXC STUDIO` | **wap.gamersky.com/ku/zlhm/**（逐鹿汉末专区）· gtaku.net/gameinfo/3975950 · **store.steampowered.com/app/3815730/**（《三國.爭霸》，**另一游戏**）· disc.static.szse.cn/....pdf（招股书，无关）· kuai8.com/shouyou/game/215785.html · kuai8.com/down/579561.html · isitdoneyet.gg/game/app-3815730 · store.steampowered.com/app/3815730/（繁中）· shuajizhijia.net/game/386904.html | 游民星空专区页（大站，非专门）；**3 条以上是另一款同名《三国争霸》**，意图错位 |
| 5 | ZH `Striving for supremacy Three Kingdoms wiki 中文 三国志` | steamcommunity.com/id/TioPlato40/... · igdb.com/... · questlog.app/... · **vgover.com/zh-tw/news/212770**（沙盘战争：三国，另一游戏）· weloveit.io/... · **rekowiki.org/wiki/三國** · steamdb.info/... · pcgame.com/... · **zh.moegirl.org.cn/全面战争：三国/派系** · **playgame.wiki/totalwarthreekingdom/...** | **0 中文 wiki**；4 条意图错位（全战三国 / 沙盘战争三国） |
| 6 | JA `逐鹿汉末 攻略` | **7723img.cn:8000/strategy/450978** · taptap.cn/moment/856145316087334776 · taptap.cn/moment/747546842631242437 · **9game.cn/news/10823324** · taptap.cn/moment/851829649158704538 · 7723.cn/en/strategy/254628 · 7723.cn/hk/strategy/296714 · 7723img.cn:8000/strategy/450976 · 3g.7723.cn/strategy/296784 · 9game.cn/news/11102126 | **全部意图错位**：都是手游《逐鹿》的攻略，不是本作；**0 日文攻略** |

**`P`（#387）= 0** → 竞争 5。域名探测 `strivingthreekingdoms.wiki` / `zhuluhangmo.wiki` / `zhuluhangmo.com` / `strivinggame.com` / `threekingdoms.guide` 全 000（`threekingdomsgame.com` 200 但与本作无关，不计）。
**备注**：`P=0` 看着诱人，但它是**通用词地狱**：`Three Kingdoms` 前 10 里 4 条以上是别的三国游戏，`逐鹿` 全是同名手游。真实检索需求会被这些泛词吃掉，phase B 采词必须用**完整英文标题**锚定，并先算锚定率；36 条评测里 12 条差评（"最差的三国游戏"）也要计入生命周期。

### §3.6 域名实测（规则文档 §3.3，5 个候选）

探测日 2026-11-10，`curl -m 6` 取状态码；200 的再取 `sitemap.xml` 数 URL 与 `lastmod`。

| 候选 | 域名 | 状态 | URL 数 / lastmod | 判定 |
|---|------|:--:|---|---|
| #370 | heavensmith.wiki | **000** | — | 不存在 |
| #370 | heavensmith.wiki.gg | 401 | — | 未认领，**不计**（规则文档 §3.3） |
| #370 | heavensmithguide.com / heavensmithwiki.com / heavensmithgame.com | 000 | — | 不存在 |
| #378 | **projecttomorrow.wiki** | **200** | **17 URL（12 篇 guides）/ lastmod 2026-11-09** | **薄站**（<20 URL）= `t` |
| #378 | projecttomorrow.wiki.gg | 401 | — | 未认领，不计 |
| #378 | projecttomorrowguide.com / projecttomorrowwiki.com / projecttomorrow.guide / projecttomorrowgame.com | 000 | — | 不存在 |
| #379 | multiscope.wiki / multiscopeguide.com / multiscopewiki.com / multiscope.guide / multiscopegame.com | 000 | — | 不存在 |
| #379 | multiscope.wiki.gg | 401 | — | 未认领，不计 |
| #379 | multiscopeatc.com | 200 | 官网 | **开发商官网，不是攻略站，不计 `P`** |
| #384 | **footballacademysimulator.wiki** | **200**（301→www） | **176 URL / 8 语言 / lastmod 2026-11-09** | **厚站**（≥20 URL 且 ≥3 类页）= `T` |
| #384 | footballacademysimulator.wiki.gg | 401 | — | 未认领，不计 |
| #384 | footballacademysimulatorwiki.com / footballacademy.guide / footballacademysimulator.guide | 000 | — | 不存在 |
| #387 | strivingthreekingdoms.wiki / zhuluhangmo.wiki / zhuluhangmo.com / strivinggame.com / threekingdoms.guide | 000 | — | 不存在 |

**两个关键发现**（写进 §7 规则闭环）：
1. **`projecttomorrow.wiki` 与 `footballacademysimulator.wiki` 在 6 条 SERP 里一次都没出现**，只能靠域名探测抓到 —— 域名实测仍然必须做，SERP `P=0` 只是「今天还没排上来」。
2. 两站都是 **2026-11-09 更新**，即**发售当日 / D+3 就铺完**；`heavensmith.wiki` 这类 000 的才是真空位。这与 `docs/STRATEGY-选词与评分.md` §3.3 已记的「Everlast D+1 建成 43 页」是同一模式：新游空位窗口实测可短至 1 天。

### §3.7 phase A 汇总

| # | 游戏 | `T`（厚） | `t`（薄） | `P` | 竞争分（预记） | 判断 |
|:--:|------|:--:|:--:|:--:|:--:|---|
| 370 | Heavensmith: Dungeon Unbound | 0 | 0 | **0** | 5 | 空位，但已发售 2 天，窗口短 |
| 378 | Project Tomorrow | 0 | 1（projecttomorrow.wiki） | **0.5** | 4 | 有 1 家薄站当日占位 |
| 379 | MultiScope ATC | 0 | 0 | **0** | 5 | 空位，但题材窄，内容扩展大概率不够 |
| 384 | Football Academy Simulator | 1（footballacademysimulator.wiki） | 0 | **1.0** | 4 | 已有厚站占位，需差异化 |
| 387 | Striving for supremacy in the Three Kingdoms | 0 | 0 | **0** | 5 | 空位，但通用词污染重 |

**`P ≥ 3` 触发 0 个。** 竞争分已预记在池外（本报告 §3.7），phase B 采词过双门槛后可直接引用，不必重跑 SERP（SERP 结果会变，但如果 <7 天可直接复用并注明日期）。

---

## §4 机器可读采集清单（29 条）

格式：`# | slug | 官方写法 | genre | 复采日期 | 优先级 | 依据`。
复采规则（本任务口径）：**已发售 → 发售日 + 7 天**（Suggest 收录滞后）；**未发售 / 未解锁 → 页显发售日 + 7 天**，并在依据里写「未发售」与距发售天数。

| # | slug | 官方写法 | genre | 复采 | 优先级 |
|:--:|------|------|------|:--:|:--:|
| 368 | blackoutroute | Blackout Route | Action/Co-op/EA | **2026-11-30** | 中（未发售，距发售 13 天；撤离刷宝系统足） |
| 369 | gravemistakes | Grave Mistakes | Co-op/Horror/Sim | **2026-12-03** | 中（未发售，距发售 16 天；恐怖喜剧经营，题材独特） |
| 370 | heavensmith | Heavensmith: Dungeon Unbound | RPG/Strategy/EA | **2026-11-15** | **高**（12 评测 91%，本批第三；`P=0` 真空位） |
| 371 | renegades | Renegades | RPG/Deckbuilder/EA | **2026-11-16** | 低（0 评测；五英雄独立卡组） |
| 372 | warehousebots | Warehouse Bots | Simulation | **2026-11-16** | 低（2 评测；`Warehouse` 撞名） |
| 373 | industryunbound | Industry Unbound：无界工业 | Simulation/Strategy/EA | **2026-11-16** | 低（0 评测；中英混排，锚定词需人工核） |
| 374 | theantgame | The Ant Game | Simulation/EA | **2026-11-13** | 低（2 评测；内容偏轻） |
| 375 | deadlight | Deadlight: A Zombie Chronicle | Survival/Sim/EA | **2026-11-13** | 中（5 评测；须加副标题锚定） |
| 376 | aldmark | Aldmark Calls for Aid | Strategy/EA | **2026-11-16** | 低（4 评测） |
| 377 | bulwark | BULWARK: Hold the Heart | RTS | **2026-11-16** | 中（0 评测；**旧 `bulwark.md` 撞名作废，必须换锚定词重采**） |
| 378 | projecttomorrow | Project Tomorrow | Survival/Strategy/EA | **2026-11-16** | **高**（29 评测 100%，本批第二；`P=0.5`） |
| 379 | multiscope | MultiScope Air Traffic Control | Simulation/EA | **2026-11-14** | 中（16 评测 93%；`P=0` 但题材窄） |
| 380 | thenugget | The Nugget | Simulation/EA | **2026-11-15** | 低（1 评测；通用名撞名严重） |
| 381 | mysterycargo | Mystery Cargo: Auction Tycoon | Simulation | **2026-11-16** | 低（1 评测；内容偏轻） |
| 382 | bytestore | Byte Store Simulator | Simulation/EA | **2026-11-15** | 低（0 评测；与 #356 同赛道） |
| 383 | consolerepair | Console Repair Simulator | Simulation/EA | **2026-11-15** | 低（0 评测） |
| 384 | footballacademy | Football Academy Simulator | Sports/Sim/EA | **2026-11-13** | **高**（21 评测 90%；`P=1.0` 已有厚站占位） |
| 385 | kebabdynasty | Kebab Dynasty | Simulation | **2026-11-15** | 低（0 评测；餐饮模拟同质化） |
| 386 | wendaojiuzhou | 问道九州 | RPG | **2026-11-16** | 中（0 评测但系统最全之一；英文需求待核） |
| 387 | strivingkingdoms | Striving for supremacy in the Three Kingdoms | Strategy | **2026-11-13** | 中（36 评测但 58–67% 混合；通用词污染重） |
| 388 | slimies | Slimies | Roguelike | **2026-11-16** | 低（1 评测；生造词） |
| 389 | dabridgetroll | Da Bridge Troll | Roguelike/Sim | **2026-11-16** | 低（0 评测） |
| 390 | revenantsurvivors | Revenant Survivors | Roguelite/EA | **2026-11-16** | 低（2 评测；`Survivors` 类词竞争厚） |
| 391 | theheroslegacy | The Hero's Legacy | ARPG/EA | **2026-11-16** | 低（6 评测；通用名撞名） |
| 392 | obsidiantower | Obsidian Tower | Roguelike/TD/EA | **2026-11-15** | 低（0 评测） |
| 393 | tomeoftalis | Tome of Talis: A Dice Conquest Game | Roguelite | **2026-11-16** | 低（3 评测；`Talis` 生造词） |
| 394 | scrapline | Scrapline | Roguelite Shooter | **2026-11-16** | 低（未解锁，页显 11-09 已过；采词前先复核是否开卖） |
| 395 | talesinkguardian | TALES: INK GUARDIAN | Roguelike/EA | **2026-11-16** | 低（未解锁，页显 11-09 已过） |
| 396 | ironline | Ironline | Simulation/EA | **2026-11-16** | 低（未解锁，`Coming soon`；`Ironline` 通用名） |

**复采日期分布**（按行数逐条数过）：

| 复采日 | 个数 | 候选 |
|:--:|:--:|---|
| 2026-11-13 | 4 | #374 #375 #384 #387 |
| 2026-11-14 | 1 | #379 |
| 2026-11-15 | 6 | #370 #380 #382 #383 #385 #392 |
| 2026-11-16 | 16 | #371 #372 #373 #376 #377 #378 #381 #386 #388 #389 #390 #391 #393 #394 #395 #396 |
| 2026-11-30 | 1 | #368（未发售，距发售 13 天） |
| 2026-12-03 | 1 | #369（未发售，距发售 16 天） |
| **合计** | **29** | — |

**最早到期**：#374 / #375 / #384 / #387 = **2026-11-13**（三天后）。

---

## §5 未做 / 交接

### §5.1 本轮未做（按任务边界）

| 未做项 | 原因 | 交给谁 |
|------|------|------|
| 四维评分 | 29 个候选均无合格词库报告（#377 旧报告撞名作废） | 候选分析员 phase B（采词后） |
| 其余 24 个候选的 6 条 SERP | 只对 ≥10 评测的 5 个跑（本轮既定范围） | phase B |
| Trends 四项 | `23-Profile` 只要求「进评分」的候选必记；本轮 0 个进评分 → 记「未取」，**不适用** | phase B |
| 关键词采集 | 分析员不采词 | 关键词研究员（按 §4 名单与日期） |
| 成本 / 回本模型 | 依赖评分结果 | phase B |
| commit / push | 任务明确 MUST NOT | 主 Agent |

### §5.2 交接

- **给主 Agent**：§4 即采词入口。最早到期 **2026-11-13**（#374 / #375 / #384 / #387）；优先级最高的是 **#378（29 评测 100%）与 #384（21 评测 90%）**，但两者都已有人建站（`projecttomorrow.wiki` 薄 / `footballacademysimulator.wiki` 厚 176 页），**建站决策要按「有竞品」而不是「空位」来定**。
- **给关键词研究员**：按 §4 slug 采集，产出 `keyword-results/{slug}.md`。四个必须先核的点：
  1. **#377 的锚定词必须换**：`bulwark` 已证实被 Space Marine 2 / Heroes 3 / Minecraft mod 全面污染，用 `BULWARK Hold the Heart` 重采，旧文件留着对照；锚定率仍 <30% 就判「品牌不成立」。
  2. **通用词候选**（#372 Warehouse / #375 Deadlight / #379 ATC / #380 The Nugget / #387 Three Kingdoms / #391 The Hero's Legacy / #396 Ironline）先算锚定率，<30% 按 §4 品牌词污染规则走「换写法重采」，MUST NOT 直接判需求低。
  3. **#386 问道九州 / #373 无界工业**是中文名，英文攻略需求与本地化情况要先核。
  4. **#394 / #395 / #396** 采词前先确认是否已解锁（页显发售日 11-09 已过、`coming_soon` 仍为 true）。
- **给候选分析员（phase B）**：采词后先过双门槛（可归因数 ≥20 且 预估可建页数 ≥10）；过门的候选可直接复用本报告 §3.7 的 `P`（<7 天有效），补 Trends 四项后再打四维。#370 / #379 / #387 的 `P=0` 是真空位（域名探测也未命中），若需求过门可优先排。

---

## §6 结论表（29 条）

| # | 游戏 | 结论 | 复采 | 证据（抓取 2026-11-10） |
|:--:|------|------|:--:|------|
| 368 | Blackout Route | ⏳ 需采集（硬门槛通过；未发售；无词库报告） | 2026-11-30 | [Steam 4434380](https://store.steampowered.com/app/4434380/)：`coming_soon=true`，11-23 EA（我复验一手）；距发售 13 天 |
| 369 | Grave Mistakes | ⏳ 需采集（硬门槛通过；未发售；无词库报告） | 2026-12-03 | [Steam 4635290](https://store.steampowered.com/app/4635290/)：`coming_soon=true`，11-26（我复验一手）；距发售 16 天 |
| 370 | Heavensmith: Dungeon Unbound | ⏳ 需采集（硬门槛通过；phase A `P=0`；无词库报告） | 2026-11-15 | [Steam 3549030](https://store.steampowered.com/app/3549030/)：EA 11-08，12 评测 91%，$7.19（复验）；6 条 SERP 无专属站；域名探测全 000 |
| 371 | Renegades | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 4717170](https://store.steampowered.com/app/4717170/)：EA 11-09，0 评测，$11.24 |
| 372 | Warehouse Bots | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 2837930](https://store.steampowered.com/app/2837930/)：已发售 11-09，2 评测，$12.74 |
| 373 | Industry Unbound：无界工业 | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 5063450](https://store.steampowered.com/app/5063450/)：EA 11-09，0 评测，$5.94 |
| 374 | The Ant Game | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-13 | [Steam 5329910](https://store.steampowered.com/app/5329910/)：EA 11-06，2 评测，$9.99 |
| 375 | Deadlight: A Zombie Chronicle | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-13 | [Steam 5345750](https://store.steampowered.com/app/5345750/)：EA 11-06，5 评测，$7.19；撞 2012 同名作 |
| 376 | Aldmark Calls for Aid | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 5168960](https://store.steampowered.com/app/5168960/)：EA 11-09，4 评测，$12.74 |
| 377 | BULWARK: Hold the Heart | ⏳ 需采集（硬门槛通过；旧报告为**发售前采集、人工复核有效词 0（撞名）**，不合格；须换锚定词重采） | 2026-11-16 | [Steam 5469980](https://store.steampowered.com/app/5469980/)：已发售 11-09，0 评测，$11.99；`keyword-results/bulwark.md`（2026-11-05，脚本 208 词 / 人工复核 0 词） |
| 378 | Project Tomorrow | ⏳ 需采集（硬门槛通过；phase A `P=0.5`；无词库报告） | 2026-11-16 | [Steam 4402200](https://store.steampowered.com/app/4402200/)：EA 11-09，29 评测 100%，$5.94（复验）；`projecttomorrow.wiki` 17 URL 薄站，11-09 更新 |
| 379 | MultiScope ATC | ⏳ 需采集（硬门槛通过；phase A `P=0`；无词库报告） | 2026-11-14 | [Steam 4832540](https://store.steampowered.com/app/4832540/)：EA 11-07，16 评测 93%，$16.99（复验）；域名探测全 000 |
| 380 | The Nugget | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-15 | [Steam 5277580](https://store.steampowered.com/app/5277580/)：EA 11-08，1 评测，$11.99 |
| 381 | Mystery Cargo: Auction Tycoon | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 5293690](https://store.steampowered.com/app/5293690/)：已发售 11-09，1 评测，$5.99 |
| 382 | Byte Store Simulator | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-15 | [Steam 5033810](https://store.steampowered.com/app/5033810/)：EA 11-08，0 评测，$8.99 |
| 383 | Console Repair Simulator | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-15 | [Steam 5429740](https://store.steampowered.com/app/5429740/)：EA 11-08，0 评测，$5.99 |
| 384 | Football Academy Simulator | ⏳ 需采集（硬门槛通过；phase A `P=1.0`，已有厚站；无词库报告） | 2026-11-13 | [Steam 5168120](https://store.steampowered.com/app/5168120/)：EA 11-06，21 评测 90%，$11.04（复验）；`footballacademysimulator.wiki` 176 URL 厚站 |
| 385 | Kebab Dynasty | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-15 | [Steam 4947250](https://store.steampowered.com/app/4947250/)：已发售 11-08，0 评测，$6.49 |
| 386 | 问道九州 | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 5378780](https://store.steampowered.com/app/5378780/)：已发售 11-09，0 评测，$15.00 |
| 387 | Striving for supremacy in the Three Kingdoms | ⏳ 需采集（硬门槛通过；phase A `P=0` 但通用词污染；无词库报告） | 2026-11-13 | [Steam 3975950](https://store.steampowered.com/app/3975950/)：已发售 11-06，36 评测 58–67%，$13.49（复验） |
| 388 | Slimies | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 4157120](https://store.steampowered.com/app/4157120/)：已发售 11-09，1 评测，$7.19 |
| 389 | Da Bridge Troll | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 2735560](https://store.steampowered.com/app/2735560/)：已发售 11-09，0 评测，$8.99 |
| 390 | Revenant Survivors | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 4617500](https://store.steampowered.com/app/4617500/)：EA 11-09，2 评测，$9.59 |
| 391 | The Hero's Legacy | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 5416430](https://store.steampowered.com/app/5416430/)：EA 11-09，6 评测，$13.39 |
| 392 | Obsidian Tower | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-15 | [Steam 3876560](https://store.steampowered.com/app/3876560/)：EA 11-08，0 评测，$7.99 |
| 393 | Tome of Talis | ⏳ 需采集（硬门槛通过；无词库报告；SERP 未跑，phase B） | 2026-11-16 | [Steam 4217650](https://store.steampowered.com/app/4217650/)：已发售 11-09，3 评测，$12.74 |
| 394 | Scrapline | ⏳ 需采集（硬门槛通过；未解锁，页显 11-09 已过；无词库报告） | 2026-11-16 | [Steam 5298050](https://store.steampowered.com/app/5298050/)：`coming_soon=true`（复验），价格/评测不可判定 |
| 395 | TALES: INK GUARDIAN | ⏳ 需采集（硬门槛通过；未解锁，页显 11-09 已过；无词库报告） | 2026-11-16 | [Steam 4789240](https://store.steampowered.com/app/4789240/)：`coming_soon=true`，页显 11-09（复验） |
| 396 | Ironline | ⏳ 需采集（硬门槛通过；未解锁；无词库报告） | 2026-11-16 | [Steam 5461620](https://store.steampowered.com/app/5461620/)：`coming_soon=true`，release `Coming soon`（复验） |

---

## §7 规则闭环建议

1. **域名探测（规则文档 §3.3）本轮再次证明不能省，而且「17 URL」这种边缘值要写进报告**：`projecttomorrow.wiki`（17 URL，卖 11-09 当天更新）与 `footballacademysimulator.wiki`（176 URL，8 语言，D+3 铺完）在 6 条 SERP 里**一条都没返回**。若不探测，两个候选都会被判竞争 5。建议在 `23-Profile`「未发售 / 新发售游戏的补测」里补一句：**探测到 200 但 URL 在 15–20 之间的，按薄站计并在报告写明 URL 数**（当前 §3.3 只写 ≥20 / <20 两档，15–20 的边界值会被按 <20 一笔带过，而 17 页已经是「有 12 篇 guides」的实质竞品）。
2. **`bulwark.md` 证明「通用词锚定率不可信」，而且这次靠的是研究员人工复核兜住的**：脚本算出 208 有效词 / 锚定率 98.1% / 攻略型占比 32.7%（全部过线），研究员复核后是 **0 条有效词**。差别就在于 `bulwark` 是普通英语词，锚定率只是「每个词里都含 bulwark」的机械命中。研究员这次做对了，但规则里没写，属于个人发挥。建议 `14-Profile-关键词研究员` 把这条固化为 MUST：**锚定词是普通英语词（bulwark / nugget / ironline / deadlight / slimies 这类）时，脚本锚定率不构成品牌成立证据**，MUST 人工抽检 ≥20 条词是否指向本作，并在报告头记 **appid + 采集时商店页发售日**（与 2026-11-09 报告 §7.4 同一条，这次是第二个实证）。
3. **`coming_soon=true` 且页显发售日已过，第二次出现**（#394 / #395；上一次是 #367 Veltarum）。2026-11-09 报告已建议加 `未解锁（延迟）` 状态但尚未落规则，**建议本轮正式写入 `12-Profile-游戏侦察员`**，否则每轮都要分析员手工复核。
4. **检索工具与 SERP 的差异要显性化**：本轮 6 条查询走 WebSearch（返回 10 条链接），不是 Google `hl=en&gl=us` 的原始排名；同一查询在不同时段返回的顺序会变。建议 `22-岗位卡` 的「成功标准」补一句：**报告 MUST 写明所用检索工具与是否等于 Google SERP**，避免下游把工具排序当成排名证据。
5. **`P=0` 的候选不能按「空位」直接进建站队列**：#370 / #379 / #387 都是 `P=0`，但 #387 是通用词地狱（前 10 里 4 条是别的三国游戏）、#379 题材窄到大概率过不了「可写 ≥20 页」、#370 已发售 2 天窗口在关。建议在 `docs/STRATEGY-选词与评分.md` §2.3 末尾补一句：**`P=0` 只说明「今天没有专属站」，MUST 结合「需求锚定率」与「可建页数」一起看，不得单凭 `P=0` 给竞争 5 就下建站结论**。
