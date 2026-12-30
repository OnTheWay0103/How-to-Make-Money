# 扩充记录 — sephiriawiki（2026-12-31 04:00 轮）

> 任务编号：expand-sephiriawiki-2026-12-31-0400
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `anvil-weapon-upgrade-guide`）
> 准入：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1253 状态=加码`）

## 1. 所选问题

**「Sephiria 的 Anvil（铁砧）武器升级到底怎么算：一轮能不能跳过、一共几次升级、后面还会不会再给、Hard Mode 下房间怎么变、能不能先在训练场试」**

- 玩家侧（Steam 讨论区搜索 `anvil` 共 81 条命中；逐帖抓取 8 个主题帖全文，2026-12-31 抓取）：
  - `If I skip anvil, will I still get 2 later in the run or I am missing that anvil forever?`（2026-10-27，2 回复）—— OP: "I was wondering if I can skip early anvil and find it later and still get 2 total?"；回复 "you can freely skip the anvil, though ... you should have at least 2 floors left at the very least, so that you can get both upgrades" 与 "Yes, you'll get offered 1 anvil per chapter until you fully upgrade your weapon"。
  - `Why shouldn't anvil be on every path?`（2026-11-29，3 回复）—— "When there's an anvil available as one of the paths, it's staggeringly rare that you're not going to want to take it."；"The second anvil spawns with enemies, and while I know anvils continue to spawn if you don't take them..."；另一位玩家描述章节 3/4 之后楼层结构变化。
  - `forge rooms feel weird`（2025-10-11，24 回复）—— 玩家把 anvil 房间叫 forge；"every run is kinda forced to go into forges"；回复 "Probably to balance them. Weapon upgrades are huge power spikes."；另有关于 Hard Mode 下 forge 房间是单间（"all forge rooms are single rooms ... as a mercy for the player"）的说明。
  - `Anvil: Training Grounds`（2026-04-30，4 回复）/ `Anvil In Starting Area`（2026-08-04，3 回复）—— 玩家问能否在训练场试武器升级，回复指向 Comprehensive Training Grounds。
  - `Why change the look when upgrading the weapon?`（2026-05-25，0 回复）—— OP 描述第二次升级后武器外观完全变成下一把。
- 官方侧：Steam News API 50 条全量（2026-12-04 → 2025-10-01）+ 更早 75 条抓取（2024-06-10 → 2025-12-31）中 grep `anvil|forge` 命中 6 条（0.10.5 两条、0.12.0 一条、0.7.6 一条、0.1.x 两条）；0.11.5 / 1.0.31 的 Comprehensive Training Grounds 与 `Tier 2 upgrade` 用语；Steam 商店页（"each with over 50 unique upgrades to unlock"）。
- 与站内共存：`weapons-guide.md`（讲 6 类武器与升级树，未讲 anvil 机制）；`chapter-guide.md` 仅一行 "A weapon upgraded at the Anvil if one is available"；`builds-guide.md` 提到 "the 2nd anvil" 与 "Anvil DPS" 但无专门小节；全站 grep `anvil` 仅 3 篇（chapter/coop-freeze/builds），**没有任何一页讲「能不能跳过 / 每章一次 / 一轮两次 / 后面还给不给 / Hard Mode 房间 / 训练场试升级」**。
- 搜索侧（`keyword-results/sephiria-gsc-gaps.md`）：本轮新词报告 0 条候选，无冲突意图；`keyword-results/sephiriawiki-expand-9-11.md` 曾提到中文攻略里的「铁砧（Anvil）」词，但无英文 anvil 专页。
- 素材数：6 条官方 + 6 条社区 + 1 条编辑 = 13 条来源（≥2 独立来源、≥1 官方）。

**同轮其它候选的取舍（未写，留作后续轮）**：
- `I keep getting "cannot open during combat" when blocking/attacking?`（2026-12-26）—— `controls-settings-guide` / `controller-casting-keybind-fix-guide` 已覆盖方向。
- `Controller doesn't work on Mac` —— `mac-controller-not-working-guide`（12-24 轮）已覆盖。
- `Got stuck in the border of a bookcase` / `Stuck On the Table` / `Getting stuck on objects` —— `stuck-soft-lock-recovery-guide` 已覆盖。
- `What exactly is the Frost Relic?`（2026-11-14）—— 单帖物品讨论，证据不足以成页。
- `Flourish Staff: Solar Blade DPS nearly halves above ~150% attack speed` —— 单武器数值帖（12-30 轮已列）。
- `Defeated Hard Mode 50, now what?` / `local co-op` / `Loosening timing windows on multiplayer` —— 已有页面覆盖（hard-mode-guide / coop-guide / coop-lag-ping-hit-timing-guide）。
- `AI Disclosure`、`Mid Run Save a thing?` —— 前期轮已覆盖（skip-cutscene-dialogue-guide / mid-run-save-guide）。

## 2. 新页

