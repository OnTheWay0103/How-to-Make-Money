# 扩充记录 — shiftatmidnightwiki — 2026-11-12

- **状态**：**SKIP（零内容改动、未部署）**
- **名单来源**：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → **exit 0**，PV30=1255，状态=加码
- **站内现状**：46 篇攻略（`content/guides/`，`ls | wc -l` = 46）
- **结论**：本轮 8 类候选逐一被四条件（高频 / 具体 / 站内未覆盖 / **事实可核验**）拦住；最接近的一条（森林仪式 / 鹿角人，「高频 + 具体 + 未覆盖」三项全过）卡在第 4 条——唯一描述它的两个站点**一个 403 不可读、一个是竞对攻略站**，官方 38 条公告与商店页对「鹿角人 / 邪教 / 仪式」零提及。按 `docs/STRATEGY-内容生产.md` 3.1–3.3 与 `docs/agents/04`，素材不足即不写，记为 `skips[]`。

---

## 1. 需求面实测（两条路径都跑了）

### 1.1 complaint / query-driven

| 数据源 | 结果 |
|---|---|
| `keyword-results/shiftatmidnight-gsc-gaps.md`（今日用 `node scripts/gsc-gaps.mjs` 重跑，窗口仍 2026-10-06 → 2026-11-02） | **21 条新页候选，其中「该写」0 条**；`trey banks` / `frank park` / `dia nuur` 等 8 条顾客名已因 11-11 的 `new-customers-guide` 改判为「只缺小节」，不再算新页缺口 |
| Google Suggest（`hl=en&gl=us`，2026-11-12 直连 `suggestqueries.google.com` + `--resolve`） | 新增了 GSC 里看不到的簇：`shift at midnight forest ritual`、`… forest`、`… forest people`（3 条同簇）；`… private investigator`；`… dead body in bathroom`；`… arachnophobia mode`；`… floating monk`；`… cow`；`… animals`；`… split screen` |
| Steam 评测 API / Reddit | `store.steampowered.com/appreviews/3722330?json=1` → **302**（dig 取真实 IP + `--resolve` 仍 302）；`www.reddit.com/r/ShiftAtMidnight/top.json` → **403**。逐条玩家原帖仍拿不到，与 11-09 / 11-10 记录一致 |

### 1.2 system-inventory-driven（官方商店页 × 站内覆盖）

`store.steampowered.com/api/appdetails?appids=3722330` 用 `dig @1.1.1.1` 取 IP + `--resolve` 拉到 15,780 B（响应截断在 `legal_notice` 之后，正文与 Features 完整），逐项对账：

| 官方 Features / About 条目 | 站内落点 | 判定 |
|---|---|---|
| Multiplayer（up to 3） | `multiplayer-faq-guide`、`coop-strategy-guide` | 已覆盖 |
| Proximity chat | `voice-chat-mic-setup-guide` | 已覆盖 |
| Interrogate customers（ID / 电脑 / 行为） | `doppelganger-guide`、`characters-guide` | 已覆盖 |
| Story Mode 13 Randomly Generated Shifts | `story-walkthrough`、`after-night-13-guide` | 已覆盖 |
| Gas Station Management（stock / deliveries / clean / quota） | `shop-rating-cleaning-guide`、`item-locations`（含 Delivery Loop）、`money-guide`、`gas-pump-guide` | 已覆盖 |
| **Character customisation** | **无专页、正文仅 3 篇顺带提到 `customi*`** | 唯一空白，但官方全文只有 "Character customisation" 一个词组，无选项/解锁/联机可见性任何说明 → 撑不起 1,200 词，**不做** |
| Endless Mode (BETA) + Q4 2026 大更 | `endless-mode-guide`、`patch-notes-history` | 已覆盖 |

官方更新面同日复核：Steam News API 返回 **38 条**，最新**玩法**补丁仍是 **2026-09-01「30 NEW CUSTOMERS + MORE」**；其后 2026-10-01 Steam Autumn Sale、2026-10-26 CRACK Bundle + Steam Scream V Sale、2026-11-02 HORROR GAME AWARDS 四条均非玩法 → 无新机制可作事实锚点（与 11-09 / 11-10 一致）。Demo 独立 appid `4050060` 的公告流为空（0 条）。

## 2. 查重（46 篇全量 grep，任务强制项）

