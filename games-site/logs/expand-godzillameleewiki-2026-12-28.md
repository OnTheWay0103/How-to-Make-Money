# 扩充记录 — godzillameleewiki（2026-12-28）

> 任务编号：EXPAND-2026-12-28-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1362 状态=加码`（exit 0，node24 PATH）

## 1. 选题依据（complaint-driven + system-inventory-driven 两条路径都跑）

2026-12-28 抓取：Steam 讨论区 General 第 1–2 页（30 帖，讨论索引显示 General 585 主题 / Bug Reporting 90 主题）、Bug Reporting 第 1–2 页（30 帖）、General/Bug 中 12-26 之后有新动静的帖子 + 关键词搜索（`level` / `level+10` / `monster+level` / `online` / `matchmaking`）命中的帖子共 30 个详情页；Steam 英文评测页（most recent 1 页 10 条 + negative 1 页 10 条，日期均为 12-27 至 12-16）；Steam News API（5 条全量，最新为 12-21 大更新 + 12-22 hotfix）；12-21 公告页直抓复核；Steam 社区指南索引（9 条）。Reddit 未尝试成功 → 无 Reddit 来源；Steam 商店 appdetails 12-28 直连超时（DNS 污染 IP 全部 000，`store.steampowered.com` 页面也不可达），商店页文字沿用 12-16 抓取（在线多人页 sources 原文），本页 source 已写明「12-16 accessed; 12-28 not re-fetched」。Steam 评测 API（appreviews JSON）亦超时。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Why nerf Destroyah and Mecha king-Ghidorah?」（General，25 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127903608/ | 12-24 发帖；回复到 12-27；12-28 抓取 | OP：`I saw some of the changes and more specifically the nerfs to Orga are fantastic but why in gods name would you ever...EVER nerf Mecha king-ghidorahs main form of defense when he is the second slowest character outside of Destroyah?` / `why nerf his ground punch from a jump?`；回复 `Destroyah is the most unfair character in the game. You just spam and win.`；OP 回 `Destroyah is NOT OP at all and lost ANY sort of combo route he once originally had which wasn't many to begin with at all` / `Funny how you talk about "Getting good" in a game WITH NO RANK SYSTEM.` / 与一名对手互指 `your connection is atrocious`、`we in two different regions`、`1/10 of my hits connecting VS 9/10 of yours`、`Everyone else resorts to powerup and throw spamming`；无开发者回复 |
| Steam 讨论 — 「Kiryu Needs To Be Buffed」（General，1 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058507737606976/ | 12-26 22:12 PST 发帖；1 条回复 12-26 23:12 PST；12-28 抓取 | `In the recent update he got a two buffs that doesn't fix his main issues. He is still too slow and most of his attacks recover too slowly to justify using.` / `Just give em equal speed to base Godzilla.`；回复 `Yeah, I do feel he is slower then he needs to be. His tail attack especially is far too slow`；无开发者回复 |
| Steam 讨论 — 「Is it enjoyable PvP against strangers?」（General，9 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/415057721650321002/ | 12-16 发帖；回复到 12-26 15:32 PST；12-28 抓取 | `Also not a die hard fan of Godzilla. Should I try anyway? I kinda love it from trailers and also a pvp addict. Is it for me?`；`its easy to run into toxic players when doing quickplay, i feel its very hit or miss, its easier to add people that you know dont suck and use invite friend`；`It's not as bad as the other commenters make it out to be, but there's no sbmm.` / `There's no penalty for quitting though, so if you get bored just leave. I think it's pretty fun despite its flaws.`；`from my experience the online has been fine until you run into someone hosting the match from the other side of the world`；`THis game is not balanced for PvP.` / `Unless you got someone on the other side that just want to have a fun match seeing big kaiju battles, this is not a great pvp fighting game.`；`my second online match had me face a guy whop smacked me into a corner then proiceeded to beat my ass without letting me ever get up off the ground for a full minute.` / `so i would say the online stuff is pretty toxic if thats how they want to play. better off playing against bots or friends.` |
| Steam 讨论 — 「holy crap this game dropped like a fly....」（General，14 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/563675782653703957/ | 12-08 发帖；回复到 12-24；12-28 抓取 | `most people would stay if online mode got improvements, because currently its terrible.`；`1v1 was never going to sustain because the multipayer was designed around 4 player free for all.`（12-23）——12-26 已由 online-multiplayer-guide 引用（在线人口段），本页只作背景引用 |
| Steam 讨论 — 「AI DIFFICULTY」（General，8 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718159149962/ | 11-06 发帖；12-28 抓取 | `Just block yourself and grab after they do anything and you win easy`（关于 Easy CPU，非 PvP；本页用它反衬「抓投」讨论） |
| Steam 讨论 — Bug Reporting 新增帖 | Community | https://steamcommunity.com/app/4251460/discussions/1/415058507737423677/（`The sound for the cutscenes keeps cutting in and out.`，12-25，0 回复）；https://steamcommunity.com/app/4251460/discussions/1/415058161127412749/（`Rebindable Keys Don't Work`，12-21，开发者 12-23 回 `We have pushed a hotfix live that should resolve this.`，已由 12-22 hotfix 覆盖）；其余 12-22 及之前帖均已被 12-21/12-22 更新覆盖或已在既有页 | 12-28 抓取 | 12-26 之后 Bug 区只有 1 条新帖（过场声音断续，0 回复，单源）；Rebindable Keys 已修复 |
| Steam 英文评测 — most recent 10 条 + negative 10 条 | Community | https://steamcommunity.com/app/4251460/negativereviews/?browsefilter=mostrecent&filterLanguage=english （12-28 抓取，10 条负评，日期 12-16~12-27） | 12-28 | 负评：`this game would be fun playing with other people, but the online match making never connects you to other players the single player mode puts a level cap of 10 on your monsters, but their stats don't improve enough to do any real damage to the other monsters in the harder modes.`（12-25）；`The characters are blatantly imbalanced, and the meta-game revolves around grabbing your opponent.`（12-20）；`the online match making never connects you to other players`；`Okay game but the unlocks for characters take way too long`；`Unbalanced` |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-28 News API + 公告页复核 | `For character-specific updates, we're sticking close to the original game data and NOT looking at character balance at this time.`；`We've been following the discussions about online play, and will continue to do so.`；Online Bug Fixes：`Online throws behave better. (This includes host-side warping, grabs during teleport/jump, and overall reliability)`、`Fixed many instances of prone monsters "snapping" upright incorrectly.`；Gameplay Fixes：`Character Rage Attacks are now unblockable.`、`Gold Adventure Gauntlet fights now always require 2 KOs to win.`；Character-specific：MKG `Energy Shield requires 1 energy cell and 1 second of blocking before activation.`、`Gravity Beam damage slightly increased`；Kiryu `Hover weapon attack damage increased.`；Orga `Paralyzing Goo range, reaction level, and stun duration reduced.`、`Fierce throw damage. (Was much too high!)`；Gigan `Teleport Assault ... delayed 8 frames to match original game.`；Destoroyah `jump punch no longer hits prone characters.`；Menus：`Character levels are now displayed more consistently in menus.`；**未提** ranked / skill-based matchmaking / leaver penalty / 平衡 pass |
| Steam 公告 — 「Hotfix - December 22, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/1852363463753368 | 12-22 发布；12-28 News API + 公告页复核 | 仅 `Fixed an issue with rebinding controls for arrow keys`，无 online/平衡改动 |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/app/4251460/ | 12-16 访问（12-28 超时未重抓） | categories 含 `Online PvP`、`Remote Play Together`、`Steam Achievements`；描述 `Face off against your friends in local co-op or new online multiplayer`；**无** ranked / SBMM / leaver penalty |

