# 扩充记录 — shiftatmidnightwiki — 2026-11-14

## 1. 为什么写这一篇

### GSC 需求证据（窗口 2026-10-06 → 2026-11-02）

来自 `keyword-results/shiftatmidnight-gsc-gaps.md`「该新建的页」表，逐条原文：

| query | 曝光 | 点击 | 平均排名 | 现有最接近的页 | 判定 |
|---|---|---|---|---|---|
| shift at midnight antler guy | 34 | 1 | 6.3 | achievements-guide | 观察 |
| shift at midnight deer people | 14 | 1 | 8.2 | achievements-guide | 观察 |
| shift at midnight deer man | 12 | 0 | 7.9 | endings-guide | 观察 |
| shift at midnight ritual in the woods | 17 | 1 | 5.2 | achievements-guide | 观察 |
| **合计** | **77** | **3** | — | — | — |

四条查询指向同一个真实实体/事件（林中有角人影 + Night 10 林中仪式），合计曝光 77，是「该新建的页」里最大的一个凝聚簇。报告本身结论为「该写 0 条」，因此本轮按任务要求人工复核是否真的缺素材，而不是照单建页。

### 玩家反馈证据（Steam 讨论区，2026-11-14 实时抓取）

- 帖子标题：**“Forest Folk (Guilt/Horned people)”** — `https://steamcommunity.com/app/3722330/discussions/0/738187822665620993/`
- 原帖：希望增加 Forest Folk 内容，说「cant get enough of these guys xD」。
- 回帖原文（逐字）：「you can shoot em when they come to the shop to buy something and thatll count as a doppleganger kill but if you accept transaction you get some tokens but the entitiy will come cuz they dont count as humans」。
- 另一回帖提议击杀有角者会引来「those skinny screaching ones」（明显是建议/猜想，非确认机制）。
- 该帖同时是「希望增加内容」的建议帖，故具体 token/Entity 序列按玩家自述处理。

### 需求与素材的交叉结论

- 需求真实：GSC 77 曝光 + Steam 讨论区有专门主题帖。
- 缺口真实：47 篇现有 guide 全文 grep `antler` / `deer` / `forest folk` / `horned` / `ritual`，**0 命中**（`dentist-guide` / `endings-explained-guide` / `characters-guide` 的 `guilt` 是无关语义）。
- 素材边界真实且有限：官方材料**没有**该实体的名字；`cult / harmless / 心形 token / 付 token` 只有 Deltias 一条社区来源。故正文按「Confirmed / Player-reported / Unconfirmed」三层写，未把单一来源写成攻略步骤。

## 2. 与现有 47 篇的查重结论

查重方式：读取 `shiftatmidnightwiki/content/guides/` 全部 47 个文件名与 47 个 `title:`，再对候选词全文 grep。

| 候选 | 是否已有独立页/小节 | 结论 |
|---|---|---|
| antler guy / deer people / deer man | 无（全文 0 命中） | 新建 |
| forest folk / horned people | 无（全文 0 命中） | 新建 |
| ritual in the woods | 无独立页；Night 10 任务在 `night-10-bucket-stuck-guide` 有「bucket/coffin」机制，但无 lore/林中人影视角 | 新页只写「实体会是什么 + 仪式步骤概览」，并内链回 bucket 页，不重复卡关排障 |
| private investigator（42+11 曝光） | — | **不建**：多源核实后无此角色，玩家指的是「调查玩法」本身，已由 doppelganger / advanced-tactics 覆盖 |
| cobra cola / camouflage guy / sad face plant | — | **不建**：检索无任何可读来源证明其为游戏内实体，属「GSC 只证明有人这么搜」，按素材规则不写 |
| norbert blocking door | `norbert-the-gnome-guide` 已存在 | 不新建（属补小节，不属本轮单篇任务） |

结论：新页 `antler-men-forest-folk-guide` 与 47 篇无标题/意图重复，内链 4 条均指向已有页。

## 3. 来源表

