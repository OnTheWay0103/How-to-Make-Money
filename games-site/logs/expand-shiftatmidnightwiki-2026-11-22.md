# EXPAND-2026-11-22-shiftatmidnightwiki — 交接记录

> 执行体：建站协调员（expand 模式）+ 玩家反馈分析师
> 日期：2026-11-22
> 状态：✅ 新页已写入、lint 全部通过、已构建、已部署、线上 200、已提交

## 1. 选题

- **新页 slug**：`achievements-not-unlocking-guide`
- **路径**：`shiftatmidnightwiki/content/guides/achievements-not-unlocking-guide.md`
- **标题**：Shift At Midnight Achievements Not Unlocking: Bug Reports（57 字符）
- **搜索意图**：`shift at midnight achievements not unlocking` / `empty home achievement` / `empty home achievement not unlocking` / `true ending achievement` / `achievement not popping`
- **为什么选它**：
  1. **真实缺口**：现有 57 篇里，`achievements-guide` 只列 10 个成就与解锁率，并明确写“某个 bug 是否影响成就是未确认”；`endings-guide` / `endings-explained` 讲结局分支但不讲成就未解锁。没有任何页面写“完成 Empty Home / True Ending 路线后成就没弹”。全站 grep `disconnect` 0 命中，`empty home achievement` 作为 bug 主题在站内是空白。
  2. **多源、跨时间**：4 个不同玩家，覆盖 2026-07-28 → 2026-11-01；另有 2026-09-07 独立主题帖（True Ending 成就 / 全成就未获得）。
  3. **有官方承认**：2026-07-29 带 Steam 开发者徽章的 hermionekw（profile 76561198717462403）回复“We have had reports of issues with achievements and are working as hard as we can to fix them quickly!”——承认有成就问题、正在修，但未确认具体成因或时间。
  4. **可核验的否定结论**：36 条 Steam 公告全量读取，无一条提到“成就无法解锁”的修复；最新玩法 changelog 2026-09-01 只把 Chainsaw 与 LOCKED AND LOADED 挂钩，未提解锁 bug。
  5. **不是重复主题**：上一轮是情绪扫描仪缺失（`emotion-scanner-missing-guide`），再上一轮是 Norbert 卡门（`norbert-car-blocking-door-guide`）；本轮是**成就解锁失败**，与既有成就列表页、结局页、bug 修复合集页互补而非自噬。

### 明确排除的候选（本轮读过但未选）

| 候选 | 证据 | 为什么不选 |
|---|---|---|
| 联机断连 / 无法加入会话 | 2026-11-19 两帖、2026-11-14“联机吞道具” | `multiplayer-faq-guide` 已有“Fixing Failed to Join Session and Lobby Errors”整节，含官方 `networkissues` 分支；再做会自噬 |
| 崩溃 / 黑屏 / 无法启动 | 2026-11-11、10-29、10-21、10-31 多帖 | `pc-performance-guide` 已有“Fixing Crashes”7 步与黑屏排查 |
| Bear traps 消失 | 2026-11-13 单帖（Night 11 储物间两个熊夹不见） | 单帖孤证，`traps-guide` 已覆盖熊夹摆放；不足以撑 1,200 词不注水 |
| Secret Ending | 2026-11-18 单帖（“kill everyone”路线） | 属结局分支，`endings-guide`/`endings-explained` 已覆盖三类结局；单帖、无官方确认，易与结局页重叠 |
| 森林人 / 有角人（Guilt） | 2026-11-15 帖 | `antler-men-forest-folk-guide` 已覆盖 |
| 宠物不治疗会怎样 | 2026-11-21 中文帖 | `pets-guide` 已有“Can your pet die?”与宠物账单 |
| Endless 更新 ETA（Q4 2026） | 2026-11-16 帖 | 路线图类，无官方确认日期，非“问题解决”页 |

## 2. 真实玩家反馈证据

采集方式（2026-11-22）：
- `api.steampowered.com` 本机 DNS 污染：`dig +short @1.1.1.1 api.steampowered.com` 得 `104.88.70.131/.145/.123/.128`，逐 IP `curl --resolve`，`.123` 返回 200（成就百分比 492 bytes；新闻 59,214 bytes）。
- `steamcommunity.com` 解析 `23.193.225.9`，`curl --resolve` 读取 General / Bugs / Feedback 三区首页主题列表，按 `forum_topic_lastpost` 的 `data-timestamp` 排序取最新，再逐帖抓 OP 与回复。
- 开发者徽章核验：`commentthread_author_link commentthread_author_developer`，profile `76561198717462403`，与置顶 Bugs 帖同一账号；不是自称开发者。

