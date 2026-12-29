# 扩充记录 — godzillameleewiki（2026-12-30 04:00 轮）

> 任务编号：EXPAND-2026-12-30-0400-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页；站点 24 → 25 篇）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1528 状态=加码`（exit 0）

## 1. 选题依据

2026-12-30 抓取：Steam 讨论区 General 第 1 页 15 帖（12-28 后的新帖：12-29「Mecha Kiryu Bug」2 回复、「Why nerf Destroyah and Mecha king-Ghidorah?」15 回复）；Bug Reporting 第 1 页 15 帖 + `?fp=2/3` 旧页（12-29 有新回复的「Audio not working.」；12-28 有新回复的「Anguirus’ Sonic Roar in 4-Players versus exploit」；12-23「Rebindable Keys Don't Work」开发者回复）；General `?fp=2..6` 翻页扫 60 帖；Steam News API（9 条，最新仍为 12-21 大更新 + 12-22 hotfix，无更新）；Steam 商店 appdetails（12-30 直抓成功，cc=us, l=english）；英文最新评测 10 条（12-28～12-29）与负评 10 条；Steam 社区指南 8 篇 + 评论；Steam 讨论区搜索先成功后 429 限流（多次重试仍 429，按翻页索引补齐）。Reddit 仍 403 不可达 → 无 Reddit 来源。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Anguirus’ Sonic Roar in 4-Players versus exploit」（Bug Reporting，3 回复，11-29 发帖，12-01 / 12-28 回帖） | Community | https://steamcommunity.com/app/4251460/discussions/1/563674774514179383/ | 11-29 OP（11-29 11:36 PST 编辑）；12-01 开发者 carfries 回复；12-28 OP 回复；12-30 抓取 | OP：`In 4-player versus where the win condition is getting points instead of getting enemy health bars down all the way, if you tap Anguirus’ Sonic Roar repeatedly it stacks a ton of points repeatedly with every single button press when it hits an enemy. In seconds you get hundreds of points. The amount of points building up feels like an unintended exploit as no other move does this for any character. My friend was utilizing this strategy alone and winning every single match. The group of 10+ people playing on rotation had to create a house rule banning the character due to this point accumulation exploit.` / `We experienced this exploit on both the Switch 2 version and the Steam version of the game.`；carfries：`Thanks for letting us know, we'll take a look.`；OP 12-28：`Thank you for the reply and for looking into this. I love this game and appreciate the dedication your team has put into making a great remaster.` |
| Steam 讨论 — 「Kinda cool Anguirus glitch」（General，2 回复，12-18 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/415057721650584796/ | 12-18 发帖；12-30 抓取 | `When you use Anguirus' sonic roar ability in Rage, his nose horn and back spines glow white.` —— 证实 Sonic Roar 是 Anguirus 的 Rage 技能；另报一个纯视觉 glitch（`White-Hot Anguirus`），无点数内容 |
| Steam 讨论 — 「great remake :steamhappy: but please remove teamkill point farming in team melee :steamsad:」（General，0 回复，演示期 10-23） | Community | https://steamcommunity.com/app/4251460/discussions/0/564797239535788166/ | 10-23 发帖；12-30 抓取 | `really good and faithful remake but should definitely remove killing your teammates for points in team melee lol` —— 说明 team Melee 里打死队友也给分（同属「Melee 计分可刷」一类） |
| Steam 社区指南评论 — 「How to Complete the "Beyond The Boundary" Rumor」（sammy3の剣士 11-20 评论） | Community | https://steamcommunity.com/sharedfiles/filedetails/?id=3841756537 | 11-20 评论；12-30 抓取 | `If you want to cheese it, a strategy that worked for me is to create a 4 monster melee match with 2 other monsters on your team and the team wins count.` + `It doesn't a ton of research points if for whatever reason you want to just get the rumor` —— 4 怪 Melee 组队算赢，且刻意不刷分 |
| Steam 讨论 — 「Destruction Mode Balancing」（General，0 回复，11-26） | Community | https://steamcommunity.com/app/4251460/discussions/0/563674514368741033/ | 11-26 发帖；12-30 抓取 | `The Rage power-up seems to be very random, health is basically useless in this mode to my experience, so seeing the UFO drop 4 Rage power-ups in one round and just barely get one down in the last second the next is irritating.` —— Destruction 模式 Rage 掉落随机（非 Melee，作对照） |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-30 News API 复核 | Anguirus 条：`Fixed block interrupt bug, which allowed Anguirus to cancel some attacks at any time.` / `Fixed roll duration to better match other characters.` / `Tap roar no longer hits prone characters.`；`NOT looking at character balance at this time`；**未提** Sonic Roar / Melee 计分 / points exploit |
| Steam 公告 — 「Hotfix - December 22, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/1852363463753368 | 12-22 发布；12-30 News API 复核 | 只有一行 `Fixed an issue with rebinding controls for arrow keys`；News API 在 12-30 复核无更晚公告 |
| Steam 公告 — 「Demo Available Now」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/713415392836452999 | 10-15 发布；12-30 News API 复核 | `Revel in the combat chaos with up to 4 local players, or wreak havoc online in 1 vs 1 quick matches.`（本地 4 人）；未提 Melee 计分规则 |
| Steam 商店 appdetails | Official | https://store.steampowered.com/app/4251460/ | 12-30 直抓（cc=us, l=english） | Pipeworks Studios / Atari, Nov 3 2026；`Every monster has a distinctive moveset that makes each brawl unique, from vicious melee attacks to ranged energy blasts to special Rage Mode strikes.`；未提 Melee 计分或分值 |
| Steam 讨论 — 「Audio not working.」（Bug Reporting，12-29 有新回复） | Community | https://steamcommunity.com/app/4251460/discussions/1/563676326119082157/ | 12-14 发帖；12-29 回复；12-30 抓取 | 12-29 新回复 `I am having the same issue, I updated my driver thinking it was outdated driver issue but sadly it still not playing audio. Is there any fix for this yet?` —— `audio-sound-fix-guide`（12-21）已覆盖同一主题，未写 |
| Steam 讨论 — 「Rebindable Keys Don't Work」（Bug Reporting） | Community | https://steamcommunity.com/app/4251460/discussions/1/415058161127412749/ | 12-21 发帖；12-23 carfries 回复；12-30 抓取 | carfries 12-23：`Thanks for letting us know. We have pushed a hotfix live that should resolve this.` —— 站内 `controller-rebinding-guide`（12-23）写「no developer reply as of December 23」，已过时（见 §5 备注，本轮未改既有页） |
| Steam 讨论 — 「My vortex not working in Survival」（12-23，0 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127759657/ | 12-23 发帖；12-30 抓取 | Megalon 在 Survival 里 Rage 变成 taunt —— 与 12-29 `rage-attack-locked-guide` 同一主题（等级锁），已覆盖，未写 |
| Steam 讨论 — 「AI DIFFICULTY」（11-06 发帖，8 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718159149962/ | 11-06 发帖；12-30 抓取 | 单帖、以吐槽/观点为主，官方无难度设定细节 → 证据不足，未写 |
| Steam 讨论 — 「Unable to use energy/beam attacks in multiplayer if connection is poor」（12-13，3 回复，carfries 12-22 回复） | Community | https://steamcommunity.com/app/4251460/discussions/1/563676102144472197/ | 12-13 发帖；12-30 抓取 | carfries 12-22：`Thank you for the info, we will get this looked into.` —— 单帖、与 `online-multiplayer-guide` 的延迟段重叠较多 → 未写 |

