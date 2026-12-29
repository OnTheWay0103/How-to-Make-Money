# 扩充记录 — godzillameleewiki（2026-12-29 21:00 轮）

> 任务编号：EXPAND-2026-12-29-2100-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1511 状态=加码`（exit 0）

## 1. 选题依据

2026-12-29 21:00 抓取：Steam 讨论区 General 第 1 页 15 帖（新帖：12-28「Mecha Kiryu Bug」1 回复、12-28「Why nerf Destroyah and Mecha king-Ghidorah?」29 回复、12-28「holy crap this game dropped like a fly....」15 回复、12-28「Is it enjoyable PvP against strangers?」13 回复）；Bug Reporting 第 1 页；关键词搜索（`rage attack` / `rage mode` / `ability not working` / `kiryu ultimate` / `kiryu roar` / `level` / `unlock rage`）补抓 11 月初「rage attack 不生效」一类帖：11-03「Rage attacks won't go off」10 回复（含开发者 carfries 回复、OP 最后确认是等级解锁）、11-04「Why don't rage attacks work?」11 回复、11-04「Rage attack not working on certain characters」4 回复、11-03「Rage Attack Issues」3 回复、11-05「Rage sometimes not work?」1 回复、11-05「Rage 50/50」1 回复 + 11-17「Any way to rebind the controls?」2 回复（Mechagodzilla 一直 taunt 而非 Rage → 回复说单人升级系统）；Steam News API（10 条，最新仍为 12-21 大更新 + 12-22 hotfix）；Steam 商店 appdetails（12-29 直抓成功）；Steam 英文评测页（mostrecent 10 条 + negative 10 条，均未发现 Rage 解锁相关新抱怨）；12-03「do xp levels carry over into multiplayer?」1 回复（多人用 lvl 10 怪物）。Reddit 仍 403 不可达 → 无 Reddit 来源。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Rage attacks won't go off」（General，10 回复，11-03） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672356459290051/ | 11-03 发帖（10 回复到 11-03）；12-29 抓取 | OP：`I am having trouble with the rage attacks, I'm doing the input it is telling me (xbox controller A+B) but the monsters just roar, i went into practice mode and it worked everytime there`；回复 `rage is locked be hind level it seems`、`If you're doing adventure/destruction/survival mode, it's because you haven't unlocked Rage on the character yet! Check the levels tab. For example, on Godzilla, rage unlocks at level 2, 5 for mecha, etc.`；开发者 carfries 问平台与是否全程如此；OP 最后确认 `there are rage attack unlock levels but they say something like " +150 health, rage attack unlocked" ... it also says when you're picking your monster or not if the rage attack is unlocked so it looks like it is just tied to a level after all :)`；另一回复 `NGL locking basic supers behand lvls is dumb` |
| Steam 讨论 — 「Why don't rage attacks work?」（General，11 回复，11-04 到 11-08） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672611395050682/ | 11-04 发帖；12-29 抓取 | OP `sometimes it does sometimes it doesn't. are you suppose to hold or press A and B?`；回复 `rage attack needs to be unlocked at specific levels for each monster. Both Godzilla's get theirs at lvl 2 for example, so check the adventure select screen.`、`And in custom mode, they're unlocked by default.`、`In Single player mode you have to unlock the rage attack. You'll see on Kaiju select an option of "Levels" at the bottom of the screen.`、`This is only for Single player mode so Custom Mode and Online don't require leveling.`、`When you're in single-player monster select, it should say "Rage attack" and then either "Locked" or "Unlocked" in big text off to the left of all the stats. I think most monsters unlock it at level 4 or 5.`、`Ah yeah I see now. That must be why with some monsters only a taunt/roar comes out.`、`Yes, a tap is enough to activate the rage ability.` |
| Steam 讨论 — 「Rage attack not working on certain characters」（Bug Reporting，4 回复，11-04 到 11-27） | Community | https://steamcommunity.com/app/4251460/discussions/1/563672611395087535/ | 11-04 发帖；12-29 抓取 | OP `for some reason gigan anguirus and megalon have no rage attack in adventure mode for me, they just roar when they have the rage powerup`；开发者 carfries 链接 11-03 帖；回复 `It's probably because the rage attack is locked. You need to hit the requirement level to use the Rage attack.`；OP 26 日 `yeah that was it, saw the popup as well, thanks`；11-27 回复 `locking rage attacks to a level up system isn't the most intuitive idea` |
| Steam 讨论 — 「Mecha Kiryu Bug」（General，1 回复，12-28 22:43 PST） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058738459868404/ | 12-28 发帖（12-28 23:47 PST 回复）；12-29 抓取 | OP：`For some reason, Kiryu's ultimate ability doesn't work in Rage mode; he just roars, and this (for now) only happens to him. Is anyone else having this problem? Or is it some kind of character limitation I've missed?`；回复 `Likely its because you haven't unlocked his rage attack yet. With the amount of people who ask this very same question, clearly making it a level based unlock was not the best idea.` |
| Steam 讨论 — 「Any way to rebind the controls?」（General，2 回复，11-17） | Community | https://steamcommunity.com/app/4251460/discussions/0/563673858906822815/ | 11-17 发帖；12-29 抓取 | OP `I can't use the rage attack for mechagodzilla as it keeps taunting instead when I have a rage. Can I rebind the controls at all?`；回复 `Oh, thats actually because of the progression system. In singleplayer, you have a leveling system, and no Kaiju starts out with their rage attack.`；OP `Got it. Thanks.` |
| Steam 讨论 — 「do xp levels carry over into multiplayer?」（General，1 回复，12-03） | Community | https://steamcommunity.com/app/4251460/discussions/0/563675149083414738/ | 12-03 发帖；12-29 抓取 | 回复 `Multiplayer automatically uses lvl 10 monsters regardless of if you've progressed that far` |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-29 News API 复核 | `Character Rage Attacks are now unblockable.`；`Character levels are now displayed more consistently in menus.`；**未提**解锁等级表或 Rage 解锁条件改动 |
| Steam 商店 appdetails | Official | https://store.steampowered.com/app/4251460/ | 12-29 直抓（cc=us, l=english） | `special Rage Mode strikes`；`12 Kaiju`、`8 locations`、`improved unlock system`；**未提**角色等级与 Rage 解锁 |
| Steam 讨论 — 「holy crap this game dropped like a fly....」（15 回复，12-28） | Community | https://steamcommunity.com/app/4251460/discussions/0/563675782653703957/ | 12-08 发帖；12-29 抓取 | 在线人数/跨平台/无更新抱怨，无 Rage 内容 → 未选用 |
| Steam 讨论 — 「Is it enjoyable PvP against strangers?」（13 回复，12-28） | Community | https://steamcommunity.com/app/4251460/discussions/0/415057721650321002/ | 12-16 发帖；12-29 抓取 | 在线 PvP 体验（toxic / no sbmm / quit）→ 已有 `online-multiplayer-guide` / `online-pvp-balance-guide` 覆盖，未选用 |