- 文件：`sephiriawiki/content/guides/anvil-weapon-upgrade-guide.md`
- title（56 字符）：`Sephiria Anvil Guide: Skip It? How Many Weapon Upgrades?`
- description（151 字符）：`Sephiria Anvil guide: how many weapon upgrades a run gives, what happens if you skip an anvil, whether it comes back later, and where to test upgrades.`
- 字数（lint 口径）：约 1,540；首段 54 词（40–60）
- H1：1；H2 8 / H3 2（FAQ 5 问）
- 非文字元素：原创 SVG `public/images/anvil-weapon-upgrade-guide-flow.svg`（900×620，英文，`<title>`/`<desc>`，xmllint OK，5,795 bytes，0 CJK）+ 2 张数据表（「The short answer」表头 1 + 5 数据行；「Patch notes that mention the anvil」表头 1 + 6 数据行；渲染 `<tr>` 13）
- related（块状数组 5 个，均存在）：`weapons-guide` / `builds-guide` / `chapter-guide` / `farming-guide` / `beginner-guide`
- 正文站内链接 4 个落点共 5 条：`weapons-guide`（2 次）、`builds-guide`、`chapter-guide`、`farming-guide`
- 未改任何既有页

## 3. 来源（frontmatter `sources` 13 条 = Official 6 + Community 6 + Editorial 1）

| 层级 | 标题 | URL | 日期 |
|---|---|---|---|
| Official | Steam Store page — Sephiria | https://store.steampowered.com/app/2436940/Sephiria/ | 12-31 访问 |
| Official | 0.10.5 Update — the Anvil event in Chapter 4 | https://steamcommunity.com/ogg/2436940/announcements/detail/500593045099514291 | 2025-12-31 发布；12-31 读（News API gid 1819386365115992） |
| Official | 0.12.0 Update — Anvil blocked by a weapon bug | https://steamcommunity.com/ogg/2436940/announcements/detail/672869045073084451 | 2026-05-13 发布；12-31 读（gid 1832700592786134） |
| Official | 0.11.5 Update: Training Grounds | https://store.steampowered.com/news/app/2436940/view/1828894815560280 | 2026-04-03；12-31 读（gid 1828894815560280） |
| Official | 1.0.31 Update — Comprehensive Training Grounds tutorial | https://store.steampowered.com/news/app/2436940/view/1843481262692576 | 2026-09-10；12-31 读（gid 1843481262692576） |
| Official | 1.1.5 Update — current build | https://store.steampowered.com/news/app/2436940/view/1851095567577006 | 2026-12-04；12-31 读（gid 1851095567577006） |
| Community | Steam discussion — `If I skip anvil, will I still get 2 later...` | https://steamcommunity.com/app/2436940/discussions/0/567049339876469456/ | OP 2026-10-27；12-31 抓取 |
| Community | Steam discussion — `Why shouldn't anvil be on every path?` | https://steamcommunity.com/app/2436940/discussions/0/562548881469161433/ | OP 2026-11-29；回复至 11-30；12-31 抓取 |
| Community | Steam discussion — `forge rooms feel weird` | https://steamcommunity.com/app/2436940/discussions/0/599665891568120886/ | OP 2025-10-11；回复至 10-22；12-31 抓取 |
| Community | Steam discussion — `Anvil: Training Grounds` | https://steamcommunity.com/app/2436940/discussions/0/839500962846625404/ | OP 2026-04-30；12-31 抓取 |
| Community | Steam discussion — `Anvil In Starting Area` | https://steamcommunity.com/app/2436940/discussions/0/588434161796125468/ | OP 2026-08-04；12-31 抓取 |
| Community | Steam discussion — `Why change the look when upgrading the weapon?` | https://steamcommunity.com/app/2436940/discussions/0/832747989827079168/ | OP 2026-05-25；12-31 抓取 |
| Editorial | Anvil flow chart and the skip/keep table | https://sephiriawiki.vercel.app/guides/anvil-weapon-upgrade-guide | 12-31 |

引文逐条对 12-31 抓取的 8 个主题帖 HTML（comments_raw JSON + 页面文本）、News API JSON（50 + 75 条）、appdetails JSON 与 store page HTML 归一化后比对，正文 21 段引号内文本全部命中（0 miss）。`forge rooms feel weird` 中 Hard Mode 单间那条来自 `comments_raw` JSON（帖子正文里的时间线回复），已核对逐字命中。官方公告 `0.10.5` / `0.12.0` 的 `steamcommunity.com/ogg/...` 链接由 News API 给的 feed URL 302 跳转得到的真实公告地址；`0.11.5` / `1.0.31` / `1.1.5` 用 `store.steampowered.com/news/app/2436940/view/<gid>`。

## 4. 验证结果

