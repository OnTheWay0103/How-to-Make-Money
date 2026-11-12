# 每日扫描 2026-11-12

> **三池**：A 前瞻 T+7~T+21（词 ≥ 12 / 攻略型 ≥ 8）｜B EA 30~180 天（评测 ≥ 300，词 ≥ 20 / 攻略型 ≥ 15）｜C 发售 最近 14 天（评测 ≥ 10，同门槛）｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|
| A 前瞻 | T+7~T+21 | 0 | 0 | 8 |
| B EA | 30~180 天 | 76 | 0 | 6 |
| C 发售 | 最近 14 天 | 731 | 0 | 6 |
| **合计** | 抓取 4992 | **807** | 0 | **20** |

**B 池构成**：在营 EA 12 ／ EA 转正 6 ／ 未判定 0（转正的说明它已经 1.0，按发售池看待，不是「还在 EA」）

已采词 20 ｜ 过闸1 12 ｜ 可建 12 ｜ 已建站跳过 20

## 建站队列

| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | B | exited | Valheim | 892970 | 2026-09-09 | D+63 | 268074 | 456 | 227 | 47.8% | 0.5 |
| 2 | B | exited | RuneScape: Dragonwilds | 1374490 | 2026-09-15 | D+57 | 26964 | 388 | 197 | 48.6% | 1 |
| 3 | B | exited | Scrap Mechanic | 387990 | 2026-07-24 | D+110 | 48212 | 349 | 111 | 31.4% | 0.5 |
| 4 | B | in-ea | Paralives | 1118520 | 2026-05-25 | D+170 | 14868 | 261 | 102 | 38.5% | 1.5 |
| 5 | B | in-ea | Tyr | 2445260 | 2026-09-02 | D+70 | 3640 | 284 | 83 | 28.5% | 0 |

## 差一点

- GROUND BRANCH（评测 15332，独立词 297，攻略型词 61，P=0，排序靠后（三闸已过））
- Phantom Blade Zero（评测 9425，独立词 173，攻略型词 59，P=0.5，排序靠后（三闸已过））
- Sandustry（评测 3538，独立词 176，攻略型词 33，P=2，排序靠后（三闸已过））
- Orb of Creation（评测 1951，独立词 140，攻略型词 29，P=0，排序靠后（三闸已过））
- Breathedge 2（评测 1831，独立词 104，攻略型词 27，P=0，排序靠后（三闸已过））
- Electoral Carnage（评测 3391，独立词 66，攻略型词 20，P=1.5，排序靠后（三闸已过））
- Hell Maiden（评测 1992，独立词 95，攻略型词 16，P=1.5，排序靠后（三闸已过））
- ArcheAge Chronicles（评测 1971，独立词 105，攻略型词 14，P=—，攻略型词 14<15）
- Funnel Runners（评测 2528，独立词 145，攻略型词 13，P=—，攻略型词 13<15）
- Hot Dogs, Horseshoes & Hand Grenades（评测 19792，独立词 47，攻略型词 11，P=—，攻略型词 11<15）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；
骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。
---

## 主 Agent 复核记录（2026-11-12 20:00 修品类后重跑）

### 口径修正（两处，脚本已改，明天 04:00 轮自动生效）

1. **品类判定重写**（`genreOf()` / `GENRE_TAGS`）：旧写法 `tags.includes(21) ? 'survival'` 把
   **21 = Adventure** 当 Survival 用（Survival 是 1662），且无 shooter / roguelite 通道，射击类一律落
   `default`。新表 id 现取 `IStoreService/GetTagList/v1`（2026-11-12，hash 711684454）。
   今天因此改判并重采：Valheim / Scrap Mechanic / Dragonwilds → survival，H3VR / ROB RUN / Can 'Em All → shooter。
2. **闸 1 分类正则漏词**（`GUIDE_CATS`）：Mods / Maps / Modes-Missions / Settings-Controls
   四类既不算攻略型也不算信息型，攻略型词被系统性少算。GROUND BRANCH 由 61 修正为 **138**。
   下表闸 1 数值均为修正后口径。

### 队列复核（修正后按攻略型词重排）

| # | 游戏 | 独立词 | 攻略型 | 探测 P | SERP P（本轮实测） | 判定 |
|---|---|---:|---:|---:|---|---|
| 1 | Valheim | 456 | 273 | 0.5 | **≥4**（Fextralife / Fandom 官方 / Game8 / valheim-wiki / 神ゲー） | ✗ 跳过 |
| 2 | RuneScape: Dragonwilds | 388 | 220 | 1 | **≥3**（dragonwilds.runescape.wiki / Fextralife / runescape-dragonwilds.wiki） | ✗ 跳过 |
| 3 | Scrap Mechanic | 349 | 146 | 0.5 | **≥3**（Fandom 官方 / scrapmech.wiki / scrapmechanic.org） | ✗ 跳过 |
| 4 | GROUND BRANCH | 297 | 138 | 0 | 0（今晨已复核） | **✓ 可建** |
| 5 | Paralives | 261 | 102 | 1.5 | **≥3**（IGN wiki / Dexerto wiki / wikily.gg） | ✗ 跳过 |
| 6 | Tyr | 284 | 83 | 0 | ≈0.5（tyrhq / gamewiki / tposegaming，均非厚站） | ✗ **撞名**：`tyr` 锚到 TYR 泳装品牌（`tyr coupon codes` / `tyr cup codes roblox`），噪声 19.8%，词表大部分不是游戏词 |