| 候选词根 | 命中页 | 结论 |
|---|---|---|
| `antler` / `deer people` / `deer man` / `ritual` / `woods` / `cult` | **全部 0**（`cult` 唯一命中是 `difficulty` 里的子串，非真命中） | 森林/鹿角人题材整块空白 |
| `private investigator` / `investigator` | **0** | 空白 |
| `cobra cola` / `sad face` / `camouflage` | **0** | 空白 |
| `bathroom` | `shop-rating-cleaning-guide` / `traps-guide` / `escape-routes`（均非「卫生间尸体」事件） | 事件本体空白 |
| `forest` | 11 篇，全部只涉 Rakes（07-29 官方）、Security Cameras（09-01 官方）、Shift 10 森林任务 | 机制已覆盖，**传说/人物未覆盖** |
| `toilet` / `corpse` / `dead body` / `monk` / `split screen` / `arachno` | **0** | 空白 |
| `security camera` | 8 篇（含 11-11 新页） | 已旁提，无专页但需求未证实 |

## 3. 候选逐条否决

| # | 候选 | 需求证据 | 未覆盖 | 事实可核验 | 否决理由 |
|---|---|---|---|---|---|
| 1 | **森林仪式 / 鹿角人 / forest people** | **最强**：GSC `antler guy` 34、`ritual in the woods` 17、`dont let them out of the forest` 16、`deer people` 14、`deer man` 12（合计 ≈93 曝光，均排名 5–8）；Suggest 三条同簇 | ✅ 全站 0 命中 | **❌** | 唯一逐字描述「无皮、咧嘴、带鹿角的身影在林中注视 → 末日教徒 → 用代币摆心形 → Shift 10 林中仪式」的是 **Deltias（HTTP 403，直连与 reader proxy 均不可读）**；第二处佐证 tposegaming 把「antler men in the forest」列进未解线索，但**竞对攻略站正文按 3.1 不作事实来源**，且只有一句。shiftatmidnight.wiki / shiftatmidnight.blog（均已读）只写 Rakes 与摄像头，**没有**鹿角人/仪式内容。官方 38 条公告 + 商店页 + 官网 FAQ 对 cult / ritual / antler **零提及** → 中心命题无两个独立可读来源，写 = 转写单一媒体摘要 |
| 2 | **Private investigator / 卫生间尸体** | GSC `shift at midnight private investigator` 42 + `private investigator shift at midnight` 11（53 曝光，排名 6.5–7.8）；Suggest 有 `private investigator`、`dead body in bathroom`、`detective` | ✅ 0 命中 | **❌** | 唯一来源是 tposegaming（竞对）；官方无任何 PI/尸体事件表述；社区 wiki 的 monsters / customers / store 三页均无此条目 → 连「是不是游戏内容」都无法用可引用来源确认 |
| 3 | Cobra Cola / Sad Face Plant | GSC 14 + 13 曝光 | ✅ 0 命中 | **❌** | 两次 WebSearch（含精确引号）均未把这两个名字与游戏联系起来；无任何可读页面能说明它们是商品、顾客还是装饰 |
| 4 | Camouflage 实体（伪装成仓库墙） | GSC 12 曝光（CTR 8.33%，排名 5.7） | ✅ 0 命中 | **❌** | 仅 dtgre（403）与 allthings.how（未能直读）描述；无官方表述；不足 200 词可核实事实 |
| 5 | Norbert 堵门 | GSC `norbert blocking door` 22 曝光（排名 7.8），`gnome guy` 16 | ❌ 已有 `norbert-the-gnome-guide`（站点该页 3,285 曝光） | — | 属**既有页缺小节**，不是新页；新开页会与已有页抢同一意图（自噬）。GSC 报告也把它归「只缺小节/观察」 |
| 6 | TV Tropes / Wikipedia 簇 | GSC 63 曝光（4 条变体） | ✅ | — | 导航型意图（找 tropes/wiki），不是玩法问题；无内容可写 |
| 7 | 安全摄像头专页 | 无 GSC 词（<10 曝光） | 8 篇旁提 | 官方仅 1 句 | 需求未证实 + 官方事实仅「Endless 新增、电脑上看、看森林里可能出来的东西」一句 |
| 8 | Character customisation | Suggest 未出现；GSC 仅作 coop 页的参考 query | ✅ | 官方仅 feature 列表一个词组 | 素材不足 1,200 词 |

## 4. 为什么「森林」这条最可惜

它是本站四轮里**第一个三项全过的候选**：需求有 GSC + Suggest 双源、站内真空、意图单一且与既有页不重叠（`rakes-guide` 讲 Endless 的清怪，`night-10-bucket-stuck-guide` 讲卡关，都不是「林子里那些东西是谁」）。卡点纯粹在取证：

