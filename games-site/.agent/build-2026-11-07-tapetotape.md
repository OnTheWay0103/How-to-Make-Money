# BUILD-R1（临时加跑）— Tape to Tape Wiki 上线日志

- **日期**：2026-11-07
- **触发**：用户要求「临时加跑一轮，完整跑一遍流程，找一个关键词上个站，记录完整的日志」
- **性质**：非常规定时轮，主 Agent 单线执行（未派子 Agent）
- **结果**：✅ 上线 `https://tapetotapewiki.vercel.app`，7 篇攻略 ≈9,374 词，`seo-check --live` ERROR 0
- **遗留人工项**：两个广告位代码（飞书人工表）、GSC 属性

---

## 0. 阶段总览

| 阶段 | 动作 | 结果 |
|---|---|---|
| ① 开工三查 | `check-new-sites` / `check-unbuilt-candidates` / `check-stale-actions --due` | 采集名单为空 → 本轮不采词，转建已批准候选 |
| ② 选题 | 从 `CANDIDATE-POOL.md` 取 `可建` 候选 | #91 Tape to Tape（16 分，排队第一顺位） |
| ③ 建站前复采 | `harvest-keywords.mjs` | 有效词 89（较 10-26 的 87 略增），攻略型 23.0% 不变 |
| ④ 页面矩阵 | `keyword-results/tapetotape-matrix.md` | MECE 分组，7 个 P0 攻略页 + 静态 FAQ；无 codes 页 |
| ⑤ 素材 | `keyword-results/tapetotape-sources.md` | 5 官方源 + 3 独立社区源；4 个源被丢弃并记因 |
| ⑥ 建站 | `new-site.mjs` | 生成站点 + GA4 + dashboard 注册 + 飞书台账行 |
| ⑦ 写作 | 7 篇 `content/guides/*.md` | ≈9,374 词，单篇 ≥1,200，元数据全达标 |
| ⑧ 静态页 | 首页 FAQ / FAQ 页 / Tier List | 填入带来源的问答与编辑优先级 |
| ⑨ 门禁 | lint / residue / SEO 本地 | 全过 |
| ⑩ 部署 | `deploy-wiki-site.sh` | 线上 200，alias 指向新部署 |
| ⑪ 线上验证 | 11 条路由 + 内容抽查 + `seo-check --live` | ERROR 0 |
| ⑫ 台账 | 池内结论 / STATS / deploy-log | 已更新 |

---

## 1. 开工三查：为什么没有采词

### 1.1 `check-stale-actions.mjs --due`

输出为空名单。按 2026-11-06 规则：**`--due` 是采集名单唯一入口，空名单 = 本轮整段跳过采集**，不重采已有报告。

> 规则出处：CLAUDE.md「每日第一件事（第三查）」；当天 07:37 轮已花约 23 分钟重采 22 个刚采过的候选，属于假阴性。

### 1.2 `check-unbuilt-candidates.mjs`

没有 ERROR 级漏建。#199 Spirit Crossing、#201 Main Sequence 未发售（发售日 > 今天）按规则降 WARN。

### 1.3 结论

本轮唯一有产出的动作是**把已批准但还没建的候选建掉**，而不是再采一遍词。

---

## 2. 选题：#91 Tape to Tape

### 2.1 候选对比

| # | 游戏 | 总分 | 状态 | 判断 |
|---|---|---|---|---|
| 91 | Tape to Tape | 16 | ✅ 可建（排队第一） | **本轮选它** |
| 93 | Ratatan | 15 | ✅ 可建（排队第二） | 40% Mixed 口碑风险未消，顺位在后 |
| 199 | Spirit Crossing | 14 | 未发售（11-16） | 不能建 |
| 201 | Main Sequence | 16 | 未发售（11-12） | 不能建 |

### 2.2 建站前必做：复采 + 复核

池内结论写「建站前 MUST 重跑 6 条 SERP；评分基于 10-26」。本轮做了两件事：

1. **复采**：`harvest-keywords.mjs --game "Tape to Tape" --slug tapetotape --write`
   - 原始 197 / 去重 152 / **有效 89** / 独立 86 / 噪声率 41.4% / 锚定率 58.6% / 失败 0
   - 新增 16 条：`console`、`ps4`、`gamepass`、`release date ps5/switch`、`switch 2 release date`、`price ps5`、`golden helmet`、`quests`、`stumble`、`ai`、`hockey team`、`game multiplayer`
   - 攻略型 23.0%（20/87 → 复采后口径不变），仍 <30% → **需求封顶 3**，与 10-26 评分一致