**所选问题**：**「4 人 Melee（按点数分胜负）里 Anguirus 的 Sonic Roar 是不是能刷分：Steam bug 帖说连点 Sonic Roar 每次命中都叠点数、开发者 12-01 回复要查、12-21 更新/12-22 hotfix 没提修复，玩家群里用 house rule 禁 Anguirus」** —— 证据强度：
- **官方（Official）**：12-21 公告（Anguirus 三处改动 + `NOT looking at character balance at this time`，**无** Sonic Roar/计分条目）、12-22 hotfix（只有一行）、演示公告（`up to 4 local players`）、商店页（`special Rage Mode strikes`，无计分说明）。
- **社区（Community）**：≥5 个独立来源：① 11-29 bug 帖（3 评论，含开发者 carfries 12-01 回复、OP 12-28 回谢）；② 12-18「Kinda cool Anguirus glitch」证实 Sonic Roar 是 Rage 技能；③ 10-23「teamkill point farming in team melee」同属队伍 Melee 可刷分；④ 11-20「Beyond The Boundary」评论（4 怪 Melee 组队算赢）；⑤ 11-26「Destruction Mode Balancing」Rage 掉落随机（对照）。
- **为什么选它**：**具体**（4 人 Melee 的按点数计分模式、Rage 状态下的 Sonic Roar）、**未被覆盖**（站内 24 篇 grep `sonic` / `exploit` / `melee.*point` 全部 0 命中，无专页）、**有开发者回复**（12-01 carfries）、**12-28 仍有更新**（OP 回帖）、与近期 12-29 两篇（`rage-attack-locked-guide`、`megalon-adventure-challenge-guide`）主题不重复。
- **剔除的其它候选**（均未写）：
  - 「Mecha Kiryu Bug」（12-28，1 回复）—— `rage-attack-locked-guide` 已引，重复。
  - 「Why nerf Destroyah and Mecha king-Ghidorah?」（12-24，15 回复）—— 与 `online-pvp-balance-guide`（已引该帖）重叠。
  - 「Audio not working.」12-29 新回复 —— `audio-sound-fix-guide` 已覆盖同一主题。
  - 「Rebindable Keys Don't Work」12-23 carfries 回复 —— `controller-rebinding-guide` 已覆盖，只是「无开发者回复」的表述已过时（备注给主 Agent）。
  - 「My vortex not working in Survival」（12-23）—— 与 `rage-attack-locked-guide` 同主题。
  - 「AI DIFFICULTY」（8 回复）—— 单帖观点为主，无官方难度设定来源。
  - 「Unable to use energy/beam attacks in multiplayer if connection is poor」（12-13）—— 单帖，与 online 指南延迟段重叠。
  - 「Throw Spamming and Power up Bums」（11-29，4 回复）—— 与 `online-pvp-balance-guide` 的 grab-heavy meta 重叠。
  - 「Stage Cheese」（12-10）—— Molten Pit，`molten-pit-stage-guide` 已覆盖。
  - 「Stuck in black and white mode」（12-18）—— 单帖，2 回复。
  - system-inventory 路径：官方商店「special Rage Mode strikes」+ 12-21「Tap roar no longer hits prone characters」—— 说明 Anguirus 的 roar 是会被官方修的攻击，但站内没有任何页讲 Anguirus 的 Rage 技（Sonic Roar）与 4 人 Melee 按点计分的刷分问题 → 本页补此缺口。

