# 旧站维护补页执行结果 2026-12-15

队列：`logs/maintenance/2026-12-15/queue.json`（132 条，12 站，PV>100 且状态=加码/维持）

## 已处理（5 个页面级事项，去重后覆盖 13 条同义/同意图行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| ironnestwiki | iron nest why should i use scout plane instead of the cheaper star shell（28 曝光，pos 10.25） | add-section（原判 new-page，站内已有侦察指南） | `/guides/reconnaissance-guide` + 修正 `/guides/tips-tricks-guide` | 新增 H2「Scout Plane vs Star Shell: Why Pay More for the Plane?」：开发者 Timo 在 Steam 讨论确认 scout plane 不触发 counter-battery timer、覆盖面大得多；star shell 会触发 timer 但给 yellow correction data；对比何时买哪种。顺手修正 tips 页旧的错误说法（原写 star shell 不触发 counter-battery） | 新增 6 行对比表（问题 / star shell / scout plane）+ 页面原有 5 行情报资产表 |
| monomoonwiki | monomoon elevator puzzle / monomoon elevator puzzle hint（自动补全，score 45） | add-section | `/guides/elevator-codes-guide` | 新增 H2「Elevator Puzzle Hint Ladder (Spoiler-Light)」：6 级渐进提示（找电梯→读面板→楼层密码→唤醒全部→79 顺序→金羽毛），标 [Editorial]，复用页面已引用的社区解法 | 新增 6 行 hint ladder 表 |
| mycopunkwiki | mycopunk codes / mycopunk computer code / mycopunk secret upgrades（自动补全，score 45） | new-page | `/guides/mycopunk-computer-codes` | 新页（1357 词）：无通用 master code；Ouroboros 28 房间击败 Amalgam 拿该员工 2FA ticket → 读 ticket 物品描述里的 code → 在 Roachard's computer / Mission Control 输入换该员工 exotic upgrade；随机码轶事、可复用规则、leading zero 修复、1.7.1 丢升级修复、Server Access Codes 区分、未确认清单 | 4 张表：6 步流程表、6 行排错表、5 行 patch 历史表，另有多张说明表（均 ≥5 行） |
| mycopunkwiki | mycopunk ouroboros extract / how to leave ouroboros mycopunk（26 / 16 曝光） | add-section | `/guides/missions-guide` | 新增 H3「How to Leave Ouroboros: Extract or Continue」：击败 Amalgamation 后 continue-or-leave vote 可 extract；房间清理货币用于 extract 选定升级；revive 耗尽则 run 结束无保留；1.9.2 修复击杀后无法继续的 bug；exit terminal 可能只是继续循环；Blitz 是否同机制记未确认 | 新增 6 行情境决策表（页面原有多张任务表） |
| sovereigntowerwiki | sovereign tower romance options list / rufus / ursula / gideon / gwendan romance guide（5 条自动补全，score 45） | add-section（队列 targetPage 部分判错：romance-guide 才是承接页） | `/guides/romance-guide` | 新增 H2「Romance Options by Knight」：10 行角色表，区分官方确认（1.2.0 把 Gideon / Gwendan full romance 锁到 Act 3；store/patch 提及角色）与社区/未确认（Rufus 状态冲突、Ligia/Oliver/Belladonna 玩家报告、Angelica 仅 flirt、Arlin 已婚）；1.2.0 Act 3 门控、Love Is All、多线恋爱警告 | 新增 10 行角色表（该页原无表格） |

附带修复：`sovereigntowerwiki/app/faq/page.tsx` 缺 `<h1>` 导致 `seo-check --live` ERROR（L-H1），已按同批站结构补 H1 + 导语并部署，现 ERROR 0。

## 跳过

主要跳过 26 组（详见 `skips.json`）：meta 已覆盖（voidbreaker multiplayer/mods/entity rifle、cpm2 drag race rewards、dirttown dedicated server、shift 多个人名/结尾/控制器/deer man/restocking bug、mycopunk tier list/upgrades 等）、无真实素材（greed test、scream trigger、tv tropes、monomoon ajax、sector id token）、错配噪音（fatal car crash、cpm 20cv、xeno crisis、sotn 等）、无官方来源不写（trainer/cheat）。

## 验证证据

