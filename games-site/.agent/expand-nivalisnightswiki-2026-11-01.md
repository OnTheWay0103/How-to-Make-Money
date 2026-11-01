# EXPAND-2026-11-01-A — nivalisnightswiki

- 状态：**成功**
- 站点：`nivalisnightswiki`（Nivalis Nights）
- 新页 slug：`security-level-guide`
- 标题：Nivalis Nights Security Level: Lower It & Steal Safely
- 文件：`nivalisnightswiki/content/guides/security-level-guide.md`
- 线上：https://nivalisnightswiki.vercel.app/guides/security-level-guide

## 1. 所选玩家问题

**「Nivalis Nights 的 security level 是什么、怎么降、被抓要付什么代价、怎么偷东西不被抓？」**

选题依据（三条同时成立才写）：

1. **高频且有搜索证据**：2026-11-01 用 `node scripts/harvest-keywords.mjs --game "Nivalis Nights" --seeds "security,sabotage,caught,curfew,camera,staff,manager,steal"`（hl=en&gl=us）采到的原词包括 `nivalis nights security level`、`nivalis nights security awareness`、`nivalis nights stealing`、`nivalis nights stealing furniture`、`nivalis nights curfew quest`、`nivalis nights end curfew`、`nivalis nights how long does curfew last`、`nivalis nights after curfew`。搜索建议只作需求证据，不作事实来源。
2. **具体**：不是泛泛「curfew 怎么做」，而是 security level 的升降规则 + 被抓代价 + 偷家具路线。
3. **站内未覆盖**：现有 25 篇中 `get-home-after-curfew-guide` 讲「怎么回家/睡哪/罚款」，`day-night-cycle-guide` 只有一节「The Sabotage Window」写预期不写规则，没有任何一篇讲 security level、偷家具或 sabotage 任务的机制。已逐篇 grep `security|sabotage|camera|steal` 确认。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 用户评测（31h） | https://steamcommunity.com/profiles/76561199042461274/recommended/1488490/ | 2026-10（评测日期） | 「there's a curfew that you can either choose to abide by or not. If you don't, the game suddenly changes into a stealth game ... as long as you can dodge the security cameras」 |
| Steam 商店页（官方聚合） | https://store.steampowered.com/app/1488490/Nivalis_Nights/ | 2026-11-01 抓取 | 英文评测 3,075 条（2,426 好评），近 30 天 2,727 条（2,085 好评）；商店文案含「Avoid security systems during curfew and commit sabotage to your competitors. But beware! What happens to them, can happen to you as well.」 |
| Steam 官方公告 Update #7 | https://store.steampowered.com/news/app/1488490/view/1847920302235446 | 2026-10-29 | security level 不再 5→1 直落，改为「one level every two days without incidents」，5 级再被抓仍保持 5；被偷家具 3 天不刷新；7 个区域摄像头重做 |
| Steam 官方公告 Update 6 | https://store.steampowered.com/news/app/1488490/view/1847286114032742 | 2026-10-22 | 「Getting caught during curfew no longer traps you」；非自有房产家具复位 |
| Steam 官方公告 Update #4 | https://store.steampowered.com/news/app/1488490/view/1846018067933485 | 2026-10-09 | 「Fixed stolen items not being put in the player inventory when carried to an apartment」 |
| Steam 官方公告 Small Patch | https://store.steampowered.com/news/app/1488490/view/1846651706681865 | 2026-10-16 | 「Fixed a popularity debuff coming from Dagmar's Sabotage quest not being reset」 |
| 社区机制站 | https://nivalis-nights.com/gameplay/curfew/ | 2026-11-01 抓取 | 摄像头/无人机「notice you, and so does picking things up」；IMPUNE 减半被注意速度；被抓则「security in that district goes up」；curfew 期间不能跨区 |

**采集限制（如实记录）**：本机 `steamcommunity.com` 直连超时（dig 取到的 A 记录连不通），`store.steampowered.com/appreviews` 返回 302 跳首页，`reddit.com` / `old.reddit.com` 被 WebFetch 拒绝、WebSearch 仅返回镜像摘要。因此玩家原话取自 wasdland.com 的评测镜像（https://www.wasdland.com/game/nivalis-nights-1488490/），引用链接仍指向真实 Steam 评测页；商店页评测汇总取自 store 页内嵌 `data-props` 的 `summary_num_positive_reviews` 字段。**未引用任何无法核验的 Reddit 帖子**。