**所选问题**：**「按了 Rage 却只 roar/taunt？是不是 Rage attack 被锁在角色等级后面：哪看 Locked/Unlocked、哪些模式不用解锁、解锁等级、tap 不是 hold」** —— 证据强度：
- **官方（Official）**：12-21 公告确认 `Character Rage Attacks are now unblockable.` 与 `Character levels are now displayed more consistently in menus.`（说明等级在菜单里可见，但**无**解锁等级表）；商店页提 `special Rage Mode strikes`（无等级条件）。
- **社区（Community）**：≥5 个独立线程、横跨 11-03 到 12-28：11-03 帖（10 回复，含开发者回复与 OP 最终确认）、11-04 帖（11 回复）、11-04 bug 帖（4 回复，OP 确认 + 后来回复）、11-17 帖（2 回复）、12-28 帖（1 回复，Kiryu 实例）、12-03 帖（多人用 lvl 10）。**高频**（近两个月反复出现，且 12-28 还有新帖）、**具体**、**站内无专页**。
- **剔除的其它候选**（均未写）：
  - 「Why nerf Destroyah and Mecha king-Ghidorah?」（12-28，29 回复）—— 12-21 平衡争议，已由 `online-pvp-balance-guide` / `december-21-update-patch-notes` 覆盖角色平衡角度。
  - 「holy crap this game dropped like a fly」（15 回复）—— 在线人数、跨平台缺失，与 `online-multiplayer-guide` / `faq-content`（crossplay）重叠。
  - 「Is it enjoyable PvP against strangers?」（13 回复）—— 在线 PvP 体验，已有 `online-pvp-balance-guide`。
  - 「Mecha Kiryu Bug」（12-28）—— 单帖 1 回复，本身就是 Rage 等级锁的又一实例，已并入本页。
  - 「Please add online player-vs-CPU!」「Game needs crossplay」「This Game Needs MAC compatibility!」—— 单帖 / 已有 `online-multiplayer-guide` / `faq-content` 覆盖。
  - 「character for a dlc」（13 回复）—— 社区愿望帖，无事实素材。
  - 「" Win 1 v 1 matches with Gigan"」（7 回复）—— `gigan-megalon-1v1-rumor-guide` 已有。
  - system-inventory 路径：官方商店「improved unlock system」+ 12-21「Character levels are now displayed more consistently in menus」—— 站内 `unlock-all-monsters-guide` 讲怪物解锁/ Research Points，`beginner-guide` / `controls-guide` / `combat-mechanics-guide` 讲 Rage 是 pickup，但**没有**任何页面讲「Rage attack 的等级解锁」→ 本页补此缺口。

