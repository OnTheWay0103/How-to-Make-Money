# 扩充记录 — sephiriawiki（2026-12-29）

> 任务编号：EXPAND-2026-12-29-sephiriawiki
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `skip-cutscene-dialogue-guide`）
> Gate：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1162 状态=加码`）

## 1. 选题依据（complaint-driven 为主 + system-inventory 复核）

2026-12-29 抓取：Steam 讨论区 General 列表第 1–3 页 + Bug Reports 列表第 1–3 页（各 15 帖/页，`fp=1..3`），逐帖抓取 15 个主题帖全文（页面 12-29 04:03 抓取）；Steam 负评测列表 `negativereviews/?browsefilter=mostrecent&l=english`（10 条，11-04 → 12-04）+ `browsefilter=toprated`（10 条）+ 最近评测 `reviews/?browsefilter=mostrecent`（10 条，12-27 → 12-28）；Steam News API（`ISteamNews/GetNewsForApp/v2`，appid 2436940，count=200 → 114 条全量，2024-06-10 → 2026-12-04）；Steam 官方 RSS（10 条）；Steam News 页面（50 条 events）；置顶官方 Technical Support FAQ 帖；Steam 讨论区搜索（`/discussions/search/?q=`；随后被 429 限流）；Reddit 403 不可达，无 Reddit 来源。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `AI Disclosure`（General，15 条回复，页面显示 21 replies） | Community | https://steamcommunity.com/app/2436940/discussions/0/362140603072383559/ | 12-18 OP，回复至 12-25；12-29 抓取 | OP：`Hey, just learned that this game has used AI for translation. There is never a reason to do this, and I will be refunding it as I would not have bought the game had I known you've done this. Please consider this for the future.`；回复：`It wasn't present when I first bought the game. It was added afterward.`；`tbh I don't know the extent of the AI usage, but the Spanish translation doesn't really make sense sometimes`；`Ai translation isn't generative ai.`；`with a common sense reading of "AI tools were used for parts of the translation."`；`I am against people using Generative AI. Machine-learning is different` |
| Steam 负评测（35.0h，4 Dec 2026） | Community | https://steamcommunity.com/app/2436940/negativereviews/?browsefilter=mostrecent&l=english | 12-04；12-29 negative 列表 | `The page discloses AI usage for the game to assist in Translation to different languages. Terribly sad, too, considering how nice the game is.` |
| Steam 负评测（29.0h，11 Nov 2026） | Community | 同上 | 11-11；12-29 | `Product received for free pls add a skip button to all the cut scene, story is so ... and boring ... unavoidable cut scenes` |
| Steam 讨论 — `I know a lot of JRPG style story I don't care about`（General，6 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/682988830378257365/ | 12-18 2025；12-29 抓取 | OP：`Let me hit things with swords. I don't play twin-stick roguelites for the story.`；回复：`you can skip dialogue by pressing esc.`；`The story makes up less than 5% of gameplay, you can just button mash through it to reduce that to 1%` |
| Steam 讨论 — `does coop progress story?`（General，2 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/596271369016097093/ | 2025-04-05；12-29 抓取 | `The story will continue normally as soon as you go back to the village in a multiplayer game.` |
| Steam 讨论 — `There are some pretty dumb mechanics in this game ..`（General，4 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/592939955001702659/ | 2026-08-31；12-29 抓取 | `the camera close-up on a boss which suddenly started talking like there will be some kind of cut-scene (I could even press space to advance the dialogues) and said boss just start hitting me while I stand there thinking it's all scripted`；回复：`the game has multiple forced "deaths" at the end of runs for story reasons.` |
| Steam 讨论 — `Am I stuck because of a bug? I can't progress the story any further...`（General，3 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/567049339876151996/ | 2026-10-24；12-29 抓取 | `I'm currently stuck at the "Enjoy the Peace" objective`；回复：`There's a bunch of small white rift around the map you need to interact with` |
| Steam 讨论 — `Stuck at chapter 5 "Enjoy the peace"`（General，4 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/588434161796170224/ | 2026-08-05；12-29 抓取 | `Some of the rifts had a cutscene, while others just showed some light.`；回复：`The white screens and no images are intended` |
| Steam 公告 — `0.11.7 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1830163047257153 | 2026-04-16；12-29 News API | `Fixed an issue where skip cutscene messages appeared in situations where cutscenes could not be skipped.` |
| Steam 公告 — `1.1.0 Beta Update` | Official | https://store.steampowered.com/news/app/2436940/view/694276363007295839 | 2026-10-29；12-29 News API | `In Chapter 6, the defeat cutscene can now be skipped if you have defeated the boss before.`；`Toned down the screen flash in the defeat cutscene.`；`Fixed an issue where some dialogue was positioned incorrectly in a Khael quest cutscene.` |
| Steam 公告 — `1.0 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1839676055887303 | 2026-07-31；12-29 News API | `5 new languages (Thai, German, French, Polish, Swedish) have been added.`；`We are still refining translation quality — please report anything that reads awkwardly and we'll address it.`；`Support for 12 languages · online co-op for up to 4 players` |
| Steam 公告 — `Update 0.5.0` | Official | https://store.steampowered.com/news/app/2436940/view/1791580426094550 | 2025-02-17；12-29 News API | `(Machine translation may not translate proper nouns correctly. We appreciate your understanding.)` |
| Steam 公告 — `1.0.31 Update` / `1.0.23 Update` / `1.0.24 Update` / `0.11.5 Update` / `0.11.4 Update` | Official | /692020124159312086 · /692016318956701776 · /1840310314344750 · /528750051218949255 · /528749598024401184 | 2026-09-10 / 08-04 / 08-07 / 04-03 / 03-30；12-29 News API | 1.0.31：`the earthquake cutscene in Chapter 6 would play again after visiting another area`；1.0.23：`Improved some issues where story progression could occasionally become blocked.`；1.0.24：`holding down the attack key before a cutscene played would cause attacks to continue during the cutscene`；0.11.5：`tutorial pop-ups appeared during some cutscenes`；0.11.4：`other players could occasionally be pushed out of the world when event cutscenes played during multiplayer` |
| Steam 公告 — `1.1.5 Update` | Official | https://store.steampowered.com/news/app/2436940/view/694279538276827979 | 2026-12-04；12-29 News API + 公告页 | 无 cutscene/story-skip 条目；日志路径 `AppData / LocalLow / TEAMHORAY / Sephiria`、`Player.log` / `Player-prev.log` |
| Steam 置顶 — `Sephiria Technical Support FAQ`（TEAM HORAY） | Official | https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/ | 置顶 2025-08-25；12-29 抓取 | 覆盖更新、驱动、完整性校验、手柄、存档、崩溃、联机、日志；无 cutscene / skip 条目；For Other Issues：`team.horay.game@gmail.com` |