- `lint-guides.mjs <site> --changed`：4 站全部通过（0 ERROR）
- `seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0，ERROR 0
  - ironnestwiki WARN 75 / monomoonwiki WARN 12 / mycopunkwiki WARN 11 / sovereigntowerwiki WARN 72（均为既有长度/canonical/词数 WARN；新页元数据 title 54 / description 155 / 本地词数达标）
- `check-ad-slots.mjs <site> --live`：4 站 exit 0
- 构建：4 站 `pnpm build` exit 0（ironnest / sovereign 的 `pnpm install` 因 ignored build scripts 返回 1，但既有 node_modules 下 build 成功）
- 部署：4 站 `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs ./deploy-wiki-site.sh <site>` exit 0（本机 api.vercel.com 死 IP 76.76.21.21，钉可用 IP 76.76.21.61）
- 线上复验（`dig @1.1.1.1` + `curl --resolve`）：
  - mycopunk `/guides/mycopunk-computer-codes` HTTP 200、H1=1、命中 Roachard ×6；`/guides/missions-guide` 200、H1=1、命中 continue-or-leave ×3；sitemap 含 `mycopunk-computer-codes`
  - monomoon `/guides/elevator-codes-guide` 200、H1=1、命中 Hint Ladder ×2
  - ironnest `/guides/reconnaissance-guide` 200、H1=1、命中 Scout Plane vs Star Shell ×2；`/guides/tips-tricks-guide` 200、H1=1、命中修正句
  - sovereign `/guides/romance-guide` 200、H1=1、命中 Romance Options by Knight ×2；`/faq` 200、H1=1
- 部署日志：monomoon/ironnest/sovereign 由脚本写入 `logs/deploy-log.jsonl`；mycopunk 的部署输出被 `head` SIGPIPE 截断未写日志，已核对线上 200 后补记一行（commit=d5c90fdd，status=ok）。
- 未新增/删除既有 URL，无 301 需求（唯一新 URL 为 `/guides/mycopunk-computer-codes`）。

## 剩余队列

132 条未删行；本轮 5 个页面级事项覆盖 13 条，剩余 119 条（含已跳过行）。

## 备注

- 队列对新站/大站覆盖判定仍偏宽松：多个 `new-page` 实际站内已有专页（ironnest 侦察指南、sovereign 角色页、mycopunk 角色/升级页），本轮按「站内已有可承接页 → add-section」处理，避免重复页。
- ironnest 旧 `tips-tricks-guide` 的「star shell 不触发 counter-battery」与开发者回复冲突，已修正并写进 sources，避免错误建议继续传播。
- SEO 报告按仓库规则写到 `logs/seo-fix-<site>.md`，未写 `.agent/`。

---

# 第 2 轮（02:10 队列：150 条，12 站）

队列：`logs/maintenance/2026-12-15/queue.json`（生成时间 2026-12-14T18:12:26.506Z，站点批次含 godzillameleewiki / warhammersurvivorswiki / aincradwiki 等 12 站）

## 已处理（5 个页面级事项，去重后覆盖 21 条同义/同意图行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| warhammersurvivorswiki | warhammer survivors tier list（275 曝光，pos 8.19）+ character tier list / weapon tier list / hero tier list 等 12 行 | add-section | `/guides/warhammer-survivors-characters` + `/guides/warhammer-survivors-weapon-evolutions` | 角色页新增 H2「Warhammer Survivors Character Tier List (Community)」：PowerUp Gaming 43 人 S/A/B/C 表（16 行明细），LagoFast 角色定位交叉核；武器演化页新增 H2「Warhammer Survivors Weapon Tier List (Community)」：isgame.org 10 行武器表 + 社区分歧（Shield of Faith / Rope & Grapnel / D6 Dice）+ 3 条机制说明。两页 frontmatter 加 keywords + 3 条 Community 来源 | 16 行角色表、10 行武器表（均 ≥5 行） |
| warhammersurvivorswiki | warhammer survivors walkthrough（80 曝光，pos 7.01） | add-section | `/guides/warhammer-survivors-stages-guide` | 新增 H2「Warhammer Survivors Walkthrough: First Run to Both Finales」：8 阶段路线表（learn loop → level chain → side stage → build before 25 min → meet 3 Extremis → defeat 3 Extremis → 另一宇宙 → 可选系统）+ 三条内链指引 | 新增原创 SVG 路线图 `/images/warhammer-survivors-walkthrough-roadmap.svg`（两条宇宙 16 阶段并行链）+ 8 行阶段表 |
| warhammersurvivorswiki | warhammer survivors gold farm（58 曝光，pos 8.53）+ 40k/aos/best gold farm 4 行 | add-section | `/guides/warhammer-survivors-unlock-guide` | 新增 H2「Warhammer Survivors Gold Farm: Fastest Coin Builds」：Critical Hits 11-16 刷金币指南的 Golden Demon / Endless War / Seals & Rerolls 要点 + 6 行前期/中期/后期分宇宙配装表 + 5 条 build 说明；frontmatter 加 keywords + 来源 | 6 行配装表 |
| warhammersurvivorswiki | warhammer survivors 5 followers not working（44 曝光，pos 8.43） | add-section（目标页由 characters 改到 followers-squad，那里才是承接页） | `/guides/warhammer-survivors-followers-squad` | 新增 H2「5 Followers Not Working? Why the Objective Does Not Complete」：核心规则「5 个不同 follower，Lasgun 民兵只算 1 个」、Steam 讨论区解法（4 个不同 follower 武器 + 地图救 1 人）、重启游戏修 tracker、Have 2 Followers 前置、两宇宙分开统计；frontmatter 加 keywords + 2 条 Community 来源（Steam 讨论 + isgame.org） | 6 行排查表（症状 / 实际原因 / 修法） |
| aincradwiki | echos of aincrad mods（31 曝光，pos 7.71） | new-page | `/guides/pc-mods-guide` | 新页 1191 词（lint 计数）：无官方 mod 支持 / 无 Steam Workshop / 仅 Steam PC 可装 / Nexus Mods + UE4SS 安装步骤 / 6 个热门 mod / 版本兼容（1.0.5、1.0.6 破坏旧 mod）/ 存档安全 / FAQ；与站内 EX-Mod 系统区分开 | 5 行术语对照表（Unique MOD / EX-Mod / PC Mod / UE4SS / Vortex）+ 6 行热门 mod 表 |

## 跳过（本轮复核后新增 9 组 59 行，已写进 `skips.json`）

- godzillameleewiki：two largest cities 系列 17 行（stages-guide 2026-12-08 已补 H2+8 行表）、tier list 系列 11 行（tier-list-guide 2026-12-03 已补）、rage 系列 10 行（combat-mechanics-guide H3 + controls-guide + FAQ 已补）、best character 2 行 — 均为 meta 已覆盖
- aincradwiki：max level 2 行、dual wield 3 行、multiplayer 3 行 — 均已有独立页/章节
- waterparksimulatorwiki：royal hammer 4 行 — repair 页已有「Golden Hammer vs Royal Hammer」
- sephiriawiki：planet build 7 行 — combo-system-guide 已有 H2

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：warhammersurvivorswiki 0 ERROR / 5 条既有长度 WARN；aincradwiki 0 ERROR / 0 WARN（新页 1191 词，800–1600 内）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：两站 exit 0，ERROR 0（warhammer WARN 11、aincrad WARN 112，均为既有 canonical/长度/词数 WARN）
- `node scripts/check-ad-slots.mjs <site> --live`：两站 exit 0
- `pnpm build`：两站 exit 0（aincrad 新增 `/guides/pc-mods-guide` 路由，warhammer 5 篇正常生成）
- 部署：两站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh <site>` exit 0（部署脚本写入 `logs/deploy-log.jsonl`）
- 线上复验（`dig @1.1.1.1` + `curl --resolve`）：
  - warhammer 5 个目标页均 HTTP 200、H1=1，页面命中新增 H2 文本（Character Tier List / Weapon Tier List / First Run to Both Finales / Gold Farm / 5 Followers Not Working）；`/images/warhammer-survivors-walkthrough-roadmap.svg` HTTP 200；sitemap 含 `warhammer-survivors-characters`
  - aincrad `/guides/pc-mods-guide` HTTP 200、H1=1、命中「Aincrad Open World」表内容；sitemap 含 `pc-mods-guide`
