# QA Report — godzillameleewiki — 2027-01-01（quick）

## 执行摘要

- 模式: quick（仅新页 1 篇）
- 范围: 1 站 1 篇新增 guide（`mechagodzilla-sighting-hidden-treasure-guide.md`）+ 1 个原创 SVG
- 结果: ✅ 全部通过（🔴 阻断 0，🟡 警告 0 新增）

## 审核对象

- 文件: `godzillameleewiki/content/guides/mechagodzilla-sighting-hidden-treasure-guide.md`
- 标题: "Godzilla Melee Remastered: Mechagodzilla Sighting & Treasure"（60 字符，40–60）
- 描述: 153 字符（140–160）
- H1: 1 个（线上渲染 `<h1>` = 1）；H2 9 / H3 2（另 2 个 H3 与 1 个 H4 来自模板 Related Guides / Verification / On this page）
- 首段: 60 词（40–60，直接给答案）
- 正文: lint 口径 1,470 词（800–1,500 内，0 length WARN）；无 `P-WORDS` WARN
- 非文字元素: 原创 SVG `public/images/godzilla-mechagodzilla-sighting-challenge-flow.svg`（1200×760，英文，`<title>`/`<desc>`，xmllint 通过，8,726 bytes，0 CJK，Chrome headless getBBox 量测 55 个 text 无溢出 / 无贴边）+ 2 张数据表（表 1「Reported condition」头+5 数据行；表 2「Confirmed vs. Reported」头+7 数据行；合计 14 个 `<tr>`）
- `related`: 块状数组 6 个 slug，均已确认存在（sightings-guide / achievements-guide / adventure-challenge-guide / december-21-update-patch-notes / military-tanks-freeze-guide / all-characters-guide）
- `sources`: Official ×3、Community ×6、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）

## Phase 2 — 内容审查

### 2.1 虚构检测

逐项核对新页面用到的引文与事实，均可在 2027-01-01 抓取的 Steam 讨论页 / 成就页 / 商店 appdetails / Steam News API 原文中找到：

| 断言 | 判定 | 依据 |
|---|---|---|
| 11-17 帖「Mechagodzilla's Adventure challenge mode not awarding its sighting」（Bug Reporting，8 回复） | ✅ 逐字命中 | `discussions/1/563673880625963626/`（Posted 17 Nov 7:06pm PST；回复 11-18 PST） |
| 回复「when you get to the Kiryu fight you need to beat him with more than 50% of your health still intact」「I believe you also need to beat Orga with more than 50% of your health remaining」「both King Ghidorah and Mecha-King Ghidorah」 | ✅ 逐字命中 | 同上 首个回复（11-18 2:47pm PST） |
| 「to the absolute best of my ability」「Ok, so its not bugged, just not explained what you actually have to do.」「Alright, it worked!… I now have 100% completion」 | ✅ 逐字命中 | 同上 OP 与 later replies |
| 「green repair kits is essential for this round」「random if the UFO spawns the repair kit or a different powerup」「avoid causing too much destruction on the city so that the military does not focus on you」「I do recommend switching the AI to easy」 | ✅ 逐字命中 | 同上 同一回复 |
| 11-23 帖「Sightings Help」（General，7 回复）回复「you need to finish every match starting from Kiryu with a minimum of 50% health. Otherwise, it will just end but you haven't actually beaten the challenge and all its stages」 | ✅ 逐字命中 | `discussions/0/563674159937652836/` 首个回复（11-23 PST） |
| 12-30 帖「"Hidden Treasure" achievement」（General，3 回复）：「you have to actually finish the match with Kiryu at 50% health or higher, so focus on the repair powerups」 | ✅ 逐字命中 | `discussions/0/415058738460157887/` 首个回复 + 第 3 条「Alright, I've got all the sightings now—thanks for that.」 |
| 「Locate a hidden gallery token」/「Hidden Treasure」/「Pipeworks Connoisseur」/「Pipeworks Superfan」/「Collect 20 gallery items」/「Collect 40 gallery items」/ 14.2 % / 0.7 % / 0.5 % / 70.1 % | ✅ 官方原文 | `steamcommunity.com/achievements/4251460`（同 `GetGlobalAchievementPercentagesForApp` API 2026-12-31） |
| 「Also includes additional single-player campaigns for each kaiju」「Gallery items to unlock.」 | ✅ 官方原文 | store appdetails（cc=us, l=english, 2026-12-31 直抓） |
| 「Updated descriptions for game modes and sightings, to help guide unlocks」「Made certain that throwable buildings don't fail to drop collectible objects.」 | ✅ 官方原文 | Steam News API 12-21 公告 `gid 1852363463748856`（2026-12-31 拉取） |
| 11-05 帖「How to get hidden Treasure achievement?」（5 回复）：red-and-white coin / stone towers (NOT the ones surrounding the lava pit) | ✅ 逐字命中 | `discussions/0/563672718158980853/` 首个回复 |
| 11-05 帖「Gallery Coins」：「unlocked not from gallery tokens, but from finishing the challenge mode version of Adventure for each Monster」「two so far」 | ✅ 逐字命中 | `discussions/0/563672718158985791/` 第 1 / 第 2 条回复 |
| 11-16 帖「Need help finding a specific sighting」（32 posts）「Its not like the game keeps track of that for me, I have to remember them all by myself」「Osaka Industrial with Godzilla and Tokyo Complete with Godzilla」 | ✅ 逐字命中 | `discussions/0/563673525951870555/` |