| 项 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify sephiriawiki` | ✅ exit 0（PV30=1253，状态=加码） |
| lint | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0（3 篇本次改动，全部通过，0 ERROR / 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ exit 0（无模板残留） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0（68/68 静态页，含 `/guides/anvil-weapon-upgrade-guide`） |
| 本地渲染 | 检查 `.next/server/app/guides/anvil-weapon-upgrade-guide.html` | H1=1 / H2=9 / H3=2 / table=2 / tr=13 / SVG 引用 2 / `container-` 2 / title、desc、canonical 正确 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki` | ✅ exit 0（`sephiriawiki-hey6klolf-zhaoq0103s-projects.vercel.app`，dpl_47UtixE4fDAtEm5Z2vBk8nKSQCJd，Ready）；脚本内 `vercel inspect` 取不到 alias（「未知」）→ 手工 `vercel inspect sephiriawiki.vercel.app` 确认 alias 已指向本次部署；`logs/deploy-log.jsonl` 写入一行（04:11:45，`status:"ok"`） |
| 线上验证（页面） | `curl --resolve sephiriawiki.vercel.app:443:216.198.79.195 … /guides/anvil-weapon-upgrade-guide` | ✅ HTTP 200（77,786 bytes）；title = `Sephiria Anvil Guide: Skip It? How Many Weapon Upgrades? · Sephiria Wiki`；desc 151 字符；H1=1；H2=9；H3=2；table=2；tr=13；SVG 引用 2；广告容器 `container-` 2；canonical 指向自身；引文命中（`you can freely skip the anvil` / `anvils continue to spawn if you don't take them` / `Comprehensive Training Grounds`） |
| 线上验证（SVG） | `curl --resolve … /images/anvil-weapon-upgrade-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 5,795 bytes，与本地文件 `cmp` 一致 |
| sitemap / `/guides` | curl | ✅ `sitemap.xml` 63 条 `<loc>` 含 `/guides/anvil-weapon-upgrade-guide`；`/guides` 列出新页（HTTP 200） |
| seo-check（线上） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 103（均存量口径；新页 1 条 `L-TITLE-LEN` WARN：线上 `<title>` 含站点后缀 `· Sephiria Wiki` 共 72 字符，与存量指南同口径 `save-file-loading-error-recovery-guide` 75 字符、`defense-evasion-toughness-guide` 70 字符，不阻断） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0（通过 1，失败 0） |

## 5. QA（quick，仅新页）

- 虚构检测：所有游戏特有名词（Anvil / forge rooms / Comprehensive Training Grounds / Mysterious Twig / Mole Stronghold / Woodlands / Library / Sword and Shield 的 Magic Wand node / Drifting Ash / `Tier 2 upgrade` / `Mysterious Twig` / 0.10.5·0.11.5·0.12.0·1.0.31·1.1.5）均出现在 12-31 抓取的 Steam 讨论帖、News API 公告或商店页原文中；无编造。「两次升级」「每章提供一个 anvil」标为 Community 并注明无官方数值表；「Hard Mode 下是单间」标为单个玩家叙述；「0.11.5 加入 Comprehensive Training Grounds」标 Official。
- 一致性：与 `weapons-guide`（6 类武器、50+ 升级/类）、`chapter-guide`（6 章、Anvil 一行）、`builds-guide`（2nd anvil / Anvil DPS）不矛盾；新页对「一轮两次（2 total）」统一标注为社区口径；1.0.31 Magic Wand 被替换与 `weapons-guide` / `patch-1-0-31-build-changes-guide` 一致；1.1.5 是当前构建与站内其它页一致。
- 诚实标注：正文对社区数值用 `[Community]`、对单个玩家说法用 `[Community, ... single player's account]`、官方公告用 `[Official]`；明确写「No announcement read for this page gives a numeric anvil schedule」；对 2025 年的 forge 叫法注明「that is a 2025-10 observation」；对未找到来源的 respec 用「no announcement read for this page offers a reroll」。
- 模板残留：`check-site-residue` exit 0；无 CJK；无 TODO/FIXME；无 Hugo shortcode；无其它游戏名残留。
- 结论：**PASS**（无 ERROR、无虚构、无模板残留）。

## 6. 备注 / 待主 Agent 处理

- **未提交**（按任务要求由主 Agent 统一 commit）：`sephiriawiki/content/guides/anvil-weapon-upgrade-guide.md`（新）、`sephiriawiki/public/images/anvil-weapon-upgrade-guide-flow.svg`（新）、`logs/expand-sephiriawiki-2026-12-31-0400.md`（本文件）。
- 工具改动了工作区里其它文件，**未提交**：`logs/seo-fix-sephiriawiki.md`（`--report` 重写，末行 WARN 由 `artifact-evolution-guide` 换成本次新页的 `L-TITLE-LEN`）、`logs/deploy-log.jsonl`（部署脚本追加 2 行：本次 sephiriawiki + 并行 godzillameleewiki）、`logs/whois-cache.json`（缓存抖动）。另有并行任务的 `keyword-results/*`、`godzillameleewiki/*` 改动非本任务产生。
- 网络：steamcommunity.com 直连（104.83.197.9）可达；`api.steampowered.com` 的 News API count=200 本轮超时（exit 28），改用 count=50 + 一次 count=200 加 `enddate` 拿到 2024-06→2025-12 的 75 条；`steamstore-a.akamaihd.net/news/...` feed URL 是 302 到 `steamcommunity.com/ogg/2436940/announcements/detail/...`（sources 里 0.10.5 / 0.12.0 用跳转后的真实地址）；Reddit 本轮未尝试（前轮 403）。
- 本轮抓取原件在 `/tmp/seph-20261231/`（仓库外临时目录，未删）。
- 未触碰：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页；未 git commit / push。