| # | 来源 | 层级 | URL | 访问/发布 | 用途 |
|---|---|---|---|---|---|
| O1 | Steam 商店页（appdetails） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-11-14 抓取，HTTP 200 | doppelganger 伪装顾客、execute on site、漏放者返回为怪物、3 人 co-op、2026-07-22、Bun Muen / Kwalee |
| O2 | Steam 公告「BALANCING + BUG FIXES」 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-07-29 发布 / 2026-11-14 抓取 | 森林为真实地点；Rakes 从森林出现；36 条公告均未提 Forest Folk / cult / ritual |
| C1 | Steam 讨论区「Forest Folk (Guilt/Horned people)」 | Community | https://steamcommunity.com/app/3722330/discussions/0/738187822665620993/ | 2026-11-14 实时抓取 | 玩家称「Forest Folk / horned ones」；射杀计为 doppelganger kill；接受交易给 token 但引来 Entity（玩家自述） |
| C2 | Deltias Gaming — Story & Endings Explained | Community（单一来源） | https://deltiasgaming.com/shift-at-midnight-complete-story-and-endings-explained/ | 2026-11-14 经搜索索引读取（直连 403） | Night 1 鹿角人影、心形 token；Night 10「doppelganger cult」harmless + ritual（仅此一源） |
| C3 | igra4.ru 完整流程 | Community | https://igra4.ru/polnoe-prohojdenie-shift-at-midnight-gaid-po-igre/ | 2026-11-14 抓取 | Night 10 通话→森林→bucket→液体→grave→回店处理 entity；其 Night 1 无林中人影（与 C2 冲突，已如实写） |
| C4 | shiftatmidnight.co — Night 10 Stuck | Community | https://shiftatmidnight.co/guides/night-10-stuck/ | 2026-11-14 抓取 | 复用同一 bucket、两个 forest barrels 续装、无额外 bucket、提桶掉血、放下可能消失 |
| C5 | tposegaming 指南 | Community | https://tposegaming.com/shift-at-midnight-missing-dog/ | 2026-11-14 抓取 | 提到「the antler men in the forest」；token 为真实货币、赌博转盘 5 枚/次、帽子、重复帽子返还 |

官方 2 条 + 社区 5 条，满足「≥2 独立来源且 ≥1 官方」。单一来源细节已在正文与 frontmatter 标为 Unconfirmed。

抓取限制：Reddit 本轮不可达（WebFetch 明确拒绝、`site:reddit.com` 无结果），未引用任何 Reddit 原文；`deltiasgaming.com` 直连 403，经搜索索引读取并按单一来源处理。均记入 `keyword-results/shiftatmidnightwiki-sources.md` 的 2026-11-14 轮次。

## 4. 交付物

- 新页：`shiftatmidnightwiki/content/guides/antler-men-forest-folk-guide.md`
- 来源记录：`keyword-results/shiftatmidnightwiki-sources.md`（追加 2026-11-14 轮次，未改写历史）
- 正文词数：**1,496 词**（800–1500 区间内）
- 标题 52 字符 / 描述 151 字符 / 正文唯一 H1 / 首段 49 词 / related 为块状数组

## 5. QA 结论

✅ PASS（1/1）| 🟡 WARN 0 | 🔴 FAIL 0

- `node scripts/lint-guides.mjs shiftatmidnightwiki` → exit 0（仅既有页 H1 WARN）
- `./deploy-wiki-site.sh shiftatmidnightwiki` → HTTP 200
- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → **exit 0，ERROR 0 / WARN 87**（WARN 全部为既有页/静态页的长度与 canonical 已知缺口）
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → **exit 0**
- 线上新页：HTTP 200，H1 唯一，description 151，canonical 自身，已入 sitemap
- 残留检查 / dashboard 注册：均 exit 0

## 6. 需 Coordinator 注意

- 本轮 Vercel `vercel inspect` 三次取不到生产别名（脚本已知问题），部署以 HTTP 200 + 线上新页内容核验为准，未把「未知」当「已验证」。
- 该页的核心实体系单一社区来源，正文已如实标 Unconfirmed；若后续出现第二个独立来源，可去掉标记并扩写。
