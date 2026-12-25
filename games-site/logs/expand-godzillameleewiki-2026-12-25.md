# 扩充记录 — godzillameleewiki（2026-12-25）

> 任务编号：EXPAND-2026-12-25-godzillameleewiki（21:00 round）
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页）

## 1. 选题依据（complaint-driven，先跑）

2026-12-25 抓取 Steam 讨论区（General 第 1 页 15 帖 + Bug Reporting 第 1 页 + 4 条帖内正文与回复）、Steam 官方源（News API 全部 10 条 + 商店页）与 Steam 社区指南索引（8 条）：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Stage Cheese」（General） | Community | https://steamcommunity.com/app/4251460/discussions/0/563675782653991985/ | 12-10 发帖，12-23 回复（3 条评论）；12-25 抓取 | OP：`So there is a stage mode for Monster Island where you and your opponent can start the match in the lava pit.` / `is this legitimate or is this a mod?` / `And can we remove this as a selectable stage option for Online PvP`；回帖：`It's legit, game calls it "Molten Pit".` / `It's honestly terrible, first round is determined by whoever gets the first knockdown.`；12-23：`Can you not throw your opponent into the destructable wall to get out?`；12-24：`If you get thrown first and you can’t fly or drill out of there, stand on an edge that the opponent isn’t waiting for you and fight your way out, or grab them back.`；无开发者回复 |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-25 经 News API 复核 | 各节（Military / Input / Gameplay Fixes / Menus·UI·Progression / Online / 角色修复）**未提** Molten Pit 或 Monster Island 岩浆坑开场，也未提 stage option 开关 |
| Steam 公告 — 「Hotfix - December 22, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/1852363463753368 | 12-22 发布；12-25 经 News API 复核 | 仅 `Fixed an issue with rebinding controls for arrow keys`，未提 Molten Pit |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/app/4251460/ | 12-25 访问 | `12 Kaiju`、`8 locations, each with day and night variations`；未列 Molten Pit 或 stage mode 列表 |
| Steam 社区指南索引（8 条） | Community | https://steamcommunity.com/app/4251460/guides/ | 12-25 抓取 | 8 条公开指南（解锁、成就、画廊、研究点、Beyond the Boundary）**全部未提** Molten Pit / Monster Island 岩浆坑开场 / 脱出方法；仅 `stages-guide` 既有来源提及 Monster Island `Sparse training island with few buildings` |

**所选问题**：**「Godzilla Melee Remastered 的 Molten Pit 是什么、是不是 mod、为什么双方开局都在岩浆坑里、怎么出来、能不能在 Online PvP 关掉」** —— 帖子 12-10 发、12-23 仍有新回复（当天讨论列表第 12 帖），官方 12-21 大更新和 12-22 hotfix 均未提及；站内 19 篇无专页。

