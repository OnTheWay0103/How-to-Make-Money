# EXPAND-1103-B — waterparksimulatorwiki

- 状态：**成功**
- 站点：`waterparksimulatorwiki`（Waterpark Simulator）
- 新页 slug：`sauna-hot-tub-temperature-guide`
- 标题：Waterpark Simulator Sauna & Hot Tub Guide: Heat, Fire, Fixes
- 文件：`waterparksimulatorwiki/content/guides/sauna-hot-tub-temperature-guide.md`
- 线上：https://waterparksimulatorwiki.vercel.app/guides/sauna-hot-tub-temperature-guide

## 1. 所选玩家问题

**「桑拿/热水池怎么解锁、温度请求怎么调绿、为什么客人会着火/冻成冰块、Ladle needed 怎么解、员工能不能自动调温？」**

三条件依据：

1. **高频且有真实玩家帖**：Steam 社区至少 7 条独立讨论围绕同一组问题 ——「Access The New Content?」（怎么解锁热水池）、「Guests not using wellness pools?」（客人只用热水池/桑拿不用 5 星 wellness 池）、「Hot Tub vandals」（破坏者把热水池调成冰、客人变冰块）、「mision confusa」（任务卡住，答案是把桑拿拉到 100°C）、「Kühle Leute ab, die in Flammen stehen」（同理，双表拉满后用水枪）、「Game suggestions are welcome」（要求把桑拿控制面板做大）、「UPDATE 1.0.50 Patch Notes」评论（有 Ladle 却提示 Ladle needed）。官方补丁从 0.3 到 1.0.43 连续 8 次改桑拿/热水池行为，说明这是持续被反馈的系统。
2. **具体**：不是「Wellness 系统大全」，而是五个可复现的具体故障：请求不绿、客人着火、客人冻结、Ladle 提示、员工不调温；每个都有独立操作答案。
3. **站内未覆盖**：全站 26 篇 grep `sauna|hot tub|hot-tub|temperature` **0 命中**。`achievements-guide` 只在成就表里列 Wellness mission 名称，`museum-questline-guide` 只写 Yogi 是 endgame NPC 且「任务多为购买/建造昂贵设备」，`staff-management-guide` 未提桑拿，`research-tree-guide` 未提 wellness 维护研究。与昨日 `repair-breakdown-golden-hammer-guide` 零重叠（昨日讲 breakdown / hammer / plug，本页讲温度请求 / 着火 / 冻结 / Ladle）。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

