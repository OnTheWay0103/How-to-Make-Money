# 扩充记录 — godzillameleewiki（2026-12-29）

> 任务编号：EXPAND-2026-12-29-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1449 状态=加码`（exit 0）

## 1. 选题依据（complaint-driven + system-inventory-driven 两条路径都跑）

2026-12-29 抓取：Steam 讨论区 General 第 1 页 15 帖（讨论索引显示 277 主题；12-28 刚有回复的帖 5 个）、Bug Reporting 第 1 页 15 帖（最新 12-27 的「Stop Hitting Yourself trophy not progressing」）；12-26 之后的讨论帖全部抓详情页（12-21「What do you guys think of the new balancing update?」12 回复、12-27「Megalon vs Mecha-King Ghidorah is still busted」2 回复、12-27「Please add online player-vs-CPU!」1 回复、12-26「Kiryu Needs To Be Buffed」1 回复、12-24「Feature request, Skippable Monster Intros」4 回复、12-22/23「Win 1 v 1 matches with Gigan」「Keyboard Controls」「Game needs crossplay」「Round Settings」「This Game Needs MAC compatibility!」）；关键词搜索（`megalon` / `adventure challenge` / `progress reset` / `host advantage` / `reset progress`）补抓 11-04「Megalon Adventure Challenge is actually impossible」、11-10「It's impossible to reach Gold Medal in Adventure Gauntlet」、11-14「HOW THE HECK DO I BEAT "a monster stirs"」、11-07「nothing like the orginal ps2 one」等；Steam 英文评测页（negative 10 条 + recent 10 条，含 12-28 一条 10-0 host 优势负评）；Steam News API（9 条，最新为 12-21 大更新 + 12-22 hotfix，无更新版本）；12-21 公告全文用 News API 直取复核；**Steam 商店 appdetails 12-29 恢复可达（cc=us, l=english）**，商店页原文首次本轮直抓复核；Steam 截图页 3840750521（11-15 胜者回复里的链接）抓取。Reddit 返回 403 不可达 → 无 Reddit 来源。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Megalon vs Mecha-King Ghidorah is still busted」（General，2 回复，12-27 21:47 PST） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058738459709932/ | 12-27 发帖；回复 12-27 21:51、12-28 00:08；12-29 抓取 | OP：`Apparently Mecha-king Ghidorah's score in Megalon's adventure challenge was nerfed from 12k to 11k but that doesn't really matter when he throws buildings at you and his hitbox is so big that small buildings get crushed in such large amounts that he goes right into 13k while you are at 6k.` / `this is just unfair and unfun to fight against`；回复 `Yeah, I kinda thought that was a stupid reduction. Like only 1K?.... REALLY?? Thanks for nothing XD`、`I do agree it does seem like the very minimum amount of change. A bit of a bandaid fix for sure.`；无开发者回复 |
| Steam 讨论 — 「Megalon Adventure Challenge is actually impossible」（General，5 回复，11-04 23:37 PST） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718158880299/ | 11-04 发帖；5 回复均 11-15；12-29 抓取 | OP（Switch 2）：`around match 6? i think you get this mission called "Smash their toys"`、`go up against Mecha King Ghidorah on the seattle map in haze`、`its a destruction match where you have to beat his score`、`he starts with 12k by default`、`alot of low point buildings and really durable buildings`、`killing MKG doesn't do anything because he respawns 5 seconds later`、`your also getting frozen repeatedly`、`atleast have 14k points by the end`、`the highest ive gotten as efficient as I can is 12.7k`；回复 `closest I've gotten is 10.3 while MKG had 13.2`、`people have done it so it is possible`、`The standard is far too high`、`more impossible than Anguirus's final AC`；胜者长回复（11-15）：`I beat it, but it was feverishly difficult, and honestly, I only won by a thread`、`there's two that are HORRIBLE. This one, and Anguiru's final level`、`Honestly, the devs should nerf this challenge`；打法：`Megalon has one of the poorest connecting grabs in the game. You WILL need to toss MKG a lot, so grab him by burrowing.`、`MKG will frequently take flight. Burrow as soon as he does this, and he will respond by landing.`、`pick up buildings while keeping LT held down. This will break your auto-targeting`、`tall skinny` 塔 750、红十字符号医院 400（`there may actually be more than two`）、`many grabbable buildings worth 200`、`pier cylinders worth 50 per piece`、`Megalon's Rage is an AoE attack` |
| Steam 截图说明 — 「Megalon's Adventure Challenge needs a serious nerf. I beat it, but barely.」（11-15 胜者回复里链接） | Community | https://steamcommunity.com/sharedfiles/filedetails/?id=3840750521 | 12-29 抓取 | caption 原文：`Megalon's Adventure Challenge needs a serious nerf. I beat it, but barely.` |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-29 News API（news.json）全文复核 | Megalon 段：`Adventure Challenge match vs Mecha-King Ghidorah : starting score reduced from 12k to 11k.`；Gameplay Fixes：`Beam movement speed normalized for all monsters (mostly changed for Megalon).`、`Character Rage Attacks are now unblockable.`、`Gold Adventure Gauntlet fights now always require 2 KOs to win.`；Military：`Freeze Tanks no longer freeze characters under 20% health.`；**未提**该 challenge 的其他改动 |
| Steam 公告 — 「Hotfix - December 22, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/1852363463753368 | 12-22 发布；12-29 News API 复核 | 仅 `Fixed an issue with rebinding controls for arrow keys`（原文无句号） |
| Steam 商店 appdetails | Official | https://store.steampowered.com/app/4251460/ | **12-29 直抓成功**（appdetails API，cc=us, l=english；昨日超时） | `Also includes additional single-player campaigns for each kaiju.`；`8 locations, each with day and night variations`；开发 Pipeworks Studios / 发行 Atari / 发售 Nov 3, 2026；**未提**该 challenge 的分数/任务名 |
| Steam 讨论 — 「What do you guys think of the new balancing update?」（12 回复到 12-28） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127441508/ | 12-21 发帖；回复到 12-28 04:25 PST；12-29 抓取 | OP `Personally I like that they made unlocking characters easier and nerfed Orga.`；12-23 回复 `It reset my progress on Showa MG and honestly that killed my interest...`；12-22 `They said rage attacks are now ub but I was able to block Gigan's.`；12-27 `I kinda think the monster rebalancing was not needed.`（与昨日页不重复，仅作背景） |
| Steam 英文负评 — most recent 10 条 | Community | https://steamcommunity.com/app/4251460/negativereviews/?browsefilter=mostrecent&filterLanguage=english | 12-29 抓取 | 12-28 一条 3.2 小时：`an unfair advantage the host had over the invited player ... the host won 10-0`；12-25 `level cap of 10`；12-21 `Some attacks are much more unreliable (Kiryu's tail attacks come to mind)`——为新素材（昨日未覆盖）但主题与 online-multiplayer-guide / online-pvp-balance-guide / 已有页高度重叠 |
| Steam 讨论 — Bug Reporting 最新 | Community | https://steamcommunity.com/app/4251460/discussions/1/563672718158979421/ | 12-27 22:28 PST 新回复；12-29 抓取 | 「Stop Hitting Yourself trophy not progressing」：12-27 新回复 `Currently I have 26 out of the 500`；该 bug 的 12-22 开发者回复 `The issue has been resolved in our latest patch.`（achievements-guide 12-20 仍未收录，为单帖单源新增）|

