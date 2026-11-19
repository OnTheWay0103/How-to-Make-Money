# 扩充记录 — shiftatmidnightwiki — 2026-11-20（04:00 轮）

## 1. 本轮结论

- **WROTE**：新增 1 篇 `forest-limbs-stuck-guide`
- 标题：`Shift At Midnight Forest Limbs: Can't Pick Them Up`（50 字符）
- 搜索意图：任务排障（森林任务捡不起肢体：为什么、怎么办、官方修没修）
- 词数：**1,601**（`lint-guides` 口径，正文，不含 frontmatter）
- 线上：`https://shiftatmidnightwiki.vercel.app/guides/forest-limbs-stuck-guide` **HTTP 200**（alias 两个 IP 均 200，H1 = 1）
- 证据强度：**强**——5 条独立 Steam 讨论（2026-07-24 → 2026-10-02），其中 2 条有官方账号回复（2026-07-25 发行方、2026-09-17 开发者）

## 2. 选题依据

### 需求证据（GSC，窗口 2026-10-14 → 2026-11-10，取自 `logs/gsc-raw.json`）

| query | 曝光 | 点击 | 平均排名 | 当前落点 |
|---|---:|---:|---:|---|
| shift at midnight limbs in forest | 12 | 1 | **1.3** | `/guides/story-walkthrough`（该页只有一句） |
| shift at midnight explore the forest | 11 | 3 | 3.2–4.4 | `/guides/story-walkthrough` |
| shift at midnight forest | 33 | 4 | 1.7–2.6 | `/guides/story-walkthrough` |
| shift at midnight bucket in forest | 26 | 2 | 4.1–8.3 | `/guides/story-walkthrough` |
| shift at midnight cant pick up items | 11 | 0 | 9.3 | `/guides/beginner-guide` |

森林任务的意图**全部落在 story-walkthrough**，而该页只有「Shift 6 — Forest Limbs」一句「带手电去装袋」。排名第 1、点击 1 次 = 有排名没答案。

### 玩家原声（Steam 讨论区，2026-11-20 实时抓取）

| 来源 | 日期 | 原文要点 |
|---|---|---|
| 「Can't pickup limbs during the woods mission」（Bugs） | 2026-07-24 | OP：经理来电说 woods 有味道，任务要求拿 trash bag 收集肢体，但「no outline or popup saying E」，卡住不能推进 |
| 同帖 · **Jake Kwalee（发行方账号）** | 2026-07-25 | 「Tyvm for the report will add it to our sheet to get it sorted!」 |
| 同帖 · 玩家回复 | 2026-07-29 | 同一晚 back room / bathroom 的 trap、mine、wood planks 也拿不起来，直到 limbs 任务开始；扔近战武器有时能捡；约 1/4 永远捡不起、约 1/2 要扔多次 |
| 「Can't pick up limbs during the forest mission」（General，同帖跨版） | 2026-07-24/25 | 「Had the same issue on gamepass」「same issue」；扔武器「when they start rolling from it I can sometimes pick em up」 |
| 「Hey guys, did you know...」 | 2026-08-03 | 近战武器可以**打碎**肢体；回复：只有装袋才给钱，走 best ending 更该装袋 |
| 「i am replaying for another endinge」 | 2026-09-12 | 二周目：掉落物捡不回；第一次约 1 袋装完，现在要 6 袋、每袋只装 1 个 |
| 同帖 · **hermionekw [developer]** | 2026-09-17 | 「We've had multiple reports of this and are working on it :]」 |
| 「Night 6 Forest limbs bug」 | 2026-10-02 | Windows 10：完全无法交互，trash bag 用不了，射击也无效 |

### 官方素材边界

- Steam News API 36 条公告逐条扫描 `forest` / `limb` / `pick up` / `pickup` / `trash bag` / `woods`：仅 3 条含 `forest`（2026-04-09 / 07-29 / 09-01），**没有一条**提肢体或拾取修复。2026-07-29 公告确认森林是真实地点（Rakes 从森林出现）。
- 最新玩法补丁仍是 2026-09-01「30 NEW CUSTOMERS + MORE」。
- 因此正文按 `[Official]`（两条官方回复 + 公告边界）/ `[Community]`（玩家报告）/ `[Editorial]`（排障顺序）三层写，未声称已修复。

### 被否掉的候选

| 候选 | 信号 | 否决原因 |
|---|---|---|
| weeping angel | 23 曝光，排名 3.4–5.8 | 站内已覆盖：`hunt-special-monsters-guide` 把 Demented 明确写成 Weeping Angel / SCP-173 式怪物；属补小节 |
| net pongsak / norbert / dentist / doppelganger | 476 / 165 / 436 / 31 曝光 | 已有专页或专节，问题是 CTR/摘要不是缺内容 |
| meat man / guy outside | 15 / 10 曝光 | 仅 2 条 Steam 帖，无法确认是同一实体；官方 0 提及，素材不足 |
| wizard / flamez car / historia / cobra cola / sad face plant / camouflage guy | 9–12 曝光 | 无任何可读一手来源证明是游戏内实体 |
| blood moon 专页 | 12 曝光 | 已散落在 6 篇（entity-survival / night-10 等），新建会自噬 |
| 二周目 dropped-items | 9 曝光 | 已被 `coop-items-disappearing-guide` + `bug-fixes` 覆盖，本轮作为新页的一节写入 |

