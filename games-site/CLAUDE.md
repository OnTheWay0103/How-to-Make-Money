# games-site — 游戏攻略站网络

> 通用约定见父级 `../CLAUDE.md`（仓库信息、Claude Code 配置、手机工作流等）。

## 目录放置规则（2026-11-12 起，MUST 遵守）

**规则相关目录只放通用规则，运行产物与一次性文档一律放 `logs/` 或 `others/`。**
目的是换任何 AI Agent（Claude Code / Codex / 其他）接手时，读 `.agent/`、`.claude/`、`docs/`、`scripts/`
就知道「这是规则、这是流程」，不用在几百个报告里翻。

| 目录 | 只允许放 | MUST NOT 放 |
|------|----------|-------------|
| `.agent/` | 通用规则、规则索引（当前只有 `README.md`） | 日报、QA 报告、扩充报告、交付记录、任何带日期的产物 |
| `.claude/` | Agent 配置：skills / agents / settings | 业务产物 |
| `docs/` | 长期有效的 STRATEGY / 岗位卡 / 交接契约 / 研究结论（可复用的判断依据） | 一次性方案、临时清单、某天某站的分析 |
| `scripts/` | 可反复执行的脚本 | 脚本跑出来的数据与报告 |
| **`logs/`** | **运行产物**：`daily-scan-*`、`qa-*`、`expand-*`、`delivery-*`、`build-*`、`gsc-report`、`lifecycle-report`、`adsterra-*`、`deploy-log.jsonl`、各类 state 与缓存 | 规则正文 |
| **`others/`** | **一次性文档**：改进方案、专项清单、单站改造计划、调研草稿（用完不维护的） | 会被脚本读写的产物 |

判定口径：
- **脚本要读/写的路径** → `logs/`（机器消费，按日期滚动，可清理）
- **人写、只给人看、不会被执行** → `others/`
- **换 Agent 后还必须照做的东西** → 留在规则目录（`.agent/` / `docs/` / `.claude/`）

执行要求：
- 新脚本 MUST 把输出路径写成 `path.join(ROOT, 'logs', …)`；MUST NOT 再往 `.agent/` 写产物
- 新写的一次性文档 MUST 落 `others/`，MUST NOT 直接塞进 `docs/`
- 发现规则目录里混进产物 MUST 在下一次相关提交里挪走，MUST NOT 攒着

## Agent 体系（MUST 遵守）

本项目有 10 个正式 Agent 岗位，岗位卡 + Profile 在 `docs/agents/`：

| Agent | 岗位卡 | Profile | 职责 |
|-------|--------|---------|------|
| 主 Agent（统筹） | 07 | 08 | 任务拆解、接力派发、验收、commit/deploy、规则闭环 |
| 游戏侦察员 | 11 | 12 | **只发现**：跑 `daily-scan.mjs --write` 出当天窗口原表 + 盯源健康，不评分不采词 |
| 候选分析员 | 22 | 23 | 三道闸（需求 / 竞争 / 可写）→ 产能闸排序取 5 → `logs/daily-scan-{date}.md` |
| 关键词研究员 | 13 | 14 | Google Suggest 采集、去噪分类、命中率分析 |
| 建站协调员 | 03 | 04 | 选游戏→建站→部署流水线（当前 ⏸️ 暂停） |
| QA 审核员 | 05 | 06 | 残留扫描、编造检查、PASS/FAIL 报告 |
| 内容合规审计员 | 01 | 02 | 内容合规审计（事实核验、断言清理、信任页）；AdSense 专项暂缓 |
| 性能监控员 | 15 | 16 | PV/UV 分析、重点站标记、扩充建议（⏸️ 暂停） |
| 生命周期管理员 | 20 | 21 | 月度分级 A/B/C/D、止损与恢复、回填站点台账 |
| 玩家反馈分析师 | 17 | 18 | Reddit+Steam 评论分析、内容缺口报告（⏸️ 暂停） |

执行规则：
- 派发子 Agent MUST 使用接力格式（任务编号/材料版本/完成标准/停止条件/MUST NOT）
- 派发子 Agent MUST 在指令中引用其岗位卡/Profile 文件路径（如「先读 docs/agents/03 + 04」）
- 派发子 Agent MUST 在指令中说明交接物（上游交付什么文件、下游检查什么）— 完整契约见 `docs/agents/19-全岗位交接关系.md`
- 验收 MUST 有证据链（build 输出 + 部署后线上验证）
- 出现新问题 MUST 更新对应 Profile（规则闭环），MUST NOT 只说「下次注意」
- 单点修改（1-2 文件）主 Agent 直接做；批量（3+ 文件）派子 Agent

## 交接协议（精简版，MUST 遵守）

Agent 之间不直接对话，通过**文件契约**交接：

| 交接 | 交接物 | 文件 | 检查方 |
|------|--------|------|--------|
| 侦察员 → 候选分析员 | 当天窗口原表 | `logs/daily-scan-{date}.json` | 分析员复核四个计数与源状态 |
| 分析员 → 关键词研究员 | 需采集清单 | `CANDIDATE-POOL.md` 状态 `需采集` | 研究员按 slug 采词 |
| 分析员 → 主 Agent | 建站队列（≤5）+ 差一点前 10 | `logs/daily-scan-{date}.md` | 主 Agent 复核三闸与排序后派建站 |
| 关键词研究员 → 建站协调员 | 关键词报告 | `keyword-results/{game}.md` | 建站协调员检查主题覆盖 |
| 建站协调员 → QA | 站点目录 + SEO 检查结果 | `games-site/{site}wiki/`（+ 结构层 ERROR 时的 `logs/seo-fix-<site>.md`） | QA 按 Profile 全检，并复核 `seo-check.mjs --live` exit 0 |
| QA → 主 Agent | QA 报告 | `logs/qa-report.md` | 主 Agent 按 PASS/FAIL 决策 |
| 合规审计员 → 主 Agent | 审计报告 | 工作区修改 + 报告 | 主 Agent 验收证据链 |
| 监控员 → 主 Agent | 监控报告 | `logs/monitor-report.md` | 主 Agent 决策扩充 |
| 生命周期管理员 → 主 Agent | 分级报告 + 台账分级 | `logs/lifecycle-report.md` + 站点台账(自动化) | 主 Agent 决策加码/止损 |
| 反馈分析师 → 主 Agent | 反馈报告 | `keyword-results/{game}-feedback.md` | 主 Agent 决策补缺口 |

