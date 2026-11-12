# EXPAND-2026-11-02-A — nivalisnightswiki

- 状态：**成功**
- 站点：`nivalisnightswiki`（Nivalis Nights）
- 新页 slug：`quest-marker-not-showing-guide`
- 标题：Nivalis Nights Quest Marker Missing: Fix Hidden Quests
- 文件：`nivalisnightswiki/content/guides/quest-marker-not-showing-guide.md`
- 线上：https://nivalisnightswiki.vercel.app/guides/quest-marker-not-showing-guide

## 1. 所选玩家问题

**「Nivalis Nights 的任务标记不见了 / 任务不推进，到底是设置问题、路线问题还是 Bug？」**

选题依据（三条同时成立才写）：

1. **高频且有搜索证据**：2026-11-02 用 `node scripts/harvest-keywords.mjs --game "Nivalis Nights" --seeds "quest,marker,stuck,journal,bug" --json /tmp/nivalis_quest_kw.json`（hl=en&gl=us）采到 128 条原始建议 / 124 条去重 / **88 条有效词**。与本选题直接相关的原词包括 `nivalis nights all quests`、`nivalis nights quest guide`、`nivalis nights quest list`、`nivalis nights quests`、`nivalis nights main quest`、`nivalis nights quest failed`、`nivalis nights hide quests`、`nivalis nights hide journal`、`nivalis nights slumlord bug`、`nivalis nights seafaring quest walkthrough`、`nivalis nights are quests timed`。搜索建议只作需求证据，不作事实来源。
2. **具体**：不是泛泛的「全任务攻略」，而是「标记消失 / 标记在但不推进」的诊断顺序 + 已由官方补丁修复的任务阻塞清单。
3. **站内未覆盖**：现有 25 篇中逐篇 grep——`marker` 命中 0 篇；`Ava` 命中 7 篇但全部是 `avatar` 的子串，无角色 Ava；`journal` 仅 `get-home-after-curfew-guide` 一句顺带提到「quest journal tracks objectives rather than your bed」；`stuck` 只出现在店铺/库存类页面。没有任何一篇讲任务标记、任务阻塞或补丁修复。昨天的 `security-level-guide` 讲偷家具/sabotage，与本页不重叠。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 官方公告 Update #4 | https://store.steampowered.com/news/app/1488490/view/699903960312449639 | 2026-10-09 | 新增 **Quest Marker Filtering**：「the quest HUD, compass, map and in-world quest markers only show the quests pinned in your journal」 |
| Steam 官方公告 Update #5 | https://store.steampowered.com/news/app/1488490/view/705534184444133620 | 2026-10-15 | 任务图标按显示状态变色（红=venue setup，蓝=pinned）；修复 Coffee Run、The Network「Escape a Health Inspection」、Hacker Guide、Alexander（Trade Talks / Where Is Ava? / Lochlainn's Pain）、Neon Sellout、Retirement Party 六处任务阻塞 |
| Steam 官方公告 Small Patch | https://store.steampowered.com/news/app/1488490/view/705534184444133867 | 2026-10-16 | 修复 Ava 任务中 R.M.Alken / Dr Matombo 的条件 softlock；修复「player character getting stuck after some dialogues」 |
| Steam 官方公告 Update #6 | https://store.steampowered.com/news/app/1488490/view/714541927145411342 | 2026-10-22 | 修复 Ava、The Network、The Aseptic 三处阻塞；Slumlord 进入 Pilk 公寓掉出世界 |
| Steam 官方公告 Update #7 | https://store.steampowered.com/news/app/1488490/view/693150463100454120 | 2026-10-29 | 修复「对话按另一选项继续」（存档/读档/睡觉时电话未接）、错过来电不再永久跳过、加载画面不再触发对话、Green Thumb 蘑菇/牛肉消失、**手柄无法 pin 任务** |
| Steam 商店页（官方聚合） | https://store.steampowered.com/app/1488490/Nivalis_Nights/ | 2026-11-02 抓取 | ION LANDS / 505 Games / 2026-09-29；英文评测 3,085 条 78% 好评，近期 2,279 条 77% 好评 |
| 社区 wiki（Where Is Ava?） | https://nivalis.wiki/quests/where-is-ava/ | 2026-11-02 抓取 | 「If it is enabled and the quest is not pinned, the HUD and compass may show nothing. Pin the mission before assuming the quest is broken.」；记录 2026-10-19 单条未回复的终端卡住报告 |
| 社区攻略（Quest progression） | https://nivalisnights.fun/quests/quests | 2026-11-02 抓取 | 标记在正上/正下方多为楼层错误，「verify your elevation before assuming it is broken」，点名 Central Canyon；建议用 journal 单点推进；称任务无严格时限（社区观察） |
| 社区进度攻略 | https://www.whisperofthehouse.com/nivalis-nights | 2026-11-02 抓取 | 地图只显示区域不显示街道级细节；部分区域由 Achievement Points 解锁，Helix Monumental 需 55 点（53 点仍锁）；解锁不等于传送，需到 Metro Hub 坐火车；taxi/train/boat 是独立连接 |
| Steam 用户评测镜像 | https://www.wasdland.com/game/nivalis-nights-1488490/ | 2026-11-02 抓取 | 「It can get quite overwhelming with how many quest markers there are」；「neverending firehose of stories… nearly impossible to chase them all down」 |