## 3. 事实分级与不可核验项

- `[Official]`：state 1–5 与区间（Update #7 原文「from 5 straight to 1」）、每两天降一级、5 级粘滞、偷来家具 3 天不刷新、7 区摄像头重做、被抓不再卡死、偷来的物品进背包、Dagmar 破坏任务 popularity debuff、商店页 sabotage 文案。
- `[Community]`：摄像头/无人机「注意到你」、拾取动作提升注意度、IMPUNE 减半、被抓→该区 security 上升、「security awareness」这一 HUD 说法、curfew 期间不能跨区。
- `[Unconfirmed]`（文中 2 处）：单台摄像头/次的具体注意度数值、读档是否重置 security level。
- **未编造数值**：全文没有给出任何罚款金额、注意度百分比或摄像头数量；「八天降回 1」是 4 级 × 2 天的算术推导，文中写明推导口径。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,407**（口径 1,200–1,500） |
| title | 54 字符（40–60） |
| description | 156 字符（140–160） |
| H1 | 1 个 |
| 首段 | 57 词（40–60） |
| 站内链接 | 6 条，全部指向存在的 slug |
| related | 块状数组 5 条，全部存在 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/lint-guides.mjs nivalisnightswiki` | 0 | 25 篇全部通过 |
| `node scripts/seo-check.mjs --site nivalisnightswiki`（本地） | 0 | ERROR 0 / WARN 56 |
| `node scripts/check-ad-slots.mjs nivalisnightswiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs nivalisnightswiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh nivalisnightswiki` | 0 | Vercel 远端构建成功，部署 READY |
| `node scripts/check-ad-slots.mjs nivalisnightswiki --live` | 0 | 通过 1 / 失败 0 |
| `node scripts/seo-check.mjs --site nivalisnightswiki --live --report .agent/seo-fix-nivalisnightswiki.md` | 0 | ERROR 0 / WARN 68（WARN 全为存量） |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。文中出现的专有名词（Seaside Boardwalk、Helix、Calypso Island、Hive Mall、SkyHigh Gardens、Space Port、Metro Hub、Dagmar）全部出现在官方 Update #7 / 10-16 补丁原文中；I.M.P.U.N.E 只作社区来源引用。无自造 boss / 武器 / NPC / 模式。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `get-home-after-curfew-guide` 一致（罚款金额一律写「社区报告，无官方数值」，未出现具体金额）；与 `day-night-cycle-guide`（2 AM curfew、sabotage window）不冲突，且把该页「预期」升级为「Update #7 后已确认的规则」。
- **诚实标注**：✅ 2 处 `[Unconfirmed]`，社区机制全部带 `[Community]` 标签。
- **结论：PASS**（无 🔴 / 无 🟡）。

## 7. 部署与线上验证

- 部署时间：2026-11-01
- 新 deployment：`https://nivalisnightswiki-lrzc2k017-zhaoq0103s-projects.vercel.app`
- 线上验证（`dig @1.1.1.1` 取 IP 216.198.79.3 + `curl --resolve`）：
  - `/guides/security-level-guide` → **200**（66,958 B）
  - `<h1>` 数量 = **1**
  - 广告容器 `container-` = **2**（global + guide）
  - `<title>` = `Nivalis Nights Security Level: Lower It & Steal Safely · Nivalis Nights Wiki`
  - canonical = 自身 URL
  - `/sitemap.xml` 含该 slug（1 条）

## 8. 遗留问题 / 说明

1. Steam 评测页与 Reddit 本机不可直连，玩家原话经 wasdland 镜像核对，链接指向真实 Steam 评测。
2. 「security awareness」为玩家/社区术语，官方补丁用词是「a location's security level」，文中已区分。
3. seo-check 的 68 条 WARN 全为存量（title/description 长度、旧页词数、canonical），按 2026-10-29 决定不处理；新页未新增 WARN。
4. 未 commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录。

## 9. 本轮文件清单

- 新增：`nivalisnightswiki/content/guides/security-level-guide.md`
- 新增：`.agent/expand-nivalisnightswiki-2026-11-01.md`（本文件）
- 脚本生成：`.agent/seo-fix-nivalisnightswiki.md`（seo-check 报告）