核心接力（唯一 Agent↔Agent 前后交接）：**建站协调员 → QA 审核员**（PASS/FAIL 分流）。

## 项目概述

基于 **Next.js 静态站点 + Vercel** 的游戏攻略站矩阵，通过 Google 搜索获取自然流量，目标 Adsterra 变现（AdSense 2026-10-25 起暂缓）。

## 战略基线（MUST 遵守）

> 完整规则见 `docs/STRATEGY-生命周期与止损.md`。这里只放会被反复用到的硬约束。

- **每日第一件事**：开工先跑 `node scripts/check-new-sites.mjs`（默认最近 3 天新上线站）——查线上状态/GA4/广告位/看板注册/GSC/SEO ERROR；缺口当天分类处理（GA4 / 看板注册本该由建站脚本自动完成，缺了=那一步报错了，主 Agent 按 `ga4-create-property.mjs` 补跑命令补；广告位=人工填飞书人工表，Agent 只报清单不代填；GSC 文件从在运营站复制；SEO ERROR 按 seo-check 分工；线上异常主 Agent 修）。理由：新站头几天没配 GA4 就没有 PV 记录、没配广告位就没有收入，过了这几天数据永远补不回来，而 D+30 观察闸和 D+90 止损都要用这段 PV
- **每日第一件事（第二查，2026-11-11 起，同日升级为三池）**：跑 `node scripts/daily-scan.mjs --harvest --probe --write` —— 一次拉三个池：**A 前瞻**（`filter=comingsoon`，距发售 **0~21** 天（2026-11-20 由 7 改 0 —— 29 个同名域名里 8 个在发售前 7 天内注册，正好落在 A/C 两池之间的缝），门槛独立词 ≥12 / 攻略型 ≥8，先建 3–5 页骨架；A 池采到 0 词记「观察，不判死」不在统计里冒充失败）、**B EA**（`tags=493&sort_by=Released_DESC`，进入 EA 30~180 天，评测 ≥300；`tags=493` 是社区标签、EA 转正后仍留着，所以 2026-11-13 起脚本先批量过 `IStoreBrowseService` 判 EA 状态，**已转正（带 `release_from_early_access_date`）的一律剔除**，取不到记 `unknown` 并保留 —— 取不到 ≠ 已转正。实测依据：改前 87 个命中里 36 个（41%）不是在营 EA，且按评测排的前 6 名全是 1.0 已转正，每天占满 B 池配额）、**C 发售**（`Released_DESC` 最近 **30** 天，评测 ≥10；2026-11-13 由 14 改 30 —— 0~14 天里有 80% 的 EA 新游当时评测 <10 被判丢弃，而 D+15~30 有 58 个已过线却两池都看不见）；短名单过 `appdetails` 类型闸后排掉 meme/派对/软件；采词配额 A8/B6/C6；再探 `{slug}.wiki` / `.wiki.gg` / `{slug}wiki.com` 定竞争；排序第一键是**攻略型词绝对数**，取前 **5** 个进建站队列。MUST 复核 `logs/daily-scan-{date}.md` 的三池计数与三个闸；0 合格就报「今天没有」，MUST NOT 为了让流水线有产出而降闸门；连续 3 天 0 合格 MUST 查窗口天数与门槛。**为什么三池**：只扫发售后的窗口永远 D+0~12 才看见，建站+收录到 D+15~30，首发高峰已过；而竞争也是发售周才长出来（Phantom Blade Zero D+12 真实 P=3.5，T-7 时还没有）；评测数是滞后指标，会让前瞻/EA 池在预筛里数学上不可见。B 池**不做增速预测**，直接建站后看 PV；排序第一键 2026-11-13 由评测绝对值改**评测速度 `reviews/ageDays`**（绝对值会让挂了 170 天的老 EA 永远占位；C 池不换，见 `docs/STRATEGY-选词与评分.md` §2.1.1）。**复采机制与候选池状态机已废**（`check-stale-actions.mjs` / `check-unbuilt-candidates.mjs` 2026-11-11 退役，`CANDIDATE-POOL.md` 冷冻只读）。理由：2026-11-10 实测 193 条 `放弃` 行只有 2 条带机器可读复采日，18 条把复采意图写在散文里（和 #169 同一失效类）；11 月因需求放弃的 72 个可复核候选里 **69 个（96%）采词时点落在发售前或 D+0~3**，而那窗口有效词中位数只有 7、过门比例 29%，D+4~7 是 62/90% —— 问题不是巡检不到位、也不是没游戏，是采得太早；窗口每天滚动本身就是复采，不需要记账（2026-11-13 修正：滚动的复采次数 = 窗口天数，14 天只复采 14 次，慢热游戏第 20 天才过评测线就永远丢失 —— 故 C 池窗口拉到 30 天，依据见 `others/B池模拟-2026-11-13.md`）
- **模式**：概率生意，多站长尾铺量。单站跑通线 = **30 天 PV ≥ 300**（不是原帖的"日 UV 50"）
- **内容口径**：**页型 + 词数**，不数篇数。首批 5–8 页、5 类页型（codes / 新手 / tier list / 核心机制或 boss / FAQ）、总词数 ≥ 8,000、单篇 ≥ 1,200；**D+30 ≥ 15–20 页**
- **页面矩阵**：一个搜索意图 = 一个内页；每站先出 `keyword-results/{slug}-matrix.md`（词 → 页 → 意图 → 素材源 → 优先级），MECE 分组、禁止 `gameplay`/`general` 这类大空类；页型是候选池不是必建清单
- **素材**：每页 ≥2 个独立来源且 ≥1 官方（Steam/官网/官方公告/官方视频），写进 `keyword-results/{slug}-sources.md`（URL + 抓取日期）；AI 只做过滤整理，搜索建议与竞对正文不算事实来源
- **写作**：title 40–60 字符、description 140–160、有且仅有 1 个 H1、首段 40–60 词直答、正文 ≥1,200 词；同类页每批 ≤5 篇，**批量前先做透单页**。**每页 ≥1 个非文字元素**（原创 SVG 图 / ≥5 行数据表 / 官方可嵌入媒体；维护补页强制，新建站逐步执行），MUST NOT 用竞品截图或 AI 生成的假游戏画面（2026-12-08 加）
- **建站模板**：三层分离（框架 `app/`+`components/` / 配置 `lib/` / 内容 `content/`）；新站 MUST 用 `node scripts/new-site.mjs` 从 `templates/wiki-base/` 生成（2026-10-26 建成），MUST NOT 从在运营站复制
- **节奏**：**每天 ≥ 5 个新站**（≈ 每月 150 站）；每站上线后 4 周内每周 +5–10 页
- **台账**：每月**两张表**（2026-10-26 起）—— `站点台账(自动化)YYYY-MM`（脚本写：PV/环比/营收30天/分级/攻略数）+ `站点台账(人工)YYYY-MM`（人写：GA4 ID / GSC 状态 / 三个广告位代码，填了=人工做完了）。两张表的 `站点` 列都写**裸域名**（`witchspirewiki.vercel.app`，不带 `https://` 与结尾斜杠），已无 `域名` 列；脚本用 `siteDirOf()` 反推目录名。新月份 `node scripts/roll-month-ledger.mjs --month YYYY-MM --apply` 一次建两张；脚本按 `站点台账(自动化)|(人工)YYYY-MM` 解析表名，缺表报错
- **人工回填**：人工表的值由 `sync-ledger-manual.mjs` 每天 **20:00**（launchd `com.games-site.sync-ledger-manual`）回填进站点并部署，**只部署有改动的站**、单次上限 10 站。GSC 列纯提醒、`广告位3-todo-code` 占位，程序都不写。另有两列由程序写：`上线日`（每轮从自动化表同步，用来看某行空着是新站还是漏填）、`自动化状态`（`已完成`=GA4+两个广告位全填且全上线 / `待补填`=只填了一部分 / `待回填`=填全了但没落地 / `失败`=下轮强制重部署 / 空=还没填）
- **检查点**：D+30 看索引（GSC 收录 ≥ 50%）、D+60 看进词、D+90 看排名点击；**D+90 前不做流量止损判断**（唯一例外是条件 B，见下条，它数广告挂了多久不是站上线多久）
- **止损**：D 档 = 满足任一条件 → **停止投入 + 台账标记 `不再维护`**。**条件 A**：30 天 PV < 50 且上线 ≥ 90 天且环比 < +30%；**条件 B**（2026-11-03 加）：30 天 PV < 50 且 **广告位上线 ≥ 60 天** 且累计营收 = 0——计时从 `logs/adsterra-state.json` 的 `deployedAt` 算，MUST NOT 用站上线日（Adsterra 2026-10-05 前无数据、广告位 10-23→26 才接上，用站上线日会把只挂 8 天广告的站判成「两个月零收入」）。`不再维护` 的站 **MUST NOT 再扩词**。扩词名单**只认** `node scripts/expansion-targets.mjs --json` 的 `eligible[]`（现取 dashboard 流量 + 台账状态，条件 `PV30 > 1000 且 状态 ≠ 不再维护`），MUST NOT 用文档里的旧 PV 表或 `logs/expand-daily.json` 的 `sites[]` 当名单（2026-10-27 教训：那轮扩了 PV30=808/695 的两站，漏了名单内两站）；写稿前 `--verify <site>` 必须 exit 0；MUST NOT 删站、下架、改代码
- **模板**：当前只用一套 wiki 模板，**模板差异化暂不做**，等整条建站流程理通顺后再增加
- **外链**：D+30 起，**每个合适站点每周 1 条**（合适 = PV30 ≥ 50 且上线 ≥ 30 天且状态 ≠ `不再维护`，当前 30 站）；实际可发 = **已开通平台数 × 3**（单平台单账号每周 ≤3 篇，当前只有 dev.to = 3 篇/周）；名单只认 `node scripts/backlink-queue.mjs --write` 生成的 `logs/backlink-queue.md`（MUST NOT 凭记忆挑站），每篇 2–3 条链接只打 1 个站并指向 top 内页，发完 MUST `node scripts/link-check.mjs --write` 实测 rel；完整口径见 `docs/STRATEGY-外链建设.md`，SOP 见 `SOP-游戏攻略站上线.md` 7.9
- **数据来源**：流量一律取 `dashboard /api/traffic`，营收取 Adsterra Publisher API（`scripts/lib/adsterra.mjs`，只读），MUST NOT 编造或估算；取不到时报"不可判定"，不许当 0。Adsterra 单次查询区间 **≤ 366 天**（超了 422），累计营收由脚本分片
- **挖词**：MUST 用 `node scripts/harvest-keywords.mjs --game "官方写法" --slug ... --genre ... --write`；锚定词带空格、固定 `hl=en&gl=us`、先裸词（三条实测教训见 `docs/STRATEGY-挖词与词库.md` 3.1）；**品类 MUST 选对**（射击/战术用 `shooter`，MUST NOT 拿不准就退 `default` —— default 没有 `mods`/`weapons`/`maps`/`settings`，四类需求整块不可见），**二阶扩展默认开**（`--expand 12`，种子从已采词自己长出来）；交付矩阵前 MUST 拿每页 1–2 个核心词去浏览器实搜抽检，长尾对不上 = 覆盖不全 MUST 重采（2026-11-12 GROUND BRANCH 实测：default 采 143 词漏掉三大聚类，换 shooter + 扩展后 303 词、攻略型 33→138）
- **每条词 MUST 带来源**（`渠道:细节`，如 `google_suggest:后缀:codes`）；**有效词 ≥20** 才进建站评分，否则判「搜索需求低」
- **采集节奏**（按**美东时间** America/New_York 排期）：发现轮每天 2 次（美东上午 08:00–09:00、下午 15:00–16:00，实际 launchd 固定本机 21:00 / 次日 04:00，换算依据见 `auto-build-site.plist` 注释）；扩词轮（周二/周五）与复盘轮（周一）当前含在发现轮全流程内、未单独排期；全部轮次 MUST 避开 DeepSeek 高峰期（工作日 09:00–12:00、14:00–18:00 北京时间），走半价。排期口径 MUST 先按美东窗口换算成固定本机时刻，并在 plist 注释里写清换算依据（launchd 无法按 job 设 `TZ`），MUST NOT 只看本机时刻随手排
- **词库索引**：`keyword-results/INDEX.md` 由 `node scripts/keyword-index.mjs` 生成，MUST NOT 手改
- **选词（2026-11-11 重写）**：**滑动窗口 + 三道闸**，全过就建、不过就不建、不记录状态。闸 1 需求：**独立词 ≥20 且 攻略型词 ≥15（绝对值）**（用报告头的独立词数，不是有效词条数 —— 它是可归因数的上界，更严；占比只记不设线）；闸 2 竞争：**探测 + 一条 SERP 取最大值**，`P = max(P_探测, P_SERP) ≥ 3` 今天跳过；闸 3 内容可写：能填满首批 8 页且素材 ≥2 源含 ≥1 官方。**四维评分（0–5 分 / ≥14 可建）与硬否决已废**：19–22 分 7 个站 PV30 全为 0、唯一跑通的 17 分站 PV30=1157，分数没有预测力。执行入口只有 `node scripts/daily-scan.mjs`，完整规则见 `docs/STRATEGY-选词与评分.md`。
**采词预算（2026-11-17 改）**：总量固定 **20**，配额 **A 2 / B 6 / C 6**，余量按 **B→C→A** 补位（原 A8/B6/C6、A→B→C 补位）。A 池降配的依据是实测 8/8 空转：未发售游戏在 Suggest 里还没有 `codes`/`tier list` 后缀，闸 1 的「独立词 ≥12」发售前结构上过不了，当天 8 个名额产出 `0/0/0/0/0/0/1/42` 词；A 池重启条件是「有前作/系列词库或 demo 已上线能采到词」。**短名单同池同品类（`genres[0]`）最多 2 个**（当天 C 池短名单被 3 个体育经营模拟占位），被挤掉的候选按原排序补回、不丢。**轮转与历史顺延（2026-11-26 加，治 11-20~26 连续 7 天 0 建站）**：①采词队列按 `--rotate-days`（默认 5）轮转——从没采过/报告过期的排前，5 天内采过的不占名额（原队列连续 7 天逐字相同：C 池 1,485 个只采 6 个，B 池 38 个里 29 个已测过仍天天重测）；②建站队列不再只取当天 `gate1`，窗口内、报告通过闸 1（≤14 天）、未被闸门 2/3 排除的历史候选一并顺延（原 `pool = gate1` 让 Noble Fates 74/29、Loftia 182/15、Find The Needle 117/43 这类 11-13 就过闸的候选永远不再出现）；③A 池排序由「离发售越远越先」改**离发售最近优先**（原排序每天把 2 个名额给最不可能有词的 T+21 候选，A 池连天 0 词）；④**采词整轮请求全失败 MUST 记 `不可判定`**，`harvest-keywords.mjs` 退出码 3 且不写报告——2026-11-24 Queen's Domain 21/21 失败被写成 0 词报告、判成「词不足 0<20」，次日采到 111 词就建了站
- **新站事后闸**：上线满 **D+30 且 PV30 < 50** → 标 `观察`，**不扩词、不投入**；D+90 仍 < 50 且环比 < +30% → 按 D 档止损。事前评分只决定「建不建」，事后闸决定「继不继续投」
- **老站维护（2026-12-08 改，替代「只体检不开药」）**：`daily-maintenance.sh` **每天 3 轮（01:10 / 03:10 / 05:10；2026-12-23 由 7 轮减到 3 轮）**，只处理 **PV(30d) > 100 且 生命周期状态 ∈ 加码/维持** 的站（台账读不到 → 报「不可判定」、本轮不产出；`--min-pv` / `--status` 可调）；当日拉完 GSC、生成缺口队列后**直接补页**（`MAINTENANCE_WRITE=1`，每次最多 **5 条**，做不完留队列）；**每个改动/新建页面 MUST 至少 1 个非文字元素**（原创 SVG 图 / ≥5 行数据表 / 官方可嵌入媒体；MUST NOT 用竞品截图或 AI 生成的假游戏画面）；观察中 / 不再维护 / PV ≤ 100 的站不投入。队列含三类任务：`gsc-gap` / `autocomplete`（补页/补节）+ **`weak-page`**（2026-12-28 加，来自 `gsc-weak-pages.mjs` 同源判定：排得上但 CTR < 同排名桶中位数×0.5 → `rewrite-title` 改该页 title/description，不改正文、不要求非文字元素，每轮最多 2 页）+ **`weak-page-device`**（2027-01-01 加，GSC `device` 维度：mobile CTR < desktop CTR×0.6 且差 ≥1 个点 → 手机 SERP title 截断，主词前置/缩短 title）；Prompt 见 `docs/维护补页-Prompt.md`，规范见 `docs/STRATEGY-内容生产.md` §4.1.1
- **需求闸门**：**独立词数 ≥20**（`keyword-results/{slug}.md` 报告头），采词失败写 `不可判定`，MUST NOT 当 0 词判死；**攻略型词 < 15 → 今天跳过**（占比只记不设线，2026-11-11 改）
- **生命周期分型决定投入深度（2026-12-01 加）**：选品三闸不变，生命周期只回答「建多深、养多久」。**绿灯**（多人/合作/在线 PvP、近 90 天更新或 DLC、模拟经营/沙盒、Build/职业/卡组深度、创意工坊、系列续作）≥2 条 → **长期候选**：首批 8 页 → D+30 扩到 15–20 页 → 之后每版本或每月补 1–2 页；**红灯**（纯单机线性 8–20h、发售后再无更新、无多人/工坊、评测集中首月、梗/派对一次性、非大 IP 重制合集）≥2 条 → **周期候选**：6–8 页吃峰值，**D+60 复核**，当月点击 < 峰值 20% 且品牌词曝光同步下滑 → 停止扩词（不删站、不下架、不改代码），保持 ≥40% 或回升 → 转长期维护。**类型只排优先级**，最终用 D+30/D+60 的 GSC 留存验证（同为 RPG：Spiritvale/Sephiria 掉，Aincrad/Relic/Witchspire 稳）。建站队列每个候选的生命周期信号由 `daily-scan.mjs` 自动生成（md「生命周期信号」节 + JSON `buildQueue[].lifecycle`，`--no-lifecycle` 可关；取不到记 `未核`），主 Agent MUST 复核并人工补判脚本标 `未核` 的项（Build/职业/卡组深度等），MUST NOT 把 `未核` 当通过。产能排序在现有名单内按 `PV30 ÷ 攻略数` 降序，MUST NOT 给周期型/D 档加页，MUST NOT 绕开 `expansion-targets.mjs --json` 的 `eligible[]`。依据 `others/游戏生命周期分析-2026-12-01.md`，完整规则见 `docs/STRATEGY-生命周期与止损.md` §4.2
- **Trends**：仅在怀疑「尖峰陷阱」（暴涨后迅速回落）时看一眼 `{游戏名} codes` / `{游戏名} wiki`，**不再强制记录四项**（曲线本身取不到，页面无 timelineData，记了也是空转）
- **竞争**：只数「专门攻略站」（独立域名+围绕该游戏+持续更新，**含 Fextralife / Game8 / IGN Wiki / Fandom 的该游戏专属 hub**），厚站计 1（sitemap ≥20 条 URL）、薄站计 0.5；**`P = T + 0.5t ≥ 3` → 今天跳过**（不是永久放弃，明天窗口还在会重判）；Reddit/Steam/YouTube/大站单篇不计；403/000 记 `不可读`，不计分但 MUST 写进输出
- **竞争检查**：**两段取最大值**——先域探测（`{slug}.wiki` / `.wiki.gg` / `{slug}wiki.com`），**再必跑** 1 条 WebSearch `{Game} wiki` 补 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub（各计厚站），`P = max(探测, SERP)`。只用探测的理由：2026-11-10 实测两家专属站（17 页 / 176 页）6 条 SERP 查询**一条都没返回**；只用 SERP 的理由：2026-11-11 实测 Phantom Blade Zero 探测 0.5、SERP 3.5 —— 探测只看得见「拿游戏名做域名」的站，是**下界**。**结论 MUST 回写**（2026-11-16 加）：`node scripts/serp-verdict.mjs --set <slug> --p <值> --note "<证据>"` 写进 `logs/serp-verdicts.json`（30 天有效，过期重判），`daily-scan` 按 `P_eff = max(探测, SERP)` 取队列；`P_eff ≥ 3` 的**不占产能闸名额**，且 **2026-11-17 起在采词前就排除、不再占采词名额**（已判死的候选每轮吃满 C 池 6 个采词配额，更深的候选采不到词就永远过不了闸门 1 —— 11-16 21:00→11-17 21:00 连续 3 轮 `过闸1=6/可建=0` 的根因）。**采词前排除有两段，MUST 都开**：①读 `logs/serp-verdicts.json` 剔已复核过的；②短名单全部跑一次**域名探测**，`P_探测 ≥ 3` 的直接剔（20 个采词名额里 6 个给了 Tyr/Sandustry/OpenFront/Breathedge 2/Phantom Blade Zero/CoD MW4 这种探测即 `P=3` 的候选，采完才发现）。从「差一点」只取标「三闸已过」的顺延（理由：11-14~16 连续 4 轮队列逐字相同、0 建站，第 6/7 名三闸已过却一次没被建）
- **撞名检查**：攻略型词 ≥15 不代表能写 —— 通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类（Silica 30 个「攻略词」里 25 个是 `osha silica guidelines` 这类粉尘规范），MUST 人工扫一眼词表，闸门 3 兜底
- **内容闸门**：能否填满首批 8 页（新手 / 核心机制 / 角色·敌人·物品 / 成长 / FAQ 里 ≥3 类有词）+ 素材 ≥2 独立来源且 ≥1 官方。旧「可写独立页 ≥20 才够 4 分」已废：没建之前数不准，实际建站从没被它拦过
- **成本**：台账加 `建站成本(元)` / `实际人工小时` / `预估回本PV`；回本 PV = 成本 ÷ (RPM/1000)，RPM 用 **$1–5/千次**（第三方基准，标来源与日期）；口径是**组合回本**，不是单站回本
- **产能闸**：每天建站队列最多 **5** 个，排序 = 独立词 ↓ → 攻略型占比 ↓ → 评测数 ↓ → `P` ↑ → 发售天数 ↑；超出的明天窗口还在会重排，不丢。MUST NOT 因「看起来会火」超编 —— 闸门放松后瓶颈是写作产能（一站 8 篇 × 1,200 词 ≈ 1 万字），不是候选供给
- **选词完整规则**见 `docs/STRATEGY-选词与评分.md`；岗位是候选分析员（`docs/agents/22` / `23`）
- **变现**：**AdSense 暂缓（2026-10-25）**，只走 Adsterra；新站不注入 `ca-pub`，存量站代码不动（见 `docs/STRATEGY-域名与部署.md` 第六节）
- **域名**：当前维持 `*.vercel.app` 子域（2026-11-25 复盘）；风险 = URL 绑定托管账号，换账号即换 URL；将来迁移 MUST 先 301
- **托管**：当前 Vercel Hobby 单账号；Hobby 条款禁止商业用途、多账号分摊属规避限制，风险记在节点 18 备注；2026-11-25 复盘 Pro / Cloudflare
- **广告位**：每站 Adsterra `global`（Social Bar）+ `guide`（Native Banner）两个位；**唯一入口是飞书「站点台账(人工)」两列** → 20:00 回填脚本调 `adsterra-sync.mjs` 写 `<site>/lib/adsterra-zones.ts` 并部署，上线状态记 `logs/adsterra-state.json`；「广告位管理」表已删（2026-10-26），MUST NOT 手改 zones 文件或站点广告代码
- **广告位必须挂在每个页面**（2026-10-29 用户要求）：`global` 由 `app/layout.tsx` 全站渲染，`guide` 由 `components/PageAdBanner.tsx` 在 layout 层渲染并按路径排除 `/guides/*`（`GuideLayout` 已内联同一 zone，否则一页两条）；MUST NOT 把 banner 写进单个页面或首页专属块 —— 写进页面就一定会漏，而漏了配置侧查不出来（当时 50 站两个位齐全，`/guides` `/faq` `/tier-list` `/about` `/contact` `/privacy` `/terms` 却完全没有可见广告）。**新增页面/新站 MUST 自动继承**：广告位只在 layout 挂一次，MUST NOT 在新页面手工复制 `AdsterraSlot`。校验用 `node scripts/check-ad-slots.mjs [--live]`，exit 0 才算通过（`--live` 另抓线上 HTML 数 `container-`）
- **SEO 检查**（2026-10-29 起）：建站/上线后 MUST 跑 `node scripts/seo-check.mjs --site <site> --live`，exit 0 才交 QA。ERROR 按 Profile 分工修——内容层（缺 title/description、两页 title 或 description 重复、图片无 alt）由建站协调员自己改 `content/guides/*.md` 后重跑；结构层（缺文件、robots、noindex、`<h1>`、sitemap 漏页、软 404、页面非 200）写 `logs/seo-fix-<site>.md` 交主 Agent。MUST NOT 靠删页面或加 noindex 规避；WARN 中 **canonical 与 title/description 长度两项按 2026-10-29 决定暂不处理**
- **URL 生命周期（2026-12-01 起，MUST 遵守）**：已被 GSC 收录/有曝光的 URL MUST NOT 直接删除。合规合并二选一：把内容并进**同一个 URL**，或保留旧 URL 并在 `next.config.ts` 的 `redirects()` 里 `statusCode: 301` 到最接近的现页。每次删/改 URL MUST 在部署后 `curl -I` 旧 URL 确认 **301 而不是 404**。背景：2026-08-11 AdSense 合规把 themound `guides/enemy-guide`（占当月点击 67.8%）删了没 301、404 了三个多月；sephiria/spiritvale 也各有一批被删页。复盘见 `others/流失站点复盘-2026-12-01.md`
- **GA4**（**2026-11-03 起脚本自动建，人工建 property 已废**）：`node scripts/new-site.mjs` 生成站点后自动调 `scripts/ga4-create-property.mjs` —— 建 GA4 属性 + WEB_DATA_STREAM、写 `<site>/lib/seo-config.ts` 的 `googleAnalyticsId` 与 `dashboard/lib/sites.ts` 的注册条目、回填飞书「站点台账(人工)」的 `GA4-measurementID` / `GA4-propertyID` 两列（该站还没有行时自动补一行，只填 `站点`+GA4 两列，之后 `sync-ledger-manual.mjs` 不会再建第二行）。`--no-ga4` 可跳过；这步失败**不阻断建站**，只告警并给补跑命令 `node scripts/ga4-create-property.mjs --name "<X> Wiki" --dir <site> --siteurl <域名>`（已建过时加 `--dir` 即复用，不会重复建属性）。建完 MUST `node scripts/check-dashboard-registry.mjs --site <site>` exit 0
- **GA4 权限**：服务账号 `dashboard-ga-reader@midyear-psyche-501006-c0.iam.gserviceaccount.com` 是 GA4 账号 `accounts/399603028`（56 个属性全挂在这个账号下）的**账号级编辑者**，新属性自动继承读权限（2026-11-03 实测：脚本建的测试属性 dashboard 直接读得到）。**MUST NOT 再逐个属性加「查看者/读取者」**，也不要再人工去 GA4 后台建属性（会与脚本建的重名、飞书两列对不上）；只有属性挂到别的 GA4 账号下时才需要处理，且改的是**账号级**访问管理
- **GSC 属性是否已建 MUST 用数据说话**（2026-11-04 起）：判定依据只有 `node scripts/gsc-auth.mjs --status` 的**逐站对账**（列出台账填了 `GSC=是`、账号里却没有的站），MUST NOT 用「验证文件已部署」当依据——`public/google*.html` 是从在运营站复制过去的，56 站同名同文件，文件在位 ≠ 属性存在（2026-11-04 查出 8 个 8–9 月老站就是这种情况）。OAuth 凭证在 `~/.config/google/gsc-oauth-client.json`（桌面应用，**不是 Web 应用**）+ `gsc-oauth.json`，均 600、不入库。**sitemap 提交已自动化（2026-11-30 起）**：`node scripts/gsc-submit-sitemaps.mjs` 每天在定时轮里跑，给**已验证**属性提交 `sitemap.xml`（未验证的跳过并点名；已提交未满 30 天的跳过）。用户不再手动提交 sitemap；新站验证通过后由这条命令自动补提交。提交失败 MUST 报告但 MUST NOT 阻断整轮
- **GSC 账号固定 + 浏览器 profile 必须对应（2026-12-02 起）**：全部 GSC 属性在 **`zhaoq8278@gmail.com`** 名下，浏览器对应 **Chrome Profile 2 = ego Profile 7**；对应关系唯一来源 `docs/GSC-账号对照.md`。**数据读取与 sitemap 提交一律走 API**（`gsc-auth.mjs --status` / `gsc-submit-sitemaps.mjs`），不需要开浏览器；**必须开浏览器**（建属性、验证、Search Console UI 排查、重跑 GSC OAuth）时 MUST 用 **ego-browser 且 `profileId=7`**，MUST NOT 用 `open`/默认浏览器（会落进别的账号）。重跑 `gsc-auth.mjs` 后 MUST 看 `--status` 的属性数：**应与台账 `GSC=是` 行数对得上（2026-12-02：107 个属性 / 95 行全对上），是 0 = 串号**，当场重做，MUST NOT 继续跑提交脚本（它会逐站静默 skip）。教训：2026-12-02 07:18 的重授权用了默认浏览器的另一个账号，token 有效但 `/sites` 返回 0，全站 sitemap 自动提交与周报 GSC 段静默停摆，当天 `legendofdefenderswiki` 由本人手工补提交
- **Dashboard 内部接口鉴权**：`/api/diagnostics` 与 `/api/ga4/*` 会暴露 GA4 账号 ID、全部属性 ID、每站 PV，还能建/删属性，而 dashboard 是公开域名 —— MUST 带请求头 `x-dashboard-token`，缺令牌一律回 **404**（不暴露路由存在），Vercel 上没配 `DASHBOARD_TOKEN` 时 fail closed。令牌值在 Vercel 项目 `dashboard` 的 Production 环境变量 + 本机 `~/.config/games-site/dashboard-token`（600），**MUST NOT 入库、MUST NOT 在对话里贴值**。新增内部接口 MUST 复用 `dashboard/lib/api-auth.ts`