**查重**（站内 24 篇，全站 grep `sonic` / `exploit` / `melee.*point` / `点`）：
- `combat-mechanics-guide` 只讲 Rage 是 pickup 与能量共享；`controls-guide` 讲 Rage 输入与「Anguirus 的 block 转得慢但会伤害攻击者」；`all-characters-guide` 的 Anguirus 段是「the counter」介绍；`custom-battle-settings-guide` 讲 3-4 怪即 Melee（points-based）、无回合计时设置；`faq-content` 说 Melee 是「four-player score attack」、`Melee scoring respawns rather than rounds`；`rage-attack-locked-guide` 讲单机等级锁；`december-21-update-patch-notes` 一行写了 Anguirus 三处修改。**没有**任何页讲 Sonic Roar 技能本身、4 人 Melee 计分里的刷分、开发者回复、house rule。新页不复制原句，回链 6 个相关页。

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/anguirus-sonic-roar-melee-exploit-guide.md`
- title（60 字符）：`Godzilla Melee Remastered: Anguirus Sonic Roar Exploit Guide`
- description（154 字符）：`Anguirus Sonic Roar racking up points in 4-player Melee? A Steam bug report says tapping it stacks points per hit. What the developer said and what to do.`
- 字数：lint 口径字母词 **1,347**（800–1,500 内，0 length WARN）；首段 **43 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-anguirus-sonic-roar-melee-exploit-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，8,559 bytes，Chrome headless getBBox 量测 55 个 text 无溢出 / 无不贴合容器）+ 2 张数据表（含表头共 14 行 `<tr>`，表 1 6 行、表 2 8 行，均 ≥5 行）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`custom-battle-settings-guide` / `combat-mechanics-guide` / `all-characters-guide` / `rage-attack-locked-guide` / `december-21-update-patch-notes` / `faq-content`
- 正文站内链接：7 处 / 6 个落点（`custom-battle-settings-guide`、`december-21-update-patch-notes`、`all-characters-guide`、`combat-mechanics-guide`、`rage-attack-locked-guide`、`online-pvp-balance-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 10 条 = Official 4 + Community 5 + Editorial 1）

