# EXPAND-2026-11-04 — nivalisnightswiki

- 状态：**成功**
- 站点：`nivalisnightswiki`（Nivalis Nights）
- 新页 slug：`save-guide`
- 标题：Nivalis Nights Save Guide: Autosave, Manual Save & Backup（57 字符）
- description：149 字符
- 文件：`nivalisnightswiki/content/guides/save-guide.md`
- 线上：https://nivalisnightswiki.vercel.app/guides/save-guide

## 1. 所选玩家问题

**「Nivalis Nights 到底怎么存档？自动存档什么时候触发、能不能手动存、存了几个、文件在哪、崩溃丢进度怎么办？」**

选题依据（三条同时成立才写）：

1. **有真实玩家反馈，且是明确的高频痛点**：
   - Game8 评测者在快速旅行去餐厅时崩溃，**丢了约 3 小时进度**，且无法恢复。
   - Nexus「Auto Save」模组的存在理由就是这个问题：游戏只在睡觉时自动存档，而崩溃常发生在「taxi ride or an area change」，玩家「lose a whole night of progress」。
   - Crypto Market 模组评论区有玩家报告模组同时阻断手动存档与睡觉存档，**丢 4–5 小时**。
   - 官方连续三个补丁都在处理存档/崩溃：Update #2 修「覆盖存档时崩溃导致旧档丢失」，Update #4 加 7 个自动存档并降低旅行崩溃概率，Update #5 修「剧情触发的睡觉没有自动存档」并加保存失败弹窗。这证明问题真实且持续。
2. **具体**：不是泛泛的「新手攻略」，而是「自动存档触发点 + 手动存档 + 7 个自动存档 + 文件路径 + 备份/恢复顺序」。
3. **站内未覆盖**：现有 27 篇没有存档专页。`quest-marker-not-showing-guide` 只在读档 workaround 里提 save；`performance-fps-guide` 只在崩溃排查里提 save；`security-level-guide` 只在回滚时提 save。逐篇 grep 无「save」标题、无「save file location」、无「autosave」「manual save」小节。

**查重结论**：与 `beginner-guide`（第一天流程）、`performance-fps-guide`（帧数与崩溃设置）、`quest-marker-not-showing-guide`（任务标记）意图不同——本页只答存档系统与进度保护。`transportation-guide` 只被链接，因为旅行/出租车是已报告的崩溃场景。

## 2. 玩家反馈与素材来源（真实来源 + 抓取日期）

| 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|
| Nivalis Nights - Update #4 | Official | https://store.steampowered.com/news/app/1488490/view/699903960312449639 | 2026-10-09 | 「The game now keeps up to 7 autosaves. Once there are 7, each new autosave replaces the oldest.」；修「player sometimes falling under the map after loading a save」；旅行前释放上一区域内存，降低换区崩溃 |
| Nivalis Nights - Update #5 | Official | https://store.steampowered.com/news/app/1488490/view/705534184444133620 | 2026-10-15 | 「late-game saves are up to 50% smaller」；「A warning pop-up now appears if saving the game fails for any reason」；修「autosaves not happening after a sleep sequence triggered by the story」；旧档自动转换 |
| Nivalis Nights - Update #2 | Official | https://steamcommunity.com/games/1488490/announcements/detail/699903325897753686 | 2026-10-02 | 「When you overwrite an existing save, that save is no longer lost if the game crashes unexpectedly.」；性能 workaround「save once you arrive and reload that save」 |
| Nivalis Nights Steam 商店页 | Official | https://store.steampowered.com/app/1488490/Nivalis_Nights/ | 2026-11-04 抓取 | 功能列表含 Steam Cloud / Steam Achievements；ION LANDS / 505 Games / 2026-09-29；未描述自动存档时机、手动存档或文件路径 |
| Frequently Asked Questions & Gameplay FAQ（Nivalis Nights Wiki） | Community | https://nivalis.wiki/troubleshooting/faqs/ | 页面更新 2026-10-02；2026-11-04 抓取 | 自动存档「whenever you retire to bed and end an in-game day」；「manual save from the Pause Menu」；官方建议退出前手动存；Steam Cloud 跨 PC/掌机同步；离线可玩、联网后同步 |
| セーブ方法・終了前の確認・不具合報告（Nivalis Nights Guide，日文） | Community | https://nivalis-guide.com/guides/save-and-support/ | 页面更新 2026-10-10；2026-11-04 抓取 | 区分官方公告与实机验证；自动存档「1日の終了時」；最多 7 个、超出替换最旧；暂停菜单可手动存；官方建议退出前手动存；文件路径/损坏恢复标为未确认 |
| Nivalis Nights Save File Location and Backup | Community | https://nivalisnightsgame.wiki/guides/nivalis-nights-save-file-location | 页面更新 2026-10-03；2026-11-04 抓取 | Windows 路径 `%USERPROFILE%\\AppData\\LocalLow\\ION LANDS\\Nivalis Nights`；`.sav` 与 `Player.log` / `Player-prev.log` 同目录；「a log file is diagnostic material, not the saved game itself」；退出前手动存、等待保存完成、退出后复制、保留原目录、留带日期副本 |
| Auto Save mod（Nexus Mods #22） | Community | https://www.nexusmods.com/nivalisnights/mods/22 | 2026-11-04 抓取 | 模组存在理由：游戏只在睡觉自动存、崩溃常发生在 taxi ride / area change、会丢一整晚进度；模组每 10 分钟及出租车/换区前保存，3 个轮换槽；对话/自动售货机中游戏 Save 灰掉时它等待 |
| Crypto Market (Nivalis Exchange) mod 评论区（Nexus Mods #40） | Community | https://www.nexusmods.com/nivalisnights/mods/40?tab=posts | 2026-11-04 抓取 | 用户报告模组会阻断手动存档与睡觉存档，丢失 4–5 小时进度；属于模组冲突，不是原版必然问题 |
| Nivalis Nights Review（Game8） | Media | https://game8.co/reviews/nivalis/nivalis-nights-review | 2026 年（2026-11-04 抓取） | 评测者在快速旅行去餐厅时崩溃，丢约 3 小时进度且无法恢复；同时批评人群区域掉帧，并称近期补丁缓解了部分崩溃 |
| 本站编辑整理 | Editorial | https://nivalisnightswiki.vercel.app/guides/save-guide | 2026-11-04 | 备份流程、恢复顺序、退出前清单、FAQ |