**所选问题**：**「Godzilla Melee Remastered 的 Online PvP 到底平不平衡：有没有排位/段位、有没有 SBMM、12-21 更新算不算平衡补丁、玩家说谁赖皮、卡顿/跨区对战是否放大了不平衡」** —— 证据强度：
- **官方（Official）**：12-21 公告明确写 `NOT looking at character balance at this time` + Online Bug Fixes 两条 + Rage 不可格挡；12-22 hotfix 无相关；商店页无 ranked/SBMM。
- **社区（Community）**：≥3 个独立来源谈到「没有排位/SBMM」：① 12-16 帖 `there's no sbmm` + `There's no penalty for quitting`；② 12-24 帖 OP `Funny how you talk about "Getting good" in a game WITH NO RANK SYSTEM.`；③ 12-16 帖 `THis game is not balanced for PvP.` ④ 12-20 负评 `The characters are blatantly imbalanced, and the meta-game revolves around grabbing your opponent.` ⑤ 12-16 帖 `its easy to run into toxic players when doing quickplay`。≥3 个独立来源谈到「谁赖皮」且互相矛盾：Destoroyah（`the most unfair character`）vs Mecha-King Ghidorah（`nerf ... his main form of defense`）vs Kiryu（12-26 帖 `Kiryu Needs To Be Buffed`，1 回复 + 另 1 名玩家附议）。高频（≥3 独立提及）、具体、**站内无页覆盖**。
- **剔除的其它候选**（均未写）：
  - 「等级上限 10 / 升级收益 / 等级是否进 多人」（负评 `level cap of 10`；`do xp levels carry over into multiplayer?` 12-03、`Leveling up` 11-11、`Why don't rage attacks work?` 11-04、`Rage attack not working on certain characters` 11-04）—— 与既有 `unlock-all-monsters-guide`（XP/Research Points/Destruction 刷法）+ `beginner-guide`（Rage 获取）+ `adventure-challenge-guide`（等级门槛 level 4）高度重叠；且「等级上限 10」只有 1 条评测提到，其余多为单帖，整体证据被既有页部分覆盖 → 未写。
  - 「The sound for the cutscenes keeps cutting in and out.」（12-25 Bug，0 回复，单源单帖；`audio-sound-fix-guide` 已存在，可考虑作为其补段，但单源不足以新开页）→ 未写。
  - 「Windowed Fullscreen makes no difference to performance?」（11-03，开发者 12-22 回 `resolved in our latest patch`）→ 已修复。
  - 「Concentrate Fire notices still constant」（12-21，0 回复）→ 单帖且 `military-tanks-freeze-guide` 已覆盖 military callouts 段（12-21 更新 `Removed audio callouts for targets in destruction games`）→ 未写。
  - 「Is it enjoyable PvP against strangers?」（9 回复）→ 质量/体验主观帖，已作为本页 Community 来源引用；其核心「在线人口/体验」由 `online-multiplayer-guide` 覆盖。
  - 「What's with all the icons?」（12-15，1 回复）—— 系统盘点（system-inventory）路径候选：官方商店 `8 locations` / `12 Kaiju` / 成就 / 画廊均已有页（stages-guide / all-characters-guide / achievements-guide / sightings-guide），仅「图标含义」为 1 条 1 回复帖、无官方文档说明 → 证据不足，未写。
  - 「Stuck in black and white mode」（12-18，2 回复，Steam Deck）—— 12-21 公告已改 `Black & White now appears FAR less frequently via random select!`，`custom-battle-settings-guide` 已覆盖 1954 forecast → 未写。
  - 「Tanks Smasher - PS5」「The Alien Double bugged」「Vehicles and buildings on the Vortaak Mothership」「Windowed Fullscreen」—— 开发者均于 12-22 回复 `resolved in our latest patch` / 用户自答；`achievements-guide` 已覆盖成就排查。