**采集限制（如实记录）**：本机 `steamcommunity.com` 直连超时、`store.steampowered.com` 页面正文经 WebFetch 只返回导航壳；官方补丁正文改用 **Steam 官方 News API**（`ISteamNews/GetNewsForApp`，appid 1488490）取得的完整 `contents`，再用 `curl --resolve` 逐条核对 `<title>`，确认 5 个公告 URL 均指向对应 Update。评测原话取自 wasdland 镜像，链接指向真实 Steam 评测聚合。**未引用任何无法核验的 Reddit 帖子**。

## 3. 事实分级与不可核验项

- `[Official]`：Update #4 的 Quest Marker Filtering 原文与日期；Update #5 的任务图标配色与 6 处任务修复；Small Patch 的 Ava softlock 与对话后卡住；Update #6 的 Ava / Network / Aseptic / Slumlord 修复；Update #7 的对话错位、错过来电、加载画面对话、Green Thumb、手柄 pin 任务；商店页的开发商/发行商/发售日/评测汇总。
- `[Community]`：Quest Marker Filtering 会让未 pin 任务完全隐藏（官方原文已支持，社区补充了「pin 回来就恢复」的实操）；标记在正上/正下方=楼层错误；Achievement Points 区域门槛与 Helix Monumental 55 点；地图只到区域级；journal 序号不是章节号；任务无严格时限；任务修复类 mod 只针对具名 softlock；Where Is Ava? 终端卡住的单条报告。
- `[Unconfirmed]`（正文 1 处，已加标签）：Where Is Ava? 的终端步骤卡住——社区 wiki 明确标注为单条未回复玩家报告，未复测。
- **未编造数值**：全文只有 55 AP（社区来源，正文写明「community-reported」）、商店页评测条数/好评率（官方商店页）、补丁日期与版本号（官方公告）。没有编造任务奖励、经验值、AP 总数或任务时长。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,497**（口径 1,200–1,500） |
| title | 54 字符（40–60） |
| description | 151 字符（140–160） |
| H1 | 1 个 |
| 首段 | 51 词（40–60） |
| 站内链接 | 9 处 / 5 个唯一 slug，全部存在 |
| related | 块状数组 5 条，全部存在 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |
| 未确认/社区标注 | `[Unconfirmed]` 1 处，`[Community]` 全文覆盖社区事实 |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify nivalisnightswiki` | 0 | 在本轮可扩清单内：PV30=1296 状态=加码 |
| `node scripts/lint-guides.mjs nivalisnightswiki` | 0 | 26 篇全部通过 |
| `node scripts/seo-check.mjs --site nivalisnightswiki --live --report .agent/seo-fix-nivalisnightswiki.md`（部署前） | 0 | ERROR 0 / WARN 68 |
| `node scripts/check-ad-slots.mjs nivalisnightswiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-ad-slots.mjs nivalisnightswiki --live`（部署前） | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs nivalisnightswiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh nivalisnightswiki`（第 1 次） | 0 | 部署 `nivalisnightswiki-43eyluvzv` |
| `./deploy-wiki-site.sh nivalisnightswiki`（第 2 次，修正官方公告 URL 后） | 0 | 部署 `nivalisnightswiki-42oku8t77` |
| `./deploy-wiki-site.sh nivalisnightswiki`（第 3 次，补 `[Unconfirmed]` 标签后） | 0 | 部署 `nivalisnightswiki-2fszxe4i7` |
| `node scripts/check-ad-slots.mjs nivalisnightswiki --live`（部署后） | 0 | 通过 1 / 失败 0 |
| `node scripts/seo-check.mjs --site nivalisnightswiki --live --report .agent/seo-fix-nivalisnightswiki.md`（部署后） | 0 | ERROR 0 / WARN 68（WARN 全为存量） |

