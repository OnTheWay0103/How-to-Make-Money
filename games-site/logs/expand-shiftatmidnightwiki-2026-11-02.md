# EXPAND-2026-11-02 — shiftatmidnightwiki

## 结论

- 状态：✅ 完成（写作 + 构建 + 部署 + 线上验证）
- 新页 slug：`gas-pump-guide`
- 标题：Shift At Midnight Gas Pump Guide: How to Refuel Every Driver（60 字符）
- description：157 字符
- 正文：1,498 词（任务口径 1,200–1,500），1 个 H1，首段 51 词，站内链接 6 条
- 线上：https://shiftatmidnightwiki.vercel.app/guides/gas-pump-guide → HTTP 200

## 选题（玩家问题）

**「Shift At Midnight 的加油站油泵怎么用？为什么油泵抓不起来 / 不工作？」**

三条路径收敛到同一个缺口：

1. **搜索需求（Google Suggest，2026-11-02，hl=en&gl=us，裸词/前缀）**：
   `shift at midnight pump gas`、`shift at midnight gas pump`、`shift at midnight gas pump not working`、
   `shift at midnight gas pump bug`、`shift at midnight cant pump gas`、`shift at midnight cant grab gas pump`、
   `shift at midnight game how to pump gas`、`shift at midnight gas pump`。
   多个变体指向同一簇意图（怎么加油 + 油泵不工作），不是单一长尾。
2. **站内空白**：39 篇里没有油泵/前场专页。`story-walkthrough` Shift 4 只有一行「Gas pumping starts」；
   `doppelganger-guide` 只有 3 条「Pump Duty」检查；`item-locations` 只把油泵列为固定站点；
   `coop-strategy-guide` 只把泵交给 floater。没有任何一篇回答「怎么加油、为什么抓不起来、泵前场怎么排班」。
3. **玩家反馈 / 社区文档**：多份独立攻略把 Shift 4 的油泵当作独立服务点：
   AllThingsHow 明确写「You now pump gas for drivers as they pull in」；
   Tposegaming 写「the gas pump is now fixed and you should read the note by the pump」；
   shiftatmidnight.wiki 给出完整五步加油流程，并单列 FAQ「Can I refuel from behind the counter? No. You must hold the nozzle.」
   这些页面同时解释了「泵不工作」最常见原因：Shift 1–3 本来就是锁定的。

**查重结论**：与 `doppelganger-guide`（识别假人）、`story-walkthrough`（13 夜流程）、`coop-strategy-guide`（角色分工）
意图不同——本篇答的是「油泵这个交互本身」：解锁时点、加油步骤、泵前检查、故障排查、前场排班。
昨天的 `pets-guide` 只覆盖宠物，与本篇无重叠。

## 素材源（≥2 独立 + ≥1 官方）

| # | Tier | 来源 | URL | 日期 |
|---|---|---|---|---|
| 1 | Official | Steam 商店页 About This Game：加油站、13 个随机班次、服务并审问顾客 | https://store.steampowered.com/app/3722330/ | 2026-11-02 抓取 |
| 2 | Official | Steam 公告「BALANCING, BUG FIXES AND A BITTA CONTENT」：Endless/Post-Story 的 Rakes 从森林出现，须在进入可玩区域前射杀 | https://steamcommunity.com/games/3722330/announcements/detail/1839676055883047 | 2026-07-29 |
| 3 | Official | Steam 公告「30 NEW CUSTOMERS + MORE」：Endless 安全摄像头、耐力恢复、30 个新顾客 | https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679 | 2026-09-01 |
| 4 | Community | shiftatmidnight.wiki 前场页：五步加油流程、必须手持油枪、油箱盖姓名核对、假人把车停在泵边不进店、燃料收入进店铺账户 | https://shiftatmidnight.wiki/guide/forecourt/ | 2026-11-02 抓取 |
| 5 | Community | AllThingsHow speedrun walkthrough：Shift 4 起看泵边纸条、为司机加油、抓老鼠奖励 | https://allthings.how/shift-at-midnight-speedrun-walkthrough-all-13-shifts-and-the-true-ending/ | 2026-11-02 抓取 |
| 6 | Community | Tposegaming Shift 4 攻略：Shift 4 油泵修好、读泵边提示、问司机需要什么、手电查车、查车牌、护照/驾照需手动录入电脑 | https://tposegaming.com/shift-at-midnight-shift-4/ | 2026-11-02 抓取 |
| 7 | Community | shiftatmidnight.wiki 顾客页：假人付款后再杀仍算漏；假人把车停在泵边不进店 | https://shiftatmidnight.wiki/guide/customers/ | 2026-11-02 抓取 |
| 8 | Editorial | 加油顺序、泵=第二队列、单人批次routine、错误清单 | 本站 | 2026-11-02 |