2. **SERP 复核**：Tape to Tape 专属站点仍只有 `minmax.wiki`，且实测为「Start this wiki」空壳页 → 按薄站/不计处理；无新厚站出现，`P = 0.5`，不触发 `P ≥ 3` 放弃线。

结论：16 分、≥14 建站线、无硬否决，**可以建**。

---

## 3. 资料：先分清官方与社区

### 3.1 采用的源

| 编号 | 源 | 级别 | 用途 |
|---|---|---|---|
| S1 | Steam 商店页 + appdetails（appid 1566200） | 官方 | 发售日、价格、平台、发行商、无在线联机 |
| S2 | Steam 公告《Tape To Tape 1.0 OUT NOW!》(2026-10-23) | 官方 | 1.0 改动：删 puck 货币、挑战解锁、relic/power-up 重做、难度 |
| S3 | Patch #4 Patch Notes CS14088 (2026-11-06) | 官方 | 平衡改动、Gawain |
| S4 | Hotfix #2/#3 | 官方 | 1.0 后仍在打补丁 |
| S5 | 官方预告片 | 官方 | 玩法描述 |
| S6 | GameTruth 1.0 新手文（2026-10-26，11-06 更新） | 社区 | 天赋/圣物/地图点例子 |
| S7 | Superstar Reviews（2026-11-04） | 社区 | power-up 堆叠建议 |
| S8 | dq7reimagined | 社区 | 交叉验证 |
| S10 | PS Store | 官方 | 主机版价格/平台旁证 |

### 3.2 丢弃的源（写进 sources 文件）

| 源 | 现象 | 处理 |
|---|---|---|
| `minmax.wiki` | 200，但只有「Start this wiki」落地页 | 当空壳，不算竞对 wiki |
| `sanwugame.com` | 200，实为盗版下载站 | 丢弃，不引用 |
| `trophieshunter.com` | 403 | 丢弃 |
| `speedrun.com` 论坛 | 403 | 仅作线索，不当事实来源 |
| Steam Community | DNS 污染 + 超时 | 改用 WebSearch/WebFetch 取独立源 |

### 3.3 一次「官方覆盖第三方」的裁决

旧报告（`selection-2026-10-26-round3.md`）写发行商 = **Null Games**（来源 SteamDB）。本轮 Steam 商店页与 appdetails 都写 **Excellent Rectangle**（开发+发行）。按项目规则「官方源优先」，站点统一写 Excellent Rectangle，并把冲突记进 `tapetotape-sources.md`。

> 这是本轮最值得复盘的一点：旧报告里的第三方字段会被后续页面直接继承，如果不复核就会把错误发行商铺到 7 个页面上。

---

## 4. 页面矩阵（`keyword-results/tapetotape-matrix.md`）

一个搜索意图 = 一个内页，7 个 P0 + 静态 FAQ：

| # | 页面 | 主意图 | 词数支撑 |
|---|---|---|---|
| 1 | `beginner-guide` | 新手怎么开始 / 怎么得分 | guide/tips 后缀集群 |
| 2 | `squads-guide` | 19 个 squad 怎么选 | 19 squad + 队名查询 |
| 3 | `unlock-guide` | 解锁系统 / 挑战 | unlock/quests 集群 |
| 4 | `talents-tier-list` | 天赋/技能强弱 | best talents/skills |
| 5 | `boss-guide` | 官员、精英、Golfers | boss 查询 |
| 6 | `relics-and-powerups` | 圣物/道具/箱子 | items/boxes/relics |
| 7 | `achievements-guide` | 108 成就怎么规划 | achievements 集群 |
| — | `/faq` | 买前问题 | release/price/platform |

**没有 codes 页**：游戏买断、无兑换码，`new-site.mjs --no-codes`。矩阵里显式写了「codes 组不建」，避免后续有人按品类惯性补一个空页。

---

## 5. 写作执行

### 5.1 规格

- 单篇 ≥1,200 词；title 40–60；description 140–160；有且仅 1 个 H1；首段 40–60 词直答
- 每页 ≥2 独立源且 ≥1 官方；社区独有事实行内标 `[Community]`
- `related` 用块状数组（内联数组会被静默忽略）

### 5.2 首轮校验抓到的违规（已修）

