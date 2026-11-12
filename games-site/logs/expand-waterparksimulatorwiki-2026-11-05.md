# EXPAND-2026-11-05 — waterparksimulatorwiki

- 状态：**成功**
- 站点：`waterparksimulatorwiki`（Waterpark Simulator）
- 新页 slug：`lifeguard-drowning-rescue-guide`
- 标题：Waterpark Simulator Lifeguards: Drowning, Life Rings & Fines
- 文件：`waterparksimulatorwiki/content/guides/lifeguard-drowning-rescue-guide.md`
- 线上：https://waterparksimulatorwiki.vercel.app/guides/lifeguard-drowning-rescue-guide

## 1. 所选玩家问题

**「救生员到底管什么、救生圈怎么用、溺水客人怎么救、为什么买了救生员还是淹死人、伤者和溺水者有什么区别、救护车罚款怎么止住？」**

三条件依据：

1. **高频且有真实玩家帖**：Steam 社区至少 6 条独立讨论长期围绕救生/溺水 ——「Lifeguard Stations」（要求救生员能驻守椅子、别在公园另一头错过溺水、要跑不要走）、「Staff/Guests ratio and other little things」（救生员走得太慢，公园深处的溺水者救不到；一人无法同时覆盖救援和休息）、「Hella fun game but OMG the INJURIES!」（为溺水买的救生员完全不处理普通伤者）、「Concession workers are worth nothing...」（跑得太快的救生员会反复路过目标而另一名客人淹死）、「Please add more staff.」、「Struggling to get all the guests in.. + TIPS」（一派说早买救生员，一派说「lifeguards are useless」）。官方从 0.2.18 到 1.0.119 连续 10 次改救生员行为，说明这是持续被反馈的系统。
2. **具体**：不是「安全系统大全」，而是四个可复现的具体故障：溺水者没人救、救生员不救伤者、椅子放错位置覆盖不到、救护车罚款止不住。每个都有独立操作答案。
3. **站内未覆盖**：全站 28 篇（新增前 27 篇）grep 后确认救生员只作为**一句话配角**出现 —— `staff-management-guide` 只在员工表里有一行「Lifeguard｜Watches over visitors in pools」并把它排在 Day 20+ 最后；`achievements-guide` 只在「Save 100 drowning guests」成就和「开局往每个池里扔救生圈」出现；`stuck-guests-fix-guide` 只有一段「把跳板上的恐慌客人推下水」；`visitor-happiness` / `visitor-problems` 只有安全/受伤的表格行；`research-tree` 只有「Life ring stands」一行；`slide-ride-tier-list` 只有 Life Ring Stand 一行。**没有任何一篇**讲溺水状态、救生圈获取与投掷、救生椅作为补给点、救生员能复活/能触及园外伤者、伤者与溺水者的分流、救护车罚款机制与 1.0.63 的误罚款修复、关门前 30 分钟免溺水规则。与 11-04 `toilets-bathrooms-mess-guide`、11-03 `sauna-hot-tub-temperature-guide`、11-02 `repair-breakdown-golden-hammer-guide` 零重叠。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