官方公告经 Steam News API 直取：`api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3293260&count=100&maxlength=8000`（87 篇，2026-11-03 抓取）。Steam 商店评测 API 与 `steamcommunity.com` 直连在本机仍不可达（DNS 污染 / ECONNRESET / 超时），讨论串内容通过搜索引擎索引读取，已在来源条目逐条注明。

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 官方 0.3 Wellness Update | https://store.steampowered.com/news/app/3293260/view/1817483467040028 | 2025-11-28 | 加入 hot tubs / saunas；「adjusting the temperature a little too far can create quite a different experience」；3 星后出现 Yogi，21 个 wellness 任务，奖励 9 pools / 4 slides / 5 loungers / 29 decorations |
| Steam 官方 0.3.5 | https://store.steampowered.com/news/app/3293260/view/1817483467048966 | 2025-12-02 | 「Hot Tubs/Saunas settings don't request to be set when the park is closed」；更新桑拿教学图 |
| Steam 官方 0.3.18 | https://store.steampowered.com/news/app/3293260/view/1818752592133461 | 2025-12-15 | 平衡 hot tubs/saunas 的访客请求数量与时长；修复 4/5 星桑拿组合；桑拿被移动时 Ladle 不再消失 |
| Steam 官方 0.3.44 | https://store.steampowered.com/news/app/3293260/view/1822556746159720 | 2026-01-22 | 「Sauna no longer gets highlighted green when there are no visitor requests」——反证绿色高亮=有请求 |
| Steam 官方 Winter Extravaganza | https://store.steampowered.com/news/app/3293260/view/1819386365090700 | 2025-12-18 | 「like our sauna and hot tubs, when set to the lowest temperatures, you might need to pull out your hammer to defrost your visitors」 |
| Steam 官方 1.0.30 | https://store.steampowered.com/news/app/3293260/view/1839676055898488 | 2026-08-04 | 「Wellness missions can now be fully completed by everyone in multiplayer」 |
| Steam 官方 1.0.43 | https://store.steampowered.com/news/app/3293260/view/1840310314343176 | 2026-08-06 | 「Sauna now has a grace period to the next request if the previous one was successful」 |
| Steam 官方 1.0.63 | https://store.steampowered.com/news/app/3293260/view/1840944183788841 | 2026-08-18 | 「You can now hold to shoot all of the guns」——水枪按住连喷，冷却着火客人更可控 |
| Steam 讨论「Access The New Content?」 | https://steamcommunity.com/app/3293260/discussions/0/686364876128413737/ | 2026-11-03 经搜索索引读取 | 玩家问怎么解锁热水池；回复：走完 Yogi 任务线、3 星池是第一个热水池、wellness 物品在建造菜单里是绿底 |
| Steam 讨论「Guests not using wellness pools?」 | https://steamcommunity.com/app/3293260/discussions/0/802342156092195270/ | 2026-11-03 经搜索索引读取 | 客人会用热水池和桑拿，但不去 5 星 wellness sanctuary pool；玩家猜热水池被当成普通池 |
| Steam 讨论「Hot Tub vandals」 | https://steamcommunity.com/app/3293260/discussions/0/729153699965936093/ | 2026-11-03 经搜索索引读取 | 破坏者动过热水池后客人变冰块；回复「用锤子敲开」 |
| Steam 讨论「mision confusa」 | https://steamcommunity.com/app/3293260/discussions/0/690868861351808113 | 2026-11-03 经搜索索引读取 | 任务卡住；答案是把桑拿设到 100°C，让客人着火后用水枪喷 |
| Steam 讨论「Kühle Leute ab, die in Flammen stehen」 | https://steamcommunity.com/app/3293260/discussions/0/686365108484448183/ | 2026-11-03 经搜索索引读取 | 桑拿/热水池双表拉满 100°C，等客人着火，再用水枪 |
| Steam 讨论「Game suggestions are welcome」 | https://steamcommunity.com/app/3293260/discussions/0/603037883163568448 | 2026-11-03 经搜索索引读取 | 玩家要求把桑拿控制面板做大，因为看不清请求温度 |
| Steam 讨论「UPDATE 1.0.50」评论 | https://steamcommunity.com/app/3293260/eventcomments/586182909485942102/ | 2026-11-03 经搜索索引读取 | 有 Ladle 仍提示 Ladle needed；回复：Ladle 要拿在手上，它在水桶里不在加热器上 |
| 第三方：Sauna Guide | https://waterparksimulatorgame.wiki/guides/sauna/ | 2026-11-03 抓取 | 温度 + 湿度双请求；+/- 调到变绿；Ladle 加湿、通风降湿；开发者回复确认有单独研究让 maintenance 处理 |
| 第三方：Guests on Fire | https://waterparksimulatorgame.wiki/guides/guests-on-fire/ | 2026-11-03 抓取 | 只有水枪算数；着火客人往出口跑；先让 2–3 人进再拉满更快 |
| 第三方：Ladle | https://waterparksimulatorgame.wiki/guides/ladle/ | 2026-11-03 抓取 | Ladle 在水桶里、要手持；掉了点幽灵轮廓可捡回 |
| 第三方：Troubleshooting | https://waterparksimulator.wiki/guides/troubleshooting/ | 2026-11-03 抓取 | 温度没在客人放弃前调好，请求会超时、客人之后会再问一次；桑拿门开着会散掉湿度，看起来像 Ladle 坏了 |

**采集限制（如实记录）**：`steamcommunity.com` 与 `reddit.com` 直连仍被 DNS 污染/拒绝，DoH 与 r.jina.ai 也不可达。Steam 讨论串只能读搜索索引摘要，**没有逐字引用玩家原话**；正文中玩家侧陈述均标 `[Community]`，第三方交叉核对标 `[Third-party]`。R 站本轮 0 条可用样本，未编造任何 Reddit 引文。

## 3. 事实分级与不可核验项