- 未删除/改既有 URL，无 301 需求（唯一新 URL 为 `/guides/pc-mods-guide`）。

## 剩余队列

本轮队列共 150 条；5 个页面级事项覆盖 21 条，59 条已覆盖行记入 skips，剩余 70 条（多为低分 autocomplete / 未核实词）留队列，下轮继续。

## 备注

- 本日 02:10 轮重新生成了 queue.json/report.md（批次站点与 01:35 轮不同），上节为 01:35 轮记录，两轮分开保留。
- 队列覆盖率判断仍按 token 匹配，会把已写进正文/小标题的查询判成 body/heading 缺口（Godzilla 的 4 组高分行都是这种情况）；本轮逐一读页确认后按「已覆盖」跳过，没有为消分重复写节。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

---

# 第 3 轮（03:10 队列：226 条，12 站）

队列：`logs/maintenance/2026-12-15/queue.json`（生成时间 2026-12-14T19:12:25.608Z，批次：moonlightpeakswiki / nivalisnightswiki / queensdomainwiki / fallentearwiki / tearsofmetalwiki / bigwalkwiki / neonabyss2wiki / gonefishingwiki / zedzonewiki / gotownwiki / tapetotapewiki / expeditionssamuraiwiki）

## 已处理（5 个页面级事项，去重后覆盖 68 条同义/同意图行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| queensdomainwiki | queens domain top of tower of knowledge（182 曝光，pos 8.63）+ stuck in tower of knowledge 系列（82 曝光等，共 13 行） | add-section | `/guides/tower-of-knowledge-walkthrough` | H2 改为精确匹配「Top of the Tower of Knowledge: Storm Gem and the Rotating Staircase」；新增 H2「Stuck in the Tower of Knowledge? Fixes for the Common Blockers」：6 类卡关排查（错点石像/跳出窗回不来/风暴宝石旁金门不开需冲刺开关+Forbidden Archives Key 在 Budaen/书架谜题真假书/肉墙要酸匕首打脸/入口信标与蓝火球），新增 3 条 FAQ（为什么卡住、钥匙怎么拿、top 路线）；新增 OutputLag 12-07 来源 | 新增 6 行排查表 |
| moonlightpeakswiki | ludo / pumpkin head / noel / saga / evan / rei / ridge / viktor / brook / luna / llemi / mina / jada / samael / sabrina / death 礼物系列（共 31 行；ludo 63 曝光、pumpkin head 57、noel 50、saga 41） | add-section | `/guides/gift-guide` | 新增 H2「More Residents: Saga, Brook, Pumpkin Head, Luna, Llemi and the Rest」：用 GamingRoute（引用 wiki + Pocket Tactics）与 TheGamesEdge 两份社区来源补齐 13 名角色（Saga / Brook / Pumpkin Head / Luna / Llemi / Mina / Rei / Jada / Alina / Dragan / Elvira / Persephone / Kim）的喜爱礼物、避雷与生日；标注冲突（Pumpkin Head 别喂南瓜 vs 另一份；Luna 花束 vs 花盆）与来源缺口（Vlad/Ray 未收录、Rei 可能是 Ray、Viktor 无礼物表）；Sabrina 生日补 Winter 23；frontmatter 加 11 个关键词 + 2 条带 URL 来源 | 新增 13 行角色表（含 Avoid/Birthday 列） |
| queensdomainwiki | queens domain platinum（60 曝光，pos 7.07）+ ending 2 要求/结局解释/结局 4/真结局等（共 14 行） | add-section | `/guides/endings-and-achievements` | 新增 H2「Queen's Domain Platinum Roadmap: The Four-Pass Route」：4 阶段白金路线表、追踪计数（77 武器/63 升级/108 宝箱/89 密门等）、稀有率（Queen's Domain 5.2% 等）、5 条避坑（Jar Club/Trident 5 级变形、锈武器 10 级进化、Herald 先谈话、先 Banish 再 Eat、Grimoire 不计数、1.01.04/1.01.06 修复）；53 成就分类表改为 OutputLag 七组精确计数；新增 OutputLag 12-13 来源 | 4 行路线表 + 5 条避坑列表（另有七组分类表） |
| queensdomainwiki | queens domain final boss / skeleton boss / witch boss / hardest boss / first boss（共 8 行；final boss 51 曝光，skeleton boss 42） | add-section | `/guides/all-bosses` | 新增 H2「Final Boss and Skeleton Bosses: Which Fight Are You Looking For?」：6 行对照表（Queen Siraatsu / Shrine Guardian / Skeletal Executioner / Black Skeletal Witch Husipo / Black Skeletal Butcher / 最强 endgame 分支）+ 4 条 FAQ（final boss、skeleton boss、witch boss）；新增 OutputLag 12-13 来源 | 新增 6 行对照表 |
| zedzonewiki | zed zone best traits（40 曝光，pos 5.28）+ zed zone character creation（2 行） | add-section | `/guides/zed-zone-best-build` | 新增 H2「ZED ZONE Best Traits: Character Creation Picks」：区分角色创建 traits 与技能树；12 行正向 trait 表（Sturdy / Nimble Stride / Pack Mule / Backpacker / Adrenaline / Good Looking / Chatty / Animal Affinity / Toxin Resistant / Fast reader / Deep reading / Military Background / 武器精通，含点数与效果）+ 8 行负向 trait 表（Vegetarian / Bad Back / Panic attack / Fragile bones / Ugly / Clumsy / Taciturn / Slow reader）；新增官方 1.0.21 补丁来源 + 2 条社区 trait 数据来源（wikily.gg 1.0.23 / zed-zone.wiki 1.0.20） | 两张 ≥5 行数据表（12 行 + 8 行） |