本轮官方一手源可用：`store.steampowered.com` 商店页与 `api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3293260&count=100` 都直取成功（87 篇公告，2026-11-05 抓取），逐条 grep 出救生员/溺水/救护车相关补丁原文。`steamcommunity.com` 仍被 DNS 污染（dig @1.1.1.1 返回 108.160.167.167，Meta 段；多个 Akamai IP 直连 SSL 失败），`reddit.com` 直连返回 403、无可用样本。Steam 讨论串内容通过搜索索引读取，**未逐字引用玩家原话**，已在来源条目逐条注明。

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 官方商店页 | https://store.steampowered.com/app/3293260/ | 2026-11-05 抓取 | 「saving drowning guests」与卖票、修滑道并列为玩家亲手要做的事；商店页不提救生员工资、救援半径或罚款金额 |
| Steam 官方 0.2.18 | https://store.steampowered.com/news/app/3293260/view/1808601382614470 | 2025-08-26 | 「Lifeguards are fixed and save people from drowning again」；「Ambulance drivers can now find their way to injured visitors」；「Soda-drunk visitors can now drown like other visitors」 |
| Steam 官方 0.2.21 | https://store.steampowered.com/news/app/3293260/view/1809235871629471 | 2025-08-29 | 「Lifeguards can help now with panicked visitors on the jumping boards」；救生员 AI 变聪明 |
| Steam 官方 0.2.32 | https://store.steampowered.com/news/app/3293260/view/1809869180194995 | 2025-09-09 | 修正救生员招聘等级；「Lifeguard chair now allows you to get medikit and liferings out of it」 |
| Steam 官方 0.2.35 | https://store.steampowered.com/news/app/3293260/view/1810503566417317 | 2025-09-11 | 「Reduced the cost of a lifeguard chair」 |
| Steam 官方 0.2.45 | https://store.steampowered.com/news/app/3293260/view/1811772772244813 | 2025-09-25 | 「Taser on the pool now, ragdolls everyone in the water」；救生圈可从多个建筑取得 |
| Steam 官方 0.2.70 | https://store.steampowered.com/news/app/3293260/view/1813041031211774 | 2025-10-09 | 救生员救援改为「act like the player and use the liferings」；「Lifeguards can now also revive visitors」；跳板推人动画 |
| Steam 官方 0.2.74 | https://store.steampowered.com/news/app/3293260/view/1813674388943779 | 2025-10-16 | 被救客人不再保留红框 |
| Steam 官方 0.4 难度说明 | https://store.steampowered.com/news/app/3293260/view/1832065502814385 | 2026-05-08 | Easy「Less % of drownings」「Visitors get injured less easily」；Hard「Higher % of drownings」「more easily」 |
| Steam 官方 0.4.22 | https://store.steampowered.com/news/app/3293260/view/1833968530888803 | 2026-05-28 | Easy 模式下「drowning mission」会临时提高溺水数量，避免任务卡死 |
| Steam 官方 2026-08-13 更新 | https://store.steampowered.com/news/app/3293260/view/1840944183777953 | 2026-08-13 | 「Guests get injured again when jumping into an empty pool」；末小时不再刷新入园客人；跳板失败跳不罚款；空池 0% 需先修再插塞 |
| Steam 官方 1.0.43 | https://store.steampowered.com/news/app/3293260/view/1840310314343176 | 2026-08-06 | 「Visitors can no longer drown 30 minutes before the park closes」 |
| Steam 官方 1.0.63 | https://store.steampowered.com/news/app/3293260/view/1840944183788841 | 2026-08-18 | 修正误判的跳板受伤与罚款；修正帧率相关的假受伤；「guests getting injured outside of the park limits not being reachable for lifeguard」 |
| Steam 官方 1.0.119 | https://store.steampowered.com/news/app/3293260/view/1847286114037207 | 2026-10-23 | 多人模式救生圈不再隐形 |
| Steam 官方 2026-08-21 超强员工公告 | https://store.steampowered.com/news/app/3293260/view/1841579228669287 | 2026-08-21 | 「New super staff member - Kade the lifeguard… efficient」；「You can find them in the usual hiring list」 |
| Steam 讨论「Lifeguard Stations」 | https://steamcommunity.com/app/3293260/discussions/0/598538509149636950 | 2026-11-05 经搜索索引读取 | 玩家要求救生员能驻守椅子、别在公园另一头错过溺水，并要求救生员用跑的 |
| Steam 讨论「Staff/Guests ratio and other little things」 | https://steamcommunity.com/app/3293260/discussions/0/603039786130845421 | 2026-11-05 经搜索索引读取 | 救生员步行速度不足以救公园深处的人；一人无法同时覆盖救援和休息 |
| Steam 讨论「Hella fun game but OMG the INJURIES!」 | https://steamcommunity.com/app/3293260/discussions/0/603041053825635327 | 2026-11-05 经搜索索引读取 | 为溺水买的救生员完全不处理普通伤者；升级设备后受伤率下降；点名若干仍会甩人的滑道 |
| Steam 讨论「Concession workers are worth nothing...」 | https://steamcommunity.com/app/3293260/discussions/0/603040419439432870 | 2026-11-05 经搜索索引读取 | 速度过快的救生员会反复路过同一目标，而另一名客人淹死 |
| Steam 讨论「Struggling to get all the guests in.. + TIPS」 | https://steamcommunity.com/app/3293260/discussions/0/603041053825653273 | 2026-11-05 经搜索索引读取 | 一派主张早买救生员（溺水掉评分），一派认为救生员没用、自己扔圈更实在 |
| 第三方：Lifeguards and Rescue | https://waterparksimulator.wiki/staff/lifeguards/ | 2026-11-05 抓取（页面更新 2026-08-15） | 椅子要放在滑道出口/跳板落点/深水区，Beach 图放中部，避开滑索与遮阳伞线；「a hoodie on a distant deck is not coverage」；强调自己留一个救生圈；明确拒绝编造属性表/半径/工资 |
| 第三方：Injuries — Heal Guests and Stop the Fines | https://waterparksimulatorgame.wiki/guides/injuries/ | 2026-11-05 抓取 | 医疗包注射器流程（员工楼红医疗包 → Take Medkit Injector → 对准高亮客人 → Heal Guest）；绷带→昏迷两阶段；救护车接走未处理伤者；EA 期罚款 >$100、>$200、约 $500/班 的玩家报告；早期 EA 玩家称救生员「totally ignores injuries」 |
| 第三方：Injuries Guide（GamerBlurb） | https://gamerblurb.com/articles/waterpark-simulator-injuries-guide | 2026-11-05 抓取（文章 2025-09-03） | 早期 EA 口径：「Lifeguards currently only handle drownings, not slide or diving accidents」；每天约 1–15+ 起受伤 |
| 第三方：Staff Guide: Hire, Assign & Overflow | https://waterparksimulator.art/guides/waterpark-simulator-staff/ | 2026-11-05 抓取 | 「Vendors are the only manual assignment」，清洁工/维修/售票/救生员招到即自动工作；救生员在大公园走得很慢，应「place their coverage in mind rather than counting on speed」 |
| 第三方：Star Staff: Mama, Kade and the Rest | https://waterparksimulatorgame.wiki/guides/star-staff/ | 2026-11-05 抓取 | 称 Kade 靠海报解锁、是「deliberately bad lifeguard」玩笑员工——**与官方 2026-08-21 公告「usual hiring list + efficient」直接冲突**，正文以官方为准并标注冲突 |