### 差一点（三闸已过，按修正后口径重排）

| 游戏 | 独立词 | 攻略型 | P（探测/SERP） | 备注 |
|---|---:|---:|---|---|
| Sandustry | 176 | 47 | 2 / 官方 Hooded Horse wiki（厚）+ sandustry.wiki | 过闸，排 #6 |
| Orb of Creation | 140 | 31 | 0 / Fandom + orbofcreation.wiki，≈2 | 过闸，排 #7 |
| Breathedge 2 | 104 | 30 | 0 / 无专属 wiki（只有 TechRaptor / VGtimes 单篇） | 过闸，排 #8，P=0 |
| Electoral Carnage | 66 | 30 | 1.5 / alt-battles fandom（非攻略站） | 过闸但内容风险：2D 总统格斗梗作，且撞名同名卡牌游戏 |
| Hell Maiden | 95 | 17 | ≈0.5 / 无专属 wiki | 过闸但薄：仅 17 攻略型词 |
| H3VR | 47 | 16 | 未探 | 修正口径后才过闸（16≥15），需补 probe + 撞名检查 |
| Phantom Blade Zero | 173 | 59 | 0.5 / **3.5**（今晨实测 Fextralife + Game8） | ✗ 跳过 |

### A 池：不可判定

`store.steampowered.com` 两次重试均 HTTP 0（SSL connection timeout，多 IP 逐一回退失败），
按规则记 **不可判定**，MUST NOT 当 0 候选。B/C 池在 08:5x 那轮还能通，属瞬时网络故障，等恢复后补跑。

### 今日结论

- **严格按队列口径：今天可建 = GROUND BRANCH 1 个**（产能 5 只用了 1），矩阵见
  `keyword-results/groundbranch-matrix.md`（修正后 8 页 / 297 独立词 / 138 攻略型词）
- 产能还剩 4 个空位，若按「三闸全过即可上」的口径，可选：**Breathedge 2（P=0）→ Sandustry（P=2）
  → Orb of Creation（P≈2）→ Hell Maiden（薄）**；Electoral Carnage 内容风险不建议
- 4 个队列候选被 SERP 杀掉（全是大作，专属 wiki 都在），Tyr 被撞名杀掉 —— **不降闸门补位**

## 本轮补跑记录（当日 21:xx 复核轮）—— **未完成**

为满足「第二轮 MUST 跑 `daily-scan.mjs --harvest --probe --write`」的口径，本轮再次执行该命令，
过程分两段，**最终没有写出队列**：

1. **第一段：三池首屏全部 HTTP 0**（`curl: (28) Failed to connect to store.steampowered.com port 443`，
   多 IP `--resolve` 逐一回退仍全灭）→ 按规则记 **不可判定**，输出另存为
   `.agent/daily-scan-2026-11-12.network-fail.{md,json}`，**不覆盖**本文件的正式结论。
2. **第二段：网络恢复后重跑**，`--harvest` 正常推进（逐个候选采词，每站约 2–4 分钟），
   但**跑了约 32 分钟后被后台任务时限杀掉（task bt7xkrcwx, killed）**，没走到 `--write`
   汇总阶段，**queue 未生成**。stdout 走 `tail -60` 管道，随进程一起丢了。

结论口径：

- 本文件仍是当天**唯一有效**扫描记录（08:5x 那轮，B 池 76 候选 / C 池与 A 池见上表）
- 被杀的补跑**不构成「今天没有」**，也不构成新队列；当天可建仍为 GROUND BRANCH 1 个（已建站）
- 脚本自身已有抗污染逻辑（`resolveIps()` 并集系统解析 + 5 个公共 DNS，`curl()` 多 `--resolve` 逐个回退，
  `curlWithIp()` 2 次重试），第一段失败是**出口连通性中断**，不是缺 `--resolve`
- 第二段被杀的原因是**后台任务时限**，不是脚本崩溃；`--harvest` 阶段本来就是分钟级 × 候选数
- 下次跑复核轮 MUST 给足时限（≥1 小时），并**不要**用 `| tail -60`（中间进度全丢）

### 采词副产物（未进队列，仅留档）

两段合计写出 9 份关键词报告（`keyword-results/`）：`seafarertheshipsim`（独立词 118）、
`terriblelizards`、`playrooms`、`footballlifesimulator`、`horsesofhoofprintbay`、`frukt`、
`backroomscodeyellow`、`japaneseramensimulator`（30）、`galvateinadventurersguild`（9，未过闸1 独立词 ≥20）、
以及 `iknowaguyshadylifesimulator`、`cpm2`。
**它们没有经过本轮的闸2（探测 + SERP）与闸3（可写性）判定**，所以
**不作为今天或明天的建站队列**，只作为词库留档。要建须在窗口内重新走完整三道闸。
