# EXPAND-1104-B — waterparksimulatorwiki

- 状态：**成功**
- 站点：`waterparksimulatorwiki`（Waterpark Simulator）
- 新页 slug：`toilets-bathrooms-mess-guide`
- 标题：Waterpark Simulator Toilets: Placement, Breakdowns & Mess
- 文件：`waterparksimulatorwiki/content/guides/toilets-bathrooms-mess-guide.md`
- 线上：https://waterparksimulatorwiki.vercel.app/guides/toilets-bathrooms-mess-guide

## 1. 所选玩家问题

**「厕所/浴室怎么放、要建多少个、客人为什么在池里和地上大小便、坏掉的厕所怎么修、脏厕所引发的『I Saw Something Disgusting』怎么消？」**

三条件依据：

1. **高频且有真实玩家帖**：Steam 社区至少 8 条独立讨论长期围绕厕所系统 ——「guests」（厕所是否要集中）、「tier 2 and 3 toilets/lounges」（tier 3 更贵但属性相同）、「Found a bug? Let us know (v0.2.29+)」（客人卡在厕所里堆 5–15 人）、「question about Achieving 500 poops」与「poop in the pool?」（删光厕所逼客人在池里/地上排泄）、「chlorine?」（池里尿、氯只清色）、「Struggling to get all the guests in.. + TIPS」（玩家给出约 5:1 厕所/容量经验值）。Steam 评测 TarYosh 也直接写「トイレが足りないと排泄物が散乱」（厕所不够，排泄物散落）。官方 1.0 公告把厕所写进 Breakdown 示例（"Just pray it is not the toilets."），说明这是被官方承认的核心设施。
2. **具体**：不是「卫生系统大全」，而是五个可复现的具体故障：厕所位置、数量不足、Breakdown 停机、脏厕所投诉、客人卡在厕所；每个都有独立操作答案。
3. **站内未覆盖**：全站 27 篇（新增前 26 篇）grep `toilet` 仅 4 处顺带提及（guest-limit 的扩容清单、stuck-guests 的厕所队列、chlorine 的 Modern Toilets 研究路径、repair 的 Breakdown 示例），`bathroom|restroom` 0 命中。没有一篇讲厕所/浴室的选址、数量、维修、清洁优先级、池内/地面排泄与「I Saw Something Disgusting」的对应关系。与 11-03 `sauna-hot-tub-temperature-guide`（温度请求/着火/冻结/Ladle）、11-02 `repair-breakdown-golden-hammer-guide`（维修工具与耐久）零重叠。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