**所选问题**：**「Megalon's Adventure Challenge 的 "Smash their toys"（Seattle 的 Destruction 对 Mecha-King Ghidorah）怎么赢：12-21 更新把 MKG +12k 改成 +11k，为什么玩家仍说 "still busted"、建筑分值和 burrow-grab / hold-LT 的胜者打法」** —— 证据强度：
- **官方（Official）**：12-21 公告 `Adventure Challenge match vs Mecha-King Ghidorah : starting score reduced from 12k to 11k.` + `Beam movement speed normalized ... (mostly changed for Megalon).` + Freeze tank 20% + Rage unblockable；12-22 hotfix 无相关；商店页 `Also includes additional single-player campaigns for each kaiju.`。
- **社区（Community）**：≥3 个独立来源：① 12-27 帖「Megalon vs Mecha-King Ghidorah is still busted」OP + 2 回复；② 11-04 帖「Megalon Adventure Challenge is actually impossible」OP + 5 回复（11-15）；③ 11-15 截图说明 `Megalon's Adventure Challenge needs a serious nerf. I beat it, but barely.`；④ 12-21 帖子串里 12-22 有玩家对 challenge 的零星提及（未直接引）。「12k→11k 仍不够」= 12-27 帖 3 人 + 11-04 帖 4 人说太硬；「能过」= 11-15 胜者 + 2 名说 people have done it。高频（≥3 独立提及）、具体、**站内无专页**。
- **剔除的其它候选**（均未写）：
  - 「Host advantage in invited/friend matches — 12-28 负评 10-0」——只有 1 条新评测 + 旧 BOLO 帖（12-10/12-12）+ 12-16 帖，主题已被 `online-multiplayer-guide`（Why Is Online Play Laggy? Peer-to-Peer and Host Advantage）× `online-pvp-balance-guide`（How Much Does Connection Skew the Balance Debate?）覆盖 → 重叠过重，未写。
  - 「Showa MG progress reset after Dec 21」——只有 12-23 一条回复（`It reset my progress on Showa MG`），单帖单源 → 不足，未写。
  - 「Stop Hitting Yourself trophy still stuck (12-27 new reply)」——单帖单源；已存在于 `achievements-guide`（12-20 收过该帖；新回复仅 1 条、无新事实）→ 未写。
  - 「Kiryu still too slow」（12-26 帖）—— 1 回复，昨日 `online-pvp-balance-guide` 已引该帖 → 未写。
  - 「Need online PvP-CPU / custom battle modifiers」（12-27 帖 1 回复）、「No crossplay」（12-22 帖 1 回复）——单帖单源 / 已由 `faq-content` / `online-multiplayer-guide` 覆盖 → 未写。
  - 「The Game Preview....Amazing」（21 回复）—— 争吵/政治跑题，无游戏内容 → 未写。
  - 「MAC compatibility」（12-25，0 回复）→ 单帖，未写。
  - 「Skippable Monster Intros」（12-24 帖 4 回复，发现 ENTER 键）—— 已完成：`skip-monster-intro-guide` 已在 12-26 发布 → 未写。
  - 「Megalon Adventure Challenge 失败是否与 freeze tank 有关」→ 已被 12-21 公告 `Freeze Tanks no longer freeze characters under 20% health.` 覆盖，作为背景写进本页。
  - system-inventory 路径：官方商店 `8 locations` / `12 Kaiju` / `additional single-player campaigns for each kaiju` —— 前两者已有页（stages-guide / all-characters-guide），第三条的「单机 campaign 细项」既有 `adventure-challenge-guide` 按角色列了一行 Megalon，缺的是该 mission 的专页（本页即补此缺口）。