| # | 日期 | 来源 / URL | 原文摘录（可核验） | 用途 |
|---|------|-----------|-------------------|------|
| 1 | 2026-07-28（帖起） | https://steamcommunity.com/app/3722330/discussions/1/581678051258070706/ | OP（Em_eXTea）：“I didnt get "empty home" achievement which is my last one and i am tired replay this game. i did everything what it required (not enough money and dont call sheriff to save him). I played it 3 times already…” | 形态一：Empty Home 不弹；给出玩家自述条件与 3 次重试 |
| 2 | 2026-07-28 | 同上，回复（snot91） | “Same thing. It's very "interesting" to replay without the ability to skip tutorials, cutscenes…” | 同期玩家同故障，排除单人误解 |
| 3 | 2026-07-29 | 同上，**开发者回复（hermionekw，developer 徽章）** | “We have had reports of issues with achievements and are working as hard as we can to fix them quickly! We really appreciate your patience.” | 官方承认成就问题；未确认成因/时间 |
| 4 | 2026-11-01 | 同上，回复（Ellyll0n） | “Tried to get this ending twice, and it's still not popping. Always saying no to calling Clyde and then not paying for surgery; it just gives you bad ending.” | 4 个月后仍复现；给出“拒绝 Clyde + 不付手术费”路径 |
| 5 | 2026-09-07（帖起） | https://steamcommunity.com/app/3722330/discussions/2/581681621355401423/ | OP：“I didn't recieve any achievements, or the true ending achievement throughout the entire game? Glitch? My husband and sister did though” | 形态二：True Ending / 全成就未获得；单账号，0 回复 |
| 6 | 2026-11-22 读取 | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 36 条公告全量读，无“成就无法解锁”修复；2026-09-01 仅写 Chainsaw 关联 LOCKED AND LOADED；最新 2026-11-02 为奖项提名 | 支撑“截至 2026-11-22 无已发布修复” |
| 7 | 2026-11-22 抓取 | https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330 | 10 个成就；Empty Home 11.1%、True Ending 15.7%、Grave Decision 35.2%、Locked And Loaded 20.3% | 证明成就存在且被 Steam 统计；不解释个人未解锁 |

**开发者身份核验**：#3 所在 comment 块含 `commentthread_author_developer`（Steam 官方开发者标记），profile `76561198717462403`，与置顶 Bugs 帖同一账号。

## 3. 页面规格

| 项 | 值 |
|---|---|
| 新增页数 | 1 |
| 文件 | `shiftatmidnightwiki/content/guides/achievements-not-unlocking-guide.md` |
| 正文词数 | 1,600（lint `countWords` 口径，1,200–1,600 内） |
| title | 57 字符（40–60 ✅） |
| description | 158 字符（140–160 ✅） |
| H1 | 1 个（✅） |
| 首段 | 56 词（40–60 ✅） |
| related | 块状数组 6 项：achievements-guide / endings-guide / bug-fixes-stuck-items-softlocks / save-system-and-cloud-guide / story-walkthrough / multiplayer-faq-guide（**全部文件存在**） |
| sources | 5 条：Official 4（含开发者回复的帖、新闻 API、成就百分比 API、置顶报 bug 模板）、Community 1（2026-09-07 帖）、Editorial 1 |
| 站内链接 | 全部存在：achievements-guide / endings-guide / bug-fixes-stuck-items-softlocks / save-system-and-cloud-guide / multiplayer-faq-guide |
| 图片 | 无，无 alt 缺口 |
| 编造 | 无。日期、引文、账号名、百分比均可在上表 URL 复核；“Empty Home 官方解锁条件”明确写为未公布；“玩家自述路径”标为 Community 而非官方条件 |

## 4. 校验命令与 exit code

| 步骤 | 命令 | 结果 |
|---|---|---|
| Guide lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | **exit 0，0 ERROR / 0 WARN（全部通过 ✅）** |
| 字段自检 | title/description 长度、H1 数、related 块状、与其余 57 篇去重 | 57 / 158 / 1 / 是 / 无重复 |
| 站内链接 | 逐个检查 `/guides/*` 与 related | 全部存在 |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ 71 页，含 `/guides/achievements-not-unlocking-guide` |
| 本地 SEO | `deploy-wiki-site.sh` 内置 local seo-check | ✅ ERROR 0 / WARN 77（均为存量 WARN） |
| 部署 | `./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ HTTP 200；新部署 `shiftatmidnightwiki-7vubvtctu-...vercel.app`（alias 取不到，见下） |
| 线上页面 | `curl --resolve .../guides/achievements-not-unlocking-guide` | **HTTP 200，73,808 bytes，含标题与正文** |
| 线上 SEO | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | **exit 0，ERROR 0 / WARN 87（存量）** |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | **exit 0** |

> alias 说明：`vercel inspect` 3 次取不到生产别名，脚本记 `alias → 未知`；但已用 `curl --resolve` 直接抓 `shiftatmidnightwiki.vercel.app/guides/achievements-not-unlocking-guide` 返回 200 且含本页标题，**以页面内容为准判定已上线**，未把“未知”当“已验证”。

## 5. 写作口径与限定语

- 全文用 `[Official]` / `[Community]` / `[Editorial]` / `[Unconfirmed]` 标注。
- “Empty Home 官方解锁条件”明确写为**未公布**；玩家自述的“不叫 Clyde、不付手术费”标为 Community 路径，不写成官方条件。
- 开发者回复只承认“有成就问题、正在修”，**不**据此宣称已修复或已知成因。
- “无修复”限定为“36 条公告中无一条命名该问题”，并注明无名的 bug-fix pass 仍可能改变行为。
- 联机成就 / Xbox 成就均标 `[Unconfirmed]`。
- 没有出现价格、评分、版本号、未在来源中出现的角色名。

## 6. 改动文件清单

- 新增：`shiftatmidnightwiki/content/guides/achievements-not-unlocking-guide.md`
- 新增：`logs/expand-shiftatmidnightwiki-2026-11-22.md`（本文件）
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、任何 layout/组件、其它站点目录
- 部署记录：`logs/deploy-log.jsonl`（由 deploy 脚本写入）