官方入口本轮可用：Steam 商店页与 Steam News RSS（`https://store.steampowered.com/feeds/news/app/3293260/?cc=US&l=english`）可读，取到 2026-08-28 至 2026-10-28 的 10 条官方公告标题与 URL。`api.steampowered.com` 直连与 `curl --resolve` 本轮均超时；`steamcommunity.com` 仍被 DNS 污染（解析到 Akamai/Meta 错误 IP，连接被拒），`reddit.com` 无可用结果。Steam 讨论串内容通过搜索索引摘要读取，未引用逐字玩家原话，已在来源条目逐条注明。

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 官方商店页 | https://store.steampowered.com/app/3293260/ | 2026-11-04 抓取 | 「Cleanliness, slide quality, food, and amenities affect the park's score.」；把 cleanup / pool waste 列为核心工作；未发布厕所/客人比例或厕所属性表 |
| Steam 官方 1.0 发售公告 | https://store.steampowered.com/news/app/3293260/view/1839676055888453 | 2026-07-31 | Breakdown 定义：「Some attractions might break down completely and will be out of order until you fix them. Just pray it is not the toilets.」 |
| Steam 讨论「guests」 | https://steamcommunity.com/app/3293260/discussions/0/663844725993053045 | 2026-11-04 经搜索索引读取 | 玩家问厕所是否必须集中；回复「You can have them wherever you want. As long as they need them they will go to them」 |
| Steam 讨论「tier 2 and 3 toilets/lounges」 | https://steamcommunity.com/app/3293260/discussions/0/603040822196283302 | 2026-11-04 经搜索索引读取 | tier 2 与 tier 3 厕所/躺椅属性完全相同，但 tier 3 购买与每日维护更贵 |
| Steam 讨论「Found a bug? Let us know. (v 0.2.29+)」 | https://steamcommunity.com/app/3293260/discussions/0/603040419439421942 | 2026-11-04 经搜索索引读取 | 客人卡在厕所内堆 5–15 人，仍抱怨要上厕所，伴随卡顿与排泄物堆积；开发者当时承认卡人问题并索要存档 |
| Steam 讨论「question about Achieving 500 poops」 | https://steamcommunity.com/app/3293260/discussions/0/663844725993091521 | 2026-11-04 经搜索索引读取 | 玩家删光所有厕所，让客人在池里/地上排泄来刷 500 poop 成就 |
| Steam 讨论「poop in the pool?」 | https://steamcommunity.com/app/3293260/discussions/0/603040132080266961 | 2026-11-04 经搜索索引读取 | 同上；真空吸尘器与垃圾袋口径不一，地面排泄物推进池里也算 |
| Steam 讨论「chlorine?」 | https://steamcommunity.com/app/3293260/discussions/0/598539452432963497 | 2026-11-04 经搜索索引读取 | 池里尿几秒内消失；氯用于已变黄褐色的水，清色但不消除「有人尿了」提示 |
| Steam 讨论「Struggling to get all the guests in.. + TIPS」 | https://steamcommunity.com/app/3293260/discussions/0/603041053825653273 | 2026-11-04 经搜索索引读取 | 玩家经验：公园出现排泄物=厕所不够；建议厕所/淋浴与容量约 5:1 作为最低值 |
| Steam 评测 TarYosh | https://steamcommunity.com/id/TarYosh/recommended/3293260/ | 2026-11-04 经搜索索引读取 | 「トイレが足りないと排泄物が散乱」——厕所不足会导致排泄物散落 |
| TV Tropes YMMV | https://tvtropes.org/pmwiki/pmwiki.php/YMMV/WaterParkSimulator | 2026-11-04 抓取 | 客人会在池里和地上大小便，也会呕吐；脏池长期不清理会非常难看 |
| 第三方：Breakdown and Repairs | https://waterparksimulator.wiki/guides/breakdown-repairs/ | 2026-11-04 抓取 | Breakdown 厕所停用，客人走到下一个开放厕所；走太远会留下「mop fast enough」都来不及的mess；Beach 图每个内陆厕所都是额外故障点；修好仍离线可 save/reload |
| 第三方：Increase Satisfaction | https://www.whisperofthehouse.com/waterpark-simulator/increase-satisfaction | 2026-11-04 抓取 | 厕所/淋浴/垃圾桶沿客人实际动线放，不要集中在一个服务角；「I Saw Something Disgusting」的可能触发物包括脏厕所、脏淋浴、呕吐物、溢出的垃圾桶；单条繁忙路线上的mess可导致退款 |
| 第三方：Chlorine and Pool Cleaning | https://waterparksimulatorgame.wiki/guides/pool-maintenance/ | 2026-11-04 抓取 | 氯只清色，不清理垃圾或固体排泄物；固体要先捞出，否则水会再次变脏 |
| 第三方：UPDATE 0.2.17（SteamDB 镜像） | https://steamdb.info/patchnotes/19727738/ | 2025-08-26 | 0.2.17 延长客人变 disgusted 前的宽限期；修复客人把水渍留在更衣室 |

**采集限制（如实记录）**：`steamcommunity.com` 与 `reddit.com` 直连仍被 DNS 污染/拒绝，Steam 讨论串只能读搜索索引摘要，**没有逐字引用玩家原话**；正文中玩家侧陈述均标 `[Community]`，第三方交叉核对标 `[Third-party]`。`api.steampowered.com` 本轮超时，官方 1.0 公告原文沿用仓库内已核验条目（`repair-breakdown-golden-hammer-guide.md` 同一 URL），商店页与 News RSS 本轮直接抓取。R 站 0 条可用样本，未编造任何 Reddit 引文。

