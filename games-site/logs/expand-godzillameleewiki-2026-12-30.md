# 扩充记录 — godzillameleewiki（2026-12-30，晚间轮）

> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页；站点 25 → 26 篇）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1549 状态=加码`（exit 0）

## 1. 选题依据

2026-12-30 抓取：Steam 讨论区 General 第 1–3 页（30 帖）、Bug Reporting 第 1–2 页（30 帖）+ 多组搜索词（`reset` / `save` / `lost` / `wiped` / `rumor` / `projct` / `unlock bug` 等）；Steam News API（9 条，最新为 12-21 大更新 + 12-22 hotfix，无更新）；Steam 商店 appdetails（12-30 直抓成功，cc=us, l=english）；英文最新评测 10 条 + 最有帮助 10 条 + 搞笑 10 条。Reddit 不可达 → 无 Reddit 来源。

**所选问题：**「**Rumor / Research Project 进度被重置或清空**（通关完成 Rumor 后项目被移除、Rumor 重启；12-21 更新后被玩家点名重置了 Showa Mechagodzilla 进度）」—— 证据强度：
- **官方（Official）**：12-21 公告有 Rumor 相关改动（`Completion requirements for several rumors reduced.`、`Character unlock requirements list now scrolls.`、`Fixed save corruption issue from low-power modes.`），但**没有**任何一条提到 rumor/project 重置或修复；12-22 hotfix 只有一行（方向键重绑）；11/4 hotfix 修的是「存档损坏导致 roster 全锁」。Steam News API 12-30 无更晚公告。
- **社区（Community）**：
  1. 11-19 Bug Reporting「Two bugs」：`Rumors even on completion and the new project active will reset and remove the project and restart the rumor.`；11-21 回复 `Make it three even after unlocking some the unlocks don’t show`；11-23 开发者 carfries 回复问平台 `Hi there, can you confirm which platforms/devices you have played yourself an encountered the rumor bug?` —— 此帖在站内 25 篇中**零引用**。
  2. 12-21 General「What do you guys think of the new balancing update?」12-23 回复：`It reset my progress on Showa MG and honestly that killed my interest in continuing to grind the tedious crap they make you do to unlock characters.`（站内仅在 `gigan-megalon-1v1-rumor-guide` 里一句带过，无专页）。
  3. 11-04 General「Charecters Locked & Progress Wiped since Hotfix」（与 11/4 hotfix 同日，`yes same` 回复）—— 作为对照/早期报告。
  4. 11-05 General「100% save」——玩家给出 PC 存档路径 `Users\xxxxx\AppData\Local\GZPro\Saved\SaveGames\76561199262666702` 与「先备份」建议。
  5. 12-21 Bug Reporting「Rebindable Keys Don't Work」—— 开发者 carfries 12-23 回复 `We have pushed a hotfix live that should resolve this.`（对照：同属更新后问题但**没有** rumor reset 的同类 hotfix）。
- **为什么选它**：具体（G-Force Lab 的 Rumor→Project 链路、Showa MG）、**未被覆盖**（站内 grep `reset` / `wiped` / `Rumors even` / 该帖 URL 全部无专页）、有开发者回复（11-23 carfries 问平台）、与 12-29 两篇（`rage-attack-locked-guide`、`megalon-adventure-challenge-guide`）和 12-30 0400 轮（`anguirus-sonic-roar-melee-exploit-guide`）主题不重复。
- **剔除的其它候选**（均未写）：
  - 「Mecha Kiryu Bug」（12-28）—— `rage-attack-locked-guide` 已引。
  - 「holy crap this game dropped like a fly…」（12-08，16 回复）—— `online-multiplayer-guide` 已引同一帖。
  - 「Remove Rodan」（12-29，1 回复）—— 单帖吐槽，无官方细节。
  - 「Kiryu Needs To Be Buffed」（12-26，1 回复）—— 单帖。
  - 「Megalon vs Mecha-King Ghidorah is still busted」（12-27）—— `megalon-adventure-challenge-guide` 已引。
  - 「Please add online player-vs-CPU!」（12-27）—— 功能请求，非bug。
  - 「Two bugs」里的 Rodan 叫声 bug 部分 —— 单帖、与主题无关，未单写。
  - 「Can´t block」（11-09，西班牙键盘布局）—— `controller-rebinding-guide` 已有非英语键盘布局段落。
  - 「Why are character unlocks so grindy?」（11-05）—— 吐槽向，`unlock-all-monsters-guide` 已覆盖解锁机制。
  - 「It was easier to unlock the monsters in the OG」（12-20）—— `december-21-update-patch-notes` 已引。

**查重**（站内 25 篇 grep `reset` / `wiped` / `rumor.*bug` / `progress`）：
- `gigan-megalon-1v1-rumor-guide` 第 142 行一句提到 12-23 的 Showa MG 进度重置（引 12-21 帖子）；`december-21-update-patch-notes` 引了 12-20「OG 更容易解锁」与 12-21 帖子原文；**没有**任何页讲 11-19「Two bugs」的 rumor reset、没有讲 G-Force Lab 进度被清后怎么办、没有讲 12-21 的 Rumor 改动与"看起来像重置"的区别。新页回链 6 个相关页（全部存在）。

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/rumor-progress-reset-guide.md`
- title（59 字符）：`Godzilla Melee Remastered: Rumor Reset & Progress Wiped Bug`
- description（152 字符）：`Rumor progress wiped or reset on Showa Mechagodzilla after the December 21 update? What Steam players report, what the patch fixed, and what to do next.`
- 字数：lint 口径 **1,563 词**（正文非表格约 1,185 词 + 3 张表 22 行 `<tr>` 的词；与上轮 1,347 同类，lint 0 WARN）；首段 **48 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 11 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-rumor-progress-reset-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，10.6KB，Chrome headless 渲染目检无溢出）+ 3 张结构化数据表（12-21 改动对照 6 行、症状→排查 6 行、Confirmed vs Reported 7 行，均 ≥5 行）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，5 个均存在）：`unlock-all-monsters-guide` / `gigan-megalon-1v1-rumor-guide` / `december-21-update-patch-notes` / `achievements-guide` / `rage-attack-locked-guide`
- 正文站内链接（均存在）：`unlock-all-monsters-guide`、`stages-guide`、`rage-attack-locked-guide`、`achievements-guide`、`gigan-megalon-1v1-rumor-guide`、`december-21-update-patch-notes`
- 未改任何既有页