正文双引号片段 29 段，逐条在本地抓取语料中匹配：全部命中（3 段原为「名称 — 描述」拼接，已改成「名称（描述）」写法，描述本身逐字来自成就页；重跑匹配 0 MISSING）。无编造的角色 / 武器 / 数值；所有 50% 条件写成 player-reported，未写成官方确认。

### 2.2 模板残留

- `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0
- 新 md / SVG 0 CJK 字符；无 TODO/FIXME/lorem/TBD；无 Hugo shortcode；未引用他站游戏名或域名
- `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，`全部通过 ✅`

### 2.3 内部一致性

- 与 `sightings-guide`（Gallery Coins 来源 / Gallery 无 tracker）一致：本页把「Challenge 奖励」与「建筑掉落 Coin」分列，不重复其 Coin 流程，只回链
- 与 `achievements-guide`（Hidden Treasure / Pipeworks 成就段）一致：同样引用成就页描述，未新增矛盾数值
- 与 `adventure-challenge-guide`（Mechagodzilla 行「Beat Kiryu and Orga at >50% health; then King Ghidorah + Mecha-King Ghidorah」）一致，同源（11-17 帖）
- 与 `december-21-update-patch-notes`（「Updated descriptions for game modes and sightings」）一致
- 未写「已修复」；「no official page describes the challenge condition」基于 Steam store + 12-21 公告 + 成就页三处检查，并写明检查日期 2026-12-31

### 2.4 诚实标注

- 50% 条件全部标 `[Community]`（player-reported, poster-confirmed），并单列 Confirmed vs. Reported 表
- 「A Challenge sighting can also spawn as a stage coin」→ Unconfirmed（11-16 帖未解决）
- 「the exact boundary (50% exactly, or strictly above) is not confirmed」→ 文中明确写
- 所有 Steam 全球解锁率写日期（Steam global, checked December 31, 2026）
- 未点名任何玩家 ID；未编造开发者回复（本页未引用任何开发者回复）

### 2.5 写作规格

| 项 | 值 | 判定 |
|---|---|---|
| title | 60 字符（40–60） | ✅ |
| description | 153 字符（140–160） | ✅ |
| H1 | md `#` ×1；渲染 `<h1>` ×1 | ✅ |
| H2 / H3 | 9 / 2（无跳级） | ✅ |
| 首段 | 60 词 | ✅ |
| 正文词数 | 1,470（lint 口径） | ✅ |
| 表格 | 2 张（5 + 7 数据行，共 14 `<tr>`） | ✅ |
| 非文字元素 | 原创 SVG + 2 表 | ✅ |
| 内链 | 6 条 / 5 个落点（sightings×2, achievements, adventure-challenge, december-21, military-tanks） | ✅ |
| related | 6 个存在 slug，块状数组 | ✅ |
| 批量痕迹 | 单篇新稿，非模板复制 | ✅ |

## 检查结果

| 检查 | 结果 |
|---|---|
| `node scripts/lint-guides.mjs godzillameleewiki --changed` | exit 0，0 ERROR / 0 WARN |
| `node scripts/check-site-residue.mjs godzillameleewiki` | exit 0，无模板残留 |
| `node scripts/seo-check.mjs --site godzillameleewiki`（本地） | exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| `cd godzillameleewiki && pnpm build` | exit 0，41 静态页，含 `/guides/mechagodzilla-sighting-hidden-treasure-guide`；sitemap 36 `<loc>` 含新 slug |
| `node scripts/check-ad-slots.mjs godzillameleewiki`（本地） | exit 0 |

## 结论

**PASS**（无 ERROR、无虚构、无模板残留、无 CJK）。待部署后复跑 `seo-check --live` / `check-ad-slots --live` 与线上 200 / H1 / canonical / sitemap 验证。
