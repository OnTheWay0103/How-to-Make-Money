# 扩充记录 — godzillameleewiki（2027-01-01 04:00 轮）

> 任务编号：expand-godzillameleewiki-2027-01-01-0400
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页；站点 27 → 28 篇）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1595 状态=加码`（exit 0）

## 1. 选题依据

2027-01-01 抓取：Steam 讨论区 General 列表 `fp=0..6`（7 页、105 行含重复页，约 105 个主题）；Bug Reporting 列表 `fp=0..3`（4 页，含 12-29「Audio not working.」、12-28「Stop Hitting Yourself trophy not progressing」、11-19「Mechagodzilla's Adventure challenge mode not awarding its sighting」8 回复、12-06「Kiryu Challenge mode bug」8 回复等）；Steam 讨论区搜索（本次可用）跑 `hidden treasure` / `sightings` / `sighting` / `achievement` / `challenge mode` / `mecha godzilla challenge` / `kiryu challenge` / `50% health` / `repair` / `gallery token` / `gallery items` / `pipeworks connoisseur` / `pipeworks superfan` 等；Steam News API（9 条，最新仍为 12-22 hotfix）；Steam appdetails（01-01 直抓成功，cc=us, l=english）；Steam 成就页 `steamcommunity.com/achievements/4251460`（01-01 直抓，含全球解锁率）；`GetGlobalAchievementPercentagesForApp` API（01-01 拉取，39 条）；PlayStation Blog 官方 fighter guide（01-01 直抓，无 gallery/sighting 内容）；社区 wiki `godzilladestroyallmonsters.wiki`（how-to-play、adventure、unlocks、getting-started 4 页 01-01 抓，无 sighting 内容）；`godzillamelee.wiki`（ja 解锁、成就、tips 页 01-01 抓，有 G-Force Coin 说明但无 Mechagodzilla sighting 的 50% 条件）；Atari 发售新闻稿（01-01 抓，无 gallery/sighting 内容）；Toku Society 指南（引用于玩家帖，原文站未抓到，未用）；Reddit 403（未用）；Wikipedia/其他评测站未取得（未用）。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Mechagodzilla's Adventure challenge mode not awarding its sighting」（Bug Reporting，8 回复，11-17 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/1/563673880625963626/ | 2026-11-17 发帖（7:06pm PST）；回复 11-18；01-01 抓取 | OP：`his challenge mode is supposed to award a sighting. But I've completed this mode 9 different times, to the absolute best of my ability, and still no unlock.` 回复：「when you get to the Kiryu fight you need to beat him with more than 50% of your health still intact. Getting the green repair kits is essential for this round but can be difficult because it is random if the UFO spawns the repair kit or a different powerup. Try to also avoid causing too much destruction on the city so that the military does not focus on you.If you are able to do this the next round will be against Orga on the Vortaak Mothership. I believe you also need to beat Orga with more than 50% of your health remaining. After that you will reach the final round, a fight against both King Ghidorah and Mecha-King Ghidorah. Beating them will award you the sighting for Mechagodzilla. This can be a very difficult challenge so I do recommend switching the AI to easy.」OP 确认：「Ok, so its not bugged, just not explained what you actually have to do.」与「Alright, it worked! Thank you so so much! I now have 100% completion, finally blessedly. This thread is now closed!」 |
| Steam 讨论 — 「Sightings Help」（General，7 回复，11-23 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/563674159937652836/ | 2026-11-23 发帖（4:38pm PST）；01-01 抓取 | 回复：「Oh, from Challenge adventure mode for each monster! Some of them are actually not very obvious however, for Mechagodzilla's for example you need to finish every match starting from Kiryu with a minimum of 50% health. Otherwise, it will just end but you haven't actually beaten the challenge and all its stages. No idea why they designed it that way.」；另一回复「Yeah its not very well thought out.」 |
| Steam 讨论 — 「"Hidden Treasure" achievement」（General，3 回复，12-30 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058738460157887/ | 2026-12-30 发帖（6:15pm PST）；回复 12-31；01-01 抓取 | OP：「How do I get the "Hidden Treasure" achievement? I've already unlocked the other two: "Pipeworks Connoisseur" and "Pipeworks Superfan." I'm still missing one sighting in the G-Force Lab.」回复：「You have to beat Mechagodzilla's Challenge mode. To do that, you have to actually finish the match with Kiryu at 50% health or higher, so focus on the repair powerups.」OP 稍后：「Alright, I've got all the sightings now—thanks for that.」 |
| Steam 讨论 — 「Gallery Coins」（General，10 回复，11-05 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718158985791/ | 2026-11-05 发帖；01-01 抓取 | 回复：「Some are actually unlocked not from gallery tokens, but from finishing the challenge mode version of Adventure for each Monster. It will be something related to said monster.」；另一回复：「I've found two so far, and honestly, I don't think they are hidden in specific buildings. I think they are random like the G Coins in single player」 |
| Steam 讨论 — 「How to get hidden Treasure achievement?」（General，5 回复，11-05 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718158980853/ | 2026-11-05 发帖；01-01 抓取 | OP：「i get coin but achievement not unlock」；回复：「Was it a red-and-white coin?Try doing a custom battle on Monster Island on Medium/Hard and destroying the stone towers (NOT the ones surrounding the lava pit)」 |
| Steam 讨论 — 「Need help finding a specific sighting」（General，32 posts，11-16 发帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/563673525951870555/ | 2026-11-16 发帖；01-01 抓取 | 关于 Mechagodzilla sighting 在已完成全部 Adventure challenge 后仍缺失：「Its not like the game keeps track of that for me, I have to remember them all by myself.」；回复建议「Osaka Industrial with Godzilla and Tokyo Complete with Godzilla」与改怪物数量；帖未解决 |
| Steam 成就页（全 39 成就 + 全球解锁率） | Official | https://steamcommunity.com/achievements/4251460 | 01-01 抓取（同 `GetGlobalAchievementPercentagesForApp` API） | Hidden Treasure「Locate a hidden gallery token」= 14.2%；Pipeworks Connoisseur「Collect 20 gallery items」= 0.7%；Pipeworks Superfan「Collect 40 gallery items」= 0.5%；Kaiju's First Adventure「Complete Adventure Mode」= 70.1% |
| Steam 商店 appdetails | Official | https://store.steampowered.com/app/4251460/ | 01-01 直抓（cc=us, l=english） | 「Gallery items to unlock.」「Improved unlock system…gallery items in any order.」「Also includes additional single-player campaigns for each kaiju.」；无 challenge 条件说明 |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；01-01 News API 拉取 | 「Updated descriptions for game modes and sightings, to help guide unlocks.」「Made certain that throwable buildings don't fail to drop collectible objects.」；无 sighting 条件；News API 无更晚公告 |
| PlayStation Blog — fighter guide | Official（核对，无相关内容） | https://blog.playstation.com/2026/11/02/godzilla-destroy-all-monsters-melee-remastered-fighter-guide/ | 01-01 抓取 | 只有 Mechagodzilla 角色描述，无 gallery / sighting / challenge 内容 |
| 社区 wiki godzilladestroyallmonsters.wiki（how-to-play / adventure / unlocks / getting-started） | Community（核对） | https://godzilladestroyallmonsters.wiki/guides/how-to-play/ 等 | 01-01 抓取 | 无 sighting / hidden treasure 内容（只有能量与基础操作） |
| 社区 wiki godzillamelee.wiki（ja 解禁 / 成就 / tips） | Community（核对） | https://godzillamelee.wiki/ja/guide/unlock-characters/ 等 | 01-01 抓取 | 有 G-Force Coin 说明（Adventure 每关 1–3 枚），无 Mechagodzilla sighting 的 50% 条件 |