**所选问题**：**「Sephiria 能不能跳过过场动画/对话——skip 提示何时出现、ESC 跳对话（社区习惯）、联机剧情怎么进行、AI 翻译披露争议」**。≥5 独立 Steam 讨论帖 + 2 条负评测 + 9 条官方公告/FAQ（≥3 独立来源）；题目具体；站内 50 篇全站 grep `skip cutscene` / `skip dialogue` / `cutscene` 仅命中文案中的 "skip artifact/chest" 与 `chapter-guide` 的 Rift cutscene 一句，无一篇讲「跳过过场/对话/剧情」的 how-to。

**system-inventory-driven（第二条路径，复核）**：官方公告里的 story/cutscene 相关条目（0.11.4 / 0.11.5 / 0.11.7 / 1.0.23 / 1.0.24 / 1.0.31 / 1.1.0）对比站内 50 篇：「cutscene」命中 4 篇（chapter-guide、stuck-soft-lock-recovery-guide、sephiria-achievements-guide、patch-1-0-31-build-changes-guide），均为情节片段；「skip 过场/对话」0 命中；「AI disclosure」0 命中（全站 grep `disclosure` / `generative` 0 命中）。具备可写素材。

**同轮其它候选的取舍**（未写，留作后续轮）：
- `Defeated Hard Mode 50, now what?`（12-11，6 回复）—— 已被 `endgame-guide` / `hard-mode-guide` / `sephiria-achievements-guide` 覆盖「H50 之后做什么」。
- `Destiny Progression 99%`（11-14，3 回复）—— 单帖 + 1 条「新节点」回复，不足 ≥3 独立来源（昨日已列）。
- `Frost Relic what is it?`（11-18，6 回复）—— 单帖讨论 Glacier 的 Frost Relic 组合，证据面窄。
- `Potions in multiplayer`（12-02，13 回复）—— 单帖，且与 `coop-guide` 部分重叠。
- `Mouse Button 1 stops working intermittently`（12-01，3 回复）、`Double Attack Triggers`（12-02，0 回复）、`Grimoire Tutorial blocked by items`（12-04，0 回复）—— 单个 bug 帖，不足以成页。
- `Star mod tier 80+ completion`（12-05，5 回复）—— Workshop mod 相关，模组名不唯一（回复自己都说 There are tens of mods with Star in the name），不可写。
- `Controller doesn't work on Mac`（16 回复，12-26 新回复）—— 已被 12-24 `mac-controller-not-working-guide` 覆盖。
- `Please add Point Shop Items!`（1 回复）、`local co-op`（0 回复，12-05）、`Shooting Star on Pause Menu?`（0 回复）—— 建议/提问，非可写玩法题。
- `AI Disclosure`（列表显示 21 replies）本身是争议讨论、非纯玩法题；本轮把它作为**附节**写进「跳过过场/剧情」页（同属「过场/剧情停顿时玩家想跳」的语境），主问题仍是「跳过 cutscene / dialogue / story」；正文按官方 vs 玩家说法分层，未替任何一方下结论。