## 站点矩阵

| 站点 | 目录 | 搜索词 | 攻略数 | 状态 |
|------|------|--------|--------|------|
| Witchspire Wiki | `witchspirewiki/` | 88 | 18 | ✅ |
| Mistfall Hunter Wiki | `mistfallhunterwiki/` | 89 | 22 | ✅ |
| Echoes of Aincrad Wiki | `aincradwiki/` | 107 | 17 | ✅ |
| The Mound Wiki | `themoundwiki/` | 46 | 10 | ✅ |
| SpiritVale Wiki | `spiritvalewiki/` | 116 | 10 | ✅ |
| **Dashboard** | `dashboard/` | — | — | ✅ |

## 技术栈

Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 + Vercel + GA4 + GSC + Recharts

## 依赖与磁盘约定（MUST 遵守）

> 2026-09-09 起生效。此前 41 站各自 npm 平铺 node_modules 共占 ~18.7G；改用 pnpm 全局 store 后全部依赖仅占 **~479M**（唯一副本 + 硬链接共享）。

- wiki 站依赖管理 **MUST 用 pnpm**，MUST NOT 用 npm（npm 平铺会每站复制 ~460M）
- 每站 `pnpm-lock.yaml` MUST 入库；MUST NOT 提交 `node_modules/`
- wiki 站**日常不保留 node_modules**（省磁盘）；QA/build 前在目标站 `pnpm install`，store 秒级链接
- 各站 node_modules 用 `du` 相加会偏大，属硬链接统计错觉，实际磁盘只有一份
- `dashboard/` 与仓库根目录保留 npm，不纳入 pnpm 范围
- **字体 MUST 用 geist 自托管**（`geist/font/sans` + `geist/font/mono`）；MUST NOT 用 `next/font/google`（fonts.googleapis 被墙，本地 build 必挂）
- 各站 `vercel.json` 的 `installCommand` MUST 为 `pnpm install`
- `.next/` 构建产物可随时清理（可再生），排查磁盘占用时优先查它