**所选问题**：**「Mechagodzilla 的 Adventure Challenge 为什么一直不给 sighting？Hidden Treasure 成就要什么？」** —— 证据强度：
- **高频 + 具体**：同一问题在 3 个不同帖子被反复提到、首个 bug 帖 8 回复且 OP 9 次未出后按回复成功（「I now have 100% completion」）；12-30 新帖再问一次同类问题，当天被同样答案解决（「I've got all the sightings now」）；11-23 帖也独立复述同一条件。
- **站内未覆盖（作为独立问题）**：站内 27 篇只有 `adventure-challenge-guide` 一张表里一行「Mechagodzilla | Sighting stayed locked after nine clears | Beat Kiryu and Orga at >50% health; then King Ghidorah + Mecha-King Ghidorah」，以及 `achievements-guide` 有一段 Hidden Treasure 的「coin 不是 sighting」说明；**没有**一篇回答「为什么一直不给 / 50% 怎么保 / Hidden Treasure 到底要什么 / 和 Coin 的区别」。全站 grep `50%` 只在 adventure-challenge 和 december-21 出现，无专页。
- **多源互证**：11-17 帖（detailed route）+ 11-23 帖（独立复述，boundary「minimum of 50%」）+ 12-30 帖（再次独立确认）三帖互证；与官方成就页描述（「Locate a hidden gallery token」）区分开。
- **有官方可锚定**：Steam 成就页给出 Hidden Treasure 的原文描述与全球解锁率（14.2% vs 0.7% / 0.5%）；商店 appdetails「additional single-player campaigns for each kaiju」；12-21 公告「Updated descriptions for game modes and sightings」。
- **GSC 侧证**：`hidden gallery token godzilla`（1 曝光、1 点击、位 5.0，落 `sightings-guide`）、`godzilla destroy all monsters melee remastered how to unlock sightings`（2 曝光，位 9.5）、`godzilla destroy all monsters melee remastered all sightings`（17 曝光，位 4.1，落 `sightings-guide` / `stages-guide`）—— 均为现有页未答的「sighting 怎么解锁」问题；`sightings-guide` 只覆盖 Coin 掉落，不覆盖 Challenge 奖励。
- **为什么选它**：是一个可直接回答的问题（「为什么不出 / 50% 规则 / Hidden Treasure 是另一回事」），有三帖独立复证 + 官方成就页原文，且能和已有 `sightings-guide`（Coin 侧）/ `achievements-guide`（成就侧）/ `adventure-challenge-guide`（挑战侧）保持分工不重复。
- **剔除的其它候选**：
  - 「Why nerf Destroyah and Mecha king-Ghidorah?」（12-30，35 回复）—— 与 `online-pvp-balance-guide` 重叠。
  - 「holy crap this game dropped like a fly....」（12-30，17 回复）—— 玩家数下降讨论，无官方素材，不写。
  - 「No Space Godzilla?!?!?!? R u crazy?!?」（12-30，10 回复）—— 愿望帖，无官方回应。
  - 「Paid DLC Kaiju or Skins?」（12-31，0 回复）—— 单帖愿望。
  - 「character for a dlc」（12-31，17 回复）—— 同样愿望帖，无官方素材。
  - 「Mecha Kiryu Bug」（12-30，4 回复）—— `rage-attack-locked-guide` 同主题。
  - 「Remove Rodan」（12-30，1 回复）、「Godzilla 1954....」（12-31，0 回复）—— 单帖/愿望。
  - 「What do you guys think of the new balancing update?」（12-28，12 回复）—— 已在 `december-21-update-patch-notes` 覆盖。
  - 「Is it enjoyable PvP against strangers?」（12-28，13 回复）—— 与 `online-multiplayer-guide` 重叠。
  - 「Cheat Codes!」（11-24，16 回复）—— `custom-battle-settings-guide` 已写明 cheat codes 没被 remaster 保留（review 引文），无新内容。
  - 「Godzilla's ↑-A attack never seems to land right???」（11-22，5 回复）—— 单帖技术问题，无官方回应/无第二独立来源。
  - 「Anguirus London Gallery Token」（11-14，9 回复）—— 已有 `sightings-guide` / 不用新页。
  - 「Gallery Tokens」（11-04，0 回复）、「Where to find the hidden gallery token」（11-07，0 回复）—— 无有效回复。
  - Bug Reporting 12-22~12-29 新帖（不可格挡、Vortaak 母船场景、传送卡地图、Adventure Completion Crash 等）—— 多数已在 `controller-rebinding-guide` / `audio-sound-fix-guide` / `adventure-challenge-guide` 覆盖，或单帖无第二来源。