**查重**（站内 19 篇）：
- `custom-battle-settings-guide`（12-24 更新，本轮 lint 的 2 篇改动之一）只在正文一句 `One more quirk came up on December 10: a Monster Island variant called "Molten Pit" starts both fighters in the lava pit, and one poster asked whether it was a mod` — 一句带过，无：为什么双方开始都在坑里、怎么出来、能不能关、online 情况、截图/图。
- `stages-guide`（12-16）Monster Island 仅 `Sparse training island with few buildings`，无 Molten Pit。
- `adventure-challenge-guide`（12-15 及更早）只写 Survival 里把对手打进 Monster Island 岩浆，不是 Molten Pit 开场。
- `december-21-update-patch-notes`（12-22）与 Molten Pit 无关。
- 全站 grep `molten` / `pit` / `lava`：仅 3 处命中（见上），无专页。**结论：新页 `molten-pit-stage-guide`，与 `custom-battle-settings-guide` 和 `stages-guide` 分工（单条 stage 变体走查 vs 设置总览 / 地图总览）并回链。**

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/molten-pit-stage-guide.md`
- title（60 字符）：`Godzilla Melee Remastered: Molten Pit Stage Fix and Counters`
- description（155 字符）：`Stuck at the start of the Monster Island Molten Pit match? What the mode is, why both kaiju begin in the lava, and the player-reported ways out of the pit.`
- 字数：lint 口径字母词 **1,257**（800–1,500 内，0 length WARN）；首段 **58 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-molten-pit-recovery-flow.svg`（1200×620，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，8,821 bytes）+ 4 张数据表（6 行 / 6 行 / 4 行 / 4 行数据，表头 + 24 `<tr>`）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`stages-guide` / `custom-battle-settings-guide` / `combat-mechanics-guide` / `online-multiplayer-guide` / `tier-list-guide` / `all-characters-guide`
- 正文站内链接：7 处 / 6 个落点（`stages-guide`、`custom-battle-settings-guide` ×2、`combat-mechanics-guide`、`online-multiplayer-guide`、`tier-list-guide`、`all-characters-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 6 条 = Official 3 + Community 2 + Editorial 1）

- **Official ×3**：12-21 公告（News API 复核）、12-22 hotfix、Steam 商店 appdetails。
- **Community ×2**：'Stage Cheese' 讨论帖（0/563675782653991985，OP 12-10 + 回复 12-23）、社区指南 'FAST RESEARCH POINTS'（3833419930，作为「8 条社区指南均未提 Molten Pit」的取样来源）。
- **Editorial ×1**：步骤表、confirmed vs reported 表、FAQ 综合。
- **引文核对**：OP 与三条回复的 8 段引文对 12-25 抓取原件 html.unescape 后逐条命中（脚本 FOUND）；未点名玩家 ID；未编造开发者回复；「能不能关」写为 `not confirmed as of 2026-12-25`。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（2 篇 = 新页 + 既有 custom-battle-settings-guide，后者未改动） |
| 静态检查 | build-game-site.md 内嵌脚本 | ✅ exit 0（title 60 / description 155 / H1 1 / related 块状） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki`（部署脚本 0b 步） | ✅ 无模板残留 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ exit 0（33/33 static pages，`/guides/molten-pit-stage-guide` 已生成；构建产物 H1=1、H2=8、tables=4、tr=24、SVG 引用 2） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（首次 Not authorized → 自动重试成功；新部署 `https://godzillameleewiki-prr4mirp7-zhaoq0103s-projects.vercel.app`；`vercel inspect` 取不到 alias，按内容级验证补证） |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-25T21:07:11+0800","site":"godzillameleewiki","commit":"696107f2","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.195 / 64.29.17.195）+ `curl --resolve ... /guides/molten-pit-stage-guide` | ✅ HTTP 200（68,285 bytes）；`<title>` 含新标题；description 命中；H1=1；H2=8；`<tr>`=24；tables=4；SVG 引用 2；广告容器出现；正文含 `Molten Pit` |
| 线上验证（SVG） | 同上抓 `/images/godzilla-molten-pit-recovery-flow.svg` | ✅ HTTP 200，`content_type: image/svg+xml`，8,821 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，28 条 `<loc>`，含 `/guides/molten-pit-stage-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `molten-pit-stage-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；报告内无新页条目）；无结构层 ERROR |
| 广告位 | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`godzillameleewiki/content/guides/molten-pit-stage-guide.md`（新）、`godzillameleewiki/public/images/godzilla-molten-pit-recovery-flow.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-godzillameleewiki-2026-12-25.md`、`logs/seo-fix-godzillameleewiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-godzillameleewiki.md` 头部日期为脚本输出的 2026-12-25，ERROR 0 / WARN 9。
- **网络限制**：Reddit 403 不可达，无 Reddit 来源；Steam 讨论搜索页返回 Error（无 gzip），未用；讨论列表页 12-25 抓取时出现分页重置（p=2 返回第 1 页内容），改用逐帖抓取。
- **数据口径提示**：Molten Pit 为玩家确认的 stage mode（`It's legit, game calls it "Molten Pit"`），但官方公告 / 商店页均未提名 → 页内全部标 `[Community]`；「为何双方开局都在坑里」「能不能关掉」官方无说法，标 `[Unconfirmed]` 并写 `not confirmed as of 2026-12-25`；「飞行或钻地脱出」「站边打出去」「抓回来」三条脱出路线只来自 12-23 一条回复，标 `[Community]`；「扔进可破坏墙」标 `[Unconfirmed]`。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