## 项目结构

```
games-site/
  <gamename>wiki/                # 独立 wiki 站点（Next.js 静态站）
  dashboard/                     # 流量聚合看板
    app/page.tsx, layout.tsx     # 主页面 + 布局
    app/api/                     # GA4 数据代理 API
    components/                  # React 组件
    lib/                         # GA4 客户端、站点注册表
  keyword-results/               # 关键词调研数据
```

> ⚠️ **旧 harvest 脚本已归档**（`e95cfe1`，7/31）：`harvest-curl.sh` / `harvest-light.mjs` /
> `harvest-keywords-browser.mjs` 在 `docs/archive/`，别再按那些路径找。
> **现行采集器是 `scripts/harvest-keywords.mjs`**（2026-10-25 重建，脚本驱动，见
> `docs/STRATEGY-挖词与词库.md`）。采集前必读：本机 DNS 会把 `suggestqueries.google.com`
> 污染到 `69.63.176.59`（Meta IP）导致 SSL 失败 —— **这不是"被墙"，是 DNS 投毒**；
> 脚本每次现取真实 IP + `--resolve` 直连，不需要代理。

## 核心文档

| 文档 | 用途 |
|------|------|
| `SOP-游戏攻略站上线.md` | **最重要** — 新站上线全流程 |
| `docs/STRATEGY-生命周期与止损.md` | **战略基线** — 内容口径、D+30/60/90 检查点、A/B/C/D 分级与止损 |
| `docs/STRATEGY-挖词与词库.md` | **挖词规范** — 五层渠道、来源标记、采集频率与排期、三问自检、去噪判定、词库命名、GSC 接入 |
| `docs/STRATEGY-选词与评分.md` | **选词规范** — 滑动窗口 + 三道闸（独立词 ≥20 + 攻略型词 ≥15 / `P≥3` 跳过）、产能闸排序、旧四维评分废除证据 |
| `docs/STRATEGY-域名与部署.md` | **域名账号规范** — 子域/自有域名决策、Vercel Hobby 限额与风险、GA4 流程、Adsterra 两位配置、AdSense 暂缓 |
| `docs/STRATEGY-内容生产.md` | **内容生产规范** — 页面矩阵 MECE、双源素材、写作规格、批量红线、三层模板、构建门禁（节点 22–34） |
| `docs/STRATEGY-外链建设.md` | **外链规范（第一版）** — 来源分级、每站 ≥3 条存活口径、节奏、红线，待一个月实测后改第二版 |
| `docs/SOP-周度数据复盘.md` | **周度数据复盘 SOP** — `scripts/portfolio-report.mjs` 一条命令出周报；问题→动作映射、口径、护栏、与周一复盘轮的关系 |
| `docs/不再维护站点.md` | **D 档名单与处置** — 不再维护 = 停止投入、保留托管/外链，不删站；仅在合规或明确 301 合并时处理 |
| `docs/STRATEGY-用户反馈.md` | **用户反馈流程** — 反馈邮箱通道（contact 页 + 页脚 mailto，85/85）、手动导出 mbox → `scripts/feedback-digest.mjs` 摘要、按分类的处理闭环 |
| `docs/RESEARCH-生财手册内容生产对照.md` | **方法论对照** — 生财航海手册内容生产章节总结与取舍记录（2026-10-25） |
| `SOP-AI-Agent开发.md` | Agent 开发方法论与成熟度模型 |
| `STATS-游戏站点统计.md` | 站点状态跟踪（每次建站后更新） |
| `RESEARCH-游戏分类与方法论.md` | 游戏分类体系与运营方法论 |
| `docs/archive/` | 历史文档归档（旧计划、调研、案例分析） |