**查重**（站内 27 篇，grep `50%` / `Hidden Treasure` / `repair kit` / `gallery token`）：
- `adventure-challenge-guide`：Mechagodzilla 一行表 + 一段（「Sighting stayed locked after nine clears ...」）→ 本页只做**引用**（回链），细节（为什么失败、怎么保 50%、和 Coin 的区分、Hidden Treasure 描述）不在该页。
- `achievements-guide`：Hidden Treasure 一段（跟 coin 有关）+ 成就表 → 本页不重复「coin 类型」建议，只讲 achievement 原文描述与 rarity，并回链成就页。
- `sightings-guide`：Gallery Coins 掉落（建筑 / Adventure / Adventure Classic）→ 本页只覆盖「Challenge 奖励侧」，并回链 sightings-guide。
- `december-21-update-patch-notes`：12-21 完整 patch notes → 本页只引「Updated descriptions for game modes and sightings」一句。
- 其余页无 50% / Hidden Treasure / repair kit 内容。
- **结论**：无一篇专门回答「Mechagodzilla sighting 为何不给 / Hidden Treasure 要什么」，新页不复制原句，回链 5 个落点（sightings / achievements / adventure-challenge / december-21 / military-tanks），related 6 个。

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/mechagodzilla-sighting-hidden-treasure-guide.md`
- title（60 字符）：`Godzilla Melee Remastered: Mechagodzilla Sighting & Treasure`
- description（153 字符）：`Mechagodzilla's Adventure Challenge sighting stays locked? Steam players say finish Kiryu and Orga at 50% health or more, and what Hidden Treasure needs.`
- 字数：lint 口径字母/词 **1,470**（800–1,500 内，0 length WARN）；首段 **60 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 9 / H3 2（另有模板 H3 ×2 和 H4 ×1），无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-mechagodzilla-sighting-challenge-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，8,726 bytes，Chrome headless getBBox 量测 55 个 text 无溢出/无贴边）+ 2 张数据表（表 1「Reported condition」头+5 数据行=7 `<tr>`；表 2「Confirmed vs. Reported」头+7 数据行=9 `<tr>`；合计 14 `<tr>`，线上 2 张 `<table>`）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`sightings-guide` / `achievements-guide` / `adventure-challenge-guide` / `december-21-update-patch-notes` / `military-tanks-freeze-guide` / `all-characters-guide`
- 正文站内链接：6 处 / 5 个落点（`sightings-guide` ×2、`achievements-guide`、`adventure-challenge-guide`、`december-21-update-patch-notes`、`military-tanks-freeze-guide`，均存在）
- 未改任何既有页（无 related 回填）