## 3. 事实分级与不可核验项

- `[Official]`：Breakdown 会让设施（含厕所）停机直到修复；cleanliness 是公园评分输入之一；商店页未发布厕所/客人比例或厕所属性表。
- `[Community]`：厕所可放任意可达位置、客人会走过去；约 5:1 厕所/容量是玩家最低经验值；tier 2/3 厕所属性相同；客人卡在厕所堆 5–15 人；删光厕所可逼出池内/地面排泄；池内尿几秒消失、氯不消除「有人尿了」提示；TarYosh 评测「厕所不足→排泄物散落」。
- `[Third-party]`：Breakdown 厕所导致客人长途找下一个厕所或就地mess；沿动线布置厕所/淋浴/垃圾桶；清洁优先级（入口→票/食队列→厕所/淋浴路径→池边→座位→远端）；繁忙路线单条mess可致退款；0.2.17 延长 disgust 宽限期并修更衣室水渍；氯不清理固体。
- `[Unconfirmed]`：厕所/客人精确比例（官方未发布）；脏厕所对星级的精确扣分；tier 3 厕所是否真与 tier 2 完全相同（仅玩家观察）；当前版本是否仍存在「卡在厕所」bug（报告为 0.2.29+ 时期，后续补丁修了多类 guest-stuck，但未逐条点名厕所）。
- **未编造数值**：全文只出现官方原文句子、补丁版本/日期、社区明确标注的「约 5:1」「5–15 人」；没有写「每 X 分钟需要上一次厕所」「脏厕所扣 Y 分」「厕所造价 Z」这类自造数值。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,491**（口径 800–1500；`lint-guides` 通过） |
| title | 57 字符（40–60） |
| description | 149 字符（140–160） |
| H1 | 1 个（源码与线上均为 1） |
| 首段 | 47 词（40–60） |
| H2 | 10 个，无跳级；含 1 张清洁对照表 |
| 站内链接 | 6 条：park-design / guest-limit / repair-breakdown / visitor-happiness / stuck-guests / chlorine / staff-management / research-tree（去重 8 个 slug，全部存在） |
| related | 块状数组 5 条：guest-limit / stuck-guests / visitor-happiness / chlorine / repair-breakdown，全部存在 |
| 来源 | 16 条：Official 2 / Community 9 / Third-party 5，每节至少 1 官方或明确标注的社区/第三方 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |
| 页面类型 | 问题导向排障 + 设施参考，非「Complete Guide to X」 |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify waterparksimulatorwiki` | 0 | PV30=1011，状态=加码，在可扩清单内 |
| `node scripts/lint-guides.mjs waterparksimulatorwiki` | 0 | 27 篇全部通过（新页 1,491 词） |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md`（部署前） | 0 | ERROR 0 / WARN 57（全为存量） |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs waterparksimulatorwiki` | 0 | 无模板残留 |
| `pnpm install` | 1 | `ERR_PNPM_IGNORED_BUILDS`（unrs-resolver 构建脚本被忽略）；`node_modules` 已存在，未阻断构建 |
| `pnpm build` | 0 | 40/40 静态页生成，含 `/guides/toilets-bathrooms-mess-guide` |
| `./deploy-wiki-site.sh waterparksimulatorwiki` | 0 | 新部署 `waterparksimulatorwiki-5162ftk3w`，alias HTTP 200 |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md`（部署后） | 0 | ERROR 0 / WARN 57（全为存量，新页未新增 WARN） |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | 0 | 通过 1 / 失败 0 |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。Breakdown 含厕所、cleanliness 评分来自官方；5:1、tier 2/3 同属性、卡厕所、删厕所刷成就均为社区口径且明确标注；未出现自造厕所属性、价格、清洁时长或扣分公式。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `guest-limit-park-capacity-guide`（扩容同步加 toilets/bins/food）、`stuck-guests-fix-guide`（toilet block 队列、右键推人）、`visitor-happiness-guide`（基本需求优先级）、`chlorine-dirty-pool-water-guide`（氯只清色不清固体）、`repair-breakdown-golden-hammer-guide`（Breakdown 硬停机）一致，正文互相内链。
- **诚实标注**：✅ 5:1 比例标 [Community] 并写「player rule of thumb, not official」；tier 2/3 同属性标玩家观察；0.2.17 标 [Third-party] 镜像；官方未发布比例/属性表已明写。
- **结论：PASS**（🔴 0 / 🟡 0）。已追加到 `.agent/qa-report.md`。