## 关键词工作流

```
发现轮（每天美东上午 08:00–09:00 + 下午 15:00–16:00）→ 侦察员 → CANDIDATE-POOL.md + discovery-{date}.md
验证轮（建站决策当天）→ 研究员 → scripts/harvest-keywords.mjs --write → keyword-results/{slug}.md
扩词轮（周二/周五下午轮内，仅 A/B 档）→ 研究员 → {slug}-expand-{date}.md
复盘轮（周一上午轮内）→ 研究员 → keyword-results/命中率分析.md（词 → 页面 → PV）+ 主 Agent → `node scripts/portfolio-report.mjs`（GA4/GSC/Adsterra 周报，见 `docs/SOP-周度数据复盘.md`）
每月 → node scripts/keyword-index.mjs --check → INDEX.md
```

详细规则见 `docs/STRATEGY-挖词与词库.md`；岗位卡 `docs/agents/11`–`14`。

## SOP 上线流程（新站）

选游戏 → 定域名 → 关键词调研 → 准备内容 → 初始化项目（`node scripts/new-site.mjs`，**含 GA4 属性与看板注册**）→ GSC → Vercel 部署 → 提交 GSC

## 当前优先级

补齐已有站页数/词数（当前最大缺口）→ SEO 优化 → 生命周期分级与止损 → Adsterra 变现优化（AdSense 暂缓）→ 评估新游戏 → Dashboard 完善


