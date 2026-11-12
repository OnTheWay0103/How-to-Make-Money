# EXPAND-2026-11-03-A — nivalisnightswiki

- 状态：**成功**
- 站点：`nivalisnightswiki`（Nivalis Nights）
- 新页 slug：`photo-mode-snapshot-quest-guide`
- 标题：Nivalis Nights Photo Mode: How to Open It & Finish Snapshot
- 文件：`nivalisnightswiki/content/guides/photo-mode-snapshot-quest-guide.md`
- 线上：https://nivalisnightswiki.vercel.app/guides/photo-mode-snapshot-quest-guide

## 1. 所选玩家问题

**「Nivalis Nights 的拍照模式到底怎么开？为什么截图不算、Snapshot 任务不推进？」**

选题依据（三条同时成立才写）：

1. **有搜索需求**：2026-11-03 用 `node scripts/harvest-keywords.mjs --game "Nivalis Nights" --seeds "save,lost save,crash,oil rig,photo,rat,achievements,controller" --json /tmp/nivalis_probe.json`（hl=en&gl=us）采到 151 条原始建议 / 144 条去重 / **91 条有效词**。与本选题直接相关的原词包括 `nivalis nights photo mode`、`nivalis nights how to open photo mode`、`nivalis nights photo quest`、`nivalis nights take photo`。搜索建议只作需求证据，不作事实来源。
2. **具体**：不是泛泛的「拍照系统介绍」，而是「拍照模式入口在暂停菜单，不是快捷键」+「普通截图/J 键不算」+「相机图标才是判定点」+「Snapshot 十个地点怎么拍」。
3. **站内未覆盖**：现有 26 篇逐篇 grep——`photo mode` 只在 `chess-tournament-guide`（一行「Confirmed / Medium」）与 `city-districts-guide`（一句城市活动）出现；`Snapshot`、`Elaine Malloy`、`take a photo` 命中 0。没有任何一篇讲拍照入口、Snapshot 任务或相机图标。

**查重结论**：与 `npc-relationships-guide`（NPC/恋爱）、`city-districts-guide`（区域与日常）、`transportation-guide`（交通）意图不同——本篇只答「拍照模式 + Snapshot 任务」这一条链路。昨日已写的 `quest-marker-not-showing-guide` 讲任务标记过滤与补丁修复，不涉及拍照。

## 2. 玩家反馈与素材来源（真实来源 + 抓取日期）

| 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|
| Steam 官方公告 Update #7 | Official | https://store.steampowered.com/news/app/1488490/view/1847920302235446 | 2026-10-29 | 「Controller: fixed photo mode.」；同补丁「Photo frames now look right when you place them in a venue」（家具相框，非 Snapshot） |
| Steam 官方公告 Update #4 | Official | https://store.steampowered.com/news/app/1488490/view/1846018067933485 | 2026-10-09 | 「Fixed the incorrect initial position of the photo mode camera.」 |
| Steam 官方社区博客（2024-12） | Official | https://store.steampowered.com/news/app/1488490/view/1786573930881108 | 2024-12-27 | 拍照模式工具：focus distance / aperture / focal length / field of view / filters |
| Steam 商店页 | Official | https://store.steampowered.com/app/1488490/Nivalis_Nights/ | 2026-11-03 抓取 | ION LANDS / 505 Games / 2026-09-29；商店页未写拍照入口或 Snapshot |
| Snapshot 任务页（Nivalis Nights Wiki & Guide） | Community | https://nivalis-nights.com/wiki/quests/snapshot/ | 2026-11-03 抓取 | Elaine Malloy；11 步；10 个拍照地点可任意顺序；第 11 步交货；奖励 money +100、Chic Salmon and Cucumber Sandwiches、Elaine Business +1、1 achievement point |
| Snapshot Quest Photo Mode Guide（Nivalis Nights Wiki） | Community | https://nivalisnights.fun/quests/snapshot-quest | 2026-11-03 抓取 | 「Photo Mode is accessed from the pause menu」；「There is no separate handheld camera」；J 只隐藏任务日志；站近标记、慢移镜头、等相机图标、立即拍摄；位置与角度都重要 |
| 本站编辑整理 | Editorial | https://nivalisnightswiki.vercel.app/guides/photo-mode-snapshot-quest-guide | 2026-11-03 | 诊断顺序、相机图标排障表、区域路线建议、拍摄前清单 |

**采集限制（如实记录）**：本机 `steamcommunity.com` 直连仍超时；官方补丁正文改走 Steam 官方 News API（`ISteamNews/GetNewsForApp`，appid 1488490，100 篇）取得完整 `contents`，再用 `store.steampowered.com/news/app/1488490/view/<gid>` 核对。Reddit 未能直连；本轮未引用任何无法核验的 Reddit 帖子。搜索建议只作需求证据。

## 3. 事实分级与不可核验项