## 3. 来源清单（frontmatter `sources` 10 条 = Official 4 + Community 5 + Editorial 1）

- **Official ×4**：12-21「First Major Update」公告（12-30 News API 复核）；12-22 hotfix（12-30 复核）；11/4 hotfix（12-30 复核）；Steam 商店 appdetails（12-30 直抓）。
- **Community ×5**：「Two bugs」（1/563673880626192655，11-19；11-21 回复；11-23 carfries 回复）；「What do you guys think of the new balancing update?」（0/415058161127441508，12-21，12-23 回复）；「Charecters Locked & Progress Wiped since Hotfix」（0/563672611395051573，11-04）；「100% save」（0/563672718158893123，11-05）；「Rebindable Keys Don't Work」（1/415058161127412749，12-21，12-23 carfries 回复）。
- **Editorial ×1**：症状→排查表、流程图、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（30+ 讨论帖 html、news.json、appdetails.json）`html.unescape` 后逐条检索，正文与 sources 的引文全部 FOUND（包括 `Rumors even on completion…`、`Make it three…`、`Hi there, can you confirm which platforms/devices…`、`It reset my progress on Showa MG…`、`yes same`、存档路径、12-21 各条 patch note、`Fixes an issue where the character roster can become fully locked out…`、`Fixed an issue with rebinding controls for arrow keys`、`We have pushed a hotfix live that should resolve this.`）。未点名玩家 ID；未编造开发者回复。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1549 状态=加码` |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（2 篇：新页 + 今日另一文件均通过） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 build | `cd godzillameleewiki && pnpm build` | ✅ exit 0，`/guides/rumor-progress-reset-guide` 生成；`.next/server/app/guides/rumor-progress-reset-guide.html` h1=1、h2=11、table=3、tr=22、SVG 引用 2、canonical 指向自身、sitemap 含该 slug |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（lint / residue / seo-check 本地门禁 0 ERROR；`vercel inspect` 3 次取不到 alias → 按内容级验证补证，与上一轮 0400 相同）；新部署 `https://godzillameleewiki-mx3socwut-zhaoq0103s-projects.vercel.app`；`✅ 部署完成: https://godzillameleewiki.vercel.app/ (HTTP 200, alias → 未知)`；`✓ godzillameleewiki 已在 dashboard 注册` |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-30T21:14:30+0800","site":"godzillameleewiki","commit":"9c5388f9","status":"ok","url":"https://godzillameleewiki.vercel.app"}`（commit 字段是部署时 HEAD，本轮未 commit） |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（`64.29.17.3` / `216.198.79.3`）+ `curl --resolve … /guides/rumor-progress-reset-guide` | ✅ HTTP 200（80,473 bytes，双 IP 均验证）；`<title>` 含新标题；description 152 字符命中；H1=1；H2=11；table=3；`<tr>`=22；SVG 引用 2；广告容器 2（`container-`）；canonical 指向自身；正文含 `reset and remove the project` 与 `confirm which platforms` |
| 线上验证（SVG） | 同上抓 `/images/godzilla-rumor-progress-reset-flow.svg` | ✅ HTTP 200，`image/svg+xml`，10,664 bytes |
| 线上验证（列表） | 同上抓 `/guides` | ✅ HTTP 200，索引 JSON-LD 含 `/guides/rumor-progress-reset-guide`（position 2） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，6,112 bytes，34 条 `<loc>`（33 + 1），含 `/guides/rumor-progress-reset-guide` |
| 线上 SEO | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，**ERROR 0 / WARN 9**（均为既有页静态 canonical / 既有 title-desc 长度，规范化与长度按 10-29 决定暂不处理） |
| 线上广告位 | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ `共 1 站，通过 1，失败 0`，exit 0 |
| QA quick | 见下 | ✅ 通过 |