- `[Official]`：0.3 加入 hot tubs/saunas、温度过头会产生「different experience」、3 星 Yogi 21 任务与奖励数量；0.3.5 闭园不请求；0.3.18 请求数量/时长平衡与 Ladle 移动不消失；0.3.44 无请求不绿；冬季最低温冻结客人、用锤子解冻；1.0.30 多人可完成 wellness 任务；1.0.43 桑拿请求宽限期；1.0.63 水枪可按住连喷。
- `[Community]`：3 星池是第一个热水池、wellness 物品绿底；100°C 触发着火；只有水枪能冷却；Ladle 要手持且在水桶；破坏者把热水池调低导致客人结冰；员工自动调温需单独研究。
- `[Third-party]`：温度/湿度双表的具体操作、请求变绿的判定、Ladle 幽灵轮廓回收、着火客人往出口跑、空桑拿拉满会吓退客人。
- `[Unconfirmed]`：研究节点名称「Wellness Facilities Training」——社区攻略如此称呼，官方 87 篇公告未出现该名称，正文已写明按玩家口径处理。
- **未编造数值**：全文只出现官方原文温度「100 degrees Celsius」（标 `[Community]`，非官方表）、官方补丁版本与日期；没有写「每 X 分钟请求一次」「着火掉多少 happiness」这类数值。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,496**（口径 1,200–1,500；`lint-guides` 通过） |
| title | 60 字符（40–60） |
| description | 156 字符（140–160） |
| H1 | 1 个（源码与线上均为 1） |
| 首段 | 51 词（40–60） |
| H2 | 11 个，无跳级；含 3 张表 |
| 站内链接 | 正文 5 条，全部存在（achievements / museum-questline / repair-breakdown / research-tree / staff-management） |
| related | 块状数组 5 条：museum-questline / staff-management / research-tree / achievements / endgame，全部存在 |
| 来源 | 19 条：Official 8 / Community 7 / Third-party 4，每节至少 1 官方 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |
| 页面类型 | 问题导向排障 + 机制参考，非「Complete Guide to X」 |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify waterparksimulatorwiki` | 0 | PV30=1058，状态=加码，在可扩清单内 |
| `node scripts/lint-guides.mjs waterparksimulatorwiki` | 0 | 26 篇全部通过（新页 1,496 词） |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki`（部署前本地） | 0 | ERROR 0 / WARN 46 |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs waterparksimulatorwiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 1 次） | 1 | Vercel 返回 `Not authorized`，按 Profile 重试 1 次 |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 2 次） | 0 | 新部署 `waterparksimulatorwiki-cb8dwkjvo`，alias HTTP 200 |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 3 次，补 Troubleshooting 来源后重部署） | 0 | 最终部署 `waterparksimulatorwiki-2xe1vbl0h`，alias HTTP 200 |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md` | 0 | ERROR 0 / WARN 57（全为存量） |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | 0 | 通过 1 / 失败 0 |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。所有机制断言带层级标记；100°C、水枪必要性、Ladle 位置、研究节点名称均标玩家/第三方口径，未写成官方事实；未出现自造阈值、时长、价格。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `achievements-guide`（Wellness 成就仅列名称）、`museum-questline-guide`（Yogi 只写 endgame 结构）、`staff-management-guide`（未提桑拿）无冲突；三处均指向本页作细节补充。
- **诚实标注**：✅ 1 处 `[Unconfirmed]`（研究节点名）；采集限制已写入本报告；无逐字玩家引文，未编造。
- **结论：PASS**（🔴 0 / 🟡 0）。已追加到 `.agent/qa-report.md`。

## 7. 部署与线上验证

- 部署时间：2026-11-03 21:16（+0800，最终部署）
- 新部署：`https://waterparksimulatorwiki-2xe1vbl0h-zhaoq0103s-projects.vercel.app`
- 生产 alias：`https://waterparksimulatorwiki.vercel.app`
- 线上验证（`dig @1.1.1.1` 取 64.29.17.67 + `curl --resolve`）：
  - `/guides/sauna-hot-tub-temperature-guide` → **HTTP 200**（75,334 B）
  - `<h1>` 数量 = **1**
  - 广告容器 `container-` = **1**（攻略页恰 1 条）
  - `<title>` = `Waterpark Simulator Sauna &amp; Hot Tub Guide: Heat, Fire, Fixes · Waterpark Simulator Wiki`
  - canonical = 自身 URL
  - `/sitemap.xml` 含该 slug（1 条）
  - 正文 marker 命中：`Wellness Facilities Training` ×2、`Ladle needed` ×3、`100 degrees Celsius` ×2
  - 注：frontmatter `sources` 不渲染进初始 HTML（站内所有攻略页一致），因此 Troubleshooting 来源只体现在仓库文件与 QA 证据链中

## 8. 遗留问题 / 说明

1. **Steam Community / Reddit 仍不可达**：本机 DNS 把 `steamcommunity.com` 解析到 Meta IP（157.240.0.18），`reddit.com` 经 Fastly 直连 000，DoH 也失败。玩家侧证据取搜索索引摘要，未引用逐字原话；网络恢复后可补 2–3 条 Steam 评测原文。
2. **研究节点名称未官方确认**：社区称「Wellness Facilities Training」，官方 87 篇公告无此字符串，正文按 `[Community]` 处理。
3. **「3 星池是第一个热水池」为玩家回复**：官方只写 3 星后出现 Yogi 与 21 任务，未给逐项解锁表。
4. **未写收益数值**：桑拿/热水池是否直接产生门票外收入未有来源，正文未做任何收入断言。
5. **存量 57 条 WARN 未处理**：description 长度、词数、title 长度、静态页 canonical 等按 2026-10-29 决定不动；新页未新增 WARN。
6. 未 commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录，未手动复制 `AdsterraSlot`。
7. 部署脚本第 1 次因瞬时 `Not authorized` 失败，第 2 次成功；未达到「连续 2 次失败」停止条件。

## 9. 本轮文件清单

- 新增：`waterparksimulatorwiki/content/guides/sauna-hot-tub-temperature-guide.md`
- 新增：`.agent/expand-waterparksimulatorwiki-2026-11-03.md`（本文件）
- 更新：`.agent/qa-report.md`（追加本轮 QA quick）
- 脚本生成/更新：`.agent/seo-fix-waterparksimulatorwiki.md`（seo-check 报告）
- 脚本生成/更新：`.agent/deploy-log.jsonl`（部署记录，共享文件）
