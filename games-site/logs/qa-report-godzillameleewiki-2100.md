# QA (quick) — godzillameleewiki — 2026-12-29 21:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/rage-attack-locked-guide.md`；新增 1 个原创 SVG `public/images/godzilla-rage-attack-locked-flow.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/rage-attack-locked-guide
- 构建报告：`logs/expand-godzillameleewiki-2026-12-29-2100.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 12-21 官方公告（`Character Rage Attacks are now unblockable.` + `Character levels are now displayed more consistently in menus.` + 商店页 `special Rage Mode strikes`）、Steam 社区讨论帖（11-03「Rage attacks won't go off」10 评论、11-04「Why don't rage attacks work?」11 评论、11-04「Rage attack not working on certain characters」4 评论、11-17「Any way to rebind the controls?」2 评论、12-28「Mecha Kiryu Bug」1 评论、12-03「do xp levels carry over into multiplayer?」1 评论），全部逐字核对；非官方内容全部标 `[Community]` / `[Official]`；无虚构机制、无编造引文、无编造开发者回复、无点名玩家 ID。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD/placeholder` |
| 虚构检测（具名实体） | ✅ | 游戏特有名词均来自官方公告或玩家原帖：`Adventure`、`Destruction`、`Survival`、`Practice`、`Adventure Gauntlet`、`Custom battle`、`Online`、`Rage`、`Rage attack`、`Levels` tab、`Godzilla`、`Mecha`、`Mechagodzilla`、`Kiryu`、`Gigan`、`Anguirus`、`Megalon`、`Mecha-King Ghidorah`、`Orga`、`Pipeworks Studios`、`Atari`；未编造 Boss/角色/武器名、未编造开发者回复、未编造发布日期或数值（解锁等级全部标 `[Community] — varies`，正文写「no official table」） |
| 引文逐字核对 | ✅ | 本地抓取原件（7 个讨论帖 html、news.json 12-21/12-22、appdetails.json）`html.unescape` 后对 frontmatter `sources.text` 与正文双引号引文逐条检索：正文 34 段双引文 **32 段逐字命中**，另 2 段为原文内嵌引号的转引（正文用单引号表达原文字面上的双引号，属正常转引）；sources 40 段单引文 37 命中，另 3 处为标题/嵌套引号的转义边界差异（标题 `First Major Update - Patch Notes for December 21, 2026` 逐字一致）。关键引文 `the monsters just roar, i went into practice mode and it worked everytime there`、`no Kaiju starts out with their rage attack`、`have no rage attack in adventure mode for me, they just roar when they have the rage powerup`、`It's probably because the rage attack is locked. You need to hit the requirement level to use the Rage attack`、`Likely its because you haven't unlocked his rage attack yet`、`on Godzilla, rage unlocks at level 2, 5 for mecha, etc.`、`Both Godzilla's get theirs at lvl 2`、`I think most monsters unlock it at level 4 or 5`、`And in custom mode, they're unlocked by default`、`This is only for Single player mode so Custom Mode and Online don't require leveling`、`Multiplayer automatically uses lvl 10 monsters regardless of if you've progressed that far`、`Yes, a tap is enough to activate the rage ability`、`I was getting 45-50k points per round with Godzilla on one of the maps`、`the more buildings there are the more xp there is to gain`、`Simply play the game and you will see your Kaijus get benefits`、`Character Rage Attacks are now unblockable`、`Character levels are now displayed more consistently in menus`、`special Rage Mode strikes` 均逐字命中 |
| 引文日期/回复数 | ✅ | 11-03 帖 OP 3 Nov @ 8:23am PST（10 评论到 11-03）；11-04 帖 OP 4 Nov @ 6:12am PST（11 评论到 11-08）；11-04 bug 帖 OP 4 Nov @ 11:05am PST（4 评论到 11-27）；11-17 帖 OP 17 Nov @ 2:26pm PST（2 评论）；12-28 帖 OP 28 Dec @ 10:43pm PST（1 评论 28 Dec 11:47pm PST）；12-03 帖（1 评论 3 Dec 11:03pm PST） |
| 官方数据范围限定 | ✅ | 官方引文全部来自 12-29 Steam News API 复核 + 12-29 appdetails（cc=us, l=english）；正文写明「no official table」「character levels display more consistently in menus」但**未**说官方公布了等级表；「Rage attack 等级锁」标 [Community] 并注明「no developer reply calls it a bug」 |
| 内部一致性 | ✅ | 与 `beginner-guide`（Rage 是 pickup）、`controls-guide`（Rage 输入）、`combat-mechanics-guide`（Rage 是 pickup）一致，未矛盾；与 `controller-rebinding-guide` 第 5 条 playbook 一致（该页一句带过 lock，本页展开）；与 `december-21-update-patch-notes` 一致（`now unblockable`、`levels displayed more consistently`）；与 `unlock-all-monsters-guide` 一致（Adventure 用于升级） |
| 来源 | ✅ | 10 条 `sources` = **Official 2**（12-21 公告、Steam 商店 12-29 直抓）+ **Community 7**（11-03、11-04、11-04 bug、11-17、12-28、12-03、11-11 七帖）+ **Editorial 1**；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 58 字符（40–60）；description 155 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 **49** 词（40–60，纯文本切词）；lint 口径正文 **1,495** 字母词（800–1,500 内）；H2 9 / H3 0，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/godzilla-rage-attack-locked-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，9,374 bytes，Chrome headless 渲染 + 逐 text getBBox 量测无溢出（54 个 text，0 溢出）+ 正文 4 张数据表（含表头共 24 行 `<tr>`，线上 `<tr>` ×24）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`controls-guide` / `beginner-guide` / `combat-mechanics-guide` / `controller-rebinding-guide` / `achievements-guide` / `faq-content`）均存在、块状数组；正文站内链接 8 处 / 8 个落点均存在（`combat-mechanics-guide`、`beginner-guide`、`controller-rebinding-guide`、`controls-guide`、`unlock-all-monsters-guide`、`december-21-update-patch-notes`、`achievements-guide`、`faq-content`） |
| lint | ✅ | `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，0 ERROR；新页 0 WARN（其余 WARN 为既有页存量：`faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1、`stages-guide` length，均非本页） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上 `id="container-4aaf2e9fda99e4e5698f137acdc1702f"` 出现 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → **exit 0**，`ERROR 0 / WARN 9`；WARN 分类：`S-CANONICAL-STATIC`×1、`L-CANONICAL`×4、`L-TITLE-LEN`×3、`L-DESC-LEN`×1 —— 全部存量，`rage-attack-locked` 相关 0 条；无结构层 ERROR（canonical 与长度按 2026-10-29 决定暂不处理）；报告头日期 `2026-12-29` |
| 线上验证 | ✅ | `dig +short @1.1.1.1 godzillameleewiki.vercel.app` → `64.29.17.131` / `216.198.79.131`（双 IP 均验证）；`curl --resolve godzillameleewiki.vercel.app:443:$IP https://godzillameleewiki.vercel.app/guides/rage-attack-locked-guide` → **HTTP 200**（81,954 bytes）；`<h1` 出现 **1** 次（H2 9、`<tr>` 24、table 4、SVG 引用 2）；`<title>` = `Godzilla Melee Remastered: Rage Attack Locked? Level Guide · Godzilla: Destroy All Monsters Melee Remastered Wiki`；description 命中；canonical 指向自身；正文含 `now unblockable` |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，5,707 bytes，**32** 条 `<loc>`（原 31 + 1），`rage-attack-locked-guide` 命中 1 次 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/godzilla-rage-attack-locked-flow.svg` → HTTP 200，`image/svg+xml`，9,374 bytes |
| /guides 列表 | ✅ | 同 `--resolve` 抓 `/guides` → HTTP 200，`rage-attack-locked-guide` 命中 1 次；`/` → HTTP 200 |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 末行 `{"ts":"2026-12-29T21:14:11+0800","site":"godzillameleewiki","commit":"f96e7689","status":"ok","url":"https://godzillameleewiki.vercel.app"}`；新部署 `https://godzillameleewiki-mc6dxgjoo-zhaoq0103s-projects.vercel.app` |
| 本地 build | ✅ | `pnpm build` exit 0，生成 `/guides/rage-attack-locked-guide` 静态页（`.next/server/app/guides/rage-attack-locked-guide.html`：h1=1、h2=9、table=4、tr=24、SVG 引用 2、canonical 指向自身、sitemap body 含该 slug） |