## 跳过（本轮复核后新增 14 组，已写进 `skips.json`）

- queensdomainwiki：silver etched skull / silver skull rewards 系列 14 行（`silver-skulls-and-mementos` 专页已覆盖 69 个银骷髅，targetPage 误匹配）、good ending（`endings-and-achievements` 已覆盖四个结局）
- gotownwiki：gogo town / map / layout / coop 7 行（品牌词或已有专页 `best-layout-guide` / `coop-multiplayer-guide`，target 误判 photo-mode-guide）
- moonlightpeakswiki：dating / romance / marriage candidates（`romance-guide` 专页）、romance tier list / quests list / main quests（`romance-guide` / `quests-guide` 专页）、glückspulver / glücksstaub（德语 Luck Dust，已在 farm-animals-guide / advanced-guide / potions-guide / gift-guide 覆盖，不新开英文页）
- tapetotapewiki：tips and tricks（`talents-tier-list` 已有精确 H2）、benchwarmers / crit chance / benchwarmer boost（`achievements-guide` 已有 H2 + 8 行 Benchwarmer 任务表，含 Ricky Kirby 100% Crit 解法；未查到独立「benchwarmer boost」机制）、6 条现实胶带词义碰撞噪音
- bigwalkwiki：wikipedia（导航意图）、2 人/多人系列 12 行 + ticket to ride 噪音（`multiplayer-coop-guide` / `faq` / `join-code-guide` 已覆盖）、push to talk（`controls-guide` 已有精确 H3）
- zedzonewiki：zone by zip code（现实邮编查询噪音）

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（queensdomain 3 篇 length WARN；moonlightpeak gift-guide 1 篇 length WARN；zedzone best-build 1 篇 h1+length WARN，均为既有 site 风格/长度提示）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（queensdomain WARN 13 / moonlightpeaks WARN 58 / zedzone WARN 12，均为既有 canonical/长度/内链/词数 WARN）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0
- 构建：3 站 `pnpm build` 成功（moonlightpeakswiki / zedzonewiki 本轮先 `pnpm install`，store 秒级链接；queensdomainwiki 已有 node_modules 直接 build）
- 部署：3 站 `NODE_OPTIONS="--require=/tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（commit 21c0bcc5）
- 线上复验（`dig @1.1.1.1` → 216.198.79.3，`curl --resolve`）：
  - queensdomain `/guides/tower-of-knowledge-walkthrough` HTTP 200、H1=1、命中「Stuck in the Tower of Knowledge」×4；`/guides/endings-and-achievements` 200、H1=1、命中「Queen's Domain Platinum Roadmap」×3；`/guides/all-bosses` 200、H1=1、命中「Final Boss and Skeleton Bosses」×4
  - moonlightpeaks `/guides/gift-guide` HTTP 200、H1=1、命中「More Residents: Saga, Brook, Pumpkin Head」×4
  - zedzone `/guides/zed-zone-best-build` HTTP 200、H1=1、命中「ZED ZONE Best Traits」×4
  - 3 站 sitemap 均含对应 slug（本轮无新增 URL、无新图，无 301 需求）

## 剩余队列

队列共 226 条（未删行）；5 个页面级事项覆盖 68 条，14 组跳过（约 50 余行）已记入 `skips.json`，其余中低分条目保留在队列，留待下轮继续。

## 备注

- 本轮只处理高分行（≥score 30 且能核实或明确跳过的），未为低分 autocomplete 硬写；nivalisnights / fallentear / tearsofmetal / neonabyss2 / gonefishing / expeditionssamurai 本轮未产出（最高分 ≤45 且多为新页或未核实词），留队列。
- 新来源均写进各页 frontmatter `sources`（含 URL + 访问日期 + 关键事实），社区冲突按站内惯例显式标注而非择一当定论。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点；仓库里既有 untracked 的 `logs/deploy-batch-2026-11-28/aviassemblywiki.log` 未触碰。