**查重**（站内 22 篇，全站 grep `rage` / `locked` / `level` / `unlock` / `taunt` / `roar`）：
- `beginner-guide`（「If it is not working: check that you actually hold the pickup — the Rage command does nothing without it」）、`combat-mechanics-guide`（Rage 是 pickup）、`controls-guide`（Rage 输入）—— 只讲 pickup/输入，**未提**等级锁与 Locked/Unlocked 界面。
- `controller-rebinding-guide` 在第 5 条 playbook 里**一句带过**「Do not mistake a locked move for a binding problem… 'no Kaiju starts out with their rage attack'」—— 只是作为 rebind 排查的一条，未展开等级、模式差异、解锁等级、tap/hold、多线程证据。
- 新页以「raorge/taunt 症状 → 看 Locked/Unlocked → 哪些模式锁 → 解锁等级 → 其它原因 → 怎么升级解锁 → 12-21 更新 → Confirmed vs Reported → FAQ」展开，不复制原句；回链 6 个相关页。

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/rage-attack-locked-guide.md`
- title（58 字符）：`Godzilla Melee Remastered: Rage Attack Locked? Level Guide`
- description（155 字符）：`Rage attack only roars? In Godzilla Melee Remastered players say single-player level-locks each kaiju's Rage attack. Check the select screen and unlock it.`
- 字数：lint 口径字母词 **1,495**（800–1,500 内，0 length WARN）；首段 **49 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 9 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-rage-attack-locked-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，9,374 bytes，Chrome headless getBBox 文本溢出量测 0 处）+ 4 张数据表（`<table>` ×4、`<tr>` ×24）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`controls-guide` / `beginner-guide` / `combat-mechanics-guide` / `controller-rebinding-guide` / `achievements-guide` / `faq-content`
- 正文站内链接：8 处 / 8 个落点（`combat-mechanics-guide`、`beginner-guide`、`controller-rebinding-guide`、`controls-guide`、`unlock-all-monsters-guide`、`december-21-update-patch-notes`、`achievements-guide`、`faq-content`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 10 条 = Official 2 + Community 7 + Editorial 1）