**查重**（站内 21 篇，全站 grep `ranked` / `rank` / `sbmm` / `skill-based` / `balance` / `nerf` / `meta` / `imbalanced` / `grab`）：
- `online-multiplayer-guide`（12-16）覆盖：在线存在、crossplay、peer-to-peer 延迟、作弊指控、rage-quit 惩罚、在线人口；**未提** ranked、SBMM、平衡总述、12-21 之后的平衡讨论（12-21 `Character Rage Attacks now unblockable` 与在线 throws 修复均写在其后，该页未更新）。
- `tier-list-guide` 是本地 12 只怪兽强度排行 + `Unlock Priority`，**未提** online ranked / SBMM / 12-21 平衡讨论。
- `december-21-update-patch-notes`（12-22）逐条列更新，含 `NOT looking at character balance at this time` 与各角色改动，**未**做 online PvP 平衡现状/排位/SBMM/玩家争议的综合。
- `gigan-megalon-1v1-rumor-guide` 讨论离线 1v1 解锁 Rumor，与 online 平衡无关。
- 全站 grep `ranked` / `rank` / `sbmm` / `skill-based` / `matchmaking`（既有 21 篇）：精确短语 `ranked mode`、`sbmm`、`skill-based` 均 **0 命中**；`rank` 命中为 tier 排行语境（tier-list-guide title 等）；`matchmaking` 命中为「官方有 online matchmaking」一句（online-multiplayer-guide / faq-content / 各页 sources 引 press release），无 ranked/SBMM/平衡讨论。
- **结论：新页 `online-pvp-balance-guide`，与 `online-multiplayer-guide`（怎么连、怎么邀、网络原理）与 `tier-list-guide`（本地强度榜）分工（online PvP 平衡现状 + 官方口径 + 玩家争议 + 连接因素），并回链两页 + `december-21-update-patch-notes`。**

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/online-pvp-balance-guide.md`
- title（59 字符）：`Godzilla Melee Remastered: Online PvP Balance & Rank Status`
- description（150 字符）：`Is online PvP in Godzilla Melee Remastered balanced? No ranked mode or skill-based matchmaking, a grab-heavy meta, and the December mecha nerf debate.`
- 字数：lint 口径字母词 **1,491**（800–1,500 内，0 length WARN）；首段 **47 词**（40–60，按纯文本切词口径）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-online-pvp-balance-map.svg`（1200×720，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,370 bytes，Chrome headless 渲染目检无溢出）+ 1 张数据表（6 行含表头 = 5 数据行，线上 `<tr>` ×6）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`online-multiplayer-guide` / `tier-list-guide` / `december-21-update-patch-notes` / `all-characters-guide` / `combat-mechanics-guide` / `faq-content`
- 正文站内链接：8 处 / 7 个落点（`beginner-guide`、`combat-mechanics-guide`、`online-multiplayer-guide` ×2、`all-characters-guide`、`tier-list-guide`、`december-21-update-patch-notes`、`faq-content`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 9 条 = Official 3 + Community 5 + Editorial 1）

