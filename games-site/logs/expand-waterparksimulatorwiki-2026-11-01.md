# EXPAND-2026-11-01-A — waterparksimulatorwiki

- 状态：**成功**
- 站点：`waterparksimulatorwiki`（Waterpark Simulator）
- 新页 slug：`halloween-event-candy-guide`
- 标题：Waterpark Simulator Halloween Event: Candy & Rewards
- 文件：`waterparksimulatorwiki/content/guides/halloween-event-candy-guide.md`
- 线上：https://waterparksimulatorwiki.vercel.app/guides/halloween-event-candy-guide

## 1. 所选玩家问题

**「Halloween 活动的 candy 怎么刷最快、500 的条能换什么、活动结束后东西还在不在、不想玩能不能关掉？」**

选题依据：

1. **高频且有搜索证据**：2026-11-01 用 `node scripts/harvest-keywords.mjs --game "Waterpark Simulator" --seeds "halloween,candy,event,pumpkin,halloween event,candy bar,trick or treat"`（hl=en&gl=us）采到 `waterpark simulator halloween candy`、`halloween event`、`halloween event 2026`、`halloween items`、`halloween slide`、`halloween collection`、`halloween update`、`halloween battle pass`、`candy corn`、`turn off halloween`、`all events` 共 11 个相关词。搜索建议只作需求证据。
2. **时效性**：活动按官方公告 2026-11-05（GMT）结束，本轮（11-01）是最后一周，属于典型限时高意图。
3. **站内未覆盖**：现有 24 篇中 `seasonal-events-guide` 只写「Halloween weather（天气）」，明确把圣诞等活动列为 `[Unconfirmed]`；`hidden-content-easter-eggs-guide` / `endgame-guide` 只顺带提 Halloween 天气。没有任何一篇讲 candy 条、解锁物、多人共享或 Settings 关闭开关。已 grep `candy|halloween|pumpkin` 确认。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 官方公告（2026 活动） | https://store.steampowered.com/news/app/3293260/view/1847286114034206 | 2026-10-22 | witch hat 客人掉 candy；条上限 500；去年进度最多预填到 400；解锁永久且账号级；多人 candy 共享（「a candy worth 2 points, all other players also get those 2 points」）；Settings → accessibility 可关；活动到 11-05 midnight GMT |
| Steam 官方公告 1.0.120 | https://store.steampowered.com/news/app/3293260/view/1847920302232793 | 2026-10-28 | 「Extra candy beyond 500 will convert into experience for your research points」；并给满 500 的玩家新增了 candy 用途 |
| Steam 官方公告（活动预告） | https://store.steampowered.com/news/app/3293260/view/1846018067934461 | 2026-10-06 | 解锁物类型「slides, pool, decoration」；去年或 Halloween weather 期间的进度计入 |
| Steam 官方 0.2.86（2025 活动） | https://store.steampowered.com/news/app/3293260/view/1814309641444901 | 2025-10-23 | 夜化整个城市、两首新 Halloween 曲、新增可解锁装饰与游乐设施、Settings → Seasonal Events 开关 |
| Steam 官方（2025 延期） | https://store.steampowered.com/news/app/3293260/view/1815034433020274 | 2025-11-04 | 延 48 小时到 11-05 17:00 UTC，并说明不会更新游戏所以计时器会走负 |
| Steam 商店页（官方聚合） | https://store.steampowered.com/app/3293260/Waterpark_Simulator/ | 2026-11-01 抓取 | 英文评测 10,157 条（9,809 好评，97%）；近 30 天 479 条（467 好评）；文案未出现付费 pass |

**采集限制（如实记录）**：本机 `steamcommunity.com` 直连超时、`store.steampowered.com/appreviews` 302 跳首页、`reddit.com` / `old.reddit.com` 被 WebFetch 拒绝、Nexus Mods 403。wasdland 镜像上的 5 条 Steam 评测均为 2026-08 发布，无一条谈及 Halloween，故**本轮没有可引用的、针对该活动的玩家原话**；玩家侧证据改用「Google Suggest 的 11 个 halloween 词簇」+「1.0.120 官方承认玩家已把 500 条填满并因此新增 candy 用途」。**未编造任何玩家引文**。社区侧不引用任何无法核验的帖子。