## 7. 部署与线上验证

- 部署时间：2026-11-04 04:12（+0800）
- 新部署：`https://waterparksimulatorwiki-5162ftk3w-zhaoq0103s-projects.vercel.app`
- 生产 alias：`https://waterparksimulatorwiki.vercel.app`
- 线上验证（`dig @1.1.1.1` 取 64.29.17.3 + `curl --resolve`）：
  - `/guides/toilets-bathrooms-mess-guide` → **HTTP 200**（73,893 B）
  - `<h1>` 数量 = **1**
  - 广告容器 `container-` = **2**（global + guide）
  - `<title>` = `Waterpark Simulator Toilets: Placement, Breakdowns &amp; Mess · Waterpark Simulator Wiki`
  - canonical = 自身 URL
  - `/sitemap.xml` 含该 slug（1 条），共 35 个 URL
  - 正文 marker 命中：`Just pray it is not the toilets` ×4、`I Saw Something Disgusting` ×8、`five to fifteen deep` ×4（含 RSC payload 重复）

## 8. 遗留问题 / 说明

1. **Steam Community / Reddit 仍不可达**：本机 DNS 把 `steamcommunity.com` 解析到错误 IP，`reddit.com` 无可用结果；玩家侧证据取搜索索引摘要，未引用逐字原话。网络恢复后可补 2–3 条 Steam 评测原文。
2. **约 5:1 厕所/容量比例为玩家经验值**：官方未发布比例，正文已标 [Community] 并写明不是公式。
3. **tier 2/3 厕所属性相同为玩家观察**：官方补丁与商店页未给 toilet stat table；正文没有把该结论写成官方事实。
4. **「卡在厕所」报告来自 0.2.29+ 时期**：后续补丁修了多类 guest-stuck，但未逐条点名厕所；正文写成「若当前 build 仍出现则带存档报告」。
5. **官方 1.0 公告原文沿用仓库已核验条目**：`api.steampowered.com` 本轮超时，未重新直取；商店页与 News RSS 本轮直接抓取成功。
6. **`pnpm install` 报 `ERR_PNPM_IGNORED_BUILDS`**：`node_modules` 已存在，`pnpm build` exit 0，未影响部署；未执行 `pnpm approve-builds`（不改依赖配置）。
7. **存量 57 条 WARN 未处理**：description/title 长度、静态页 canonical、旧页词数/内链等按 2026-10-29 决定不动；新页未新增 WARN。
8. 未 commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、`app/layout.tsx` 或任何广告代码；未手动复制 `AdsterraSlot`。
9. `.agent/expand-daily.json` 未改（按 coordinator 流程由主 Agent 部署后更新，避免与并发站点互相覆盖）。

## 9. 本轮文件清单

- 新增：`waterparksimulatorwiki/content/guides/toilets-bathrooms-mess-guide.md`
- 新增：`.agent/expand-waterparksimulatorwiki-2026-11-04.md`（本文件）
- 更新：`.agent/qa-report.md`（追加本轮 QA quick）
- 脚本生成/更新：`.agent/seo-fix-waterparksimulatorwiki.md`（seo-check 报告）
- 脚本生成/更新：`.agent/deploy-log.jsonl`（部署记录，共享文件）