- **Official ×4**：12-21「First Major Update」公告（12-30 News API 复核）；12-22 hotfix（12-30 News API 复核）；10-15 演示公告（12-30 News API 复核）；Steam 商店 appdetails（12-30 直抓，cc=us, l=english）。
- **Community ×5**：'Anguirus’ Sonic Roar in 4-Players versus exploit'（1/563674774514179383，11-29 OP，12-01 carfries 回复，12-28 OP 回复）；'Kinda cool Anguirus glitch'（0/415057721650584796，12-18）；'great remake … remove teamkill point farming in team melee'（0/564797239535788166，10-23）；'How to Complete the "Beyond The Boundary" Rumor' 评论（sharedfiles 3841756537，11-20）；'Destruction Mode Balancing'（0/563674514368741033，11-26）。
- **Editorial ×1**：汇总、计分模式表、house-rule 步骤、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（6 个讨论帖 html、指南评论 html、news.json、appdetails.json）`html.unescape` 后脚本逐条检索：正文与 sources 的关键引文（`In 4-player versus where the win condition…`、`In seconds you get hundreds of points…`、`10+ people playing on rotation`、`both the Switch 2 version and the Steam version of the game`、`Thanks for letting us know, we'll take a look.`、`Thank you for the reply and for looking into this…`、`house rule banning the character…`、`When you use Anguirus' sonic roar ability in Rage…`、`really good and faithful remake but should definitely remove killing your teammates for points in team melee lol`、`If you want to cheese it…`、`doesn't a ton of research points`、`The Rage power-up seems to be very random…`、Anguirus 三条 patch note、`NOT looking at character balance at this time`、`Fixed an issue with rebinding controls for arrow keys`、`Revel in the combat chaos with up to 4 local players…`、`Every monster has a distinctive moveset…`）全部 FOUND。OP 原文用的是弯撇号 `Anguirus’`，正文按站点惯例写成直撇号（排版归一，未改字词）。未点名玩家 ID；未编造开发者回复；开发者回复只写「we'll take a look」与 12-28 OP 的感谢。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1528 状态=加码` |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 3 WARN（均为既有页 `faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1，新页不在其中）；全站 lint 25 篇 0 ERROR / 15 WARN（存量），新页 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 build | `cd godzillameleewiki && pnpm build` | ✅ exit 0，`/guides/anguirus-sonic-roar-melee-exploit-guide` 生成；`.next/server/app/guides/anguirus-sonic-roar-melee-exploit-guide.html` h1=1、h2=8、table=2、tr=14、SVG 引用 2、canonical 指向自身、sitemap 33 条 `<loc>` 含该 slug |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（lint / residue / seo-check 本地门禁 0 ERROR；`vercel inspect` 3 次取不到 alias → 按内容级验证补证）；首部署 `https://godzillameleewiki-b1l2pzvei-zhaoq0103s-projects.vercel.app`；表格一行措辞修改（Team Melee 行「On the timer」→「Same as Melee」）后复 build + 二次部署 `https://godzillameleewiki-gms3yh33i-zhaoq0103s-projects.vercel.app` |
| deploy-log | `logs/deploy-log.jsonl` 末两行 | `{"ts":"2026-12-30T04:15:04+0800","site":"godzillameleewiki","commit":"3a81a558","status":"ok",...}` 与 `{"ts":"2026-12-30T04:17:20+0800","site":"godzillameleewiki","commit":"7dfcaffb","status":"ok","url":"https://godzillameleewiki.vercel.app"}`（commit 字段是部署时 HEAD：首部署为上一轮 `3a81a558`，二部署为本次首 commit `7dfcaffb`；最终提交为 amend 后的 `45bb4f0d`） |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（`216.198.79.3` / `64.29.17.3`）+ `curl --resolve ... /guides/anguirus-sonic-roar-melee-exploit-guide` | ✅ HTTP 200（72,933 bytes，双 IP 均验证）；`<title>` 含新标题（`Godzilla Melee Remastered: Anguirus Sonic Roar Exploit Guide · Godzilla: Destroy All Monsters Melee Remastered Wiki`）；description 命中；H1=1；H2=8；table=2；`<tr>`=14；SVG 引用 2；广告容器出现（`container-` 命中）；canonical 指向自身；正文含 `stacks points on every hit` 与 `we'll take a look`；二次部署后复抓（72,935 bytes）含改后措辞 `Same as Melee`，H1=1 |
| 线上验证（SVG） | 同上抓 `/images/godzilla-anguirus-sonic-roar-melee-exploit-flow.svg` | ✅ HTTP 200，`image/svg+xml`，8,559 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，5,916 bytes，33 条 `<loc>`（32 + 1），含 `/guides/anguirus-sonic-roar-melee-exploit-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `anguirus-sonic-roar-melee-exploit-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ **exit 0**，ERROR 0 / WARN 9（均存量：S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×3、L-DESC-LEN×1；`anguirus` 相关 0 条）；无结构层 ERROR；报告头日期为脚本 UTC 输出 `2026-12-29` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| SVG 文本溢出量测 | Chrome headless `getBBox` 逐 text 量测 | ✅ 55 个 text 均在画布内；与所在容器右下边距检查 0 处贴边/溢出 |
| 引文核对 | 本地原件逐条检索 | ✅ 见 §3（全部 FOUND） |