| 文件 | 问题 | 修法 |
|---|---|---|
| achievements-guide | 1,047 词；title 62 | 补一节 + 改 title |
| relics-and-powerups | 1,126 词；desc 173 | 补一节 + 改 desc |
| talents-tier-list | 1,158 词；desc 170 | 补一节 + 改 desc |
| unlock-guide | 1,097 词；desc 163 | 补一节 + 改 desc |
| boss-guide | title 63 | 改 title |

修后本地口径：

```
achievements-guide.md   1252 OK | title 56 | desc 153
beginner-guide.md       1535 OK | title 56 | desc 150
boss-guide.md           1243 OK | title 59 | desc 154
relics-and-powerups.md  1283 OK | title 60 | desc 160
squads-guide.md         1253 OK | title 59 | desc 156
talents-tier-list.md    1207 OK | title 58 | desc 159
unlock-guide.md         1277 OK | title 58 | desc 158
```

### 5.3 SEO 脚本口径 vs 我的口径

`seo-check.mjs` 报 `talents-tier-list` 1,171 词（我数 1,207），差了约 3%：脚本的计词规则更严（表格/链接文本处理不同）。**以脚本为准**，因此又补了一节「Talents before the first boss」，并给两页补足站内链接，直到 WARN 清零。

> 教训：自写的字数校验只能当预检，最终以 `seo-check.mjs` 为准，否则会带着「自测通过、门禁不过」的页面进部署。

---

## 6. 静态页

### 6.1 FAQ（首页 5 条 + FAQ 页 10 条）

覆盖：发售日 2026-10-23、价格 $19.99、平台 PC/PS5/Xbox Series X|S/Switch、无原生在线联机（本地 / Remote Play Together / Parsec）、无 codes、是否还在 EA、四档难度、19 squads、Steam Deck（标为社区报告、未 Verified）、9 种语言。

### 6.2 Tier List

`app/tier-list/page.tsx` 的 `PRIORITY_TIERS` 改为**解锁优先级**（不是数值强度表），并写清口径：

- S：第二个 squad、补位球员
- A：Dash 天赋、Coach's Corner 圣物、能放大主行动的圣物
- B：Benchwarmer、契合主题的 Chaos、Training Center
- C：条件天赋、冷门 power-up、跨主题铺开

每档 note 都说明「编辑判断」以及哪条来自官方/社区。

---

## 7. 门禁与部署

### 7.1 部署前

| 检查 | 结果 |
|---|---|
| `pnpm install` | OK（pnpm，非 npm） |
| `pnpm build` | OK，20 个路由 |
| `lint-guides.mjs --site` | 7 篇全过 |
| `check-site-residue.mjs` | 无模板残留 |
| `seo-check.mjs --site`（本地） | ERROR 0 / WARN 1（静态页无 canonical，已知缺口，按规则暂不处理） |
| `check-dashboard-registry.mjs` | ✓ 已注册 |
| `check-ad-slots.mjs` | ❌ tapetotapewiki：两个 zone 均无广告 ID |

广告位为空是**预期状态**：广告代码由人工填飞书「站点台账(人工)」两列，20:00 的 `sync-ledger-manual.mjs` 回填进 `lib/adsterra-zones.ts` 并部署。Agent 只报清单，不代填。

### 7.2 部署过程（含一次流程偏差）

1. `vercel link --project tapetotapewiki --yes --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` → project.json 的 `orgId` 与在运营站一致
2. **偏差**：第一次直接用 `vercel --prod --yes` 部署（11:24，Ready，alias 生效），**没有走 `deploy-wiki-site.sh`**，因此没写 `.agent/deploy-log.jsonl` —— `check-new-sites.mjs` 读不到这个站，等于「新站体检漏一站」
3. **纠正**：改走标准脚本 `./deploy-wiki-site.sh tapetotapewiki`，重跑 lint / residue / SEO 本地门禁后部署（11:30），成功写入 deploy-log：
   ```json
   {"ts":"2026-11-07T11:30:17+0800","site":"tapetotapewiki","commit":"7468ca5","status":"ok","url":"https://tapetotapewiki.vercel.app"}
   ```
4. 脚本内 `vercel inspect` 3 次取不到别名（已知偶发），打出「无法确认 alias」告警；随后手工 `vercel inspect tapetotapewiki.vercel.app` 确认 alias 指向新部署 `cyr5zbjmf`