**采集限制（如实记录）**：`steamcommunity.com` 与 `reddit.com` 仍不可达（DNS 污染 + 403），Steam 讨论串只能读搜索索引摘要，**没有逐字引用玩家原话**；正文玩家侧陈述一律标 `[Community]`。R 站 0 条可用样本，未编造任何 Reddit 引文。

## 3. 事实分级与不可核验项

- `[Official]`：商店页把「saving drowning guests」列为玩家亲手职责；0.2.18 救生员恢复救人 / 救护车能找到伤者 / 酒醉客人会溺水；0.2.21 救生员协助跳板恐慌客人；0.2.32 招聘等级修复 + 救生椅可取医疗包与救生圈；0.2.35 救生椅降价；0.2.45 泳池电击枪会击倒水中所有人、救生圈来自多个建筑；0.2.70 救生员改用救生圈 + 可复活客人 + 跳板推人动画；0.2.74 红框修复；0.4 难度表溺水率；0.4.22 Easy 溺水任务临时提高溺水数；2026-08-13 空池受伤回归 / 末小时不刷新入园 / 失败跳板不罚款 / 0% 需先修再插塞；1.0.43 关门前 30 分钟免溺水；1.0.63 误罚款与帧率受伤修复、救生员能触及园外伤者；1.0.119 救生圈隐形修复；2026-08-21 Kade 为超强救生员且在正常招聘列表。
- `[Community]`：救生员步行太慢救不到公园深处；一人无法同时覆盖救援与休息；快速救生员会反复路过目标；救生员不处理普通伤者（EA 体验）；有人主张救生员没用。
- `[Third-party]`：救生椅应放滑道出口/跳板落点/深水区、Beach 中部、避开线缆；远处的人不算覆盖；应自留救生圈；医疗包注射器完整流程；绷带→昏迷两阶段；EA 期每班 $100–500 罚款报告；救生员招到即自动工作。
- `[Unconfirmed]`：救生员与客人/泳池的官方配比；救援半径；救生椅价格；工资；救护车罚款具体金额；1.0 救生员是否**治疗**普通伤者（1.0.63 只说明「能触及」，未说「能治疗」）；Kade 的真实解锁方式（官方说正常列表，第三方说海报）。
- **未编造数值**：全文只出现官方补丁版本号与日期、官方原文短句、以及明确标注来源层级的第三方观察；没有写「每 X 分钟溺水一次」「救生员覆盖 Y 米」「罚款 Z 元」这类自造数值。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,498**（口径 800–1500；`lint-guides` 通过） |
| title | 60 字符（40–60） |
| description | 151 字符（140–160） |
| H1 | 1 个（源码与线上均为 1） |
| 首段 | 57 词（40–60） |
| H2 | 10 个，无跳级；含 1 张官方补丁时间线表 + 1 张排障表 |
| 站内链接 | 6 条：stuck-guests / research-tree / staff-management / achievements / visitor-problems / slide-ride-tier-list（全部存在） |
| related | 块状数组 6 条：staff-management / visitor-problems / stuck-guests / achievements / slide-ride-tier-list / research-tree，全部存在 |
| 来源 | 25 条：Official 15 / Community 5 / Third-party 5（含 1 条冲突记录），每节至少 1 条官方或明确标注的社区/第三方 |
| 重复 | 新页未进入 seo-check ERROR/WARN（站内 title/description 无重复） |
| 页面类型 | 问题导向排障 + 机制参考，非「Complete Guide to X」 |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify waterparksimulatorwiki` | 0 | PV30=1023，状态=加码，在可扩清单内 |
| `node scripts/lint-guides.mjs waterparksimulatorwiki` | 0 | 28 篇全部通过（新页 1,498 词） |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --report .agent/seo-fix-waterparksimulatorwiki.md`（本地） | 0 | ERROR 0 / WARN 45（全为存量，新页 0 条） |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs waterparksimulatorwiki` | 0 | 无模板残留 |
| `pnpm install` | 0 | 依赖链接成功（站点日常不保留 node_modules） |
| `pnpm build` | 0 | 40/40 静态页生成，含 `/guides/lifeguard-drowning-rescue-guide` |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 1 次） | 1 | `Not authorized`（CLI 会话 token 瞬时失效，重试即恢复） |
| `vercel deploy --prod --yes`（手动重试） | 0 | 新部署 Ready，Production |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 2 次） | 0 | 新部署 `waterparksimulatorwiki-chpzokida`，alias 判定「未知」（脚本已知缺陷），线上已实测 200 |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md`（部署后） | 0 | ERROR 0 / WARN 56（全为存量，新页未新增） |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | 0 | 通过 1 / 失败 0 |