**查重**（站内 22 篇，全站 grep `megalon` / `Smash their toys` / `11k` / `12k` / `Adventure Challenge` / `progress reset` / `10-0` / `invited player`）：
- `adventure-challenge-guide`（12-19）只在一段里写了 Megalon 一段（12,000 分、750/400/200/50 分值、burrow-grab、hold LT、Rage）——**未提** 12-21 的 11k 改动、**未提** 12-27 帖「still busted」、**未提** 4 分钟计时/5 秒 respawn 的单独呈现。新页以「12-21 后 11k」的现状 + 12-27 仍是问题 + 胜者打法按步骤 + 建筑分值表 + Confirmed vs Reported 分工，不复制原段。
- `december-21-update-patch-notes`（12-22）逐条列更新，含 Megalon `12k to 11k` 一句 + 表格一行；**未**做挑战专页综合。
- `gigan-megalon-1v1-rumor-guide` 讨论 Orga 解锁的 1v1 Rumor（另一个 topic），无关。
- `online-multiplayer-guide` / `online-pvp-balance-guide` 在线 PvP，无关。
- **结论：新页 `megalon-adventure-challenge-guide`，专答「Megalon 的 Adventure Challenge 怎么打、12-21 之后还难不难、建筑分值/顺序」，回链 `adventure-challenge-guide`、`december-21-update-patch-notes` 等 6 页。**

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/megalon-adventure-challenge-guide.md`
- title（60 字符）：`Godzilla Melee Remastered: Megalon Adventure Challenge Guide`
- description（146 字符）：`Stuck on Megalon's Smash Their Toys Adventure Challenge? The December 21 update cut MKG's lead from 12k to 11k; here is the win plan players used.`
- 字数：lint 口径字母词 **1,381**（800–1,500 内，0 length WARN）；首段 **42 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 1，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-megalon-adventure-challenge-map.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，10,349 bytes，Chrome headless 渲染 + getBBox 文本溢出量测通过）+ 3 张数据表（含表头共 22 行，线上 `<tr>` ×22）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`adventure-challenge-guide` / `december-21-update-patch-notes` / `all-characters-guide` / `combat-mechanics-guide` / `controls-guide` / `stages-guide`
- 正文站内链接：10 处 / 6 个落点（`adventure-challenge-guide`×3、`december-21-update-patch-notes`×2、`all-characters-guide`×2、`controls-guide`、`stages-guide`、`combat-mechanics-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 7 条 = Official 3 + Community 3 + Editorial 1）