> 复盘：**部署入口只有 `./deploy-wiki-site.sh`**。直接 `vercel --prod` 能上线，但会绕过门禁与部署日志，导致下游体检和上线日全部失真。

### 7.3 线上验证

DNS 污染绕过：`dig +short @1.1.1.1` 取真实 IP + `curl --resolve`。

| 路由 | 状态 |
|---|---|
| `/` `/faq` `/tier-list` `/guides` `/guides/talents-tier-list` | 200 |
| `/sitemap.xml` | 200，15 条 URL（8 静态 + 7 攻略） |
| `/robots.txt` `/icon.png` `/google12f8715471cef7b7.html` | 200 |

内容抽查：

- 首页 `<title>` = `Tape to Tape Wiki — 1.0 Guides, Squads and Unlocks`（50 字符）
- 首页渲染出 FAQ 首条、GA4 `G-DN7ERBL2FF` 出现在 HTML
- `/tier-list` 渲染出 Second squad / Dash talent / Benchwarmers
- 攻略页 `<h1>` 计数 = 1

### 7.4 线上 SEO 第一轮抓到的问题

`seo-check --live` 报静态页 title/description 超口径 + 攻略页 title 76 字符。

- 静态页：首页 title 17、`/guides` title 30、`/faq` title 23；`/guides` desc 125、`/faq` desc 117、`/tier-list` desc 134
- 攻略页：frontmatter title 56–60，但根布局 `template: '%s · Tape to Tape Wiki'` 又加了 20 字符 → 实际 76–80

处理：

1. 首页 default title、三个静态页 title/description 改到口径内
2. `lib/metadata.ts` 的 `generateGuideMetadata` 改用 `title: { absolute: frontmatter.title }`

修后 `seo-check --live`：**ERROR 0 / WARN 5**，只剩 canonical（2026-10-29 已决定暂不处理）。

> 值得进模板：**所有站点**的攻略页都叠加了 `· {site name}`，frontmatter title 已按 40–60 写，叠加后必然超 60。本轮只修了 tapetotapewiki，模板 `templates/wiki-base/lib/metadata.ts` 未动 —— 建议下一轮统一评估（改模板会影响 61 站，需单独一轮并复验）。

---

## 8. 台账与记录

| 文件 | 更新 |
|---|---|
| `keyword-results/CANDIDATE-POOL.md` #91 | 结论改为「✅ 已建站（2026-11-07 BUILD-R1）→ tapetotapewiki」，保留原判据与 `复采 2026-11-22` |
| `STATS-游戏站点统计.md` | `update-stats.mjs` 重算：61 站 / 1,234 篇；表头条目更新 |
| `.agent/deploy-log.jsonl` | 新增 1 条 ok |
| `dashboard/lib/sites.ts` | new-site.mjs 已写入注册条目 |
| `.agent/ga4-ids.json` | 新增 property 563132163 / G-DN7ERBL2FF |
| 飞书「站点台账(人工)2026-11」 | 新增一行，只填站点名 + GA4 两列 |

### 未填（拒绝编造）

台账三列 `建站成本(元)` / `实际人工小时` / `预估回本PV` 本轮**留空**。规则要求「实测值，不预估」，而本轮没有计量 token 费用与人工工时；按「数据来源不可编造」处理，待用户给出实际值后补。

---

## 9. 剩余人工项（Agent 不做）

> **2026-11-07 补记：广告位与 GSC 已由用户填好并完成同步，见 §12。** 下表保留当时的判断依据。

| 项 | 谁做 | 入口 | 不做会怎样 |
|---|---|---|---|
| 广告位 ×2 代码 | 人工 | 飞书「站点台账(人工)」两列 → 20:00 回填 | 站上无广告，没有收入 |
| GSC 属性 | 人工 | Search Console 新建 + 验证（`gsc-auth.mjs --status` 对账） | 没有收录数据，D+30 索引闸无法判 |
| 台账成本三列 | 人工给数 | 飞书「站点台账(自动化)」 | 回本模型缺输入 |

GSC 判定依据说明：`check-new-sites` 显示 GSC=有，但那只说明 `public/google*.html` 在位。按 2026-11-04 规则，唯一可信依据是 `gsc-auth.mjs --status` 的逐站对账。当前账号 61 个属性、台账 60 行 `GSC=是` 全部对得上，另 1 个属性不属于本项目 —— 由此推断 **tapetotapewiki 尚无 GSC 属性**（该站台账行还没填 GSC 列，不进对账）。