## 3. 来源清单（frontmatter `sources` 10 条 = Official 3 + Community 6 + Editorial 1）

- **Official ×3**：Steam 成就页 `steamcommunity.com/achievements/4251460`（01-01 抓取，同 `GetGlobalAchievementPercentagesForApp` API）；Steam 商店 appdetails（01-01 直抓，cc=us, l=english）；Steam 12-21 公告「First Major Update」（01-01 News API 拉取）。
- **Community ×6**：Steam 11-17「Mechagodzilla's Adventure challenge mode not awarding its sighting」（Bug Reporting，8 回复）；Steam 11-23「Sightings Help」（General，7 回复）；Steam 12-30「"Hidden Treasure" achievement」（General，3 回复）；Steam 11-05「Gallery Coins」（General，10 回复）；Steam 11-05「How to get hidden Treasure achievement?」（General，5 回复）；Steam 11-16「Need help finding a specific sighting」（General，32 posts）。
- **Editorial ×1**：汇总、步骤表、Confirmed vs. Reported 表、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（讨论帖 html、achievements.html、appdetails.json、news.json、ps-blog.html、godzilladestroyallmonsters.wiki 各页 html、godzillamelee.wiki 各页 html）`html.unescape` 后 Python 脚本逐条检索：正文双引号片段 29 段全部命中（3 段原为「名称 — 描述」拼接已改成「名称（描述）」写法后重跑 0 MISSING）；sources 内 30 余段引文逐条 FOUND；`achievement descriptions`（"Locate a hidden gallery token" 等）在 achievements.html 原文 FOUND；`Also includes additional single-player campaigns for each kaiju` 在 appdetails JSON 内 FOUND（原文首字母大写）；`Updated descriptions for game modes and sightings, to help guide unlocks` 在 news.json 原文 FOUND（原文首字母大写）。未点名任何玩家 ID；未编造开发者回复（本页未引用任何开发者回复）。
- 引文口径：Steam 回复原文有拼写错（`its not bugged`、`thats`、`you haven't`）照原样保留；`Alright, it worked!… I now have 100% completion` 用 `…` 节略中间句。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1595 状态=加码` |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（脚本显示「2 篇（本次改动）」= 本页 + 上一轮 `beam-clash-guide.md`（其 `updated: 2026-12-31` 命中脚本 UTC「今天」，非本轮改动；两篇均 0 ERROR / 0 WARN）） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 build | `cd godzillameleewiki && pnpm build` | ✅ exit 0，41 个静态页，含 `/guides/mechagodzilla-sighting-hidden-treasure-guide`；`.next/server/app/guides/mechagodzilla-sighting-hidden-treasure-guide.html`（78,356 bytes）h1=1、h2=9、h3=4、table=2、tr=14、SVG 引用 2、`container-` 2、canonical 指向自身、sitemap 36 条 `<loc>` 含该 slug |
| 本地 seo-check | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 本地 ad-slots | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 部署（第 1 次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0，`godzillameleewiki-itnby1cdm-…`；`logs/deploy-log.jsonl` 04:17:24 `status:"ok"`（脚本内 `vercel inspect` 3 次取不到 alias，按 Profile 内容级验证补证；随后手动 `vercel inspect` + DNS patch 确认 aliases 包含 `godzillameleewiki.vercel.app`） |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.3 / 64.29.17.3）+ `curl --resolve godzillameleewiki.vercel.app:443:<IP> /guides/mechagodzilla-sighting-hidden-treasure-guide` | ✅ HTTP 200（79,299 bytes）；`<title>` = `Godzilla Melee Remastered: Mechagodzilla Sighting & Treasure · Godzilla: Destroy All Monsters Melee Remastered Wiki`；description 153 字符命中（unescape 后）；H1=1；H2=9；H3=4；table=2；`<tr>`=14；SVG 引用 2；`container-` 2；canonical 指向自身；正文含 `when you get to the Kiryu fight you need to beat him with more than 50%`、`you have to actually finish the match with Kiryu at 50% health or higher`、`Locate a hidden gallery token`、`Confirmed vs. Reported`；两个 IP 均 200 |
| 线上验证（SVG） | 同上抓 `/images/godzilla-mechagodzilla-sighting-challenge-flow.svg` | ✅ HTTP 200，`image/svg+xml`，8,726 bytes，与本地文件 cmp 一致 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，6,512 bytes，36 条 `<loc>`，含 `/guides/mechagodzilla-sighting-hidden-treasure-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `mechagodzilla-sighting-hidden-treasure-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ **exit 0**，ERROR 0 / WARN 9（均存量：S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×3、L-DESC-LEN×1；新页 0 条 ERROR / 0 条 WARN）；无结构层 ERROR；报告头日期为脚本 UTC 输出 `2026-12-31` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| SVG 文本溢出量测 | Chrome headless getBBox 逐 text 量测（55 个 text） | ✅ 0 处溢出/贴边 |
| 引文核对 | 本地原件逐条检索 | ✅ 见 §3（全部 FOUND，0 MISSING） |
| 字数 / 首段 | lint 公式 | ✅ 1,470 词；首段 60 词 |

## 5. QA（quick，仅新页）

- 报告：`logs/qa-godzillameleewiki-quick.md` → **PASS**（0 🔴 / 0 🟡）。
- **虚构检测**：本页用到的游戏特有名词 —— `Mechagodzilla`、`Kiryu`、`Orga`、`King Ghidorah`、`Mecha-King Ghidorah`、`Vortaak Mothership`、`Hidden Treasure`、`Pipeworks Connoisseur`、`Pipeworks Superfan`、`green repair kits`、`UFO`、`Monster Island`、`Osaka Industrial`、`Tokyo Complete` —— 均出现在 01-01 抓取的原文中（§3 已逐条 FOUND）。没有编造武器/模式/角色名；没有把「50% 条件」写成官方确认（明确 `[Community]` + Confirmed vs. Reported 表写 Player-reported）；没有编造开发者回复。无 🔴。
- **一致性**：与 `adventure-challenge-guide`（Mechagodzilla 行「Beat Kiryu and Orga at >50% health; then King Ghidorah + Mecha-King Ghidorah」）一致 —— 同源（11-17 帖）；与 `sightings-guide`（Gallery Coins 是建筑掉落 / Challenge 不给 Coin）一致 —— 本页把它当 Coin 侧回链，不重复；与 `achievements-guide`（Hidden Treasure 与 coin 相关）不矛盾 —— 本页按官方成就页原文「Locate a hidden gallery token」；与 `december-21-update-patch-notes`（「Updated descriptions for game modes and sightings」）一致。
- **诚实标注**：`Confirmed vs. Reported` 表把 7 个断言分 4 档（Confirmed / Confirmed (Steam global) / Player-reported, poster-confirmed / Not supported / Unconfirmed）；「50% exactly or strictly above」写明 not confirmed；「A Challenge sighting can also spawn as a stage coin」写 Unconfirmed；无 CJK（全页 0 个汉字）；无 AI 套话；无机翻痕迹。
- **模板残留**：`check-site-residue` exit 0；无 TODO/FIXME/TBD/lorem；无 Hugo shortcode；related 为块状数组。
- **结论：PASS**（无 ERROR、无虚构、无模板残留、无 CJK）。

## 6. 备注 / 待主 Agent 处理

- **未 git commit / push**（按任务要求，主 Agent 统一提交）。本次新增工作区文件：`godzillameleewiki/content/guides/mechagodzilla-sighting-hidden-treasure-guide.md`（新）、`godzillameleewiki/public/images/godzilla-mechagodzilla-sighting-challenge-flow.svg`（新）、`logs/qa-godzillameleewiki-quick.md`（新）、`logs/expand-godzillameleewiki-2027-01-01-0400.md`（本文件）。
- **工具顺带改动的 logs/**：`logs/deploy-log.jsonl` 追加 1 行（04:17:24 `status:"ok"`）；`logs/seo-fix-godzillameleewiki.md` 被 `--report` 重写（仅头部日期 2026-12-30 → 2026-12-31，ERROR 0 / WARN 9 不变）。
- **并发进程动过的文件（非本轮）**：`logs/deploy-log.jsonl` 里 shiftatmidnightwiki / cpm2wiki / dragonswordwiki 的行；`keyword-results/`、`logs/daily-scan-*` 等 daily-scan 输出 —— 均未触碰。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页。
- **网络**：steamcommunity.com 经 `--resolve 23.193.225.9` 可达（讨论区列表/搜索/帖子/成就页/公告页均 200；公告页内容改为 JS 渲染、纯 HTML 抓不到正文，改用 News API）；store.steampowered.com appdetails 经 `--resolve 23.193.226.117` 200；api.steampowered.com News 经 `--resolve 23.44.5.16` 200，GlobalAchievementPercentages 经 `--resolve 23.44.5.96` 200（两个 IP 分工不同，需逐个试）；blog.playstation.com 200；godzilladestroyallmonsters.wiki 200；godzillamelee.wiki 200；gamespress 200；Reddit 403（未用）；Toku Society 指南未直抓（仅玩家帖引用，未列为 source）。
- **部署网络**：`vercel whoami` 无 DNS patch 时超时（api.vercel.com 解析到 76.76.21.21 连不通），用 `/tmp/vercel-dns-patch.cjs`（指向 76.76.21.61）后 `whoami` / `inspect` 正常；deploy 脚本内 `vercel inspect` 3 次未取到 alias（并发环境），之后手动 `NODE_OPTIONS=… vercel inspect godzillameleewiki.vercel.app` 确认 Aliases 含 `godzillameleewiki.vercel.app` 并指向本次 `godzillameleewiki-itnby1cdm-…`。
- **本轮抓取原件在 `/tmp/godz-20270101/`**（仓库外临时目录，未删）。
- **潜在双向内链**：新页 `mechagodzilla-sighting-hidden-treasure-guide` 回链 5 页；`sightings-guide` 当前是 GSC 里 `hidden gallery token godzilla`（1 曝光、1 点击）的落点，主 Agent 若想加速，可在其「Which Sightings Come From Stages and Challenges?」段加一条链到新页（本轮按「只新增，不改既有页」没有动它）。
- **未发现结构层 ERROR**。`logs/seo-fix-godzillameleewiki.md` 由 `--report` 覆盖生成（日期 2026-12-31，ERROR 0 / WARN 9，无新页条目）。