## 3. 与现有 54 篇的查重结论

| 意图 | 现有覆盖 | 结论 |
|---|---|---|
| 森林任务是什么 | `story-walkthrough` 一句「Shift 6 — Forest Limbs」 | 新页展开任务全流程 |
| 捡不起肢体 | **全站 0 处** | 新建（核心） |
| 官方有没有修 | `bug-fixes` 只覆盖通用「can't pick up items」 | 新页给出 limbs 专属证据与两条官方回复 |
| 近战打碎肢体 / 装袋给钱 | **全站 0 处** | 新建 |
| 二周目袋子变多 | **全站 0 处** | 新建（单列一节） |
| Night 10 bucket / grave | `night-10-bucket-stuck-guide` 专页 | 只内链，不重写 |
| 鹿角人 / forest folk | `antler-men-forest-folk-guide` 专页 | 只内链 |
| Rakes 从森林出现 | `gas-pump-guide` 引官方 2026-07-29 公告 | 只内链 |

判定：**无自噬**——`bug-fixes` 回答「所有东西都拿不起来」，新页回答「森林任务的道具拿不起来」；`story-walkthrough` 回答「第几晚做什么」，不回答「为什么交互失效」。

## 4. 来源表

见新页 frontmatter `sources:`（8 条：3 条官方、4 条社区、1 条 editorial）。核心 URL：

- O1 https://steamcommunity.com/app/3722330/discussions/1/581677493394875691/ （Jake Kwalee，2026-07-25）
- O2 https://steamcommunity.com/app/3722330/discussions/1/564793766239569354/ （hermionekw [developer]，2026-09-17）
- O3 https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json （36 条公告）
- C1 https://steamcommunity.com/app/3722330/discussions/0/581677493394875472/
- C2 https://steamcommunity.com/app/3722330/discussions/0/581678423012987432/
- C3 https://steamcommunity.com/app/3722330/discussions/1/581683835681635997/

## 5. 构建与检查

| 检查 | 命令 | 结果 |
|---|---|---|
| 指南 lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | 全部通过 ✅（0 ERROR） |
| 构建 | `pnpm build` | exit 0，68 页，含新页 |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | exit 0 |
| 内链 | 新页 8 个目标 slug | 全部存在 |
| SEO（部署前） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | exit 0，ERROR 0 / WARN 77 |
| 广告位（部署前） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | exit 0 |
| SEO（部署后） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live` | exit 0，ERROR 0 / WARN 87（全部存量） |
| 广告位（部署后） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | exit 0 |

WARN 说明：全部为存量页的 title/description 长度、旧页词数、首段长度、canonical；新页 0 条。

## 6. QA quick

- **虚构检测**：`no outline or popup saying E`、`Tyvm for the report...`、`We've had multiple reports...`、quarter/half 比例、6 袋/每袋 1 个、近战打碎、装袋给钱，均能在对应 Steam 帖逐字命中；无编造数值、怪物名、补丁号。
- **模板残留**：0 命中（脚本 + 人工 grep 其他站名）。
- **一致性**：与 `bug-fixes`「can't pick up items」以「更窄的一种情况」互链，未互相矛盾；二周目 drop-item 一节明确指向 `coop-items-disappearing-guide` 的同源报告，未重复。
- **日期核对**：Jake Kwalee 回复 = 2026-07-25 07:56 PST；hermionekw 回复 = 2026-09-17 03:41 PST（从帖子 HTML 逐条校验）。
- **结论**：无 🔴 阻断。

## 7. 部署与线上验证

- 命令：`./deploy-wiki-site.sh shiftatmidnightwiki`（前两次 `vercel deploy` 在 status polling 阶段报 `fetch failed`，用 `vercel deploy --prod --yes --no-wait` 创建；`vercel ls` 显示 `● Ready / Production`）
- 生产 alias：`shiftatmidnightwiki.vercel.app`
- 验证（dig + `curl --resolve`）：

| 检查 | 结果 |
|---|---|
| `/guides/forest-limbs-stuck-guide` | **200**，69,561 B |
| `<title>` | `Shift At Midnight Forest Limbs: Can't Pick Them Up · Shift At Midnight Wiki` |
| `<h1>` 数量 | 1 |
| 关键词 | `publisher reply 2026-07-25`、`Jake Kwalee` 命中 |
| `/guides/bug-fixes-stuck-items-softlocks` | 200，互链 `forest-limbs-stuck-guide` 命中，H1 = 1 |
| `sitemap.xml` | 含 `forest-limbs-stuck-guide` |
| 广告位 live | exit 0 |

## 8. 改动文件

- 新增：`shiftatmidnightwiki/content/guides/forest-limbs-stuck-guide.md`
- 更新：`shiftatmidnightwiki/content/guides/bug-fixes-stuck-items-softlocks.md`（加 1 段互链 + related 增加新页）
- 更新：`logs/expand-shiftatmidnightwiki-2026-11-20.md`（本文件）
- 更新：`logs/expand-daily.json`（lastExpanded / lastProduced / runLog）
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、`app/layout.tsx`、其他站点