- **Official ×2**：12-21 公告（12-29 News API 全量复核）；Steam 商店 appdetails（12-29 直抓，cc=us, l=english）。
- **Community ×7**：'Rage attacks won't go off'（0/563672356459290051，11-03，10 评论）；'Why don't rage attacks work?'（0/563672611395050682，11-04，11 评论）；'Rage attack not working on certain characters'（1/563672611395087535，11-04，4 评论）；'Mecha Kiryu Bug'（0/415058738459868404，12-28，1 评论）；'Any way to rebind the controls?'（0/563673858906822815，11-17，2 评论）；'do xp levels carry over into multiplayer?'（0/563675149083414738，12-03，1 评论）；'Leveling up'（0/563673245657708091，11-11，1 评论）。
- **Editorial ×1**：决策流、表格、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（7 个讨论帖 html、news.json、appdetails.json）`html.unescape` 后脚本逐条检索：正文 34 段双引文，32 处逐字命中，另 2 处为原文内嵌引号的转引形式（正文用单引号表达原文字面上的双引号，属于正常转引）；sources 40 段单引文 37 命中，3 处为标题/嵌套引号的转义差异（原文标题 `First Major Update - Patch Notes for December 21, 2026` 逐字一致，只是被正则匹配到的引号边界不同）。未点名玩家 ID；未编造开发者回复；「解锁等级」标为 `[Community] — varies`，注明「no official table」。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1511 状态=加码` |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR；新页 0 WARN（其余 WARN 为既有页存量） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 build | `cd godzillameleewiki && pnpm build` | ✅ exit 0，`/guides/rage-attack-locked-guide` 生成；`.next/server/app/guides/rage-attack-locked-guide.html` h1=1、h2=9、table=4、tr=24、SVG 引用 2、canonical 指向自身、sitemap 32 条 `<loc>` 含该 slug |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（lint / residue / seo-check 本地门禁 0 ERROR；`vercel inspect` 3 次取不到 alias → 按内容级验证补证）；新部署 `https://godzillameleewiki-mc6dxgjoo-zhaoq0103s-projects.vercel.app`（首部署 `godzillameleewiki-hzl8q5j73` 后补了 "Leveling up" 来源并二次部署 `godzillameleewiki-mc6dxgjoo`） |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-29T21:14:11+0800","site":"godzillameleewiki","commit":"f96e7689","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（`64.29.17.131` / `216.198.79.131`）+ `curl --resolve ... /guides/rage-attack-locked-guide` | ✅ HTTP 200（81,954 bytes，双 IP 均验证）；`<title>` 含新标题（`Godzilla Melee Remastered: Rage Attack Locked? Level Guide · Godzilla: Destroy All Monsters Melee Remastered Wiki`）；description 命中；H1=1；H2=9；table=4；`<tr>`=24；SVG 引用 2；广告容器出现（`id="container-4aaf2e9fda99e4e5698f137acdc1702f"`）；canonical 指向自身；正文含 `now unblockable` |
| 线上验证（SVG） | 同上抓 `/images/godzilla-rage-attack-locked-flow.svg` | ✅ HTTP 200，`image/svg+xml`，9,374 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，5,707 bytes，32 条 `<loc>`（31 + 1），含 `/guides/rage-attack-locked-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `rage-attack-locked-guide` 1 次 |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量：S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×3、L-DESC-LEN×1；`rage-attack-locked` 相关 0 条）；无结构层 ERROR；报告头日期 2026-12-29 |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| SVG 文本溢出量测 | Chrome headless `getBBox` 逐 text 量测 | ✅ 54 个 text 均在画布内，各容器 0 溢出（首测 2 处 1px 竖向溢出，已把两个分支框高度 150→160 修正） |
| 引文核对 | 本地原件逐条检索 | ✅ 正文 34 / sources 40（详见 §3） |

## 5. 备注 / 需主 Agent 或人工处理

- 本轮**已**按指令 git add + commit 指定文件（见 commit message）：`godzillameleewiki/content/guides/rage-attack-locked-guide.md`（新）、`godzillameleewiki/public/images/godzilla-rage-attack-locked-flow.svg`（新）、`logs/expand-godzillameleewiki-2026-12-29-2100.md`（本文件）、`logs/qa-report-godzillameleewiki-2100.md`（QA 报告）、`logs/seo-fix-godzillameleewiki.md`（脚本 `--report` 覆盖生成）。**未 push**（主 Agent 统一 push）。
- **未触碰**：`logs/expand-daily.json`、其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未改 `logs/ledger-sync-log.jsonl` 或 daily-scan 文件。
- **网络限制**：Reddit 403 未取得（无 Reddit 来源）；Steam 讨论区 / 新闻 API / appdetails / 评测页本轮均可达。
- **数据口径提示**：「Rage attack 等级锁」全是玩家自述与开发者回复（开发者 carfries 在 11-03 帖只问了平台与范围、未明说等级锁；11-04 bug 帖他直接链接 11-03 帖），已全部标 `[Community]`；「解锁等级」各帖说法不一（Godzilla lvl 2、Mecha lvl 5、most 4 or 5），正文已写「no official table」并注明是玩家说法；官方只确认 12-21 的 `now unblockable` 与 `levels displayed more consistently in menus`。
- **未发现结构层 ERROR**。