- 官方侧能给的最强事实是「Rakes 从森林里慢慢走出来」(2026-07-29) 与「摄像头让你盯着森林里可能出来的东西」(2026-09-01)，两句话都指向森林是威胁来源，但**从不解释鹿角人/仪式**。
- 描述鹿角人的两个站点一个 403、一个是竞对；社区 wiki 与社区 blog 都不写这段。

按 3.3「素材不足是选题问题，不是写作问题；靠写作技巧补素材 = 编造的前兆」，本轮不写。

## 5. 边界外发现（本轮**未改动**，交主 Agent 裁定）

1. **`norbert-the-gnome-guide` 是被低估的落点**：该页 3,285 曝光、22 点击、CTR 0.67%，低于同桶中位数 1.07%（`keyword-results/shiftatmidnight-weak-pages.md`），而 `norbert blocking door`（22 曝光 / 排名 7.8）与 `gnome guy`（16）都指向它，页面正文却**没有**「堵门」相关小节（grep `blocking|door` = 0）。补一节比新开页划算。
2. **`/guides/faq-content` 334 曝光 / 0 点击**（CTR 0.00%），`multiplayer-faq-guide` 232 / 1、`entity-survival-guide` 203 / 1 —— 按 weak-pages 报告都属「改 title/description」，不是内容缺口。
3. **`new-customers-guide` 无 markdown H1**：`lint-guides --changed` 报 `[h1] 正文没有 markdown H1` WARN（0 ERROR）。线上 H1 由 layout 渲染，11-11 验收时线上 H1=1，因此只是 WARN；但它是**唯一**一篇没有首行 `#` 的页，风格不一致，可在下一轮顺手补齐（本轮按 SKIP 零改动，未碰）。
4. **两个结局页并存**：`endings-guide`（1,697 曝光 / CTR 0.59%）与 `endings-explained-guide`（2,756 / 1.12%）同题，属既有自噬，未在本轮范围。

## 6. 检查证据链（零改动轮）

| 检查 | 命令 | 结果 |
|---|---|---|
| 名单校验 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | **exit 0**（PV30=1255，状态=加码） |
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | **exit 0**（0 ERROR / 1 WARN：`new-customers-guide` 缺 markdown H1，见 §5.3） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | **exit 0**（无残留） |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | **exit 0**（1 站通过） |
| SEO（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live` | **exit 0**（ERROR 0 / WARN 87；canonical 与 title/desc 长度 WARN 按 2026-10-29 决定不处理） |
| build / deploy | — | **未执行**：本轮零内容改动，无新增或修改的 `content/guides/*.md`，构建与部署不适用（避免空部署占用 Vercel 额度） |

## 7. 本轮改动清单

| 文件 | 动作 |
|---|---|
| `.agent/expand-shiftatmidnightwiki-2026-11-12.md` | 新建（本文件） |
| `.agent/expand-daily.json` | `skips[]` 追加一条 |
| `keyword-results/shiftatmidnight-gsc-gaps.md` | 由 `node scripts/gsc-gaps.mjs` 重跑覆盖（同窗口数据，因 11-11 新增 `new-customers-guide` 把 8 条顾客名改判「只缺小节」，新页候选 31 → 21，「该写」仍为 0） |
| `.agent/seo-fix-shiftatmidnightwiki.md` | seo-check 生成的报告（ERROR 0，仅 WARN） |
| `content/guides/*` / `lib/` / 广告位 / GA / 其他站点 | **零改动** |

未 git commit（按指令，主 Agent 统一提交）。

## 8. 下一次重评的触发条件（带失效期）

满足任一条即重写本轮最接近的 #1（森林仪式 / 鹿角人）；下一次自动重试不早于 **2026-11-13**：

1. **拿到可读的第二个独立来源**描述「森林里的人 / 鹿角人 / 仪式」（Deltias 恢复可读不算两个，仍需第二个站点或官方）；
2. **官方发布新补丁或公告提及 forest / ritual / cult / antler**（当前 38 条公告零提及）；
3. 主 Agent 明确授权以「竞对/媒体正文 + `[Community]` 标注」作为 B 档来源（11-11 的 `new-customers-guide` 已用过这一先例：官方锚定数量、社区名册锚定名字），则 #1 与 #2 两条可立即开写；
4. `norbert blocking door` 若被主 Agent 指派为补节任务，则落点是 `norbert-the-gnome-guide`，不是新页。