## 5. QA quick 结果（新页 `rumor-progress-reset-guide`）

- 虚构检测：页内所有游戏特有名词（G-Force Lab、Rumor/Project、Showa MG/Mecha、Tournament Mode、Beyond the Boundary、New City、Alien Investigations、Atari Club Discord）均在官方 12-21 公告 / 商店页 / 社区帖中出现；未声称官方修复了未修复的内容（明确写「as of December 30, 2026, none is listed」）；未编造开发者回复（只引 11-23 carfries 「confirm which platforms/devices…」原文）。
- 模板残留：新页新 SVG 无其他游戏名残留（grep 0 命中）。
- 内部一致性：与 `unlock-all-monsters-guide`（Rumor→Project 链路、Tournament 关研究）、`stages-guide`（Beyond the Boundary 1v1 不算）、`december-21-update-patch-notes`（12-21 改动原文）一致；「Tournament Mode opens roster locally without touching research」与 `unlock-all-monsters-guide` 第 106–108 行一致。
- 诚实标注：页内所有 [Community] / [Official] / [Unconfirmed] 标签齐全；「Two bugs」为单帖 + 1 回复 + 开发者问平台，页内直说「player-reported, not officially confirmed」；「external mod site」标注为非官方、未核实。
- 结论：PASS（无 P0/P1）。

## 6. 备注

- 本轮未 git commit（由 Coordinator 统一提交）；未改 `logs/expand-daily.json`；未动其他站的源文件（`logs/deploy-log.jsonl`、`logs/seo-fix-godzillameleewiki.md` 为脚本自动写入）。
- 下一轮候选（今日已看到但未写）：`holy crap this game dropped like a fly…`（已引）、`Remove Rodan`（单帖）、`Kiryu Needs To Be Buffed`（单帖）；「Two bugs」里 Rodan 叫声 bug 待更多来源。
