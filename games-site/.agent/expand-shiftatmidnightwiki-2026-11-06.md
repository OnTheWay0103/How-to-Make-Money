# EXPAND-2026-11-06 — shiftatmidnightwiki

- 状态：**成功**（写作 + 校验 + 部署 + 线上内容级复验）
- 站点：`shiftatmidnightwiki`（Shift At Midnight，Steam appid 3722330）
- 新页 slug：`calendar-killer-guide`
- 标题：Shift At Midnight Calendar Killer: The Night 8 Mystery（54 字符）
- description：155 字符
- 文件：`shiftatmidnightwiki/content/guides/calendar-killer-guide.md`
- 正文：**1,498 词**（本轮口径 800–1,500），1 个 H1，首段 49 词，站内链接 9 条（7 个唯一 slug）
- 线上：https://shiftatmidnightwiki.vercel.app/guides/calendar-killer-guide

## 1. 所选玩家问题

**「Shift At Midnight 的 Calendar Killer 到底是什么？第 7 夜广播说要杀 8 个人，为什么第 8 夜什么都没发生？玩家自己是不是凶手？杀光 8 名顾客会触发什么吗？」**

选题依据（三条同时成立才写）：

1. **有真实高频需求**：四个独立站点为同一问题单独成篇——GameRant、Tpose Gaming、AllThingsHow、Mango Developer；其中 Tpose Gaming 与 AllThingsHow 的正文可直连并逐条转写了游戏内两次广播。多个来源一致把它列为第 8 夜最常被问到的谜题，并引用了玩家在 Reddit 上的实测讨论。不是我们臆想的长尾。
2. **足够具体**：不是泛泛的「第 8 夜攻略」，而是「两次广播原文 + 第 8 夜实际发生什么 + 8 名顾客与 8 名受害者的对应关系 + 杀光 8 人是否触发事件 + 与结局/成就的关系」。
3. **站内未覆盖**：现有 42 篇里 `grep -i "calendar killer"` **0 命中**；`story-walkthrough` 的 Shift 8 只写「Driver、Daria Groves、David Kennedy、Lisa Cannon 四个假顾客」，没有提广播或谜题；`characters-guide` 只覆盖失踪狗 Guillermo，未提 Calendar Killer；`endings-guide` / `endings-explained-guide` 也未提。没有任何一篇回答这个问题。

**查重结论**：与 `story-walkthrough`（逐夜流程）、`characters-guide`（角色/失踪狗）、`endings-guide`（三结局条件）意图不同——本页只答「Calendar Killer 广播与第 8 夜谜题」。未与既有页产生同题竞争。

## 2. 素材来源（真实 URL + 抓取日期）

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| 1 | Shift At Midnight Steam 商店页 | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-11-06 抓取 | 官方描述确认 Story Mode 为 "13 Randomly Generated Shifts"、顾客中 "some are only pretending to be human"、要求 "keep your store clean" / "be sure to clean up after"；**未提 Calendar Killer / Night 8 事件** |
| 2 | Steam News API（app 3722330） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-11-06 抓取 | 返回 **36 条**公告；逐条检索 `calendar` / `killer` / `broadcast` / `missing` / `dog`，Calendar Killer **0 命中**。据此可写「官方没有文档化该事件」，但不能反推「事件不存在」 |
| 3 | Shift AT Midnight Calendar Killer: Is that You?（Tpose Gaming） | Community | https://tposegaming.com/shift-at-midnight-calendar-killer/ | 2026-11-06 抓取 | 广播出现在完成第 7 夜后；凶手 "kills 8 people on the 8th day of every month since July"；作者第 8 夜未见杀手；第二次广播说凶手未按规律行动；第 8 夜正好 8 名顾客；引用一条 Reddit「杀光 8 人无事件」并自标未验证 |
| 4 | Shift at Midnight: Why the Calendar Killer Never Shows Up（AllThingsHow） | Community | https://allthings.how/shift-at-midnight-why-the-calendar-killer-never-shows-up/ | 页面更新 2026-08-05；2026-11-06 抓取 | 逐字转写第一次广播："The killer known as the Calendar Killer is scheduled to be active tomorrow"、"pattern of killing 8 people on the 8th of every month since July"；第 8 夜无入侵者/追逐；"Exactly 8 customers visit the store that night"；第二次广播 "did not strike for the first time in six months"、"lost their nerve"；玩家=凶手与 Reddit 报告均标未确认 |
| 5 | 本站编辑整理 | Editorial | 本页 | 2026-11-06 | 两次广播的交叉比对、第 8 夜优先级表、测试成本表、FAQ 为对上述来源的整理与建议，不是开发者声明 |

**采集限制（如实记录）**：

- `www.reddit.com` 经 WebFetch 不可达；Reddit 前端镜像与 `pullpush.io` 均连接失败/521；原始 Reddit 帖未能直接访问。正文里的 Reddit 实测只能作为**二手转述**，已标 `[Unconfirmed]`。
- `steamcommunity.com` 讨论区 WebFetch 超时；本机 DNS 对 `steamcommunity.com` 返回 Meta IP（157.240.3.8 / 179.60.193.16 等），`r.jina.ai` 代理返回 ECONNREFUSED；Steam 评测 API 返回商店首页 HTML 而非 JSON。因此没有拿到可直接引用的 Steam 讨论帖/评测原文。
- 官方事实改由 **Steam 商店页**（WebFetch 成功）与 **Steam News API**（HTTP 200，36 条公告）提供；社区事实由两条可直连的独立社区写-up 交叉核对。未把搜索摘要或单条二手转述当唯一事实来源。
- 两条 Community 来源均为攻略站，不是开发者声明；正文只把「广播出现过、第 8 夜无杀手、8 名顾客」作为社区记录，把「玩家=凶手」「杀光 8 人无事件」标 `[Unconfirmed]`。