## 3. 事实分级与不可核验项

- `[Official]`：活动日期与开关路径、witch hat 掉糖、500 上限、400 预填、账号级永久解锁、多人共享、slides/pool/decoration 三类解锁、1.0.120 溢出转研究经验、2025 夜化与两首曲子、2025 延期口径。
- `[Unconfirmed]`（文中 4 处）：单颗 candy 的分值表、解锁档位顺序、关闭开关对「进行中的条」的影响、活动结束后余糖是否留到明年。
- **未编造数值**：除官方原文给出的 500 / 400 / 2 points / 5 November / 48 小时 / 17:00 UTC 外，只出现「约 100 颗」这一由 500−400 推出的差值，并在同句写明推导；未给任何「每颗糖 X 分」「每小时 Y 糖」的自造速率。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,479**（口径 1,200–1,500） |
| title | 52 字符（40–60） |
| description | 157 字符（140–160） |
| H1 | 1 个 |
| 首段 | 58 词（40–60） |
| 站内链接 | 5 条，全部指向存在的 slug |
| related | 块状数组 5 条，全部存在 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/lint-guides.mjs waterparksimulatorwiki` | 0 | 24 篇全部通过 |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki`（本地） | 0 | ERROR 0 / WARN 46 |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs waterparksimulatorwiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 1 次） | 0 | 部署 READY |
| `./deploy-wiki-site.sh waterparksimulatorwiki`（第 2 次，QA 措辞修正后重部署） | 0 | 部署 READY |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | 0 | 通过 1 / 失败 0 |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md` | 0 | ERROR 0 / WARN 57（WARN 全为存量） |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。witch hat、500 条、slides/pool/decoration、Settings 开关、1.0.120 溢出转经验均为官方公告原文；未出现自造奖励名、自造币种或「付费 battle pass」（文中明确写官方文案未提及付费 pass，用于纠正玩家搜索词 `halloween battle pass` 的误解）。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `seasonal-events-guide` 不冲突（该页只写 Halloween weather，本页补活动本体并在开头区分）；与 `guest-limit-park-capacity-guide`、`park-design-layout-guide` 的策略建议方向一致（容量 → 动线）。
- **诚实标注**：✅ 4 处 `[Unconfirmed]`；「absent 类」断言已改为「官方公告未提及…」，未把缺席写成事实。
- QA 后修正 3 处措辞（活动影响范围、余糖不失效、staff 不收糖），并已重新部署复验。
- **结论：PASS**（无 🔴；1 条 🟡 已在本轮修掉：初稿有 3 句把「官方未提及」写成「事实不存在」）。

## 7. 部署与线上验证

- 部署时间：2026-11-01（最终 deployment `https://waterparksimulatorwiki-46hpln9bq-zhaoq0103s-projects.vercel.app`）
- 线上验证（`dig @1.1.1.1` 取 IP + `curl --resolve`）：
  - `/guides/halloween-event-candy-guide` → **200**（69,517 B）
  - `<h1>` 数量 = **1**
  - 广告容器 `container-` = **2**（global + guide）
  - `<title>` = `Waterpark Simulator Halloween Event: Candy & Rewards · Waterpark Simulator Wiki`
  - canonical = 自身 URL
  - `/sitemap.xml` 含该 slug（1 条）
  - 修正后的正文文本线上可检索（grep 命中）

## 8. 遗留问题 / 说明

1. 缺少针对本活动的玩家原话：Steam Community / Reddit / Nexus 三路本机均不可达，只拿到 Google Suggest 词簇 + 官方「玩家已填满 500 条」的间接印证。若后续网络恢复，可补 2–3 条 Steam 评测/讨论引用。
2. `halloween battle pass` 是玩家搜索词，官方无付费 pass；文中按「官方未提及」处理，未断言「绝对没有」。
3. seo-check 的 57 条 WARN 全为存量，按 2026-10-29 决定不处理；新页未新增 WARN。
4. 未 commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录。

## 9. 本轮文件清单

- 新增：`waterparksimulatorwiki/content/guides/halloween-event-candy-guide.md`
- 新增：`.agent/expand-waterparksimulatorwiki-2026-11-01.md`（本文件）
- 脚本生成：`.agent/seo-fix-waterparksimulatorwiki.md`（seo-check 报告）