说明：共部署 3 次，原因是部署后核对发现初稿引用的 Steam 公告 URL 是 API 的 `externalpost` ID（会落到 News Hub），已替换为逐条 `curl` 验证过的 `view` ID；随后又补了 `[Unconfirmed]` 标签与两处措辞收紧。最终线上内容以第 3 次部署为准。

## 6. QA quick 结论

- **虚构检测**：✅ 通过。文中专有名词（Coffee Run、Lily Nightingale、The Network、GenDebtors、Hacker Guide、Kai、Trade Talks、Where Is Ava?、Lochlainn's Pain、Neon Sellout、Danny Danetti、Retirement Party、Ava、R.M.Alken、Dr Matombo、The Aseptic、Slumlord、Pilk、Lowtown、Green Thumb、Ma Gomba、Helix Monumental、Central Canyon、Metro Hub）全部出现在 Steam 官方补丁原文或商店页中；无自造任务、NPC、数值。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `fill-venue-inventory-stuck-guide` 一致（购物数量会变、不是坏任务）；与 `get-home-after-curfew-guide` 一致（地图不提供床头路线）；与 `security-level-guide` 不冲突（本页不涉及偷窃/安保等级）。
- **诚实标注**：✅ 社区事实逐条 `[Community]`；单条未复测的终端卡住标 `[Unconfirmed]`；55 AP 明写 community-reported。
- **结论：PASS**（无 🔴 / 无 🟡）。

## 7. 部署与线上验证

- 最终部署：`https://nivalisnightswiki-2fszxe4i7-zhaoq0103s-projects.vercel.app`
- 验证方式：`dig @1.1.1.1 nivalisnightswiki.vercel.app` 取 IP `216.198.79.3` + `curl --resolve`。
- `/guides/quest-marker-not-showing-guide` → **HTTP 200**（79,484 B）
- `<h1>` 数量 = **1**
- 广告容器 `container-` = **2**（global + guide）
- `<title>` = `Nivalis Nights Quest Marker Missing: Fix Hidden Quests · Nivalis Nights Wiki`
- canonical = 自身 URL `https://nivalisnightswiki.vercel.app/guides/quest-marker-not-showing-guide`
- `/sitemap.xml` 含该 slug（1 条）
- 正文关键短语「Quest Marker Filtering」线上出现（渲染成功）

## 8. 遗留问题 / 说明

1. Steam 社区页与 Reddit 本机不可直连；评测原话经 wasdland 镜像核对，补丁正文经 Steam 官方 News API 取得，均未编造。
2. 社区 wiki 的部分排障步骤自述「未复测」，正文已按 `[Community]` / `[Unconfirmed]` 区分。
3. seo-check 的 68 条 WARN 全为存量（title/description 长度、旧页词数、首段长度、canonical），按 2026-10-29 决定不处理；新页未新增 WARN。
4. `deploy-wiki-site.sh` 输出的 `alias → 未知` 是脚本已知现象；已按 Profile 用内容级验证（新页 200 + 新标题 + 新 slug 进 sitemap）确认生产 alias 指向本次部署。
5. 未 git commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录，未手写 `AdsterraSlot`。

## 9. 本轮文件清单

- 新增：`nivalisnightswiki/content/guides/quest-marker-not-showing-guide.md`
- 新增：`.agent/expand-nivalisnightswiki-2026-11-02.md`（本文件）
- 脚本重新生成：`.agent/seo-fix-nivalisnightswiki.md`（seo-check 报告，内容为存量 WARN 清单）