## 5. 备注 / 需主 Agent 或人工处理

- 本轮**已**按指令 git add + commit 指定文件（见 commit message）：`godzillameleewiki/content/guides/anguirus-sonic-roar-melee-exploit-guide.md`（新）、`godzillameleewiki/public/images/godzilla-anguirus-sonic-roar-melee-exploit-flow.svg`（新，`git add -f`）、`logs/expand-godzillameleewiki-2026-12-30-0400.md`（本文件）、`logs/qa-report-godzillameleewiki-0400.md`（QA 速记）。**未 push**（主 Agent 统一 push）。
- **未触碰**：其他站点、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`keyword-results/*`、`CANDIDATE-POOL.md`、`lib/`、广告组件、`logs/pending-deploys.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页。
- **发现两处既有页可能过时（本轮未改，供主 Agent 决定）**：
  1. `controller-rebinding-guide.md`（updated 2026-12-23）正文与来源写「Rebindable Keys Don't Work」帖「no developer reply as of December 23」，但 12-30 抓取该帖可见 carfries 12-23 回复：`Thanks for letting us know. We have pushed a hotfix live that should resolve this.`（与 12-22 hotfix「Fixed an issue with rebinding controls for arrow keys」吻合）。
  2. `audio-sound-fix-guide.md`（updated 2026-12-21）未收录 12-29「Audio not working.」帖的新回复（`Is there any fix for this yet?`），且 12-30 News API 仍无更晚公告。
- **数据口径提示**：Sonic Roar 刷分全是玩家自述（1 个详细 bug 帖 + 1 个玩家群的 house rule），非高讨论频次（viral）；开发者只回了 `we'll take a look.`，未确认是 bug。正文已把每条声明的层级写进 Confirmed vs. Reported 表；`4-player versus` 与 `Melee` 的对应关系写为「matches the points-based Melee mode」；「no other move does this」标 [Community]。teamkill 帖是演示期（10-23）发的、0 回复，正文已注明，不当成普遍现象。
- **网络限制**：Reddit 403 未取得（无 Reddit 来源）；Steam 讨论区搜索中途 429 限流，改用讨论区翻页（General fp=2..6、Bug fp=2..3）补扫；Steam 讨论 / News API / appdetails / 评测页 / 社区指南本轮均可达。
- **未发现结构层 ERROR**。`logs/seo-fix-godzillameleewiki.md` 由 `--report` 覆盖生成（头部日期是脚本 UTC 输出的 2026-12-29，ERROR 0 / WARN 9）。