- `[Official]`：拍照模式存在；Update #4 修复相机初始位置；Update #7 修复手柄拍照模式；官方博客列出的拍照工具；商店页的开发商/发行商/发售日。
- `[Community]`：拍照模式在暂停菜单、无独立手持相机、J 键只隐藏任务日志、普通截图不算、相机图标是判定点、位置与角度都重要、Snapshot 任务 11 步 / 10 地点 / 任意顺序 / 奖励。
- `[Unconfirmed]`：拍照模式是否暂停游戏世界——两个社区来源都未说明，正文明确标 `[Unconfirmed]`，未写成事实。
- **未编造数值**：全文只有 10 个地点、11 步、money +100、Business +1、1 achievement point（均来自社区任务页并逐条标注），以及官方补丁日期。没有编造任务时限、经验值、AP 总数或 NPC 关系数值。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,497**（口径 1,200–1,500，按 `seo-check.mjs` 的 countWords 口径） |
| title | 59 字符（40–60） |
| description | 146 字符（140–160） |
| H1 | 1 个 |
| 首段 | 50 词（40–60） |
| 站内链接 | 6 个唯一 slug，全部存在 |
| related | 块状数组 6 条，全部存在 |
| 表格 | 4 个 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |
| 未确认/社区标注 | `[Unconfirmed]` 1 处；社区事实逐条 `[Community]` |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify nivalisnightswiki` | 0 | 在本轮可扩清单内：PV30=1163 状态=加码 |
| `node scripts/lint-guides.mjs nivalisnightswiki` | 0 | 27 篇全部通过 |
| `node scripts/seo-check.mjs --site nivalisnightswiki`（本地） | 0 | ERROR 0 / WARN 56 |
| `node scripts/check-ad-slots.mjs nivalisnightswiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs nivalisnightswiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh nivalisnightswiki` | 0 | 部署 `nivalisnightswiki-jr7fkw9i0-…`，脚本报 HTTP 200 |
| `node scripts/seo-check.mjs --site nivalisnightswiki --live --report .agent/seo-fix-nivalisnightswiki.md` | 0 | ERROR 0 / WARN 68（全为存量） |
| `node scripts/check-ad-slots.mjs nivalisnightswiki --live` | 0 | 通过 1 / 失败 0 |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。专有名词（Elaine Malloy、Oil Rig、Metro Hub、Lowtown、Docks、Meridian Market、Stacks、Industrial District、Space Port、Central Canyon、Eastern Residential）均来自社区任务页；`Elaine Malloy` 与任务奖励只在社区页出现，正文已标 `[Community]`。官方补丁只用于拍照模式存在与修复，不用于任务细节。无自造任务、NPC、地点或数值。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `quest-marker-not-showing-guide` 不冲突（该页讲标记过滤与补丁，本页讲拍照入口与 Snapshot）；与 `city-districts-guide` / `transportation-guide` 仅互相链接，不重复内容。
- **诚实标注**：✅ 社区事实逐条 `[Community]`；拍照是否暂停游戏标 `[Unconfirmed]`；官方未公布拍照入口这一点在正文中明确。
- **结论：PASS**（无 🔴 / 无 🟡）。

## 7. 部署与线上验证

- 最终部署：`https://nivalisnightswiki-jr7fkw9i0-zhaoq0103s-projects.vercel.app`
- 验证方式：`dig @1.1.1.1 nivalisnightswiki.vercel.app` 取 IP `216.198.79.67` + `curl --resolve`。
- `/guides/photo-mode-snapshot-quest-guide` → **HTTP 200**（70,244 B）
- `<h1>` 数量 = **1**
- 广告容器 `id="container-` = **1**（攻略页由 `GuideLayout` 内联，`PageAdBanner` 按路径排除 `/guides/*`；`check-ad-slots --live` exit 0）
- `<title>` = `Nivalis Nights Photo Mode: How to Open It &amp; Finish Snapshot · Nivalis Nights Wiki`
- canonical = 自身 URL `https://nivalisnightswiki.vercel.app/guides/photo-mode-snapshot-quest-guide`
- `/sitemap.xml` 含该 slug（1 条）；`/guides` 列表含该 slug（1 条）
- 正文关键短语「Elaine Malloy」出现 4 次、「camera icon」出现 10 次（渲染成功）

## 8. 遗留问题 / 说明

1. Steam 社区页与 Reddit 本机不可直连；补丁正文经 Steam 官方 News API 取得，未编造。
2. Snapshot 任务细节目前只有两份社区来源；官方只确认拍照模式存在与修复。若后续官方补丁或游戏内 UI 变更，需要重核「暂停菜单入口」「相机图标判定」「10 个地点」三项。
3. `Elaine Malloy` 的任务奖励（money +100 / 食谱 / Business +1 / 1 AP）为社区任务页口径，正文已标 `[Community]`；拿到第二份独立来源后可升级。
4. seo-check 的 68 条 WARN 全为存量（title/description 长度、旧页词数、首段长度、canonical），按 2026-10-29 决定不处理；新页未新增 WARN。
5. `deploy-wiki-site.sh` 输出的 `alias → 未知` 是脚本已知现象；已按 Profile 用内容级验证（新页 200 + 新标题 + 新 slug 进 sitemap 与 /guides）确认生产 alias 指向本次部署。
6. 未 git commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录，未手写 `AdsterraSlot`。

## 9. 本轮文件清单

- 新增：`nivalisnightswiki/content/guides/photo-mode-snapshot-quest-guide.md`
- 新增：`.agent/expand-nivalisnightswiki-2026-11-03.md`（本文件）
- 脚本重新生成：`.agent/seo-fix-nivalisnightswiki.md`（seo-check 报告，内容为存量 WARN 清单）
