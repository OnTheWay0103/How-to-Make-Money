# QA (quick) — shiftatmidnightwiki — 2026-11-06

## 范围

- 材料版本：HEAD `5ea96ff` + 未提交新稿
- 审查对象：`shiftatmidnightwiki/content/guides/calendar-killer-guide.md`（新增 1 篇，1,498 词）
- 线上：https://shiftatmidnightwiki.vercel.app/guides/calendar-killer-guide
- 上游交接：`.agent/expand-shiftatmidnightwiki-2026-11-06.md`

## 结果

**QA: ✅ PASS（🟡 3 项记录，不阻断）** — 无编造、无跨站残留、结构/SEO/广告位/线上全部通过；核心谜题本身仍属社区记录，已逐条标注 `[Community]` / `[Unconfirmed]`。

| 审查重点 | 结论 | 说明 |
|---|---|---|
| 1 编造检查 | ✅ | 无虚构角色/Boss/数值；广播原文、8 名顾客、$15 罚款、$250 手术费均标来源层级 |
| 2 一致性 | ✅ | 与 `story-walkthrough`（Shift 8 只写常客）、`endings-guide`（三结局条件）、`money-guide`（$250）口径一致 |
| 3 模板残留 | ✅ | `check-site-residue.mjs` exit 0；占位符/他站游戏名 grep 0 |
| 4 结构 | ✅ | title 54 / description 155 / H1 1 / 首段 49 词 / related 块状 6 / 内链 9 条（7 个唯一 slug）/ sources 5 条 |
| 5 线上 | ✅ | HTTP 200、H1=1、canonical 自身、广告容器 =1、sitemap 收录、`/guides` 索引已列出 |

## 编造与来源核对

- **Official 层（2 条）**
  - Steam 商店页（2026-11-06 抓取）：确认 Story Mode 为 "13 Randomly Generated Shifts"、顾客中 "some are only pretending to be human"、官方要求 "keep your store clean" / "be sure to clean up after"；**未提 Calendar Killer**。
  - Steam News API（app 3722330，2026-11-06 抓取）：返回 36 条公告，逐条检索 `calendar` / `killer` / `broadcast`，**0 命中**。正文据此明确写「官方没有文档化该事件」，没有把社区说法写成官方事实。
- **Community 层（2 条独立来源）**
  - Tpose Gaming：广播出现在第 7 夜结束后；第 8 夜无杀手；8 名顾客；第二次广播说凶手未按规律行动；引用一条 Reddit「杀光 8 人无事件」的说法并自行标注未验证。
  - AllThingsHow（2026-08-05 更新）：逐字转写第一次广播（"scheduled to be active tomorrow"、"killing 8 people on the 8th of every month since July"）与第二次广播（"did not strike for the first time in six months"、"lost their nerve"）；确认 "Exactly 8 customers visit the store that night"。
  - 两条来源对广播内容、8 名顾客、第二次广播的表述一致；正文对「玩家就是凶手」与「杀光 8 人无事件」均标 `[Unconfirmed]`。
- **未写成事实的项**：玩家=Calendar Killer、杀光 8 人是否触发隐藏事件、是否与结局/成就挂钩、是否为故意 dead end，全部标 `[Community]` / `[Unconfirmed]` / `[Editorial]`。
- **数值**：全文只有 8（顾客/受害者）、$15（杀人类顾客罚款）、$250（宠物手术/真结局）、36（官方公告条数）、13（Story Mode 班次）。$15 与 $250 标 `[Community]`，并链到站内 `money-guide`；无编造伤害、掉落率、时长或菜单名。

## 结构

- title **54** 字符（40–60）；description **155** 字符（140–160）；正文 **1,498** 词（本轮口径 800–1,500，且高于项目单篇 1,200 下限）。
- 正文 markdown H1 **1** 个（frontmatter title 渲染为唯一 h1）；H2 = 10；首段 **49** 词。
- 表格 **3** 个（Quick answer / Test cost / Night 8 priorities）。
- `related` 为块状数组 6 条：`story-walkthrough` / `endings-guide` / `money-guide` / `characters-guide` / `achievements-guide` / `coop-strategy-guide`，目标文件全部存在。
- 站内链接 9 条、7 个唯一 slug，全部存在；无死链。
- `sources` 5 条：Official 2 / Community 2 / Editorial 1，满足「≥2 独立来源且 ≥1 官方」。

## 残留

- `node scripts/check-site-residue.mjs shiftatmidnightwiki` → exit 0，无模板残留。
- 新稿 grep `witchspire` / `mistfall` / `aincrad` / `themound` / `spiritvale` → 0 命中。
- 未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`；未手写 `AdsterraSlot`。

## SEO 与广告

- `node scripts/lint-guides.mjs shiftatmidnightwiki` → exit 0，**0 ERROR / 24 WARN**；24 条 WARN 全为存量页无 markdown H1，新页不在 WARN 列表。
- `node scripts/seo-check.mjs --site shiftatmidnightwiki` → exit 0，**ERROR 0 / WARN 83**（全为存量 title/description 长度、词数、首段、内链、canonical）。
- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` → exit 0，**ERROR 0 / WARN 94**；报告已生成，无结构层 ERROR。
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0。
- `node scripts/check-ad-slots.mjs --live shiftatmidnightwiki` → exit 0；新攻略页 `id="container-` = **1**（符合「攻略页恰好 1 条」）。

## 线上验证

- 部署：首次 `Not authorized`（瞬时），按 Profile 重试一次成功；新部署 `https://shiftatmidnightwiki-nnnz6aydm-zhaoq0103s-projects.vercel.app`。`vercel inspect` 3 次未取到生产 alias，按 Profile 改用**内容级验证**，不以「alias 未知」当已验证。
- `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app` → `216.198.79.67`；`curl --resolve` 抓取：
  - `/guides/calendar-killer-guide` → **HTTP 200**（71,530 B）。
  - `<h1>` 数量 = **1**；`<title>` 含 `Shift At Midnight Calendar Killer: The Night 8 Mystery`。
  - canonical = `https://shiftatmidnightwiki.vercel.app/guides/calendar-killer-guide`（自身）。
  - 正文 marker：`Calendar Killer` 76、`eight customers` 26、`did not strike` 10、`Night 8` 66。
  - 广告容器 `id="container-` = **1**。
- `/sitemap.xml` → HTTP 200，**51** 个 `<url>`，含 `calendar-killer-guide`。
- `/guides` 索引 → HTTP 200，含 `calendar-killer-guide` 链接（可发现性 ✅）。

## 🟡 记录（不阻断）

1. **核心谜题无官方文档**：官方商店页与 36 条公告均未提 Calendar Killer。正文已明确写出这一点，所有相关断言标 `[Community]` / `[Unconfirmed]`；若未来补丁加入 Night 8 事件，本页需更新。
2. **两条 Community 来源均为攻略站**：Tpose Gaming / AllThingsHow 属社区层，不是开发者声明；两条独立转写相互一致，但正文没有把它们当官方事实。QA 接受为 Community 层证据，建议后续拿到可直接访问的 Reddit/Steam 讨论帖后升级追溯链接。
3. **「杀光 8 人无事件」仍为二手转述**：原始 Reddit 帖未能直接访问，正文标 `[Unconfirmed]`，未写成结论。

## 一句话

**PASS**：无编造、无残留、结构合规、SEO/广告位/线上全部通过；谜题本身保持「社区记录 + 官方未确认」的诚实口径，未把理论写成事实。