**查重**（站内 50 篇，全站 grep `skip cutscene` / `skip dialogue` / `skip story` / `cutscene` / `genai` / `disclosure`）：
- `chapter-guide` 只讲白屏 rift cutscene（「white or image-free Rift scenes can be intentional」）与 v0.11.0 cutscene repetition fix。
- `stuck-soft-lock-recovery-guide` 只讲第 6 章开始「Talk to Rylie」回退与「do not change attributes... during a chapter transition or cutscene」。
- `patch-1-0-31-build-changes-guide` 只在 patch 1.0.31 条目里引用「Chapter 6 earthquake cutscene」修复。
- `sephiria-achievements-guide` 只在 Soul Plan 条目里提「talk to Perr → view tree cutscene → talk again」。
- **结论：新页 `skip-cutscene-dialogue-guide`，与 `chapter-guide`（章节流程）、`stuck-soft-lock-recovery-guide`（卡死恢复）、`photosensitivity-flashing-effects-guide`（闪烁安全）分工（「故事停顿 → 跳过方式」），正文互链；未改既有页（本轮无 related 回填）。**

## 2. 新页规格

- 文件：`sephiriawiki/content/guides/skip-cutscene-dialogue-guide.md`
- title（56 字符）：`Sephiria Skip Cutscene and Dialogue: What Works in Co-op`
- description（154 字符）：`Can you skip Sephiria cutscenes and dialogue? The skip prompt, ESC on dialogue lines, co-op story scenes and the official patch lines on skippable scenes.`
- 字数：lint 口径字母词 **1,574**（800–1,600 内，0 length WARN）；首段 **45 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 10，无跳级。
- 非文字元素：原创 SVG `public/images/skip-cutscene-dialogue-guide-flow.svg`（900×560，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,345 bytes）+ 2 张数据表（「Kind of stop」表头 1 + 4 数据行；「What the Patch Notes Say」表头 1 + 9 数据行；渲染 `<tr>` 合计 15）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，5 个均存在）：`chapter-guide` / `coop-lag-ping-hit-timing-guide` / `stuck-soft-lock-recovery-guide` / `photosensitivity-flashing-effects-guide` / `game-length-guide`
- 正文站内链接：5 个落点（`chapter-guide`、`coop-lag-ping-hit-timing-guide`、`stuck-soft-lock-recovery-guide`、`photosensitivity-flashing-effects-guide`、`game-length-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 18 条 = Official 10 + Community 7 + Editorial 1）

- **Official ×10**：`0.11.7 Update`（2026-04-16）、`1.1.0 Beta Update`（2026-10-29）、`1.0 Update`（2026-07-31）、`1.0.31 Update`（2026-09-10）、`1.0.23 Update`（2026-08-04）、`1.0.24 Update`（2026-08-07）、`0.11.5 Update: Training Grounds`（2026-04-03）、`0.11.4 Update`（2026-03-30）、`Update 0.5.0`（2025-02-17）、置顶 Technical Support FAQ（2025-08-25 置顶，2026-12-29 访问）。
- **Community ×7**：`I know a lot of JRPG style story I don't care about`（2025-12-18）帖、`does coop progress story?`（2025-04-05）帖、Steam 负评测列表（English negative-only，11-11 与 12-04，引文合集）、`There are some pretty dumb mechanics in this game ..`（2026-08-31）帖、`Am I stuck because of a bug? ...`（2026-10-24）帖、`Stuck at chapter 5 "Enjoy the peace"`（2026-08-05）帖、`AI Disclosure`（2026-12-18→12-25）帖。
- **Editorial ×1**：故事停顿三种形态示意图 + 检查顺序 + 联机要点综合。
- **引文核对**：正文 25 段完整引号片段 + 2 段省略号拼接对 12-29 抓取原件（News API JSON / 讨论 HTML html.unescape 后 / 负评测 HTML / 置顶 FAQ HTML）归一化后逐条命中（27/27）；`AI tools were used for parts of the translation.` 为该帖回复中引号内原话（帖中作 `"AI tools were used for parts of the translation."`）；不点名玩家 ID（评测 URL 只作来源），未编造开发者回复；「ESC 跳对话」明确标为 player-reported 非官方 binding；「AI tools disclosure」明确标为 player report 非官方自述。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0，新页 0 ERROR / 0 WARN（另 3 条 `.h1` WARN 为存量页 `coop-guide` / `game-length-guide` / `inscriptions-guide`） |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ `✓ sephiriawiki 无模板残留`，exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site sephiriawiki --json` | ✅ exit 0，ERROR 0 / WARN 92（均存量，新页 0 条） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0（64/64 static pages，`/guides/skip-cutscene-dialogue-guide` 已生成；产物 H1=1、H2=10、tables=2、tr=15、SVG 引用 2、可见广告容器 1） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` | ✅ exit 0；新部署 `https://sephiriawiki-mrsk4ani7-zhaoq0103s-projects.vercel.app`（`dpl_Cc9w1fmSVA7So5kU1t4yjK4SHdGc`，status Ready）；脚本内 `vercel inspect` 取不到 alias（打「未知」）→ 手工 `vercel inspect sephiriawiki.vercel.app` 返回同一 deployment（alias 指向本部署，Ready）；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"`（04:13:01） |
| seo-check（线上） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 103（均存量；报告中 `skip-cutscene` 0 条）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig +short @1.1.1.1 sephiriawiki.vercel.app`（64.29.17.131）+ `curl --resolve ... /guides/skip-cutscene-dialogue-guide` | ✅ HTTP 200（86,046 bytes）；`<title>` = `Sephiria Skip Cutscene and Dialogue: What Works in Co-op · Sephiria Wiki`；description 命中；H1=1；H2=10；tables=2；`<tr>`=15；SVG 引用 2；可见广告容器 1；canonical 指向自身；`Three Kinds of Story Stop` / `skip cutscene messages appeared` / `AI Disclosure` 命中 |
| 线上验证（SVG） | `curl --resolve ... /images/skip-cutscene-dialogue-guide-flow.svg` | ✅ HTTP 200，`image/svg+xml`，6,345 bytes（与本地字节一致） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，59 条 `<loc>`（= 51 篇 + 静态页），含 `/guides/skip-cutscene-dialogue-guide` 1 次 |
| `/guides` 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `skip-cutscene-dialogue-guide`；`/` → HTTP 200 |
| JSON-LD | 线上 HTML | ✅ `Article` 块 headline = 新 title，datePublished / dateModified = `2026-12-29` |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`sephiriawiki/content/guides/skip-cutscene-dialogue-guide.md`（新）、`sephiriawiki/public/images/skip-cutscene-dialogue-guide-flow.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-sephiriawiki-2026-12-29.md`、`logs/qa-expand-sephiriawiki-2026-12-29.md`、`logs/seo-fix-sephiriawiki.md`（脚本 `--report` 覆盖生成，头部日期为脚本输出的 2026-12-28）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-sephiriawiki.md` 头部日期为脚本输出的 2026-12-28，ERROR 0 / WARN 103。
- **网络限制**：Reddit 403 不可达，无 Reddit 来源；Steam 讨论区搜索端点 429（限流）；Steam 评测 API（appreviews）不可用，改用 `steamcommunity.com` 的 `reviews/` 与 `negativereviews/` 列表（各页分页参数被缓存，返回同一组 10 条）；`store.steampowered.com` 的 appdetails 需 `dig @1.1.1.1` 取 IP 后 `--resolve`，04:03 取到一次（21,405 bytes），之后连接失败（12 语言支持已由 1.0 公告复核）。
- **数据口径提示**：官方对「跳过」只到 0.11.7（skip cutscene message 只在可跳过时出现）+ 1.1.0 Beta（第 6 章 defeat cutscene 重复击败后可跳过）两条；「ESC 跳对话」为社区帖 22 Dec 2025 回复原话，正文与 sources 均标为玩家习惯、非官方键位表；「AI tools」披露来自玩家引述 Steam 页面说法，正文明确「本页未找到官方自述」；1.1.5（12-04）为最新构建，1.1.1–1.1.5 无 story-skip 条目。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