采集说明：

- `store.steampowered.com` 按 DNS 污染流程处理（`dig @1.1.1.1` 取 IP + `curl --resolve`），商店页 200；
  `api.steampowered.com` ISteamNews 直连 200，抓到 35 篇官方公告。
- `steamcommunity.com` 直连 000、`www.reddit.com` 403、`api.pullpush.io` 522，均未能读取原帖；
  玩家侧证据改走 WebSearch/WebFetch 与可直连的独立攻略站。
- Google Suggest 端点可用（`suggestqueries.google.com` 经 `dig @1.1.1.1` 解析后 `--resolve`），
  本次查询结果为需求证据，不作为事实来源。

## 事实分级

| 断言 | 级别 |
|---|---|
| 游戏是加油站经营 + 13 个随机班次 + 审问顾客 | Official（Steam 商店页） |
| Endless/Post-Story 的 Rakes 从森林出现，须在进入可玩区域前射杀 | Official（2026-07-29 公告） |
| Endless 安全摄像头、耐力恢复、30 个新顾客 | Official（2026-09-01 公告） |
| 油泵在 Shift 4 解锁，之前锁定 | Community（AllThingsHow + Tposegaming + 本站 story-walkthrough 三处一致） |
| 加油五步：看车道 → 问司机 → 核 ID/车 → 手持油枪加注 → 归位油枪 | Community（shiftatmidnight.wiki 前场页；Tposegaming 补充问司机/查车/查牌） |
| 不能从柜台后加油，必须手持油枪 | Community（shiftatmidnight.wiki FAQ） |
| 司机递护照/驾照需手动录入电脑 | Community（Tposegaming，单源） |
| 油箱盖姓名必须匹配 | [Unconfirmed]（仅 shiftatmidnight.wiki 一处） |
| 燃料收入进店铺账户而非个人现金 | [Unconfirmed]（仅 shiftatmidnight.wiki 一处） |
| 泵不工作存在专门修复 | [Unconfirmed]（未找到任何 pump-specific 修复记录；`networkissues` beta 分支针对大厅问题） |
| 油泵在 Endless 是否可用 / 燃料是否计入配额 | [Unconfirmed]（官方未说明） |

## 内容自检

| 项 | 值 |
|---|---|
| title | 60 字符（40–60） |
| description | 157 字符（140–160） |
| H1 | 1 |
| 首段 | 51 词（40–60） |
| 正文 | 1,498 词（1,200–1,500） |
| 站内链接 | 6 条：doppelganger-guide / coop-strategy-guide / rakes-guide / money-guide / story-walkthrough / beginner-guide |
| related | 块状数组 6 条，全部指向已存在 slug |
| 标注体系 | [Official] / [Community] / [Editorial] / [Unconfirmed] 与站内既有页一致 |

## QA quick

- **虚构检查**：未新增 Boss、武器、价格、HP、伤害或销量；没有声称油泵有官方修复；
  没有编造「油泵表盘低于 1/4 需重置」这类只有搜索摘要、源页查不到的说法（已舍弃）。
  油箱盖姓名、燃料归属、Endless 油泵行为均进 unconfirmed 表。