## 3. 写作与事实分级

- 正文：约 **1,337 词**（clean token 计数，任务口径 800–1500），1 个 H1，首段 48 词，站内链接 4 条。
- 事实分级：自动存档时机、手动存档、7 个自动存档、Steam Cloud、三个官方补丁行为均标 `[Official]` 或与官方一致；文件路径、`.sav` 文件名、恢复成功率标 `[Community]` 并明确「无官方恢复工具、不保证成功」；3 小时/4–5 小时丢档为单一评测者/模组用户报告，未写成普遍事实。
- 未声称「只有 1 个存档槽」（官方现已 7 个）；未声称「Steam Cloud 保留全部历史版本」；未给出未确认的 `.sav` 文件名。

## 4. QA 结果

- Build：`pnpm build` exit 0，路由表出现 `/guides/save-guide`。
- SEO 本地：`node scripts/seo-check.mjs --site nivalisnightswiki` → exit 0，ERROR 0。
- SEO 线上：`node scripts/seo-check.mjs --site nivalisnightswiki --live --report .agent/seo-fix-nivalisnightswiki.md` → exit 0，ERROR 0 / WARN 68（均为存量长度/canonical/词数口径，按 2026-10-29 决定不处理）。
- 广告位：`node scripts/check-ad-slots.mjs nivalisnightswiki` → exit 0。
- QA quick：PASS。无其他游戏名残留、无 AdsterraSlot、related 块状数组、H1=1、无编造专有名词；与既有 `quest-marker-not-showing-guide`、`performance-fps-guide` 的存档提法不冲突（它们只提读档 workaround/崩溃排查，本页讲系统与备份）。

## 5. 部署与线上验证

- 部署：`./deploy-wiki-site.sh nivalisnightswiki` → exit 0；Vercel 新部署 `https://nivalisnightswiki-iaamby71l-zhaoq0103s-projects.vercel.app`，alias `https://nivalisnightswiki.vercel.app`。
- 线上验证（dig @1.1.1.1 + curl --resolve，规避本机 DNS 污染）：
  - `GET /guides/save-guide` → HTTP **200**，title 正确，`<h1>` 数量 **1**，正文命中「up to 7 autosaves」「LocalLow」「manual save」「Steam Cloud」。
  - `GET /sitemap.xml` → HTTP 200，36 个 `<url>`，包含 `guides/save-guide`。
  - `GET /ads.txt` → HTTP 200。
- URL：https://nivalisnightswiki.vercel.app/guides/save-guide
