# 旧站维护补页执行结果 2026-12-30（05:12 轮，queue 05:12 生成；本轮约 09:35 执行）

队列：`logs/maintenance/2026-12-30/queue.json`（139 条 / 12 站；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-12-01 → 2026-12-28；generatedAt 2026-12-29T21:12:29Z）

> 今日 01:12 轮（261 条 / 另 12 站）存档在 `round-0112/`；03:12 轮（123 条 / 另 12 站）存档在 `round-0312/`；本文件是 **05:12 版 139 条的判定**（批站 = casualtiesunknown / sovereigntower / shiftatmidnight / dragonsword / waterparksimulator / dirttown / nivalisnights / voidbreaker / witchspire / aincrad / footballlifesimulator / blinddescent）。
> 05:12 的自动补页 Agent 因 DeepSeek 402（Insufficient Balance）退出码 1，未处理任何任务；本轮由主 Agent 手动接力完成。

**本轮结论：改 2 个 weak-page（rewrite-title）+ 1 处补节（随 weak-page 一起补），0 个 add-section、0 个 new-page；137 条跳过。** 139 条全部有判定：2 处理 + 137 跳过（16 条 weak-page 沿用 12-29 已改 + 1 条 weak-page 缺节 + 120 条 add-section/new-page 本轮首次评估）。

## 已处理（2 条，均为 weak-page / rewrite-title）

| # | 站点 | GSC query | 曝光 | 排名 | 目标页 | 新 title（字符） | 线上 URL | 非文字元素 |
|---:|---|---|---:|---:|---|---|---|---|
| 1 | aincradwiki | echoes of aincrad | 236 | 5.46 | `solo-play-guide` | Is Echoes of Aincrad Single Player? Solo Play Guide (51) | https://aincradwiki.vercel.app/guides/solo-play-guide | 既有：4 张 7 行数据表（未新增） |
| 2 | dragonswordwiki | dragonsword awakening how to unlock ryza | 130 | 6.55 | `hero-unlock-guide` | How to Unlock Ryza in DragonSword: Awakening (1.1.0) (52) | https://dragonswordwiki.vercel.app/guides/hero-unlock-guide | 新增：6 行「Hero unlock paths at a glance」数据表 + 原 4 行表扩为 6 行 |

说明：

- **aincradwiki `solo-play-guide`**：原标题「Solo Play Guide — How to Play Alone in Echoes of Aincrad」把游戏名放在后半段；新标题以 query 原词 `Echoes of Aincrad` 开头并把单机问题前置。description 从 164 字符（超 160）压到 159 字符（140–160）；keywords 补 `echoes of aincrad single player` / `echoes of aincrad`；`updated` 2026-08-10 → 2026-12-30。**正文未改**（4b 已核实：第 17 行原文「since Echoes of Aincrad is single-player only, "solo" is simply the game」；页内 4 张 7 行表已满足非文字元素）。
- **dragonswordwiki `hero-unlock-guide`**：4b 先核实正文——页内**原本没有 Ryza 解锁方式**（只有「four post-launch heroes … second half of 2026」的旧表述），按 4b 属「缺节」。本轮用**官方 Steam 公告 3 篇**补了知识点后一起改标题：
  - Update 1.1.0（2026-10-15）：「Obtain hero [Ryza] as a reward for completing Adventure Quest [53. Reunion] ※ Granted immediately if you have already completed the quest」+ Hero Codex + 专属 Karma「The Scar Lightning Left Behind」
  - Known Issues 1.1.0（2026-10-15）：「Unable to Level Up Ryza After Receiving Her」→ 回主菜单或重启
  - Update 1.2.0（2026-12-17）：Jerome / Veronica / Logan 三英雄上线（Exchange + Fate's Invitations）；Ryza 的 Hero Quest「The Necklace He Couldn't Return」（Chapter 8 后开放，非解锁步骤）
  - 正文新增 H2「How to Unlock Ryza (Update 1.1.0)」+ H3「Hero unlock paths at a glance」（6 行表）；4 个 post-launch 英雄状态从「announced」更新为已上线；FAQ 补「How do I unlock Ryza?」；保留旧 TBD 标注（其余 19 个 launch 英雄解锁法仍 TBD）。
  - frontmatter：title 52 字符、description 155 字符（原 186 超长）、补 `related` 5 条（原无 related，lint WARN）、`updated` → 2026-12-30、新增 3 条官方来源（URL + 日期 + 逐字引文）。
  - 正文词数 674 → 1082，仍低于 1200 口径（WARN，非 ERROR）。
  - 更正无关内容时顺带删掉一处重复的 TBD 句子（原 93-95 行同句重复）。

## 跳过（137 条）

写入 `logs/maintenance/2026-12-30/skips.json`（逐条 reason 有证据）。