- **一致性**：Shift 4 解锁与 `story-walkthrough` 一致；泵前检查与 `doppelganger-guide` 的 Pump Duty 一致；
  Endless Rakes 与 `rakes-guide` 一致；双账户规则与 `money-guide` 一致。
- **残留**：`check-site-residue.mjs` exit 0，无他站游戏名/域名。
- **诚实标注**：所有单源社区细节均标 [Unconfirmed] 或在正文写明「one community guide」。
- **AI 套话**：无 "In the world of" / "Whether you're a" 类句式。

## 检查与部署结果

| 命令 | exit | 结果 |
|---|---|---|
| `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | 0 | PV30=1062 状态=加码，在可扩清单内 |
| `node scripts/lint-guides.mjs shiftatmidnightwiki` | 0 | 0 ERROR / 24 WARN（WARN 全为存量页「无 markdown H1」，新页不在列表） |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki` | 0 | ERROR 0 / WARN 86（本地） |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | 0 | 1 站通过 |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh shiftatmidnightwiki` | 0 | 首部署 `shiftatmidnightwiki-lugctmm5l-…`，脚本报 HTTP 200 |
| `./deploy-wiki-site.sh shiftatmidnightwiki`（补 1 条社区来源后重跑） | 0 | 新部署 `shiftatmidnightwiki-ef09cm1bd-…`，`deploy-log.jsonl` 末条 status=ok |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` | 0 | ERROR 0 / WARN 97（全为存量 title/description 长度、canonical、词数、内链项） |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | 0 | 1 站通过 |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki`（部署后复跑） | 0 | 无模板残留 |

构建由 `deploy-wiki-site.sh` 内部完成，未单独跑 `pnpm build`；脚本第 0/0b/0d 步均通过后才部署。

## 线上验证

- `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.131，`curl --resolve`
  `/guides/gas-pump-guide` → **HTTP 200，72,236 bytes**
- 线上 HTML：`<h1>` **1** 个；title 正确；description 157 字符；`rel="canonical"` =
  `https://shiftatmidnightwiki.vercel.app/guides/gas-pump-guide`；
  `container-` 广告容器 **2** 个（global + guide）
- 站内入口：`/guides` 列表页含 `gas-pump-guide` 链接
- `/sitemap.xml`（加查询串绕边缘缓存）含 `gas-pump-guide` **1** 条

## 文件清单

- 新增：`shiftatmidnightwiki/content/guides/gas-pump-guide.md`
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-02.md`（本报告）
- 生成/覆盖：`.agent/seo-fix-shiftatmidnightwiki.md`（seo-check 报告）
- 追加：`.agent/deploy-log.jsonl`（deploy 脚本自动写入）
- 未改：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、其他站点目录、`.agent/expand-daily.json`
- 未 commit、未 push

## 遗留问题（预存在，本轮未动）

1. 存量 WARN：20 篇正文低于 1,200 词、29 篇 title 超 60 字符、30 篇 description 超 160 字符
   （2026-10-29 决定暂不处理）。
2. 油泵相关事实主要来自社区攻略；官方只确认「加油站/13 班次/Endless Rakes」。
   若后续补丁改动油泵交互，需要重核 Shift 4 解锁与手持油枪两项。
3. 油箱盖姓名核对、燃料收入归属均为单源 [Unconfirmed]；拿到第二独立源后可升级为 [Community]。
4. 工作区中 `.agent/seo-fix-nivalisnightswiki.md` 有 1 行日期变更（2026-10-31 → 2026-11-01），
   不是本轮产生（本轮只跑 shiftatmidnightwiki），推测为并发定时任务写入；未改动、未回滚。
5. 本机 `steamcommunity.com` / `reddit.com` / PullPush 均不可直连，玩家侧证据只能走
   可直连攻略站与搜索引擎摘要；若要逐字引用 Steam 评测需换网络环境。