## 诚实标注

- 「Rage attack 等级锁」是玩家自述 + 回帖，开发者 carfries 在 11-03 帖只问平台与范围、**未**明说「等级锁」，11-04 bug 帖他直接把 11-03 帖链接给对方 → 本页写「player-reported」，并写明「No developer reply in these threads calls it a bug」。
- 解锁等级各帖说法不一（Godzilla lvl 2、Mecha lvl 5、most 4 or 5）→ 正文写「There is no official table」「Treat these as reports, not a published chart」，并注明 Mechagodzilla / Mecha-King Ghidorah 未确认。
- 12-28「Mecha Kiryu Bug」只有 1 条回复，不能代表全体玩家；本页把它作为「12-28 仍有同类问题」的一个实例，并保留「likely」措辞。
- 「45-50k points per round」与「the more buildings ... xp」来自 11-11「Leveling up」帖（单帖），已标 [Community] 并注明是 player 经验。
- 「Dec 1 之后」等日期全部按帖子的实际发帖/回复日期写，未编造。
- 没有编造开发者回复；12-21 公告无开发者对该问题的回应。

## 已知限制（不阻断）

- 讨论帖为 Steam 社区内容（玩家自述），已在 sources 标 `Community`。
- Reddit 403 不可达（无 Reddit 来源）；Steam 讨论区 / 新闻 / appdetails 本轮都可取得。
- 未用 vision 做视觉人工目检，改用 Chrome headless getBBox 文本量测（0 溢出）+ xmllint。
- 未重跑 `pnpm build` 全量路由对比（本轮做了 build + 生成页 HTML 检查，部署脚本自身做 lint/SEO residue 门禁）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（S-CANONICAL-STATIC×1、L-CANONICAL×4）、title/description 长度 WARN（L-TITLE-LEN×3、L-DESC-LEN×1）：不处理。
- `--changed` lint 的存量 WARN（`faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1、`stages-guide` length）：本轮不处理，新页不在其中。