---

## 项目进度登记约定（务必遵守）

本项目做完后，由本项目的 Claude Code **主动到工作区台账登记进度**，让本人随时能看到各项目做到哪，不靠定时器、也不靠本人手动同步。

台账位置：本地固定工作区「个人AI助理」根目录下的 `项目进度总览.md`。
- shell 路径：`~/Desktop/个人AI助理/项目进度总览.md`（`~` 在 shell 命令里会自动展开）。
- 用 Read / Edit 等文件工具时 `~` 可能不被展开：先在 shell 执行 `echo "$HOME/Desktop/个人AI助理/项目进度总览.md"` 拿到绝对路径，再用该路径读写台账。

- 每次完成**有实质结果的工作**（改了文件、跑了任务、做了决策）后，在本次响应结束前更新台账中**属于本项目那一行**：
  - 「当前进度」：写清本轮做到了哪一步、产出了什么；
  - 「下一步」：接下来要做什么；
  - 「卡点 / 需本人决定」：需要本人拍板的事项，没有就写「无」；
  - 「状态」：进行中 / 暂停 / 完成；
  - 「最近更新」：填当天日期（YYYY-MM-DD）和本轮一句话摘要。
- **只改自己那一行**：先读整张表，只更新本项目对应行，不动其他项目的行；避免并发时互相覆盖。
- 台账里没有本项目行时，按表格格式新增一行（项目名、项目目录位置填本项目）。
- 只登记事实，不臆测进度；没做的事不写成已做。本轮若只是闲聊、查询或无实质进展，不改动台账。
- 项目文件夹**原地不动**，本约定只登记进度，不移动、不删除任何目录。