- **Official ×3**：12-29 News API 全量复核的 12-21 公告；12-22 hotfix（原文无句号）；Steam 商店 appdetails（**12-29 直接抓到**，cc=us, l=english）。
- **Community ×3**：'Megalon vs Mecha-King Ghidorah is still busted'（0/415058738459709932，12-27 OP + 2 回复）；'Megalon Adventure Challenge is actually impossible'（0/563672718158880299，11-04 OP + 5 回复 11-15）；Steam 截图 3840750521（caption 逐字）。
- **Editorial ×1**：汇总表、步骤清单、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（11-04 帖 html、12-27 帖 html、截图页 html、news.json、appdetails.json）`html.unescape` 后脚本逐条检索：正文 39 段双引文 FOUND 39 / MISSING 0；sources 文本 27 段单引文 FOUND 27 / MISSING 0；修了 2 处引文细节（`atleast 14k` → `atleast have 14k`；hotfix 句号 `... arrow keys` 去掉引号内句点）。未点名玩家 ID；未编造开发者回复；「官方任务名 Smash their toys」写为 `Not in any official note checked Dec 29`。
- **与 12-28 抓取差异**：12-28 商店 appdetails 超时未重抓（沿用 12-16）→ 12-29 恢复直抓，商店源 date 更新为 12-29 直抓；12-28 负评页 10 条中的 12-28 新条目（host 10-0）本轮已看到但未选用（与在线两页重叠）。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1449 状态=加码` |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 3 WARN（3 条均为既有页 `faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1，新页不在其中） |
| lint（全站） | `node scripts/lint-guides.mjs godzillameleewiki` | ✅ exit 0，0 ERROR / 15 WARN（存量） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 build | `cd godzillameleewiki && pnpm build` | ✅ exit 0，`/guides/megalon-adventure-challenge-guide` 生成；`.next/server/app/guides/megalon-adventure-challenge-guide.html` h1=1、table 3、tr 22、SVG 2、canonical 指向自身、sitemap body 含该 slug |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（lint / residue / seo-check 本地门禁 0 ERROR；`vercel inspect` 3 次取不到 alias → 按内容级验证补证）；新部署 `https://godzillameleewiki-3rukpa94x-zhaoq0103s-projects.vercel.app` |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-29T04:11:53+0800","site":"godzillameleewiki","commit":"7e99d33c","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（`64.29.17.3` / `216.198.79.67`）+ `curl --resolve ... /guides/megalon-adventure-challenge-guide` | ✅ HTTP 200（74,712 bytes）；`<title>` 含新标题（`Godzilla Melee Remastered: Megalon Adventure Challenge Guide · Godzilla: Destroy All Monsters Melee Remastered Wiki`）；description 命中；H1=1；H2=8；`<tr>`=22；table=3；SVG 引用 2；广告容器出现（`id="container-4aaf2e9fda99e4e5698f137acdc1702f"`）；正文含 `Adventure Challenge match vs Mecha-King Ghidorah` |
| 线上验证（SVG） | 同上抓 `/images/godzilla-megalon-adventure-challenge-map.svg` | ✅ HTTP 200，`image/svg+xml`，10,349 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，31 条 `<loc>`（30 + 1），含 `/guides/megalon-adventure-challenge-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `megalon-adventure-challenge-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；`megalon-adventure` 相关 0 条）；无结构层 ERROR；报告头日期为脚本 UTC 输出 `2026-12-28` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| SVG 文本溢出量测 | Chrome headless `getBBox` 逐 text 量测 | ✅ 发现 1 处图例 `[Community] player report` 溢出 7px，已把图例框 170→196 加宽后复测通过 |
| 引文核对 | 本地原件逐条检索 | ✅ 正文 39 / sources 27，MISSING 0 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`godzillameleewiki/content/guides/megalon-adventure-challenge-guide.md`（新）、`godzillameleewiki/public/images/godzilla-megalon-adventure-challenge-map.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-godzillameleewiki-2026-12-29.md`、`logs/qa-expand-godzillameleewiki-2026-12-29.md`、`logs/seo-fix-godzillameleewiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-godzillameleewiki.md` 头部日期为脚本 UTC 输出的 2026-12-28，ERROR 0 / WARN 9。
- **网络限制**：Reddit 403 未取得（无 Reddit 来源）；Steam appdetails / news API / 讨论区 / 评测网页本轮均可达（昨日 appdetails 超时问题消失）。
- **数据口径提示**：4 分钟计时 / 5 秒 respawn / 12k→13k vs 6k / 10.3 vs 13.2 / 12.7k vs 14k / 建筑分值（750/400/200/50）/ hold-LT 断 auto-target 全是玩家自述，已全部标 `[Community]`；官方只确认 `12k to 11k` 和 Beam 速度等，未提任务名与分值。「Smash their toys」标为玩家叫法。12-27 帖只有 2 条回复，本页同时保留 11-04 帖「people have done it so it is possible」的反方意见。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