---

## 10. 本轮暴露的流程问题

1. **部署入口**：`vercel --prod` 可上线但不写 deploy-log，`check-new-sites` 会漏站。建议在 `check-new-sites.mjs` 里对「有目录、有线上站、但 deploy-log 无记录」的站报 ERROR，把这类漏记变成可发现的。
2. **攻略页 title 叠加**：模板层 `%s · {site}` 与 40–60 字的 frontmatter title 冲突，61 站全中。建议单独一轮改模板并全站复验。
3. **计词口径**：自写校验与 `seo-check.mjs` 差约 3%，应以脚本为准；写稿阶段的自测只能当预检。
4. **第三方字段继承**：旧评分报告的发行商字段（SteamDB）与官方冲突，说明「报告写下来的字段」也会被当事实继承。建议在建站清单里固定一行「发行商/开发商以 Steam 商店页为准复核」。

---

## 11. 时间线（可观测节点）

| 时间 | 事件 |
|---|---|
| — | 开工三查；`--due` 空名单，跳过采集 |
| — | 选题 #91；复采 89 有效词；SERP 复核 `P=0.5` |
| — | 页面矩阵 + 素材表 |
| — | `new-site.mjs` 生成站点；GA4 563132163 建好并注册 dashboard |
| — | 7 篇攻略完成；首轮规格校验 5 处违规 → 修 |
| — | 静态页（FAQ / Tier List）填好 |
| — | build + lint + residue + SEO 本地全过 |
| 11:24 | 首次 `vercel --prod`（⚠️ 未走标准脚本，未写 deploy-log） |
| 11:30:17 | `deploy-wiki-site.sh` 标准部署成功并写入 deploy-log |
| 11:3x | 线上 11 路由 200；内容抽查通过 |
| 11:4x | `seo-check --live` 首轮 → 修 title/desc → 复验 ERROR 0 |
| — | 池内结论、STATS、日志更新；commit + push |

> 具体分钟级时间以本文件与 `.agent/deploy-log.jsonl` 为准；未观测到的阶段不补时间戳。

---

## 12. 补记：广告位与 GSC 回填（2026-11-07 当日追加）

用户填好飞书两列广告位代码与 GSC 属性后，执行回填并同步到线上。

### 12.1 前置核对

```
node scripts/sync-ledger-manual.mjs --status-only
  → 需要回填：tapetotapewiki（广告位 global、广告位 guide）
  → ⚠️ 自动化表缺 tapetotapewiki 行，--apply 时会自动补（feishu-report --sites --apply）

node scripts/gsc-auth.mjs --status
  → 62 个属性，台账 GSC=是 61 行，对得上 61 行
  → 即：tapetotapewiki 的 GSC 属性已存在并验证
```

### 12.2 第一次回填失败（单次鉴权抖动）

```
node scripts/sync-ledger-manual.mjs --site tapetotapewiki --apply
  → zones 文件已写入（global / guide 各一条）
  → vercel deploy 返回 "Not authorized"（exit 1）
  → 台账自动化状态 = 失败
```

这是脚本头注释里记录的已知现象（2026-10-27 gonefishingwiki 同类）：单次鉴权抖动，不是凭据失效，也不是额度。**不要手改 state 文件绕过** —— 失败记录会让下一轮不靠 diff 强制重部署。

### 12.3 重试成功

```
node scripts/sync-ledger-manual.mjs --site tapetotapewiki --apply
  → 新部署 tapetotapewiki-j9b54ki09-...
  → 自动化状态：已完成
  → 已 commit + push（9542d0e）
```

### 12.4 线上复验

| 检查 | 结果 |
|---|---|
| `check-ad-slots.mjs --live` | ✅ tapetotapewiki（61 站通过 61，失败 0） |
| 首页 / 攻略页 `container-` 计数 | 3（global + guide + 布局位） |
| `/faq` `/tier-list` `container-` 计数 | 2 |
| 生产 alias | 指向 `tapetotapewiki-j9b54ki09-…` |
| `check-new-sites.mjs` | tapetotapewiki：广告位**两位齐**、GSC **有**、SEO 0 → 全部新站无缺口 |

### 12.5 结论

新站 D+0 配置四项（GA4 / 广告位 ×2 / 看板 / GSC）全部到位，只差台账成本三列（需实测值）。