- **16 条 weak-page 沿用 12-29 已改**：同批页在 2026-12-29 的维护轮（commit `7e99d33c` / `f1b0aaab`）改过 title，`updated: 2026-12-29`；GSC 窗口未滚动（仍 12-01→12-28），不重复改。
  涉及：shiftatmidnightwiki ×4（faq-content / multiplayer-faq-guide / customer-stuck-duplicate-guide / outdoor-tasks-forest-guide）、dragonswordwiki ×2（system-requirements / faq）、waterparksimulatorwiki ×2、nivalisnightswiki ×3、voidbreakerwiki ×1、witchspirewiki ×1、aincradwiki ×1、footballlifesimulatorwiki ×1、blinddescentwiki ×1。
- **1 条 weak-page 缺节**：`shiftatmidnightwiki / shift at midnight stuck stocking` → `traps-disappearing-guide`。该页正文全是 traps disappearing，全文无 stocking/shelf 内容（只有 142 行对照表把 restocking lock 指向 /guides/restocking-stuck-guide 的外链）。给这页改「stuck stocking」标题 = 标题与正文不符。该 query 的更好落点（GSC pair）：customer-stuck-duplicate-guide（12-29 已改标题）、bug-fixes-stuck-items-softlocks（pos 7.6）、restocking-stuck-guide。
- **120 条 add-section / new-page 全部跳过**（本轮首次评估）：
  - **已覆盖**（目标页已有对应 H2/段落）：dirttown 15 条（faq「Does Dirt Town Have Dedicated Servers?」「How Many Players Can Play Co-op?」「How Do I Play With Friends?」「Who Makes Dirt Town?」等）；aincrad 13 条（beginner-guide「Max Level in Echoes of Aincrad」/「Best Dagger Build」；builds-guide「Can you dual wield in Echoes of Aincrad?」；progression-guide「Level Cap and Cardinal Rank Cap」；leveling-guide「The Fastest Way to Level Up」；hidden-mechanics「The Kirito Build」）；shift 30 条（new-customers-guide 顾客表 11 名顾客全覆盖 + norbert lemonade + accessibility controller + private-investigator 侦探攻击 + all-doppelgangers-list + enemy-bestiary Norbert）；nivalis 13 条；voidbreaker 12 条；witchspire 5 条；waterpark 3 条；football 2 条；dragonsword 2 条；casualtiesunknown 1 条；sovereigntower 1 条；blinddescent 1 条。
  - **撞名/噪声**：soul knight tier list / tower defense tier list / tier list tower heroes（Sovereign Tower 撞名）；blind or partially blind pedestrians…（无障碍，非游戏）；descenders cross platform（另一款游戏）；malphon best build（Hades 拳套）；site:vercel.app 搜索运算符；chaos water park coupon code（另一款游戏）；dirty town mobile（Dirt Town 只有 PC/macOS）；football life 27（另一款 PES mod）；"why are the games not working" / "that's not how the game works"（通用口语）；how many blood echoes to max level（Bloodborne 的 blood echoes）；echoes of aincrad multijoueur（法语，已有专页）。
  - **无 ≥2 独立来源**：echoes of aincrad build planner / build calculator（站内无此工具来源）；nivalis nights hltb（无引用来源，GSC 曝光 0）；void breaker greed test / greed test room（gsc-gaps 报告本身判「观察」）。
  - **已覆盖（拼写/变体）**：echos of aincrad mods → pc-mods-guide + ex-mod-guide。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs <site> --changed`：2 站 **0 ERROR**（dragonsword 2 WARN：正文无 markdown H1、TBD 为诚实标注，改前既有；aincrad 通过）。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：2 站 **ERROR 0**（aincrad WARN 109 / dragonsword WARN 64，均为既有口径项；aincrad 的 `solo-play-guide` description 超长 WARN 已消除，dragonsword `hero-unlock-guide` description 186→155 也已消除）。
- `node scripts/check-ad-slots.mjs <site> --live`：2 站通过（1/1）。
- `pnpm install && pnpm build`：2 站 build exit 0（pnpm install 返回 1 是既有的 `Ignored build scripts: unrs-resolver` 提示，非本次问题）；构建产物 `<title>` / `<meta description>` / 新 H2 锚点 `how-to-unlock-ryza-update-1-1-0` + `hero-unlock-paths-at-a-glance` 已核对。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`；aincrad 首次 Not authorized → 自动 whoami 重试成功；两站 HTTP 200 完成（`vercel inspect` 取不到别名，用 dig@1.1.1.1 + curl --resolve 复验）。
- 线上验证（dig @1.1.1.1 → 216.198.79.131 + `curl --resolve`）：
  - aincrad `/guides/solo-play-guide` HTTP 200、`<title>Is Echoes of Aincrad Single Player? Solo Play Guide · Aincrad Wiki</title>`、新 description、H1=1、sitemap 含 `solo-play-guide`
  - dragonsword `/guides/hero-unlock-guide` HTTP 200、`<title>How to Unlock Ryza in DragonSword: Awakening (1.1.0) · DragonSword Wiki</title>`、新 description、H1=1、锚点 `id="how-to-unlock-ryza-update-1-1-0"` / `id="hero-unlock-paths-at-a-glance"` 存在、sitemap 含 `hero-unlock-guide`

## 剩余队列

139 条：2 处理 + 137 跳过（16 沿用 12-29、1 缺节、120 本轮跳）、**0 条未判定**。