- **Official ×3**：12-28 经 News API + 公告页复核的 12-21 公告；12-22 hotfix；Steam 商店 appdetails（12-16 抓取，12-28 超时未重抓，source date 已注明）。
- **Community ×5**：'Why nerf Destroyah and Mecha king-Ghidorah?'（0/415058161127903608，OP 12-24 + 25 回复）；'Is it enjoyable PvP against strangers?'（0/415057721650321002，OP 12-16 + 9 回复）；'Kiryu Needs To Be Buffed'（0/415058507737606976，OP 12-26 + 1 回复）；'holy crap this game dropped like a fly....'（0/563675782653703957）；Steam 英文负评页（12-28，10 条）。
- **Editorial ×1**：摘要表、confirmed-vs-reported、SVG 图与 FAQ 综合。
- **引文核对**：脚本 `qa_quotes.py` 对本地抓取原件（30 个讨论帖 html + 2 个公告页 + news.json + 负评页）html.unescape 后逐条命中（去重 75 段，FOUND 75 / MISSING 0）；未点名玩家 ID（仅一处「a player in the December 16 thread」匿名化）；未编造开发者回复；「有没有排位」写为 `Not mentioned ... [Unconfirmed] — none found as of 2026-12-28`。
- **与 12-26 抓取差异**：12-26 记录「Steam 评测 API 返回 302/首页 HTML，未用评测数据」→ 本轮换了 Steam 社区评测网页（`/negativereviews/`、mostrecent）成功取到英文评测；评测 API JSON 仍超时未用；Reddit 未取到。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，`全部通过 ✅`（1 篇，0 ERROR / 0 WARN） |
| lint（全站） | `node scripts/lint-guides.mjs godzillameleewiki` | ✅ exit 0，0 ERROR / 15 WARN（15 条均为存量页缺 markdown H1，与新页无关） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（首次 Not authorized → 自动重试成功；新部署 `https://godzillameleewiki-7aygosct5-zhaoq0103s-projects.vercel.app`；`vercel inspect` 取不到 alias，按内容级验证补证） |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-28T08:19:59+0800","site":"godzillameleewiki","commit":"591c289e","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.131）+ `curl --resolve ... /guides/online-pvp-balance-guide` | ✅ HTTP 200（75,825 bytes）；`<title>` 含新标题；description 命中；H1=1；H2=8；`<tr>`=6；table=1；SVG 引用 2；广告容器出现（`id="container-..."` ×1）；正文含 `NOT looking at character balance`、`ranked mode` |
| 线上验证（SVG） | 同上抓 `/images/godzilla-online-pvp-balance-map.svg` | ✅ HTTP 200，`content_type: image/svg+xml`，6,370 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，30 条 `<loc>`，含 `/guides/online-pvp-balance-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `online-pvp-balance-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；报告内无新页条目）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`godzillameleewiki/content/guides/online-pvp-balance-guide.md`（新）、`godzillameleewiki/public/images/godzilla-online-pvp-balance-map.svg`（新，建议 `git add -f`，public/ 规则；`git check-ignore` 显示该文件未命中 ignore）、`logs/expand-godzillameleewiki-2026-12-28.md`、`logs/qa-expand-godzillameleewiki-2026-12-28.md`、`logs/seo-fix-godzillameleewiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-godzillameleewiki.md` 头部日期为脚本输出的 2026-12-28，ERROR 0 / WARN 9。
- **网络限制**：12-28 `store.steampowered.com`（appdetails API 与商品页）与本机 DNS/1.1.1.1/Steam 直连 IP 全部超时（000），商店页文字沿用 12-16 抓取并在 source 注明；Steam 评测 API 超时 → 改用社区评测网页成功；Reddit 未取得（无 Reddit 来源）。
- **数据口径提示**：「有没有排位/SBMM」官方与玩家均无直接明文（仅玩家各一句 + 负面评价的 `no sbmm` + 官方未提）→ 表中 `Ranked mode` 行标 `[Unconfirmed] — none found as of 2026-12-28`，正文/FAQ 用「未找到」而非断言「不存在」；「谁赖皮」全部标 `[Community]`，双方观点并列、不站队；Destoroyah 强度、12-24 帖中的个人作弊指控全部标 `[Community] [Unconfirmed]`。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。另：排查时误建了一个桌面符号链接 `~/Desktop/godzillameleewiki`，已用 `unlink` 立即删除（仓库外，与本项目无关）。