## 6. 部署与线上验证

- 部署时间：2026-11-05 21:22（+0800）
- 新部署：`https://waterparksimulatorwiki-chpzokida-zhaoq0103s-projects.vercel.app`
- 生产 alias：`https://waterparksimulatorwiki.vercel.app`
- 线上验证（`dig @1.1.1.1` 取 216.198.79.195 + `curl --resolve`）：
  - `/guides/lifeguard-drowning-rescue-guide` → **HTTP 200**（82,109 B）
  - `<h1>` 数量 = **1**
  - 广告容器 `container-` = **1**（guide 页按 layout 排除 `/guides/*`，只剩 guide zone；QA 复核更正：原记 2 有误）
  - `<title>` = `Waterpark Simulator Lifeguards: Drowning, Life Rings &amp; Fines · Waterpark Simulator Wiki`
  - description 长度 = **151**
  - canonical = 自身 URL
  - `/sitemap.xml` 含该 slug（1 条），共 36 个 URL
  - 正文 marker 命中：`life ring` 44、`medkit` 38、`Kade` 12、`0.2.70` 8、`Heal Guest` 6（含 RSC payload 重复）

## 7. 遗留问题 / 说明

1. **Steam Community / Reddit 仍不可达**：`steamcommunity.com` 被 DNS 污染（Meta 段），多个 Akamai IP 直连 SSL 失败；`reddit.com` 返回 403。玩家侧证据取搜索索引摘要，未引用逐字原话。网络恢复后建议补 2–3 条 Steam 评测原文。
2. **官方源本轮反而可用**：`api.steampowered.com` 与 `store.steampowered.com` 直取成功（87 篇公告），因此本页官方事实密度高于前几天几页；若后续再失败可按 `steamdb.info` 镜像补，但镜像本轮 403。
3. **Kade 存在官方与第三方冲突**：官方 2026-08-21 说「usual hiring list + efficient」，第三方 star-staff 页称海报解锁且是玩笑员工。正文以官方为准并标注 `[Unconfirmed]`，没有把第三方说法写成事实。
4. **1.0 救生员是否治疗普通伤者仍不明确**：1.0.63 只说明「园外受伤客人现在救生员能触及」，未说明是否会治疗；正文标 `[Unconfirmed]`，并保留医疗包注射器作为可靠路径。
5. **救护车罚款金额未写**：官方从未公布金额，正文只写「未处理会被救护车接走并罚款」，EA 期 $100–500 报告标 `[Third-party]`，没有换算成当前版本数值。
6. **deploy-wiki-site.sh 首次 `Not authorized`**：CLI 会话瞬时失效，直接重跑 `vercel deploy --prod --yes` 成功；`.agent/deploy-log.jsonl` 留下一条 `fail` 紧跟一条 `ok`，以 `ok` 为准。同脚本的 alias 校验仍报「未知」（脚本自身已知缺陷），线上已用 `dig + --resolve` 实测 200。
7. **存量 56 条 WARN 未处理**：description/title 长度、静态页 canonical、旧页词数/内链等按 2026-10-29 决定不动；新页未新增 WARN。
8. 未 commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、`app/layout.tsx` 或任何广告代码；未手动复制 `AdsterraSlot`；未碰其他站点目录。
9. `.agent/expand-daily.json` 未改（按 coordinator 流程由主 Agent 部署后更新，避免与并发站点互相覆盖）。

## 8. 本轮文件清单

- 新增：`waterparksimulatorwiki/content/guides/lifeguard-drowning-rescue-guide.md`
- 新增：`.agent/expand-waterparksimulatorwiki-2026-11-05.md`（本文件）
- 脚本生成/更新：`.agent/seo-fix-waterparksimulatorwiki.md`（seo-check 报告）
- 脚本生成/更新：`.agent/deploy-log.jsonl`（部署记录，共享文件）

## QA 与复验（2026-11-05 晚补记）

- QA quick 首轮 **FAIL**（🔴 2 / 🟡 6）：Kade「官方 vs 第三方」冲突定性错误、把 drowning mission 误挂到 Yogi 名下。
- 主 Agent 直接改稿消解全部 🔴 与 🟡1–5，🟡6（本报告广告容器数 2→1）已更正。
- 复验：`lint-guides` 28 篇通过；`seo-check --live` exit 0；`check-ad-slots --live` exit 0；线上 HTTP 200 且 5 项内容标记符合预期 → **复验 PASS**。
- 详细见 `.agent/qa-waterparksimulatorwiki-2026-11-05.md`「复验」节。