## 3. 写作与事实分级

- 正文：**1,498 词**；title **54** 字符；description **155** 字符；正文 markdown H1 = 1；首段 **49** 词；H2 = 10；表格 3 个。
- `related` 6 条，块状数组，全部指向已存在 slug：`story-walkthrough` / `endings-guide` / `money-guide` / `characters-guide` / `achievements-guide` / `coop-strategy-guide`。
- 站内链接 9 条 / 7 个唯一 slug，全部存在：`story-walkthrough`、`endings-guide`、`characters-guide`、`money-guide`、`boss-tactics`、`coop-strategy-guide`、`achievements-guide`。
- 事实分级：
  - `[Official]`：13 个随机班次；顾客中混有 doppelganger；官方要求保持店铺清洁 / 清理现场；**36 条官方公告均未提 Calendar Killer**。
  - `[Community]`：广播两次出现在第 7 夜后 / 第 8 夜后；第 8 夜无杀手、无追逐；正好 8 名顾客；$15/名人类顾客击杀罚款；$250 宠物手术/真结局门槛。
  - `[Unconfirmed]`：玩家就是 Calendar Killer；杀光 8 人是否触发隐藏事件；是否与结局/成就挂钩；第二次广播是否在「没杀人」时才出现。
  - `[Editorial]`：第 8 夜优先级、测试成本表、与失踪狗 Guillermo 的平行解读、FAQ。
- **未编造**：没有虚构杀手名字、Boss、伤害、掉落率、菜单名或补丁号；没有把「8 名顾客」写成官方确认的机制，只写社区观察。

## 4. 校验命令与结果

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/lint-guides.mjs shiftatmidnightwiki` | 0 | **0 ERROR / 24 WARN**；24 条全为存量页无 markdown H1，新页不在 WARN 列表 |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki` | 0 | **ERROR 0 / WARN 83**（全为存量 title/description 长度、词数、首段、内链、canonical） |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` | 0 | **ERROR 0 / WARN 94**；报告已生成，无结构层 ERROR |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | 0 | 1 站通过 |
| `node scripts/check-ad-slots.mjs --live shiftatmidnightwiki` | 0 | 1 站通过；新攻略页 `container-` = 1 |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki` | 0 | 无模板残留 |
| `cd shiftatmidnightwiki && pnpm build` | 0 | 56 个静态页；路由表含 `/guides/calendar-killer-guide` |
| `./deploy-wiki-site.sh shiftatmidnightwiki` | 0（重试后） | 首次 `Not authorized`（瞬时），重试成功 |

## 5. 部署与线上验证

- 首次部署：`Not authorized`（Vercel CLI 瞬时鉴权失败）。`vercel whoami` → `ontheway0103`；按 Profile 重试一次成功。
- 新部署：`https://shiftatmidnightwiki-nnnz6aydm-zhaoq0103s-projects.vercel.app`
- `vercel inspect` 3 次未取到生产 alias，脚本显式告警「alias → 未知」。按 Profile **不以退出码/alias 当已验证**，改做内容级验证：
  - `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app` → `216.198.79.67`
  - `curl --resolve shiftatmidnightwiki.vercel.app:443:216.198.79.67 https://shiftatmidnightwiki.vercel.app/guides/calendar-killer-guide` → **HTTP 200**（71,530 B）
  - `<h1>` = **1**；`<title>` 含新页标题；canonical = 自身 URL；广告容器 = **1**
  - 正文 marker：`Calendar Killer` 76、`eight customers` 26、`did not strike` 10、`Night 8` 66
  - `/sitemap.xml` → HTTP 200，**51** 个 `<url>`，含 `calendar-killer-guide`
  - `/guides` → HTTP 200，含 `calendar-killer-guide` 链接

## 6. 一致性与遗留

- **一致性**：未修改其他攻略页；未发现与 `story-walkthrough` / `endings-guide` / `money-guide` / `characters-guide` 的冲突。`characters-guide` 的失踪狗 Guillermo 与本页的 Calendar Killer 被明确写成两个独立谜题。
- **遗留 1**：核心谜题无官方文档；若未来补丁加入 Night 8 事件，本页需更新。
- **遗留 2**：Reddit 原始帖未能直接访问，「杀光 8 人无事件」仍是二手转述，标 `[Unconfirmed]`；后续拿到可直连帖子后可升级追溯链接。
- **遗留 3**：两条 Community 来源为攻略站，属社区层而非开发者声明；若拿到 Steam 讨论区/评测原文，应替换或补充来源表。

## 7. 本轮文件清单

- 新增：`shiftatmidnightwiki/content/guides/calendar-killer-guide.md`
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-06.md`（本文件）
- 新增：`.agent/qa-shiftatmidnightwiki-2026-11-06.md`
- 新增/更新：`.agent/seo-fix-shiftatmidnightwiki.md`（`seo-check --live --report` 生成）
- 追加：`.agent/qa-report.md`（`---` 分隔的摘要段）
- 未改：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、其他站点目录
- 未 commit、未 push