---

## 开工前上下文加载约定（务必遵守）

本项目在 Claude Code 中进行。以后每次开始一个新任务，不用本人再交代，先自行读完下列背景再动手：

### 一、读「个人AI助理」工作区的背景（只读）
工作区在 `~/Desktop/个人AI助理/`。文件工具（Read/Edit）常不展开 `~`——先在 shell 执行 `echo "$HOME/Desktop/个人AI助理"` 拿到绝对路径再读。
- 必读：`AGENTS.md`（工作区约定：怎么读资料、事实与决定怎么记、状态定期落盘、对外与权限边界）、`全局/关于我.md`（本人背景与偏好）。两项均在上述工作区内。
- 按需：`README.md`（资料导航，据此再找本次要用的规范/资料）；`项目进度总览.md`（涉及跨项目或进度时）。
- 同一会话内已读过的不重复读；按导航局部深入，不扫描整个工作区。

### 二、读本项目自身背景
- 项目根的 `README.md`、`PROGRESS.md`（若有）：目标、当前进度、待办、卡点。
- `项目进度总览.md` 里属于本项目那一行：与上面对照，有出入时以较新的为准。没有 README/PROGRESS 的项目，就以台账那行作为项目背景。

### 三、边界
- 工作区内容只读，本段不授权改写工作区文件；唯一例外＝收尾时按下方「项目进度登记约定」回写台账中本项目那一行。
- 对外内容脱敏：不出现用户名、绝对路径、真实姓名、客户名、内部链接；产物原件不外发。
- 只登记事实，不臆测进度。
